/*
 * The Harry Potter films (all eight) and the HBO series, and nothing else (app.js isHP): an enchanted layer over their
 * banner (candles floating in depth, sealed letters tumbling down, a streak of golden light) and their Play button in
 * scarlet and gold, with a candle standing on it, its wax run down the left end, a white owl that flies over and drops
 * a sealed letter on it, and a wand whose spell lights it up. Loaded only when such a title is shown.
 *   const h = LumioHP.mount(bannerElement, playButton); ... h.destroy();
 * The apps draw the same (ui/components/Enchanted.kt).
 */
(function () {
  'use strict';
  if (window.LumioHP) return;
  const CSS = ".hp-fx { position: absolute; inset: 0; z-index: 5; pointer-events: none; width: 100%; height: 100%; opacity: 0; transition: opacity .4s; }\n.hp-fx.on { opacity: 1; }\n.pp.hp-play { position: relative; isolation: isolate; overflow: visible; color: #ffe9b0; background: linear-gradient(180deg, #b8141f 0%, #8e0c16 55%, #5e070d 100%);\n  box-shadow: inset 0 0 0 1.5px #e3b955, inset 0 1px 0 rgba(255,220,160,.35), 0 8px 24px -10px rgba(184,20,31,.8), 0 0 18px rgba(227,185,85,.18); transition: filter .25s, box-shadow .35s, transform .12s; }\n.pp.hp-play .pp-disc { z-index: 3; background: radial-gradient(circle at 40% 35%, #3a0a0e, #170406 75%); box-shadow: inset 0 0 0 1.2px rgba(227,185,85,.8); }\n.pp.hp-play .pp-disc > svg:not(.pp-ring) { color: #f0c45e; filter: drop-shadow(0 0 3px rgba(240,196,94,.6)); }\n.pp.hp-play .pp-ring circle + circle { stroke: #f0c45e; }\n.pp.hp-play .pp-l { position: relative; z-index: 3; background: linear-gradient(180deg, #fff3c8, #f0c45e 55%, #c9902e); -webkit-background-clip: text; background-clip: text; color: transparent; }\n.pp.hp-play .pp-s, .pp.hp-play .pp-left { position: relative; z-index: 3; color: #f3d58a; }\n.pp.hp-play.lit { filter: brightness(1.3) saturate(1.1); box-shadow: inset 0 0 0 1.5px #fff1c4, 0 0 18px 4px rgba(255,236,190,.7), 0 0 48px 14px rgba(255,190,90,.45); }\n.pp.hp-play.lit .pp-l { filter: drop-shadow(0 0 6px rgba(255,240,200,.9)); }\n/* the candle stands on the pill's top left, its wax run down the left end */\n.hp-play .hp-wax { position: absolute; left: -3px; top: -9px; width: 74px; height: 80px; z-index: 2; pointer-events: none; overflow: visible; }\n.hp-play .hp-wick { position: absolute; left: 15px; top: -24.6px; width: 0; height: 0; z-index: 5; pointer-events: none; }\n.hp-play .hp-fl { position: absolute; left: 0; bottom: 0; width: 7px; height: 14px; margin-left: -3.5px; transform-origin: 50% 100%;\n  border-radius: 50% 50% 50% 50% / 62% 62% 38% 38%; background: radial-gradient(60% 45% at 50% 74%, #fff 0 30%, #fff1b5 45%, #ffc04d 65%, #ff7a1f 88%, rgba(255,110,30,0) 100%);\n  filter: drop-shadow(0 0 5px rgba(255,180,70,1)) drop-shadow(0 0 14px rgba(255,140,40,.75)); animation: hpFlicker 1.6s ease-in-out infinite; }\n/* the owl and its sealed letter */\n.hp-play .hp-owl { position: absolute; left: 0; top: 0; width: 6.4em; height: 4.6em; margin: -2.3em 0 0 -3.2em; filter: drop-shadow(0 5px 6px rgba(0,0,0,.45)); pointer-events: none; z-index: 6; opacity: 0; overflow: visible; font-size: 15px; }\n.hp-play .hp-owl .wl, .hp-play .hp-owl .wr { transform-box: fill-box; transform-origin: 100% 45%; animation: hpFlap .32s cubic-bezier(.45,0,.55,1) infinite alternate; }\n.hp-play .hp-owl.glide .wl, .hp-play .hp-owl.glide .wr { animation-play-state: paused; }\n.hp-play .hp-ltr { position: absolute; left: 0; top: 0; width: 28px; height: 20px; margin: -10px 0 0 -14px; border-radius: 2px; z-index: 5; opacity: 0; pointer-events: none;\n  background: linear-gradient(135deg, #f6eacf, #d2bb8e); box-shadow: 0 5px 10px rgba(0,0,0,.45); overflow: hidden; }\n.hp-play .hp-ltr::before { content: \"\"; position: absolute; inset: 0; background:\n  linear-gradient(to bottom right, transparent 49%, rgba(110,82,46,.55) 50%, transparent 52%) left top / 50% 62% no-repeat,\n  linear-gradient(to bottom left, transparent 49%, rgba(110,82,46,.55) 50%, transparent 52%) right top / 50% 62% no-repeat; }\n.hp-play .hp-ltr::after { content: \"\"; position: absolute; left: 50%; top: 56%; width: 8px; height: 8px; transform: translate(-50%, -50%); border-radius: 50%;\n  background: radial-gradient(circle at 35% 35%, #ea5f55, #9e1c1c 58%, #560c0c); box-shadow: 0 0 0 1px rgba(90,13,13,.7); }\n/* the wand: it rises beside the pill, flicks, and a bolt of light lights the pill up */\n.hp-play .hp-wandfx { position: absolute; left: calc(100% + 14px); top: -30px; width: 78px; height: 10px; z-index: 6; pointer-events: none; opacity: 0; transform-origin: 100% 50%; }\n.pp.wide.hp-play .hp-wandfx { left: calc(100% - 96px); top: -38px; }\n.hp-play .hp-wand { display: block; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 3px 3px rgba(0,0,0,.5)); transform: scaleX(-1); }\n.hp-play .hp-tip { position: absolute; left: -3px; top: 50%; width: 10px; height: 10px; margin-top: -5px; border-radius: 50%; opacity: 0;\n  background: radial-gradient(#fff, #fff3c4 35%, rgba(255,220,140,0) 70%); box-shadow: 0 0 12px 4px rgba(255,236,180,.85); }\n.hp-play .hp-beam { position: absolute; left: 0; top: 0; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%; z-index: 6; pointer-events: none; opacity: 0;\n  background: radial-gradient(#fff, #fff6d4 40%, rgba(255,230,160,0) 72%); box-shadow: 0 0 16px 6px rgba(255,240,200,.9); }\n.hp-play .hp-bloom { position: absolute; left: 50%; top: 50%; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; z-index: 0; pointer-events: none; opacity: 0;\n  background: radial-gradient(rgba(255,255,255,.7), rgba(255,246,210,.35) 30%, rgba(200,190,255,.15) 55%, rgba(255,255,255,0) 72%); mix-blend-mode: screen; }\n.hp-play .hp-sp { position: absolute; width: 4px; height: 4px; margin: -2px 0 0 -2px; border-radius: 50%; z-index: 6; pointer-events: none;\n  background: radial-gradient(#fff, #fff1c0 50%, rgba(255,220,140,0) 75%); animation: hpSp .9s ease-out forwards; }\n@keyframes hpSp { to { transform: translate(var(--dx), var(--dy)) scale(.3); opacity: 0; } }\n@keyframes hpFlicker { 0%, 100% { transform: scale(1, 1) skewX(0); } 18% { transform: scale(.94, 1.1) skewX(4deg); } 40% { transform: scale(1.05, .93) skewX(-3deg); } 63% { transform: scale(.97, 1.06) skewX(2deg); } }\n@keyframes hpFlap { from { transform: rotate(-34deg) scaleY(1.05); } to { transform: rotate(26deg) scaleY(.72); } }\nhtml.tv .pp.hp-play:focus { box-shadow: 0 0 0 3px var(--lamp-gap, #0B0B0F), 0 0 0 5.5px #e3b955, 0 22px 34px -14px rgba(227,185,85,.6), inset 0 0 0 1.5px #e3b955; }\n@media (prefers-reduced-motion: reduce) { .hp-play .hp-fl { animation: none; } }\n";
  const SVG = { wax: "<svg class=\"hp-wax\" viewBox=\"0 0 74 80\" overflow=\"visible\" aria-hidden=\"true\">\n  <defs>\n    <linearGradient id=\"cndG\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#9c8263\"/><stop offset=\".3\" stop-color=\"#f1e1c3\"/><stop offset=\".5\" stop-color=\"#fffaf0\"/><stop offset=\".75\" stop-color=\"#e4cfaa\"/><stop offset=\"1\" stop-color=\"#7d6548\"/></linearGradient>\n    <filter id=\"waxF\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\" color-interpolation-filters=\"sRGB\">\n      <feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.5\" result=\"bump\"/>\n      <feDiffuseLighting in=\"bump\" surfaceScale=\"2.6\" diffuseConstant=\"1\" lighting-color=\"#fff8ec\" result=\"diff\"><feDistantLight azimuth=\"225\" elevation=\"62\"/></feDiffuseLighting>\n      <feComposite in=\"SourceGraphic\" in2=\"diff\" operator=\"arithmetic\" k1=\".55\" k2=\".52\" k3=\"0\" k4=\"0\" result=\"shade\"/>\n      <feSpecularLighting in=\"bump\" surfaceScale=\"2.6\" specularConstant=\".9\" specularExponent=\"20\" lighting-color=\"#ffffff\" result=\"spec\"><fePointLight x=\"6\" y=\"-30\" z=\"52\"/></feSpecularLighting>\n      <feComposite in=\"spec\" in2=\"SourceAlpha\" operator=\"in\" result=\"shine\"/>\n      <feComposite in=\"shade\" in2=\"shine\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\".7\" k4=\"0\" result=\"lit\"/>\n      <feComposite in=\"lit\" in2=\"SourceAlpha\" operator=\"in\" result=\"wax\"/>\n      <feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.2\" result=\"sh\"/><feOffset in=\"sh\" dx=\".6\" dy=\"1.6\" result=\"sho\"/>\n      <feColorMatrix in=\"sho\" values=\"0 0 0 0 .2  0 0 0 0 .03  0 0 0 0 .03  0 0 0 .4 0\" result=\"shadow\"/>\n      <feMerge><feMergeNode in=\"shadow\"/><feMergeNode in=\"wax\"/></feMerge>\n    </filter>\n  </defs>\n  <path d=\"M13.6 -12.6 L 13.6 9.4 C 13.6 10.8 22.4 10.8 22.4 9.4 L 22.4 -12.6 Z\" fill=\"url(#cndG)\"/>\n  <path d=\"M18 -12.6 L 18 -15.6\" stroke=\"#1e140b\" stroke-width=\"1\" stroke-linecap=\"round\"/>\n  <g filter=\"url(#waxF)\" fill=\"#fbefd6\" stroke=\"#fbefd6\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <ellipse cx=\"18\" cy=\"-12.6\" rx=\"4.6\" ry=\"1.6\" stroke=\"none\"/>\n    <path d=\"M14 -12.2 C 13.4 -8 13.6 -3 13.2 1.4\" stroke-width=\"2.4\" fill=\"none\"/><circle cx=\"13.2\" cy=\"2.4\" r=\"1.6\" stroke=\"none\"/>\n    <path d=\"M21.8 -12.2 C 22.4 -9 22.2 -6 21.9 -3.8\" stroke-width=\"1.5\" fill=\"none\"/><circle cx=\"21.9\" cy=\"-3.2\" r=\"1.1\" stroke=\"none\"/>\n    <path d=\"M13.4 4 C 13 6.6 12.6 8.4 12.6 10\" stroke-width=\"2.2\" fill=\"none\"/>\n    <ellipse cx=\"17.2\" cy=\"10.6\" rx=\"8.4\" ry=\"2.9\" stroke=\"none\"/>\n    <path d=\"M11.6 11.6 C 7.4 17 5 25 5.2 33.6 C 5.4 42 7.4 49 8.6 56 C 9 58.6 9.2 61 9.2 63\" stroke-width=\"5.2\" fill=\"none\"/>\n    <path d=\"M9.2 60 C 9.4 63.6 9.4 66 9.3 67.6\" stroke-width=\"3.4\" fill=\"none\"/><circle cx=\"9.3\" cy=\"69\" r=\"3\" stroke=\"none\"/>\n    <path d=\"M8.8 15.6 C 5.4 21.6 3.6 28.4 3.4 35.6 C 3.3 39 3.6 41.6 3.9 43.6\" stroke-width=\"2.6\" fill=\"none\"/><circle cx=\"3.9\" cy=\"45\" r=\"2.1\" stroke=\"none\"/>\n    <path d=\"M16.6 12.2 C 15.6 14.2 15.2 16 15.1 17.8\" stroke-width=\"2.8\" fill=\"none\"/><circle cx=\"15.1\" cy=\"19.2\" r=\"2\" stroke=\"none\"/>\n  </g>\n</svg>", wand: "<svg class=\"hp-wand\" viewBox=\"0 0 120 12\" aria-hidden=\"true\">\n  <defs><linearGradient id=\"WG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8a5a34\"/><stop offset=\".45\" stop-color=\"#5c3a1e\"/><stop offset=\"1\" stop-color=\"#2e1c0e\"/></linearGradient></defs>\n  <path d=\"M2 4.2 C 10 3.4 20 3.6 30 4 L 118 5.4 L 118 6.6 L 30 8 C 20 8.4 10 8.6 2 7.8 C 0 7.4 0 4.6 2 4.2 Z\" fill=\"url(#WG)\"/>\n  <path d=\"M6 4.6 q2 1.4 0 2.8 M12 4.4 q2 1.6 0 3.2 M18 4.3 q2 1.7 0 3.4 M24 4.3 q2 1.7 0 3.4\" stroke=\"#2a180a\" stroke-width=\".8\" fill=\"none\"/>\n  <path d=\"M30 4.6 L 116 5.7\" stroke=\"#c48b55\" stroke-opacity=\".5\" stroke-width=\".5\"/>\n</svg>", owl: "<svg class=\"hp-owl\" viewBox=\"0 0 140 100\" aria-hidden=\"true\">\n  <defs>\n    <radialGradient id=\"owBody\" cx=\"44%\" cy=\"30%\" r=\"78%\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\".5\" stop-color=\"#f3f4f7\"/><stop offset=\".85\" stop-color=\"#d7dae1\"/><stop offset=\"1\" stop-color=\"#b7bcc6\"/></radialGradient>\n    <radialGradient id=\"owHead\" cx=\"42%\" cy=\"32%\" r=\"72%\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\".6\" stop-color=\"#f2f3f6\"/><stop offset=\"1\" stop-color=\"#c9cdd6\"/></radialGradient>\n    <linearGradient id=\"owWing\" x1=\"1\" y1=\"0\" x2=\"0\" y2=\".7\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\".55\" stop-color=\"#eef0f3\"/><stop offset=\"1\" stop-color=\"#c5c9d2\"/></linearGradient>\n    <radialGradient id=\"owEye\" cx=\"45%\" cy=\"45%\" r=\"60%\"><stop offset=\"0\" stop-color=\"#fff27c\"/><stop offset=\".55\" stop-color=\"#f7c814\"/><stop offset=\"1\" stop-color=\"#bf8100\"/></radialGradient>\n    <clipPath id=\"owLidL\"><rect x=\"58\" y=\"35.4\" width=\"12\" height=\"10\"/></clipPath><clipPath id=\"owLidR\"><rect x=\"70\" y=\"35.4\" width=\"12\" height=\"10\"/></clipPath>\n  </defs>\n  <g class=\"wl\"><path d=\"M44.5 45.3 Q25.4 37.9 12.8 36.7 Q9.9 37.2 11.0 38.7 Q23.6 44.1 43.5 48.7 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M44.0 47.0 L13.2 38.2\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M17.8 37.2 L16.7 41.0\" stroke=\"#5f5a55\" stroke-opacity=\".24\" stroke-width=\"1\" stroke-linecap=\"round\"/><path d=\"M43.8 46.8 Q23.4 41.4 10.4 41.5 Q7.6 42.3 8.8 43.6 Q22.3 47.8 43.2 50.4 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M43.5 48.6 L11.0 42.9\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M43.1 48.4 Q22.2 45.5 9.3 47.2 Q6.6 48.3 8.0 49.4 Q21.9 52.0 42.9 52.0 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M43.0 50.2 L10.0 48.5\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M14.5 46.5 L14.2 50.5\" stroke=\"#5f5a55\" stroke-opacity=\".24\" stroke-width=\"1\" stroke-linecap=\"round\"/><path d=\"M42.4 50.0 Q21.9 49.6 9.7 52.8 Q7.1 54.3 8.7 55.2 Q22.4 56.1 42.6 53.6 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M42.5 51.8 L10.6 54.0\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M41.6 51.6 Q22.5 53.9 11.6 58.6 Q9.2 60.4 10.9 61.1 Q23.8 60.2 42.4 55.2 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M42.0 53.4 L12.7 59.6\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M15.9 56.7 L16.7 60.6\" stroke=\"#5f5a55\" stroke-opacity=\".24\" stroke-width=\"1\" stroke-linecap=\"round\"/><path d=\"M40.9 53.3 Q23.4 57.8 14.0 63.7 Q11.9 65.8 13.7 66.3 Q25.6 63.9 42.1 56.7 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M41.5 55.0 L15.2 64.6\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M40.2 55.0 Q24.5 61.3 16.7 68.1 Q15.0 70.4 16.8 70.7 Q27.5 67.0 41.8 58.2 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M41.0 56.6 L18.0 68.8\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M19.7 65.5 L21.6 69.0\" stroke=\"#5f5a55\" stroke-opacity=\".24\" stroke-width=\"1\" stroke-linecap=\"round\"/><path d=\"M48.8 50.1 Q36.5 55.3 31.5 61.7 Q30.1 64.5 32.0 64.8 Q40.7 62.0 51.2 53.9 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M50.0 52.0 L33.0 62.6\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M47.3 51.6 Q36.5 58.4 33.1 65.3 Q32.1 68.3 34.1 68.2 Q41.8 64.2 50.3 54.8 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M48.8 53.2 L34.7 65.9\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M34.2 62.8 L37.5 66.4\" stroke=\"#5f5a55\" stroke-opacity=\".24\" stroke-width=\"1\" stroke-linecap=\"round\"/><path d=\"M45.9 53.0 Q36.7 61.1 34.8 68.3 Q34.4 71.3 36.3 71.0 Q43.0 66.0 49.3 55.8 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M47.6 54.4 L36.5 68.6\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M44.5 54.6 Q37.4 63.1 37.2 69.7 Q37.2 72.8 39.1 72.1 Q44.4 66.8 48.3 56.6 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M46.4 55.6 L38.9 69.7\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M37.1 67.4 L41.4 69.7\" stroke=\"#5f5a55\" stroke-opacity=\".24\" stroke-width=\"1\" stroke-linecap=\"round\"/><path d=\"M43.1 56.1 Q38.0 64.6 39.2 70.4 Q39.8 73.4 41.5 72.4 Q45.6 67.0 47.3 57.5 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M45.2 56.8 L40.9 70.1\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M58 49 C 50 41 38 38 26 40 C 22 43 22 47 26 50 C 34 53 40 57 44 62 C 50 63 55 60 58 56 Z\" fill=\"url(#owWing)\" stroke=\"#cfd3da\" stroke-width=\".4\"/><path d=\"M30 45 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M36 44 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M42 45 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M34 50 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M41 51 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M47 49 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M46 56 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M52 53 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M38 47 q2 1.2 4 0 M46 52 q2 1.2 4 0\" stroke=\"#5f5a55\" stroke-opacity=\".3\" stroke-width=\".9\" fill=\"none\" stroke-linecap=\"round\"/></g>\n  <g transform=\"matrix(-1 0 0 1 140 0)\"><g class=\"wr\"><path d=\"M44.5 45.3 Q25.4 37.9 12.8 36.7 Q9.9 37.2 11.0 38.7 Q23.6 44.1 43.5 48.7 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M44.0 47.0 L13.2 38.2\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M17.8 37.2 L16.7 41.0\" stroke=\"#5f5a55\" stroke-opacity=\".24\" stroke-width=\"1\" stroke-linecap=\"round\"/><path d=\"M43.8 46.8 Q23.4 41.4 10.4 41.5 Q7.6 42.3 8.8 43.6 Q22.3 47.8 43.2 50.4 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M43.5 48.6 L11.0 42.9\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M43.1 48.4 Q22.2 45.5 9.3 47.2 Q6.6 48.3 8.0 49.4 Q21.9 52.0 42.9 52.0 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M43.0 50.2 L10.0 48.5\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M14.5 46.5 L14.2 50.5\" stroke=\"#5f5a55\" stroke-opacity=\".24\" stroke-width=\"1\" stroke-linecap=\"round\"/><path d=\"M42.4 50.0 Q21.9 49.6 9.7 52.8 Q7.1 54.3 8.7 55.2 Q22.4 56.1 42.6 53.6 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M42.5 51.8 L10.6 54.0\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M41.6 51.6 Q22.5 53.9 11.6 58.6 Q9.2 60.4 10.9 61.1 Q23.8 60.2 42.4 55.2 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M42.0 53.4 L12.7 59.6\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M15.9 56.7 L16.7 60.6\" stroke=\"#5f5a55\" stroke-opacity=\".24\" stroke-width=\"1\" stroke-linecap=\"round\"/><path d=\"M40.9 53.3 Q23.4 57.8 14.0 63.7 Q11.9 65.8 13.7 66.3 Q25.6 63.9 42.1 56.7 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M41.5 55.0 L15.2 64.6\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M40.2 55.0 Q24.5 61.3 16.7 68.1 Q15.0 70.4 16.8 70.7 Q27.5 67.0 41.8 58.2 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M41.0 56.6 L18.0 68.8\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M19.7 65.5 L21.6 69.0\" stroke=\"#5f5a55\" stroke-opacity=\".24\" stroke-width=\"1\" stroke-linecap=\"round\"/><path d=\"M48.8 50.1 Q36.5 55.3 31.5 61.7 Q30.1 64.5 32.0 64.8 Q40.7 62.0 51.2 53.9 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M50.0 52.0 L33.0 62.6\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M47.3 51.6 Q36.5 58.4 33.1 65.3 Q32.1 68.3 34.1 68.2 Q41.8 64.2 50.3 54.8 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M48.8 53.2 L34.7 65.9\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M34.2 62.8 L37.5 66.4\" stroke=\"#5f5a55\" stroke-opacity=\".24\" stroke-width=\"1\" stroke-linecap=\"round\"/><path d=\"M45.9 53.0 Q36.7 61.1 34.8 68.3 Q34.4 71.3 36.3 71.0 Q43.0 66.0 49.3 55.8 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M47.6 54.4 L36.5 68.6\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M44.5 54.6 Q37.4 63.1 37.2 69.7 Q37.2 72.8 39.1 72.1 Q44.4 66.8 48.3 56.6 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M46.4 55.6 L38.9 69.7\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M37.1 67.4 L41.4 69.7\" stroke=\"#5f5a55\" stroke-opacity=\".24\" stroke-width=\"1\" stroke-linecap=\"round\"/><path d=\"M43.1 56.1 Q38.0 64.6 39.2 70.4 Q39.8 73.4 41.5 72.4 Q45.6 67.0 47.3 57.5 Z\" fill=\"url(#owWing)\" stroke=\"#bcc1ca\" stroke-width=\".35\"/><path d=\"M45.2 56.8 L40.9 70.1\" stroke=\"#d2d5dc\" stroke-width=\".35\"/><path d=\"M58 49 C 50 41 38 38 26 40 C 22 43 22 47 26 50 C 34 53 40 57 44 62 C 50 63 55 60 58 56 Z\" fill=\"url(#owWing)\" stroke=\"#cfd3da\" stroke-width=\".4\"/><path d=\"M30 45 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M36 44 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M42 45 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M34 50 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M41 51 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M47 49 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M46 56 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M52 53 q2.4 1.8 4.8 0\" stroke=\"#c8ccd3\" stroke-width=\".55\" fill=\"none\"/><path d=\"M38 47 q2 1.2 4 0 M46 52 q2 1.2 4 0\" stroke=\"#5f5a55\" stroke-opacity=\".3\" stroke-width=\".9\" fill=\"none\" stroke-linecap=\"round\"/></g></g>\n  <path d=\"M52 58 C 52 44 60 40 70 40 C 80 40 88 44 88 58 C 88 74 80 85 70 85 C 60 85 52 74 52 58 Z\" fill=\"url(#owBody)\"/>\n  <path d=\"M65.1 56.2 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.64\" stroke-width=\".5\" fill=\"none\"/><path d=\"M72.3 54.0 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.65\" stroke-width=\".5\" fill=\"none\"/><path d=\"M69.8 62.2 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.45\" stroke-width=\".5\" fill=\"none\"/><path d=\"M59.3 66.2 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.50\" stroke-width=\".5\" fill=\"none\"/><path d=\"M58.8 64.1 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.48\" stroke-width=\".5\" fill=\"none\"/><path d=\"M59.5 54.5 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.66\" stroke-width=\".5\" fill=\"none\"/><path d=\"M67.3 75.2 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.69\" stroke-width=\".5\" fill=\"none\"/><path d=\"M60.7 58.3 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.40\" stroke-width=\".5\" fill=\"none\"/><path d=\"M71.8 78.5 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.41\" stroke-width=\".5\" fill=\"none\"/><path d=\"M70.7 63.1 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.43\" stroke-width=\".5\" fill=\"none\"/><path d=\"M79.5 53.3 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.43\" stroke-width=\".5\" fill=\"none\"/><path d=\"M76.9 60.1 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.52\" stroke-width=\".5\" fill=\"none\"/><path d=\"M61.2 55.3 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.56\" stroke-width=\".5\" fill=\"none\"/><path d=\"M64.8 74.9 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.44\" stroke-width=\".5\" fill=\"none\"/><path d=\"M62.0 68.3 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.35\" stroke-width=\".5\" fill=\"none\"/><path d=\"M72.1 62.4 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.50\" stroke-width=\".5\" fill=\"none\"/><path d=\"M70.1 53.8 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.48\" stroke-width=\".5\" fill=\"none\"/><path d=\"M59.3 57.8 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.55\" stroke-width=\".5\" fill=\"none\"/><path d=\"M73.0 64.0 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.68\" stroke-width=\".5\" fill=\"none\"/><path d=\"M64.9 68.4 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.59\" stroke-width=\".5\" fill=\"none\"/><path d=\"M68.0 60.4 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.53\" stroke-width=\".5\" fill=\"none\"/><path d=\"M75.5 71.6 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.57\" stroke-width=\".5\" fill=\"none\"/><path d=\"M63.4 68.1 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.59\" stroke-width=\".5\" fill=\"none\"/><path d=\"M69.6 76.5 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.37\" stroke-width=\".5\" fill=\"none\"/><path d=\"M74.0 60.1 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.66\" stroke-width=\".5\" fill=\"none\"/><path d=\"M79.6 55.3 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.62\" stroke-width=\".5\" fill=\"none\"/><path d=\"M67.2 73.2 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.66\" stroke-width=\".5\" fill=\"none\"/><path d=\"M61.3 65.7 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.63\" stroke-width=\".5\" fill=\"none\"/><path d=\"M58.9 70.7 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.49\" stroke-width=\".5\" fill=\"none\"/><path d=\"M74.8 68.0 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.49\" stroke-width=\".5\" fill=\"none\"/><path d=\"M77.3 60.8 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.39\" stroke-width=\".5\" fill=\"none\"/><path d=\"M73.3 68.6 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.57\" stroke-width=\".5\" fill=\"none\"/><path d=\"M70.8 64.8 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.37\" stroke-width=\".5\" fill=\"none\"/><path d=\"M76.5 78.5 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.37\" stroke-width=\".5\" fill=\"none\"/><path d=\"M68.4 70.6 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.42\" stroke-width=\".5\" fill=\"none\"/><path d=\"M59.3 71.6 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.41\" stroke-width=\".5\" fill=\"none\"/><path d=\"M72.2 79.8 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.47\" stroke-width=\".5\" fill=\"none\"/><path d=\"M76.1 60.0 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.37\" stroke-width=\".5\" fill=\"none\"/><path d=\"M66.5 70.7 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.35\" stroke-width=\".5\" fill=\"none\"/><path d=\"M58.5 64.9 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.40\" stroke-width=\".5\" fill=\"none\"/><path d=\"M61.7 55.3 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.39\" stroke-width=\".5\" fill=\"none\"/><path d=\"M59.3 73.5 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.48\" stroke-width=\".5\" fill=\"none\"/><path d=\"M60.8 58.9 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.36\" stroke-width=\".5\" fill=\"none\"/><path d=\"M66.6 76.4 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.66\" stroke-width=\".5\" fill=\"none\"/><path d=\"M59.8 64.6 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.56\" stroke-width=\".5\" fill=\"none\"/><path d=\"M70.1 76.7 q1.6 1.1 3.2 0\" stroke=\"#c9cdd5\" stroke-opacity=\"0.40\" stroke-width=\".5\" fill=\"none\"/><path d=\"M61 63 q1.3 .9 2.6 0\" stroke=\"#5f5a55\" stroke-opacity=\".32\" stroke-width=\".9\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M73 60 q1.3 .9 2.6 0\" stroke=\"#5f5a55\" stroke-opacity=\".32\" stroke-width=\".9\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M66 70 q1.3 .9 2.6 0\" stroke=\"#5f5a55\" stroke-opacity=\".32\" stroke-width=\".9\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M77 68 q1.3 .9 2.6 0\" stroke=\"#5f5a55\" stroke-opacity=\".32\" stroke-width=\".9\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M70 76 q1.3 .9 2.6 0\" stroke=\"#5f5a55\" stroke-opacity=\".32\" stroke-width=\".9\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M61.5 81 C 58 82 57.5 88 61 89.5 C 64 90.5 67 88 66.5 84 Z M78.5 81 C 82 82 82.5 88 79 89.5 C 76 90.5 73 88 73.5 84 Z\" fill=\"url(#owBody)\"/>\n  <path d=\"M59.5 88.5 q-1.2 2.6 .6 3.8 M62.2 89.8 q-.2 2.9 1.6 3.4 M65 88.8 q1 2.6 -.6 3.6 M75 88.8 q-1 2.6 .6 3.6 M77.8 89.8 q.2 2.9 -1.6 3.4 M80.5 88.5 q1.2 2.6 -.6 3.8\" stroke=\"#202024\" stroke-width=\"1.15\" stroke-linecap=\"round\" fill=\"none\"/>\n  <path d=\"M51 38 C 51 26 60 21 70 21 C 80 21 89 26 89 38 C 89 48 81 53 70 53 C 59 53 51 48 51 38 Z\" fill=\"url(#owHead)\"/>\n  <path d=\"M70 41 L61.1 39.8\" stroke=\"#e4e6eb\" stroke-width=\".45\"/><path d=\"M70 41 L61.8 38.2\" stroke=\"#e4e6eb\" stroke-width=\".45\"/><path d=\"M70 41 L62.9 36.7\" stroke=\"#e4e6eb\" stroke-width=\".45\"/><path d=\"M70 41 L64.5 35.5\" stroke=\"#e4e6eb\" stroke-width=\".45\"/><path d=\"M70 41 L66.3 34.6\" stroke=\"#e4e6eb\" stroke-width=\".45\"/><path d=\"M70 41 L68.4 34.1\" stroke=\"#e4e6eb\" stroke-width=\".45\"/><path d=\"M70 41 L70.6 34.0\" stroke=\"#e4e6eb\" stroke-width=\".45\"/><path d=\"M70 41 L72.8 34.3\" stroke=\"#e4e6eb\" stroke-width=\".45\"/><path d=\"M70 41 L74.8 35.1\" stroke=\"#e4e6eb\" stroke-width=\".45\"/><path d=\"M70 41 L76.5 36.1\" stroke=\"#e4e6eb\" stroke-width=\".45\"/><path d=\"M70 41 L77.8 37.5\" stroke=\"#e4e6eb\" stroke-width=\".45\"/><path d=\"M70 41 L78.7 39.1\" stroke=\"#e4e6eb\" stroke-width=\".45\"/><path d=\"M70 41 L79.0 40.8\" stroke=\"#e4e6eb\" stroke-width=\".45\"/>\n  <path d=\"M56 32 q3.5 -2 7 -.6 M77 31.4 q3.5 -1.4 7 .6 M63 26.5 q1.8 -1.2 3.6 0 M73 25.8 q1.8 -1.2 3.6 0\" stroke=\"#5f5a55\" stroke-opacity=\".3\" stroke-width=\".85\" fill=\"none\" stroke-linecap=\"round\"/>\n  <g clip-path=\"url(#owLidL)\"><circle cx=\"63.5\" cy=\"37.2\" r=\"4.1\" fill=\"#26262b\"/><circle cx=\"63.5\" cy=\"37.2\" r=\"3.4\" fill=\"url(#owEye)\"/><circle cx=\"63.6\" cy=\"37.4\" r=\"1.9\" fill=\"#09090c\"/><circle cx=\"62.6\" cy=\"36.6\" r=\".7\" fill=\"#fff\"/></g>\n  <g clip-path=\"url(#owLidR)\"><circle cx=\"76.5\" cy=\"37.2\" r=\"4.1\" fill=\"#26262b\"/><circle cx=\"76.5\" cy=\"37.2\" r=\"3.4\" fill=\"url(#owEye)\"/><circle cx=\"76.4\" cy=\"37.4\" r=\"1.9\" fill=\"#09090c\"/><circle cx=\"75.4\" cy=\"36.6\" r=\".7\" fill=\"#fff\"/></g>\n  <path d=\"M58.8 35.6 Q 63.5 33.2 68.4 35.4 M71.6 35.4 Q 76.5 33.2 81.2 35.6\" stroke=\"#d6d9df\" stroke-width=\".7\" fill=\"none\"/>\n  <path d=\"M70 39.8 L 68.9 42.6 Q 70 44.2 71.1 42.6 Z\" fill=\"#2c2c32\"/>\n  <path d=\"M68.2 40 L 67.2 44.5 M69.2 40.8 L 68.8 45.2 M70.8 40.8 L 71.2 45.2 M71.8 40 L 72.8 44.5 M67 41.5 L 65.6 44.6 M73 41.5 L 74.4 44.6\" stroke=\"#ffffff\" stroke-width=\".8\" stroke-linecap=\"round\"/>\n</svg>" };
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seq = 0;
  /** An SVG with its own ids (two buttons on one page must not share gradients). */
  const own = (svg, k) => svg.replace(/id="([^"]+)"/g, `id="$1-${k}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-${k})`);

  /**
   * EnchantedOverlay: a see-through 3D layer over a banner. Never takes a tap or the remote (pointer-events: none);
   * pauses when off screen, when the app is in the background, and stops for good when the banner leaves the page.
   */
  class EnchantedOverlay {
  constructor(host, opts = {}) {
    this.host = host;
    this.fov = opts.fov || 600;
    this.cv = document.createElement('canvas'); this.cv.className = 'hp-fx'; this.cv.setAttribute('aria-hidden', 'true');
    host.appendChild(this.cv);
    this.ctx = this.cv.getContext('2d');
    this.still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this._active = true; this._seen = true; this.raf = 0; this.t0 = performance.now(); this.last = 0;
    this.sprites();
    this.scene();
    this.ro = new ResizeObserver(() => this.size()); this.ro.observe(host);
    this.io = new IntersectionObserver(es => { this._seen = es[0].isIntersecting; this.run(); }, { threshold: .05 }); this.io.observe(host);
    this.onVis = () => this.run(); document.addEventListener('visibilitychange', this.onVis);
    this.size();
    requestAnimationFrame(() => this.cv.classList.add('on'));
  }
  get active() { return this._active; }
  set active(v) { this._active = !!v; this.cv.classList.toggle('on', this._active); this.run(); }
  destroy() { cancelAnimationFrame(this.raf); this.raf = 0; this.ro.disconnect(); this.io.disconnect(); document.removeEventListener('visibilitychange', this.onVis); this.cv.remove(); }

  // project a depth to a scale
  proj(z) { return this.fov / (this.fov + z); }
  zFor(p) { return this.fov / p - this.fov; }

  // ---- sprites, drawn once ----
  sprites() {
    const mk = (w, h, draw, blur = 0) => {
      const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
      if (blur) g.filter = `blur(${blur}px)`; draw(g, w, h); return c;
    };
    const body = (g, w, h) => {
      const R = w * .3, cx = w / 2, x0 = cx - R, x1 = cx + R, ry = R * .3, ty = ry + 10, by = h - ry - 2;
      // the side: a cylinder lit from the front left, warm where the candlelight reaches it
      const side = g.createLinearGradient(x0, 0, x1, 0);
      side.addColorStop(0, '#6e4f33'); side.addColorStop(.2, '#e3bf92'); side.addColorStop(.42, '#fff3dc'); side.addColorStop(.6, '#f5d9ae'); side.addColorStop(.86, '#b07f52'); side.addColorStop(1, '#553a22');
      g.fillStyle = side; g.beginPath();
      g.moveTo(x0, ty); g.lineTo(x0, by); g.ellipse(cx, by, R, ry, 0, Math.PI, 0, true); g.lineTo(x1, ty); g.ellipse(cx, ty, R, ry, 0, 0, Math.PI, false); g.closePath(); g.fill();
      g.globalCompositeOperation = 'source-atop';
      // light through the wax near the flame, a little shade towards the foot
      const sub = g.createLinearGradient(0, ty - ry, 0, h);
      sub.addColorStop(0, 'rgba(255,170,75,.6)'); sub.addColorStop(.14, 'rgba(255,165,80,.28)'); sub.addColorStop(.42, 'rgba(255,160,80,0)'); sub.addColorStop(.85, 'rgba(0,0,0,.12)'); sub.addColorStop(1, 'rgba(0,0,0,.35)');
      g.fillStyle = sub; g.fillRect(0, 0, w, h);
      // drips of wax down the front, each lit and shaded like the candle
      for (const [u, l] of [[.3, .2], [.55, .34], [.74, .13], [.42, .09]]) {
        const dx = x0 + u * 2 * R, dl = ty + l * (by - ty), r = R * .2;
        const dg = g.createLinearGradient(dx - r, 0, dx + r, 0);
        dg.addColorStop(0, 'rgba(225,185,135,0)'); dg.addColorStop(.3, 'rgba(255,238,210,.9)'); dg.addColorStop(.5, 'rgba(255,252,240,1)'); dg.addColorStop(.85, 'rgba(205,160,110,.6)'); dg.addColorStop(1, 'rgba(160,115,70,0)');
        g.fillStyle = dg; g.beginPath(); g.moveTo(dx - r, ty); g.lineTo(dx + r, ty); g.lineTo(dx + r * .8, dl); g.arc(dx, dl, r * .85, 0, Math.PI); g.closePath(); g.fill();
      }
      g.globalCompositeOperation = 'source-over';
      // the top: a molten pool with a lit rim, slightly uneven
      const pool = g.createRadialGradient(cx, ty, 0, cx, ty, R);
      pool.addColorStop(0, '#ffe2b0'); pool.addColorStop(.7, '#f2c48c'); pool.addColorStop(1, '#d9a26a');
      g.fillStyle = pool; g.beginPath(); g.ellipse(cx, ty, R, ry, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(255,244,222,.95)'; g.lineWidth = w * .025; g.beginPath(); g.ellipse(cx, ty + 1, R * .97, ry * .95, 0, .15, Math.PI - .15); g.stroke();
      g.strokeStyle = 'rgba(120,80,45,.35)'; g.lineWidth = w * .015; g.beginPath(); g.ellipse(cx, ty, R * .97, ry * .9, 0, Math.PI + .2, Math.PI * 2 - .2); g.stroke();
      // the foot's edge
      g.strokeStyle = 'rgba(60,40,22,.45)'; g.lineWidth = w * .02; g.beginPath(); g.ellipse(cx, by, R * .98, ry, 0, .1, Math.PI - .1); g.stroke();
      // the wick, its tip glowing
      g.strokeStyle = '#20150c'; g.lineWidth = w * .035; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, ty); g.quadraticCurveTo(cx + w * .02, ty - 8, cx + w * .03, ty - 13); g.stroke();
      g.fillStyle = 'rgba(255,120,40,.9)'; g.beginPath(); g.arc(cx + w * .03, ty - 13, w * .022, 0, 7); g.fill();
    };
    const flame = (g, w, h) => {
      const x = w / 2, base = h * .9;
      const tear = (k, col) => {
        g.fillStyle = col; g.beginPath(); g.moveTo(x, base - h * .85 * k);
        g.bezierCurveTo(x + w * .42 * k, base - h * .42 * k, x + w * .4 * k, base - h * .04, x, base);
        g.bezierCurveTo(x - w * .4 * k, base - h * .04, x - w * .42 * k, base - h * .42 * k, x, base - h * .85 * k); g.fill();
      };
      g.globalCompositeOperation = 'lighter';
      tear(1, 'rgba(255,120,30,.55)'); tear(.84, 'rgba(255,180,65,.9)'); tear(.62, 'rgba(255,232,170,1)'); tear(.4, 'rgba(255,255,245,1)');
      g.globalCompositeOperation = 'source-over';
      g.fillStyle = 'rgba(95,140,255,.5)'; g.beginPath(); g.ellipse(x, base - h * .05, w * .16, h * .06, 0, 0, 7); g.fill();
    };
    const glow = (g, w) => {
      const r = w / 2, gr = g.createRadialGradient(r, r, 0, r, r, r);
      gr.addColorStop(0, 'rgba(255,196,120,.55)'); gr.addColorStop(.3, 'rgba(255,150,60,.2)'); gr.addColorStop(1, 'rgba(255,120,40,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, w);
    };
    const spark = (g, w) => {
      const r = w / 2, gr = g.createRadialGradient(r, r, 0, r, r, r);
      gr.addColorStop(0, 'rgba(255,248,215,1)'); gr.addColorStop(.25, 'rgba(255,215,120,.85)'); gr.addColorStop(1, 'rgba(255,180,60,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, w);
    };
    const letter = (back) => (g, w, h) => {
      const paper = g.createLinearGradient(0, 0, w, h);
      paper.addColorStop(0, back ? '#dccba6' : '#f2e6c8'); paper.addColorStop(1, back ? '#b8a47d' : '#d4c099');
      g.fillStyle = paper; g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 4); g.fill();
      const warm = g.createRadialGradient(w * .7, h * .1, 0, w * .7, h * .1, w);
      warm.addColorStop(0, 'rgba(255,190,110,.3)'); warm.addColorStop(1, 'rgba(255,190,110,0)');
      g.fillStyle = warm; g.fillRect(4, 4, w - 8, h - 8);
      g.strokeStyle = 'rgba(105,80,45,.5)'; g.lineWidth = 2;
      if (!back) {
        g.beginPath(); g.moveTo(4, 4); g.lineTo(w / 2, h * .58); g.lineTo(w - 4, 4); g.stroke();
        g.beginPath(); g.moveTo(4, h - 4); g.lineTo(w * .42, h * .5); g.moveTo(w - 4, h - 4); g.lineTo(w * .58, h * .5); g.stroke();
        const sr = h * .17, sx = w / 2, sy = h * .56, seal = g.createRadialGradient(sx - sr * .35, sy - sr * .35, 1, sx, sy, sr * 1.2);
        seal.addColorStop(0, '#e3554c'); seal.addColorStop(.6, '#9c1b1b'); seal.addColorStop(1, '#560c0c');
        g.fillStyle = seal; g.beginPath();
        for (let k = 0; k <= 14; k++) { const an = k / 14 * 6.283, rr = sr * (k % 2 ? 1.08 : .96); g.lineTo(sx + Math.cos(an) * rr, sy + Math.sin(an) * rr); }
        g.fill(); g.strokeStyle = 'rgba(255,175,155,.5)'; g.lineWidth = 1.5; g.beginPath(); g.arc(sx, sy, sr * .55, 0, 6.283); g.stroke();
      } else {
        g.strokeStyle = 'rgba(60,40,25,.6)'; g.lineWidth = 2.4;
        for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(w * .3, h * .42 + k * 13); g.lineTo(w * (.74 - k * .08), h * .42 + k * 13); g.stroke(); }
      }
    };
    // bodies at a fixed size (60 x 360 px of sprite); far copies pre-blurred, so no per-frame filter
    this.S = {
      body: [mk(96, 330, body), mk(96, 250, body)], bodyFar: [mk(96, 330, body, 2), mk(96, 250, body, 2)], bodyNear: [mk(96, 330, body, 1.2), mk(96, 250, body, 1.2)],
      flame: mk(40, 80, flame), flameFar: mk(40, 80, flame, 2), flameNear: mk(40, 80, flame, 1),
      glow: mk(256, 256, glow), spark: mk(32, 32, spark), front: mk(150, 104, letter(false)), back: mk(150, 104, letter(true)),
    };
  }

  // ---- the scene ----
  scene() {
    const r = (a, b) => a + Math.random() * (b - a);
    const far = [], mid = [];
    // far plane: clusters in the upper right, a scatter along the top edge
    const cluster = [[.80, .07], [.86, .13], [.9, .05], [.95, .12], [.84, .22], [.93, .24]];
    for (const [x, y] of cluster) far.push({ x: x + r(-.01, .01), y: y + r(-.015, .015), p: r(.38, .6), len: r(.6, 1), plane: 'far' });
    for (const x of [.27, .41, .55, .68]) far.push({ x: x + r(-.02, .02), y: r(.02, .07), p: r(.38, .52), len: r(.5, .85), plane: 'far' });
    // mid plane: bigger tapers in the left (4–18%) and right (78–95%) margins, drifting in depth
    for (const [lo, hi, n] of [[.04, .18, 2], [.78, .95, 3]]) for (let i = 0; i < n; i++)
      mid.push({ x: lo + (hi - lo) * ((i + .5) / n) + r(-.015, .015), y: [.34, .14, .5][i] + r(-.03, .03), p: r(.85, 1.35), len: r(.7, .95), plane: 'mid' });
    const near = [{ x: .0, y: .64, p: 1.8, len: .7, plane: 'near' }, { x: .975, y: .5, p: 1.95, len: .9, plane: 'near' }];
    this.candles = [...far, ...mid, ...near];
    for (const c of this.candles) Object.assign(c, { ph: r(0, 6.28), bob: r(.25, .5), seed: r(0, 99), z0: this.zFor(c.p) });
    // the light streak's path: upper right, down through the middle, back up (a closed Catmull-Rom loop, x/y in screen fractions, z in depth)
    this.path = [[.92, .12, 120], [.74, .26, -40], [.6, .5, -120], [.8, .62, 60], [.97, .42, 160], [.86, .2, 0]];
    this.sparks = [];
    this.letters = Array.from({ length: 5 }, (_, i) => this.newLetter(.05 + i * .2));
  }
  newLetter(y = -.12) {
    const r = (a, b) => a + Math.random() * (b - a), side = Math.random() < .35 ? r(.03, .2) : r(.62, .97);
    return { x: side, y, z: r(-220, 420), vy: r(.035, .055), vx: r(-.012, .006), vz: r(-30, 30),
      spin: r(0, 6.28), vs: r(-.7, .7), flip: r(0, 6.28), vf: r(1, 1.8), tilt: r(0, 6.28), vt: r(.6, 1.2), sway: r(0, 6.28) };
  }

  size() {
    const r = this.host.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, document.documentElement.classList.contains('tv') ? 1 : 1.5);   // (a TV's graphics chip: one pixel a pixel)
    this.W = r.width; this.H = r.height; this.dpr = dpr;
    this.cv.width = Math.round(r.width * dpr); this.cv.height = Math.round(r.height * dpr);
    this.draw(this.lastT || 0, 0);
  }

  run() {
    const go = this._active && this._seen && !document.hidden && !this.still;
    if (go && !this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(n => this.tick(n)); }
    if (!go && this.raf) { cancelAnimationFrame(this.raf); this.raf = 0; }
    if (this.still) this.draw(3, 0);
  }
  tick(now) {
    if (!this.host.isConnected) { this.destroy(); return; }   // the page changed
    this.raf = requestAnimationFrame(n => this.tick(n));
    const dt = Math.min(.1, (now - this.last) / 1000); this.last = now;
    this.draw((now - this.t0) / 1000, dt);
  }

  // ---- drawing ----
  depthOf(c, t) { return c.z0 + Math.sin(t * (c.plane === 'far' ? .15 : .21) + c.ph) * (c.plane === 'far' ? 60 : c.plane === 'near' ? 45 : 150); }
  candle(c, t) {
    const farPlane = c.plane === 'far', near = c.plane === 'near';
    const { ctx, W, H, S } = this, u = H / 720;
    // depth: the mid plane drifts towards you and back; positions spread out from the vanishing point as it comes
    // closer (parallax), so it moves in 3D rather than sliding
    const z = c.z0 + Math.sin(t * (farPlane ? .15 : .21) + c.ph) * (farPlane ? 60 : near ? 45 : 150);
    const p = this.proj(z), k = p / c.p, vx = W * .5, vy = H * .3;
    const x = vx + (c.x * W - vx) * k + Math.sin(t * .09 + c.seed) * 10 * u * p;
    const y = vy + (c.y * H - vy) * k + Math.sin(t * c.bob + c.ph) * 7 * u * p;
    const spr = (farPlane ? S.bodyFar : near ? S.bodyNear : S.body)[c.len > .8 ? 0 : 1];
    const bw = 44 * u * p, bh = bw * spr.height / spr.width;      // the sprite drawn at its own shape: the ellipses stay round
    const fl = Math.sin(t * 9.1 + c.seed) * .5 + Math.sin(t * 13.7 + c.seed * 2) * .3 + Math.sin(t * 3.3 + c.seed) * .2;
    ctx.globalAlpha = farPlane ? .6 : 1;
    // the halo, added to the light behind it
    ctx.globalCompositeOperation = 'lighter';
    const gs = 230 * u * p * (1 + fl * .05);
    ctx.drawImage(S.glow, x - gs / 2, y - gs / 2 - bw * .4, gs, gs);
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(spr, x - bw / 2, y - bw * .194, bw, bh);   // y is the top of the wax (the sprite's pool at 19.4% of its width)
    // the flame, leaning and stretching as the air moves
    const fw = 15 * u * p, fh = 38 * u * p * (1 + fl * .1);
    ctx.save(); ctx.translate(x + bw * .03, y - bw * .12);   // on the wick's tip ctx.transform(1, 0, fl * .08, 1, 0, 0);
    ctx.globalCompositeOperation = 'lighter';
    ctx.drawImage(farPlane ? S.flameFar : near ? S.flameNear : S.flame, -fw / 2, -fh, fw, fh);
    ctx.restore();
    ctx.globalAlpha = 1;
  }
  // Catmull-Rom on a closed loop
  at(s) {
    const P = this.path, n = P.length, i = Math.floor(s) % n, f = s - Math.floor(s);
    const g = k => P[(i + k + n) % n], cr = (a, b, c, d) => .5 * ((2 * b) + (-a + c) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (-a + 3 * b - 3 * c + d) * f * f * f);
    return [0, 1, 2].map(k => cr(g(-1)[k], g(0)[k], g(1)[k], g(2)[k]));
  }
  streak(t, dt) {
    const { ctx, W, H, S } = this, u = H / 720;
    const [x, y, z] = this.at(t * .16), p = this.proj(z), sx = x * W, sy = y * H;
    // a bright point of light that leaves gold sparks; size follows depth
    for (let k = 0; k < 3; k++) this.sparks.push({ x: sx + (Math.random() - .5) * 6 * u, y: sy + (Math.random() - .5) * 6 * u, vx: (Math.random() - .5) * 18 * u, vy: (Math.random() * 20 + 6) * u, life: 1, size: (6 + Math.random() * 8) * u * p });
    ctx.globalCompositeOperation = 'lighter';
    for (const s of this.sparks) {
      s.life -= dt * 1.1; s.x += s.vx * dt; s.y += s.vy * dt;
      if (s.life > 0) { ctx.globalAlpha = s.life * .9; const k = s.size * (.5 + s.life * .5); ctx.drawImage(S.spark, s.x - k / 2, s.y - k / 2, k, k); }
    }
    this.sparks = this.sparks.filter(s => s.life > 0).slice(-160);
    ctx.globalAlpha = 1;
    const core = 22 * u * p; ctx.drawImage(S.spark, sx - core / 2, sy - core / 2, core, core);
    const halo = 70 * u * p; ctx.globalAlpha = .45; ctx.drawImage(S.glow, sx - halo / 2, sy - halo / 2, halo, halo); ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
  letter(l, t, dt) {
    const { ctx, W, H, S } = this, u = H / 720;
    l.y += l.vy * dt; l.x += (l.vx + Math.sin(t * .8 + l.sway) * .012) * dt; l.z += l.vz * dt;
    l.spin += l.vs * dt * .5; l.flip += l.vf * dt; l.tilt += l.vt * dt;
    if (l.y > 1.15) Object.assign(l, this.newLetter());
    const p = this.proj(l.z), w = 74 * u * p, h = 51 * u * p;
    // turning over in 3D: around its long axis (width), and rocking on the other (height)
    const fx = Math.cos(l.flip), fy = .55 + .45 * Math.abs(Math.cos(l.tilt));
    ctx.save();
    ctx.globalAlpha = Math.min(1, (l.y + .12) * 5) * (p < .8 ? .7 : 1);
    ctx.translate(l.x * W, l.y * H); ctx.rotate(l.spin);
    ctx.scale(Math.max(.05, Math.abs(fx)), fy);
    ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 12 * u * p; ctx.shadowOffsetY = 6 * u * p;
    ctx.drawImage(fx < 0 ? S.back : S.front, -w / 2, -h / 2, w, h);
    ctx.restore();
  }
  draw(t, dt) {
    this.lastT = t;
    const { ctx } = this; if (!ctx || !this.W) return;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); ctx.clearRect(0, 0, this.W, this.H);
    // everything back to front by depth, so near things pass in front of far ones
    const items = [...this.candles.map(c => [this.depthOf(c, t), () => this.candle(c, t)]), ...this.letters.map(l => [l.z, () => this.letter(l, t, dt)]),
      [this.at(t * .16)[2], () => this.streak(t, dt)]];
    items.sort((a, b) => b[0] - a[0]).forEach(([, go]) => go());
  }
}

  /** Dresses a Play pill (app.js playPill) as the enchanted one; returns what stops its owl and its spell. */
  function decorate(b) {
    const k = ++seq;
    b.classList.add('hp-play');
    b.insertAdjacentHTML('afterbegin', `<i class="hp-wick" aria-hidden="true"><i class="hp-fl"></i></i>${own(SVG.wax, k)}`);
    b.insertAdjacentHTML('beforeend', `<i class="hp-wandfx" aria-hidden="true">${own(SVG.wand, k)}<i class="hp-tip"></i></i><i class="hp-beam" aria-hidden="true"></i><i class="hp-bloom" aria-hidden="true"></i>${own(SVG.owl, k)}<i class="hp-ltr" aria-hidden="true"></i>`);
    if (still()) return () => {};
    const owl = b.querySelector('.hp-owl'), ltr = b.querySelector('.hp-ltr');
    const wf = b.querySelector('.hp-wandfx'), tip = b.querySelector('.hp-tip'), beam = b.querySelector('.hp-beam'), bloom = b.querySelector('.hp-bloom');
    const timers = [];
    let dead = false;
    const alive = () => !dead && b.isConnected;
    const ease = t => 1 - Math.pow(1 - t, 3);
    const bez = (a, c, d, t) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * c + t * t * d;
    // the owl: swoops in from the top right, lets the letter go over the button's end, and flies off to the left
    const fly = () => {
      if (!alive()) return;
      const t0 = performance.now(), dur = 4200;
      let dropped = false;
      ltr.style.transition = 'opacity .4s'; ltr.style.opacity = 0;
      const step = now => {
        if (!alive()) return;
        const w = b.offsetWidth, h = b.offsetHeight, t = now - t0, q = Math.min(1, t / dur);
        const x = q < .5 ? bez(w + 220, w + 40, w * .82, q * 2) : bez(w * .82, w * .4, -260, (q - .5) * 2);
        const y = q < .5 ? bez(-170, -70, -h * .9, q * 2) : bez(-h * .9, -110, -200, (q - .5) * 2);
        const tilt = q < .5 ? -10 + q * 20 : 8 - (q - .5) * 30;
        owl.style.opacity = Math.min(1, q * 8, (1 - q) * 8);
        owl.style.transform = `translate(${x}px, ${y + Math.sin(t / 130) * 2}px) rotate(${tilt}deg)`;
        owl.classList.toggle('glide', q > .38 && q < .5);
        if (!dropped) {
          if (q < .5) { ltr.style.transition = 'none'; ltr.style.opacity = Math.min(1, q * 8); ltr.style.transform = `translate(${x}px, ${y + h * .62}px) rotate(${tilt * .5}deg)`; }
          else {
            dropped = true;   // let go: it drops onto the button's top right corner, turning as it falls, and stays there
            ltr.style.transition = 'transform .7s cubic-bezier(.3,.6,.4,1.25)';
            ltr.style.transform = `translate(${w - 6}px, ${-h * .08}px) rotate(14deg)`;
          }
        }
        if (q < 1) requestAnimationFrame(step); else owl.style.opacity = 0;
      };
      requestAnimationFrame(step);
    };
    // the spell: the wand rises beside the button, flicks, a bolt of light flies to it and lights it up
    let busy = false;
    const spark = (x, y, spread) => {
      const s = document.createElement('i'); s.className = 'hp-sp'; s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.setProperty('--dx', ((Math.random() - .5) * spread) + 'px'); s.style.setProperty('--dy', ((Math.random() - .5) * spread) + 'px');
      b.appendChild(s); setTimeout(() => s.remove(), 950);
    };
    const cast = () => {
      if (busy || !alive()) return; busy = true;
      const w = b.offsetWidth, h = b.offsetHeight, t0 = performance.now();
      const wx = wf.offsetLeft, wy = wf.offsetTop + 5;   // the wand's pivot (its handle), in the button's own coordinates
      const tipAt = deg => { const a = deg * Math.PI / 180, L = 78; return [wx + 78 - Math.cos(a) * L, wy - Math.sin(a) * L]; };
      const step = now => {
        if (!alive()) { busy = false; return; }
        const t = now - t0;
        let ang;
        if (t < 500) { ang = -38 + 8 * ease(t / 500); wf.style.opacity = Math.min(1, t / 300); }
        else if (t < 760) ang = -30 + 52 * ease((t - 500) / 260);
        else ang = 22 - Math.min(1, (t - 760) / 900) * 12;
        if (t > 2900) wf.style.opacity = Math.max(0, 1 - (t - 2900) / 500);
        wf.style.transform = `rotate(${ang}deg)`;
        tip.style.opacity = t > 420 && t < 1300 ? 1 : 0;
        if (t >= 760 && t < 1180) {
          const q = ease((t - 760) / 420), [sx, sy] = tipAt(22), ex = h * .9, ey = h / 2;
          const x = (1 - q) * (1 - q) * sx + 2 * (1 - q) * q * (w * .6) + q * q * ex, y = (1 - q) * (1 - q) * sy + 2 * (1 - q) * q * (-h * 1.2) + q * q * ey;
          beam.style.opacity = 1; beam.style.transform = `translate(${x}px, ${y}px)`;
          if (Math.random() < .8) spark(x, y, 18);
        } else beam.style.opacity = 0;
        if (t >= 1180 && t < 2900 && !b.classList.contains('lit')) { b.classList.add('lit'); for (let i = 0; i < 26; i++) spark(Math.random() * w, Math.random() * h, 70); }
        if (t >= 1180 && t < 2900) { const q = Math.min(1, (t - 1180) / 380); bloom.style.opacity = (1 - Math.max(0, (t - 1900) / 1000)) * .5; bloom.style.transform = `scale(${4 + 9 * ease(q)})`; }
        if (t >= 2900) { b.classList.remove('lit'); bloom.style.opacity = 0; }
        if (t < 3400) requestAnimationFrame(step); else { busy = false; wf.style.opacity = 0; }
      };
      requestAnimationFrame(step);
    };
    // every 11 seconds the owl, and half way between its visits the spell; the spell also when you reach the button
    timers.push(setTimeout(fly, 2600), setTimeout(cast, 8200));
    timers.push(setInterval(() => { if (!alive()) return stop(); if (!document.hidden) fly(); }, 11000));
    timers.push(setTimeout(() => timers.push(setInterval(() => { if (alive() && !document.hidden) cast(); }, 11000)), 8200));
    b.addEventListener('pointerenter', cast); b.addEventListener('focus', cast);
    const stop = () => { dead = true; timers.forEach(clearTimeout); timers.forEach(clearInterval); b.removeEventListener('pointerenter', cast); b.removeEventListener('focus', cast); };
    return stop;
  }

  window.LumioHP = {
    /** The layer over [host] (when given) and the dressed Play button [pill] (when given). */
    mount(host, pill) {
      const fx = host ? new EnchantedOverlay(host) : null, stop = pill ? decorate(pill) : null;
      return { destroy() { if (fx) fx.destroy(); if (stop) stop(); } };
    },
  };
})();
