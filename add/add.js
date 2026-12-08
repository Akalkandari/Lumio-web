// "Add with your phone" (docs/superpowers/specs/2026-12-09-series-row-and-tv-addon-handoff-design.md): the TV shows a
// QR to this page with its code (?c=…); paste an add-on's install link and Send, and the TV installs it. No sign-in:
// the code on the TV's screen is the key, for 10 minutes, once (supabase/addon_handoff.sql checks everything again).

/* add helpers: begin */
const DICT = {
  en: {
    title: 'Add an add-on to your TV', intro: "Paste the add-on's install link (it ends in manifest.json), then Send. Your TV adds it in a few seconds.",
    code: 'TV code', link: 'Install link', paste: 'Paste', send: 'Send to TV', sending: 'Sending…',
    sent: 'Sent. Your TV is adding it now.', again: 'Add another', bad_link: "That isn't an install link. Copy the link that ends in manifest.json from the add-on's page.",
    bad_code: "That code isn't waiting any more. On the TV, open Add with your phone again and scan the new code.",
    busy: 'Too many tries. Wait a few minutes and try again.', offline: "Couldn't reach Lumio. Check your connection and try again.",
    private: 'Install links can contain your debrid key: only send them to your own TV.', lang: 'ع',
  },
  ar: {
    title: 'أضف إضافة على تلفزيونك', intro: 'الصق رابط تثبيت الإضافة (ينتهي بـ manifest.json) واضغط إرسال. تلفزيونك يضيفها خلال ثواني.',
    code: 'كود التلفزيون', link: 'رابط التثبيت', paste: 'لصق', send: 'أرسل للتلفزيون', sending: 'جاري الإرسال…',
    sent: 'انرسل. تلفزيونك يضيفها الحين.', again: 'أضف وحدة ثانية', bad_link: 'هذا مو رابط تثبيت. انسخ الرابط اللي ينتهي بـ manifest.json من صفحة الإضافة.',
    bad_code: 'هالكود ما عاد شغّال. على التلفزيون افتح "أضفها من تلفونك" مرة ثانية وامسح الكود الجديد.',
    busy: 'محاولات واجد. انطر كم دقيقة وجرّب مرة ثانية.', offline: 'ما قدرنا نوصل لـ Lumio. تأكد من الإنترنت وجرّب مرة ثانية.',
    private: 'روابط التثبيت ممكن فيها مفتاح الـ debrid مالك: أرسلها لتلفزيونك بس.', lang: 'EN',
  },
};
const T = (lang, k) => (DICT[lang] || DICT.en)[k] || DICT.en[k] || k;
// what the server will accept: https:// (stremio:// becomes https://), ending in /manifest.json (a query after is kept)
function cleanLink(s) {
  const u = String(s || '').trim().replace(/^stremio:\/\//i, 'https://');
  return u.length <= 2000 && /^https:\/\/[^\s/?#]+\/[^\s]*manifest\.json(\?[^\s]*)?$/.test(u) ? u : '';
}
// the TV's code from the QR's ?c=…: upper-case, letters and digits only, at most 8
const codeFrom = (search) => (new URLSearchParams(search || '').get('c') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
/* add helpers: end */

const SB_URL = 'https://rdkkkoypfkwjzceswhrq.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJka2trb3lwZmt3anpjZXN3aHJxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI3ODc5NzEsImV4cCI6MjEwODM2Mzk3MX0.DUKI8PK7UjBqj7q9qmSqZd-3IXtLi5NMW7m0YkfJzC4';
const $ = (id) => document.getElementById(id);
let lang = (() => { try { return localStorage.getItem('lumio.drop.lang') || (/^ar/i.test(navigator.language) ? 'ar' : 'en'); } catch { return 'en'; } })();

function words() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = T(lang, el.dataset.t); });
  $('send').textContent = T(lang, $('send').disabled ? 'sending' : 'send');
}
function say(k, good) { const m = $('msg'); m.textContent = k ? T(lang, k) : ''; m.className = 'msg' + (good ? ' good' : ''); m.dataset.k = k || ''; }

async function send(ev) {
  ev.preventDefault();
  const code = $('code').value.toUpperCase().replace(/[^A-Z0-9]/g, ''), link = cleanLink($('link').value);
  if (!link) return say('bad_link');
  if (!/^[A-Z0-9]{8}$/.test(code)) return say('bad_code');
  $('send').disabled = true; words(); say('');
  try {
    const r = await fetch(`${SB_URL}/rest/v1/rpc/addon_handoff_send`, { method: 'POST',
      headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_code: code, p_url: link }) });
    if (!r.ok) return say(r.status === 429 || r.status === 400 ? 'busy' : 'offline');
    if (await r.json() === true) { $('form').hidden = true; $('done').hidden = false; return say('sent', true); }
    say('bad_code');
  } catch { say('offline'); } finally { $('send').disabled = false; words(); }
}

function start() {
  $('code').value = codeFrom(location.search);
  $('form').onsubmit = send;
  $('paste').onclick = async () => { try { $('link').value = (await navigator.clipboard.readText()).trim(); say(''); } catch { $('link').focus(); } };
  $('again').onclick = () => { $('link').value = ''; $('form').hidden = false; $('done').hidden = true; say(''); };
  $('lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('lumio.drop.lang', lang); } catch {} words(); if ($('msg').dataset.k) say($('msg').dataset.k, $('msg').classList.contains('good')); };
  words();
}
if (typeof document !== 'undefined') start();
