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
    const grp = vert && cur.closest('.tvset-nav, .tvset-pane');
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
    if (el.closest('.tvd-info')) { scrollTo({ top: 0, behavior }); return; }   // the title page's Play area: the picture stays whole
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
  const PANELS = '.sheet, .qp, .pop-bg, .lift-bg, .trailer-full, .welcome, .docbox';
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
      if (document.querySelector('.welcome.signin, .welcome.profiles') || atTop()) return exitApp();
      history.back();
      return;
    }
    if (k === 'MediaPlayPause' || k === 'MediaPlay' || k === 'MediaPause') {
      if (!p) return;
      e.preventDefault(); e.stopPropagation();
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
      if (typing && (k === 'ArrowLeft' || k === 'ArrowRight')) return;   // moving in the text
      if (act && act.matches('input[type=range]') && (k === 'ArrowLeft' || k === 'ArrowRight')) return;   // a slider: its own arrows
      // Settings: → from the list goes to the top of the open page
      const rtl = document.dir === 'rtl', into = rtl ? 'ArrowLeft' : 'ArrowRight';
      if (k === into && act && act.closest && act.closest('.tvset-nav')) {
        const first = candidates(document.getElementById('tvset-pane') || document.body).find(x => x.closest('.tvset-pane'));
        if (first) { e.preventDefault(); e.stopPropagation(); focus(first); return; }
      }
      e.preventDefault(); e.stopPropagation();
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
      const play = root.querySelector('#d-play, .tvset-row.on');   // a title page: Play / Resume; Settings: the open page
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
  function regain(s) {
    if (!s || (document.activeElement && document.activeElement !== document.body && document.activeElement.isConnected && visible(document.activeElement))) return false;
    const all = candidates(scope());
    const box = s.box && s.box !== 'view' && s.i >= 0 && document.getElementById(s.box);
    const el = (s.id && all.find(x => x.id === s.id)) || (s.data && all.find(x => sigOf(x).data === s.data)) || (box && candidates(box)[s.i])
      || (s.href && all.find(x => x.getAttribute('href') === s.href)) || (s.txt && all.find(x => (x.textContent || '').trim().slice(0, 60) === s.txt));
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
    const act = document.activeElement, info = act && act.closest('.hero-info'), track = document.getElementById('hero-track');
    if (!info || !track) return false;
    const btns = candidates(info), i = btns.indexOf(act), rtl = document.dir === 'rtl';
    const back = (dir === 'ArrowLeft') !== rtl;
    if (back ? i > 0 : i < btns.length - 1) return false;
    const n = track.children.length, w = track.clientWidth, at = Math.round(Math.abs(track.scrollLeft) / w);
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
    if (!type || !id || mode === 'off' || !p.closest('.rail')) return;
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
          buf: !!v._buf, heap: m ? Math.round(m.usedJSHeapSize / 1048576) : 0, trail: avTrail.slice(), t0: avT0, beats: avBeats });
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
    if (!avCur || keyOf(e) !== 'Back') return;
    const F = window.LumioFast, ctl = !!(F && F.ctl), el = PLAYER.el;
    step('Back' + (ctl ? ' (controls on)' : ''));
    setTimeout(() => {
      if (!el || PLAYER.el !== el || (F && !!F.ctl !== ctl)) return;   // something reacted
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
      if (this._seekBusy) { this._seekNext = ms; return; }   // one seek at a time: quick presses go to the last place asked for
      this._seekBusy = true;
      const done = () => {
        this._seekBusy = false;
        if (this._seekNext != null) { const n = this._seekNext; this._seekNext = null; this.currentTime = n / 1000; return; }
        this.seeking = false; this._mark(this._t); this._emit('seeked'); this._emit('timeupdate');
      };
      try { avplay.seekTo(ms, done, done); } catch (e) { this._seekBusy = false; this.seeking = false; }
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
      fetch(tr.src).then(r => r.text()).then(x => { this._ext.set(t, parseVtt(x)); }).catch(() => {});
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
      avTrail.length = 0; avT0 = Date.now(); avBeats = 0; crumb('opening', this); step('open');
      const self = this;
      try {
        avplay.open(url); this._state = 'IDLE'; step('opened');
        // a 4K copy: Samsung's player is told so before it gets the film ready (its UHD mode)
        const tags = PLAYER.req && PLAYER.req.tags;
        if (tags && tags.q === '4K') { try { avplay.setStreamingProperty('SET_MODE_4K', 'TRUE'); step('4K mode'); } catch (e) { step('4K mode refused'); } }
        avplay.setDisplayRect(0, 0, 1920, 1080);
        // start once a few seconds are ready (and carry on after a stall with a little more), not the TV's larger default
        try { avplay.setBufferingParam('PLAYER_BUFFER_FOR_PLAY', 'PLAYER_BUFFER_SIZE_IN_SECOND', 3); avplay.setBufferingParam('PLAYER_BUFFER_FOR_RESUME', 'PLAYER_BUFFER_SIZE_IN_SECOND', 6); } catch (e) { /* older TVs */ }
        this._fit();
        avplay.setListener({
          onbufferingprogress() {},
          onbufferingcomplete() { step('loaded'); self._buf = false; self._mark(self._t); self.host.classList.remove('loading'); self._emit('canplay'); if (!self._paused) self._emit('playing'); },
          oncurrentplaytime(ms) { self._mark(ms); const now = Date.now(); if (now - self._lastTu > 240) { self._lastTu = now; self._emit('timeupdate'); } if (now - (self._crumbAt || 0) > 20000) { self._crumbAt = now; crumb('playing', self); } },
          onbufferingstart() { self._t = self._now(); self._buf = true; self._emit('waiting'); self.host.classList.add('loading'); step('loading'); crumb('loading', self); },
          onstreamcompleted() { step('ended'); self.ended = true; self._paused = true; self._state = 'PAUSED'; self._emit('pause'); self._emit('ended'); },
          onevent(type, data) { step('event ' + type + (data ? ' ' + String(data).slice(0, 40) : '')); },
          onerror(err) { step('player error ' + err); self._emit('error'); },
          onsubtitlechange(duration, text) { self._showInternal(text, +duration || 3000); },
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
      try { if (idx >= 0) { avplay.setSelectTrack('TEXT', idx); avplay.setSilentSubtitle(false); } else avplay.setSilentSubtitle(true); } catch (e) { /* ignore */ }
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
      try { avplay.setDisplayMethod(this.host.classList.contains('zoom') || this.host.classList.contains('fill') ? 'PLAYER_DISPLAY_MODE_FULL_SCREEN' : 'PLAYER_DISPLAY_MODE_LETTER_BOX'); } catch (e) { /* not ready */ }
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
        clearInterval(this._tick); document.removeEventListener('visibilitychange', this._vis); document.documentElement.classList.remove('tv-playing');
        // the page behind comes back once the TV has let go of the film: redrawing it (its pictures, a trailer) while
        // a 4K film's memory is still being freed ran the TV out of memory, and it closed Lumio on Back
        clearTimeout(avWake); avWake = setTimeout(() => { avWake = 0; avPageBack(); }, 900);
      }
    }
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
    if (!fastWanted() || FAST.failed) return false;
    const act = document.activeElement; if (act && act.blur) act.blur();
    const at = location.hash;
    return fastLoad(() => { if (location.hash === at) window.LumioFast.showCatalog(kind, key); });
  }
  /** Live TV, drawn with Lightning too. */
  function fastLive() { return fastTab(/^#\/livetv/, (m) => window.LumioFast.showLive(m)); }
  /** Soccer, drawn with Lightning too. */
  function fastSoccer() { return fastTab(/^#\/soccer/, (m) => window.LumioFast.showSoccer(m)); }
  /** Settings' hub (and its Language, Playback and About pages), drawn with Lightning too. */
  /** A title's page, drawn with Lightning. */
  function fastTitle(type, id) { return fastTab(/^#\/details\//, () => window.LumioFast.showTitle(type, id)); }
  function fastSettings() { return fastTab(/^#\/settings\/?$/, (m) => window.LumioFast.showSettings(m)); }
  /** Search and Library, drawn with Lightning too. */
  function fastSearch() { return fastTab(/^#\/search/, (m) => window.LumioFast.showSearch(m)); }
  function fastLibrary(tab) { return fastTab(/^#\/library/, (m) => window.LumioFast.showLibrary(tab, m)); }
  /** A tab drawn with Lightning: shown once loaded, if you're still on it; the menu bar keeps the remote if you came along it. */
  function fastTab(at, show) {
    if (!fastWanted() || FAST.failed) return false;
    const act = document.activeElement, fromMenu = !!(act && act.closest && act.closest('#nav'));
    if (!fromMenu && act && act.blur) act.blur();
    return fastLoad(() => { if (at.test(location.hash)) show(fromMenu); });
  }
  const fastPage = () => atTop() || /^#\/(catalog\/|details\/|livetv|soccer|search|library|settings\/?$)/.test(location.hash);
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
    fastLive,
    fastSoccer,
    fastSettings,
    fastTitle,
    fastSearch,
    fastLibrary,
    focusTab,
    exit: exitApp,
    /** A YouTube trailer, shown through Lumio's page on the website (YouTube won't play inside the app's own pages). */
    trailer: url => SITE + 'tv/yt.html#' + encodeURIComponent(url),
    /** The player's video: Samsung's player on a Samsung TV; the page's own <video> anywhere else (a test browser). */
    video(el) { return avplay ? new AvVideo(el) : el.querySelector('video'); },
  };

  /*
   * What this TV can do, reported once to Lumio's crash log (no account or viewing data): its model, Tizen and browser
   * versions, and whether the page can decode video pictures itself (WebCodecs, and for which kinds of video) or ask
   * for a second Samsung player. Those decide how seek previews can work on Samsung TVs.
   */
  // the TV closed Lumio last time while it was playing: report what it was doing (see crumb)
  if (avplay) setTimeout(function () {
    try { localStorage.removeItem('lumio_crumb'); } catch (e) { /* the old place */ }
    diagTake('crumb').then(function (c) {
      if (!c || Date.now() - c.at > 6 * 3600000) return;
      var v = ((document.querySelector('script[src*="app.js"]') || {}).src || '').match(/v=(\w+)/);
      fetch(SB_URL + '/rest/v1/crash_reports', { method: 'POST',
        headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ platform: 'tv', app_version: (v ? v[1] : '').slice(0, 40), device: 'Samsung TV',
          message: ('TVEXIT · Lumio closed while ' + c.what + ' · ' + c.t + ' s in · ' + (c.size || '?') + (c.buf ? ' · loading' : '') + ' · page memory ' + c.heap + ' MB · page ran ' + (c.t0 ? Math.round((c.at - c.t0) / 1000) : '?') + ' s after opening · last: ' + (c.trail || []).slice(-6).join(' > ')).slice(0, 500),
          stack: JSON.stringify(c) }) }).catch(function () {});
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
