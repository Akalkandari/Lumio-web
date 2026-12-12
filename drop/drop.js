// Lumio drops: the ticket page (docs/superpowers/specs/2026-12-08-lumio-drops-checkout-design.md; look and copy:
// claude.ai/artifact/BDE6X1s9UaoNkaNpi5GHBU). Reads the drop from the database (drop_status), signs in with Apple or
// Google (an emailed 6-digit code once the email service is set up: EMAIL_CODES), holds a seat (drop_hold), sends the
// person to the bank through drop-pay, and when they come
// back shows the stub tearing off and the ticket turning into their receipt (my_receipts). English and Kuwaiti Arabic.
'use strict';

/* drop helpers: begin */
const DICT = {
  en: {
    lang_switch: 'ع', days: 'days', hours: 'hours', minutes: 'minutes',
    before_h: '{drop} opens in',
    before_sub: "2,000 seats · 15 KD for three months of Lumio Premium. When they're gone, wait for next month's drop.",
    ready_btn: 'Sign in now to be ready', ready_note: "Signed in, drop day is one tap: Pay.\nWe'll also remind you when it opens.",
    ready_done: "You're ready. We'll remind you when it opens.",
    open_h: '{drop} is open', open_sub: "2,000 seats. Three months of Lumio Premium. When they're gone, the next drop is next month.",
    seats_left: '{n} seats left', closes_in: 'Closes in {t}', signed_as: 'Signed in as {e}',
    take_seat: 'Take your seat · 15 KD', pay_seat: 'Pay 15 KD · take your seat', opening_bank: 'Opening Boubyan ePay…',
    paid_note: 'Paid through Boubyan ePay · KNET and cards', held: 'Seat {s} is held for you · {t}',
    sheet_h: 'Sign in to take your seat', sheet_h_ready: 'Sign in to be ready',
    sheet_p: 'Your seat goes on your Lumio account, so Premium turns on by itself on your phone and TV.',
    email_p: "We'll email you a code: no password.", apple: 'Continue with Apple', google: 'Continue with Google',
    use_email: 'Continue with email', open_chrome: 'Open in Chrome to use Google',
    open_browser: "Google sign-in doesn't open inside {app}. Tap ••• at the top and choose to open in your browser.",
    err_signin: "Sign-in didn't finish. Please try again.",
    soon_h: '{drop} opens soon', soon_sub: "The 2,000 seats go on sale shortly. Sign in now and we'll remind you the moment they do.",
    not_live: 'Payments open soon. Try again shortly.', reset_test: 'Reset test purchase',
    tbc_h: '{drop} is coming soon', tbc_sub: "The date is announced soon. Sign in now and we'll remind you the moment it opens.",
    soldout_tbc: 'All 2,000 seats are taken. {next} is coming soon: the date is announced soon.',
    email: 'Email', send_code: 'Email me a code', code_label: 'The 6-digit code sent to {e}', sign_in_pay: 'Sign in and pay 15 KD',
    sign_in: 'Sign in', other_email: 'Use another email', close: 'Close',
    soldout_h: '{drop} is sold out', soldout_sub: 'All 2,000 seats are taken. {next} opens in',
    soldout_when: '{date} · 15 KD for three months of Lumio Premium.', soldout_none: 'All 2,000 seats are taken. The next drop is announced soon.',
    stamp: 'SOLD OUT', remind: 'Remind me when {next} opens', remind_note: "We'll send a notice to your Lumio app and TV.",
    remind_done: "Done. We'll remind you when {next} opens.",
    renew_h: 'Keep seat {s}', renew_sub: 'Your three months end on {date}. Members renew before the public drop: no rush, no sell-out. Renewal closes in',
    renew_miss: 'Miss it and seat {s} goes back to the next drop.', renew_btn: 'Renew · 15 KD', renew_note: 'Same ticket, same tear, and a new receipt.',
    done_h: "You're in. Seat {s} is yours.", done_sub: 'Lumio Premium runs until {date}.',
    save: 'Save receipt', saved: 'Saved', watch: 'Start watching',
    stamp_in: 'WELCOME', share: 'Share', share_text: "I just got seat {s} in Lumio's drop.", copied: 'Link copied',
    live: 'LIVE', seats_word: 'seats left', taken: '{n} of {t} taken',
    confirming: 'Confirming your payment…', confirm_slow: "Your payment is being confirmed. If it doesn't show in a minute, check again.",
    check_again: 'Check again', failed: "The payment didn't go through. Your seat is still held for a few minutes: try again.",
    no_seat: 'Paid, but the last seat went first. We will refund you in full.',
    err_generic: 'Something went wrong. Please try again.', err_code: "That code didn't work. Check it, or send a new one.",
    busy: 'Lots of people right now. Try again in a moment.',
    premium_title: 'Premium\nmembership', second_line: 'عضوية لوميو المميزة', stub_premium: 'PREMIUM', stub_renewal: 'RENEWAL',
    opens_soon: 'Opens soon', no: 'No. {s}', seat_line: 'Seat {s} · 3 months', seat_more: 'Seat {s} · +3 months', renewal: 'Renewal',
    receipt: 'Receipt', r_number: 'Receipt number', r_date: 'Date', r_paid: 'Paid with', r_seat: 'Seat', r_ref: 'Bank reference',
    r_billed: 'Billed to', r_seller: 'Seller', r_item: 'Lumio Premium · 3 months', r_total: 'Total paid',
    r_kept: 'A copy is kept in your Lumio account', seat_of: '{s} of 2,000 · {drop}', drop_word: 'Drop',
  },
  ar: {
    lang_switch: 'EN', days: 'يوم', hours: 'ساعة', minutes: 'دقيقة',
    before_h: '{drop} يفتح بعد',
    before_sub: '2000 مقعد · 15 د.ك لثلاث شهور لوميو بريميوم. إذا خلصت، انطر دروب الشهر الياي.',
    ready_btn: 'سجّل دخولك الحين وخلك جاهز', ready_note: 'إذا سجّلت، يوم الدروب كله ضغطة وحدة: ادفع.\nوبنذكّرك أول ما يفتح.',
    ready_done: 'جاهز! بنذكّرك أول ما يفتح.',
    open_h: '{drop} مفتوح', open_sub: '2000 مقعد. ثلاث شهور لوميو بريميوم. إذا خلصت، انطر دروب الشهر الياي.',
    seats_left: 'باقي {n} مقعد', closes_in: 'يسكّر بعد {t}', signed_as: 'داخل بحساب {e}',
    take_seat: 'خذ مقعدك · 15 د.ك', pay_seat: 'ادفع 15 د.ك · خذ مقعدك', opening_bank: 'قاعدين نفتح بوبيان ePay…',
    paid_note: 'الدفع عن طريق بوبيان ePay · كي نت والبطاقات', held: 'مقعد {s} محجوز لك · {t}',
    sheet_h: 'سجّل دخولك وخذ مقعدك', sheet_h_ready: 'سجّل دخولك وخلك جاهز',
    sheet_p: 'المقعد ينحط على حسابك في لوميو، فالبريميوم يشتغل بروحه على تلفونك وتلفزيونك.',
    email_p: 'بندزّ لك كود على الإيميل، بدون باسوورد.', apple: 'كمّل مع Apple', google: 'كمّل مع Google',
    use_email: 'كمّل بالإيميل', open_chrome: 'افتح في Chrome عشان تستخدم Google',
    open_browser: 'تسجيل Google ما ينفتح داخل {app}. اضغط ••• فوق واختار تفتحه بالمتصفح.',
    err_signin: 'تسجيل الدخول ما كمل. جرّب مرة ثانية.',
    soon_h: '{drop} يفتح قريب', soon_sub: 'الـ2000 مقعد بتنزل للبيع قريب. سجّل دخولك الحين وبنذكّرك أول ما تنزل.',
    not_live: 'الدفع بيفتح قريب. جرّب بعد شوي.', reset_test: 'صفّر الشراء التجريبي',
    tbc_h: '{drop} جاي قريب', tbc_sub: 'الموعد بنعلنه قريب. سجّل دخولك الحين وبنذكّرك أول ما يفتح.',
    soldout_tbc: 'كل الـ2000 مقعد انحجزت. {next} جاي قريب، والموعد بنعلنه قريب.',
    email: 'الإيميل', send_code: 'دزّ لي الكود', code_label: 'الكود (6 أرقام) اللي وصلك على {e}', sign_in_pay: 'سجّل وادفع 15 د.ك',
    sign_in: 'سجّل دخول', other_email: 'استخدم إيميل ثاني', close: 'سكّر',
    soldout_h: '{drop} خلص', soldout_sub: 'كل الـ2000 مقعد انحجزت. {next} يفتح بعد',
    soldout_when: '{date} · 15 د.ك لثلاث شهور لوميو بريميوم.', soldout_none: 'كل الـ2000 مقعد انحجزت. الدروب الياي بنعلن عنه قريب.',
    stamp: 'خلصت', remind: 'ذكّرني لين يفتح {next}', remind_note: 'بنرسل لك تنبيه على تطبيق لوميو وتلفزيونك.',
    remind_done: 'تم. بنذكّرك أول ما يفتح {next}.',
    renew_h: 'خلّ مقعد {s} لك', renew_sub: 'شهورك الثلاث تخلص {date}. الأعضاء يجددون قبل الدروب: بدون زحمة وبدون ما يخلص. التجديد يسكّر بعد',
    renew_miss: 'إذا فاتك، مقعد {s} يرجع للدروب الياي.', renew_btn: 'جدّد · 15 د.ك', renew_note: 'نفس التذكرة ونفس القصّة، وإيصال يديد.',
    done_h: 'مبروك! مقعد {s} صار لك.', done_sub: 'لوميو بريميوم شغّال لين {date}.',
    save: 'احفظ الإيصال', saved: 'انحفظ', watch: 'يلا نتفرّج',
    confirming: 'قاعدين نأكد الدفع…', confirm_slow: 'الدفع قاعد يتأكد. إذا ما طلع خلال دقيقة، شيك مرة ثانية.',
    check_again: 'شيك مرة ثانية', failed: 'الدفع ما تم. مقعدك للحين محجوز كم دقيقة: جرّب مرة ثانية.',
    no_seat: 'انخصم المبلغ بس آخر مقعد راح قبل. بنرجّع لك المبلغ كامل.',
    err_generic: 'صار خطأ. جرّب مرة ثانية.', err_code: 'الكود ما زبط. تأكد منه أو اطلب كود يديد.',
    busy: 'في ناس وايد الحين. جرّب بعد شوي.',
    premium_title: 'عضوية\nبريميوم', second_line: 'Lumio Premium', stub_premium: 'بريميوم', stub_renewal: 'تجديد',
    opens_soon: 'يفتح قريب', no: 'رقم {s}', seat_line: 'مقعد {s} · 3 شهور', seat_more: 'مقعد {s} · 3 شهور زيادة', renewal: 'تجديد',
    stamp_in: 'حيّاك', share: 'شارك', share_text: 'حجزت مقعد {s} في دروب لوميو.', copied: 'انتسخ الرابط',
    live: 'مباشر', seats_word: 'مقعد باقي', taken: 'انحجز {n} من {t}',
    receipt: 'إيصال', r_number: 'رقم الإيصال', r_date: 'التاريخ', r_paid: 'طريقة الدفع', r_seat: 'المقعد', r_ref: 'مرجع البنك',
    r_billed: 'باسم', r_seller: 'البائع', r_item: 'لوميو بريميوم · 3 شهور', r_total: 'المجموع المدفوع',
    r_kept: 'نسخة محفوظة في حسابك في لوميو', seat_of: '{s} من 2,000 · {drop}', drop_word: 'الدروب',
  },
};
function T(lang, key, vars) {
  let s = (DICT[lang] && DICT[lang][key]) ?? DICT.en[key] ?? key;
  if (vars) for (const k of Object.keys(vars)) s = s.split('{' + k + '}').join(vars[k]);
  return s;
}
// which screen: a member sees their seat (or renewal in their last 7 days); everyone else the drop's state
function screenFor(status) {
  const m = status && status.me && status.me.member;
  if (m) return m.renew_open ? 'renew' : 'member';
  const st = status && status.drop && status.drop.state;
  return st === 'before' || st === 'open' || st === 'soon' ? st : 'soldout';
}
// the built-in browsers of social apps (Google won't sign in inside them): the app's name, or ''
function inAppBrowser(ua) {
  const s = String(ua || '');
  if (/Instagram/i.test(s)) return 'Instagram';
  if (/FBAN|FBAV|FB_IAB|FBIOS/.test(s)) return 'Facebook';
  if (/musical_ly|BytedanceWebview|TikTok/i.test(s)) return 'TikTok';
  if (/Snapchat/i.test(s)) return 'Snapchat';
  return '';
}
// the sign-in buttons in order: Apple, Google (inside a social app's browser: the way out to a real one), email codes
function signInChoices(providers, ua, emailOn) {
  const p = providers || [], out = [];
  if (p.includes('apple')) out.push('apple');
  if (p.includes('google')) out.push(!inAppBrowser(ua) ? 'google' : /Android/i.test(ua) ? 'open-chrome' : 'open-browser');
  if (emailOn) out.push('email');
  return out;
}
// does this drop have its date yet (a postponed drop waits for one: no countdown)
const hasDate = (d) => !!d && d.date_set !== false;
const chromeIntent = (url) => 'intent://' + String(url).replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;end';
function mask(email) {
  const e = String(email || ''), at = e.indexOf('@');
  return at > 0 ? e[0] + '•••' + e.slice(at) : e;
}
function countdown(ms) {
  const m = Math.max(0, Math.floor(ms / 6e4));
  return { d: Math.floor(m / 1440), h: Math.floor((m % 1440) / 60), m: m % 60 };
}
const kd = (fils, lang) => (fils / 1000).toFixed(3) + (lang === 'ar' ? ' د.ك' : ' KD');
const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
function kuwaitParts(iso) {
  const p = {};
  for (const x of new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kuwait', year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(iso))) p[x.type] = x.value;
  return { y: +p.year, mo: +p.month, d: +p.day, h: +p.hour, mi: p.minute };
}
// "7 Dec 2026, 19:24" / "7 ديسمبر 2026، 7:24 م" (Kuwait time); dateOnly drops the time
function kwDate(iso, lang, dateOnly) {
  const p = kuwaitParts(iso);
  if (lang === 'ar') {
    const day = `${p.d} ${AR_MONTHS[p.mo - 1]} ${p.y}`;
    return dateOnly ? day : `${day}، ${(p.h % 12) || 12}:${p.mi} ${p.h < 12 ? 'ص' : 'م'}`;
  }
  const day = `${p.d} ${EN_MONTHS[p.mo - 1]} ${p.y}`;
  return dateOnly ? day : `${day}, ${String(p.h).padStart(2, '0')}:${p.mi}`;
}
const dropName = (name, lang) => lang === 'ar' ? String(name || '').replace(/^Drop\b\s*/i, 'الدروب ') : String(name || '');
const seat4 = (n) => String(n ?? '').padStart(4, '0');
// the ticket back's lines, in the order the design shows them
function receiptLines(r, lang) {
  const f = r.fields || {};
  return [
    { label: T(lang, 'r_number'), value: r.number },
    { label: T(lang, 'r_date'), value: kwDate(r.issued_at, lang) },
    { label: T(lang, 'r_paid'), value: lang === 'ar' ? String(f.method || '').replace('KNET', 'كي نت') : f.method },
    { label: T(lang, 'r_seat'), value: T(lang, 'seat_of', { s: seat4(f.seat_no), drop: dropName(f.drop_name, lang) }) },
    { label: T(lang, 'r_ref'), value: f.bank_reference },
    { label: T(lang, 'r_billed'), value: mask(f.email) },
    { label: T(lang, 'r_seller'), value: [f.seller_name, f.seller_licence].filter(Boolean).join(' · ') || '—' },
  ];
}
/* drop helpers: end */

const SB_URL = 'https://rdkkkoypfkwjzceswhrq.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJka2trb3lwZmt3anpjZXN3aHJxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI3ODc5NzEsImV4cCI6MjEwODM2Mzk3MX0.DUKI8PK7UjBqj7q9qmSqZd-3IXtLi5NMW7m0YkfJzC4';   // the public anon key (same as web/app.js)
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const setHTML = (el, html) => { if (el._h !== html) { el.innerHTML = html; el._h = html; return true; } return false; };
const S = { lang: 'en', status: null, receipts: [], phase: 'idle', receipt: null, err: '', note: '', sheet: null, email: '', after: null, saved: false,
  providers: [] };
// emailed sign-in codes need Lumio's own email service (Supabase custom SMTP); off until it's set up
const EMAIL_CODES = false;

// ---- session (shared with the Lumio website: same storage key and shape as web/app.js)
let SESSION = null;
try { SESSION = JSON.parse(localStorage.getItem('lumio.session') || 'null'); } catch { SESSION = null; }
function saveSession(j) {
  SESSION = { access: j.access_token, refresh: j.refresh_token, expires: Date.now() + (j.expires_in || 3600) * 1000,
    uid: j.user && j.user.id, email: j.user && j.user.email };
  try { localStorage.setItem('lumio.session', JSON.stringify(SESSION)); } catch { /* private mode: this page only */ }
}
async function auth(path, body) {
  const r = await fetch(`${SB_URL}/auth/v1/${path}`, { method: 'POST', headers: { apikey: SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.msg || j.error_description || j.message || 'HTTP ' + r.status), { status: r.status });
  return j;
}
async function token() {
  if (!SESSION) return null;
  if (Date.now() > SESSION.expires - 60000) {
    try { saveSession(await auth('token?grant_type=refresh_token', { refresh_token: SESSION.refresh })); }
    catch { SESSION = null; try { localStorage.removeItem('lumio.session'); } catch {} return null; }
  }
  return SESSION.access;
}
async function rpc(name, body) {
  const t = await token();
  const r = await fetch(`${SB_URL}/rest/v1/rpc/${name}`, { method: 'POST',
    headers: { apikey: SB_KEY, Authorization: 'Bearer ' + (t || SB_KEY), 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });
  if (!r.ok) throw Object.assign(new Error('HTTP ' + r.status), { status: r.status });
  return r.status === 204 ? null : r.json();
}
async function fn(path, body) {
  const t = await token();
  const r = await fetch(`${SB_URL}/functions/v1/drop-pay/${path}`, { method: 'POST',
    headers: Object.assign({ 'Content-Type': 'application/json' }, t ? { Authorization: 'Bearer ' + t } : {}), body: JSON.stringify(body || {}) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || 'HTTP ' + r.status), { status: r.status });
  return j;
}

// ---- Apple / Google sign-in (the same accounts as the website and apps): PKCE, as in web/app.js
const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
function pkceVerifier() { const a = new Uint8Array(48); crypto.getRandomValues(a); return b64url(a.buffer); }
async function pkceChallenge(v) { return b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))); }
async function loadProviders() {
  try {
    const r = await fetch(`${SB_URL}/auth/v1/settings`, { headers: { apikey: SB_KEY }, cache: 'no-store' });
    const x = (r.ok && (await r.json()).external) || {};
    S.providers = ['apple', 'google'].filter((p) => x[p] === true);
  } catch { S.providers = []; }
}
async function providerSignIn(provider) {
  const v = pkceVerifier();
  try { sessionStorage.setItem('lumio.drop.oauth', JSON.stringify({ v, after: S.after })); } catch { /* the return will say it didn't finish */ }
  const back = location.origin + location.pathname;
  location.href = `${SB_URL}/auth/v1/authorize?provider=${provider}&redirect_to=${encodeURIComponent(back)}&code_challenge=${await pkceChallenge(v)}&code_challenge_method=s256`;
}
// back from Apple / Google with ?code=… (or ?error=…): the session, and what they were doing (pay, renew, remind)
async function providerReturn(q) {
  const code = q.get('code'), error = q.get('error_description') || q.get('error');
  if (!code && !error) return null;
  let st = null;
  try { st = JSON.parse(sessionStorage.getItem('lumio.drop.oauth') || 'null'); sessionStorage.removeItem('lumio.drop.oauth'); } catch { st = null; }
  if (!code || !st || !st.v) { S.err = T(S.lang, 'err_signin'); return null; }
  try { saveSession(await auth('token?grant_type=pkce', { auth_code: code, code_verifier: st.v })); return st.after || 'signed-in'; }
  catch { S.err = T(S.lang, 'err_signin'); return null; }
}
const SIGN_IN_ICONS = {
  apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.37 12.47c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.31-3.5zM14.2 6.03c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.64-1.05 1.67-.92 2.66.97.08 1.96-.49 2.56-1.21z"/></svg>',
  google: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.09 3.57-5.16 3.57-8.81z"/><path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.9l-3.87-3.01c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.95H1.27v3.11A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.6h-4a12 12 0 0 0 0 10.8l4-3.11z"/><path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.43-3.43A11.97 11.97 0 0 0 12 0 12 12 0 0 0 1.27 6.6l4 3.11C6.22 6.88 8.87 4.77 12 4.77z"/></svg>',
};

// ---- drawing
const QR = '<svg class="qr" aria-hidden="true" viewBox="0 0 7 7" shape-rendering="crispEdges"><rect width="7" height="7" fill="#efe4cf"/><path fill="#1b1511" fill-rule="evenodd" d="M0 0h3v3H0zM4 0h3v3H4zM0 4h3v3H0zM1 1h1v1H1zM5 1h1v1H5zM1 5h1v1H1zM4 4h1v1H4zM6 4h1v1H6zM5 5h1v1H5zM4 6h1v1H4zM6 6h1v1H6z"/></svg>';
function front({ tag, seatText, stub, stubSmall }) {
  const L = S.lang;
  return `<div class="paper">
    <div class="p-top"><span class="m"><img src="mark.png" alt=""><span class="word" dir="ltr">LUMIO</span></span><span class="tag">${esc(tag)}</span></div>
    <div class="p-mid"><div><div class="title">${esc(T(L, 'premium_title')).replace('\n', '<br>')}</div><div class="sub2" dir="${L === 'ar' ? 'ltr' : 'rtl'}">${esc(T(L, 'second_line'))}</div></div>${QR}</div>
    <div class="p-bot"><span>${seatText}</span><span class="price">${esc(L === 'ar' ? '15 د.ك' : '15 KD')}</span></div>
  </div>
  <div class="stub"><div class="v"><b>${esc(stub)}</b><small>${esc(stubSmall)}</small></div></div>`;
}
function back(r) {
  const L = S.lang, f = r.fields || {}, lines = receiptLines(r, L);
  const period = `${kwDate(f.period_from, L, true)} – ${kwDate(f.period_to, L, true)}`;
  return `<div class="rcpt">
    <div class="p-top" style="display:flex;justify-content:space-between;align-items:center"><span class="m" style="display:flex;gap:6px;align-items:center"><img src="mark.png" alt="" style="width:28px;height:28px;border-radius:7px"><span class="word" dir="ltr" style="font-size:11px;letter-spacing:.16em">LUMIO</span></span><span class="tag" style="font-size:11px">${esc(T(L, 'receipt'))}</span></div>
    <div><div style="font-size:10px;color:var(--muted)">${esc(lines[0].label)}</div><div class="num" dir="ltr">${esc(lines[0].value)}</div></div>
    <dl>${lines.slice(1).map((l, i) => `<div class="${i >= 4 ? 'wide' : ''}"><dt>${esc(l.label)}</dt><dd${i === 4 ? ' dir="ltr"' : ''}>${esc(l.value)}</dd></div>`).join('')}</dl>
    <div style="border-top:1px dashed #b9a98f;padding-top:8px;display:flex;justify-content:space-between;font-size:12px"><span>${esc(T(L, 'r_item'))}<br><span style="color:var(--muted)">${esc(period)}</span></span><b style="color:var(--price);white-space:nowrap">${esc(kd(f.amount_fils || 15000, L))}</b></div>
    <div class="tot"><span>${esc(T(L, 'r_total'))}</span><b>${esc(kd(f.amount_fils || 15000, L))}</b></div>
    ${r.refunded_at ? '' : `<div style="font-size:9px;color:var(--muted);text-align:center;margin-top:auto">${esc(T(L, 'r_kept'))}</div>`}
  </div><div class="zig"></div>
  <div class="welcome" aria-hidden="true">${esc(T(L, 'stamp_in'))}</div>
  ${S.cheer ? `<div class="sparks" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i style="--a:${i * 30}deg"></i>`).join('')}</div>` : ''}`;
}
function boxes(ms) {
  const c = countdown(ms), L = S.lang;
  return `<div class="boxes"><div><b>${String(c.d).padStart(2, '0')}</b><small>${esc(T(L, 'days'))}</small></div><div><b>${String(c.h).padStart(2, '0')}</b><small>${esc(T(L, 'hours'))}</small></div><div><b>${String(c.m).padStart(2, '0')}</b><small>${esc(T(L, 'minutes'))}</small></div></div>`;
}
function closesText(ms) {
  const c = countdown(ms);
  return S.lang === 'ar' ? `${c.d} يوم و${c.h} ساعة` : `${c.d}d ${c.h}h ${String(c.m).padStart(2, '0')}m`;
}
const holdLeft = (until) => { const s = Math.max(0, Math.floor((Date.parse(until) - Date.now()) / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

function render() {
  const L = S.lang, st = S.status || {}, d = st.drop || {}, me = st.me || null, now = Date.now();
  document.documentElement.lang = L; document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
  $('lang').textContent = T(L, 'lang_switch');
  $('lang').setAttribute('aria-label', L === 'ar' ? 'English' : 'العربية');
  const done = S.receipt && ['front', 'tearing', 'receipt', 'shown'].includes(S.phase);
  let screen = done ? 'done' : screenFor(st);
  if (screen === 'member' && S.receipts[0]) { S.receipt = S.receipts[0]; if (S.phase === 'idle') S.phase = 'shown'; screen = 'done'; }
  S.ticks = ['before', 'open', 'soldout', 'renew'].includes(screen) && S.phase === 'idle';
  const stage = $('stage');
  stage.className = 'stage' + (screen === 'soldout' ? ' soldout' : '') + (S.phase === 'tearing' ? ' tearing' : '') +
    (S.phase === 'receipt' || S.phase === 'shown' ? ' receipt' : '') + (screen === 'open' ? ' open' : '') + (S.cheer && screen === 'done' ? ' cheer' : '');
  const drop = dropName(d.name, L), next = st.next ? dropName(st.next.name, L) : '';
  let top = '', bottom = '', ft;
  const msg = (S.err ? `<p class="err" role="alert">${esc(S.err)}</p>` : '') + (S.note ? `<p class="note">${esc(S.note)}</p>` : '');
  if (screen === 'before') {
    top = hasDate(d) ? `<h1>${esc(T(L, 'before_h', { drop }))}</h1>${boxes(Date.parse(d.opens_at) - now)}<p>${esc(T(L, 'before_sub'))}</p>`
      : `<h1>${esc(T(L, 'tbc_h', { drop }))}</h1><p>${esc(T(L, 'tbc_sub'))}</p>`;
    ft = { tag: drop, seatText: esc(T(L, 'seat_line', { s: '····' })), stub: T(L, 'stub_premium'), stubSmall: T(L, 'opens_soon') };
    bottom = me && me.remind ? `<p class="note">${esc(T(L, 'ready_done'))}</p>`
      : `<button class="btn" id="go">${esc(T(L, 'ready_btn'))}</button><p class="note" style="white-space:pre-line">${esc(T(L, 'ready_note'))}</p>`;
  } else if (screen === 'soon') {
    top = `<h1>${esc(T(L, 'soon_h', { drop }))}</h1><p>${esc(T(L, 'soon_sub'))}</p>`;
    ft = { tag: drop, seatText: esc(T(L, 'seat_line', { s: '····' })), stub: T(L, 'stub_premium'), stubSmall: T(L, 'opens_soon') };
    bottom = me && me.remind ? `<p class="note">${esc(T(L, 'ready_done'))}</p>`
      : `<button class="btn" id="go">${esc(T(L, 'ready_btn'))}</button><p class="note" style="white-space:pre-line">${esc(T(L, 'ready_note'))}</p>`;
  } else if (screen === 'open') {
    const held = me && me.held;
    const pct = d.seats ? Math.round(100 * (d.seats - d.left) / d.seats) : 0;
    const left = Number(d.left) || 0, fmt = (n) => Number(n).toLocaleString('en');
    const ticked = S.lastLeft != null && S.lastLeft !== left; S.lastLeft = left;
    // quiet title and clock; the seats left are what you look at (they tick down as people pay)
    top = `<h1 class="quiet">${esc(T(L, 'open_h', { drop }))}</h1>
      <p class="quiet">${esc(T(L, 'closes_in', { t: closesText(Date.parse(d.closes_at) - now) }))}</p>
      <div class="live" role="status" aria-label="${esc(T(L, 'seats_left', { n: fmt(left) }))}">
        <div class="live-tag" aria-hidden="true"><i></i>${esc(T(L, 'live'))}</div>
        <div class="live-n" aria-hidden="true"><b class="${ticked ? 'tick' : ''}">${fmt(left)}</b><span>${esc(T(L, 'seats_word'))}</span></div>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <div class="live-sub" aria-hidden="true">${esc(T(L, 'taken', { n: fmt((d.seats || 0) - left), t: fmt(d.seats || 0) }))}</div>
      </div>
      ${SESSION ? `<div class="chip">${esc(T(L, 'signed_as', { e: '§' })).replace('§', `<b dir="ltr">${esc(mask(SESSION.email))}</b>`)}</div>` : ''}`;
    ft = { tag: drop, seatText: esc(T(L, 'seat_line', { s: '§' })).replace('§', `<b>${held ? seat4(held.seat_no) : '····'}</b>`), stub: T(L, 'stub_premium'), stubSmall: held ? T(L, 'no', { s: seat4(held.seat_no) }) : '' };
    const label = S.phase === 'paying' ? T(L, 'opening_bank') : SESSION ? T(L, 'pay_seat') : T(L, 'take_seat');
    bottom = `<button class="btn" id="go"${S.phase === 'paying' ? ' disabled' : ''}>${esc(label)}</button>
      ${held ? '<p class="hold" id="hold"></p>' : ''}
      <p class="note">${esc(T(L, 'paid_note'))}</p>`;
  } else if (screen === 'soldout') {
    const n = st.next;
    top = `<h1>${esc(T(L, 'soldout_h', { drop: drop || T(L, 'drop_word') }))}</h1>` + (n && !hasDate(n)
      ? `<p>${esc(T(L, 'soldout_tbc', { next }))}</p>`
      : n ? `<p>${esc(T(L, 'soldout_sub', { next }))}</p>${boxes(Date.parse(n.opens_at) - now)}<p>${esc(T(L, 'soldout_when', { date: kwDate(n.opens_at, L) }))}</p>`
      : `<p>${esc(T(L, 'soldout_none'))}</p>`);
    ft = { tag: drop, seatText: esc(T(L, 'seat_line', { s: '····' })), stub: T(L, 'stub_premium'), stubSmall: drop };
    bottom = !n ? '' : me && me.remind ? `<p class="note">${esc(T(L, 'remind_done', { next }))}</p>`
      : `<button class="btn" id="go">${esc(T(L, 'remind', { next }))}</button><p class="note">${esc(T(L, 'remind_note'))}</p>`;
  } else if (screen === 'renew') {
    const m = me.member, s = seat4(m.seat_no);
    top = `<h1>${esc(T(L, 'renew_h', { s }))}</h1><p>${esc(T(L, 'renew_sub', { date: kwDate(m.ends_at, L, true) }))}</p>${boxes(Date.parse(m.ends_at) - now)}<p>${esc(T(L, 'renew_miss', { s }))}</p>`;
    ft = { tag: T(L, 'renewal'), seatText: esc(T(L, 'seat_more', { s: '§' })).replace('§', `<b>${s}</b>`), stub: T(L, 'stub_renewal'), stubSmall: T(L, 'no', { s }) };
    bottom = `<button class="btn" id="go"${S.phase === 'paying' ? ' disabled' : ''}>${esc(S.phase === 'paying' ? T(L, 'opening_bank') : T(L, 'renew_btn'))}</button><p class="note">${esc(T(L, 'renew_note'))}<br>${esc(T(L, 'paid_note'))}</p>`;
  } else { // done: the receipt (just paid, or a member coming back)
    const r = S.receipt, f = (r && r.fields) || {}, m = me && me.member;
    const s = seat4(f.seat_no || (m && m.seat_no));
    top = f.state === 'paid_no_seat' ? `<h1>${esc(T(L, 'no_seat'))}</h1>`
      : `<h1>${esc(T(L, 'done_h', { s: '§' })).replace('§', `<b class="seatn" data-n="${s}">${s}</b>`)}</h1><p>${esc(T(L, 'done_sub', { date: kwDate((m && m.ends_at) || f.period_to, L, true) }))}</p>`;
    ft = { tag: dropName(f.drop_name, L), seatText: esc(T(L, 'seat_line', { s: '§' })).replace('§', `<b>${s}</b>`), stub: T(L, f.kind === 'renewal' ? 'stub_renewal' : 'stub_premium'), stubSmall: T(L, 'no', { s }) };
    bottom = `<div class="btns"><button class="btn ghost" id="share">${esc(T(L, 'share'))}</button><button class="btn ghost" id="save">${esc(S.saved ? T(L, 'saved') : T(L, 'save'))}</button></div><a class="btn" href="../" style="margin-top:10px">${esc(T(L, 'watch'))}</a>` +
      (me && me.tester ? `<button class="link" id="reset">${esc(T(L, 'reset_test'))}</button>` : '');
  }
  if (S.phase === 'confirming') { top = `<h1>${esc(T(L, 'confirming'))}</h1>`; bottom = ''; }
  if (S.phase === 'slow') { top = `<h1>${esc(T(L, 'confirming'))}</h1><p>${esc(T(L, 'confirm_slow'))}</p>`; bottom = `<button class="btn" id="recheck">${esc(T(L, 'check_again'))}</button>`; }
  if (!S.status) { top = ''; bottom = ''; }
  setHTML($('top'), top);
  const fresh = setHTML($('bottom'), bottom + msg);
  setHTML($('front'), front(ft) + (screen === 'soldout' ? `<div class="stamp">${esc(T(L, 'stamp'))}</div>` : ''));
  setHTML($('back'), S.receipt ? back(S.receipt) : '');
  const held = screen === 'open' && me && me.held;
  if (held && $('hold')) $('hold').textContent = T(L, 'held', { s: seat4(held.seat_no), t: holdLeft(held.held_until) });
  if (fresh) wire(screen);
  if (S.cheer && screen === 'done' && !S.counted) { S.counted = true; countSeat(); }
}

// just paid: the stamp lands on the receipt, then the seat number counts up to theirs
const STILL = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
function countSeat() {
  const el = document.querySelector('.seatn'); if (!el) return;
  const to = Number(el.dataset.n) || 0, pad = el.dataset.n.length;
  if (STILL || !to) return;
  el.textContent = '0'.repeat(pad);
  const t0 = performance.now() + 1500, ms = 900;
  const step = (t) => {
    const k = Math.min(1, Math.max(0, (t - t0) / ms)), e = 1 - Math.pow(1 - k, 3);
    el.textContent = String(Math.round(to * e)).padStart(pad, '0');
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
async function shareSeat() {
  const L = S.lang, el = document.querySelector('.seatn'), text = T(L, 'share_text', { s: el ? el.dataset.n : '' });
  const url = location.origin + location.pathname;
  if (navigator.share) { try { await navigator.share({ title: 'Lumio', text, url }); } catch { /* closed */ } return; }
  try { await navigator.clipboard.writeText(`${text} ${url}`); S.note = T(L, 'copied'); render(); } catch { /* no clipboard */ }
}

function wire(screen) {
  const go = $('go');
  if (go) go.onclick = () => {
    S.err = '';
    if (screen === 'open') return SESSION ? pay('drop') : openSheet('pay');
    if (screen === 'renew') return SESSION ? pay('renewal') : openSheet('renew');
    if (screen === 'before' || screen === 'soon' || screen === 'soldout') return SESSION ? remind() : openSheet('remind');
  };
  if ($('save')) $('save').onclick = saveReceipt;
  if ($('share')) $('share').onclick = shareSeat;
  if ($('recheck')) $('recheck').onclick = () => confirmOrder(S.order);
  if ($('reset')) $('reset').onclick = resetTest;
}

// ---- sign-in sheet: Apple / Google (and, once the email service is set up, an emailed 6-digit code)
function openSheet(after) {
  S.after = after;
  S.sheet = signInChoices(S.providers, navigator.userAgent, EMAIL_CODES).length ? 'choose' : 'email';
  drawSheet(); $('sheet').hidden = false;
  setTimeout(() => { const f = $('sheetForm').querySelector('button, input'); if (f) f.focus(); }, 50);
}
function closeSheet() { S.sheet = null; $('sheet').hidden = true; }
function drawSheet(err) {
  const L = S.lang, form = $('sheetForm');
  const head = `<div class="grab"></div><h2>${esc(T(L, S.after === 'remind' ? 'sheet_h_ready' : 'sheet_h'))}</h2><p>${esc(T(L, 'sheet_p'))}${S.sheet === 'choose' ? '' : ' ' + esc(T(L, 'email_p'))}</p>`;
  const e = err ? `<p class="err" role="alert">${esc(err)}</p>` : '';
  if (S.sheet === 'choose') {
    const app = inAppBrowser(navigator.userAgent);
    form.innerHTML = head + signInChoices(S.providers, navigator.userAgent, EMAIL_CODES).map((c) =>
      c === 'apple' || c === 'google' ? `<button class="btn sso ${c}" type="button" data-m="${c}">${SIGN_IN_ICONS[c]}<span>${esc(T(L, c))}</span></button>`
      : c === 'open-chrome' ? `<a class="btn sso google" href="${esc(chromeIntent(location.href))}">${SIGN_IN_ICONS.google}<span>${esc(T(L, 'open_chrome'))}</span></a>`
      : c === 'open-browser' ? `<p class="note">${esc(T(L, 'open_browser', { app }))}</p>`
      : `<button class="link" type="button" data-m="email">${esc(T(L, 'use_email'))}</button>`).join('') +
      `${e}<button class="link" type="button" id="sx">${esc(T(L, 'close'))}</button>`;
    form.querySelectorAll('[data-m]').forEach((b) => b.onclick = () => {
      if (b.dataset.m === 'email') { S.sheet = 'email'; drawSheet(); setTimeout(() => $('em') && $('em').focus(), 50); return; }
      b.disabled = true; providerSignIn(b.dataset.m);
    });
    $('sx').onclick = closeSheet;
    form.onsubmit = (ev) => ev.preventDefault();
    return;
  }
  const back = signInChoices(S.providers, navigator.userAgent, EMAIL_CODES).length > 1;
  form.innerHTML = S.sheet === 'email'
    ? `${head}<label for="em">${esc(T(L, 'email'))}</label><input id="em" type="email" dir="ltr" autocomplete="email" required placeholder="you@example.com" value="${esc(S.email)}">${e}<button class="btn" type="submit">${esc(T(L, 'send_code'))}</button><button class="link" type="button" id="sx">${esc(T(L, 'close'))}</button>`
    : `${head}<label for="cd">${esc(T(L, 'code_label', { e: S.email }))}</label><input id="cd" class="code" dir="ltr" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••">${e}<button class="btn" type="submit">${esc(T(L, S.after === 'pay' ? 'sign_in_pay' : 'sign_in'))}</button><button class="link" type="button" id="sx">${esc(T(L, 'other_email'))}</button>`;
  $('sx').onclick = () => {
    if (S.sheet === 'code') { S.sheet = 'email'; drawSheet(); } else if (back) { S.sheet = 'choose'; drawSheet(); } else closeSheet();
  };
  form.onsubmit = async (ev) => {
    ev.preventDefault();
    const btn = form.querySelector('[type=submit]'); btn.disabled = true;
    try {
      if (S.sheet === 'email') {
        S.email = $('em').value.trim();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(S.email)) throw new Error(T(L, 'err_generic'));
        await auth('otp', { email: S.email, create_user: true });
        S.sheet = 'code'; drawSheet(); setTimeout(() => $('cd') && $('cd').focus(), 50);
      } else {
        const code = $('cd').value.replace(/\D/g, '');
        try { saveSession(await auth('verify', { type: 'email', email: S.email, token: code })); }
        catch { throw new Error(T(L, 'err_code')); }
        closeSheet();
        await refresh();
        resume(S.after);
      }
    } catch (e) { btn.disabled = false; drawSheet(e.status === 429 ? T(L, 'busy') : e.message || T(L, 'err_generic')); }
  };
}
// after signing in: carry on with what they tapped
function resume(after) {
  if (after === 'pay') pay('drop'); else if (after === 'renew') pay('renewal'); else if (after === 'remind') remind();
}

// ---- actions
async function pay(kind) {
  S.phase = 'paying'; S.err = ''; render();
  try {
    if (kind === 'drop') {
      const h = await rpc('drop_hold');
      if (h && h.error) {
        S.phase = 'idle'; await refresh();
        if (h.error === 'busy') S.err = T(S.lang, 'busy');
        else if (h.error !== 'member') S.err = '';
        return render();
      }
    }
    const { url } = await fn('start', { kind });
    location.href = url;
  } catch (e) {
    S.phase = 'idle'; S.err = e.status === 429 ? T(S.lang, 'busy') : e.message === 'not_live' ? T(S.lang, 'not_live') : T(S.lang, 'err_generic');
    await refresh();
  }
}
// testers only: undo the test purchase (server checks), so the test drop can be bought again
async function resetTest() {
  try { await rpc('drop_test_reset'); } catch { S.err = T(S.lang, 'err_generic'); }
  S.receipt = null; S.receipts = []; S.phase = 'idle'; S.saved = false;
  await refresh();
}
async function remind() {
  try { await rpc('drop_remind'); } catch { S.err = T(S.lang, 'err_generic'); }
  await refresh();
}
async function refresh() {
  try { S.status = await rpc('drop_status'); } catch { /* keep the last answer */ }
  if (SESSION) { try { S.receipts = await rpc('my_receipts') || []; } catch { S.receipts = []; } }
  render();
}
// back from the bank: wait for the receipt (the payment server confirms with the bank first), then tear
async function confirmOrder(order) {
  S.order = order; S.phase = 'confirming'; render();
  const until = Date.now() + 30000;
  while (Date.now() < until) {
    try {
      await fn('check', { order }).catch(() => {});           // ask the server to check with the bank again
      const list = await rpc('my_receipts') || [];
      const r = list.find((x) => x.order_id === order);
      if (r) {
        S.receipts = list; S.receipt = r; S.phase = 'front';
        await refresh();                                       // the ticket, whole, for a moment
        await new Promise((ok) => setTimeout(ok, 700));
        S.phase = 'tearing'; render();
        await new Promise((ok) => setTimeout(ok, 1000));
        S.cheer = true; S.phase = 'receipt'; render();
        return;
      }
    } catch { /* try again */ }
    await new Promise((ok) => setTimeout(ok, 2000));
  }
  S.phase = 'slow'; render();
}

// ---- save the receipt as a picture
async function saveReceipt() {
  const r = S.receipt; if (!r) return;
  const L = S.lang, rtl = L === 'ar', f = r.fields || {}, W = 600, H = 900, c = document.createElement('canvas');
  c.width = W; c.height = H; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#efe4cf'; g.beginPath(); g.roundRect(40, 40, W - 80, H - 80, 20); g.fill();
  g.direction = rtl ? 'rtl' : 'ltr'; g.textAlign = rtl ? 'right' : 'left';
  const x = rtl ? W - 80 : 80, font = (w, s) => `${w} ${s}px ${rtl ? 'Tajawal, ' : ''}system-ui, sans-serif`;
  const logo = await new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = 'mark.png'; });
  if (logo) g.drawImage(logo, rtl ? W - 136 : 80, 80, 56, 56);
  g.fillStyle = '#b0141f'; g.font = font(700, 22); g.fillText(T(L, 'receipt'), rtl ? 80 + 120 : W - 200, 118);
  let y = 200;
  for (const [i, l] of receiptLines(r, L).entries()) {
    g.fillStyle = '#6b5d4f'; g.font = font(500, 18); g.fillText(l.label, x, y);
    g.fillStyle = '#1b1511'; g.font = font(800, i === 0 ? 30 : 22); g.fillText(String(l.value ?? ''), x, y + 30);
    y += 74;
  }
  g.fillStyle = '#1b1511'; g.fillRect(80, y, W - 160, 3);
  g.font = font(800, 24); g.fillText(T(L, 'r_total'), x, y + 46);
  g.fillStyle = '#c8152a'; g.font = font(800, 32); g.textAlign = rtl ? 'left' : 'right'; g.fillText(kd(f.amount_fils || 15000, L), rtl ? 80 : W - 80, y + 48);
  g.save(); g.translate(W / 2 + (rtl ? -110 : 110), 420); g.rotate((rtl ? 12 : -12) * Math.PI / 180);
  g.globalAlpha = .8; g.strokeStyle = g.fillStyle = '#a8761c'; g.lineWidth = 5; g.textAlign = 'center'; g.font = font(800, rtl ? 46 : 36);
  g.strokeRect(-130, -42, 260, 84); g.lineWidth = 2; g.strokeRect(-138, -50, 276, 100); g.fillText(T(L, 'stamp_in'), 0, rtl ? 16 : 13); g.restore();
  const blob = await new Promise((ok) => c.toBlob(ok, 'image/png'));
  const file = new File([blob], `${r.number}.png`, { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: r.number }); } catch { return; } }
  else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
  S.saved = true; render();
}

// ---- start
async function start() {
  try { S.lang = localStorage.getItem('lumio.drop.lang') || ''; } catch { S.lang = ''; }
  if (S.lang !== 'ar' && S.lang !== 'en') S.lang = /^ar\b/i.test(navigator.language || '') ? 'ar' : 'en';
  $('lang').onclick = () => { S.lang = S.lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('lumio.drop.lang', S.lang); } catch {} render(); if (S.sheet) drawSheet(); };
  $('sheet').onclick = (e) => { if (e.target === $('sheet')) closeSheet(); };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && S.sheet) closeSheet(); });
  const q = new URLSearchParams(location.search);
  if (q.get('tv')) {
    try { const { token_hash } = await fn('tvclaim', { code: q.get('tv') }); saveSession(await auth('verify', { type: 'magiclink', token_hash })); }
    catch { /* expired or used: they can sign in with a code */ }
  }
  const signedIn = await providerReturn(q);
  const order = q.get('order'), r = q.get('r');
  if (q.get('tv') || order || q.get('code') || q.get('error')) history.replaceState(null, '', location.pathname);
  await Promise.all([refresh(), loadProviders()]);
  if (signedIn) resume(signedIn);
  if (order && /^[0-9a-f-]{36}$/i.test(order)) {
    if (r === 'failed') { S.err = T(S.lang, 'failed'); render(); }
    else confirmOrder(order);
  }
  setInterval(() => { if (S.ticks) render(); }, 1000);
  setInterval(() => { if (S.phase === 'idle') refresh(); }, 15000);
}
if (typeof document !== 'undefined' && document.getElementById('stage')) start();
