/*
 * Lumio for Samsung TVs (Tizen). The app is the website (app.js and friends) plus this file, which adds what a TV
 * needs: the remote (arrows move the highlight, OK presses, Back goes back, play / pause and the other media keys),
 * a QR code sign-in like Lumio on Android TV, and Samsung's own player (AVPlay) standing in for the video element,
 * so MKV / HEVC files, the video's own audio and subtitle tracks and 4K play the way the TV can.
 *
 * Only the Samsung app loads this (the website doesn't); each time the app opens it takes this file and the website's
 * from the live site, so they update without installing again (tools/tizen/build.py).
 * Loaded before app.js; app.js asks `window.LumioTV` at four places (sign-in, the player's video, HLS, seek pictures).
 * Everything else reads the website's globals (S, PLAYER, SB_URL, saveSession…) when it runs, after app.js loaded.
 */
(function () {
  'use strict';
  const tizen = window.tizen, avplay = window.webapis && window.webapis.avplay;
  // where this Lumio came from (the website the app loads it from), for the trailer page
  const me = document.currentScript && document.currentScript.src || '';
  const SITE = /^https:/.test(me) ? me.replace(/tv\/tv\.js.*$/, '') : 'https://akalkandari.github.io/Lumio-web/';
  document.documentElement.classList.add('tv');
  // Lay the app out 1280 x 720 and show that on the whole screen, one and a half times bigger on a 1080p TV (the size
  // Lumio on Android TV draws at). A TV that won't lay out at 1280 keeps its own width: then the page is zoomed to
  // fill it instead (tv-zoom in tv.css, by --z).
  const W = 1280;
  let vp = document.querySelector('meta[name=viewport]');
  if (!vp) { vp = document.createElement('meta'); vp.name = 'viewport'; document.head.appendChild(vp); }
  vp.content = 'width=' + W + ', user-scalable=no';
  const sized = () => {
    const z = innerWidth > W + 20 ? innerWidth / W : 1, h = document.documentElement;
    h.classList.toggle('tv-zoom', z > 1); h.style.setProperty('--z', z.toFixed(4));
  };
  sized(); requestAnimationFrame(sized); addEventListener('resize', sized);
  // The screen's height in the units the page measures things in (with zoom, browsers differ on that)
  const probe = document.createElement('i');
  probe.style.cssText = 'position:fixed;left:0;top:0;bottom:0;width:0;visibility:hidden;pointer-events:none';
  const screenH = () => { if (!probe.isConnected) document.body.appendChild(probe); return probe.getBoundingClientRect().height || innerHeight; };

  // The theme colour a little calmer than on a phone: a TV panel shows web colours brighter than the apps' own
  const calm = hex => {
    const m = /^#([0-9a-f]{6})$/i.exec(String(hex).trim()); if (!m) return null;
    let [r, g, b] = [0, 2, 4].map(i => parseInt(m[1].substr(i, 2), 16) / 255);
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    if (!d) return null;
    let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360;
    const s0 = d / (1 - Math.abs(2 * l - 1)), s1 = s0 * 0.8, c = (1 - Math.abs(2 * l - 1)) * s1, x = c * (1 - Math.abs((h / 60) % 2 - 1)), o = l - c / 2;
    [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return '#' + [r, g, b].map(v => Math.round((v + o) * 255).toString(16).padStart(2, '0')).join('');
  };
  let calmed = '';
  new MutationObserver(() => {
    const root = document.documentElement, now = root.style.getPropertyValue('--accent').trim();
    if (!now || now === calmed) return;
    const c = calm(now); if (!c) return;
    calmed = c; root.style.setProperty('--accent', c);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });

  // ---------------------------------------------------------------------------------------------- remote keys
  const KEYS = ['MediaPlayPause', 'MediaPlay', 'MediaPause', 'MediaStop', 'MediaFastForward', 'MediaRewind',
    'ChannelUp', 'ChannelDown', 'ColorF0Red', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  try { tizen.tvinputdevice.registerKeyBatch(KEYS); } catch (e) { try { KEYS.forEach(k => { try { tizen.tvinputdevice.registerKey(k); } catch (x) { /* not on this remote */ } }); } catch (x) { /* not a TV */ } }
  const CODE = { 10009: 'Back', 10252: 'MediaPlayPause', 415: 'MediaPlay', 19: 'MediaPause', 413: 'MediaStop', 417: 'MediaFastForward',
    412: 'MediaRewind', 427: 'ChannelUp', 428: 'ChannelDown', 37: 'ArrowLeft', 38: 'ArrowUp', 39: 'ArrowRight', 40: 'ArrowDown', 13: 'Enter' };
  const keyOf = e => CODE[e.keyCode] || (e.key === 'XF86Back' ? 'Back' : e.key);

  /** Sends a key to the page as if the keyboard pressed it; true when something used it. */
  function fire(key, target) {
    const ev = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
    ev.lumioTv = true;
    (target || document.activeElement || document.body).dispatchEvent(ev);
    return ev.defaultPrevented;
  }
  // the website's shared variables (declared with const / let, so not on window)
  const player = () => (typeof PLAYER !== 'undefined' && PLAYER.el) || null;
  const settings = () => (typeof S !== 'undefined' && S) || {};
  const visible = el => { const r = el.getBoundingClientRect(); if (!r.width || !r.height) return false; const s = getComputedStyle(el); return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity !== 0; };
  /** Where the highlight may go now: the open window (menu, pop-up) when there is one, else the player, else the page. */
  function scope() {
    const sheets = [...document.querySelectorAll('.sheet, .pop-bg, .lift-bg, .welcome, .trailer-full')].filter(visible);
    if (sheets.length) return sheets[sheets.length - 1];
    const p = player();
    return (p && p.querySelector('.p-err')) || p || document.body;
  }
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([type=hidden]):not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';
  const candidates = root => [...root.querySelectorAll(FOCUSABLE)].filter(el => visible(el) && !el.closest('[inert], [aria-hidden="true"]'));

  /**
   * Moves the highlight to the nearest thing in that direction (rows scroll to keep it in view). Quick on a big page:
   * positions are read once per press, and only things within a couple of screens are looked at first; whether one is
   * really shown is checked only for one that would win.
   */
  const shown = el => visible(el) && !el.closest('[inert], [aria-hidden="true"]');
  function move(dir) {
    const root = scope(), cur = document.activeElement && root.contains(document.activeElement) && document.activeElement !== document.body ? document.activeElement : null;
    if (!cur) {
      const all = candidates(root);
      if (!all.length) return false;
      focus(all.find(el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < screenH(); }) || all[0]); return true;
    }
    const els = root.querySelectorAll(FOCUSABLE), H = screenH();
    const a = cur.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2;
    const vert = dir === 'ArrowUp' || dir === 'ArrowDown';
    let best = null, bestKey = null;
    // Row by row (and column by column): the nearest line that way wins, then the one closest across it, so ↓ from
    // a chip on the left still reaches a switch on the right of the next line instead of skipping past it
    const better = (k, b) => !b || k[0] < b[0] || (k[0] === b[0] && (k[1] < b[1] || (k[1] === b[1] && k[2] < b[2])));
    // a column of its own (Settings' list, Settings' page): up and down stay inside it while there's more that way
    const grp = vert && cur.closest('.tvset-nav, .tvset-pane, .tvh-l, .tvh-r');
    const pass = (near, inGroup) => {
      for (const el of els) {
        if (el === cur || cur.contains(el) || el.contains(cur)) continue;
        if (inGroup && !grp.contains(el)) continue;
        const b = el.getBoundingClientRect();
        if (!b.width || !b.height) continue;
        if (near && (b.bottom < a.top - 2 * H || b.top > a.bottom + 2 * H)) continue;
        const bx = b.left + b.width / 2, by = b.top + b.height / 2;
        let main, cross;
        if (dir === 'ArrowRight') { if (b.left < a.right - 4 && bx <= ax + 2) continue; main = Math.max(0, b.left - a.right); cross = Math.abs(by - ay); }
        else if (dir === 'ArrowLeft') { if (b.right > a.left + 4 && bx >= ax - 2) continue; main = Math.max(0, a.left - b.right); cross = Math.abs(by - ay); }
        else if (dir === 'ArrowDown') { if (b.top < a.bottom - 4 && by <= ay + 2) continue; main = Math.max(0, b.top - a.bottom); cross = Math.abs(bx - ax); }
        else { if (b.bottom > a.top + 4 && by >= ay - 2) continue; main = Math.max(0, a.top - b.bottom); cross = Math.abs(bx - ax); }
        const overlap = vert ? Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) : Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
        // the menu at the top only when nothing else is that way (so ↑ scrolls back up the page first)
        const menu = el.closest('#nav') && !cur.closest('#nav') ? 1 : 0;
        // up / down: the next line (within 24px counts as the same line), then nearest across;
        // left / right: the same row first (overlapping), then nearest, then nearest across
        const key = vert ? [menu, Math.round(main / 24), cross] : [menu, overlap ? 0 : 1, main + cross * 2];
        if (better(key, bestKey) && shown(el)) { bestKey = key; best = el; }
      }
    };
    if (grp) {
      pass(false, true);
      if (!best && dir === 'ArrowDown') return false;
      const tab = !best && document.querySelector('#nav .nav-item.on');   // ↑ from the top of a column: the menu
      if (tab && !player()) { scrollTo(0, 0); focus(tab); return true; }
    }
    if (!best) pass(true); if (!best) pass(false);
    if (best && best.closest('#nav') && !cur.closest('#nav') && scrollY > 4 && !player()) { scrollTo(0, 0); return true; }
    if (best) { focus(best); tabFollow(best); return true; }
    if (dir === 'ArrowUp' && !player()) { scrollTo(0, 0); return true; }   // nothing above: show the top of the page
    return false;
  }
  // The menu: moving onto a tab with the arrows opens it (no need to press OK), once the highlight rests there a moment
  let tabTimer = null;
  function tabFollow(el) {
    clearTimeout(tabTimer);
    if (!el.matches('#nav .nav-item') || el.classList.contains('on')) return;
    tabTimer = setTimeout(() => { if (document.activeElement === el && !el.classList.contains('on')) location.hash = el.getAttribute('href'); }, 320);
  }
  /**
   * Puts the highlight on [el] and keeps it in view with one scroll: sideways in its row, and the page brought to put
   * it near the middle when it's near the top or bottom edge. Quick presses (or holding an arrow) jump without the
   * glide, so the page never lags behind the remote.
   */
  let lastMoveAt = 0;
  function focus(el, instant) {
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
    const now = Date.now(), quick = instant || now - lastMoveAt < 220; lastMoveAt = now;
    const behavior = quick ? 'auto' : 'smooth';
    if (el.closest('.tvd-info, .tvh-l')) { scrollTo({ top: 0, behavior }); return; }   // the title page's Play area, Search's and Live TV's own column: the page stays at its top
    const r = el.getBoundingClientRect(), h = screenH();
    const page = !player() && scope() === document.body && !el.closest('#nav');
    const centre = page && (r.top < h * 0.18 || r.bottom > h * 0.88);
    try { el.scrollIntoView({ block: centre ? 'center' : 'nearest', inline: 'nearest', behavior }); } catch (e) { el.scrollIntoView(false); }
  }
  /** Back at the start of the app leaves it (Samsung's rule for the top level). */
  function exitApp() { try { tizen.application.getCurrentApplication().exit(); } catch (e) { /* not on a TV */ } }
  const atTop = () => !location.hash || /^#\/?(home)?$/.test(location.hash);

  let okDown = 0, okTimer = null, okHeld = false;
  const SEEK = { at: 0, run: 0, to: null, go: 0 };   // the seek bar: last press, presses in a row, where you're scrubbing to
  /** The scrub bubble over the seek bar: the time you're going to and the knob there ([to] null: gone). */
  function scrubShow(seek, to, d) {
    let b = seek.querySelector('.tv-scrub');
    if (to == null) { if (b) b.remove(); seek.classList.remove('scrubbing'); return; }
    if (!b) { b = document.createElement('div'); b.className = 'tv-scrub'; b.innerHTML = '<i></i><b></b>'; seek.appendChild(b); }
    const pct = d ? Math.max(0, Math.min(100, to / d * 100)) : 0, s = Math.floor(to);
    const t = s >= 3600 ? `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    b.style.left = pct + '%'; b.querySelector('b').textContent = t;
    seek.classList.add('scrubbing');
  }
  const PANELS = '.sheet, .qp, .pop-bg, .lift-bg, .trailer-full, .welcome, .docbox, .wx';
  // the Lightning page has the remote; while a film plays, only while its Lightning controls show
  const fastOn = () => { const F = window.LumioFast; return !!F && (F.playing ? F.ctl && !document.querySelector(PANELS) : F.active && !document.querySelector('.player, ' + PANELS)); };
  const fastFront = () => fastOn() && !window.LumioFast.menu;
  addEventListener('keydown', e => {
    if (e.lumioTv) return;                       // our own copy of a key, for the page
    if (fastFront()) return;                     // the Lightning page has the keys
    if (fastOn() && window.LumioFast.menu && (e.keyCode === 40 || keyOf(e) === 'Back')) {
      // on the menu bar over a Lightning page: Down (or Back) goes back down to the page
      e.preventDefault(); e.stopPropagation(); window.LumioFast.fromMenu(); return;
    }
    const k = keyOf(e), p = player(), act = document.activeElement;
    const typing = act && act.matches && act.matches('input:not([type=checkbox]):not([type=radio]):not([type=range]), textarea');

    if (k === 'Back') {
      e.preventDefault(); e.stopPropagation();
      if (typing) { act.blur(); return; }
      if (fire('Escape')) return;                // a window, a pop-up or the player closed
      // Settings: Back from a page goes to the list first (as on Android TV)
      const row = act && act.closest && act.closest('.tvset-pane') && document.querySelector('.tvset-row.on');
      if (row) { focus(row, true); return; }
      // on a menu page (Search, Library…), Back takes the highlight up to the menu first, as on Android TV; the page
      // remembers where you were (↓ brings you back there)
      const tab = document.querySelector('#nav .nav-item.on');
      if (tab && !/^#\/search\/./.test(location.hash) && act && act !== document.body && !act.closest('#nav') && !document.querySelector('.welcome')) { focus(tab, true); scrollTo(0, 0); return; }
      if (document.querySelector('.welcome.signin, .welcome.profiles') || atTop()) return exitApp();
      history.back();
      return;
    }
    if (k === 'MediaPlayPause' || k === 'MediaPlay' || k === 'MediaPause') {
      if (!p) return;
      e.preventDefault(); e.stopPropagation();
      // choosing a spot along the bar (the film paused): Play jumps there and plays
      const F = window.LumioFast;
      if (F && F.player && F.player.scrubTo != null && k !== 'MediaPause') { F.player.commit(); return; }
      const v = PLAYER.v; if (!v) return;
      if (k === 'MediaPlay' && v.paused || k === 'MediaPause' && !v.paused || k === 'MediaPlayPause') fire('MediaPlayPause', p);
      return;
    }
    if (k === 'MediaFastForward' || k === 'MediaRewind') { if (p) { e.preventDefault(); e.stopPropagation(); fire(k === 'MediaFastForward' ? 'ArrowRight' : 'ArrowLeft', p); } return; }
    if (k === 'MediaStop') { if (p) { e.preventDefault(); e.stopPropagation(); fire('Escape', p); } return; }
    if (k === 'ChannelUp' || k === 'ChannelDown') { if (p) { e.preventDefault(); e.stopPropagation(); fire(k, p); } return; }

    const arrow = k === 'ArrowLeft' || k === 'ArrowRight' || k === 'ArrowUp' || k === 'ArrowDown';
    if (p && !document.querySelector('.sheet') && !p.querySelector('.p-err')) {
      // In the player: with the controls hidden ←/→ skip 10 s and ↑/↓/OK show the controls; with them showing,
      // the arrows move between the buttons
      const ui = p.querySelector('.p-ui'), showing = ui && !ui.classList.contains('off'), onButton = act && p.contains(act) && act !== document.body;
      // a Skip Intro / Next Episode prompt with the remote on it: OK presses it, ←/→ move between its buttons (as on Android TV)
      const prompt = act && act.closest && act.closest('.skip-pill, .upnext, .notyet');
      if (prompt && p.contains(prompt) && !showing) {
        if (k === 'Enter') { e.preventDefault(); e.stopPropagation(); act.click(); return; }
        const bs = [...prompt.querySelectorAll('button')];
        if ((k === 'ArrowLeft' || k === 'ArrowRight') && bs.length > 1) {
          e.preventDefault(); e.stopPropagation();
          const i = bs.indexOf(act); focus(bs[Math.max(0, Math.min(bs.length - 1, i + (k === 'ArrowRight' ? 1 : -1)))]);
          return;
        }
      }
      // the seek bar, as on Android TV: ←/→ go back / forward (10 s, then 30 s and a minute as you hold), from the
      // hidden controls too; OK on it plays / pauses
      const seek = p.querySelector('#seek');
      if (seek && !seek.hasAttribute('tabindex')) seek.tabIndex = 0;
      // the controls are drawn with Lightning: ←/→ move along the film there, the other keys show them
      if (window.LumioFast && window.LumioFast.playing && (arrow || k === 'Enter') && !prompt) {
        e.preventDefault(); e.stopPropagation(); window.LumioFast.playerKey(k); return;
      }
      if (seek && (k === 'ArrowLeft' || k === 'ArrowRight') && (!showing || act === seek) && !prompt && typeof PLAYER !== 'undefined' && PLAYER.v) {
        e.preventDefault(); e.stopPropagation();
        const now = Date.now(); SEEK.run = now - SEEK.at < 700 ? SEEK.run + 1 : 0; SEEK.at = now;
        const v = PLAYER.v, step = SEEK.run > 20 ? 60 : SEEK.run > 8 ? 30 : 10, d = v.duration || 0;
        // scrubbing: the knob and a time bubble move to where you're going; the film jumps there once you stop pressing
        const from = SEEK.to != null ? SEEK.to : v.currentTime;
        SEEK.to = Math.max(0, Math.min(d ? d - 2 : 1e9, from + (k === 'ArrowRight' ? step : -step)));
        scrubShow(seek, SEEK.to, d);
        clearTimeout(SEEK.go);
        SEEK.go = setTimeout(() => { const to = SEEK.to; SEEK.to = null; scrubShow(seek, null); if (to != null && PLAYER.v === v) v.currentTime = to; }, 650);
        p.dispatchEvent(new MouseEvent('mousemove', { bubbles: true }));
        if (act !== seek) focus(seek);
        return;
      }
      if (seek && act === seek && k === 'Enter') { e.preventDefault(); e.stopPropagation(); const pp = p.querySelector('#ppp'); if (pp) pp.click(); return; }
      if (arrow || k === 'Enter') {
        if (showing && onButton) {
          if (arrow) {
            e.preventDefault(); e.stopPropagation();
            // ↓ from the middle buttons: the seek bar (then the bottom row: Sources…), as on Android TV
            const first = k === 'ArrowDown' && act.closest('.p-mid') && (seek || p.querySelector('.p-btns button'));
            if (first && visible(first)) focus(first); else move(k);
            p.dispatchEvent(new MouseEvent('mousemove', { bubbles: true }));
          }
          return;   // OK presses the button
        }
        if (k === 'ArrowLeft' || k === 'ArrowRight') return;   // the player skips (its own keys)
        e.preventDefault(); e.stopPropagation();
        p.dispatchEvent(new MouseEvent('mousemove', { bubbles: true }));
        const pp = p.querySelector('#ppp'); if (pp) focus(pp);
        return;
      }
      return;
    }
    if (arrow) {
      if (typing && act.value && (k === 'ArrowLeft' || k === 'ArrowRight')) return;   // moving in the text
      if (act && act.matches('input[type=range]') && (k === 'ArrowLeft' || k === 'ArrowRight')) return;   // a slider: its own arrows
      // Settings: → from the list goes to the top of the open page
      const rtl = document.dir === 'rtl', into = rtl ? 'ArrowLeft' : 'ArrowRight';
      if (k === into && act && act.closest && act.closest('.tvset-nav')) {
        const first = candidates(document.getElementById('tvset-pane') || document.body).find(x => x.closest('.tvset-pane'));
        if (first) { e.preventDefault(); e.stopPropagation(); focus(first); return; }
      }
      e.preventDefault(); e.stopPropagation();
      // ↓ from the menu: back on the poster, row or setting you were on in this page, not whatever sits under the menu
      if (k === 'ArrowDown' && act && act.closest && act.closest('#nav')) { const el = sigFind(memo[location.hash]); if (el) { focus(el); return; } }
      if ((k === 'ArrowLeft' || k === 'ArrowRight') && heroStep(k)) return;
      move(k);
      return;
    }
    if (k === 'Enter' && act && act !== document.body) {
      // hold OK for the long-press menu (posters, profiles); a short press clicks
      if (e.repeat) { e.preventDefault(); return; }
      okDown = Date.now(); okHeld = false;
      clearTimeout(okTimer);
      okTimer = setTimeout(() => { okHeld = true; act.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true })); }, 650);
      if (!act.matches('button, a[href], input, select, textarea')) e.preventDefault();
      if (act.matches('a[href], button')) e.preventDefault();   // the click comes on release (so holding doesn't also open it)
      if (act.tagName === 'SELECT') e.preventDefault();   // its choices open as a TV panel on release (pickFrom)
    }
  }, true);
  addEventListener('keyup', e => {
    if (fastFront()) return;
    if (keyOf(e) !== 'Enter' || !okDown) return;
    clearTimeout(okTimer); okDown = 0;
    const act = document.activeElement;
    if (okHeld || !act || act === document.body) return;
    if (act.tagName === 'SELECT') return pickFrom(act);
    if (!act.matches('input, select, textarea')) act.click();
  }, true);
  /** A drop-down list (subtitle language…): its choices as a TV panel, the arrows move through them, OK picks. */
  function pickFrom(sel) {
    if (typeof sheet !== 'function') return;
    const label = sel.closest('.set-row, label, .card');
    const title = (label && label.querySelector('b') && label.querySelector('b').textContent) || '';
    sheet(title, [...sel.options].map(o => ({ t: o.textContent, on: o.selected, fn: () => {
      sel.value = o.value; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true }));
      setTimeout(() => { if (sel.isConnected) focus(sel, true); }, 60);
    } })));
  }

  // the pointer (Samsung's air mouse) still works: what's under it gets the highlight
  addEventListener('mouseover', e => { const el = e.target.closest && e.target.closest(FOCUSABLE); if (el && visible(el)) try { el.focus({ preventScroll: true }); } catch (x) { /* ignore */ } }, { passive: true });

  // a new screen: put the highlight on its first thing (once it's drawn)
  let lastHash = location.hash;
  function settle() {
    setTimeout(() => {
      const act = document.activeElement, root = scope();
      if (player() && root.closest('.player')) return;   // a video just opened: ←/→ skip and ↓ / OK bring the controls (see the keys above)
      const tp = root.querySelector('.tp'), playBtn = tp && tp.querySelector('#d-play');
      if (playBtn && visible(playBtn) && !(act && tp.contains(act))) { focus(playBtn); scrollTo(0, 0); return; }   // a title page opened: Play
      if (act && act !== document.body && root.contains(act) && visible(act)) return;
      if (regain(memo[location.hash])) return;
      const play = root.querySelector('#d-play, .tvset-row.on, .tvh-lead');   // a title page: Play / Resume; Settings: the open page; Search, Live TV: the big card
      const first = (play && visible(play) && play) || candidates(root).find(el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < screenH() && !el.closest('#nav, .tv-corner'); }) || candidates(root)[0];
      if (first) focus(first);
    }, 450);
  }
  // back on a screen you were on (Back from a title): the highlight returns to where you were, once it's drawn again
  let keys = 0;
  addEventListener('keydown', () => { keys++; }, true);
  function restore(sig) {
    const k0 = keys, until = Date.now() + 2500;
    const tick = () => {
      if (keys !== k0 || player() || (document.activeElement && document.activeElement.closest && document.activeElement.closest('#nav'))) return;
      if (Date.now() > until) return settle();   // it isn't there any more: the screen's usual first place
      const all = candidates(document.body);
      const el = byRail(sig) || (sig.href && all.find(x => x.getAttribute('href') === sig.href)) || (sig.id && all.find(x => x.id === sig.id)) || (sig.data && all.find(x => sigOf(x).data === sig.data));
      if (el) { if (document.activeElement !== el) focus(el, true); } else setTimeout(tick, 120);
    };
    setTimeout(tick, 120);
  }
  addEventListener('hashchange', () => {
    if (location.hash === lastHash) return;
    lastHash = location.hash;
    // back on a screen you were on: straight to where you were (no stop at the top on the way)
    if (memo[location.hash] && !(document.activeElement && document.activeElement.closest && document.activeElement.closest('#nav'))) restore(memo[location.hash]);
    else settle();
  });
  new MutationObserver(muts => {
    const added = muts.flatMap(m => [...m.addedNodes]).filter(n => n.nodeType === 1 && n.matches);
    if (added.some(n => n.matches('.tp') || (n.querySelector && n.querySelector('.tp')))) titlePage();
    const err = added.find(n => n.matches('.p-err'));   // a video that won't play: the highlight on its buttons (Sources first)
    if (err) setTimeout(() => { const b = err.querySelector('button'); if (b) focus(b); }, 50);
    if (added.some(n => n.matches('.sheet, .pop-bg, .lift-bg, .welcome, .player, .tp, #sheet-root > *') || (n.querySelector && n.querySelector('.tp')))) settle();
  }).observe(document.body, { childList: true, subtree: true });

  /**
   * The title page, the way Lumio on Android TV lays it out: the picture fills the screen, and the logo, the details,
   * the story, Play and the buttons sit together on its left (the episodes and the cast below). Download, Share and
   * Cast are for phones: not here.
   */
  function titlePage() {
    const tp = document.querySelector('.tp'), hero = tp && tp.querySelector('.tp-hero');
    if (!hero || hero.querySelector('.tvd-info')) return;
    const info = document.createElement('div'); info.className = 'tvd-info';
    ['.tp-head', '.tp-story', '.tp-watch', '.tp-acts'].forEach(sel => { const el = tp.querySelector(sel); if (el) info.appendChild(el); });
    hero.appendChild(info);
    ['#d-dl', '#d-share', '#d-tv'].forEach(sel => { const el = tp.querySelector(sel); if (el) el.remove(); });
    // what Play will start (the next episode for a series) is looked up now, so Play starts at once
    const hash = location.hash;
    setTimeout(() => {
      const play = document.getElementById('d-play'), m = play && location.hash === hash && /#\/streams\/(\w+)\/(\d+)\/([^/]+)\/([^/?]+)/.exec(play.getAttribute('href') || '');
      if (m && typeof prewarm === 'function') prewarm(m[1], +m[2], m[3] === '-' ? undefined : +m[3], m[4] === '-' ? undefined : +m[4]);
    }, 700);
  }
  addEventListener('load', settle);

  // ---------------------------------------------------------------------------------------------- settings rows
  /**
   * A settings line with one switch (AMOLED black, Startup sound…) is one stop for the remote: the whole line lights
   * up and OK flips its switch, as on Android TV, instead of a small switch at the far edge of the screen.
   */
  function switchRows() {
    document.querySelectorAll('.set-row:not([data-tvrow]), .erow:not([data-tvrow])').forEach(row => {
      const ctl = row.querySelectorAll(FOCUSABLE);
      if (ctl.length !== 1 || !ctl[0].classList.contains('switch')) { row.dataset.tvrow = '0'; return; }
      row.dataset.tvrow = '1'; row.tabIndex = 0; ctl[0].tabIndex = -1;
    });
  }
  document.addEventListener('click', e => {
    const row = e.target.closest && e.target.closest('[data-tvrow="1"]');
    if (row && e.target === row) { const sw = row.querySelector('.switch'); sw && sw.click(); }
  });
  new MutationObserver(switchRows).observe(document.documentElement, { childList: true, subtree: true });

  // ---------------------------------------------------------------------------------------------- keeping your place
  /**
   * Pages redraw parts of themselves (a switch flipped in Settings, the banner's next slide): the highlight goes back
   * to the same control in the new drawing instead of falling to the top of the screen.
   */
  let last = null;
  const memo = {};   // per screen: where you were, so going back puts you on the same poster
  const sigOf = el => {
    const box = el.parentElement && el.parentElement.closest('[id]');
    const data = [...el.attributes].filter(a => a.name.startsWith('data-') && !/^data-(i|ok|tvrow)$/.test(a.name)).map(a => a.name + '=' + a.value).join('&');
    // the same title can be in several rows: which row, and where in it
    const rail = el.closest('.rail'), rails = rail ? [...document.querySelectorAll('.rail')] : [];
    return { id: el.id, data, href: el.getAttribute('href'), box: box && box.id, i: box ? candidates(box).indexOf(el) : -1, txt: (el.textContent || '').trim().slice(0, 60),
      rail: rail ? [rails.indexOf(rail), [...rail.children].indexOf(el)] : null };
  };
  const byRail = sig => { if (!sig.rail) return null; const r = document.querySelectorAll('.rail')[sig.rail[0]], el = r && r.children[sig.rail[1]];
    return el && (!sig.href || el.getAttribute('href') === sig.href) ? el : null; };
  addEventListener('focusin', e => {
    const el = e.target; if (!el || el === document.body || el.closest('#nav')) return;
    last = { el, hash: location.hash, sig: sigOf(el) };
    if (!player() && scope() === document.body) memo[location.hash] = last.sig;
  }, true);
  /** The item a remembered place points at (by id, data, its row and place in it, link or words), or null. */
  function sigFind(s) {
    if (!s) return null;
    const all = candidates(scope());
    const box = s.box && s.box !== 'view' && s.i >= 0 && document.getElementById(s.box);
    return (s.id && all.find(x => x.id === s.id)) || (s.data && all.find(x => sigOf(x).data === s.data)) || (box && candidates(box)[s.i])
      || (s.href && all.find(x => x.getAttribute('href') === s.href)) || (s.txt && all.find(x => (x.textContent || '').trim().slice(0, 60) === s.txt)) || null;
  }
  function regain(s) {
    if (!s || (document.activeElement && document.activeElement !== document.body && document.activeElement.isConnected && visible(document.activeElement))) return false;
    const el = sigFind(s);
    if (!el) return false;
    focus(el);
    return true;
  }
  new MutationObserver(() => { if (last && !last.el.isConnected && last.hash === location.hash) requestAnimationFrame(() => regain(last.sig)); }).observe(document.body, { childList: true, subtree: true });

  // ---------------------------------------------------------------------------------------------- the menu
  // Out of the way while you're down in the page (as on Android TV); back when you're at the top or on it
  function menuAway() {
    const nav = document.getElementById('nav'); if (!nav) return;
    nav.classList.toggle('tv-away', scrollY > 40 && !nav.contains(document.activeElement));
  }
  addEventListener('scroll', menuAway, { passive: true }); addEventListener('focusin', menuAway);
  // the menu's lamp (its light on the open tab) follows the highlight while you're in the menu, as in the apps: that
  // light is the highlight there, no ring
  addEventListener('focusin', e => {
    const nav = document.getElementById('nav'), lamp = nav && nav.querySelector('.nav-lamp'), it = e.target.closest && e.target.closest('#nav .nav-item');
    if (!lamp) return;
    if (it) { lamp.style.opacity = 1; lamp.style.transform = `translateX(${it.offsetLeft + it.offsetWidth / 2}px)`; }
    else if (typeof placeLamp === 'function') placeLamp(nav);
  });

  // ---------------------------------------------------------------------------------------------- the banner
  // ← on its first button shows the previous title, → on its last the next one (it stays put while you're on it)
  function heroStep(dir) {
    // Home's banner, or a streaming service's cards (svx-info / svx-track)
    const act = document.activeElement, info = act && act.closest('.hero-info, .svx-info');
    const go = info && info.svxGo;   // a service's banner moves on by itself (every style, not only the cards)
    const track = info && !go && document.getElementById(info.classList.contains('svx-info') ? 'svx-track' : 'hero-track');
    if (!info || (!go && !track)) return false;
    const btns = candidates(info), i = btns.indexOf(act), rtl = document.dir === 'rtl';
    const back = (dir === 'ArrowLeft') !== rtl;
    if (back ? i > 0 : i < btns.length - 1) return false;
    if (go) { go(back ? -1 : 1); return true; }
    const c = track.children, n = c.length, w = c[1] ? Math.abs(c[1].offsetLeft - c[0].offsetLeft) : track.clientWidth, at = Math.round(Math.abs(track.scrollLeft) / w);
    const to = back ? (at - 1 + n) % n : (at + 1) % n;
    track.scrollTo({ left: (rtl ? -1 : 1) * to * w, behavior: 'smooth' });
    return true;
  }

  // ---------------------------------------------------------------------------------------------- posters come alive
  /**
   * As on Lumio for Android TV: rest on a poster and it opens out into the title's wide picture (name and details on
   * it), then its trailer plays inside (muted or with sound, as Settings → Playback → Trailer previews says).
   */
  let live = null;
  function posterOff() {
    if (!live) return;
    clearTimeout(live.t1); clearTimeout(live.t2);
    if (live.trailer) live.trailer.stop();
    const p = live.p; p.classList.remove('tvx');
    p.querySelectorAll('.tvx-bd, .tvx-info').forEach(x => x.remove());
    live = null;
  }
  function posterOn(p) {
    if (live && live.p === p) return;
    posterOff();
    const type = p.dataset.type, id = +p.dataset.id, mode = settings().trailers || 'sound';
    if (!type || !id || mode === 'off' || !p.closest('.rail') || p.classList.contains('svx-w')) return;   // (a wide card is already wide)
    const me = live = { p };
    me.t1 = setTimeout(async () => {
      if (live !== me || typeof api === 'undefined') return;
      const d = await api.details(type, id).catch(() => null);
      if (live !== me || !d || !d.backdrop_path) return;
      const art = p.querySelector('.art');
      const logo = await Promise.race([logoPath(type, id).catch(() => null), new Promise(r => setTimeout(r, 600))]);
      if (live !== me) return;
      const bd = document.createElement('img'); bd.className = 'tvx-bd'; bd.alt = ''; bd.src = IMG + 'w780' + d.backdrop_path;
      const info = document.createElement('div'); info.className = 'tvx-info';
      const meta = [typeof metaLine === 'function' ? metaLine(Object.assign({ media_type: type }, d)) : '', d.vote_average ? '★ ' + d.vote_average.toFixed(1) : ''].filter(Boolean).join('  •  ');
      info.innerHTML = (logo ? `<img class="tlogo" src="${IMG}w500${logo}" alt="">` : `<b>${esc(titleOf(d))}</b>`) + `<span>${esc(meta)}</span>`;
      art.append(bd, info);
      p.classList.add('tvx');
      setTimeout(() => { if (live === me) try { p.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' }); } catch (e) { /* old engine */ } }, 320);
      if (type === 'movie' && typeof prewarm === 'function') prewarm(type, id, undefined, undefined, true);   // its copies, looked up ahead
      const key = bestTrailer(d.videos);
      if (key) me.t2 = setTimeout(() => {
        if (live !== me || player()) return;
        me.trailer = mountTrailer(art, key, { muted: mode === 'muted', onEnd: () => { if (live === me && me.trailer) { me.trailer.stop(); me.trailer = null; } } });
        me.trailer.el.classList.add('tvx-yt');
      }, 1800);
    }, 900);
  }
  addEventListener('focusin', e => { const p = e.target.closest && e.target.closest('.poster'); if (p) posterOn(p); else posterOff(); });
  addEventListener('hashchange', posterOff);

  // ---------------------------------------------------------------------------------------------- QR sign-in
  const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const newCode = () => { const a = new Uint32Array(8); crypto.getRandomValues(a); return [...a].map(x => ABC[x % ABC.length]).join(''); };
  async function rpc(name, body) {
    const r = await fetch(`${SB_URL}/rest/v1/rpc/${name}`, { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const t = await r.text();
    if (r.status === 404 || /PGRST202/.test(t)) throw new Error("QR sign-in isn't set up on the server yet");
    if (!r.ok) throw new Error('Network error');
    try { return JSON.parse(t); } catch (e) { return null; }
  }
  let signInRun = 0;
  /** The sign-in screen on the TV: the artwork, the logo, a QR code to scan with your phone and the code to type instead. */
  async function signIn() {
    const run = ++signInRun;
    const w = signInShell();
    w.classList.add('tv-signin');
    w.querySelector('.slang').onclick = () => { const s = settings(), l = s.lang === 'ar' ? 'en' : 'ar'; raw.set('lumio.deviceLang', l); s.lang = l; applyLang(); signIn(); };
    const body = w.querySelector('.sbody');
    let code = newCode(), started = Date.now(), registered = false;
    const draw = () => {
      const url = `https://lumiotv.github.io/#/tv?c=${code}`;
      const qr = window.qrcode ? (() => { const q = qrcode(0, 'M'); q.addData(url); q.make(); return q.createSvgTag({ cellSize: 6, margin: 2, scalable: true }); })() : '';
      body.innerHTML = `<div class="tvsi"><div class="tvsi-qr">${qr}</div><div class="tvsi-txt">
        <b>${T('Scan with your phone to sign in')}</b>
        <span>${T('Or open')} <i>lumiotv.github.io/#/tv</i> ${T('and enter')}</span>
        <div class="tvsi-code">${code.slice(0, 4)}-${code.slice(4)}</div><small id="tvsi-msg"></small></div></div>`;
    };
    draw();
    if (!window.qrcode) needLib('qr').then(ok => { if (ok && run === signInRun) draw(); });
    const msg = t => { const m = document.getElementById('tvsi-msg'); if (m) m.textContent = t ? T(t) : ''; };
    while (run === signInRun && document.body.contains(w)) {
      try {
        if (Date.now() - started > 14 * 60000) { code = newCode(); started = Date.now(); registered = false; draw(); }   // codes last 15 minutes
        if (!registered) { await rpc('start_tv_link', { p_code: code }); registered = true; msg(''); }
        const refresh = await rpc('claim_tv_link', { p_code: code });
        if (typeof refresh === 'string' && refresh) {
          msg('Signing in…');
          saveSession(await authCall('token?grant_type=refresh_token', { refresh_token: refresh }));
          location.hash = '#/home'; location.reload();
          return;
        }
      } catch (e) { msg(e.message || 'Network error'); }
      await new Promise(r => setTimeout(r, 2000));
    }
  }

  // ---------------------------------------------------------------------------------------------- the player
  const toTimes = s => { const m = /(?:(\d+):)?(\d{1,2}):(\d{2})[.,](\d{1,3})/.exec(s); return m ? ((+m[1] || 0) * 3600 + +m[2] * 60 + +m[3]) * 1000 + +m[4].padEnd(3, '0') : 0; };
  /** WebVTT text → [{ from, to, text }] (ms). */
  function parseVtt(text) {
    const cues = [];
    for (const block of String(text).replace(/\r/g, '').split(/\n{2,}/)) {
      const lines = block.split('\n'), i = lines.findIndex(l => l.includes('-->'));
      if (i < 0) continue;
      const [a, b] = lines[i].split('-->');
      const t = lines.slice(i + 1).join('\n').trim();
      if (t) cues.push({ from: toTimes(a), to: toTimes(b), text: t });
    }
    return cues.sort((x, y) => x.from - y.from);
  }
  const subHtml = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/&lt;(\/?)(i|b|u)&gt;/gi, '<$1$2>').replace(/\{\\[^}]*\}/g, '').replace(/&lt;[^&]*&gt;/g, '').replace(/\\N|\n/g, '<br>');
  const langOf = x => { try { const j = JSON.parse(x.extra_info || '{}'); return (j.track_lang || j.language || '').trim(); } catch (e) { return ''; } };

  /**
   * Stands in for the player's <video> element, played by Samsung's AVPlay: the same properties, methods and events the
   * website's player uses. The picture is drawn by the TV behind the page; subtitles are drawn by Lumio on top (in
   * your subtitle size and background), from the video's own tracks (AVPlay hands us the text) or from added files.
   */
  let avWake = 0;
  function avPageBack() {
    if (window.LumioFast && window.LumioFast.playerOff) window.LumioFast.playerOff();
    else if (window.LumioFast && window.LumioFast.sleep) window.LumioFast.sleep(false);
    setTimeout(() => crumb(null), 3000);   // the page is back and the TV kept going: nothing to report
  }
  /*
   * What the player was doing, kept on the TV while it plays: if the TV closes Lumio, the next start reports it
   * (what it was doing, how far in, the picture size, the page's memory), since a closed app can't report anything.
   */
  let avCur = null, avWhat = '', avT0 = 0, avBeat = 0, avBeats = 0;
  const avTrail = [];
  // Kept in IndexedDB, which writes in the background: localStorage writes wait for the TV's storage, and while a 4K
  // film fills its buffer that wait froze the whole page for a minute
  let diagDb = null;
  const diag = () => diagDb || (diagDb = new Promise((ok, no) => {
    const r = indexedDB.open('lumio-diag', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  }));
  const diagPut = (k, val) => diag().then(db => { const os = db.transaction('kv', 'readwrite').objectStore('kv'); if (val == null) os.delete(k); else os.put(val, k); }).catch(() => {});
  const diagTake = k => diag().then(db => new Promise(ok => {
    const os = db.transaction('kv', 'readwrite').objectStore('kv'), r = os.get(k);
    r.onsuccess = () => { os.delete(k); ok(r.result || null); }; r.onerror = () => ok(null);
  })).catch(() => null);
  let crumbDue = 0;
  function crumb(what, v) {
    try {
      if (!what) { avCur = null; clearInterval(avBeat); avBeat = 0; clearTimeout(crumbDue); crumbDue = 0; return diagPut('crumb', null); }
      avWhat = what; if (v) avCur = v;
      // every 3 s while a film is open: the report then tells whether the page was still running when it stopped
      if (!avBeat) avBeat = setInterval(() => { if (avCur) { avBeats++; crumb(avWhat); } }, 3000);
      if (crumbDue) return;   // at most one write a second
      crumbDue = setTimeout(() => {
        crumbDue = 0; const v = avCur; if (!v) return;
        const m = performance.memory;
        diagPut('crumb', { what: avWhat, at: Date.now(), t: Math.round(v._now() / 1000), size: v.videoWidth ? v.videoWidth + 'x' + v.videoHeight : '',
          buf: !!v._buf, heap: m ? Math.round(m.usedJSHeapSize / 1048576) : 0, trail: avTrail.slice(), t0: avT0, beats: avBeats,
          copy: PLAYER.req ? { url: PLAYER.req.url, traits: PLAYER.req.traits || [] } : null });
      }, 1000);
    } catch (e) { /* no storage */ }
  }
  /** One step of the player, with the seconds since the film was opened (the report's timeline). */
  function step(what) {
    avTrail.push(Math.round((Date.now() - avT0) / 100) / 10 + ' ' + what);
    if (avTrail.length > 30) avTrail.shift();
    if (avCur) crumb(avWhat);
  }
  // Back while a film is open and the controls (drawn with Lightning) don't react within 1.5 s: the player closes
  // anyway, so a stuck drawing can't trap you in a frozen film
  addEventListener('keydown', e => {
    // moving along the bar: previews read nothing until the film is calm again
    if (avCur && /^Arrow(Left|Right)$/.test(e.key) && PLAYER.thumbs && PLAYER.v && !PLAYER.v.paused) PLAYER.thumbs.hold(20000);
    if (!avCur || keyOf(e) !== 'Back') return;
    const F = window.LumioFast, ctl = !!(F && F.ctl), el = PLAYER.el, choosing = () => !!(F && F.player && F.player.scrubTo != null), was = choosing();
    step('Back' + (ctl ? ' (controls on)' : '') + (was ? ' (choosing a spot)' : ''));
    setTimeout(() => {
      if (!el || PLAYER.el !== el || (F && !!F.ctl !== ctl) || choosing() !== was) return;   // something reacted
      step('Back: nothing reacted, closing');
      try { closePlayer(); } catch (err) { step('close failed: ' + err.message); }
    }, 1500);
  }, true);
  // the TV took the drawing's graphics memory back (the controls then freeze)
  addEventListener('webglcontextlost', () => { if (avCur) step('drawing lost its graphics memory'); }, true);
  addEventListener('error', e => { if (avCur) step('error: ' + String(e.message).slice(0, 80)); });
  addEventListener('unhandledrejection', e => { if (avCur) step('rejection: ' + String(e.reason && e.reason.message || e.reason).slice(0, 80)); });
  class AvVideo extends EventTarget {
    constructor(host) {
      super();
      this.host = host;
      const obj = document.createElement('object'); obj.type = 'application/avplayer'; obj.className = 'tv-av';
      const old = host.querySelector('video'); if (old) old.replaceWith(obj); else host.prepend(obj);
      this.sub = document.createElement('div'); this.sub.className = 'tv-sub'; host.appendChild(this.sub);
      this._src = ''; this._paused = true; this._t = 0; this._dur = NaN; this._rate = 1; this._want = false; this._state = 'NONE';
      this.readyState = 0; this.videoWidth = 0; this.videoHeight = 0; this.seeking = false; this.ended = false; this.volume = 1; this.muted = false; this.style = obj.style;
      this._tracks = []; this._audio = []; this._audioOn = -1; this._textOn = -2; this._ext = new Map(); this._subTimer = null; this._lastTu = 0; this._tAt = 0; this._buf = false; this._delay = 0;
      this._rulerOn = -1; this._ruler = []; this._rulerFor = null; this._rulerTried = 0;
      this.buffered = { length: 1, start: () => 0, end: () => this._t / 1000 };
      new MutationObserver(() => this._fit()).observe(host, { attributes: true, attributeFilter: ['class'] });
      this._vis = () => { step(document.hidden ? 'to background' : 'back from background'); try { if (document.hidden) { if (this._state !== 'NONE') avplay.suspend(); } else if (this._state !== 'NONE') avplay.restore(); } catch (e) { /* ignore */ } };
      document.addEventListener('visibilitychange', this._vis);
      document.documentElement.classList.add('tv-playing');
      // a film closed a moment ago and its page hasn't come back yet: back now, then this film takes over (as before)
      if (avWake) { clearTimeout(avWake); avWake = 0; avPageBack(); }
      // the controls are drawn with Lightning over the film (or, without it, Lightning steps aside)
      if (window.LumioFast && window.LumioFast.playerOn) setTimeout(() => window.LumioFast.playerOn(), 0);
      else if (window.LumioFast && window.LumioFast.sleep) window.LumioFast.sleep(true);
      // added subtitles are checked ten times a second against the smooth clock below, so each line comes and goes on time
      this._tick = setInterval(() => { if (this.host.isConnected) this._drawExt(); else clearInterval(this._tick); }, 100);
    }
    _emit(type) { this.dispatchEvent(new Event(type)); }
    get src() { return this._src; } set src(url) { this._open(url); }
    get currentSrc() { return this._src; }
    get paused() { return this._paused; }
    get duration() { return this._dur; }
    /**
     * Where the film is now, in ms. The TV says so only a couple of times a second, so between its reports the time
     * runs on by the clock (it stops while paused, seeking or loading).
     */
    _now() {
      if (this._state !== 'PLAYING' || this._paused || this.seeking || this._buf || !this._tAt) return this._t;
      return this._t + Math.min(1500, (performance.now() - this._tAt) * this._rate);
    }
    _mark(ms) { this._t = ms; this._tAt = performance.now(); }
    get currentTime() { return this._now() / 1000; }
    set currentTime(s) {
      const ms = Math.max(0, Math.round(s * 1000));
      this._t = ms; this.seeking = true; this._emit('seeking');
      if (this._state === 'NONE' || this._state === 'IDLE') { this._startAt = ms; return; }
      if (this._seekBusy) { this._seekNext = ms; step('seek later ' + Math.round(ms / 1000)); return; }   // one seek at a time: quick presses go to the last place asked for
      this._seekBusy = true; this._calm = Date.now(); if (PLAYER.thumbs) PLAYER.thumbs.hold(20000);
      step('seek ' + Math.round(ms / 1000) + ' (' + this._state + (this._buf ? ', loading' : '') + ')');
      const done = () => {
        step('seeked');
        this._seekBusy = false;
        if (this._seekNext != null) { const n = this._seekNext; this._seekNext = null; this.currentTime = n / 1000; return; }
        this.seeking = false; this._mark(this._t); this._emit('seeked'); this._emit('timeupdate');
      };
      const s0 = Date.now();
      try {
        avplay.seekTo(ms, done, done);
        // Samsung's player holds the whole page until the server answers the jump (13.7 s seen with TorBox)
        const took = Date.now() - s0;
        step('seek asked' + (took > 2000 ? ' after ' + (took / 1000).toFixed(1) + ' s' : ''));
        if (took > 2000) (this._slow = this._slow || []).push((took / 1000).toFixed(1));
      } catch (e) { step('seek refused ' + e.message); this._seekBusy = false; this.seeking = false; }
    }
    /** Subtitle timing in ms: more than 0 shows them later, less than 0 sooner (for the film's own ones too). */
    get subDelay() { return this._delay; }
    set subDelay(ms) {
      this._delay = +ms || 0; this._lastExt = null;
      try { avplay.setSubtitlePosition(this._delay); } catch (e) { /* older TVs: only added subtitles move */ }
    }
    get playbackRate() { return this._rate; }
    set playbackRate(x) {
      // AVPlay plays at whole speeds only (1×, 2×…): the nearest one it has
      const r = x >= 1.75 ? 2 : 1;
      try { if (this._state === 'PLAYING') avplay.setSpeed(r); this._rate = r; } catch (e) { this._rate = 1; }
      if (r !== x && window.toast) toast(r === 1 ? 'This TV plays at normal speed or 2×' : '2×');
    }
    get audioTracks() {
      if (!this._audio.length) return null;
      const self = this, list = this._audio.map((a, i) => ({ label: a.label, language: a.lang, get enabled() { return self._audioOn === i; },
        set enabled(on) { if (on && self._audioOn !== i) { try { avplay.setSelectTrack('AUDIO', a.index); self._audioOn = i; } catch (e) { /* ignore */ } } } }));
      return list;
    }
    get textTracks() { return this._tracks; }
    setAttribute() {} getAttribute() { return null; }
    removeAttribute(n) { if (n === 'src') this._close(); }
    load() { this._close(); }
    canPlayType() { return 'probably'; }
    appendChild(tr) {
      const t = tr.track || { kind: tr.kind, label: tr.label, language: tr.srclang, mode: 'disabled' };
      this._tracks.push(t);
      fetch(tr.src).then(r => r.text()).then(x => {
        const cues = parseVtt(x);
        // as given (the ruler lines them up from these): {s, e} in ms, the shape the page's line-up reads
        cues.forEach(c => { c._s = c.from; c._e = c.to; }); cues._file = cues.map(c => ({ s: c.from, e: c.to, t: c.text }));
        this._ext.set(t, cues);
      }).catch(() => {});
      return tr;
    }
    play() {
      this._want = true;
      if (this._state === 'READY' || this._state === 'PAUSED') {
        step('play'); try { avplay.play(); step('playing'); if (this._rate !== 1) avplay.setSpeed(this._rate); this._state = 'PLAYING'; this._mark(this._t); } catch (e) { return Promise.reject(e); }
        if (this._paused) { this._paused = false; this._emit('play'); this._emit('playing'); }
      }
      return Promise.resolve();
    }
    pause() {
      this._want = false;
      if (this._state === 'PLAYING') { step('pause'); const t = this._now(); try { avplay.pause(); this._state = 'PAUSED'; this._t = t; } catch (e) { /* ignore */ } }
      if (!this._paused) { this._paused = true; this._emit('pause'); }
    }
    _open(url) {
      this._close(true);
      this._src = url; if (!url) return;
      avTrail.length = 0; avT0 = Date.now(); avBeats = 0; crumb('opening', this); step('open'); this._mode = null; this._calm = Date.now();
      const self = this;
      try {
        avplay.open(url); this._state = 'IDLE'; step('opened');
        // (no SET_MODE_4K: it's for adaptive streams, and with a 4K file it froze the TV's page while getting it ready)
        avplay.setDisplayRect(0, 0, 1920, 1080);
        // start once a few seconds are ready (and carry on after a stall with a little more), not the TV's larger default
        try { avplay.setBufferingParam('PLAYER_BUFFER_FOR_PLAY', 'PLAYER_BUFFER_SIZE_IN_SECOND', 3); avplay.setBufferingParam('PLAYER_BUFFER_FOR_RESUME', 'PLAYER_BUFFER_SIZE_IN_SECOND', 6); } catch (e) { /* older TVs */ }
        this._fit();
        avplay.setListener({
          onbufferingprogress() {},
          onbufferingcomplete() { step('loaded'); self._buf = false; self._mark(self._t); self.host.classList.remove('loading'); self._emit('canplay'); if (!self._paused) self._emit('playing'); },
          oncurrentplaytime(ms) { self._mark(ms); const now = Date.now(); if (now - self._lastTu > 240) { self._lastTu = now; self._emit('timeupdate'); } if (now - (self._crumbAt || 0) > 20000) { self._crumbAt = now; crumb('playing', self); }
            // previews start after 30 calm seconds of playing (no loading, no jumps)
            if (PLAYER.thumbs === undefined && PLAYER.v === self && self._dur > 0 && now - (self._calm || now) > 30000) startPictures(); },
          onbufferingstart() { self._t = self._now(); self._buf = true; self._calm = Date.now(); if (PLAYER.thumbs) PLAYER.thumbs.hold(20000); self._emit('waiting'); self.host.classList.add('loading'); step('loading'); crumb('loading', self); },
          onstreamcompleted() { step('ended'); self.ended = true; self._paused = true; self._state = 'PAUSED'; self._emit('pause'); self._emit('ended'); },
          onevent(type, data) { step('event ' + type + (data ? ' ' + String(data).slice(0, 40) : '')); },
          onerror(err) { step('player error ' + err); self._emit('error'); },
          onsubtitlechange(duration, text) { if (self._rulerOn >= 0) self._heardRuler(text, +duration || 0); else self._showInternal(text, +duration || 3000); },
        });
      } catch (e) { setTimeout(() => this._emit('error'), 0); return; }
      this._emit('loadstart');
      step('preparing');
      avplay.prepareAsync(() => {
        step('prepared');
        if (this._src !== url) return;
        this._state = 'READY'; this.readyState = 4;
        try { this._dur = avplay.getDuration() / 1000 || NaN; } catch (e) { this._dur = NaN; }
        step('duration ' + Math.round(this._dur || 0) + ' s');
        this._readTracks(); step('tracks ' + this.videoWidth + 'x' + this.videoHeight + ', ' + this._audio.length + ' audio');
        if (this._delay) try { avplay.setSubtitlePosition(this._delay); } catch (e) { /* older TVs */ }
        if (this._startAt) { const at = this._startAt; this._startAt = 0; step('seek to ' + Math.round(at / 1000) + ' s'); try { avplay.seekTo(at); } catch (e) { /* ignore */ } step('seek asked'); }
        // the film starts first, then the page hears it's ready (a page update that stalls can't hold the film back)
        if (this._want || this.autoplay !== false) this.play();
        for (const ev of ['loadedmetadata', 'loadeddata', 'canplay']) { step('tell ' + ev); this._emit(ev); }
        step('page told');
      }, err => { step('prepare failed ' + err); if (this._src === url) this._emit('error'); });
    }
    _readTracks() {
      let info = [];
      try { info = avplay.getTotalTrackInfo() || []; } catch (e) { /* none */ }
      const self = this;
      // the picture's size (for the 4K / 1080p tag)
      try { const vid = info.find(x => x.type === 'VIDEO'), j = JSON.parse((vid && vid.extra_info) || '{}'); this.videoWidth = +j.Width || 0; this.videoHeight = +j.Height || 0; } catch (e) { /* not said */ }
      this._audio = info.filter(x => x.type === 'AUDIO').map((x, i) => ({ index: x.index, lang: langOf(x), label: (langName(langOf(x)) || `Track ${i + 1}`) }));
      try { const cur = avplay.getCurrentStreamInfo().find(x => x.type === 'AUDIO'); this._audioOn = Math.max(0, this._audio.findIndex(a => a.index === (cur && cur.index))); } catch (e) { this._audioOn = 0; }
      const own = info.filter(x => x.type === 'TEXT').map((x, i) => {
        const t = { kind: 'subtitles', label: `${langName(langOf(x)) || T('Subtitles') + ' ' + (i + 1)} · ${T('In video')}`, language: langOf(x), _av: x.index, _mode: 'disabled' };
        Object.defineProperty(t, 'mode', { get() { return t._mode; }, set(m) { t._mode = m; self._syncText(); }, enumerable: true });
        return t;
      });
      this._tracks.unshift(...own);
      try { avplay.setSilentSubtitle(true); } catch (e) { /* ignore */ }
      this._emit('addtrack');
    }
    /** The video's own subtitles: AVPlay sends the text only for the track we picked (and none when turned off). */
    _syncText() {
      const on = this._tracks.find(t => t.mode === 'showing' && t._av != null);
      const idx = on ? on._av : -1;
      if (idx === this._textOn) return;
      this._textOn = idx; this._showInternal('', 0);
      if (idx >= 0) this._rulerOn = -1;                                  // you picked one of its own: it shows
      try { if (idx >= 0) { avplay.setSelectTrack('TEXT', idx); avplay.setSilentSubtitle(false); } else if (this._rulerOn < 0) avplay.setSilentSubtitle(true); } catch (e) { /* ignore */ }
    }
    /**
     * The film's own subtitles as the ruler (like the Android app): while one of Lumio's added subtitles shows, one of
     * the film's own tracks (English first) is picked out of sight; AVPlay hands over its lines as they come, always in
     * time with this file, and the added subtitle is lined up with them (the page's subFit). Nothing of it is drawn.
     */
    _startRuler(ext) {
      if (this._rulerFor === ext || this._textOn >= 0 || typeof subFit !== 'function') return;
      const own = this._tracks.filter(t => t._av != null);
      if (!own.length) return;
      const pick = own.find(t => /^en/i.test(t.language || '')) || own[0];
      this._rulerFor = ext; this._ruler = []; this._rulerTried = 0; this._rulerOn = pick._av;
      try { avplay.setSelectTrack('TEXT', pick._av); avplay.setSilentSubtitle(false); step('ruler on'); } catch (e) { this._rulerOn = -1; }
    }
    _heardRuler(text, ms) {
      if (!text || this.seeking) return;
      const at = this._now(), last = this._ruler[this._ruler.length - 1];
      if (last && Math.abs(last.s - at) < 120 && last.t === text) return;  // the same line told twice
      this._ruler.push({ s: at, e: at + (ms || 2000), t: text });
      const n = this._ruler.length;
      if ((n === 40 || n === 120) && this._rulerTried < n) { this._rulerTried = n; this._lineUp(); }
    }
    async _lineUp() {
      const ext = this._rulerFor, cues = ext && this._ext.get(ext);
      if (!cues || cues.length < 20 || !cues._file) return;
      const fit = await subFit(cues._file, [this._ruler.slice().sort((a, b) => a.s - b.s)]);
      if (!fit || !fit.moved || this._rulerFor !== ext || this._ext.get(ext) !== cues) return;
      const tm = fit.timing;
      for (const c of cues) { c.from = c._s * tm.scale + tm.off; c.to = c._e * tm.scale + tm.off; }
      this._lastExt = null; step('ruler moved ' + Math.round(tm.off) + ' ms');
      toast(`${T("Subtitles matched to the video's own subtitles")} (${tm.off >= 0 ? '+' : '−'}${(Math.abs(tm.off) / 1000).toFixed(1)} s)`);
    }
    _showInternal(text, ms) {
      clearTimeout(this._subTimer);
      if (this._textOn < 0 || !text) { if (!this._extOn) this.sub.innerHTML = ''; return; }
      this._paint(text);
      this._subTimer = setTimeout(() => { if (this._textOn >= 0) this.sub.innerHTML = ''; }, ms);
    }
    /** Added subtitles (online, imported): the line for now, drawn a few times a second. */
    _drawExt() {
      this._syncText();
      const on = this._tracks.find(t => t.mode === 'showing' && t._av == null);
      this._extOn = !!on;
      if (on && this._ext.has(on)) this._startRuler(on);
      if (!on) { if (this._textOn < 0 && this.sub.innerHTML) this.sub.innerHTML = ''; return; }
      const cues = this._ext.get(on) || [], t = this._now() - this._delay;
      const c = cues.filter(x => x.from <= t && x.to > t).map(x => x.text).join('\n');
      if (c !== this._lastExt) { this._lastExt = c; if (c) this._paint(c); else this.sub.innerHTML = ''; }
    }
    _paint(text) {
      const st = settings();
      this.sub.style.fontSize = `${Math.round(44 * (st.subScale || 1))}px`;
      this.sub.classList.toggle('box', st.subBg !== false);
      this.sub.innerHTML = `<span>${subHtml(text)}</span>`;
    }
    _fit() {
      // only when the fit changes: the player's class also changes on every loading / seeking, and calling Samsung's
      // player then (mid-seek in a 4K film) made the page wait on it
      const mode = this.host.classList.contains('zoom') || this.host.classList.contains('fill') ? 'PLAYER_DISPLAY_MODE_FULL_SCREEN' : 'PLAYER_DISPLAY_MODE_LETTER_BOX';
      if (mode === this._mode || this._state === 'NONE') return;
      try { avplay.setDisplayMethod(mode); this._mode = mode; step('fit ' + (mode.includes('FULL') ? 'fill' : 'whole')); } catch (e) { /* not ready */ }
    }
    _close(reopening) {
      if (this._state !== 'NONE') step('stopping');
      // still getting ready (it may be stuck there): only close it, as stopping a player that never started can hang
      try { if (this._state === 'IDLE') { avplay.close(); step('closed unready'); } else if (this._state !== 'NONE') { avplay.stop(); avplay.close(); step('stopped'); } } catch (e) { step('stop failed'); }
      this._state = 'NONE'; this._paused = true; this.readyState = 0; this._t = 0; this._tAt = 0; this._buf = false; this._dur = NaN; this._audio = []; this._textOn = -2;
      this._tracks = this._tracks.filter(t => t._av == null);
      this.sub.innerHTML = '';
      if (!reopening && !this._gone) {
        this._gone = true; crumb('leaving the film', this); step('closed');
        if (this._slow) {                                   // jumps the page waited on: which kinds of copies are slow to jump
          const tr = (PLAYER.req && PLAYER.req.traits || []).join(' ');
          fetch(SB_URL + '/rest/v1/crash_reports', { method: 'POST',
            headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
            body: JSON.stringify({ platform: 'tv', device: 'Samsung TV', message: ('SEEKS · ' + this._slow.length + ' slow: ' + this._slow.join(', ') + ' s · copy ' + tr).slice(0, 500) }) }).catch(() => {});
          this._slow = null;
        }
        clearInterval(this._tick); document.removeEventListener('visibilitychange', this._vis); document.documentElement.classList.remove('tv-playing');
        // the page behind comes back once the TV has let go of the film: redrawing it (its pictures, a trailer) while
        // a 4K film's memory is still being freed ran the TV out of memory, and it closed Lumio on Back
        clearTimeout(avWake); avWake = setTimeout(() => { avWake = 0; avPageBack(); }, 900);
      }
    }
  }

  // ---------------------------------------------------------------------------------------------- seek previews
  /*
   * Pictures over the seek bar, made the way the Android app makes them (Stremio Origin's way): an MKV film carries
   * its own index of key pictures (its "Cues"). That index is read once; each preview is then one small ranged read
   * of just that key picture's bytes, decoded by the page itself (WebCodecs) into a small picture. No second Samsung
   * player, nothing saved on the TV. They start on the first press along the bar (not on their own: extra reads of the
   * film beside the TV's own stream are kept to when they're wanted), one read at a time. Order: where you're moving
   * to, then around where the film is, then spread over the film; nothing in the background while it's loading.
   */
  const Mkv = (() => {
    const EBML = 0x1A45DFA3, SEGMENT = 0x18538067, SEEKHEAD = 0x114D9B74, INFO = 0x1549A966, TRACKS = 0x1654AE6B,
      CUES = 0x1C53BB6B, CLUSTER = 0x1F43B675;
    /** A variable-length number (EBML): value, length; ids keep their marker bits; unknown = all value bits set. */
    function vint(b, i, id) {
      if (i >= b.length) return null;
      const first = b[i];
      let len = 1, mask = 0x80;
      while (len <= 8 && !(first & mask)) { mask >>= 1; len++; }
      if (len > 8 || i + len > b.length) return null;
      let v = id ? first : first & (mask - 1), ones = (first & (mask - 1)) === mask - 1;
      for (let j = 1; j < len; j++) { v = v * 256 + b[i + j]; if (b[i + j] !== 255) ones = false; }
      return { value: v, len, unknown: !id && ones };
    }
    function elem(b, i) {
      const id = vint(b, i, true); if (!id) return null;
      const sz = vint(b, i + id.len); if (!sz) return null;
      const data = i + id.len + sz.len, size = sz.unknown ? null : sz.value;
      return { id: id.value, data, size, end: data + (size || 0) };
    }
    const uint = (b, from, len) => { let v = 0; for (let j = 0; j < len; j++) v = v * 256 + b[from + j]; return v; };
    const float = (b, from, len) => { const d = new DataView(b.buffer, b.byteOffset + from, len); return len === 4 ? d.getFloat32(0) : len === 8 ? d.getFloat64(0) : 0; };
    function children(b, from, to, each) {
      let i = from;
      while (i < to) {
        const e = elem(b, i); if (!e || e.size == null || e.data + e.size > b.length) return;
        each(e); i = e.data + e.size;
      }
    }
    /** The film's index, or null (not an MKV, no index, or no video track). read(offset, len) → Uint8Array. */
    async function index(read) {
      const head = await read(0, 128 * 1024);
      const no = why => { throw new Error(why + ' · starts ' + Array.from(head.subarray(0, 12), x => (x < 16 ? '0' : '') + x.toString(16)).join(' ')); };
      const ebml = elem(head, 0); if (!ebml || ebml.id !== EBML || ebml.size == null) no('not an MKV');
      const seg = elem(head, ebml.end); if (!seg || seg.id !== SEGMENT) no('no MKV segment');
      const segStart = seg.data, seeks = new Map();
      let scale = 1e6, duration = 0, track = null, codec = '', config = null, w = 0, h = 0;
      const readSeekHead = (b, from, to) => children(b, from, to, s => {
        if (s.id !== 0x4DBB) return;
        let id = null, pos = null;
        children(b, s.data, s.end, c => { if (c.id === 0x53AB) id = uint(b, c.data, c.size); if (c.id === 0x53AC) pos = uint(b, c.data, c.size); });
        if (id != null && pos != null && !seeks.has(id)) seeks.set(id, pos);
      });
      const readTracks = (b, from, to) => children(b, from, to, t => {
        if (t.id !== 0xAE || track != null) return;
        let num = 0, type = 0, cid = '', priv = null, pw = 0, ph = 0;
        children(b, t.data, t.end, c => {
          if (c.id === 0xD7) num = uint(b, c.data, c.size);
          else if (c.id === 0x83) type = uint(b, c.data, c.size);
          else if (c.id === 0x86) cid = String.fromCharCode.apply(null, b.subarray(c.data, c.end));
          else if (c.id === 0x63A2) priv = b.slice(c.data, c.end);
          else if (c.id === 0xE0) children(b, c.data, c.end, v => { if (v.id === 0xB0) pw = uint(b, v.data, v.size); if (v.id === 0xBA) ph = uint(b, v.data, v.size); });
        });
        if (type === 1) { track = num; codec = cid; config = priv; w = pw; h = ph; }
      });
      const readInfo = (b, from, to) => children(b, from, to, c => {
        if (c.id === 0x2AD7B1) scale = uint(b, c.data, c.size);
        if (c.id === 0x4489) duration = float(b, c.data, c.size);
      });
      // the top of the Segment: SeekHead, Info, Tracks (until the first Cluster)
      let i = seg.data;
      while (i < head.length - 12) {
        const e = elem(head, i);
        if (!e || e.id === CLUSTER || e.size == null) break;
        if (e.end > head.length) {
          if (e.id === TRACKS || e.id === INFO || e.id === SEEKHEAD) {
            const b = await read(i, Math.min(e.end - i, 4 * 1024 * 1024)), inner = elem(b, 0);
            if (!inner) break;
            if (e.id === TRACKS) readTracks(b, inner.data, b.length); else if (e.id === INFO) readInfo(b, inner.data, b.length); else readSeekHead(b, inner.data, b.length);
          }
          i = e.end; if (i >= head.length) break; else continue;
        }
        if (e.id === SEEKHEAD) readSeekHead(head, e.data, e.end);
        else if (e.id === INFO) readInfo(head, e.data, e.end);
        else if (e.id === TRACKS) readTracks(head, e.data, e.end);
        i = e.end;
      }
      // an element further on: one read when it fits the guess
      const at = async (pos, max, guess = 256 * 1024) => {
        let b = await read(segStart + pos, guess);
        const e = elem(b, 0); if (!e || e.size == null || e.size > max) return null;
        const need = e.data + e.size;
        b = b.length < need ? await read(segStart + pos, need) : b.subarray(0, need);
        return [b, e];
      };
      if (track == null && seeks.has(TRACKS)) { const r = await at(seeks.get(TRACKS), 4 * 1024 * 1024); if (r) readTracks(r[0], r[1].data, r[0].length); }
      if (!seeks.has(CUES) && seeks.has(SEEKHEAD)) { const r = await at(seeks.get(SEEKHEAD), 1024 * 1024, 4096); if (r && r[1].id === SEEKHEAD) readSeekHead(r[0], r[1].data, r[0].length); }
      if (track == null) no('no video track found');
      if (!seeks.has(CUES)) no('no index of key pictures listed (' + seeks.size + ' entries)');
      const cr = await at(seeks.get(CUES), 32 * 1024 * 1024); if (!cr || cr[1].id !== CUES) no('the index is not where the file says');
      const [cues, ce] = cr, keys = [];
      children(cues, ce.data, cues.length, p => {
        if (p.id !== 0xBB) return;
        let time = -1; const pos = [];
        children(cues, p.data, p.end, c => {
          if (c.id === 0xB3) time = uint(cues, c.data, c.size);
          if (c.id === 0xB7) {
            let tr = 0, cl = -1, rel = null;
            children(cues, c.data, c.end, q => { if (q.id === 0xF7) tr = uint(cues, q.data, q.size); else if (q.id === 0xF1) cl = uint(cues, q.data, q.size); else if (q.id === 0xF0) rel = uint(cues, q.data, q.size); });
            pos.push([tr, cl, rel]);
          }
        });
        const hit = pos.find(x => x[0] === track && x[1] >= 0);
        if (hit && time >= 0) keys.push({ ms: time * scale / 1e6, cluster: segStart + hit[1], rel: hit[2] });
      });
      if (!keys.length) no('the index lists no key pictures of the video');
      keys.sort((a, b) => a.ms - b.ms);
      return { track, codec, config, width: w, height: h, durationMs: duration * scale / 1e6, keys };
    }
    /** The video frame in the SimpleBlock / BlockGroup at [at] of [b] (read from [base]); fetches the rest if cut off. */
    async function block(read, b, at, base, track) {
      const e = elem(b, at); if (!e || e.size == null) return null;
      if (e.data + e.size > b.length) {
        const more = await read(base + at, e.data - at + e.size), nb = new Uint8Array(at + more.length);
        nb.set(more, at); b = nb;
      }
      let from = e.data, to = e.data + e.size;
      if (e.id === 0xA0) {                                         // BlockGroup → its Block
        let found = false;
        children(b, e.data, to, c => { if (c.id === 0xA1 && !found) { from = c.data; to = c.end; found = true; } });
        if (!found) return null;
      } else if (e.id !== 0xA3) return null;
      const tn = vint(b, from); if (!tn || tn.value !== track) return null;
      if (b[from + tn.len + 2] & 0x06) return null;                // laced: not a single picture
      return b.slice(from + tn.len + 3, to);
    }
    /** The bytes of one key picture (length-prefixed NAL units for H.264 / H.265). */
    async function keyframe(read, idx, k, guess) {
      if (k.rel != null) {
        const b = await read(k.cluster, 16 + k.rel + guess), cl = elem(b, 0);
        if (!cl || cl.id !== CLUSTER) return null;
        return block(read, b, cl.data + k.rel, k.cluster, idx.track);
      }
      const b = await read(k.cluster, guess + 64 * 1024), cl = elem(b, 0);
      if (!cl || cl.id !== CLUSTER) return null;
      let i = cl.data;
      while (i < b.length - 8) {
        const e = elem(b, i); if (!e || e.size == null) return null;
        if (e.id === 0xA3 || e.id === 0xA0) { const f = await block(read, b, i, k.cluster, idx.track); if (f) return f; }
        i = e.data + e.size;
      }
      return null;
    }
    function nearest(keys, t) {
      let lo = 0, hi = keys.length - 1;
      while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (keys[mid].ms <= t) lo = mid; else hi = mid - 1; }
      const next = keys[lo + 1];
      return next && next.ms - t < t - keys[lo].ms ? next : keys[lo];
    }
    const hex2 = n => (n < 16 ? '0' : '') + n.toString(16);
    /** The WebCodecs name of the video's codec (from its avcC / hvcC), or null. */
    function codecString(codec, c) {
      // AV1 (av1C: marker/version, profile + level, tier + bit depth...): av01.P.LLT.DD
      if (/^V_AV1/.test(codec)) {
        if (!c || c.length < 4) return 'av01.0.08M.08';
        const profile = c[1] >> 5, level = c[1] & 31, tier = c[2] >> 7, high = (c[2] >> 6) & 1, twelve = (c[2] >> 5) & 1;
        return 'av01.' + profile + '.' + (level < 10 ? '0' : '') + level + (tier ? 'H' : 'M') + '.' + (high ? (twelve ? '12' : '10') : '08');
      }
      if (!c) return null;
      if (/^V_MPEG4\/ISO\/AVC/.test(codec) && c.length > 4) return 'avc1.' + hex2(c[1]) + hex2(c[2]) + hex2(c[3]);
      if (/^V_MPEGH\/ISO\/HEVC/.test(codec) && c.length > 22) {
        const space = c[1] >> 6, tier = (c[1] >> 5) & 1, profile = c[1] & 31;
        let compat = ((c[2] << 24) | (c[3] << 16) | (c[4] << 8) | c[5]) >>> 0, rev = 0;
        for (let j = 0; j < 32; j++) { rev = ((rev << 1) | (compat & 1)) >>> 0; compat >>>= 1; }
        const cons = Array.from(c.subarray(6, 12));
        while (cons.length && !cons[cons.length - 1]) cons.pop();
        return 'hvc1.' + ['', 'A', 'B', 'C'][space] + profile + '.' + rev.toString(16).toUpperCase() + '.' + (tier ? 'H' : 'L') + c[12] +
          cons.map(x => '.' + x.toString(16).toUpperCase()).join('');
      }
      return null;
    }
    /**
     * One key picture as a decoder takes it with nothing else: its setup (the codec data's parameter sets, VPS / SPS /
     * PPS) then its own units, each after a start code (Annex B). Copies whose setup is only in the picture itself
     * (hev1 / avc3) decode too. Dolby Vision's extra units are left out.
     */
    function annexB(codec, c, f) {
      // AV1: a temporal delimiter, the setup units kept in av1C (its sequence header: MKV and MP4 pictures don't repeat it),
      // then the picture's own units as they are
      if (/^V_AV1/.test(codec)) {
        const setup = c && c.length > 4 ? c.subarray(4) : new Uint8Array(0), out = new Uint8Array(2 + setup.length + f.length);
        out[0] = 0x12; out.set(setup, 2); out.set(f, 2 + setup.length);
        return out;
      }
      const hevc = /HEVC/.test(codec), parts = [];
      try {
        if (hevc) {
          let i = 23;
          for (let a = 0, arrays = c[22]; a < arrays && i + 3 <= c.length; a++) {
            const n = (c[i + 1] << 8) | c[i + 2]; i += 3;
            for (let j = 0; j < n && i + 2 <= c.length; j++) { const l = (c[i] << 8) | c[i + 1]; i += 2; parts.push(c.subarray(i, i + l)); i += l; }
          }
        } else {
          let i = 6;
          for (let j = 0, n = c[5] & 31; j < n && i + 2 <= c.length; j++) { const l = (c[i] << 8) | c[i + 1]; i += 2; parts.push(c.subarray(i, i + l)); i += l; }
          for (let j = 0, n = c[i++]; j < n && i + 2 <= c.length; j++) { const l = (c[i] << 8) | c[i + 1]; i += 2; parts.push(c.subarray(i, i + l)); i += l; }
        }
      } catch (e) { /* setup only in the picture */ }
      const size = hevc ? (c[21] & 3) + 1 : (c[4] & 3) + 1;
      for (let i = 0; i + size <= f.length;) {
        let l = 0; for (let j = 0; j < size; j++) l = l * 256 + f[i + j];
        if (l <= 0 || i + size + l > f.length) break;
        const u = f.subarray(i + size, i + size + l);
        if (!hevc || ((u[0] >> 1) & 63) < 48) parts.push(u);
        i += size + l;
      }
      const out = new Uint8Array(parts.reduce((t, u) => t + 4 + u.length, 0));
      let o = 0;
      for (const u of parts) { out[o + 3] = 1; out.set(u, o + 4); o += 4 + u.length; }
      return out;
    }
    /** The picture as stored (length-prefixed units), without Dolby Vision's extra units: for a decoder given the codec data. */
    function stored(codec, c, f) {
      if (!/HEVC/.test(codec) || !c || c.length < 22) return f;
      const n = (c[21] & 3) + 1, keep = [];
      for (let i = 0; i + n <= f.length;) {
        let l = 0; for (let j = 0; j < n; j++) l = l * 256 + f[i + j];
        if (l <= 0 || i + n + l > f.length) break;
        if (((f[i + n] >> 1) & 63) < 48) keep.push(f.subarray(i, i + n + l));
        i += n + l;
      }
      const out = new Uint8Array(keep.reduce((t, u) => t + u.length, 0)); let o = 0;
      for (const u of keep) { out.set(u, o); o += u.length; }
      return out;
    }
    return { index, keyframe, nearest, codecString, annexB, stored };
  })();
  /** The same for MP4 films: their "moov" table says where every key picture is and how big (one exact read each). */
  const Mp4 = (() => {
    const u32 = (b, i) => b[i] * 16777216 + (b[i + 1] << 16) + (b[i + 2] << 8) + b[i + 3];
    const u64 = (b, i) => u32(b, i) * 4294967296 + u32(b, i + 4);
    const kind = (b, i) => String.fromCharCode(b[i], b[i + 1], b[i + 2], b[i + 3]);
    function box(b, i, total) {
      if (i + 8 > b.length) return null;
      let size = u32(b, i), hdr = 8;
      if (size === 1) { if (i + 16 > b.length) return null; size = u64(b, i + 8); hdr = 16; } else if (size === 0) size = (total || Infinity) - i;
      return size < hdr ? null : { type: kind(b, i + 4), data: i + hdr, end: i + size };
    }
    function kids(b, from, to, each) {
      let i = from;
      while (i + 8 <= to) { const x = box(b, i); if (!x || x.end > to) return; each(x); i = x.end; }
    }
    const child = (b, p, type) => { let f = null; if (p) kids(b, p.data, p.end, x => { if (!f && x.type === type) f = x; }); return f; };
    const path = (b, p, ...types) => types.reduce((at, t) => at && child(b, at, t), p);
    const CODEC = { av01: 'V_AV1', avc1: 'V_MPEG4/ISO/AVC', avc3: 'V_MPEG4/ISO/AVC', hvc1: 'V_MPEGH/ISO/HEVC', hev1: 'V_MPEGH/ISO/HEVC', dvh1: 'V_MPEGH/ISO/HEVC', dvhe: 'V_MPEGH/ISO/HEVC' };
    /** The film's key pictures (time, where, how big), from its moov wherever it is in the file. */
    async function index(read, head, no) {
      let off = 0, moov = null;
      for (let n = 0; n < 64; n++) {                       // the boxes at the top of the file, one header read each
        const h = off + 16 <= head.length ? head.subarray(off, off + 16) : await read(off, 16);
        const x = h.length >= 8 && box(h, 0);
        if (!x) break;
        if (x.type === 'moov') {
          const len = x.end - x.data;
          if (len > 48 * 1024 * 1024) no('its table is too big');
          moov = off + x.end <= head.length ? head.subarray(off + x.data, off + x.end) : await read(off + x.data, len);
          break;
        }
        if (!Number.isFinite(x.end)) break;                // the last box runs to the end of the file
        off += x.end;
      }
      if (!moov) no('an MP4 without its table (a streamed one)');
      let found = null;
      kids(moov, 0, moov.length, t => {
        if (found || t.type !== 'trak') return;
        const hdlr = path(moov, t, 'mdia', 'hdlr');
        if (!hdlr || kind(moov, hdlr.data + 8) !== 'vide') return;
        found = t;
      });
      if (!found) no('no video track found');
      const mdhd = path(moov, found, 'mdia', 'mdhd'), stbl = path(moov, found, 'mdia', 'minf', 'stbl');
      if (!mdhd || !stbl) no('no sample table');
      const v1 = moov[mdhd.data] === 1, scale = u32(moov, mdhd.data + (v1 ? 20 : 12)), dur = v1 ? u64(moov, mdhd.data + 24) : u32(moov, mdhd.data + 16);
      const stsd = child(moov, stbl, 'stsd'), entry = stsd && box(moov, stsd.data + 8);
      if (!entry) no('no codec description');
      const codec = CODEC[entry.type];
      if (!codec) no('codec ' + entry.type);
      let config = null;
      kids(moov, entry.data + 78, entry.end, x => { if (!config && (x.type === 'avcC' || x.type === 'hvcC' || x.type === 'av1C')) config = moov.slice(x.data, x.end); });
      const w = (moov[entry.data + 24] << 8) | moov[entry.data + 25], h = (moov[entry.data + 26] << 8) | moov[entry.data + 27];
      const stss = child(moov, stbl, 'stss'), stts = child(moov, stbl, 'stts'), stsc = child(moov, stbl, 'stsc'), stsz = child(moov, stbl, 'stsz'),
        stco = child(moov, stbl, 'stco') || child(moov, stbl, 'co64');
      if (!stts || !stsc || !stsz || !stco || !u32(moov, stsz.data + 8)) no('a fragmented MP4 (its table is spread through the file)');
      const wide = stco.type === 'co64', chunks = u32(moov, stco.data + 4), chunkAt = c => wide ? u64(moov, stco.data + 8 + c * 8) : u32(moov, stco.data + 8 + c * 4);
      const fixed = u32(moov, stsz.data + 4), count = u32(moov, stsz.data + 8), sizeOf = s => fixed || u32(moov, stsz.data + 12 + s * 4);
      const sync = new Set();
      if (stss) for (let j = 0, n = u32(moov, stss.data + 4); j < n; j++) sync.add(u32(moov, stss.data + 8 + j * 4) - 1);
      // decode times: runs of (count, step)
      const runs = []; for (let j = 0, n = u32(moov, stts.data + 4); j < n; j++) runs.push([u32(moov, stts.data + 8 + j * 8), u32(moov, stts.data + 12 + j * 8)]);
      // chunks: runs of (first chunk, samples in each)
      const sc = []; for (let j = 0, n = u32(moov, stsc.data + 4); j < n; j++) sc.push([u32(moov, stsc.data + 8 + j * 12) - 1, u32(moov, stsc.data + 12 + j * 12)]);
      const keys = [];
      let s = 0, ri = 0, left = runs.length ? runs[0][0] : 0, t = 0;
      for (let k = 0; k < sc.length && s < count; k++) {
        const last = k + 1 < sc.length ? sc[k + 1][0] : chunks, per = sc[k][1];
        for (let c = sc[k][0]; c < last && s < count; c++) {
          let at = chunkAt(c);
          for (let j = 0; j < per && s < count; j++, s++) {
            const size = sizeOf(s);
            if (!stss || sync.has(s)) keys.push({ ms: t * 1000 / scale, off: at, size });
            at += size;
            while (ri < runs.length && !left) { ri++; left = ri < runs.length ? runs[ri][0] : 0; }
            if (ri < runs.length) { t += runs[ri][1]; left--; }
          }
        }
      }
      if (!keys.length) no('the table lists no key pictures');
      // no stss: every sample is a key picture (rare); keep about one every 2 s
      const kept = stss ? keys : keys.filter((k, i, a) => !i || Math.floor(k.ms / 2000) !== Math.floor(a[i - 1].ms / 2000));
      return { track: 1, codec, config, width: w, height: h, durationMs: dur * 1000 / scale, keys: kept, mp4: entry.type };
    }
    return { index };
  })();
  /** A film's key pictures, MKV or MP4. */
  async function filmIndex(read) {
    const head = await read(0, 128 * 1024);
    const cached = (o, l) => o === 0 && l <= head.length ? Promise.resolve(head.subarray(0, l)) : read(o, l);
    const no = why => { throw new Error(why + ' · starts ' + Array.from(head.subarray(0, 12), x => (x < 16 ? '0' : '') + x.toString(16)).join(' ')); };
    if (String.fromCharCode(head[4], head[5], head[6], head[7]) === 'ftyp') return Mp4.index(cached, head, no);
    return Mkv.index(cached);
  }
  /** The bytes of one key picture: exactly where the MP4 table says, or found in its MKV cluster. */
  const keyBytes = (read, idx, k, guess) => k.size ? read(k.off, k.size) : Mkv.keyframe(read, idx, k, guess);
  /**
   * The copy previews are made from: a 1080p / 720p one of the same film (H.264 first), never a 4K one. Turning a 4K
   * HEVC picture into a preview took the TV's page about a second each (the TV closed Lumio while making them).
   * Different releases of the same episode line up to a second or so, plenty for a preview.
   */
  function previewCopy(all) {
    const light = c => c && c.url && c.tags && /^(1080p|720p)$/.test(c.tags.q);
    return all.find(c => light(c) && (c.traits || []).indexOf('v:h264') >= 0) || all.find(c => light(c) && (c.traits || []).indexOf('v:hevc') < 0)
      || all.find(light) || null;
  }
  let picsLooking = false;
  async function startPictures() {
    if (PLAYER.thumbs !== undefined || !PLAYER.v || picsLooking) return;
    const v = PLAYER.v, r = PLAYER.req || {};
    let c = previewCopy([{ url: r.url, tags: r.tags || {}, traits: r.traits || [] }].concat(r.alts || []));
    // a copy picked by hand or resumed comes without the others: the episode's copies are looked up (usually already
    // looked up on its page, so at once)
    if (!c && typeof playerStreams === 'function') {
      picsLooking = true;
      try {
        const list = await playerStreams(r);
        c = previewCopy(list.map(s => ({ url: s.url, tags: { q: s.q }, traits: typeof playTraits === 'function' ? playTraits(s) : [] })));
      } catch (e) { /* no list */ } finally { picsLooking = false; }
      if (PLAYER.v !== v || PLAYER.thumbs !== undefined) return;   // the film changed meanwhile
    }
    if (!c) {
      PLAYER.thumbs = null;
      fetch(SB_URL + '/rest/v1/crash_reports', { method: 'POST',
        headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ platform: 'tv', device: 'Samsung TV', message: 'PREVIEWS · off · no 1080p / 720p copy of this film to make them from' }) }).catch(() => {});
      return;
    }
    PLAYER.thumbs = seekPictures(c.url, (v.duration || 0) * 1000, (v.currentTime || 0) * 1000, (c.traits || []).join(' ') + ' ' + (c.tags.q || ''));
    // already choosing a spot: its picture now
    const F = window.LumioFast;
    if (F && F.player && F.player.scrubTo != null) F.player.preview();
  }
  const PIC_W = 384, PIC_H = 216, SPOT = 10000;
  const spotOf = ms => Math.floor(Math.max(0, ms) / SPOT) * SPOT;
  /** How far apart the background pictures are: about a fortieth of the film, 10 s to 2 min (as in the apps). */
  const picGap = d => Math.min(120000, Math.max(10000, Math.floor((d / 40 + 5000) / 10000) * 10000));
  /**
   * Previews for the film at [src] ([durMs] long, playing at [nowMs]), or null when this TV can't make them.
   * near(ms, within): a picture (data URL) for that spot or the closest one made; want(ms): that spot next;
   * onPicture(fn): told when a picture is made; dead(); close().
   */
  function seekPictures(src, durMs, nowMs, kind) {
    // Samsung: only in the background while the film plays steadily (see the "calm" start in AvVideo), never while
    // you move along the bar or the film jumps or loads: read on demand, a debrid server (TorBox) held the second
    // read back for over 12 s and the TV's own player stalled with it (a 20 s freeze, then a crash)
    const cant = typeof window.VideoDecoder !== 'function' ? 'no WebCodecs in this page' : !/^https?:/i.test(src || '') ? 'the film is not a web link (' + String(src || 'none').split(':')[0] + ')'
      : /\.(m3u8|mpd)(\?|$)/i.test(src) ? 'a streamed playlist' : '';
    if (cant) {
      // said once per film (the link itself is never sent)
      fetch(SB_URL + '/rest/v1/crash_reports', { method: 'POST',
        headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ platform: 'tv', device: 'Samsung TV', message: 'PREVIEWS · off · ' + cant }) }).catch(() => {});
      return null;
    }
    let url = src, dead = false, idx = null, dec = null, codec = '', decCfg = null, withDesc = false, first = 0, fails = 0, biggest = 0, lanes = 0, onPic = null, reported = false, steps = '';
    const began = Date.now(), ctl = new AbortController(), byKey = new Map(), waiting = new Map();
    let plan = [], decoding = Promise.resolve(), holdUntil = 0, cur = null;
    const busy = () => !!(PLAYER.el && PLAYER.el.classList.contains('loading'));
    async function read(off, len) {
      // 5 s at most each: a server slow with a second read of the film may slow the film itself, so previews stop
      const slow = setTimeout(() => { steps += ' · a read took over 5 s'; giveUp('the server was slow with a second read (off for this film, to keep it smooth)' + steps); }, 5000);
      try { return await readNow(off, len); } finally { clearTimeout(slow); }
    }
    async function readNow(off, len) {
      const c = new AbortController(); cur = c;
      ctl.signal.addEventListener('abort', () => c.abort());
      const r = await fetch(url, { headers: { Range: 'bytes=' + off + '-' + (off + len - 1) }, signal: c.signal }).finally(() => { if (cur === c) cur = null; });
      if (r.status !== 206) { ctl.abort(); throw new Error('the server sends no parts (' + r.status + ')'); }   // not the whole film
      if (r.url && r.url !== url) url = r.url;            // after a redirect: straight there next time
      if (!off) steps += 'sent ' + (r.headers.get('content-type') || '?') + ', ' + ((r.headers.get('content-range') || '').split('/')[1] || '?') + ' bytes · ';
      return new Uint8Array(await r.arrayBuffer());
    }
    function report(ok, why) {
      if (reported) return; reported = true;
      const took = (((ok ? first : Date.now()) - began) / 1000).toFixed(1) + ' s';
      const what = (kind ? 'from ' + kind + ' · ' : '') + (idx ? (idx.mp4 ? 'mp4 ' + idx.mp4 : 'mkv ' + idx.codec) + ' · ' + idx.width + 'x' + idx.height + ' ' + codec : 'no index');
      fetch(SB_URL + '/rest/v1/crash_reports', { method: 'POST',
        headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ platform: 'tv', device: 'Samsung TV', message: ('PREVIEWS · ' + (ok ? 'ok · first picture in ' + took : 'off · ' + why + ' · after ' + took) + ' · ' + what).slice(0, 500), stack: steps.slice(0, 2000) }) }).catch(() => {});
    }
    function giveUp(why) { if (dead) return; dead = true; report(false, why); try { ctl.abort(); } catch (e) { /* */ } try { if (dec && dec.state !== 'closed') dec.close(); } catch (e) { /* */ } if (onPic) onPic(); }
    function openDecoder() {
      // each picture's finish() waits in d.take: the decoder's output (or its error) goes there
      const d = new VideoDecoder({
        output: f => { const cb = d.take; d.take = null; if (cb) cb(f); else f.close(); },
        error: e => { steps += ' · decoder: ' + (e && e.message); const cb = d.take; d.take = null; if (cb) cb(null); },
      });
      d.configure(decCfg);
      return d;
    }
    /** One key picture → a small JPEG (one at a time through the decoder). */
    function decode(data, ms) {
      const job = decoding.then(() => new Promise(ok => {
        if (dead) return ok(null);
        if (!dec || dec.state === 'closed') { try { dec = openDecoder(); } catch (e) { steps += ' · reopen: ' + e.message; return ok(null); } }
        let done = false, timer = 0;
        const finish = f => {
          if (done) { if (f) f.close(); return; }
          done = true; clearTimeout(timer); if (dec) dec.take = null;
          if (!f) return ok(null);
          try {
            const c = document.createElement('canvas'); c.width = PIC_W; c.height = PIC_H;
            const g = c.getContext('2d'), fw = f.displayWidth || PIC_W, fh = f.displayHeight || PIC_H, k = Math.min(PIC_W / fw, PIC_H / fh);
            g.fillStyle = '#000'; g.fillRect(0, 0, PIC_W, PIC_H);
            g.drawImage(f, (PIC_W - fw * k) / 2, (PIC_H - fh * k) / 2, fw * k, fh * k);
            ok(c.toDataURL('image/jpeg', 0.8));
          } catch (e) { steps += ' · draw: ' + e.message; ok(null); } finally { f.close(); }
        };
        timer = setTimeout(() => finish(null), 10000);
        try {
          dec.take = finish;
          dec.decode(new EncodedVideoChunk({ type: 'key', timestamp: Math.round(ms * 1000), data: withDesc ? Mkv.stored(idx.codec, idx.config, data.raw) : data.annexB }));
          dec.flush().then(() => finish(null), () => finish(null));   // nothing came out: no picture
        } catch (e) {
          // some TVs' decoders want H.264 / H.265 with its codec data (description) rather than with start codes: once
          if (!withDesc && /description/.test(e.message) && idx.config) {
            withDesc = true; steps += ' · with codec data';
            try { decCfg = Object.assign({}, decCfg, { description: idx.config }); dec.close(); } catch (x) { /* closed */ }
            dec = null; finish(null); return;
          }
          steps += ' · decode: ' + e.message.slice(0, 90); finish(null);
        }
      }));
      decoding = job.catch(() => null);
      return job;
    }
    async function make(k) {
      const t0 = Date.now();
      const guess = Math.min(4 * 1024 * 1024, Math.max(256 * 1024, Math.round(biggest * 1.25)));
      let bytes = null;
      try { bytes = await keyBytes(read, idx, k, guess); } catch (e) {
        if (Date.now() < holdUntil && !dead) return 'held';             // stopped for a jump: again later
        if (!steps.includes('read:')) steps += ' · read: ' + e.message;
      }
      if (!bytes || dead) return null;
      if (bytes.length > biggest) biggest = bytes.length;
      const t1 = Date.now(), pic = await decode({ annexB: Mkv.annexB(idx.codec, idx.config, bytes), raw: bytes }, k.ms);
      if (!first) steps += ' · read ' + Math.round(bytes.length / 1024) + ' KB in ' + (t1 - t0) + ' ms · decode ' + (Date.now() - t1) + ' ms' + (pic ? '' : ' (nothing)');
      return pic;
    }
    function pump() {
      while (!dead && idx) {
        // one read at a time beside the playing film's own stream; two while it's paused (you're choosing a spot)
        if (lanes >= (PLAYER.v && PLAYER.v.paused ? 2 : 1)) return;
        // the film comes first: nothing while it loads or just after a jump / a move along the bar
        if (busy() || Date.now() < holdUntil) { setTimeout(pump, Math.max(1500, holdUntil - Date.now())); return; }
        const t = plan.shift();
        if (t == null) return;
        const k = Mkv.nearest(idx.keys, t);
        if (byKey.has(k.ms)) continue;
        if (waiting.has(k.ms)) continue;
        waiting.set(k.ms, 1); lanes++;
        make(k).then(pic => {
          waiting.delete(k.ms);
          if (pic === 'held') { plan.unshift(t); return; }
          if (pic) { byKey.set(k.ms, pic); if (!first) { first = Date.now(); report(true); } if (onPic) onPic(); }
          else if (++fails >= 4 && !first) giveUp('nothing decoded' + steps);
        }).finally(() => { lanes--; setTimeout(pump, 400); });
      }
    }
    (async function start() {
      const t0 = Date.now();
      // the index read cut by a jump / loading: again once the film is calm
      try { idx = await filmIndex(read); } catch (e) { if (!dead && Date.now() < holdUntil) return setTimeout(start, holdUntil - Date.now() + 500); return giveUp(e.message + ' · ' + steps); }
      steps += 'index ' + (Date.now() - t0) + ' ms, ' + idx.keys.length + ' keys';
      codec = Mkv.codecString(idx.codec, idx.config) || '';
      if (!codec) return giveUp('codec ' + idx.codec);
      try {
        // the page's own (software) decoder when there is one, so the TV's video hardware stays the film's; HEVC has
        // only the hardware one in the TV's browser
        decCfg = { codec, codedWidth: idx.width || 1920, codedHeight: idx.height || 1080, hardwareAcceleration: 'prefer-software', optimizeForLatency: true };
        if (!(await VideoDecoder.isConfigSupported(decCfg)).supported) {
          decCfg = Object.assign({}, decCfg, { hardwareAcceleration: 'no-preference' });
          if (!(await VideoDecoder.isConfigSupported(decCfg)).supported) return giveUp('this TV does not decode ' + codec + ' in the page');
        }
        steps += decCfg.hardwareAcceleration === 'prefer-software' ? ' · software decoder' : ' · hardware decoder';
        dec = openDecoder();
      } catch (e) { return giveUp('decoder: ' + e.message); }
      const d = durMs || idx.durationMs, g = picGap(d), spots = n => Array.from({ length: n }, (_, i) => spotOf(d * (i + 1) / (n + 1)));
      const around = [0, 1, -1, 2, -2, 3, -3].map(i => spotOf(nowMs || 0) + i * g).filter(x => x >= 0 && x < d);
      const all = []; for (let x = 0; x < d; x += g) all.push(spotOf(x));
      plan = [...new Set([...around, ...spots(8), ...spots(20), ...all])];
      pump();
    })();
    return {
      dead: () => dead,
      onPicture(fn) { onPic = fn; },
      // where you're moving to comes next (made once the film is calm again: nothing is read while you move)
      want(ms, dir) {
        if (dead) return;
        // that spot first, then the next few the way you're moving (each press then finds its picture made)
        const s = spotOf(ms), d = dir < 0 ? -1 : 1, next = [s, s + d * SPOT, s + 2 * d * SPOT, s + 3 * d * SPOT].filter(x => x >= 0);
        plan = [...next, ...plan.filter(x => next.indexOf(x) < 0)];
        // choosing a spot, the film paused: it isn't reading, so this one is read now
        if (PLAYER.v && PLAYER.v.paused) { holdUntil = 0; pump(); }
      },
      /** A jump, a move along the bar or loading: no reads for [ms] (one under way stops). */
      hold(ms) { holdUntil = Math.max(holdUntil, Date.now() + ms); if (cur) cur.abort(); },
      near(ms, within) {
        if (!idx || !byKey.size) return null;
        const k = Mkv.nearest(idx.keys, ms);
        if (byKey.has(k.ms)) return byKey.get(k.ms);
        let best = null, bd = within;
        for (const [at, pic] of byKey) { const dd = Math.abs(at - ms); if (dd <= bd) { bd = dd; best = pic; } }
        return best;
      },
      close() { dead = true; onPic = null; try { ctl.abort(); } catch (e) { /* */ } try { if (dec && dec.state !== 'closed') dec.close(); } catch (e) { /* */ } },
    };
  }

  // ---------------------------------------------------------------------------------------------- fast home
  /**
   * Home drawn with Lightning (on unless Settings → About → Fast home is switched off) (tv/fast/fast.js), straight on the TV's graphics chip
   * instead of as a web page. The rest of the app (title pages, the player, panels) stays as it is.
   */
  const FAST = { failed: false, loading: null };
  const fastWanted = () => { try { return localStorage.getItem('lumio.fasthome') !== '0'; } catch (e) { return true; } };   // on unless switched off
  const appTag = () => ((document.querySelector('script[src*="app.js"]') || {}).src || '').split('v=')[1] || '';
  function fastHome() {
    if (!fastWanted() || FAST.failed) return false;
    const act = document.activeElement, fromMenu = !!(act && act.closest && act.closest('#nav'));
    if (!fromMenu && act && act.blur) act.blur();   // came along the menu bar: it keeps the remote
    return fastLoad(() => { if (atTop()) window.LumioFast.show(fromMenu); });
  }
  /** Loads the Lightning pages once, then [then]; if they can't load, the regular pages are shown instead. */
  function fastLoad(then) {
    if (window.LumioFast) { then(); return true; }
    if (!FAST.loading) FAST.loading = import(SITE + 'tv/fast/fast.js?v=' + appTag());
    FAST.loading.then(() => { if (window.LumioFast) then(); }).catch(() => { FAST.failed = true; if (typeof route === 'function') route(); });
    return true;
  }
  /** A catalog's page (genre, franchise, studio, decade, list, streaming service), drawn with Lightning too. */
  function fastCatalog(kind, key) {
    if (!fastWanted() || FAST.failed || kind === 'service') return false;   // a service's page has its own look: drawn as the website's
    const act = document.activeElement; if (act && act.blur) act.blur();
    const at = location.hash;
    return fastLoad(() => { if (location.hash === at) window.LumioFast.showCatalog(kind, key); });
  }
  /** Soccer, drawn with Lightning too. */
  function fastSoccer() { return fastTab(/^#\/soccer/, (m) => window.LumioFast.showSoccer(m)); }
  /** Settings' hub (and its Language, Playback and About pages), drawn with Lightning too. */
  /** A title's page, drawn with Lightning. */
  function fastTitle(type, id) {
    if (typeof isHP === 'function' && isHP(type, id)) {   // Harry Potter's page is enchanted (hp.js): drawn as the website's
      if (window.LumioFast && window.LumioFast.active) window.LumioFast.hide();
      return false;
    }
    return fastTab(/^#\/details\//, () => window.LumioFast.showTitle(type, id));
  }
  function fastSettings() { return fastTab(/^#\/settings\/?$/, (m) => window.LumioFast.showSettings(m)); }
  /** Library's shelves, drawn with Lightning too (Library itself, Search, Live TV and Diwaniya are the website's pages, laid out as on Android TV). */
  function fastLibrary(tab) { return fastTab(/^#\/library/, (m) => window.LumioFast.showLibrary(tab, m)); }
  /** A tab drawn with Lightning: shown once loaded, if you're still on it; the menu bar keeps the remote if you came along it. */
  function fastTab(at, show) {
    if (!fastWanted() || FAST.failed) return false;
    const act = document.activeElement, fromMenu = !!(act && act.closest && act.closest('#nav'));
    if (!fromMenu && act && act.blur) act.blur();
    return fastLoad(() => { if (at.test(location.hash)) show(fromMenu); });
  }
  // the pages Lightning draws; it makes way for every other one (left out of here, it stayed on top and nothing seemed to open)
  const fastPage = () => atTop() || /^#\/(catalog\/(?!service\/|discover\/(?:arabic|turkish))|details\/|soccer|library\/.|settings\/?$)/.test(location.hash);
  addEventListener('hashchange', () => { if (window.LumioFast && window.LumioFast.active && !fastPage()) window.LumioFast.hide(); });
  /** Back in the regular app on a menu tab (from the fast home's menu): its tab highlighted, as if you'd moved there. */
  function focusTab(k) { const it = document.querySelector('#nav .nav-item[data-k="' + k + '"]'); if (it) focus(it, true); }

  // ---------------------------------------------------------------------------------------------- speed meter
  /**
   * Settings → About → Speed meter: how smooth the screen is (frames a second, and how many came late) and how long a
   * remote press takes to show on screen, in the top corner. For comparing the regular home with the fast one.
   */
  (function meter() {
    let on = false; try { on = localStorage.getItem('lumio.speedmeter') === '1'; } catch (e) { /* off */ }
    if (!on) return;
    const box = document.createElement('div'); box.id = 'tvmeter';
    const put = () => { if (!box.isConnected) document.body.appendChild(box); };
    if (document.body) put(); else addEventListener('DOMContentLoaded', put);
    let frames = 0, late = 0, last = 0, since = performance.now(); const presses = [];
    addEventListener('keydown', () => {
      const t0 = performance.now();
      requestAnimationFrame(() => requestAnimationFrame(() => { presses.push(performance.now() - t0); if (presses.length > 12) presses.shift(); }));
    }, true);
    const tick = now => {
      if (last) { frames++; if (now - last > 25) late++; }
      last = now;
      if (now - since >= 1000) {
        const fps = Math.round(frames * 1000 / (now - since)), avg = presses.length ? Math.round(presses.reduce((a, b) => a + b, 0) / presses.length) : 0;
        box.textContent = `${window.LumioFast && window.LumioFast.active ? 'Fast' : 'Regular'} · ${fps} fps · ${frames ? Math.round(late * 100 / frames) : 0}% late · press ${avg} ms`;
        frames = 0; late = 0; since = now;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  })();

  window.LumioTV = {
    signIn,
    fastHome,
    fastCatalog,
    fastSoccer,
    fastSettings,
    fastTitle,
    fastLibrary,
    focusTab,
    exit: exitApp,
    /** A YouTube trailer, shown through Lumio's page on the website (YouTube won't play inside the app's own pages). */
    trailer: url => SITE + 'tv/yt.html#' + encodeURIComponent(url),
    /** Pictures for the seek bar (see seekPictures): the Lightning controls ask for them. */
    seekPictures, startPictures,
    /** The player's video: Samsung's player on a Samsung TV; the page's own <video> anywhere else (a test browser). */
    video(el) { return avplay ? new AvVideo(el) : el.querySelector('video'); },
  };

  /*
   * What this TV can do, reported once to Lumio's crash log (no account or viewing data): its model, Tizen and browser
   * versions, and whether the page can decode video pictures itself (WebCodecs, and for which kinds of video) or ask
   * for a second Samsung player. Those decide how seek previews can work on Samsung TVs.
   */
  // started from the copy inside the app (or live after retries): said once, with why (tools/tizen/build.py)
  if (avplay && window.LUMIO_FROM && !/^live [\w.-]+$/.test(window.LUMIO_FROM)) setTimeout(function () {
    fetch(SB_URL + '/rest/v1/crash_reports', { method: 'POST',
      headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ platform: 'tv', device: 'Samsung TV', message: ('TVSTART · ' + window.LUMIO_FROM).slice(0, 500) }) }).catch(function () {});
  }, 6000);

  // the TV closed Lumio last time while it was playing: report what it was doing (see crumb)
  if (avplay) setTimeout(function () {
    try { localStorage.removeItem('lumio_crumb'); } catch (e) { /* the old place */ }
    diagTake('crumb').then(function (c) {
      if (!c || Date.now() - c.at > 6 * 3600000) return;
      // the TV closed Lumio within 3 minutes of opening this copy (not after Home, not while leaving it): it goes last
      // next time (app.js), so the next-best copy plays instead of the same one again
      // only a copy that never started playing: one that played and froze on a jump is the server's slowness, not the
      // copy's (that skipped good 4K copies)
      var started = (c.trail || []).some(function (x) { return / playing$/.test(x); }), home = (c.trail || []).some(function (x) { return / to background$/.test(x); });
      if (c.copy && !started && !home && c.what !== 'leaving the film' && window.lumioTvBadCopy) window.lumioTvBadCopy(c.copy);
      var v = ((document.querySelector('script[src*="app.js"]') || {}).src || '').match(/v=(\w+)/);
      fetch(SB_URL + '/rest/v1/crash_reports', { method: 'POST',
        headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ platform: 'tv', app_version: (v ? v[1] : '').slice(0, 40), device: 'Samsung TV',
          message: ('TVEXIT · Lumio closed while ' + c.what + ' · ' + c.t + ' s in · ' + (c.size || '?') + (c.buf ? ' · loading' : '') + ' · page memory ' + c.heap + ' MB · page ran ' + (c.t0 ? Math.round((c.at - c.t0) / 1000) : '?') + ' s after opening · copy ' + (c.copy ? c.copy.traits.join(' ') : '?') + ' · last: ' + (c.trail || []).slice(-6).join(' > ')).slice(0, 500),
          // the copy's link stays on the TV (it can carry a debrid key): only what kind of copy it was is sent
          stack: JSON.stringify(Object.assign({}, c, { copy: c.copy ? { traits: c.copy.traits } : null })) }) }).catch(function () {});
    });
  }, 5000);

  if (avplay) setTimeout(function () {
    try {
      if (localStorage.getItem('lumio_tvcaps1') === '1') return;
      var P = (window.webapis && window.webapis.productinfo) || {};
      var call = function (f) { try { return f(); } catch (e) { return ''; } };
      var info = {
        model: call(function () { return P.getRealModel(); }), code: call(function () { return P.getModelCode(); }),
        firmware: call(function () { return P.getFirmware(); }),
        tizen: call(function () { return tizen.systeminfo.getCapability('http://tizen.org/feature/platform.version'); }),
        chrome: (navigator.userAgent.match(/Chrome\/([\d.]+)/) || [])[1] || '',
        uhd: call(function () { return P.isUdPanelSupported(); }),
        webcodecs: typeof window.VideoDecoder === 'function',
        secondPlayer: !!(window.webapis && window.webapis.avplaystore && window.webapis.avplaystore.getPlayer),
        offscreenCanvas: typeof window.OffscreenCanvas === 'function',
        mediaSource: typeof window.MediaSource === 'function',
      };
      var kinds = [['avc', 'avc1.640028'], ['hevc', 'hvc1.1.6.L120.90'], ['hevc10', 'hvc1.2.4.L120.90']];
      var checks = info.webcodecs ? kinds.map(function (k) {
        return window.VideoDecoder.isConfigSupported({ codec: k[1], codedWidth: 1920, codedHeight: 1080 })
          .then(function (r) { info['decode_' + k[0]] = !!r.supported; }, function () { info['decode_' + k[0]] = false; });
      }) : [];
      Promise.all(checks).then(function () {
        var v = ((document.querySelector('script[src*="app.js"]') || {}).src || '').match(/v=(\w+)/);
        var line = 'TVCAPS · ' + (info.model || 'Samsung TV') + ' · Tizen ' + info.tizen + ' · Chrome ' + info.chrome +
          ' · WebCodecs ' + (info.webcodecs ? 'yes' : 'no') + ' · second player ' + (info.secondPlayer ? 'yes' : 'no');
        return fetch(SB_URL + '/rest/v1/crash_reports', { method: 'POST',
          headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
          body: JSON.stringify({ platform: 'tv', app_version: (v ? v[1] : '').slice(0, 40), device: String(info.model || 'Samsung TV').slice(0, 120),
            os: ('Tizen ' + info.tizen).slice(0, 60), message: line.slice(0, 500), stack: JSON.stringify(info) }) })
          .then(function (r) { if (r.ok) localStorage.setItem('lumio_tvcaps1', '1'); });
      }).catch(function () { });
    } catch (e) { /* never let a report break the app */ }
  }, 8000);
})();
