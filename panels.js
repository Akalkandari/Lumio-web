/*
 * The player's Sources, Episodes and Subtitles panels and the subtitle timing bar (website and Samsung TV). Loaded by the player
 * (app.js, loadPanels) the first time a film opens. The film moves beside its panel (above it on an upright phone), so
 * nothing covers it; the timing bar sits over the whole film. The apps' own: player/SourcesPanel.kt, EpisodesPanel.kt, SubtitlesPanel.kt.
 */
/* picks: begin */
/**
 * What the Sources panel offers, from the copies as Lumio ranks them ([list], best first): the best one, and a lighter,
 * a sharper and a better sounding one when they really are. [bad] says why a copy won't do here ('' when it will).
 */
function srcPicks(list, { now = -1, bad = () => '', instant = () => false, sound = [] } = {}) {
  const res = x => ({ '4K': 3, '1080p': 2, '720p': 1 })[x.q] || 0, ok = list.map((x, i) => i).filter(i => !bad(list[i]));
  const best = ok.length ? ok[0] : list.length ? 0 : -1, b = list[best], wishes = [];
  if (!b) return { best, wishes };
  const first = (from, by) => from.sort((x, y) => { for (const f of [i => instant(list[i]) ? 0 : 1, ...by]) { const d = f(x) - f(y); if (d) return d; } return x - y; })[0];
  const add = (kind, i) => { if (i != null && i !== best && i !== now && !wishes.some(w => w.i === i)) wishes.push({ kind, i }); };
  const aud = x => { const i = sound.indexOf(x.a); return i < 0 ? 99 : i; };
  add('light', first(ok.filter(i => list[i].gb > 0 && res(list[i]) >= Math.min(2, res(b)) && (!b.gb || list[i].gb <= b.gb * .6)), [i => list[i].gb]));
  add('sharp', first(ok.filter(i => res(list[i]) > res(b) || res(list[i]) === res(b) && b.gb && list[i].gb > b.gb * 1.3), [i => -res(list[i]), i => -(list[i].gb || 0)]));
  add('sound', first(ok.filter(i => aud(list[i]) < aud(b) && res(list[i]) >= Math.min(2, res(b))), [i => aud(list[i]), i => -res(list[i]), i => list[i].gb || 0]));
  return { best, wishes };
}
/** The line of [cues] (sorted by start, ms) said at [t], or the next one when nobody is speaking. */
function lineNow(cues, t) {
  let lo = 0, hi = cues.length;
  while (lo < hi) { const m = (lo + hi) >> 1; if (cues[m].e + 1200 > t) hi = m; else lo = m + 1; }
  return cues[lo] || null;
}
/**
 * "Press when you hear it": the line to listen for. It stays the same while you wait, whether its subtitle comes too
 * early or too late: the first one due in 3 s or more, until 7 s after it was due.
 */
function lineToHear(cues, t, last) {
  if (last && t - last.s < 7000 && last.s - t < 12000) return last;
  return cues.find(c => c.s > t + 3000) || null;
}
/* picks: end */

window.LumioPanels = ctx => {
  const { el, v, r, st, SUBS } = ctx, TV = !!window.LumioTV, scr = screenProfile();
  const SVG = {
    sharp: '<path d="M12.16 3h-.32L9.21 8.25h5.58zm4.3 5.25h5.16l-2.07-4.14A2 2 0 0 0 17.76 3h-3.93l2.63 5.25zm4.92 1.5h-8.63V20.1zM11.25 20.1V9.75H2.62zM7.54 8.25 10.16 3H6.24a2 2 0 0 0-1.79 1.11L2.38 8.25h5.16z"/>',
    light: '<path d="M11 11H9c-.55 0-1 .45-1 1s.45 1 1 1h2v2c0 .55.45 1 1 1s1-.45 1-1v-2h2c.55 0 1-.45 1-1s-.45-1-1-1h-2V9c0-.55-.45-1-1-1s-1 .45-1 1v2zm1 8c-3.87 0-7-3.13-7-7 0-3.53 2.61-6.43 6-6.92V2.05c-5.06.5-9 4.76-9 9.95 0 5.52 4.47 10 9.99 10 3.31 0 6.24-1.61 8.06-4.09l-2.6-1.53A6.95 6.95 0 0 1 12 19zm1-16.95v3.03c3.39.49 6 3.39 6 6.92 0 .9-.18 1.75-.48 2.54l2.6 1.53c.56-1.24.88-2.62.88-4.07 0-5.18-3.95-9.45-9-9.95z"/>',
    okc: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM9.29 16.29 5.7 12.7a.996.996 0 1 1 1.41-1.41L10 14.17l6.88-6.88a.996.996 0 1 1 1.41 1.41l-7.59 7.59a.996.996 0 0 1-1.41 0z"/>',
    wand: '<path d="m20.45 6 .49-1.06L22 4.45a.5.5 0 0 0 0-.91l-1.06-.49L20.45 2a.5.5 0 0 0-.91 0l-.49 1.06-1.05.49a.5.5 0 0 0 0 .91l1.06.49.49 1.05c.17.39.73.39.9 0zM8.95 6l.49-1.06 1.06-.49a.5.5 0 0 0 0-.91l-1.06-.48L8.95 2a.492.492 0 0 0-.9 0l-.49 1.06-1.06.49a.5.5 0 0 0 0 .91l1.06.49L8.05 6c.17.39.73.39.9 0zm10.6 7.5-.49 1.06-1.06.49a.5.5 0 0 0 0 .91l1.06.49.49 1.06a.5.5 0 0 0 .91 0l.49-1.06 1.05-.5a.5.5 0 0 0 0-.91l-1.06-.49-.49-1.06c-.17-.38-.73-.38-.9.01zm-1.84-4.38-2.83-2.83a.996.996 0 0 0-1.41 0L2.29 17.46a.996.996 0 0 0 0 1.41l2.83 2.83c.39.39 1.02.39 1.41 0L17.7 10.53c.4-.38.4-1.02.01-1.41zm-3.5 2.09L12.8 9.8l1.38-1.38 1.41 1.41-1.38 1.38z"/>',
    l: '<path d="M18.29 17.29a.996.996 0 0 0 0-1.41L14.42 12l3.88-3.88a.996.996 0 1 0-1.41-1.41L12.3 11.3a.996.996 0 0 0 0 1.41l4.59 4.59c.38.38 1.01.38 1.4-.01z"/><path d="M11.7 17.29a.996.996 0 0 0 0-1.41L7.83 12l3.88-3.88a.996.996 0 1 0-1.41-1.41L5.71 11.3a.996.996 0 0 0 0 1.41l4.59 4.59c.38.38 1.01.38 1.4-.01z"/>',
    r: '<path d="M5.7 6.71a.996.996 0 0 0 0 1.41L9.58 12 5.7 15.88a.996.996 0 1 0 1.41 1.41l4.59-4.59a.996.996 0 0 0 0-1.41L7.12 6.71c-.39-.39-1.03-.39-1.42 0z"/><path d="M12.29 6.71a.996.996 0 0 0 0 1.41L16.17 12l-3.88 3.88a.996.996 0 1 0 1.41 1.41l4.59-4.59a.996.996 0 0 0 0-1.41L13.7 6.7c-.38-.38-1.02-.38-1.41.01z"/>',
    ear: '<path d="M17 20c-.29 0-.56-.06-.76-.15-.71-.37-1.21-.88-1.71-2.38-.51-1.56-1.47-2.29-2.39-3-.79-.61-1.61-1.24-2.32-2.53C9.29 10.98 9 9.93 9 9c0-2.8 2.2-5 5-5 2.56 0 4.63 1.85 4.95 4.31.06.4.41.69.82.69h.34c.5 0 .89-.44.83-.94C20.49 4.59 17.61 2 14 2c-3.93 0-7 3.07-7 7 0 1.26.38 2.65 1.07 3.9.91 1.65 1.98 2.48 2.85 3.15.81.62 1.39 1.07 1.71 2.05.6 1.82 1.37 2.84 2.73 3.55a4.007 4.007 0 0 0 5.5-2.58.845.845 0 0 0-.81-1.07h-.35c-.38 0-.68.27-.81.63-.26.79-1.01 1.37-1.89 1.37zM6.97 1.97a1.01 1.01 0 0 0-1.5.07C3.93 3.94 3 6.36 3 9s.93 5.06 2.47 6.95c.38.46 1.07.5 1.49.08.36-.36.39-.93.07-1.32C5.77 13.16 5 11.17 5 9s.77-4.16 2.04-5.7c.33-.4.29-.97-.07-1.33zM11.5 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0-5 0z"/>',
  };
  const i = n => SVG[n] ? `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${SVG[n]}</svg>` : ic(n, 'class="i"');
  const root = $('#sheet-root'), COL = [['white', '#ffffff', 'White'], ['yellow', '#FFE45C', 'Yellow'], ['cyan', '#8BE9FF', 'Cyan'], ['green', '#A6F58C', 'Green']];
  const DOLBY = TV || SAFARI || !!document.createElement('video').canPlayType('audio/mp4; codecs="ec-3"');   // this browser plays Dolby sound
  const AR = S.lang === 'ar', EARLIER = AR ? 'أبكر' : 'Earlier',                     // (the dictionary's "Earlier" is the Library's: older)
    dirOf = l => l === 'ar' || l === 'fa' || l === 'he' || l === 'ur' ? 'rtl' : 'ltr';
  const lc = c => { try { return new Intl.Locale(String(c || 'und').replace('_', '-')).language; } catch { return String(c || 'und').slice(0, 2).toLowerCase(); } };
  const lname = c => { try { const n = c && c !== 'und' && new Intl.DisplayNames([S.lang || 'en'], { type: 'language' }).of(c); return n || T('Other'); } catch { return c; } };
  const now = () => v.currentTime * 1000;
  let view = '', box = null, amb = null, k = 1, side = 'tv', tick = 0, raf = 0, dead = false;
  // sources
  let list = null, all = false, q = 'All', ad = '', peek = null;
  // episodes: the seasons, each one read when it's opened (false: couldn't be), the one shown, the one looked at, the open story
  let seasons = null, es = r.season, seenAt = null, story = 0;
  const read = new Map();
  // subtitles: every file found, by language; the ones opened so far (address → {cues, fit, exact})
  let lang = '', langs = false, more = false, lastOn = null, hear = null;
  const opened = new Map();

  // ---- the window: [view] is 'src', 'eps', 'sub' or 'time'
  function open(to, key) {
    if (dead) return;
    const was = view; view = to; if (to === 'src') { all = false; q = 'All'; ad = ''; peek = null; } if (to === 'eps') { es = r.season; seenAt = null; story = 0; }
    if (!box || !box.isConnected) {
      closeSheet();
      box = document.createElement('div'); box.className = 'sheet ppx'; box.setAttribute('role', 'dialog'); box.tabIndex = -1;
      box.innerHTML = '<div class="stage"></div>'; root.appendChild(box);
      box.onclick = onClick; box.onkeydown = onKey;
      box.addEventListener('focusin', onFocus); box.addEventListener('pointerover', onFocus);
      PLAYER.panelOff = off;
      amb = document.createElement('div'); amb.className = 'pp-amb'; amb.setAttribute('aria-hidden', 'true');
      if (r.backdrop) amb.style.setProperty('--pic', `url("${IMG}w300${r.backdrop}")`);
      el.insertBefore(amb, el.firstChild);
      addEventListener('resize', place);
      tick = setInterval(lines, 250);
    }
    if (was !== to) { box.classList.add('enter'); setTimeout(() => box && box.classList.remove('enter'), 400); }
    place(); render(key);
    if (to === 'src') loadSources(); else if (to === 'eps') loadEpisodes(false, true); else if (to === 'sub') loadSubs(false, key); else draw();
    if (!TV && was !== to) box.focus({ preventScroll: true });
  }
  /** The film back to the whole screen (closeSheet calls it: Back, a tap on the film, another menu, the player closing). */
  function off() {
    PLAYER.panelOff = null; view = ''; clearInterval(tick); cancelAnimationFrame(raf); removeEventListener('resize', place);
    box = null; const a = amb; amb = null; filmTo(null);
    if (a) { a.classList.remove('on'); setTimeout(() => a.remove(), 420); }
    el.classList.remove('pp-on'); ctx.showUI();
  }
  const close = () => { off(); root.innerHTML = ''; };
  /** Where things go: drawn for a 960×540 TV, an 891×411 phone on its side, or an upright phone, and scaled to this screen. */
  function place() {
    if (!box) return;
    const W = box.clientWidth, H = box.clientHeight, up = W < 620 && H > W;
    side = up ? 'phone' : H < 480 ? 'side' : 'tv';
    k = up ? 1 : side === 'side' ? Math.min(W / 891, H / 390) : Math.min(W / 960, H / 540, TV ? 9 : 1.4);
    const sw = W / k, sh = H / k, s = box.firstChild; s.style.width = sw + 'px'; s.style.height = sh + 'px'; s.style.transform = k === 1 ? '' : `scale(${k})`;
    let f = null;
    if (up) { const top = 54; f = { x: 0, y: view === 'time' ? 14 : top, w: sw, h: Math.round(sw * 9 / 16) }; }
    else if (view !== 'time') { const L = side === 'side' ? 22 : 36, w = sw - (side === 'side' ? 379 + 38 : 392 + 48), y = side === 'side' ? 64 : 88 + Math.max(0, (sh - 540) / 2 - 20); f = { x: L, y, w, h: Math.round(w * 9 / 16) }; }
    if (f) for (const n of ['x', 'y', 'w', 'h']) s.style.setProperty('--f' + n, f[n] + 'px');
    box.className = `sheet ppx ${side} ${view}${TV ? ' rc' : ''}${box.classList.contains('enter') ? ' enter' : ''}`;
    el.classList.add('pp-on'); 
    filmTo(f && { x: f.x * k, y: f.y * k, w: f.w * k, h: f.h * k, W, H, r: up ? 0 : 14 * k });
    if (amb) requestAnimationFrame(() => amb && amb.classList.toggle('on', !!f));
  }
  /** The film in that part of the screen (null: all of it). The Samsung TV's own player draws behind the page, so there the backdrop is left open over it. */
  function filmTo(f) {
    if (v.place) { v.place(f); if (amb) amb.style.clipPath = f ? hole(f) : ''; return; }
    const s = v.style; if (!f) { s.cssText = ''; return; }
    s.position = 'absolute'; s.left = f.x + 'px'; s.top = f.y + 'px'; s.width = f.w + 'px'; s.height = f.h + 'px'; s.borderRadius = f.r + 'px';
  }
  const hole = f => { const a = f.x / f.W * 100, b = f.y / f.H * 100, c = (f.x + f.w) / f.W * 100, d = (f.y + f.h) / f.H * 100, p = (x, y) => `${x.toFixed(3)}% ${y.toFixed(3)}%`;
    return `polygon(evenodd, ${[p(0, 0), p(100, 0), p(100, 100), p(0, 100), p(0, 0), p(a, b), p(c, b), p(c, d), p(a, d), p(a, b)].join(', ')})`; };

  // ---- pieces
  const btn = (act, key, html, x = '', c = '') => `<button type="button" class="${c}" data-act="${act}" data-k="${esc(key)}" ${x}>${html}</button>`;
  const head = (t, n, x) => `<div class="ph">${i(n)}<h2>${T(t)}</h2>${x}</div>`;
  const EQ = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>';
  const wait = '<div class="sk"></div>'.repeat(4);

  // ---- sources
  const gb = x => x.gb ? x.gb.toFixed(1) + ' GB' : (srcInfo(x).size || ''), pic = x => [x.q || 'SD', x.imax && 'IMAX', x.h === 'HDR' ? 'HDR10' : x.h].filter(Boolean).join(' ');
  const kind = x => ({ Remux: 'Disc copy', 'Blu-ray': 'Blu-ray', 'WEB-DL': 'Web', WEBRip: 'Web', HDTV: 'TV', CAM: 'Cinema recording' })[srcInfo(x).source] || '';
  const tech = (...x) => x.filter(Boolean).map(t => `<bdi>${esc(t)}</bdi>`).join(' · ');      // "Dolby Digital+" keeps its + in an Arabic line
  const said = x => (x.label + ' ' + x.details).toUpperCase();
  /** Why a copy won't do here, when Lumio knows. */
  function bad(x) {
    if (TV && tvBad(x, raw.get(TV_BAD_KEY, {}))) return 'Froze here before';
    if (x.h === 'Dolby Vision' && !/HDR/.test(said(x)) && (TV || !scr.dv)) return TV ? 'Dolby Vision only: shows purple on Samsung TVs' : 'Dolby Vision only: wrong colours on this screen';
    if (srcInfo(x).source === 'CAM') return 'Filmed in a cinema';
    if (!TV && containerScore(x, isIOS() || SAFARI) < 0) return "Safari can't play this kind of file";
    if (/DTS|TrueHD/.test(x.a) || !DOLBY && /Dolby/.test(x.a)) return TV ? "This TV can't play its sound" : 'Plays without sound in this browser';
    return playBonus(x) <= -240 ? "This kind didn't play here before" : '';
  }
  const at = () => { const n = list.findIndex(x => x.url === r.url); return n; };
  const nowX = () => list[at()] || { q: v.videoHeight >= 2000 ? '4K' : v.videoHeight >= 1000 ? '1080p' : r.tags?.q || '', h: r.tags?.h || '', a: r.tags?.a || '', gb: 0, label: '', details: '', addon: r.addon };
  const picks = () => srcPicks(list, { now: at(), bad, instant: x => srcInfo(x).instant, sound: DOLBY ? AUDIO_RANK.filter(a => !/DTS|TrueHD/.test(a)) : [] });
  const WISH = { light: ['Lighter', 'light'], sharp: ['Sharpest', 'sharp'], sound: ['Best sound', 'audio'] };
  function why(x) {
    const px = { '4K': 2160, '1080p': 1080, '720p': 720 }[x.q] || 480, out = [];
    if (scr.phone && px === 1080) out.push('Looks as sharp as 4K on this phone'); else if (px >= Math.min(2160, scr.maxHeight) * .95) out.push(TV ? 'As sharp as this TV shows' : 'As sharp as this screen shows');
    if (srcInfo(x).instant) out.push('Starts at once');
    if (playBonus(x) > 0) out.push('This kind has played well here');
    if (x.h && scr.hdr10) out.push(TV ? 'HDR colours this TV shows' : 'HDR colours this screen shows');
    if (!bad(x)) out.push('Sound this device plays');
    return out.slice(0, 3);
  }
  async function loadSources(again) {
    if (again) { STREAMS.delete([r.type, r.id, r.season ?? '', r.episode ?? ''].join(':')); list = null; render('ref'); }
    list = await playerStreams(r).catch(() => null) || []; if (view === 'src') render(again ? 'ref' : FIRST);
  }
  const row = (x, n, w) => { const on = n === at(), b = bad(x), note = b ? `<small class="warn">${esc(T(b))}</small>` : on ? `<small>${T('Playing now')}</small>` : srcInfo(x).instant ? '' : `<small>${T('Takes a moment to start')}</small>`;
    return w ? btn('pick', 'w' + n, `<span class="ico">${i(w[1])}</span><span><b>${T(w[0])}</b><small>${tech(pic(x), x.a)}</small></span><span class="sz">${gb(x)}</span>`, `data-i="${n}"`, 'row')
      : btn('pick', 'c' + n, `${on ? EQ : ''}<span><b>${tech(pic(x))}</b><small>${tech(x.a, T(kind(x)), srcInfo(x).multi && T('Multi audio'), srcInfo(x).flags.slice(0, 5).join(' '), x.addon)}</small>${srcInfo(x).file ? `<small class="file"><bdi>${esc(srcInfo(x).file)}</bdi></small>` : ''}${note}</span><span class="sz">${gb(x)}</span>`, `data-i="${n}"`, 'row' + (on ? ' on' : '') + (b ? ' bad' : '')); };
  function sources() {
    const top = head('Sources', 'srcs', btn('ref', 'ref', i('sync'), `aria-label="${T('Look again')}"`, 'ib'));
    if (!list) return top + `<div class="scroll" aria-busy="true">${wait}</div>`;
    if (!list.length) return top + `<div class="scroll"><p class="none">${T('No other copies found. Look again in a moment, or check your add-ons in Settings.')}</p></div>`;
    const { best, wishes } = picks(), b = list[best], n = nowX(), same = best === at(), dev = TV ? 'TV' : scr.phone ? 'phone' : 'screen';
    const cnt = x => x === 'All' ? list.length : list.filter(y => y.q === x).length, qs = ['All', '4K', '1080p', '720p'].filter(cnt), ads = [...new Set(list.map(x => x.addon).filter(Boolean))];
    const isA = (x, f) => f === 'All' || x.q === f || x.h === f || x.a === 'Dolby ' + f, more = ['Dolby Vision', 'Atmos'].map(f => [f, list.filter(x => isA(x, f)).length]).filter(f => f[1]);
    const shown = all ? list.map((x, j) => j).filter(j => isA(list[j], q) && (!ad || list[j].addon === ad)).sort((x, y) => !!bad(list[x]) - !!bad(list[y]) || x - y).slice(0, 80) : [];
    return top + `<div class="scroll">
      ${same ? '' : `<div class="row now">${EQ}<span><b>${tech(pic(n))}</b><small>${tech(T('Playing now'), n.a)}</small></span><span class="sz">${gb(n)}</span></div>`}
      ${btn('pick', 'best', `<span class="t">${T((same ? 'Playing now, best for this ' : 'Best for this ') + dev)}<span class="sz">${gb(b)}</span></span><span class="m"><span class="bigq">${esc(b.q || 'SD')}</span><span class="w"><b>${tech(pic(b).replace(b.q || 'SD', '').trim() || T('Standard colours'))}</b><small>${tech(b.a, T(kind(b)))}</small></span><span class="plb">${same ? EQ : i('play')}</span></span><span class="ul">${why(b).map(w => `<span>${i('check')}${T(w)}</span>`).join('')}</span>`, `data-i="${best}"`, 'best')}
      ${wishes.length ? `<h3>${T('Or pick by what you want')}</h3>` : ''}${all && !wishes.length ? '' : `<div class="grp">${wishes.map(w => row(list[w.i], w.i, WISH[w.kind])).join('')}
      ${all ? '' : btn('all', 'all', `<span><b>${T('See all copies')} (${list.length})</b><small>${qs.slice(1).map(x => `<bdi>${x}: ${cnt(x)}</bdi>`).join(' · ')}</small></span>${i('down')}`, '', 'row')}</div>`}
      ${all ? `<h3>${T('All copies')} (${list.length})</h3><div class="seg">${qs.map(x => btn('q', 'q' + x, `${T(x)} <small>${cnt(x)}</small>`, `data-v="${x}" aria-pressed="${q === x}"`, 'chip')).join('')}${more.map(([x, c]) => btn('q', 'q' + x, `${T(x)} <small>${c}</small>`, `data-v="${x}" aria-pressed="${q === x}"`, 'chip')).join('')}${ads.length > 1 ? btn('ad', 'ad', esc(ad || T('Any add-on')) + i('down'), '', 'chip') : ''}</div>
        ${shown.length ? `<div class="grp">${shown.map(j => row(list[j], j)).join('')}</div>` : `<p class="none">${T('Nothing from this add-on in this quality.')}</p>`}` : ''}</div>`;
  }
  /** Under the film: what would change with the copy you're on. */
  function compare() {
    const u = $('.under', box); if (!u || view !== 'src' || !list || !list.length) return;
    const a = nowX(), b = list[peek ?? picks().best];
    u.innerHTML = !b || b === a ? (matchMedia('(hover: none)').matches && !document.documentElement.classList.contains('tv') ? '' : `<p>${T('This is the copy playing now. Move onto another to see what would change.')}</p>`) : `<div class="cmp">${[['Picture', pic(a), pic(b)], ['Sound', a.a, b.a], ['Size', gb(a), gb(b)], ['Start', '', T(srcInfo(b).instant ? 'At once' : 'A short wait')]].map(([t, x, y], j) =>
      `<div class="${j < 3 && x !== y ? 'ch' : ''}"><small>${T(t)}</small><b>${tech(y || '–')}</b>${j < 3 ? `<s>${T('now')} ${tech(x || '–')}</s>` : ''}</div>`).join('')}</div>`;
  }
  function pick(n) {
    const x = list[n]; if (!x) return;
    if (n === at()) return toast('This one is already playing');
    const from = v.currentTime || (r.start ? r.start / 1000 : undefined); close();
    toast('Switching, from the same moment');
    startPlayer(Object.assign({}, r, { url: x.url, addon: x.addon, traits: playTraits(x), tags: streamTags(x), alts: [], resumeAt: from }));
  }

  // ---- episodes
  async function loadEpisodes(again, fresh) {
    if (again) read.delete(es);
    const n = es;
    if (!seasons) seasons = await api.details('tv', r.id).then(d => (d.seasons || []).filter(s => s.season_number > 0 || s.season_number === r.season).sort((a, b) => a.season_number - b.season_number), () => null);
    if (!read.get(n)) read.set(n, await api.season(r.id, n).then(l => seasonEps(l, new Date().toISOString().slice(0, 10)), () => false));
    if (view === 'eps' && es === n) render(again ? 'ref' : fresh ? FIRST : '');
  }
  const entry = () => libEntry('tv', r.id), saw = n => (entry()?.eps || []).includes(`${es}:${n}`), playingEp = n => es === r.season && n === r.episode;
  const secret = n => S.antiSpoiler && !saw(n) && !playingEp(n);                // Anti Spoiler: not watched yet → no picture, no story
  const still = (e, x = '') => `<span class="st">${secret(e.episode_number) ? ic('eyeoff') : e.still_path ? `<img src="${IMG}w300${esc(e.still_path)}" alt="" loading="lazy" decoding="async">` : ''}${x}</span>`;
  const epName = (e, n = '') => `<bdi>${n}${esc(e.name || `${T('Episode')} ${e.episode_number}`)}</bdi>`, mins = m => `${m} ${T('min')}`, outOn = (e, day) => e.air_date ? T('Out %s').replace('%s', epDay(e.air_date, day)) : T('No release date yet');
  function epRow(e) {
    const n = e.episode_number, at = `data-n="${n}"`, w = saw(n);
    if (playingEp(n)) { const f = v.duration ? Math.min(1, v.currentTime / v.duration) : 0, left = v.duration ? Math.max(1, Math.round((v.duration - v.currentTime) / 60)) : 0;
      return btn('ep', 'e' + n, `${still(e, EQ)}<span><span class="lf">${T('Playing now')}</span><span class="tt">${epName(e, n + '. ')}</span>${left ? `<small>${left} ${T('min left')}</small>` : ''}<span class="br" style="--at:${(f * 100).toFixed(1)}%"></span></span>`, at, 'nowc'); }
    const sub = [w && i('okc') + T('Watched'), e.runtime && mins(e.runtime)].filter(Boolean).join(' · ');
    return `<div class="wrap">${btn('ep', 'e' + n, `${still(e)}<span><b><span class="n">${n}</span>${epName(e)}</b>${sub ? `<small>${sub}</small>` : ''}</span>`, at, 'row er' + (w ? ' seen' : ''))}${side === 'phone' && e.overview ? btn('exp', 'x' + n, i('down'), `${at} aria-label="${T('Story')}: ${n}" aria-expanded="${story === n}"`, 'exp') + (story === n ? `<p class="sty" dir="auto">${secret(n) ? T("Hidden until you've watched it") : esc(e.overview)}</p>` : '') : ''}</div>`;
  }
  function episodes() {
    const l = read.get(es), here = seasons?.find(s => s.season_number === es), own = here && ownSeasonName(here.name, r.title), out = (l || []).filter(e => e.out), later = (l || []).filter(e => !e.out);
    const say = !l ? '' : later.length ? T('%s of %s are out').replace('%s', out.length).replace('%s', l.length) : l.length && l.every(e => saw(e.episode_number)) ? T('All watched') : T('%s episodes').replace('%s', l.length);
    const grp = a => a.length ? `<div class="grp">${a.map(epRow).join('')}</div>` : '', at = out.findIndex(e => playingEp(e.episode_number)), w = later[0], bell = reminds(entry());
    return head('Episodes', 'eps', `<span class="stt">${say}</span>`)
      + (seasons?.length > 1 ? `<div class="sea" role="group" aria-label="${T('Season')}"><span>${T('Season')}</span>${seasons.map(s => btn('sea', 's' + s.season_number, s.season_number, `data-n="${s.season_number}" aria-label="${T('Season')} ${s.season_number}" aria-pressed="${s.season_number === es}"`)).join('')}</div>` : '') + (own ? `<p class="snm">${esc(own)}</p>` : '')
      + `<div class="scroll"${l == null ? ' aria-busy="true"' : ''}>${l == null ? wait : l === false ? `<p class="none">${T("Couldn't load this. Check your connection.")}</p>${btn('eref', 'ref', i('sync') + T('Try again'), '', 'lnk')}` : !l.length ? `<p class="none">${T('No episodes found')}</p>`
        : (at < 0 ? grp(out) : grp(out.slice(0, at)) + epRow(out[at]) + grp(out.slice(at + 1)))
        + (w ? `<div class="grp">${btn('bell', 'bell', `<span class="st">${i('bell')}</span><span><b><span class="n">${w.episode_number}</span>${epName(w)}</b><small>${outOn(w, true)}</small></span><span class="rem">${bell ? i('okc') + T('On') : T('Remind me')}</span>`, `data-n="${w.episode_number}" aria-pressed="${bell}"`, 'row er wait')}${later.length > 1 ? `<p class="more">${T('%s more after it, the last on %s').replace('%s', later.length - 1).replace('%s', epDay(later[later.length - 1].air_date) || '–')}</p>` : ''}</div>` : '')}</div>`;
  }
  /** Under the film: the episode you're looking at. */
  function about() {
    const u = $('.under', box), l = read.get(es); if (!u || view !== 'eps') return;
    const e = l && (l.find(x => x.episode_number === seenAt) || l.find(x => playingEp(x.episode_number)) || l[0]); if (!e) { u.innerHTML = ''; return; }
    const star = e.out && e.vote_average > 0 && e.vote_average.toFixed(1);
    u.innerHTML = `<h3>${e.episode_number}. ${epName(e)}</h3><div class="epm">${[e.runtime && mins(e.runtime), e.out ? epDay(e.air_date) : outOn(e, true), star && ic('star', 'class="i"') + star].filter(Boolean).map(x => `<span>${x}</span>`).join('')}</div><p dir="auto">${secret(e.episode_number) && e.overview ? T("Hidden until you've watched it") : esc(e.overview || (e.out ? '' : T('The story comes when the episode is out.')))}</p>`;
  }
  function pickEpisode(n) {
    if (playingEp(n)) return close();
    const e = read.get(es)?.find(x => x.episode_number === n); if (e) ctx.playEpisode(e);
  }
  /** "Remind me when it's out": the news your Library gives of a show, on or off for this one. */
  function remind() {
    const on = !reminds(entry());
    updateLib('tv', r.id, cur => Object.assign(cur || { type: 'tv', id: r.id, title: r.title, poster: r.poster, backdrop: r.backdrop }, on ? { watch: true, noUp: false } : { noUp: true }));
    toast(T(on ? "We'll let you know when it's out" : 'Reminder is off')); render('bell');
  }

  // ---- subtitles
  const tracks = () => Array.from(v.textTracks || []).filter(t => (t.kind === 'subtitles' || t.kind === 'captions'));
  const onTrack = () => tracks().find(t => t.mode === 'showing'), ix = t => Array.from(v.textTracks).indexOf(t);
  let files = null, film = [];
  /** By language: the film's own and added tracks, then the files found online (best match for this copy first). */
  function groups() {
    const g = new Map(), of = l => g.get(l) || (g.set(l, { own: [], net: [] }), g.get(l));
    for (const t of tracks()) if (!SUBS.get(t)?.url) of(lc(t.language)).own.push(t);
    for (const f of files || []) of(lc(f.lang)).net.push(f);
    return g;
  }
  async function loadSubs(again, key) {
    lastOn = onTrack() || lastOn;
    for (const [u, o] of opened) if (o === false) opened.delete(u);          // the connection may be back
    if (again) { files = null; opened.clear(); }
    if (!lang) { const on = onTrack(); lang = on ? lc(on.language) : lc(S.subLang || 'ar'); }
    if (!files) { render(); const [f, l] = await Promise.all([ctx.online(again), ctx.filmLines()]); files = subRank(f, subFileName(r.url)); film = l; }
    const g = groups(); if (!g.has(lang) && g.size && !onTrack()) lang = [...g.keys()][0];
    render(again ? 'again' : key || FIRST); warm();
  }
  /** One file's lines, lined up with this film when its own subtitle times are known (null: not in its language; false: couldn't be read this time). */
  function load(f) {
    if (!opened.has(f.url)) opened.set(f.url, (async () => {
      const cues = await subFetch(f.url, f.lang); if (!cues) return false; if (!subIsIn(cues, f.lang)) return null;
      const fit = film.length ? await subFit(cues, film) : null, tm = fit?.timing || { off: 0, scale: 1 };
      return { cues, fit, exact: !!fit, shown: subShown(cues).map(c => ({ s: subTime(c.s, tm), e: subTime(c.s, tm) + (c.e - c.s) * tm.scale, t: c.t })) };
    })().then(x => { opened.set(f.url, x); return x; }));
    return Promise.resolve(opened.get(f.url));
  }
  /** The best files of the language, opened so their cards can show the line each says now: three that can be read. */
  async function warm() {
    const L = lang; for (const f of (groups().get(L)?.net || []).slice(0, 6)) { if (view !== 'sub' || lang !== L || cards().filter(x => x.o).length >= 3) return; await load(f); if (view === 'sub' && lang === L) { render(); } }
  }
  const curUrl = () => { const t = onTrack(); return t && SUBS.get(t)?.url; };
  /** The files that get a card: the one showing, then the best three (one that can't be read makes room for the next). */
  function cards() {
    const net = groups().get(lang)?.net || [], cur = curUrl(), out = [];
    for (const f of net) { const o = opened.get(f.url); if (o === null || o === false) continue; if (out.length >= 3 && f.url !== cur) continue; out.push({ f, o: o && !o.then ? o : null }); }
    return out.sort((a, b) => (b.f.url === cur) - (a.f.url === cur)).slice(0, 3);
  }
  const made = f => f.movieReleaseName || (/[a-z]\D*\./i.test(f.id || '') ? f.id : '');
  function subs() {
    const g = groups(), on = onTrack(), cur = curUrl(), L = g.get(lang) || { own: [], net: [] }, pref = lc(S.subLang || 'ar');
    const cnt = x => x.own.length + x.net.length, order = [...g.keys()].filter(x => cnt(g.get(x))).sort((a, b) => (b === pref) - (a === pref) || (b === 'en') - (a === 'en') || (b === lang) - (a === lang) || cnt(g.get(b)) - cnt(g.get(a)));
    const cs = cards(), rest = L.net.filter(f => opened.get(f.url) !== null && !cs.some(c => c.f === f)), file = subFileName(r.url);
    const card = (key, x, text, tag, rtl) => btn('file', key, `<q dir="auto" ${x}>${text}</q><small>${tag}</small>${i('okc')}`, `aria-pressed="${key === (cur ? 'n' + cur : on ? 't' + ix(on) : '')}"`, 'ln ' + (rtl ? 'ar' : 'ltr'));
    return head('Subtitles', 'subs', btn('on', 'on', '<span class="tg"></span>', `role="switch" aria-checked="${!!on}" aria-label="${T('Show subtitles')}"`, 'hit')) + `<div class="scroll">
      <div class="seg">${(langs ? order : order.slice(0, 3)).map(x => btn('lang', 'l' + x, `${esc(lname(x))} <small>${cnt(g.get(x))}</small>`, `data-v="${x}" aria-pressed="${x === lang}"`, 'chip')).join('')}${!langs && order.length > 3 ? btn('langs', 'langs', T('More'), '', 'chip') : ''}</div>
      ${L.own.map(t => card('t' + ix(t), `data-t="${ix(t)}"`, esc(SUBS.has(t) ? t.label : T('%s, from the video').replace('%s', lname(lc(t.language)))), esc(SUBS.has(t) ? T('Added by you') : t.label || ''), false)).join('')}
      ${cs.map(({ f, o }) => card('n' + f.url, `data-u="${esc(f.url)}"`, o ? '' : '…', (o?.exact || subName(file || '', made(f)) >= 6 ? `<span class="made">${T('Made for this copy')}</span>` : T('Another version')) + (made(f) ? ` · <bdi>${esc(made(f))}</bdi>` : ''), dirOf(lang) === 'rtl')).join('')}
      ${!files ? wait : !L.own.length && !cs.length && !rest.length ? `<p class="none">${T(r.imdb ? 'No subtitles found in this language. Search again, or add your own file.' : 'Add your own subtitle file below.')}</p>` : ''}
      ${side === 'phone' ? `<h3>${T('How they look')}</h3>${look()}` : ''}
      <div class="grp">${rest.length ? btn('more', 'more', `<span><b>${esc(T('More in %s').replace('%s', lname(lang)))} (${rest.length})</b></span>${i(more ? 'up' : 'down')}`, `aria-expanded="${more}"`, 'row') : ''}
        ${more || !cs.length && !L.own.length ? rest.slice(0, 60).map((f, n) => btn('file', 'n' + f.url, `<span><b class="rel"><bdi>${esc(made(f) || `${lname(lang)} #${n + cs.length + 1}`)}</bdi></b>${f.addon ? `<small>${esc(f.addon)}</small>` : ''}</span>`, '', 'row')).join('') : ''}
        ${btn('font', 'font', `<span><b>${T('Font')}</b><small>${T((SUB_FONTS.find(f => f[0] === S.subFont) || SUB_FONTS[0])[1])}</small></span>${i('chevR')}`, '', 'row')}
        ${TV ? '' : btn('mine', 'mine', `<span><b>${T('Your own file')}</b><small>.srt .vtt .ass .ssa</small></span>${i('folder')}`, '', 'row')}
        ${btn('link', 'link', `<span><b>${T('From a link')}</b></span>${i('link')}`, '', 'row')}
        ${r.imdb ? btn('again', 'again', `<span><b>${T('Search again')}</b></span>${i('sync')}`, '', 'row') : ''}</div></div>
      <div class="ft"><h3>${T('Timing')}${st.subDelay ? `: ${late('%s s earlier', '%s s later')}` : ''}</h3>${btn('auto', 'auto', i('wand') + T('Line up by itself'), '', 'lnk')}<div class="tm">${btn('t', 't-', i('l') + EARLIER, 'data-v="-1"')}${btn('t', 't+', T('Later') + i('r'), 'data-v="1"')}</div></div>`;
  }
  const late = (a, b) => T(st.subDelay < 0 ? a : b).replace('%s', (Math.abs(st.subDelay) / 1000).toFixed(2));
  const look = () => `<div class="look"><div><span>${T('Size')}</span>${btn('sz', 's-', '<span style="font-size:13px">A</span>', `data-v="-1" aria-label="${T('Smaller')}"`, 'stp')}${btn('sz', 's+', '<span style="font-size:20px">A</span>', `data-v="1" aria-label="${T('Bigger')}"`, 'stp')}</div>
    <div><span>${T('Place')}</span>${btn('up', 'u+', i('up'), `data-v="1" aria-label="${T('Move up')}"`, 'stp')}${btn('up', 'u-', i('down'), `data-v="-1" aria-label="${T('Move down')}"`, 'stp')}</div>
    <div><span>${T('Colour')}</span>${COL.map(([n, c, t]) => btn('col', 'col' + n, '<i></i>', `data-v="${n}" aria-label="${T(t)}" aria-pressed="${(S.subColor || 'white') === n}" style="--d:${c}"`, 'dot')).join('')}</div>${btn('box', 'box', T('Dark box'), `aria-pressed="${!!S.subBg}"`, 'chip')}</div>`;
  /** Each card's line at this moment, and the line to listen for. */
  function lines() {
    if (!box) return;
    const t = now();
    if (view === 'sub') for (const e of box.querySelectorAll('q[data-u], q[data-t]')) {
      const own = e.dataset.t != null && v.textTracks[+e.dataset.t], o = own ? { shown: cuesOf(own) } : opened.get(e.dataset.u); if (!o || !o.shown) continue;
      const on = own ? own.mode === 'showing' : e.dataset.u === curUrl(), c = lineNow(o.shown, t - (on ? st.subDelay || 0 : 0)), x = c ? plain(c.t) : '…';
      if (e.textContent !== x) e.textContent = x;
    }
    if (view === 'time') { const c = target(); for (const e of box.querySelectorAll('[data-hear]')) { const x = c ? plain(c.t) : '…'; if (e.textContent !== x) e.textContent = x; } }
  }
  const plain = t => t.replace(/<[^>]*>/g, '').replace(/\s*\n\s*/g, ' ');
  /** A track's lines at the film's times, before your own earlier / later ([] when the player keeps them to itself). */
  function cuesOf(t) {
    const s = SUBS.get(t); if (s?.shown) return s.shown;
    const d = t._shift || 0; try { return t.cues ? Array.from(t.cues, c => ({ s: c.startTime * 1000 - d, e: c.endTime * 1000 - d, t: c.text || '' })) : null; } catch { return null; }
  }
  async function pickFile(key) {
    st.subDelay = 0; ctx.alignSubs();
    if (key[0] === 't') { ctx.selectText(+key.slice(1)); return render(); }
    const url = key.slice(1), have = tracks().find(t => SUBS.get(t)?.url === url), f = files.find(x => x.url === url);
    if (have) { ctx.selectText(ix(have)); return render(); }
    if (opened.get(url) === false) opened.delete(url);
    const o = f && await load(f); if (!o) { toast("Couldn't load that subtitle"); return render(); }
    await ctx.showCues(o.cues, lname(lc(f.lang)), lc(f.lang), { fit: o.fit, exact: o.exact, sub: f });
    setTimeout(() => view === 'sub' && render(), 90);
  }
  const saved = () => { saveSettings(); applyTheme(); ctx.alignSubs(); render(); };

  // ---- timing, over the film
  const cur = () => { const t = onTrack(); return (t && cuesOf(t)) || []; };
  const target = () => { const d = st.subDelay || 0; hear = lineToHear(cur(), now() - d, hear); return hear; };
  const timing = () => { const has = cur().length > 0;
    return `<section class="tb" tabindex="-1" aria-label="${T('Subtitle timing')}">${btn('t', 'b-', i('l') + EARLIER, 'data-v="-1"', 'mv')}<div class="mid"><div class="val" aria-live="polite"></div>${has ? `<canvas aria-label="${T('Drag the subtitles onto the voice')}"></canvas>` : ''}</div>${btn('t', 'b+', i('r') + T('Later'), 'data-v="1"', 'mv')}
      <div class="acts">${has ? btn('hear', 'hear', i('ear') + `<span>${T('Press when you hear it')}<small data-hear dir="auto"></small></span>`, '', 'hear') : ''}${btn('auto', 'a2', T('By itself'), '', 'fb')}${btn('zero', 'zero', T('Reset'), '', 'fb')}${btn('done', 'done', T('Done'), '', 'fb w')}</div>
      <p class="keys" dir="${AR ? 'rtl' : 'ltr'}"><span><b>${T('Left / Right')}</b> ${T('move')}</span>${has ? `<span><b>OK</b> ${T('when you hear')} “<span data-hear dir="auto"></span>”</span>` : ''}<span><b>${T('Up')}</b> ${T('by itself')}</span><span><b>${T('Down')}</b> ${T('reset')}</span><span><b>${T('Back')}</b> ${T('done')}</span></p></section>`; };
  function val(text) { const e = box && $('.val', box); if (e) e.textContent = text || (st.subDelay ? late('Subtitles %s s earlier', 'Subtitles %s s later') : T('Subtitles as the file has them')); }
  function shift(ms, set) { st.subDelay = Math.max(-30000, Math.min(30000, set ? ms : (st.subDelay || 0) + ms)); ctx.alignSubs(); val(); }
  /** Lined up by itself again: with the film's own lines, else with the subtitle made for the release most like this file. */
  async function byItself() {
    const t = onTrack(), s = t && SUBS.get(t);
    if (view !== 'time') open('time');
    const say = m => { val(T(m)); setTimeout(() => val(), 3500); };
    const no = () => say(t && !s ? "The video's own subtitles are already in time" : "Couldn't line them up by itself. Use Earlier or Later");
    if (!s?.raw) return no();
    val(T('Listening for the right place…'));
    let refs = await ctx.filmLines(); const exact = refs.length > 0;
    if (!exact) for (const f of subRank((await ctx.online()).filter(x => x.url !== s.url), subFileName(r.url)).slice(0, 3)) { const c = await subFetch(f.url, f.lang); if (c && c.length > 40) { refs = [subStarts(c)]; break; } }
    const fit = refs.length ? await subFit(s.raw, refs) : null;
    if (onTrack() !== t || !box) return;
    if (!fit) return no();
    st.subDelay = 0; ctx.retime(t, fit.timing, exact); say('Subtitles are in time');
  }
  let lastDraw = 0;
  /** The film's time with the subtitles on it as blocks: drag them, or watch them pass the line that is now. */
  function draw(ms) {
    if (view !== 'time' || !box) return; raf = requestAnimationFrame(draw);
    if (TV && ms - lastDraw < 45) return; lastDraw = ms;                     // the TV: 20 a second are smooth enough here
    const c = $('canvas', box); if (!c) return; const W = c.clientWidth, H = c.clientHeight, dp = Math.min(3, (devicePixelRatio || 1) * k); if (!W) return;
    if (c.width !== Math.round(W * dp)) { c.width = Math.round(W * dp); c.height = Math.round(H * dp); }
    const g = c.getContext('2d'), SPAN = 11000, AT = .5, t = now(), px = W / SPAN, x0 = W * AT, X = x => x0 + (x - t) * px, d = st.subDelay || 0, TE = '#2EE6D6';
    g.setTransform(dp, 0, 0, dp, 0, 0); g.clearRect(0, 0, W, H); g.textBaseline = 'middle'; g.direction = 'ltr'; g.textAlign = 'left'; g.font = '500 11.5px "Lumio F inter", sans-serif';
    for (let s = Math.max(0, Math.ceil((t - SPAN * AT) / 1000)); s * 1000 < t + SPAN * (1 - AT); s++) { const x = X(s * 1000); g.fillStyle = '#ffffff2e'; g.fillRect(x, 0, 1, s % 2 ? 4 : 8); if (s % 2 === 0 && Math.abs(x + 18 - x0) > 30) { g.fillStyle = '#A6A6B4'; g.fillText(fmt(s * 1000), x + 5, 8); } }
    const bh = H - 28, by = 22; g.font = `700 14px ${getComputedStyle(document.documentElement).getPropertyValue('--subfont') || 'sans-serif'}`;
    const cs = cur(); let lo = 0, hi = cs.length; const from = t - SPAN * AT - 12000 - d; while (lo < hi) { const m = (lo + hi) >> 1; if (cs[m].s < from) lo = m + 1; else hi = m; }
    for (; lo < cs.length && cs[lo].s + d < t + SPAN * (1 - AT); lo++) {
      const q = cs[lo], x = X(q.s + d), w = Math.max(4, (q.e - q.s) * px - 3); if (x + w < 0) continue;
      const live = x <= x0 && x + w > x0; g.save(); g.beginPath(); rr(g, x, by, w, bh, 8); g.fillStyle = live ? '#1B5A56' : '#17302F'; g.fill(); if (live) { g.strokeStyle = TE; g.lineWidth = 3; g.stroke(); }
      g.clip(); g.fillStyle = live ? '#fff' : '#C9E4E1'; g.textAlign = 'center'; let s = q.short; if (!s || q.sw !== w) { s = plain(q.t); g.direction = SUB_AR.test(s) ? 'rtl' : 'ltr'; while (s.length > 4 && g.measureText(s).width > w - 16) s = s.replace(/…$/, '').replace(/\s?\S+$|.$/, '') + '…'; q.short = s; q.sw = w; }
      g.direction = SUB_AR.test(s) ? 'rtl' : 'ltr'; g.fillText(s, x + w / 2, by + bh / 2 + 1); g.restore();
    }
    g.fillStyle = '#fff'; g.fillRect(x0 - 1, 10, 2, H - 10); g.beginPath(); g.moveTo(x0 - 6, 4); g.lineTo(x0 + 6, 4); g.lineTo(x0, 13); g.fill();
  }
  const rr = (g, x, y, w, h, r0) => { const r = Math.min(r0, w / 2); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };   // (roundRect is newer than some TVs)
  function drag() {
    const c = $('canvas', box); if (!c) return; let p0 = null, o0 = 0;
    c.onpointerdown = e => { p0 = e.clientX; o0 = st.subDelay || 0; c.setPointerCapture(e.pointerId); };
    c.onpointermove = e => { if (p0 != null) { st.subDelay = Math.max(-30000, Math.min(30000, Math.round((o0 + (e.clientX - p0) / k / c.clientWidth * 11000) / 50) * 50)); val(); } };
    c.onpointerup = c.onpointercancel = () => { if (p0 != null) { p0 = null; shift(0); } };
  }

  // ---- drawing and pressing
  let was = '';
  const CLS = { sub: 's', eps: 'e' };
  const FIRST = '*';                                                         // the TV's highlight on the panel's main card
  function render(key) {
    if (!box) return;
    const s = box.firstChild, act = document.activeElement, keep = key === FIRST ? null : key || (box.contains(act) && act.dataset ? act.dataset.k : null), sc = $('.scroll', s), top = was === view && sc ? sc.scrollTop : 0;
    const title = view === 'time' ? '' : `<div class="top">${TV ? `<span class="ri" data-act="x">${ic('back')}</span>` : btn('x', 'x', ic('back'), `aria-label="${T('Back')}"`, 'ri')}<div><h1>${esc(r.title || '')}</h1><small>${esc(r.subtitle || '')}</small></div></div>`;
    s.innerHTML = view === 'time' ? timing() : `${title}<section class="panel ${CLS[view] || ''}" dir="${AR ? 'rtl' : 'ltr'}" aria-label="${T({ src: 'Sources', eps: 'Episodes' }[view] || 'Subtitles')}">${view === 'src' ? sources() : view === 'eps' ? episodes() : subs()}</section>${side === 'phone' ? '' : `<div class="under ${CLS[view] || ''}" dir="${AR ? 'rtl' : 'ltr'}">${view === 'sub' ? look() : ''}</div>`}`;
    const n = $('.scroll', s); if (n) n.scrollTop = top; was = view;
    if (view === 'src') compare(); if (view === 'eps') about(); if (view === 'time') { val(); drag(); }
    if (view === 'eps' && key === FIRST && n) { const c = $('.nowc', n); if (c) n.scrollTop += (c.getBoundingClientRect().top - n.getBoundingClientRect().top) / k - (side === 'side' ? 12 : 40); }   // opens on the one playing
    lines();
    const find = x => x && [...s.querySelectorAll('[data-k]')].find(b => b.dataset.k === x);
    const to = find(keep) || (TV && (view === 'time' ? $('.tb', s) : view === 'src' ? $('.best', s) || find('ref') : view === 'eps' ? $('.nowc', s) || $('.er', s) || find('s' + es) : $('.ln[aria-pressed=true]', s) || $('.ln', s) || $('.chip', s)));
    if (to && (keep || TV)) { to.focus({ preventScroll: true }); if (TV && !keep && view === 'sub') to.scrollIntoView({ block: 'nearest' }); }
    else if (keep && !TV) box.focus({ preventScroll: true });
  }
  function onFocus(e) { const x = view === 'eps' && e.target.closest?.('.er, .nowc'); if (x && seenAt !== +x.dataset.n) { seenAt = +x.dataset.n; about(); } const b = e.target.closest?.('[data-i]'); if (b && view === 'src' && peek !== +b.dataset.i) { peek = +b.dataset.i; compare(); } }
  function onKey(e) {
    const K = e.key, arrows = { ArrowLeft: () => press('b-'), ArrowRight: () => press('b+'), ArrowUp: byItself, ArrowDown: () => shift(0, true), Enter: () => $('canvas', box) && ACT.hear() };
    if (K === 'Escape' || K === 'GoBack' || K === 'BrowserBack') { e.preventDefault(); e.stopPropagation(); return view === 'time' ? open('sub', 't+') : close(); }
    if (view === 'time' && arrows[K] && (TV || K !== 'Enter' || !e.target.closest('button'))) { e.preventDefault(); e.stopPropagation(); arrows[K](); }
  }
  function press(key) { const b = [...box.querySelectorAll('.mv')].find(x => x.dataset.k === key); shift(key === 'b-' ? -250 : 250); if (b) { b.classList.add('hit1'); setTimeout(() => b.classList.remove('hit1'), 160); } }
  const ACT = {
    x: close, done: () => open('sub', 't+'), ref: () => loadSources(true), pick: d => pick(+d.i),
    all() { all = true; render('qAll'); const s = $('.scroll', box), g = $('.seg', s); if (g) s.scrollTop += (g.getBoundingClientRect().top - s.getBoundingClientRect().top) / k - 34; },
    q(d) { q = d.v; render(); }, ad() { const a = ['', ...new Set(list.map(x => x.addon).filter(Boolean))]; ad = a[(a.indexOf(ad) + 1) % a.length]; render(); },
    on() { const t = onTrack(); if (t) { lastOn = t; ctx.selectText(-1); return render(); } if (lastOn && ix(lastOn) >= 0) { ctx.selectText(ix(lastOn)); return render(); } const c = $('.ln', box); if (c) pickFile(c.dataset.k); },
    lang(d) { lang = d.v; more = false; render(); warm(); }, langs() { langs = true; render(); }, more() { more = !more; render(); }, file: d => pickFile(d.k),
    sz(d) { S.subScale = Math.max(.5, Math.min(2, Math.round((S.subScale + .1 * d.v) * 10) / 10)); saved(); }, up(d) { S.subRaise = Math.max(0, Math.min(.32, Math.round(((S.subRaise || 0) + .04 * d.v) * 100) / 100)); saved(); },
    col(d) { S.subColor = d.v; saved(); }, box() { S.subBg = !S.subBg; saved(); },
    font() { subFontSheet(() => open('sub')); }, again: () => loadSubs(true),
    mine: () => window.pickFile('.srt,.vtt,.ass,.ssa,.txt,text/*', f => f.text().then(t => ctx.addFromText(t, f.name, 'und')).then(() => setTimeout(() => { lang = 'und'; render(); }, 90))),
    link: () => promptSheet('Subtitle URL', 'https://…/subtitle.srt', u => fetch(u).then(x => x.text()).then(t => ctx.addFromText(t, u.split('/').pop().split('?')[0] || 'Subtitle', 'und')).catch(() => toast("Couldn't load that subtitle (the site may block it)"))),
    t(d) { if (!onTrack()) { if (lastOn && ix(lastOn) >= 0) ctx.selectText(ix(lastOn)); else return toast('Turn subtitles on first'); } if (view !== 'time') { shift(250 * d.v); open('time'); } else press(d.v < 0 ? 'b-' : 'b+'); },
    ep: d => pickEpisode(+d.n), bell: remind, eref: () => loadEpisodes(true), exp(d) { story = story === +d.n ? 0 : +d.n; render(); },
    sea(d) { if (es === +d.n) return; es = +d.n; seenAt = null; story = 0; render('s' + d.n); const c = $('.scroll', box); if (c) c.scrollTop = 0; if (!read.get(es)) loadEpisodes(); },
    auto: byItself, zero: () => shift(0, true),
    hear() { const c = target(); if (!c) return; shift(Math.round((now() - 150 - c.s) / 50) * 50, true); hear = null; lines(); },
  };
  function onClick(e) {
    const b = e.target.closest('[data-act]'); if (b) return ACT[b.dataset.act](b.dataset);
    if (!e.target.closest('.panel, .tb, .under')) view === 'time' ? open('sub', 't+') : close();      // the film itself
  }
  return { sources: () => open('src'), episodes: () => open('eps'), subtitles: () => open('sub'), destroy() { dead = true; if (box) close(); } };
};
