/* Lumio web — iPhone-first web app (installable from Safari → Share → Add to Home Screen). */
'use strict';

// ============================================================================ config
const BUILT_IN_TMDB_KEY = 'a8c6c52b1e7ddcbb0a52c745d1712b82';
const IMG = 'https://image.tmdb.org/t/p/';
const BUILT_IN_ADDONS = [
  { url: 'https://catalog.nuvio.tv/manifest.json', name: 'Nuvio Catalogs', resources: ['catalog'], builtIn: true },
  { url: 'https://v3-cinemeta.strem.io/manifest.json', name: 'Cinemeta', resources: ['catalog', 'meta'], builtIn: true },
  { url: 'https://opensubtitles-v3.strem.io/manifest.json', name: 'OpenSubtitles', resources: ['subtitles'], builtIn: true },
  { url: 'https://subdl.strem.top/c3ViZGxfM1ZZYVFfcUVoa2d1a0hOZlBlSXBDTFVHNWczS0NfRTF1bFBJMzI2M2lOQS9BUi9oaUV4Y2x1ZGUv/manifest.json', name: 'SubDL Subtitles', resources: ['subtitles'], builtIn: true },
];
// Background themes (Settings → Appearance), the same as the apps: [key, name, about, page, card, raised card, glows, scene]
// where a glow is [colour or 'accent', x, y, size, strength], a soft pool of light fixed behind the page, and a scene is a
// picture (bg/<key>-wide|tall[-amoled].webp) fixed behind the page instead.
const BG_THEMES = [
  ['dark', 'Dark', "Lumio's classic", '#0B0B0F', '#15151C', '#1E1E28', []],
  ['doomhall', 'Doomsday: Great Hall', 'The great hall and its long stair', '#07090A', 'rgba(19,26,20,.85)', 'rgba(28,36,29,.9)', [], true],
  ['doomcouncil', 'Doomsday: Council', 'The hooded council in green light', '#060A08', 'rgba(18,26,21,.85)', 'rgba(26,37,30,.9)', [], true],
  ['kuwait', 'Kuwait Nights', 'The crescent over Kuwait Towers', '#060A15', 'rgba(14,21,39,.85)', 'rgba(23,32,57,.9)', [], true],
  ['sadu', 'Sadu', 'The Bedouin weave in deep red', '#0D0606', 'rgba(26,14,13,.85)', 'rgba(37,21,21,.9)', [], true],
  ['gulfroad', 'Gulf Road', 'City lights at night, out of focus', '#05060C', 'rgba(18,20,32,.85)', 'rgba(27,29,43,.9)', [], true],
  ['moon', 'Full Moon', 'Moonlight on the Gulf', '#04070F', 'rgba(14,20,36,.85)', 'rgba(22,29,48,.9)', [], true],
  ['mashrabiya', 'Golden Hour', 'Evening light through a carved screen', '#0A0604', 'rgba(24,15,10,.85)', 'rgba(34,23,16,.9)', [], true],
  ['silk', 'Crimson Silk', 'Draped satin catching the light', '#0A0303', 'rgba(24,10,11,.85)', 'rgba(34,16,18,.9)', [], true],
  ['starlight', 'Starlight', "A ceiling of stars, like a luxury car's", '#05050A', 'rgba(16,16,24,.85)', 'rgba(24,24,34,.9)', [], true],
  ['premiere', 'Premiere', 'Red curtains and a spotlight', '#0B0405', 'rgba(25,12,14,.85)', 'rgba(35,18,21,.9)', [], true],
  ['projector', 'Projector', 'The beam over the seats', '#070709', 'rgba(20,20,24,.85)', 'rgba(28,28,34,.9)', [], true],
  ['noir', 'Noir', 'Light through the blinds', '#0B0B0C', 'rgba(22,22,24,.85)', 'rgba(32,32,35,.9)', [], true],
  ['aurora', 'Aurora', 'Northern lights over dark hills', '#030807', 'rgba(13,22,23,.85)', 'rgba(21,33,34,.9)', [], true],
  ['drivein', 'Drive-In', 'A beach at sunset, neon sky and palms', '#0A0512', 'rgba(22,13,34,.85)', 'rgba(32,19,46,.9)', [], true],
  ['kashta', 'Winter Camp', 'A fire under the desert stars', '#07060A', 'rgba(21,16,20,.85)', 'rgba(30,23,28,.9)', [], true],
  ['lights', 'Warm Lights', 'Strings of warm lights in the dark', '#0A0604', 'rgba(23,16,12,.85)', 'rgba(33,24,18,.9)', [], true],
  ['glass', 'Liquid Glass', 'Frosted cards over drifting light', '#090C13', 'rgba(27,34,50,.72)', 'rgba(38,46,66,.8)', [['accent', .12, -.05, .95, .34], ['#38D6FF', .98, .12, .75, .2], ['#B45CFF', .55, 1.05, .95, .16]]],
  ['graphite', 'Graphite', 'Neutral grey, no colour cast', '#121214', '#1C1C1F', '#2A2A2E', []],
];
// backgrounds that were replaced by a scene: someone who chose one gets its successor (as the apps)
const OLD_BACKGROUNDS = { midnight: 'kuwait', velvet: 'premiere', ember: 'kashta' };
const bgThemeKey = (k) => OLD_BACKGROUNDS[k] || k;
// where the site's own files are (the Samsung app loads this script from another folder)
const BG_BASE = (() => { const src = (document.currentScript && document.currentScript.src) || ''; return /^https?:/.test(src) ? src.replace(/app\.js.*$/, '') : ''; })();
/** A scene's picture: wide for a landscape window, tall for a phone held upright, the black version with AMOLED on. */
const scenePath = (k, tall, amoled, thumb) => `${BG_BASE}bg/${k}-${thumb ? 'thumb' : tall ? 'tall' : 'wide'}${amoled ? '-amoled' : ''}.webp`;
const ACCENTS = [
  // Lumio: the designed colours, each thing in its own (Play in the title's colour, progress in teal); the menu lavender
  ['lumio', 'Lumio', '#A99CFF'], ['midnight', 'Midnight', '#5A6080'], ['violet', 'Violet', '#7C5CFF'], ['cinema', 'Cinema', '#E3262F'], ['ocean', 'Ocean', '#2D8CFF'], ['emerald', 'Emerald', '#10B981'], ['ruby', 'Ruby', '#FF3B5C'],
  ['sunset', 'Sunset', '#FF7A1A'], ['gold', 'Gold', '#F5B700'], ['sakura', 'Sakura', '#FF5FA8'],
];
// Settings → Appearance (same choices as the phone and TV apps; saved in your account)
const TITLES = [['white', 'White', '#FFFFFF'], ['cinema', 'Cinema red', '#E3262F'], ['gold', 'Classic gold', '#F5C451'], ['cream', 'Cream', '#F3E5C0'], ['accent', 'Theme colour', null]];
// App icons: all black (the Midnight night); a colour changes only the dots: [key, name, dots light, dots deep, leading dot]
const ICONS = [['classic', 'Classic', '#C9DA52', '#6B7A1C'], ['cinema', 'Cinema red', '#FF4552', '#A50E1B', '#F5C451'], ['violet', 'Violet', '#B39DFF', '#5B3BE0'],
  ['ocean', 'Ocean', '#6CB8FF', '#1D5FC8'], ['emerald', 'Emerald', '#4BE3AE', '#0B8F62'], ['gold', 'Gold', '#FFD860', '#C08A00'], ['midnight', 'Midnight', '#FF4552', '#A50E1B']];
// Appearance fonts (same keys as the apps; files from tools/make_fonts.py). Arabic: [key, what it's like, its name, font].
const AR_FONTS = [['plex', 'Crisp at every size', 'حاد وواضح', 'plex'], ['kufi', 'Strong, square letters, easy to read from the sofa', 'كوفي حديث', 'kufi'],
  ['almarai', 'Familiar from apps across the Gulf', 'خليجي', 'almarai'], ['readex', 'Open letters with room to breathe', 'واسع ومريح', 'readex'], ['alex', 'Geometric, with character', 'أنيق', 'alex']];
// English: [key, name, what it's like, text font, headings font]
const EN_FONTS = [['premium', 'Premium', 'Elegant serif headings over clean text', 'inter', 'playfair'],
  ['clear', 'Clear & visible', 'Every letter unmistakable, even far away', 'atkinson', 'atkinson'],
  ['poster', 'Movie poster', 'Tall capital headings like a cinema sign', 'inter', 'bebas'],
  ['rounded', 'Rounded & friendly', 'Soft round letters, warm and family-friendly', 'nunito', 'nunito'],
  ['wide', 'Modern & wide', 'Wide, futuristic letters with lots of air', 'sora', 'sora']];
const arFontKey = k => AR_FONTS.some(f => f[0] === k) ? k : 'plex';
const enFontKey = k => EN_FONTS.some(f => f[0] === k) ? k : 'premium';
// Subtitle fonts: Standard (the device's), or one of the text fonts above
const SUB_FONTS = [['standard', 'Standard', null], ['plex', 'Sharp & clear', 'plex'], ['kufi', 'Modern Kufi', 'kufi'], ['almarai', 'Gulf', 'almarai'],
  ['readex', 'Wide & roomy', 'readex'], ['alex', 'Stylish', 'alex'], ['inter', 'Premium', 'inter'], ['atkinson', 'Clear & visible', 'atkinson'],
  ['nunito', 'Rounded & friendly', 'nunito'], ['sora', 'Modern & wide', 'sora']];
const SYS_FONTS = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, 'Segoe UI', Roboto, sans-serif";
/** The font stacks for the chosen pair: in Arabic the Arabic font first (its letters only), then the English one. */
function fontStacks() {
  const ar = AR_FONTS.find(f => f[0] === arFontKey(S.arabicFont)), en = EN_FONTS.find(f => f[0] === enFontKey(S.englishFont));
  const first = S.lang === 'ar' ? `"Lumio F ${ar[3]}", ` : '';
  return { text: `${first}"Lumio F ${en[3]}", ${SYS_FONTS}`, head: `${first}"Lumio F ${en[4]}", "Lumio F ${en[3]}", ${SYS_FONTS}` };
}
const SERVICES = [
  ['netflix', 'Netflix', ['netflix'], 8, '#E50914', '#5A0408', 'heartbeat'],
  ['disney', 'Disney+', ['disney plus', 'disney+'], 337, '#1B3FD1', '#0A1A5C', 'orbit'],
  ['prime', 'Prime Video', ['amazon prime video', 'prime video'], 9, '#00A8E1', '#0B2B45', 'shine'],
  ['apple', 'Apple TV', ['apple tv', 'apple tv plus', 'apple tv+'], 350, '#8E8E93', '#1C1C1E', 'flip'],   // TMDB now says "Apple TV"
  ['shahid', 'Shahid', ['shahid vip', 'shahid'], 1715, '#00C29A', '#003A2E', 'swing'],
  ['max', 'HBO Max', ['max', 'hbo max'], 1899, '#7B2FF7', '#1A0B4A', 'ripple'],
  ['hulu', 'Hulu', ['hulu'], 15, '#1CE783', '#0B4A2C', 'swing'],
  ['paramount', 'Paramount+', ['paramount plus', 'paramount+', 'paramount plus premium'], 531, '#0064FF', '#001E5C', 'tilt'],
  ['peacock', 'Peacock', ['peacock premium', 'peacock'], 386, '#FFB800', '#3A2A00', 'jelly'],
  ['crunchyroll', 'Crunchyroll', ['crunchyroll'], 283, '#F47521', '#4A1E05', 'bounce'],
  ['starz', 'Starz', ['starz'], 43, '#2D2D2D', '#000000', 'shine'],
  ['amc', 'AMC+', ['amc+', 'amc plus'], 526, '#00B2FF', '#002B40', 'ripple'],
  ['mgm', 'MGM+', ['mgm+', 'mgm plus'], 34, '#C8A24B', '#3A2C0C', 'flip'],
  ['discovery', 'Discovery+', ['discovery+', 'discovery plus'], 520, '#1A73E8', '#051C40', 'orbit'],
  ['osn', 'OSN+', ['osn+', 'osn plus'], 629, '#E2007A', '#420024', 'heartbeat'],
].map(([key, name, aliases, id, c1, c2, motion]) => ({ key, name, aliases, ids: String(id), c1, c2, motion, logo: null, home: { shahid: 'SA', osn: 'AE' }[key] || null }));
// Arabic & world catalogs (Discover → "Arabic & Turkish"); scene = animated Live TV scene
const WORLD = [
  ['arabic_series', 'Arabic Series', '🌙', 'ara', '#1E3A8A', '#0B1230', null, 'with_original_language=ar'],
  ['gulf_series', 'Gulf & Kuwaiti Series', '🇰🇼', 'kw', '#007A3D', '#0B2A18', null, 'with_origin_country=KW|SA|AE|QA|BH|OM&with_original_language=ar'],
  ['egyptian_series', 'Egyptian Series', '🇪🇬', 'eg', '#C8A24B', '#2E2208', null, 'with_origin_country=EG'],
  ['syrian_series', 'Syrian & Lebanese Series', '🇱🇧', 'lb', '#00A651', '#2A0505', null, 'with_origin_country=SY|LB'],
  ['turkish_series', 'Turkish Series', '🇹🇷', 'tr', '#E30A17', '#3A0507', null, 'with_original_language=tr'],
  ['ramadan_series', 'Ramadan 2026', '🏮', 'ramadan', '#7C2D12', '#1F0B05', null, 'with_original_language=ar&first_air_date.gte=2026-02-10&first_air_date.lte=2026-03-25'],
  ['korean_dramas', 'Korean Dramas', '🇰🇷', 'kr', '#1D4ED8', '#0A1440', null, 'with_original_language=ko&with_genres=18'],
  ['arabic_movies', 'Arabic Movies', '🎬', 'movies', '#7C3AED', '#1E0B3A', 'with_original_language=ar', null],
  ['egyptian_movies', 'Egyptian Movies', '🏜️', 'eg', '#B45309', '#2E1505', 'with_origin_country=EG', null],
  ['turkish_movies', 'Turkish Movies', '🎞️', 'tr', '#B91C1C', '#2A0606', 'with_original_language=tr', null],
].map(([key, name, emoji, scene, c1, c2, mq, tq]) => ({ key, name, emoji, scene, c1, c2, mq, tq }));
/**
 * The Arabic and Turkish pages (two cards in Discover). lists: [label, type, TMDB filter, order, the addon list holding
 * the same thing]; an installed addon with that list (Aradeb) comes first, then TMDB's. rows: the lists shown on "All",
 * wide or numbered; chips: the filter buttons and the lists each one shows. The same table is in the apps
 * (data/Regions.kt): change both together.
 */
const ARAB_GULF = 'with_original_language=ar&with_origin_country=KW|SA|AE|QA|BH|OM', ARAB = ARAB_GULF + '|EG|SY|LB|IQ|JO|PS|YE|MA|TN|DZ|LY|SD';
const SHAHID_TV = 'with_original_language=ar&with_networks=3626';   // MBC Shahid: the where-to-watch data misses most of its newest series
const KNOWN = '&vote_count.gte=3';   // TMDB's newest without it are mostly mislabelled or empty entries
const RAMADAN = 'first_air_date.gte=2026-02-10&first_air_date.lte=2026-03-25';   // shortcut: this year's dates (and "Ramadan 2026" names), change both for Ramadan 2027
const REGIONS = {
  arabic: {
    lists: {
      'new-tv': ['Newest Arabic series', 'tv', ARAB + KNOWN, 'new', 'series/latest_arabic_series'],
      'pop-tv': ['Popular Arabic series', 'tv', ARAB, 'popular', ''],
      'ramadan-tv': ['Ramadan 2026', 'tv', 'with_original_language=ar&' + RAMADAN, 'popular', 'series/ramadan_series'],
      'gulf-tv': ['Gulf series', 'tv', ARAB_GULF, 'popular', 'series/gulf_series'],
      'shahid-tv': ['On Shahid', 'tv', SHAHID_TV, 'new', ''],
      'new-movie': ['Newest Arabic movies', 'movie', ARAB + KNOWN, 'new', 'movie/latest_arabic_movies'],
      'egypt-tv': ['Egyptian series', 'tv', 'with_original_language=ar&with_origin_country=EG', 'popular', 'series/egyptian_series'],
      'egypt-movie': ['Egyptian movies', 'movie', 'with_original_language=ar&with_origin_country=EG', 'popular', 'movie/egyptian_movies'],
      'gulf-movie': ['Gulf movies', 'movie', ARAB_GULF, 'popular', 'movie/gulf_movies'],
      'syria-tv': ['Syrian series', 'tv', 'with_original_language=ar&with_origin_country=SY', 'popular', 'series/syrian_series'],
      'syria-movie': ['Syrian movies', 'movie', 'with_original_language=ar&with_origin_country=SY', 'popular', 'movie/syrian_movies'],
      'lebanon-tv': ['Lebanese series', 'tv', 'with_original_language=ar&with_origin_country=LB', 'popular', 'series/lebanese_series'],
      'lebanon-movie': ['Lebanese movies', 'movie', 'with_original_language=ar&with_origin_country=LB', 'popular', 'movie/lebanese_movies'],
      'shahid-movie': ['Movies on Shahid', 'movie', 'with_original_language=ar&with_watch_providers=1715&with_watch_monetization_types=flatrate&watch_region=SA', 'new', ''],
      'theatre-movie': ['Arabic theatre', 'movie', '', 'popular', 'movie/arabic_theatre'],
      'dubbed-movie': ['Dubbed in Arabic', 'movie', '', 'popular', 'movie/arabic_dubbed_movies'],
      'top-movie': ['All-time favourites', 'movie', ARAB + '&vote_count.gte=20', 'top', ''],
    },
    rows: ['new-tv', 'pop-tv', 'ramadan-tv', 'gulf-tv', 'shahid-tv', 'new-movie', 'egypt-tv', 'egypt-movie', 'gulf-movie', 'syria-tv', 'lebanon-tv', 'theatre-movie', 'dubbed-movie', 'top-movie'],
    chips: { 'Series': ['new-tv', 'pop-tv'], 'Movies': ['new-movie', 'top-movie'], 'Ramadan 2026': ['ramadan-tv'], 'Gulf': ['gulf-tv', 'gulf-movie'], 'Egyptian': ['egypt-tv', 'egypt-movie'],
      'Syrian': ['syria-tv', 'syria-movie'], 'Lebanese': ['lebanon-tv', 'lebanon-movie'], 'On Shahid': ['shahid-tv', 'shahid-movie'], 'Theatre': ['theatre-movie'], 'Dubbed': ['dubbed-movie'] },
  },
  turkish: {
    lists: {
      'new-tv': ['Newest Turkish series', 'tv', 'with_original_language=tr' + KNOWN, 'new', 'series/turkish_series'],
      'pop-tv': ['Popular Turkish series', 'tv', 'with_original_language=tr', 'popular', ''],
      'new-movie': ['Newest Turkish movies', 'movie', 'with_original_language=tr' + KNOWN, 'new', 'movie/turkish_movies'],
      'pop-movie': ['Popular Turkish movies', 'movie', 'with_original_language=tr', 'popular', ''],
      'top-tv': ['Top rated Turkish series', 'tv', 'with_original_language=tr&vote_count.gte=20', 'top', ''],
      'top-movie': ['Top rated Turkish movies', 'movie', 'with_original_language=tr&vote_count.gte=20', 'top', ''],
    },
    rows: ['new-tv', 'pop-tv', 'new-movie', 'pop-movie', 'top-tv'],
    chips: { 'Series': ['new-tv', 'pop-tv'], 'Movies': ['new-movie', 'pop-movie'], 'Newest': ['new-tv', 'new-movie'], 'Most popular': ['pop-tv', 'pop-movie'], 'Top rated': ['top-tv', 'top-movie'] },
  },
};
/** Shahid's page: its Arabic rows, under the banner (the service's name follows each label). */
const SHAHID_ROWS = {
  'ar-new': ['New Arabic series on', 'tv', SHAHID_TV, 'new', ''],
  'ar-ramadan': ['Ramadan 2026 on', 'tv', SHAHID_TV + '&' + RAMADAN, 'popular', ''],
  'ar-gulf': ['Gulf series on', 'tv', SHAHID_TV + '&with_origin_country=KW|SA|AE|QA|BH|OM', 'popular', ''],
  'ar-levant': ['Syrian and Lebanese series on', 'tv', SHAHID_TV + '&with_origin_country=SY|LB', 'popular', ''],
  'ar-egypt': ['Egyptian series on', 'tv', SHAHID_TV + '&with_origin_country=EG', 'popular', ''],
};
/** Each genre's emoji (its card's badge), same as the apps. */
const GENRE_EMOJI = { action: '💥', adventure: '🧭', comedy: '😂', drama: '🎭', scifi: '🚀', horror: '👻', thriller: '🔪', anime: '🌸', bollywood: '💃', animation: '🎨',
  family: '👨‍👩‍👧', romance: '💕', crime: '🕵️', mystery: '🔍', fantasy: '🐉', documentary: '🌍', war: '🎖️', history: '🏛️', western: '🤠', music: '🎵', reality: '📺', kids: '🧸' };
const GENRES = [
  ['action', 'Action', 'with_genres=28', 'with_genres=10759', '#FF5A36', '#6B1300'],
  ['adventure', 'Adventure', 'with_genres=12', 'with_genres=10759', '#FFA62B', '#5C3300'],
  ['comedy', 'Comedy', 'with_genres=35', 'with_genres=35', '#FFD43B', '#5C4A00'],
  ['drama', 'Drama', 'with_genres=18', 'with_genres=18', '#9B5DE5', '#2E0E5C'],
  ['scifi', 'Sci-Fi', 'with_genres=878', 'with_genres=10765', '#00BBF9', '#003A52'],
  ['horror', 'Horror', 'with_genres=27', null, '#8B0000', '#1A0000'],
  ['thriller', 'Thriller', 'with_genres=53', 'with_genres=80|9648', '#4A4E69', '#101222'],
  ['anime', 'Anime', 'with_genres=16&with_original_language=ja', 'with_genres=16&with_original_language=ja', '#FF70A6', '#5C0F30'],
  ['bollywood', 'Bollywood', 'with_origin_country=IN', 'with_origin_country=IN', '#FF9933', '#4A1F00'],   // Indian films and series
  ['animation', 'Animation', 'with_genres=16', 'with_genres=16', '#06D6A0', '#004D3A'],
  ['family', 'Family', 'with_genres=10751', 'with_genres=10751', '#52B788', '#143D28'],
  ['romance', 'Romance', 'with_genres=10749', null, '#FF4D6D', '#5C0A1A'],
  ['crime', 'Crime', 'with_genres=80', 'with_genres=80', '#6C757D', '#1E2124'],
  ['mystery', 'Mystery', 'with_genres=9648', 'with_genres=9648', '#3A86FF', '#0A2252'],
  ['fantasy', 'Fantasy', 'with_genres=14', 'with_genres=10765', '#7209B7', '#22033A'],
  ['documentary', 'Documentary', 'with_genres=99', 'with_genres=99', '#2A9D8F', '#0A2E2A'],
  ['war', 'War', 'with_genres=10752', 'with_genres=10768', '#606C38', '#1C2010'],
  ['history', 'History', 'with_genres=36', null, '#BC6C25', '#3A1E05'],
  ['western', 'Western', 'with_genres=37', 'with_genres=37', '#D4A373', '#3D2A14'],
  ['music', 'Music', 'with_genres=10402', null, '#F72585', '#4A0325'],
  ['reality', 'Reality', null, 'with_genres=10764', '#FB8500', '#4A2700'],
  ['kids', 'Kids', null, 'with_genres=10762', '#8ECAE6', '#1B3A4A'],
].map(([key, name, mq, tq, c1, c2]) => ({ key, name, mq, tq, c1, c2, emoji: GENRE_EMOJI[key] || '🎬' }));
// Home → Franchises / Production Studios / Decades (same ids as the apps, checked against TMDB on every build)
/** TMDB's "marvel cinematic universe (mcu)" keyword. */
const MCU_KEYWORD = '180547';
const FRANCHISES = [
  ['f_hp', 'Harry Potter', '#7F5A17', '#120B03', 'magic', [1241], null],
  ['f_hobbit', 'The Hobbit', '#8A3B12', '#1A0A04', 'ember', [121938], null],
  ['f_lotr', 'The Lord of the Rings', '#6B5418', '#100C04', 'ring', [119], null],
  // Marvel Studios: the MCU only (its keyword); the other Marvel films have their own cards right after it. Same as the apps.
  ['f_marvel', 'Marvel Cinematic Universe', '#C8102E', '#2A0309', 'comic', [], '420', 299534, { kw: MCU_KEYWORD }],
  ['f_spiderman', 'Spider-Man', '#D0202A', '#0A1330', 'comic', [556, 125574, 531241, 573436], null],
  ['f_xmen', 'X-Men', '#E0A410', '#120E02', 'comic', [748, 453993, 448150], null],
  ['f_ff', 'Fantastic Four', '#1F6FD1', '#040C1C', 'comic', [9744], null, null, { movies: [166424, 617126] }],
  ['f_marvel_more', 'More Marvel', '#B3101F', '#140205', 'comic', [], '420|7505|19551|13252', null, { nokw: MCU_KEYWORD, ex: ['f_spiderman', 'f_xmen', 'f_ff'] }],
  ['f_dc', 'DC', '#0476F2', '#02122E', 'signal', [], '429|9993|128064|184898', 209112],
  ['f_avatar', 'Avatar', '#0E7C9E', '#031A24', 'biolume', [87096], null],
  ['f_fast', 'Fast & Furious', '#E0661A', '#1C0C02', 'speed', [9485], null],
  ['f_007', '007', '#9A7B3E', '#0B0A08', 'spotlight', [645], null],
  ['f_starwars', 'Star Wars', '#2B2F3A', '#000000', 'hyperspace', [10], null],
  ['f_jurassic', 'Jurassic Park', '#4E7A1F', '#0E1A05', 'ripple', [328], null],
  ['f_mi', 'Mission: Impossible', '#B3261E', '#140404', 'fuse', [87359], null],
  ['f_pirates', 'Pirates of the Caribbean', '#1F5E73', '#04121A', 'waves', [295], null],
  ['f_transformers', 'Transformers', '#5B6B7A', '#0A0E14', 'sheen', [8650], null],
  ['f_matrix', 'The Matrix', '#0F7A2E', '#010A03', 'code', [2344], null],
  ['f_wick', 'John Wick', '#3A1C5C', '#07020D', 'neon', [404609], null],
  ['f_indy', 'Indiana Jones', '#A0662A', '#1C0F04', 'dust', [84], null],
  ['f_bttf', 'Back to the Future', '#2F6FD6', '#0A1024', 'firetrail', [264], null],
  ['f_terminator', 'Terminator', '#8C1C13', '#0A0303', 'scan', [528], null],
  ['f_alien', 'Alien', '#2F4A3A', '#030705', 'fog', [8091], null],
  ['f_rocky', 'Rocky & Creed', '#B0302A', '#120404', 'flash', [1575, 553717], null],
  ['f_godfather', 'The Godfather', '#4A3424', '#050302', 'candle', [230], null],
  ['f_madmax', 'Mad Max', '#C2681D', '#1F0E02', 'sand', [8945], null],
  ['f_monsterverse', 'Godzilla', '#1E4B5E', '#02090D', 'roar', [535313], null],
  ['f_apes', 'Planet of the Apes', '#5E5A2A', '#0D0C04', 'dust', [173710], null],
  ['f_hunger', 'The Hunger Games', '#B5491B', '#140602', 'ember', [131635], null],
  ['f_twilight', 'Twilight', '#3D4B5C', '#05070A', 'mist', [33514], null],
  ['f_conjuring', 'The Conjuring Universe', '#3B2A2A', '#050303', 'fog', [313086], null],
  ['f_toystory', 'Toy Story', '#2E86DE', '#0A2140', 'bubbles', [10194], null],
  ['f_shrek', 'Shrek', '#6A9A1F', '#142005', 'bubbles', [2150], null],
  ['f_despicable', 'Despicable Me & Minions', '#E8B50E', '#2A2002', 'bubbles', [86066, 544669], null],
  ['f_iceage', 'Ice Age', '#4FA3C7', '#08202C', 'snow', [8354], null],
  ['f_kungfu', 'Kung Fu Panda', '#B8862B', '#1F1404', 'petals', [77816], null],
  ['f_frozen', 'Frozen', '#6EC1E4', '#0B2533', 'snow', [386382], null],
].map(([key, name, c1, c2, fx, cols, cos, art, more]) => ({ key, name, c1, c2, fx, cols, cos, art, movies: [], ex: [], ...(more || {}) }));
/** A saga fetched whole: collections and/or single films (rather than a paged company or keyword search). */
const sagaParts = f => !!f && (f.cols.length > 0 || f.movies.length > 0);
const STUDIOS = [
  ['s_wb', 'Warner Bros.', '174', '#1A4FA3', '#06142E', 'clouds'],
  ['s_universal', 'Universal', '33', '#1C3D7A', '#02060F', 'globe'],
  ['s_columbia', 'Columbia Pictures', '5', '#6E8BB5', '#0D1626', 'torch'],
  ['s_20th', '20th Century Studios', '25|127928', '#3A2E14', '#050402', 'searchlights'],
  ['s_sony', 'Sony Pictures', '34|2251', '#2C2C30', '#000000', 'sheen'],
  ['s_paramount', 'Paramount', '4', '#0B4DA2', '#020B1C', 'stars'],
  ['s_disney', 'Walt Disney Pictures', '2', '#103E8C', '#030A1C', 'arc'],
  ['s_pixar', 'Pixar', '3', '#3F6E9A', '#0A1420', 'lamp'],
  ['s_dreamworks', 'DreamWorks Animation', '521', '#2B5DA8', '#050E22', 'moon'],
  ['s_marvel', 'Marvel Studios', '420', '#C8102E', '#2A0309', 'comic'],
  ['s_lucasfilm', 'Lucasfilm', '1', '#2B2F3A', '#000000', 'hyperspace'],
  ['s_lionsgate', 'Lionsgate', '1632|35', '#5C4A2E', '#0E0A05', 'gears'],
  ['s_mgm', 'Metro-Goldwyn-Mayer', '21', '#8C6A1E', '#140E02', 'rays'],
  ['s_newline', 'New Line Cinema', '12', '#3E3E46', '#060608', 'filmstrip'],
  ['s_legendary', 'Legendary', '923', '#2E3A44', '#040608', 'fog'],
  ['s_illumination', 'Illumination', '6704', '#E8B50E', '#2A2002', 'bubbles'],
  ['s_a24', 'A24', '41077', '#3A3A3A', '#050505', 'grain'],
  ['s_blumhouse', 'Blumhouse', '3172', '#4A1212', '#070202', 'fog'],
  ['s_amblin', 'Amblin Entertainment', '56', '#22305E', '#03050E', 'moon'],
  ['s_ghibli', 'Studio Ghibli', '10342', '#3B7A57', '#07160E', 'petals'],
  ['s_toho', 'Toho', '882', '#7A1F1F', '#120303', 'roar'],
  ['s_miramax', 'Miramax', '14', '#4A3A5E', '#09060D', 'rays'],
  ['s_focus', 'Focus Features', '10146', '#2E3D4F', '#05080B', 'sheen'],
  ['s_searchlight', 'Searchlight Pictures', '43|127929', '#3C3220', '#060503', 'searchlights'],
].map(([key, name, cos, c1, c2, fx]) => ({ key, name, cos, c1, c2, fx }));
const DECADES = [
  ['d_1960', '60s', 1960, '#E76F51', '#5C1A3A'],
  ['d_1970', '70s', 1970, '#D98E04', '#4A2004'],
  ['d_1980', '80s', 1980, '#FF2E93', '#1A0638'],
  ['d_1990', '90s', 1990, '#14B8A6', '#2A0F4A'],
  ['d_2000', '2000s', 2000, '#3BA7F5', '#0A2346'],
  ['d_2010', '2010s', 2010, '#8B5CF6', '#1A0B3A'],
  ['d_2020', '2020s', 2020, '#22D3EE', '#07263A'],
].map(([key, label, from, c1, c2]) => ({ key, label, from, c1, c2 }));
const DISCOVER = [
  { key: 'foryou', name: 'For You', sub: 'Picked from what you watch', emoji: '✨', c1: '#7C5CFF', c2: '#241466' },
  { key: 'arabic', name: 'Arabic', sub: 'Gulf, Egypt, the Levant', emoji: '🐪', c1: '#E0A93B', c2: '#2A1A08' },
  { key: 'turkish', name: 'Turkish', sub: 'Series and films from Turkey', emoji: '🌙', c1: '#E5343F', c2: '#3A0507' },
  { key: 'trending', name: 'Trending', sub: 'Hot this week', emoji: '🔥', c1: '#FF6B35', c2: '#5C1A00' },
  { key: 'popular', name: 'Most Popular', sub: "What everyone's watching", emoji: '⭐', c1: '#FFC300', c2: '#5C4600' },
  { key: 'top_rated', name: 'Top Rated', sub: 'All-time best', emoji: '🏆', c1: '#2EC4B6', c2: '#0A403B' },
];
const SORTS = [['popular', 'Popular', 'popularity.desc', 'popularity.desc'], ['top', 'Top Rated', 'vote_average.desc', 'vote_average.desc'], ['new', 'Newest', 'primary_release_date.desc', 'first_air_date.desc']];
const ORDER_SORT = ['order', 'Release order', 'primary_release_date.asc', 'first_air_date.asc'];
const decadeQuery = d => { const today = new Date().toISOString().slice(0, 10), end = `${d.from + 9}-12-31`; return `primary_release_date.gte=${d.from}-01-01&primary_release_date.lte=${end > today ? today : end}&vote_count.gte=150`; };
const franchiseQuery = f => {
  const today = new Date().toISOString().slice(0, 10);
  if (f.kw) return `with_keywords=${f.kw}&vote_count.gte=150&primary_release_date.lte=${today}`;
  if (f.cos) return `with_companies=${f.cos}${f.nokw ? `&without_keywords=${f.nokw}&vote_count.gte=50` : '&vote_count.gte=150'}&primary_release_date.lte=${today}`;
  return '';
};
/** The film ids already on these franchises' cards (More Marvel leaves out Spider-Man, X-Men, Fantastic Four). */
const excludedIds = (() => { const kept = {}; return keys => kept[keys] || (kept[keys] = (async () => {
  const fs = FRANCHISES.filter(f => keys.includes(f.key));
  return new Set((await api.parts(fs.flatMap(f => f.cols), fs.flatMap(f => f.movies))).map(x => x.id));
})().catch(() => { delete kept[keys]; return new Set(); })); })();
/** Franchise backdrop / studio logo path from TMDB, remembered in this browser. */
let ART_ = null; const artCache = () => ART_ || (ART_ = raw.get('tile_art2', {}));
async function tileArt(key) {
  const ART = artCache(); if (ART[key]) return ART[key];
  let path = null;
  try {
    const f = FRANCHISES.find(x => x.key === key), st = STUDIOS.find(x => x.key === key);
    if (f && f.art) path = (await tmdb(`movie/${f.art}`)).backdrop_path;
    else if (f) path = f.cols.length ? (await api.collection(f.cols[0])).backdrop_path : ((await api.discover('movie', franchiseQuery(f), 'popularity.desc', 1)).find(x => x.backdrop_path) || {}).backdrop_path;
    else if (st) { for (const id of st.cos.split('|')) { path = (await api.company(id)).logo_path; if (path) break; } }
  } catch (e) { path = null; }
  if (path) { ART[key] = path; raw.set('tile_art2', ART); }
  return path;
}
/**
 * A franchise's title logo for its card: its studio's own logo (Marvel Studios, DC), else its first film's title logo
 * (in the app's language when there is one). Kept in this browser. Same as the apps.
 */
async function franchiseLogo(key) {
  if (LOCAL_LOGO[key]) return SITE_BASE + LOCAL_LOGO[key];   // shipped with the site (007's gun logo), before anything kept
  // logo2: the 007 card had its first film's logo (Dr. No) kept; look them up again once
  const ART = artCache(), k = `logo2:${key}:${S.lang === 'ar' ? 'ar' : 'en'}`; if (ART[k]) return ART[k];
  if (ART[k] === '') return null;                     // looked before: it has none, its name is shown
  const f = FRANCHISES.find(x => x.key === key); if (!f) return null;
  let path = null;
  try {
    if (f.cos) { for (const id of f.cos.split('|')) { path = (await api.company(id)).logo_path; if (path) break; } }
    else if (sagaParts(f)) {
      const first = (await api.parts(f.cols, f.movies)).filter(p => p.release_date).sort((a, b) => a.release_date.localeCompare(b.release_date))[0];
      if (first) path = await logoPath('movie', first.id);
    }
  } catch (e) { path = null; }
  if (path != null) { ART[k] = path; raw.set('tile_art2', ART); }
  return path || null;
}
/** A saga's own logo shipped with the site, never its first film's ("Dr. No" on the 007 card). Same as the apps. */
const LOCAL_LOGO = { f_007: 'logos/f_007.webp', f_marvel: 'logos/f_mcu.webp' };
/** Logos whose black ink vanishes on the dark cards (Marvel Studios' "STUDIOS", Sony Pictures' name): drawn white there. Same as the apps. */
const WHITE_INK = new Set(['f_marvel_more', 's_marvel', 's_sony']);
const isInk = (r, g, b, a) => a >= 24 && Math.max(r, g, b) < 110 && Math.max(r, g, b) - Math.min(r, g, b) < 40;
const inked = new Map();
/** [url] with its dark, colourless pixels turned white (transparency kept); the plain url if the picture can't be read. */
function whiteInk(url) {
  if (!inked.has(url)) inked.set(url, new Promise(ok => {
    const im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = () => { try {
      const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height;
      const g = cv.getContext('2d'); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, cv.width, cv.height), p = d.data;
      for (let i = 0; i < p.length; i += 4) if (isInk(p[i], p[i + 1], p[i + 2], p[i + 3])) { p[i] = p[i + 1] = p[i + 2] = 255; }
      g.putImageData(d, 0, 0); ok(cv.toDataURL('image/png'));
    } catch (e) { ok(url); } };
    im.onerror = () => ok(url); im.src = url;
  }));
  return inked.get(url);
}
/**
 * Ambient animations (tiles drifting, pictures slowly zooming, logo sheens) only run while they're on screen — a home
 * page has ~280 of them and nearly all are scrolled away; each running one keeps a GPU layer that every frame must
 * update. Same look, far less work per frame on phones. (The canvas scenes already draw only when visible.)
 */
// Tiles leaving the screen stop at once (cheap). Tiles coming back wait until a fast flick settles and then restart a
// few per frame — restarting a whole screenful mid-flick (new GPU layers, pictures re-drawn) was a visible hitch.
let lastScroll = 0, wakeT = 0;
const waking = new Set();
let scrollEnd = 0;
addEventListener('scroll', () => {
  lastScroll = performance.now();
  const c = document.documentElement.classList; if (!scrollEnd) c.add('scrolling');   // the cards' moving pictures wait (app.css)
  clearTimeout(scrollEnd); scrollEnd = setTimeout(() => { scrollEnd = 0; c.remove('scrolling'); }, 160);
}, { capture: true, passive: true });
function wake() {
  wakeT = 0;
  const idle = performance.now() - lastScroll;
  if (idle < 150) { wakeT = setTimeout(wake, 160 - idle); return; }
  let n = 0;
  for (const el of waking) { waking.delete(el); el.classList.remove('anim-off'); if (++n >= 6) break; }
  if (waking.size) wakeT = requestAnimationFrame(() => { wakeT = setTimeout(wake, 0); });
}
const animGate = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) { waking.delete(e.target); e.target.classList.add('anim-off'); return; }
  if (!e.target.classList.contains('anim-off')) return;
  waking.add(e.target); if (!wakeT) wakeT = setTimeout(wake, 0);
}), { rootMargin: '120px' }) : null;
if (animGate) new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
  if (n.nodeType !== 1) return;
  if (n.matches('.tile, .section-h .bar')) animGate.observe(n);
  n.querySelectorAll?.('.tile, .section-h .bar').forEach(el => animGate.observe(el));
}))).observe(document.body, { childList: true, subtree: true });
const artObserver = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { artObserver.unobserve(e.target); fillArt(e.target); } }), { rootMargin: '300px' }) : null;
/** How to show a studio logo: one-colour → white; colourful (WB shield, Marvel box, MGM lion) → real colours; dark → on a light plate. */
const LOOK = {};
function logoLook(p) {
  const saved = raw.get('logo_look', {}); if (saved[p]) return Promise.resolve(saved[p]);
  return LOOK[p] || (LOOK[p] = new Promise(res => {
    const im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = () => { try {
      const w = 64, h = Math.max(8, Math.min(160, Math.round(im.height * 64 / im.width))), cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      const c = cv.getContext('2d'); c.drawImage(im, 0, 0, w, h); const d = c.getImageData(0, 0, w, h).data;
      let n = 0, sl = 0, sl2 = 0, sc = 0, sc2 = 0;
      for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 160) continue; const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, l = .2126 * r + .7152 * g + .0722 * b, ch = Math.max(r, g, b) - Math.min(r, g, b); n++; sl += l; sl2 += l * l; sc += ch; sc2 += ch * ch; }
      const m = sl / n, sdL = Math.sqrt(Math.max(0, sl2 / n - m * m)), sdC = Math.sqrt(Math.max(0, sc2 / n - (sc / n) ** 2));
      const look = n < 20 || (sdL < .12 && sdC < .12) ? 'white' : m < .38 ? 'plate' : 'color';
      const all = raw.get('logo_look', {}); all[p] = look; raw.set('logo_look', all); res(look);
    } catch (e) { res('white'); } };
    im.onerror = () => res('white'); im.src = IMG + 'w300' + p;
  }));
}
async function fillArt(el) {
  const p = await tileArt(el.dataset.art); if (!p) return;
  if (el.tagName === 'IMG') {
    const src = IMG + (el.dataset.size || 'w780') + p;
    if (el.classList.contains('show-logo') && WHITE_INK.has(el.dataset.art)) { whiteInk(src).then(u => { el.src = u; el.classList.add('look-color'); }); return; }
    el.src = src; if (el.classList.contains('show-logo')) logoLook(p).then(l => el.classList.add('look-' + l));
  }
  else { el.style.setProperty('--logo', `url("${IMG}w300${p}")`); el.classList.add('has'); logoLook(p).then(l => el.classList.add('look-' + l)); }
}
const decadeLabel = (d, big) => `<span class="dlbl ${d.key}${big ? ' big' : ''}"><b>${d.label}</b>${S.lang === 'ar' ? `<small>${esc(T(d.label))}</small>` : ''}</span>`;
/** Discover / Genres / Decades tiles: the category's most iconic film (most-voted on TMDB, or today's #1), never twice in a row. */
const GENRE_FX = { action: 'ember', adventure: 'dust', comedy: 'bubbles', drama: 'candle', scifi: 'hyperspace', horror: 'fog', thriller: 'spotlight', anime: 'petals', animation: 'arc', family: 'stars',
  romance: 'hearts', crime: 'siren', mystery: 'mist', fantasy: 'magic', documentary: 'globe', war: 'searchlights', history: 'grain', western: 'sand', music: 'music', reality: 'flash', kids: 'bubbles' };
const DISCOVER_FX = { foryou: 'magic', arabic: 'dust', turkish: 'dust', trending: 'ember', popular: 'flash', top_rated: 'rays' };
const ROWART = {};
function rowArt(row) {
  const all = raw.get('row_art', {}), c = all[row], ttl = row === 'discover' ? 12 * 3600e3 : 14 * 86400e3;
  if (c && Date.now() - c.at < ttl && (row !== 'discover' || c.map.arabic)) return Promise.resolve(c.map);   // (kept before Arabic and Turkish had cards: asked again)
  return ROWART[row] || (ROWART[row] = (async () => {
    const picks = row === 'discover' ? [['foryou', async () => { const s = LIB.slice().sort((a, b) => b.updatedAt - a.updatedAt)[0]; return [...(s ? await api.recs(s.type, s.id) : []), ...await api.trending('all', 'day')]; }],
        ...['arabic', 'turkish'].map(k => [k, () => api.discover('tv', REGIONS[k].lists['pop-tv'][2], 'popularity.desc', 1)]),
        ['trending', () => api.trending('all', 'week')], ['popular', () => api.list('movie', 'popular')], ['top_rated', () => api.list('movie', 'top_rated')]]
      : row === 'genres' ? GENRES.map(g => [g.key, () => api.discover(g.mq != null ? 'movie' : 'tv', (g.mq != null ? g.mq : g.tq) || '', 'vote_count.desc', 1)])
      : DECADES.map(d => [d.key, () => api.discover('movie', decadeQuery(d), 'vote_count.desc', 1)]);
    const lists = await Promise.all(picks.map(([, f]) => f().catch(() => [])));
    const used = new Set(), map = {};
    picks.forEach(([k], i) => { const x = (lists[i] || []).find(m => m.backdrop_path && !used.has(m.id)); if (x) { used.add(x.id); map[k] = x.backdrop_path; } });
    if (Object.keys(map).length) { const a = raw.get('row_art', {}); a[row] = { at: Date.now(), map }; raw.set('row_art', a); }
    return Object.keys(map).length ? map : (c ? c.map : {});
  })());
}
function fillRowArt(root) {
  ['discover', 'genres', 'decades'].forEach(row => { const imgs = [...root.querySelectorAll(`img[data-row="${row}"]`)]; if (!imgs.length) return;
    const fill = () => rowArt(row).then(map => imgs.forEach(im => { const p = map[im.dataset.key]; if (p && !im.src) im.src = IMG + (im.dataset.size || 'w780') + p; }));
    // pictures load when the row is about a screen away (the row's own lookups too); a big banner (catalog page) loads at once
    if (!('IntersectionObserver' in window) || imgs[0].dataset.size) return fill();
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); fill(); } }, { rootMargin: '400px 0px' });
    io.observe(imgs[0].closest('.rail') || imgs[0]);
  });
}

// ============================================================================ icons
const P = {
  eps: 'M5 10h10c.55 0 1 .45 1 1s-.45 1-1 1H5c-.55 0-1-.45-1-1s.45-1 1-1zm0-4h10c.55 0 1 .45 1 1s-.45 1-1 1H5c-.55 0-1-.45-1-1s.45-1 1-1zm0 8h6c.55 0 1 .45 1 1s-.45 1-1 1H5c-.55 0-1-.45-1-1s.45-1 1-1zm9 .88v4.23c0 .39.42.63.76.43l3.53-2.12c.32-.19.32-.66 0-.86l-3.53-2.12c-.34-.19-.76.05-.76.44z',
  more: 'M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
  pause: 'M6 19h4V5H6v14zm8-14v14h4V5h-4z',
  crown: 'M5 16 3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z',
  qr: 'M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm11-2h2v2h-2v-2zm-3 0h2v2h-2v-2zm0 3h2v2h-2v-2zm3 3h2v2h-2v-2zm3-3h2v2h-2v-2zm0 3h2v2h-2v-2zm-3-3h2v2h-2v-2zm3-3h2v2h-2v-2z',
  moon: 'M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.4 5.4 0 0 1-9.84-3.4c0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z',
  user: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm0 14c-2.03 0-4.43-.82-6.14-2.88a9.947 9.947 0 0 1 12.28 0C16.43 19.18 14.03 20 12 20z',
  up: 'M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z', down: 'M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z',
  tune: 'M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z',
  home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
  soccer: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 3.3 1.35-.95c1.82.56 3.37 1.76 4.38 3.34l-.39 1.34-1.35.46L13 6.7V5.3zm-3.35-.95L11 5.3v1.4L7.01 9.49l-1.35-.46-.39-1.34c1.01-1.57 2.56-2.77 4.38-3.34zM7.08 17.11l-1.14.1C4.73 15.81 4 13.99 4 12c0-.12.01-.23.02-.35l1-.73 1.38.48 1.46 4.34-.78 1.37zm7.42 2.48c-.79.26-1.63.41-2.5.41s-1.71-.15-2.5-.41l-.69-1.49.64-1.1h5.11l.64 1.11-.7 1.48zM14.27 15H9.73l-1.35-4.02L12 8.44l3.63 2.54L14.27 15zm3.79 2.21-1.14-.1-.79-1.37 1.46-4.34 1.39-.47 1 .73c.01.11.02.22.02.34 0 1.99-.73 3.81-1.94 5.21z',
  livetv: 'M21 6h-7.59l3.29-3.29L16 2l-4 4-4-4-.71.71L10.59 6H3c-1.1 0-2 .89-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.11-.9-2-2-2zm0 14H3V8h18v12zM9 10v8l7-4z',
  star: 'M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
  send: 'M2.01 21 23 12 2.01 3 2 10l15 2-15 2z',
  plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  search: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  library: 'M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z',
  settings: 'M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z',
  remote: 'M15 9H9c-.55 0-1 .45-1 1v12c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V10c0-.55-.45-1-1-1zm-3 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM7.05 6.05l1.41 1.41C9.37 6.56 10.62 6 12 6s2.63.56 3.54 1.46l1.41-1.41C15.68 4.78 13.93 4 12 4s-3.68.78-4.95 2.05zM12 0C8.96 0 6.21 1.23 4.22 3.22l1.41 1.41C7.26 3.01 9.51 2 12 2s4.74 1.01 6.36 2.64l1.41-1.41C17.79 1.23 15.04 0 12 0z',
  menu: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z', undo: 'M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z',
  keyboard: 'M20 5H4c-1.1 0-1.99.9-1.99 2L2 17c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm-9 3h2v2h-2V8zm0 3h2v2h-2v-2zM8 8h2v2H8V8zm0 3h2v2H8v-2zm-1 2H5v-2h2v2zm0-3H5V8h2v2zm9 7H8v-2h8v2zm0-4h-2v-2h2v2zm0-3h-2V8h2v2zm3 3h-2v-2h2v2zm0-3h-2V8h2v2z',
  unfold: 'M12 5.83L15.17 9l1.41-1.41L12 3 7.41 7.59 8.83 9 12 5.83zm0 12.34L8.83 15l-1.41 1.41L12 21l4.59-4.59L15.17 15 12 18.17z',
  apps: 'M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z',
  sparkle: 'M19 9l1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25L19 9zm-7.5.5L9 4 6.5 9.5 1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5zM19 15l-1.25 2.75L15 19l2.75 1.25L19 23l1.25-2.75L23 19l-2.75-1.25L19 15z',
  layers: 'M11.99 18.54l-7.37-5.73L3 14.07l9 7 9-7-1.63-1.27-7.38 5.74zM12 16l7.36-5.73L21 9l-9-7-9 7 1.63 1.27L12 16z',
  business: 'M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z',
  hourglass: 'M6 2v6h.01L6 8.01 10 12l-4 4 .01.01H6V22h12v-5.99h-.01L18 16l-4-4 4-3.99-.01-.01H18V2H6z',
  walk: 'M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-3.6 13.9l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1l-5.2 2.2v4.7h2v-3.4l1.8-.7-1.6 8.1-4.9-1-.4 2 7 1.4z',
  vol: 'M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z',
  play: 'M8 5v14l11-7z', pause: 'M6 19h4V5H6v14zm8-14v14h4V5h-4z',
  backspace: 'M22 3H7c-.69 0-1.23.35-1.59.88L0 12l5.41 8.11c.36.53.9.89 1.59.89h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-3 12.59L17.59 17 14 13.41 10.41 17 9 15.59 12.59 12 9 8.41 10.41 7 14 10.59 17.59 7 19 8.41 15.41 12 19 15.59z',
  heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  heartO: 'M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z',
  chat: 'M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z',
  eye: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z',
  mic: 'M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z',
  history: 'M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z',
  share: 'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z',
  smartDisplay: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM9.5 16.5v-9l7 4.5-7 4.5z',
  back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
  bookmark: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z',
  bookmarkO: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z',
  subs: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM4 12h4v2H4v-2zm10 6H4v-2h10v2zm6 0h-4v-2h4v2zm0-4H10v-2h10v2z',
  audio: 'M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z',
  speed: 'M20.38 8.57l-1.23 1.85a8 8 0 0 1-.22 7.58H5.07A8 8 0 0 1 15.58 6.85l1.85-1.23A10 10 0 0 0 3.35 19a2 2 0 0 0 1.72 1h13.85a2 2 0 0 0 1.74-1 10 10 0 0 0-.27-10.44zm-9.79 6.84a2 2 0 0 0 2.83 0l5.66-8.49-8.49 5.66a2 2 0 0 0 0 2.83z',
  pip: 'M19 11h-8v6h8v-6zm4 8V4.98C23 3.88 22.1 3 21 3H3c-1.1 0-2 .88-2 1.98V19c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2zm-2 .02H3V4.97h18v14.05z',
  airplay: 'M6 22h12l-6-6zM21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4v-2H3V5h18v12h-4v2h4c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z',
  full: 'M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z',
  rew: 'M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z',
  fwd: 'M12 5V1l5 5-5 5V7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6h2c0 4.42-3.58 8-8 8s-8-3.58-8-8 3.58-8 8-8z',
  download: 'M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z',
  gear: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z',
  cast: 'M21 3H3c-1.1 0-2 .9-2 2v3h2V5h18v14h-7v2h7c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM1 18v3h3c0-1.66-1.34-3-3-3zm0-4v2c2.76 0 5 2.24 5 5h2c0-3.87-3.13-7-7-7zm0-4v2c4.97 0 9 4.03 9 9h2c0-6.08-4.93-11-11-11z',
  stop: 'M6 6h12v12H6z',
  close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  check: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  chevR: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
  eyeoff: 'M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z',
  link: 'M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z',
  folder: 'M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z',
  eyeOff: 'M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46A11.804 11.804 0 0 0 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z',
  info: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
  ffwd: 'M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z', next: 'M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z',
  playC: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z',
  group: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  sync: 'M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z',
  palette: 'M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
  ext: 'M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7 1.49 0 2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5a2.5 2.5 0 0 0 0-5z',
  del: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
  movie: 'M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z',
  flag: 'M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z',
  aspect: 'M19 12h-2v3h-3v2h5v-5zM7 9h3V7H5v5h2V9zm14-6H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16.01H3V4.99h18v14.02z',
  phone: 'M15.5 1h-8A2.5 2.5 0 0 0 5 3.5v17A2.5 2.5 0 0 0 7.5 23h8a2.5 2.5 0 0 0 2.5-2.5v-17A2.5 2.5 0 0 0 15.5 1zm-4 21c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5-4H7V4h9v14z',
  open: 'M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z',
  lock: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z',
  unlock: 'M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H6V10h12v10z',
  replay: 'M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z',
  remove: 'M7 11v2h10v-2H7zm5-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z',
  checkC: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
  volOn: 'M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z',
  volOff: 'M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a9 9 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z',
  prevT: 'M6 6h2v12H6zm3.5 6l8.5 6V6z',
  logout: 'M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z',
  bell: 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z',
  sort: 'M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z',
  cal: 'M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z',
  srcs: 'M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z',
  lang: 'M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0 0 14.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z',
};
const ic = (name, extra = '') => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" ${extra}><path d="${P[name]}"/></svg>`;
/** Play and pause in the middle of the player: the six diamonds of Lumio's mark, which line up as the two bars of pause. */
const PLAY_SIGN = [[12.5, 12.5, 16.6, 15], [12.5, 24, 16.6, 24], [12.5, 35.5, 16.6, 33], [24, 18.25, 31.4, 15], [24, 29.75, 31.4, 33], [35.5, 24, 31.4, 24]];   // each square's place as play (x, y), then as pause
const playSign = () => `<svg class="p-sign" viewBox="0 0 48 48" aria-hidden="true">${PLAY_SIGN.map(([dx, dy, bx, by], i) => `<rect x="-3.9" y="-3.9" width="7.8" height="7.8" rx=".9" style="--dx:${dx}px;--dy:${dy}px;--bx:${bx}px;--by:${by}px;--n:${i}"/>`).join('')}</svg>`;
const ic10 = name => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${P[name]}"/><text x="12" y="16.3" text-anchor="middle" font-size="6.5" font-weight="700" fill="currentColor">10</text></svg>`;

// ============================================================================ storage
// ============================================================================ account data (shared with the Android app)
// One Lumio account works on the phone app, the Fold and this website: data is kept in the app's own format
// (profiles, settings.<id>, library.<id>, scene_filters.<id>) and synced through Supabase.
const SB_URL = 'https://rdkkkoypfkwjzceswhrq.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJka2trb3lwZmt3anpjZXN3aHJxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI3ODc5NzEsImV4cCI6MjEwODM2Mzk3MX0.DUKI8PK7UjBqj7q9qmSqZd-3IXtLi5NMW7m0YkfJzC4';
const raw = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};
const jparse = (str, d) => { try { return str == null ? d : JSON.parse(str); } catch { return d; } };
let SESSION = raw.get('lumio.session', null);   // { access, refresh, expires, uid, email }
let CD = {};                                      // account data: key → JSON string (same keys as the app)
const MAIN = 'main';
let PROFILE_ID = MAIN;
const kS = id => id === MAIN ? 'settings' : 'settings.' + id;
const kL = id => id === MAIN ? 'library' : 'library.' + id;
const kF = id => id === MAIN ? 'scene_filters' : 'scene_filters.' + id;
const cacheKey = () => 'lumio.cd.' + (SESSION?.uid || 'local');

// ---- profiles
const normProfile = p => ({ id: p.id, name: p.name || '', avatar: p.avatar || 'a:rocket', avatarUrl: p.avatarUrl || null, pinHash: p.pinHash || null, shareAddons: p.shareAddons !== false });
function profiles() {
  const list = jparse(CD.profiles, null);
  return Array.isArray(list) && list.length ? list.map(normProfile) : [normProfile({ id: MAIN, name: 'Me' })];
}
function saveProfiles(list) {
  CD.profiles = JSON.stringify(list.map(p => { const o = { id: p.id, name: p.name, avatar: p.avatar, shareAddons: p.shareAddons }; if (p.avatarUrl) o.avatarUrl = p.avatarUrl; if (p.pinHash) o.pinHash = p.pinHash; return o; }));
  dataChanged();
}
const activeProfile = () => profiles().find(p => p.id === PROFILE_ID) || profiles()[0];
const sharingAddons = () => { const p = activeProfile(); return p.id !== MAIN && p.shareAddons; };

// ---- settings: app format ↔ web
const hexToLong = h => 0xFF000000 + parseInt(String(h).replace('#', '').slice(0, 6) || '7C5CFF', 16);
const longToHex = n => '#' + ((Number(n) >>> 0) & 0xFFFFFF).toString(16).padStart(6, '0').toUpperCase();
function rawSettings(id) { const v = jparse(CD[kS(id)], null); return v || (id === MAIN ? {} : rawSettings(MAIN)); }
const BUILT_IN_ADDONS_VERSION = 5;   // v5 added Popcorn Notes subtitles, since retired
/** Built in once ("Subtitles: Extended"), not any more: left out of every saved list. One you added yourself stays. */
const retiredAddon = a => !!a.builtIn && String(a.manifestUrl).includes('popcorn-notes.lsoares.workers.dev');
/** The old Classic look's olive custom colour (yellow-green) — switched once to Midnight (v4, same as the apps). */
function isOliveHex(h) { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  if (mx === mn || mx === 0) return false; const s = (mx - mn) / mx; let hue = mx === r ? (g - b) / (mx - mn) : mx === g ? 2 + (b - r) / (mx - mn) : 4 + (r - g) / (mx - mn); hue = (hue * 60 + 360) % 360;
  return hue >= 50 && hue <= 90 && s > .25; }
function fromApp(a) {
  const ver = a.builtInAddonsVersion || 0;
  let addons = Array.isArray(a.addons) ? a.addons.filter(x => !retiredAddon(x)).map(x => ({ url: x.manifestUrl, name: x.name, resources: x.resources || [], builtIn: !!x.builtIn,
      enabled: x.enabled !== false, configurable: !!x.configurable, version: x.version || '', description: x.description || null, logo: x.logo || null }))
    : (ver ? [] : BUILT_IN_ADDONS.slice());
  // v2 (same as the apps): OpenSubtitles built in, and Arabic subtitles by default
  if (ver < BUILT_IN_ADDONS_VERSION && Array.isArray(a.addons)) addons = [...BUILT_IN_ADDONS.filter(b => !addons.some(x => x.url === b.url)), ...addons];
  const subLang = ver < 2 && (a.subtitleLanguage || 'en') === 'en' ? 'ar' : (a.subtitleLanguage || 'ar');
  // v3: Midnight is Lumio's icon colour (the old default was Classic olive)
  const iconColor = ver < 3 && (a.iconColor || 'classic') === 'classic' ? 'midnight' : a.iconColor;
  return {
    tmdbKey: a.tmdbKey || '', region: a.region || 'US',
    accent: ver < 4 && a.accentPreset === 'custom' && isOliveHex(longToHex(a.customAccent ?? 0xFF7C5CFF)) ? 'midnight' : (a.accentPreset || 'lumio'), customAccent: longToHex(a.customAccent ?? 0xFF7C5CFF), amoled: !!a.amoled, neonGlow: !!a.neonGlow,
    titleColor: a.titleColor || 'white', arabicFont: arFontKey(a.arabicFont), englishFont: enFontKey(a.englishFont), subFont: a.subtitleFont || 'standard', iconColor: iconColor || 'midnight',
    bgTheme: a.bgTheme || 'dark', antiSpoiler: !!a.antiSpoiler, navStyle: a.navStyle === 'compact' || a.navStyle === 'adaptive' ? 'compact' : 'standard', navLabels: a.navLabels !== false, soccerTab: a.soccerTab !== false, diwaniyaTab: a.diwaniyaTab !== false,
    dwHidden: Array.isArray(a.dwHidden) ? a.dwHidden.filter(x => typeof x === 'string') : [],
    intro: a.introAnimation !== false, introSound: a.introSound !== false,
    skipIntro: (a.skipIntro || 'BUTTON').toLowerCase(), skipRecap: (a.skipRecap || 'BUTTON').toLowerCase(), skipCredits: (a.skipCredits || 'BUTTON').toLowerCase(),
    skipNudity: !!a.skipNudity, subLang, trailers: a.trailerPreviews || 'sound', subScale: a.subtitleScale ?? 1, subBg: a.subtitleBackground ?? true, subColor: a.subtitleColor || 'white', subRaise: +a.subtitleRaise || 0,
    autoNext: a.autoPlayNext ?? true, lang: a.language || raw.get('lumio.deviceLang', 'en'),
    teams: Array.isArray(a.followedTeams) ? a.followedTeams : [], alerts: Array.isArray(a.matchAlerts) ? a.matchAlerts.filter(x => x && x.id) : [], favLeagues: Array.isArray(a.favLeagues) ? a.favLeagues.filter(x => typeof x === 'string') : [],
    iptv: Array.isArray(a.iptvSources) ? a.iptvSources : [], favs: Array.isArray(a.favChannels) ? a.favChannels : [], recents: Array.isArray(a.recentChannels) ? a.recentChannels : [],
    recentSearches: Array.isArray(a.recentSearches) ? a.recentSearches.filter(x => x && typeof x.q === 'string') : [],
    addons,
  };
}
function toApp(w, base) {
  return Object.assign({}, base, {
    tmdbKey: w.tmdbKey, region: w.region, accentPreset: w.accent, customAccent: hexToLong(w.customAccent), amoled: !!w.amoled, neonGlow: !!w.neonGlow,
    titleColor: w.titleColor || 'white', arabicFont: arFontKey(w.arabicFont), englishFont: enFontKey(w.englishFont), subtitleFont: w.subFont || 'standard', iconColor: w.iconColor || 'midnight',
    bgTheme: w.bgTheme || 'dark', antiSpoiler: !!w.antiSpoiler, navStyle: w.navStyle === 'compact' ? 'compact' : (base && base.navStyle === 'adaptive' ? 'adaptive' : 'standard'), navLabels: w.navLabels !== false, soccerTab: w.soccerTab !== false, diwaniyaTab: w.diwaniyaTab !== false, dwHidden: Array.isArray(w.dwHidden) ? w.dwHidden : (base?.dwHidden || []),
    introAnimation: w.intro !== false, introSound: w.introSound !== false,
    skipIntro: w.skipIntro.toUpperCase(), skipRecap: w.skipRecap.toUpperCase(), skipCredits: w.skipCredits.toUpperCase(), skipNudity: !!w.skipNudity,
    subtitleLanguage: w.subLang, trailerPreviews: w.trailers || 'sound', subtitleScale: w.subScale, subtitleBackground: w.subBg, subtitleColor: w.subColor || 'white', subtitleRaise: w.subRaise || 0, autoPlayNext: w.autoNext, language: w.lang,
    iptvSources: w.iptv || [], favChannels: w.favs || [], recentChannels: w.recents || [],
    recentSearches: Array.isArray(w.recentSearches) ? w.recentSearches : (base?.recentSearches || []),
    followedTeams: Array.isArray(w.teams) ? w.teams : (base?.followedTeams || []),
    matchAlerts: Array.isArray(w.alerts) ? w.alerts : (base?.matchAlerts || []),
    favLeagues: Array.isArray(w.favLeagues) ? w.favLeagues : (base?.favLeagues || []),
    addons: w.addons.map(x => ({ manifestUrl: x.url, name: x.name, resources: x.resources || [], builtIn: !!x.builtIn,
      enabled: x.enabled !== false, configurable: !!x.configurable, version: x.version || '', description: x.description || null, logo: x.logo || null })),
    builtInAddonsVersion: Math.max(base.builtInAddonsVersion || 0, BUILT_IN_ADDONS_VERSION),
  });
}
// ---- library entries: app format ↔ web
const fromEntry = e => ({ type: e.type, id: e.tmdbId, title: e.title || '', poster: e.posterPath || null, backdrop: e.backdropPath || null, watch: !!e.inWatchlist,
  pos: e.positionMs || 0, dur: e.durationMs || 0, season: e.season ?? null, episode: e.episode ?? null, url: e.lastStreamUrl || null, imdb: e.imdbId || null,
  addon: e.addonName || null, watched: !!e.watched, pin: e.pinHash || null, updatedAt: e.updatedAt || 0, eps: Array.isArray(e.watchedEps) ? e.watchedEps : [], newEp: !!e.newEpisode, noUp: !!e.hideUpcoming, gone: !!e.removed, next: !!e.upNext });
const toEntry = x => ({ tmdbId: x.id, type: x.type, title: x.title || '', posterPath: x.poster || null, backdropPath: x.backdrop || null, inWatchlist: !!x.watch,
  positionMs: Math.round(x.pos || 0), durationMs: Math.round(x.dur || 0), season: x.season ?? null, episode: x.episode ?? null,
  lastStreamUrl: x.url && !String(x.url).startsWith('blob:') ? x.url : null, imdbId: x.imdb || null, addonName: x.addon || null,
  watched: !!x.watched, pinHash: x.pin || null, updatedAt: x.updatedAt || Date.now(), watchedEps: x.eps || [], newEpisode: !!x.newEp, hideUpcoming: !!x.noUp, removed: !!x.gone, upNext: !!x.next });

const DEFAULT_SETTINGS = fromApp({});
let S, LIB, GONE = [];
function loadProfileData() {
  S = fromApp(rawSettings(PROFILE_ID));
  if (sharingAddons()) S.addons = fromApp(rawSettings(MAIN)).addons;
  // titles removed from the library stay as "removed" (kept apart, never shown) so other devices' old copies can't bring them back
  const all = jparse(CD[kL(PROFILE_ID)], []).map(fromEntry);
  LIB = all.filter(e => !e.gone); GONE = all.filter(e => e.gone);
}
const saveSettings = () => {
  const base = rawSettings(PROFILE_ID);
  const next = toApp(S, base);
  if (sharingAddons()) {   // addon changes belong to the main profile
    const main = rawSettings(MAIN);
    CD[kS(MAIN)] = JSON.stringify(Object.assign({}, main, { addons: next.addons, builtInAddonsVersion: Math.max(main.builtInAddonsVersion || 0, 1) }));
    if ('addons' in base) next.addons = base.addons; else delete next.addons;
  }
  CD[kS(PROFILE_ID)] = JSON.stringify(next);
  dataChanged(); applyTheme(); applyLang();
};
/* library limit: begin */
/** The library as it's kept (newest first; the apps' LibraryRules.keep): 1000 titles. Past the newest 100 a title lets go of
 *  its last stream link (long, and dead by then), so three full profiles still fit in the 2 MB an account can hold. */
const keepLib = list => list.slice(0, 1000).map((e, i) => i < 100 || !e.lastStreamUrl ? e : Object.assign({}, e, { lastStreamUrl: null }));
/* library limit: end */
const saveLib = () => { CD[kL(PROFILE_ID)] = JSON.stringify(keepLib([...LIB, ...GONE].map(toEntry))); dataChanged(); };
// Scene filters (only thing still read through `store`)
const store = {
  get(k, d) {
    if (k !== 'filters') return d;
    const out = {};
    for (const [key, list] of Object.entries(jparse(CD[kF(PROFILE_ID)], {}))) out[key] = list.map(x => ({ kind: x.kind || 'nudity', start: x.startMs, end: x.endMs, source: x.source || '' }));
    return out;
  },
  set(k, v) {
    if (k !== 'filters') return;
    const out = {};
    for (const [key, list] of Object.entries(v)) out[key] = list.map(x => ({ kind: x.kind, startMs: Math.round(x.start), endMs: Math.round(x.end), source: x.source || '' }));
    CD[kF(PROFILE_ID)] = JSON.stringify(out); dataChanged();
  },
};

// ---- Supabase auth + sync
let pushTimer = null, lastPushed = '';
function dataChanged() { raw.set(cacheKey(), CD); clearTimeout(pushTimer); pushTimer = setTimeout(() => cloudPush(), 2000); }
function friendlyAuth(m) {
  if (/Invalid login credentials/i.test(m)) return 'Wrong email or password';
  if (/already (been )?registered/i.test(m)) return 'An account with this email already exists. Sign in instead.';
  if (/Email not confirmed/i.test(m)) return 'Please confirm your email first (check your inbox).';
  if (/Password should be/i.test(m)) return 'Password must be at least 8 characters';
  if (/rate limit/i.test(m)) return 'Too many attempts. Try again in a minute.';
  if (/Refresh Token/i.test(m)) return 'Your sign-in on this device ended. Sign out, then sign in again.';
  return m;
}
async function authCall(path, body, tok) {
  const r = await fetch(`${SB_URL}/auth/v1/${path}`, { method: 'POST', headers: Object.assign({ apikey: SB_KEY, 'Content-Type': 'application/json' }, tok ? { Authorization: 'Bearer ' + tok } : {}), body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(friendlyAuth(j.msg || j.error_description || j.message || j.error || 'HTTP ' + r.status));
  return j;
}
function saveSession(j) {
  SESSION = { access: j.access_token, refresh: j.refresh_token, expires: Date.now() + (j.expires_in || 3600) * 1000, uid: j.user?.id || SESSION?.uid, email: j.user?.email || SESSION?.email };
  raw.set('lumio.session', SESSION);
}
/* session helpers: begin */
/** Run [fn] once for any number of callers at the same time; they all get its result. */
function singleFlight(fn) { let p = null; return () => p || (p = Promise.resolve().then(fn).finally(() => { p = null; })); }
/** Another tab of this website refreshed the sign-in already: use its newer session instead of the used refresh token. */
function newerSession(mine, stored) { return stored && mine && stored.uid === mine.uid && stored.refresh && stored.refresh !== mine.refresh && (stored.expires || 0) >= (mine.expires || 0) ? stored : null; }
/* session helpers: end */
/**
 * A refresh token works once. Two refreshes at the same time (two syncs here, or two tabs) left one holding a used
 * token, and using it again ends the sign-in on the server ("Refresh Token Not Found"). So: one refresh at a time
 * across all tabs (Web Locks), and a tab first takes the session another tab already refreshed.
 */
const refreshSession = singleFlight(async () => {
  const run = async () => {
    const other = newerSession(SESSION, raw.get('lumio.session'));
    if (other) SESSION = other;
    if (Date.now() > SESSION.expires - 60000) saveSession(await authCall('token?grant_type=refresh_token', { refresh_token: SESSION.refresh }));
  };
  if (navigator.locks?.request) await navigator.locks.request('lumio-session-refresh', run); else await run();
});
async function sbToken() {
  if (!SESSION) throw new Error('Signed out');
  if (Date.now() > SESSION.expires - 60000) await refreshSession();
  return SESSION.access;
}
// Versioned sync (same rules as the phone app): each upload names the cloud version it was based on.
// If another device wrote in between, the upload is refused → merge both copies → try again. Nothing gets wiped.
let BASE = null, PULLED = false, syncChain = Promise.resolve();
const baseKey = () => 'lumio.base.' + (SESSION?.uid || '');
const pushedKey = () => 'lumio.pushed.' + (SESSION?.uid || '');
function loadSyncState() { BASE = raw.get(baseKey(), null); lastPushed = raw.get(pushedKey(), ''); PULLED = false; }
function rememberSynced(at, data, json = JSON.stringify(data)) {
  BASE = at; lastPushed = json;
  raw.set(baseKey(), BASE); raw.set(pushedKey(), lastPushed); raw.set('lumio.lastSync', Date.now());
}
const serial = fn => { const run = () => fn(); const p = syncChain.then(run, run); syncChain = p.catch(() => {}); return p; };
// Settings are combined setting by setting against the copy both sides last agreed on (same rules as the phone and TV
// apps): what only this browser changed stays, what only another device changed is taken, and when both changed the
// same setting the cloud's wins. Lists of named things (favourite channels, My List, playlists, add-ons, match
// reminders, followed teams) are combined item by item. It used to be "the cloud's copy wins", which undid a change
// made here whenever another device (a TV playing a film saves its place every few seconds) had uploaded meanwhile.
/* search history helpers: begin */
// Recent searches on the search page: newest first, the same search (any case or spacing) once, 20 kept, 10 shown.
// Same rules as the apps' SearchHistory; synced per profile (S.recentSearches), merged between devices by searchKey.
const searchTidy = (q) => String(q || '').trim().replace(/\s+/g, ' ');
const searchKey = (q) => searchTidy(q).toLowerCase();
function searchAdd(list, q, now) {
  const t = searchTidy(q);
  if (t.length < 2) return list || [];
  return [{ q: t, at: now }].concat((list || []).filter((x) => searchKey(x.q) !== searchKey(t))).slice(0, 20);
}
const searchRemove = (list, q) => (list || []).filter((x) => searchKey(x.q) !== searchKey(q));
const searchShown = (list) => (list || []).slice().sort((a, b) => b.at - a.at).slice(0, 10);
// while typing: past searches that start with it first, then ones that contain it; not the exact same text; 3
function searchMatching(list, typed) {
  const k = searchKey(typed);
  if (!k) return [];
  const others = searchShown(list).concat((list || []).slice().sort((a, b) => b.at - a.at).slice(10)).filter((x) => searchKey(x.q) !== k && searchKey(x.q).includes(k));
  return others.filter((x) => searchKey(x.q).startsWith(k)).concat(others.filter((x) => !searchKey(x.q).startsWith(k))).slice(0, 3);
}
/* search history helpers: end */
const SYNC_LIST_IDS = { favChannels: o => o.url, recentChannels: o => o.url, favVod: o => `${o.src}:${o.kind}:${o.id}`, iptvSources: o => o.id, matchAlerts: o => o.id, followedTeams: o => o.id, addons: o => o.manifestUrl, recentSearches: o => searchKey(o.q) };
const SYNC_DEVICE_FIELDS = ['layoutMode', 'layoutChosen', 'navPosition'];   // each device's own screen setup: passed through untouched
const canon = x => JSON.stringify(x, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).sort().reduce((o, key) => (o[key] = v[key], o), {}) : v);
const sameJson = (x, y) => canon(x) === canon(y);
function mergeSettingList(f, r, l, a) {
  const id = SYNC_LIST_IDS[f];
  const index = x => { const m = new Map(); for (const e of x || []) { const k = e && typeof e === 'object' ? id(e) : null; if (k != null && !m.has(k)) m.set(k, e); } return m; };
  const ri = index(r), li = index(l), ai = index(a), out = [];
  for (const [k, x] of ri) {
    const y = li.get(k), z = ai.get(k);
    if (y !== undefined) out.push(sameJson(y, z) ? x : sameJson(x, z) ? y : x);   // on both: whichever changed it (the cloud's if both did)
    else if (z === undefined) out.push(x);                                         // new on the other device
    // else: it was there, and this browser removed it → stays removed
  }
  const mine = [...li].filter(([k]) => !ri.has(k) && !ai.has(k)).map(([, e]) => e);   // new here (not something the other device removed)
  return f === 'recentChannels' || f === 'recentSearches' ? mine.concat(out) : out.concat(mine);
}
function pickSetting(f, rv, lv, av) {
  if (sameJson(lv, av)) return rv;            // not touched here → the other device's value
  if (sameJson(rv, av)) return lv;            // only changed here → keep ours
  if (sameJson(rv, lv)) return rv;
  const isArr = x => x === undefined || x === null || Array.isArray(x);
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  if (SYNC_LIST_IDS[f] && isArr(rv) && isArr(lv)) return mergeSettingList(f, rv || [], lv || [], Array.isArray(av) ? av : null);
  if ((isObj(rv) || isObj(lv)) && (rv == null || isObj(rv)) && (lv == null || isObj(lv))) {   // a table: entry by entry
    const ro = rv || {}, lo = lv || {}, ao = isObj(av) ? av : {}, m = {};
    for (const k of new Set(Object.keys(ro).concat(Object.keys(lo)))) {
      const x = ro[k], y = lo[k], z = ao[k];
      const v = sameJson(y, z) ? x : sameJson(x, z) ? y : (x !== undefined ? x : y);
      if (v !== undefined) m[k] = v;
    }
    return m;
  }
  return rv;                                   // a plain value both changed → the cloud's
}
/** @param agreed the settings both sides last agreed on (null = unknown: the cloud's copy wins, add-ons united) */
function mergeSettings(r, l, agreed) {
  const out = Object.assign({}, r);
  if (agreed) for (const f of new Set(Object.keys(r).concat(Object.keys(l), Object.keys(agreed)))) {
    if (SYNC_DEVICE_FIELDS.includes(f) || f === 'recentVod' || f === 'hiddenVod') continue;
    const v = pickSetting(f, r[f], l[f], agreed[f]);
    if (v === undefined) delete out[f]; else out[f] = v;
  }
  // provider "Recently watched": newest copy per title from either side, minus titles removed after they were watched
  const hid = Object.assign({}, r.hiddenVod || {});
  for (const [key, t] of Object.entries(l.hiddenVod || {})) hid[key] = Math.max(hid[key] || 0, t);
  if (Object.keys(hid).length || l.recentVod) {
    const vk = v => `${v.src}:${v.kind}:${v.id}`, m = new Map();
    for (const v of (r.recentVod || []).concat(l.recentVod || [])) { const c = m.get(vk(v)); if (!c || (v.at || 0) > (c.at || 0)) m.set(vk(v), v); }
    out.recentVod = [...m.values()].filter(v => (hid[vk(v)] ?? -1) < (v.at || 0)).sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, 30);
    out.hiddenVod = hid;
  }
  if (!agreed) {   // nothing agreed yet (first sync in this browser): keep every add-on from both sides
    const ra = Array.isArray(r.addons) ? r.addons : [], la = Array.isArray(l.addons) ? l.addons : [];
    const extra = la.filter(a => !ra.some(x => x.manifestUrl === a.manifestUrl));
    if (extra.length) out.addons = ra.concat(extra);
  }
  return out;
}
/** Profiles, one by one and field by field (a new name here and a new picture there both stay); same rules as settings, and
 *  as the apps' SyncMerge.profiles. Nothing agreed yet: the cloud's, plus the ones only this browser has. */
function mergeProfiles(r, l, agreed) {
  const by = x => new Map((x || []).map(p => [p.id, p])), ri = by(r), li = by(l), ai = agreed && by(agreed), out = [];
  if (!ai) return r.concat(l.filter(p => !ri.has(p.id)));
  for (const [id, x] of ri) {
    const y = li.get(id), z = ai.get(id);
    if (y) out.push(z ? pickSetting('profile', x, y, z) : x);
    else if (!z) out.push(x);                                  // new on the other device (else: deleted here)
  }
  return out.concat(l.filter(p => !ri.has(p.id) && !ai.has(p.id)));   // new here
}
function mergeCD(remote, local, agreed) {
  const out = Object.assign({}, remote);
  for (const [k, lv] of Object.entries(local)) {
    const rv = remote[k];
    if (rv == null) { out[k] = lv; continue; }
    try {
      if (k === 'profiles') {
        let base = null;
        try { if (agreed && agreed[k]) base = JSON.parse(agreed[k]); } catch { /* no usable agreed copy */ }
        out[k] = JSON.stringify(mergeProfiles(JSON.parse(rv), JSON.parse(lv), base));
      } else if (k.startsWith('library')) {
        const m = new Map();
        const eps = new Map();
        for (const e of JSON.parse(rv).concat(JSON.parse(lv))) { const id = e.type + '-' + e.tmdbId, c = m.get(id); eps.set(id, [...new Set([...(eps.get(id) || []), ...(e.watchedEps || [])])]); if (!c || (e.updatedAt || 0) > (c.updatedAt || 0)) m.set(id, e); }
        for (const [id, e] of m) if ((eps.get(id) || []).length) e.watchedEps = eps.get(id);
        out[k] = JSON.stringify(keepLib([...m.values()].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))));
      } else if (k.startsWith('scene_filters')) {
        const r = JSON.parse(rv), l = JSON.parse(lv), o = {};
        for (const key of new Set(Object.keys(r).concat(Object.keys(l)))) {
          const seen = new Set();
          o[key] = (r[key] || []).concat(l[key] || []).filter(x => { const id = x.startMs + ':' + x.endMs; if (seen.has(id)) return false; seen.add(id); return true; }).sort((a, b) => a.startMs - b.startMs);
        }
        out[k] = JSON.stringify(o);
      } else if (k.startsWith('settings')) {
        let base = null;
        try { if (agreed && agreed[k]) base = JSON.parse(agreed[k]); } catch { /* no usable agreed copy */ }
        const merged = JSON.stringify(mergeSettings(JSON.parse(rv), JSON.parse(lv), base));
        if (!sameJson(JSON.parse(merged), JSON.parse(rv))) out[k] = merged;
      }
    } catch { /* keep the cloud's copy */ }
  }
  return out;
}
async function fetchRow() {
  const t = await sbToken();
  const r = await fetch(`${SB_URL}/rest/v1/user_data?select=data,updated_at&user_id=eq.${SESSION.uid}`, { headers: { apikey: SB_KEY, Authorization: 'Bearer ' + t }, cache: 'no-store' });
  if (!r.ok) throw new Error('Sync failed');
  const row = (await r.json())[0];
  if (!row) return null;
  const data = {}; for (const [k, v] of Object.entries(row.data || {})) data[k] = typeof v === 'string' ? v : JSON.stringify(v);
  return { data, at: row.updated_at };
}
async function upload(data, at) {
  const t = await sbToken(), sent = JSON.stringify(data);   // [data] may change while it's on its way
  const payload = { data, updated_at: new Date().toISOString() };
  if (!at) payload.user_id = SESSION.uid;
  const body = JSON.stringify(payload);
  const url = at ? `${SB_URL}/rest/v1/user_data?user_id=eq.${SESSION.uid}&updated_at=eq.${encodeURIComponent(at)}&select=updated_at`
                 : `${SB_URL}/rest/v1/user_data?select=updated_at`;
  const r = await fetch(url, { method: at ? 'PATCH' : 'POST', keepalive: body.length < 60000,
    headers: { apikey: SB_KEY, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json', Prefer: 'return=representation' }, body });
  if (r.status === 409) return false;
  if (!r.ok) throw new Error('Sync failed');
  const j = await r.json();
  if (!j.length) return false;           // another device wrote first
  rememberSynced(j[0].updated_at, data, sent);
  return true;
}
/** Returns true when the account has data (callers then refresh the screen). */
async function cloudPullNow(combine) {
  for (let i = 0; i < 4; i++) {
    const row = await fetchRow();
    const changed = JSON.stringify(CD) !== lastPushed;
    PULLED = true;
    if (!row || !Object.keys(row.data).length) {
      if (!Object.keys(CD).length) return false;   // nothing anywhere: never upload a blank starter profile
      if (await upload(CD, row?.at)) return true;
      continue;
    }
    let up = null;
    if (!combine && row.at === BASE) { if (changed) up = CD; }                 // only this browser changed
    else if (!combine && BASE && !changed) CD = row.data;                      // only other devices changed
    else {                                                                     // both: combine
      let agreed = null;
      try { if (!combine && BASE && lastPushed) agreed = JSON.parse(lastPushed); } catch { /* treat as a first sync */ }
      CD = mergeCD(row.data, CD, agreed); if (JSON.stringify(CD) !== JSON.stringify(row.data)) up = CD;
    }
    raw.set(cacheKey(), CD);
    if (!up) { rememberSynced(row.at, CD); return true; }
    if (await upload(up, row.at)) return true;
  }
  throw new Error('Sync conflict');
}
async function cloudPushNow(force) {
  if (!SESSION) return;
  if (!PULLED || !BASE) { const b = JSON.stringify(CD); await cloudPullNow(); if (JSON.stringify(CD) !== b) applyCloudChanges(); return; }   // never upload before seeing the cloud
  if (!force && JSON.stringify(CD) === lastPushed) return;
  if (!(await upload(CD, BASE))) { await cloudPullNow(); applyCloudChanges(); }
}
const cloudPull = () => serial(cloudPullNow);
const cloudPush = force => serial(() => cloudPushNow(force)).catch(() => { /* offline: retried on the next change */ });
const libEntry = (type, id) => LIB.find(e => e.type === type && e.id === id);
function updateLib(type, id, fn) {
  const i = LIB.findIndex(e => e.type === type && e.id === id);
  const cur = i >= 0 ? LIB[i] : null;
  const next = fn(cur);
  if (next) { const g = GONE.findIndex(e => e.type === type && e.id === id); if (g >= 0) GONE.splice(g, 1); }   // watched again: back as new
  if (i >= 0) LIB.splice(i, 1);
  if (next) LIB.unshift(Object.assign(next, { updatedAt: Date.now() }));
  saveLib();
}
/* up-next helpers: begin */
const isContinue = e => e && ((e.pos > 30000 && e.dur > 0 && e.pos / e.dur < .95) || e.next || e.newEp);   // next: the episode after one you finished; newEp: a new episode of a show you'd caught up on
const resuming = e => e && e.pos > 30000 && e.dur > 0 && e.pos / e.dur < .95;
/** After an episode you finished: on to [n] (when it's out), from its start — same as the apps. No n: stays where it is. */
const onToNext = (e, n) => n && n.released ? Object.assign(e, { season: n.season, episode: n.episode, pos: 0, dur: 0, url: null, next: true }) : Object.assign(e, { next: false });
/* up-next helpers: end */
const progressOf = e => e && e.dur > 0 ? Math.min(1, e.pos / e.dur) : 0;

/** The Lumio icon (gradient square + play mark) in one of the Appearance colours, as a PNG data URL. */
/** The app icon in any colour: a soft pool of light on the icon colour + the Nuqta mark (icons/mark.png). */
const MARK_IMG = new Image();
MARK_IMG.onload = () => { applyTheme(); if (document.querySelector('.ap-icons')) appearanceView(); document.querySelectorAll('.lmark').forEach(i => { i.src = iconURL((typeof S !== 'undefined' && S && S.iconColor) || 'midnight', 128); }); };
MARK_IMG.src = 'icons/mark.png?v=nuqta';
function mixHex(a, b, t) {
  const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16));
  return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
// the mark in each icon colour (tools/brand/brand.py); every icon is black, only the dots change
const MARKS = Object.fromEntries(ICONS.map(([k]) => { const im = new Image(); im.onload = () => { if (document.querySelector('.ap-icons')) appearanceView(); }; im.src = `icons/mark-${k}.png?v=dots1`; return [k, im]; }));
function iconURL(key, size = 180) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'), gr = g.createRadialGradient(size / 2, size * 0.42, 0, size / 2, size * 0.42, size * 0.8);
  gr.addColorStop(0, mixHex('#3A3A46', '#0B0B0F', 0.45)); gr.addColorStop(0.6, '#0B0B0F'); gr.addColorStop(1, mixHex('#0B0B0F', '#000000', 0.55));
  g.fillStyle = gr; g.fillRect(0, 0, size, size);
  const m = MARKS[key] && MARKS[key].complete && MARKS[key].naturalWidth ? MARKS[key] : MARK_IMG;
  if (m.complete && m.naturalWidth) g.drawImage(m, 0, 0, size, size);
  return c.toDataURL('image/png');
}
const titleHex = () => { const t = TITLES.find(x => x[0] === S.titleColor) || TITLES[0]; return t[2] || getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#FFFFFF'; };
// text on the theme colour: white, or near-black when white would be hard to read (Gold, Sunset, Emerald…)
const inkOn = hex => { const c = parseInt(String(hex || '').replace('#', '').slice(0, 6), 16) || 0;
  const [r, g, b] = [16, 8, 0].map(s => { const v = (c >> s & 255) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
  return .2126 * r + .7152 * g + .0722 * b > .2 ? '#111114' : '#fff'; };
/** With Lumio's own colours, a thing keeps its own colour ([own]); with another theme colour, that colour. */
const themed = own => S.accent === 'lumio' ? own : (getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || own);
/**
 * A title's own colour: the most present lively hue of its poster, made bright enough to light a button (the same
 * as the apps' ArtTint). Resolves to null when the poster is all grey or can't be read.
 */
const ARTTINT = new Map();
function artTint(posterPath) {
  if (!posterPath) return Promise.resolve(null);
  if (!ARTTINT.has(posterPath)) ARTTINT.set(posterPath, new Promise(ok => {
    const im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = () => { try {
      const cv = document.createElement('canvas'); cv.width = 24; cv.height = 36;
      const g = cv.getContext('2d'); g.drawImage(im, 0, 0, 24, 36); const d = g.getImageData(0, 0, 24, 36).data;
      const W = new Array(12).fill(0), R = W.slice(), G = W.slice(), B = W.slice();
      const hue = (r, gg, b, mx, mn) => { const dd = mx - mn; if (!dd) return 0; let h = (mx === r ? ((gg - b) / dd) % 6 : mx === gg ? (b - r) / dd + 2 : (r - gg) / dd + 4) * 60; return h < 0 ? h + 360 : h; };
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i] / 255, gg = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), sat = mx ? (mx - mn) / mx : 0;
        if (sat < .35 || mx < .3) continue;
        const k = Math.min(11, Math.floor(hue(r, gg, b, mx, mn) / 30)), w = sat * mx;
        W[k] += w; R[k] += r * w; G[k] += gg * w; B[k] += b * w;
      }
      const k = W.indexOf(Math.max(...W));
      if (W[k] < (d.length / 4) * .02) return ok(null);
      const r = R[k] / W[k], gg = G[k] / W[k], b = B[k] / W[k], mx = Math.max(r, gg, b), mn = Math.min(r, gg, b);
      const h = hue(r, gg, b, mx, mn), sat = Math.max(.55, (mx - mn) / mx), c = sat, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = 1 - c;
      const [fr, fg, fb] = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][Math.min(5, Math.floor(h / 60))];
      ok('#' + [fr, fg, fb].map(v => Math.round((v + m) * 255).toString(16).padStart(2, '0')).join(''));
    } catch { ok(null); } };
    im.onerror = () => ok(null); im.src = `https://image.tmdb.org/t/p/w92${posterPath}`;
  }));
  return ARTTINT.get(posterPath);
}
/**
 * Play / Resume, as everywhere in the apps: a pill lit in [tint] (the title's colour, or the theme colour), a dark
 * play disc with how far you are drawn round it ([progress] 0..1), the label, a [sub] line ("S1 · E1", "52:10") and,
 * when resuming, [left] in a small pill ("70 min left"). [tag] 'a' with [href] for a link.
 */
function playPill({ label, sub = '', progress = null, left = '', tint = null, id = '', cls = '', tag = 'button', href = '', title = '' }) {
  const ring = progress != null && progress > 0 ? `<svg class="pp-ring" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18"/><circle cx="20" cy="20" r="18" pathLength="100" stroke-dasharray="${Math.max(2, Math.min(100, progress * 100)).toFixed(1)} 100"/></svg>` : '';
  const style = tint ? ` style="--pt:${tint};--pi:${inkOn(tint)}"` : '';
  const attrs = `${id ? ` id="${id}"` : ''} class="pp${cls ? ' ' + cls : ''}"${style}${title ? ` title="${esc(title)}"` : ''}`;
  const inner = `<span class="pp-disc">${ring}${ic('play')}</span><b class="pp-l">${esc(label)}</b>${sub ? `<small class="pp-s">${esc(sub)}</small>` : ''}${left ? `<em class="pp-left">${esc(left)}</em>` : ''}`;
  return tag === 'a' ? `<a${attrs} href="${href}">${inner}</a>` : `<button${attrs}>${inner}</button>`;
}
/** Lights a Play pill in the title's own colour once its poster has been looked at (the theme colour meanwhile). */
function tintPill(el, posterPath) {
  if (!el) return;
  artTint(posterPath).then(c => { if (!c || !el.isConnected) return; const t = themed(c); el.style.setProperty('--pt', t); el.style.setProperty('--pi', inkOn(t)); });
}
function applyTheme() {
  const a = ACCENTS.find(x => x[0] === S.accent);
  // Lumio (the default): each thing in its own colour; any other theme colour lights Play, progress and highlights
  document.documentElement.classList.toggle('original', S.accent === 'lumio');
  document.documentElement.style.setProperty('--accent', a ? a[2] : S.customAccent);
  document.documentElement.style.setProperty('--on-accent', inkOn(a ? a[2] : S.customAccent));
  document.documentElement.style.setProperty('--title', titleHex());
  const root = document.documentElement.classList;
  // the chosen Arabic and English fonts (Appearance); subtitles use their own choice, else the text font
  const fs = fontStacks(), subF = SUB_FONTS.find(f => f[0] === S.subFont);
  document.documentElement.style.setProperty('--font', fs.text);
  document.documentElement.style.setProperty('--display', fs.head);
  document.documentElement.style.setProperty('--subfont', subF && subF[2] ? `"Lumio F ${subF[2]}", ${fs.text}` : fs.text);
  root.toggle('ef-poster', enFontKey(S.englishFont) === 'poster');
  // App icon colour: browser tab icon + iPhone home-screen icon (for new "Add to Home Screen")
  if (S.iconColor && S.iconColor !== 'midnight') {
    for (const [rel, size] of [['icon', 64], ['apple-touch-icon', 180]]) {
      let l = document.querySelector(`link[rel="${rel}"]`); if (!l) { l = document.createElement('link'); l.rel = rel; document.head.appendChild(l); }
      l.href = iconURL(S.iconColor, size);
    }
  } else { const l = document.querySelector('link[rel="apple-touch-icon"]'); if (l) l.href = 'icons/apple-touch-icon.png'; document.querySelector('link[rel="icon"]')?.remove(); }
  document.documentElement.classList.toggle('amoled', !!S.amoled);
  // Neon glow (Appearance): Settings' icons, dots, title and preview frame glow; off = the calm look. Pure black keeps it off.
  document.documentElement.classList.toggle('glow', !!S.neonGlow && !S.amoled);
  // background theme (same list as the apps): page and card colours, and pools of light fixed behind the page.
  // Pure black (AMOLED) works with every background: pure black with no pools of light (a scene: its black version).
  const th = BG_THEMES.find(t => t[0] === bgThemeKey(S.bgTheme)) || BG_THEMES[0], am = S.amoled ? .75 : 1;
  const rs = document.documentElement.style;
  if (!S.amoled) { rs.setProperty('--bg', th[3]); rs.setProperty('--s1', th[4]); rs.setProperty('--s2', th[5]); }
  else ['--bg', '--s1', '--s2'].forEach(v => rs.removeProperty(v));
  rs.setProperty('--glows', th[6].length && !S.amoled ? th[6].map(([c, x, y, r, a0]) => { const a = a0 * am;
    const col = c === 'accent' ? `color-mix(in srgb, var(--accent) ${Math.round(a * 100)}%, transparent)` : `${c}${Math.round(a * 255).toString(16).padStart(2, '0')}`;
    return `radial-gradient(circle at ${x * 100}% ${y * 100}%, ${col}, transparent ${Math.round(r * 70)}%)`;
  }).join(', ') : 'none');
  document.documentElement.classList.toggle('bg-glass', th[0] === 'glass' && !S.amoled);
  // a scene: its picture fixed behind the page, at the window's shape (follows a phone turning)
  document.documentElement.classList.toggle('bg-scene', !!th[7]);
  if (th[7]) rs.setProperty('--scene', `url("${scenePath(th[0], matchMedia('(orientation: portrait)').matches, S.amoled)}")`);
  else rs.removeProperty('--scene');
  if (!applyTheme.turns) { applyTheme.turns = true; matchMedia('(orientation: portrait)').addEventListener?.('change', () => applyTheme()); }
  const bg = S.amoled ? '#000000' : th[3];
  document.querySelector('meta[name=theme-color]').setAttribute('content', bg);
  let cue = document.getElementById('cue-style');
  if (!cue) { cue = document.createElement('style'); cue.id = 'cue-style'; document.head.appendChild(cue); }
  cue.textContent = `::cue { font-size: ${Math.round(S.subScale * 100)}%; color: ${subHex()}; background: ${S.subBg === false ? 'transparent' : 'rgba(0,0,0,.6)'};${S.subBg === false ? ' text-shadow: 0 0 4px #000, 0 1px 3px #000;' : ''} }`;
}

/** The subtitles' colour (the apps' SubLook.color). */
const subHex = () => ({ yellow: '#FFE45C', cyan: '#8BE9FF', green: '#A6F58C' })[S.subColor] || '#ffffff';

// ============================================================================ language
/** Translate UI text to Arabic when chosen. Movie & show titles are never translated. */
const T = s => (S.lang === 'ar' && window.LUMIO_AR && window.LUMIO_AR[s]) || s;
function applyLang() {
  const ar = S.lang === 'ar';
  document.documentElement.lang = ar ? 'ar' : 'en';
  document.documentElement.dir = ar ? 'rtl' : 'ltr';
}

// ============================================================================ helpers
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const yearOf = x => (x.release_date || x.first_air_date || '').slice(0, 4);
const titleOf = x => x.title || x.name || '';
const fmt = ms => { const t = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = t % 60; return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`; };
const langName = c => { if (!c || c === 'und') return null; try { return new Intl.DisplayNames(['en'], { type: 'language' }).of(c) || c; } catch { return c; } };
let toastTimer;
/**
 * "Removed from …" with Undo for 6 seconds (a line along its bottom counts down). Undo puts the library entry back as
 * it was before ([was] = snap() taken before the change, progress included) and redraws the page.
 * TV: Undo is picked, so one OK undoes; an arrow goes back to where you were.
 */
const snap = (type, id) => { const e = libEntry(type, id); return e ? JSON.parse(JSON.stringify(e)) : null; };
let undoBox = null;
function undoToast(msg, type, id, was) {
  undoBox?.remove();
  const b = document.createElement('div'), back = document.activeElement;
  b.className = 'undo-toast'; b.setAttribute('role', 'status');
  b.innerHTML = `${ic('check')}<span>${esc(T(msg))}</span><button type="button">${ic('replay')}${esc(T('Undo'))}</button><i></i>`;
  document.body.appendChild(b); undoBox = b;
  const btn = $('button', b);
  let timer;
  const close = refocus => { clearTimeout(timer); document.removeEventListener('keydown', key, true); b.classList.add('out'); setTimeout(() => b.remove(), 250); if (undoBox === b) undoBox = null; if (refocus && back?.isConnected) back.focus(); };
  function key(e) { if (document.activeElement === btn && /^Arrow/.test(e.key)) { e.preventDefault(); e.stopPropagation(); close(true); } }
  btn.onclick = () => { if (was) updateLib(type, id, () => was); close(false); route(); };
  timer = setTimeout(() => close(!!window.LumioTV && document.activeElement === btn), 6000);
  if (window.LumioTV) { btn.focus(); document.addEventListener('keydown', key, true); }
}
/** "You're offline" at the top while there's no connection (Try again checks; it goes by itself when it's back). */
function offlineBar() {
  let bar = $('.off-bar');
  if (navigator.onLine !== false) { bar?.remove(); return; }
  if (bar) return;
  bar = document.createElement('div'); bar.className = 'off-bar'; bar.setAttribute('role', 'status');
  bar.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.64 7c-.45-.34-4.93-4-11.64-4-1.5 0-2.89.19-4.15.48L18.18 13.8 23.64 7zm-6.6 8.22L3.27 1.44 2 2.72l2.05 2.06C1.91 5.76.59 6.82.36 7l11.63 14.49.01.01.01-.01 3.9-4.86 3.32 3.32 1.27-1.27-3.46-3.46z"/></svg>
    <div><b>${T("You're offline")}</b><small>${T('Check your Wi-Fi or mobile data. Downloads still play.')}</small></div><button type="button">${T('Try again')}</button>`;
  $('button', bar).onclick = () => { if (navigator.onLine !== false) { bar.remove(); route(); } else { bar.classList.remove('shake'); void bar.offsetWidth; bar.classList.add('shake'); } };
  document.body.appendChild(bar);
}
addEventListener('offline', offlineBar);
addEventListener('online', () => { if ($('.off-bar')) { offlineBar(); route(); } });
if (navigator.onLine === false) setTimeout(offlineBar, 1500);
function toast(msg) { const t = $('#toast'); t.textContent = T(msg); t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200); }

async function getJSON(url, timeout = 15000) {
  // A busy server (429 "too many requests", 5xx) is asked again up to twice, after a short wait
  for (let attempt = 0; ; attempt++) {
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), timeout);
    try {
      // Lumio's own server (TMDB through tmdb-proxy) wants Lumio's public app key
      const r = await fetch(url, url.startsWith(SB_URL) ? { signal: ctl.signal, headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY } } : { signal: ctl.signal });
      if (r.ok) return await r.json();
      if ((r.status !== 429 && r.status < 500) || attempt >= 2) throw new Error('HTTP ' + r.status);
      const after = Number(r.headers.get('Retry-After')) * 1000;
      await new Promise(res => setTimeout(res, Math.min(3000, Math.max(300, after || 700 * 2 ** attempt))));
    } finally { clearTimeout(tm); }
  }
}
const cache = new Map();
/** Remembers v under k and lets go of the oldest past `max`: nothing kept for speed grows for as long as Lumio stays open. */
function keepNew(map, k, v, max) { map.delete(k); map.set(k, v); while (map.size > max) map.delete(map.keys().next().value); return v; }
/** Arabic: the story, tagline and biography in Arabic wherever TMDB has them (titles stay English, like the apps). */
const AR_FIELDS = ['overview', 'tagline', 'biography'], NO_TEXT = /\/(images|videos|release_dates|content_ratings|keywords|external_ids|watch\/providers)/;
function arText(en, ar) {
  if (Array.isArray(en)) {
    const by = new Map((Array.isArray(ar) ? ar : []).filter(x => x && x.id != null).map(x => [x.id, x]));
    return en.map((x, i) => arText(x, x && x.id != null ? by.get(x.id) : ar?.[i]));
  }
  if (en && typeof en === 'object') {
    for (const k of Object.keys(en)) {
      const v = ar?.[k];
      if (AR_FIELDS.includes(k) && typeof v === 'string' && v.trim()) en[k] = v;
      else if (en[k] && typeof en[k] === 'object') en[k] = arText(en[k], v);
    }
  }
  return en;
}
/**
 * Lumio's TMDB key, used when you haven't set your own: from Lumio's server (Supabase → TMDB_KEY, function tmdb-key), so
 * a new key works without a new website; kept for the next visit. Same as the apps' TmdbKey.
 */
const TMDBKEY = { now: (() => { try { const k = localStorage.getItem('lumio.tmdbKey') || ''; return /^[0-9a-f]{32}$/i.test(k) ? k : BUILT_IN_TMDB_KEY; } catch (e) { return BUILT_IN_TMDB_KEY; } })(), asking: null };
/** Asks the server for the key (at start, or after TMDB refused `failed`); true when there's now a different key. One question at a time. */
function refreshTmdbKey(failed = TMDBKEY.now) {
  if (TMDBKEY.now !== failed) return Promise.resolve(true);
  return TMDBKEY.asking || (TMDBKEY.asking = fetch(`${SB_URL}/functions/v1/tmdb-key`, { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null)
    .then(j => {
      const k = String((j && j.key) || '').trim();
      if (!/^[0-9a-f]{32}$/i.test(k) || k === TMDBKEY.now) return false;
      TMDBKEY.now = k; try { localStorage.setItem('lumio.tmdbKey', k); } catch (e) {}
      return true;
    }).finally(() => { TMDBKEY.asking = null; }));
}
/** A TMDB request made with `make(key)`; when TMDB refuses Lumio's key (it was changed), the new key is fetched and it's tried once more. */
/** Asking TMDB directly failed in a way Lumio's server can get round: refused key, busy/broken TMDB, or out of reach. Same as the apps. */
function throughLumio(e) {
  const m = /^HTTP (\d+)$/.exec((e && e.message) || ''); if (!m) return true;
  const code = +m[1]; return code === 401 || code === 403 || code === 429 || code >= 500;
}
let tmdbDirectOffUntil = 0;
/**
 * A TMDB request made with `make(key)`. When TMDB refuses Lumio's key, the newest key is fetched and it's tried again;
 * when that still fails (TMDB refusing or failing us from this network, or out of reach), `make(null)` goes through
 * Lumio's server, and for 10 minutes after that, straight there. Your own key (Settings) is always used as it is.
 */
async function withTmdbKey(make) {
  const own = (S.tmdbKey || '').trim(), key = own || TMDBKEY.now;
  if (!own && Date.now() < tmdbDirectOffUntil) return make(null);
  try { return await make(key); }
  catch (e) {
    if (own || !throughLumio(e)) throw e;
    if (e.message === 'HTTP 401' && await refreshTmdbKey(key)) {
      try { return await make(TMDBKEY.now); } catch (e2) { if (!throughLumio(e2)) throw e2; }
    }
    tmdbDirectOffUntil = Date.now() + 10 * 60e3;
    return make(null);
  }
}
const tmdb = path => withTmdbKey(key => tmdbWith(key, path));
refreshTmdbKey();   // Lumio's current key, so a changed key never stops the catalog
/** TMDB address for `path` with `key`; key null → through Lumio's server (tmdb-proxy adds Lumio's key). */
const tmdbUrl = (key, path) => key ? `https://api.themoviedb.org/3/${path}${path.includes('?') ? '&' : '?'}api_key=${key}`
  : `${SB_URL}/functions/v1/tmdb-proxy/3/${path}${path.includes('?') ? '&' : '?'}via=lumio`;
function tmdbWith(key, path) {
  const url = `${tmdbUrl(key, path)}&language=en-US`;
  const ar = S.lang === 'ar' && !NO_TEXT.test(path), ck = ar ? url + '#ar' : url;
  if (cache.has(ck)) return keepNew(cache, ck, cache.get(ck), 120);   // used again: now the newest
  const p = (ar
    ? Promise.all([getJSON(url), getJSON(url.replace('language=en-US', 'language=ar')).catch(() => null)]).then(([e, a]) => a ? arText(e, a) : e)
    : getJSON(url)).catch(e => { if (cache.get(ck) === p) cache.delete(ck); throw e; });
  return keepNew(cache, ck, p, 120);
}
const typed = (list, type) => (list || []).map(x => Object.assign(x, { media_type: x.media_type || type })).filter(x => x.media_type === 'movie' || x.media_type === 'tv');
/** The id addons are asked with: IMDb's, or "tmdb:N" when TMDB knows none (many new Arabic series; Aradeb takes both). Same as TmdbDetails.imdb in the app. */
const addonId = d => d.imdb_id || d.external_ids?.imdb_id || `tmdb:${d.id}`;
/** Arabic and Turkish titles opened so far, by the id add-ons are asked with: what getStreams needs besides that id. */
const REGIONAL = new Map();
const api = {
  trending: (type = 'all', win = 'week', page = 1) => tmdb(`trending/${type}/${win}?page=${page}`).then(r => typed(r.results, type)),
  list: (type, kind, page = 1) => tmdb(`${type}/${kind}?page=${page}`).then(r => typed(r.results, type)),
  search: q => tmdb(`search/multi?query=${encodeURIComponent(q)}&include_adult=false`).then(r => typed(r.results)),
  details: (type, id) => tmdb(`${type}/${id}?append_to_response=external_ids,credits,images,videos&include_image_language=ar,en,null&include_video_language=en,ar,null`).then(d => {
    d.imdb_id = addonId(d);
    if (d.original_language === 'ar' || d.original_language === 'tr') REGIONAL.set(d.imdb_id, { tmdb: d.id, turkish: d.original_language === 'tr', seasons: d.seasons || [] });
    return d;
  }),
  person: id => tmdb(`person/${id}?append_to_response=combined_credits`),
  everyone: id => tmdb(`tv/${id}/aggregate_credits`),   // a series' whole cast, the guests too
  season: (id, n) => tmdb(`tv/${id}/season/${n}`).then(r => r.episodes || []),
  collection: id => tmdb(`collection/${id}`),
  company: id => tmdb(`company/${id}`),
  /** Every film of these TMDB collections (a saga), de-duplicated. */
  async parts(ids, movies = []) {
    const all = (await Promise.all([...ids.map(id => api.collection(id).then(r => r.parts || []).catch(() => [])),
      ...movies.map(id => tmdb(`movie/${id}`).then(m => [m]).catch(() => []))])).flat();
    const seen = new Set(); const today = new Date().toISOString().slice(0, 10);
    return all.filter(x => x.release_date && x.release_date <= today && !seen.has(x.id) && seen.add(x.id)).map(x => Object.assign(x, { media_type: 'movie' }));
  },
  recs: (type, id) => tmdb(`${type}/${id}/recommendations`).then(r => typed(r.results, type)).catch(() => []),
  discover(type, query, sort, page) {
    const region = S.region || 'US';
    let extra = sort.startsWith('vote_average') && !query.includes('vote_count.gte') ? '&vote_count.gte=300' : '';
    if ((sort.startsWith('primary_release_date') || sort.startsWith('first_air_date')) && !query.includes('_date.lte')) extra += `&${type === 'movie' ? 'primary_release_date' : 'first_air_date'}.lte=${new Date().toISOString().slice(0, 10)}`;
    return tmdb(`discover/${type}?sort_by=${sort}&page=${page}${query.includes('watch_region=') ? '' : '&watch_region=' + region}&include_adult=false${extra}&${query}`).then(r => typed(r.results, type));
  },
};

// ---- Title logos & trailers (same picks as the phone and TV apps)
const GENRE_NAMES = { 28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy', 80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family',
  14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music', 9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi', 10770: 'TV Movie', 53: 'Thriller',
  10752: 'War', 37: 'Western', 10759: 'Action', 10762: 'Kids', 10763: 'News', 10764: 'Reality', 10765: 'Sci-Fi', 10766: 'Soap', 10767: 'Talk', 10768: 'War' };
const mainGenre = x => (x.genre_ids || []).map(g => GENRE_NAMES[g]).find(Boolean) || (x.genres || [])[0]?.name || null;
/** Best logo: app language first, then English, then language-free art; most liked first. */
function pickLogo(logos) {
  const want = S.lang === 'ar' ? 'ar' : 'en', rank = l => l.iso_639_1 === want ? 0 : l.iso_639_1 === 'en' ? 1 : !l.iso_639_1 ? 2 : 3;
  return (logos || []).filter(l => !/\.svg$/i.test(l.file_path)).sort((a, b) => rank(a) - rank(b) || (b.vote_average || 0) - (a.vote_average || 0))[0]?.file_path || null;
}
// Title logos, kept in this browser so a title shows its real name art straight away next time. Only real answers are
// kept: a failed lookup (no connection, TMDB busy) is asked again (once now, and on the next visit) instead of leaving
// the plain-text name in place.
const logoCache = new Map(), LOGO_KEY = 'lumio.logos.v1';
let logoStore = null;
const logoDisk = () => { if (!logoStore) { try { logoStore = JSON.parse(localStorage.getItem(LOGO_KEY) || '{}') || {}; } catch { logoStore = {}; } } return logoStore; };
let logoSaveT;
const logoSave = () => { clearTimeout(logoSaveT); logoSaveT = setTimeout(() => {
  try { const e = Object.entries(logoDisk()); if (e.length > 3000) logoStore = Object.fromEntries(e.sort((a, b) => b[1][1] - a[1][1]).slice(0, 2500)); localStorage.setItem(LOGO_KEY, JSON.stringify(logoStore)); } catch { }
}, 800); };
/** Already known: the path, '' = the title has none, undefined = not looked up yet (or kept too long). */
function knownLogo(type, id) {
  const v = logoDisk()[`${type}-${id}-${S.lang === 'ar' ? 'ar' : 'en'}`];
  return v && Date.now() - v[1] < (v[0] ? 21 : 3) * 864e5 ? v[0] : undefined;
}
function logoPath(type, id) {
  const k = `${type}-${id}-${S.lang === 'ar' ? 'ar' : 'en'}`, known = knownLogo(type, id);
  if (known !== undefined) return Promise.resolve(known || null);
  if (!logoCache.has(k)) {
    const ask = () => tmdb(`${type}/${id}/images?include_image_language=ar,en,null`).then(r => pickLogo(r.logos));
    logoCache.set(k, ask().catch(() => new Promise(res => setTimeout(res, 2000)).then(ask))
      .then(p => { logoDisk()[k] = [p || '', Date.now()]; logoSave(); return p; })
      .catch(() => { logoCache.delete(k); return null; }));
  }
  return logoCache.get(k);
}
/** Age rating (your region, else US / UK / …) and what the title contains, from TMDB — same rules as the apps. */
const AGE_RULES = [['Violence', ['violen', 'violên', 'gewalt', 'fight', 'brutal', 'murder', 'killing']], ['Blood & gore', ['gore', 'blood', 'sangue', 'sangre', 'gory', 'splatter', 'dismember']],
  ['Bad language', ['language', 'linguagem', 'lenguaje', 'profan', 'swear', 'coarse', 'obscen', 'crude']], ['Drugs', ['drug', 'droga', 'drogen', 'narcot', 'cocaine', 'heroin', 'marijuana', 'meth']],
  ['Sex', ['sex', 'sexo', 'erotic']], ['Nudity', ['nud', 'naked', 'nackt']], ['Alcohol & smoking', ['alcohol', 'álcool', 'drunk', 'smok', 'tobacco', 'tabaco']],
  ['Frightening scenes', ['horror', 'frighten', 'terror', 'medo', 'scary', 'disturbing', 'threat']], ['Self-harm', ['suicid', 'self-harm', 'self harm']]];
const ageCache = new Map();
function ageRating(type, id) {
  const k = `${type}-${id}-${S.region}`;
  if (!ageCache.has(k)) ageCache.set(k, (async () => {
    const certs = {}, notes = [];
    try {
      const r = await tmdb(type === 'tv' ? `tv/${id}/content_ratings` : `movie/${id}/release_dates`);
      for (const c of r.results || []) {
        if (type === 'tv') { if (c.rating && !certs[c.iso_3166_1]) certs[c.iso_3166_1] = c.rating; notes.push(...(c.descriptors || [])); }
        else for (const d of (c.release_dates || []).slice().sort((a, b) => (a.type === 3 ? 0 : 1) - (b.type === 3 ? 0 : 1))) { if (d.certification && !certs[c.iso_3166_1]) certs[c.iso_3166_1] = d.certification; notes.push(...(d.descriptors || [])); }
      }
    } catch { /* none */ }
    try { const kw = await tmdb(`${type}/${id}/keywords`); for (const x of kw.keywords || kw.results || []) notes.push(x.name); } catch { /* none */ }
    const raw = ([(S.region || 'US').toUpperCase(), 'US', 'GB', 'CA', 'AU', 'IE', 'DE', 'NL', 'FR'].map(c => certs[c]).find(Boolean) || Object.values(certs)[0] || '').trim();
    const label = /^\d{1,2}$/.test(raw) ? raw + '+' : raw, text = notes.map(n => String(n).toLowerCase());
    const adv = AGE_RULES.filter(([, ws]) => text.some(n => ws.some(w => n.includes(w)))).map(x => x[0]).slice(0, 6);
    return label || adv.length ? { label, adv } : null;
  })());
  return ageCache.get(k);
}
/** Official trailer → teaser → anything, on YouTube. */
function bestTrailer(videos) {
  const rank = v => ({ Trailer: 0, Teaser: 1 }[v.type] ?? 2) * 4 + (v.official ? 0 : 2) + (v.iso_639_1 === 'en' ? 0 : 1);
  return ((videos && videos.results) || []).filter(v => v.site === 'YouTube' && v.key).sort((a, b) => rank(a) - rank(b))[0]?.key || null;
}
/** The title's logo art, or its name in type when there's none (or the picture fails). */
const titleArt = (path, title, cls = '') => path
  ? `<img class="tlogo ${cls}" src="${IMG}w500${path}" alt="${esc(title)}" data-err="title" data-cls="${cls}">`
  : `<h1 class="tlogo-txt ${cls}">${esc(title)}</h1>`;
const metaLine = x => [T(x.media_type === 'tv' || x.first_air_date ? 'Series' : 'Movie'), mainGenre(x) && T(mainGenre(x)), yearOf(x)].filter(Boolean).join('  •  ');
/**
 * A trailer in the page (YouTube's privacy-friendly embed, no controls or suggestions), faded in once it really
 * plays. It reports back so the artwork can stay when a trailer can't be shown here.
 */
function mountTrailer(box, key, { muted = true, loop = false, controls = false, onPlay, onFail, onEnd, onSound } = {}) {
  const f = document.createElement('iframe');
  if (PLAYER.el) return { el: f, cmd() { }, setSound() { }, stop() { } };   // a movie is playing: no trailer starts behind it
  f.className = 'yt'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true');
  // Always starts muted: every browser lets a muted video play by itself, while Safari (iPhone and Mac) freezes a
  // trailer that tries to start with sound. The sound is turned on right after it starts moving, if the browser allows.
  f.src = (window.LumioTV ? LumioTV.trailer : u => u)(`https://www.youtube-nocookie.com/embed/${encodeURIComponent(key)}?autoplay=1&mute=1&controls=${controls ? 1 : 0}&rel=0&playsinline=1&modestbranding=1&iv_load_policy=3&disablekb=${controls ? 0 : 1}&fs=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}${loop ? '&loop=1&playlist=' + encodeURIComponent(key) : ''}`);
  let played = false, wantSound = !muted, soundAt = 0;
  const cmd = (func, args = []) => f.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
  const trySound = () => { soundAt = performance.now(); cmd('unMute'); cmd('setVolume', [100]); cmd('playVideo'); onSound && onSound(true); };
  const blocked = () => { soundAt = 0; wantSound = false; cmd('mute'); cmd('playVideo'); onSound && onSound(false); };
  const onMsg = e => {
    if (!f.isConnected) return removeEventListener('message', onMsg);
    if (e.source !== f.contentWindow) return;
    let d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch { return; }
    const state = d.event === 'onStateChange' ? d.info : d.event === 'infoDelivery' ? d.info?.playerState : undefined;
    const recent = soundAt && performance.now() - soundAt < 2500;
    if (d.event === 'onError') { removeEventListener('message', onMsg); f.remove(); onFail && onFail(); }
    else if (state === 1 && PLAYER.el) { removeEventListener('message', onMsg); f.remove(); return; }   // a movie started meanwhile
    else if (state === 1 && !played) { played = true; f.classList.add('on'); onPlay && onPlay(); if (wantSound) trySound(); }
    else if (state === 2 && recent) blocked();                                   // the browser paused it for having sound
    else if (state === 0) { f.classList.remove('on'); onEnd && onEnd(); }
    if (recent && d.event === 'infoDelivery' && d.info?.muted === true && performance.now() - soundAt > 1200) blocked();   // stayed muted
  };
  addEventListener('message', onMsg);
  f.onload = () => f.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*');
  box.appendChild(f);
  return { el: f, cmd, setSound: on => { wantSound = on; if (!played) return; if (on) trySound(); else { soundAt = 0; cmd('mute'); onSound && onSound(false); } },
    stop: () => { removeEventListener('message', onMsg); f.remove(); } };
}
/** Full-screen trailer with sound (Esc / Close). */
function trailerOverlay(key) {
  const bg = document.createElement('div'); bg.className = 'trailer-full';
  bg.innerHTML = `<div class="spinner"></div><button class="icon-btn tf-x" aria-label="${T('Close')}">${ic('close')}</button>`;
  document.body.appendChild(bg);
  const t = mountTrailer(bg, key, { muted: false, controls: true, onPlay: () => $('.spinner', bg)?.remove(), onEnd: () => bg.remove(),
    onFail: () => { $('.spinner', bg)?.remove(); bg.insertAdjacentHTML('beforeend', `<p class="tf-msg">${T("This trailer isn't available right now")}</p>`); } });
  $('.tf-x', bg).onclick = () => { t.stop(); bg.remove(); };
  bg.onclick = e => { if (e.target === bg) { t.stop(); bg.remove(); } };
}

// Streaming services: resolve real ids & logos for the region
let servicesReady = null;
function loadServices() {
  if (servicesReady) return servicesReady;
  servicesReady = Promise.all(['movie', 'tv'].map(t => tmdb(`watch/providers/${t}?watch_region=${S.region || 'US'}`).then(r => r.results || []).catch(() => [])))
    .then(([a, b]) => {
      const all = [...a, ...b];
      if (!all.length) return SERVICES;
      const match = (s, list) => list.filter(p => s.aliases.includes(String(p.provider_name).trim().toLowerCase()) || s.ids.split('|').includes(String(p.provider_id)));   // by name or TMDB id (renames)
      // Regional services (Shahid, OSN+) are always shown: outside their home region, browse that region's catalog
      const homes = [...new Set(SERVICES.filter(s => s.home && !match(s, all).length).map(s => s.home))];
      return Promise.all(homes.map(r => Promise.all(['movie', 'tv'].map(t => tmdb(`watch/providers/${t}?watch_region=${r}`).then(x => x.results || []).catch(() => [])))
        .then(([x, y]) => [r, [...x, ...y]]))).then(pairs => {
        const regional = Object.fromEntries(pairs);
        return SERVICES.map(s => {
          const m = match(s, all);
          if (m.length) return Object.assign({}, s, { ids: [...new Set(m.map(p => p.provider_id))].join('|'), logo: m[0].logo_path });
          if (!s.home) return null;
          const h = match(s, regional[s.home] || []);
          return Object.assign({}, s, { ids: h.length ? [...new Set(h.map(p => p.provider_id))].join('|') : s.ids, logo: h[0]?.logo_path || null, region: s.home });
        }).filter(Boolean);
      });
    });
  return servicesReady;
}

// Addons (Stremio protocol)
const addonBase = a => a.url.replace(/\/manifest\.json$/, '').replace(/\/$/, '');
const supports = (a, r) => a.enabled !== false && (!a.resources || !a.resources.length || a.resources.includes(r));
async function fetchManifest(url) {
  let clean = url.trim().replace(/^stremio:\/\//, 'https://');
  if (!clean.endsWith('manifest.json')) clean = clean.replace(/\/$/, '') + '/manifest.json';
  const m = await getJSON(clean);
  const resources = (m.resources || []).map(r => typeof r === 'string' ? r : r && r.name).filter(Boolean);
  const hint = k => !!(m.behaviorHints && m.behaviorHints[k]);
  return { url: clean, name: m.name || 'Addon', resources, enabled: true, configurable: hint('configurable') || hint('configurationRequired'),
    version: m.version || '', description: m.description || null, logo: m.logo || null };
}
const quality = s => { s = s.toUpperCase(); return /2160|4K|UHD/.test(s) ? '4K' : /1080/.test(s) ? '1080p' : /720/.test(s) ? '720p' : ''; };
/** IMAX version: a taller picture (1.90:1 instead of 2.39:1, some scenes full-frame), so it fills more of the screen. */
const imax = s => /\bIMAX\b/i.test(s);
// Screens closer to square (Fold inner display, iPad, a narrow window) gain the most picture from an IMAX version.
const squareScreen = () => Math.max(innerWidth, innerHeight) / Math.max(1, Math.min(innerWidth, innerHeight)) < 1.5;
const hdr = s => { s = s.toUpperCase(); return /DOLBY VISION|\bDV\b|DOVI/.test(s) ? 'Dolby Vision' : /HDR10\+/.test(s) ? 'HDR10+' : /HDR/.test(s) ? 'HDR' : ''; };
/**
 * Best stream first (same rules as the apps): the title's original sound — never a dubbed-only copy (Polish lektor,
 * Italian, French VFF, Latino …) — then instant (cached) streams, the sharpest picture, the best sound, the bigger file.
 */
const LANG_WORDS = { en: ['ENG', 'ENGLISH'], pl: ['PL', 'POL', 'POLISH', 'LEKTOR', 'NAPISY'], it: ['ITA', 'ITALIAN'], fr: ['FRENCH', 'TRUEFRENCH', 'VFF', 'VFQ', 'VF2', 'VFI', 'VF', 'FRE'],
  es: ['SPANISH', 'ESP', 'CASTELLANO', 'LATINO', 'LAT', 'SPA'], de: ['GERMAN', 'GER', 'DEUTSCH'], ru: ['RUS', 'RUSSIAN'], uk: ['UKR', 'UKRAINIAN'], pt: ['POR', 'PORTUGUESE', 'DUBLADO', 'PT-BR'],
  hi: ['HINDI', 'HIN'], ta: ['TAMIL', 'TAM'], te: ['TELUGU', 'TEL'], tr: ['TURKISH', 'TUR'], cs: ['CZ', 'CZECH'], hu: ['HUN', 'HUNGARIAN'], ar: ['ARABIC', 'ARA'], ja: ['JAP', 'JAPANESE', 'JPN'], ko: ['KOR', 'KOREAN'], zh: ['CHI', 'CHINESE', 'MANDARIN'] };
const FLAG_LANG = { '🇬🇧': 'en', '🇺🇸': 'en', '🇵🇱': 'pl', '🇮🇹': 'it', '🇫🇷': 'fr', '🇪🇸': 'es', '🇲🇽': 'es', '🇩🇪': 'de', '🇷🇺': 'ru', '🇺🇦': 'uk', '🇵🇹': 'pt', '🇧🇷': 'pt', '🇮🇳': 'hi', '🇹🇷': 'tr', '🇨🇿': 'cs', '🇭🇺': 'hu', '🇸🇦': 'ar', '🇪🇬': 'ar', '🇯🇵': 'ja', '🇰🇷': 'ko', '🇨🇳': 'zh', '🇹🇼': 'zh' };
// ---- what this browser can play: Apple's browsers (Safari, and every browser on iPhone/iPad) can't play MKV / AVI
/** The file type a source says it is: 'mkv', 'mp4', 'hls' or '' (doesn't say). */
function containerOf(s) {
  const path = String(s.url || '').split(/[?#]/)[0], all = `${s.file || ''} ${s.label || ''} ${s.details || ''}`;
  if (/\.m3u8$/i.test(path)) return 'hls';
  if (/\.(mkv|avi)$/i.test(path) || /\.(mkv|avi)\b/i.test(s.file || '')) return 'mkv';
  if (/\.(mp4|m4v|mov)$/i.test(path) || /\.(mp4|m4v|mov)\b/i.test(s.file || '')) return 'mp4';
  if (/\bMKV\b|\.MKV\b/i.test(all)) return 'mkv';
  if (/\bMP4\b|\.MP4\b/i.test(all)) return 'mp4';
  return '';
}
/** How much this browser wants a source for its file type (Apple: MKV only as a last resort, MP4 / HLS first). */
const containerScore = (s, apple) => !apple ? 0 : ({ mkv: -3000, mp4: 300, hls: 300 }[containerOf(s)] ?? 0);
/**
 * What the screen in front of you can show (as in the apps), read once: a Samsung TV says it itself (4K panel, HDR);
 * a browser through CSS (an HDR display) and its size. Only Apple's browsers play Dolby Vision.
 */
function screenProfile() {
  if (screenProfile.v) return screenProfile.v;
  const call = (f) => { try { return f(); } catch { return undefined; } };
  const W = window.webapis || {}, tv = !!window.LumioTV, mq = (q) => typeof matchMedia === 'function' && matchMedia(q).matches;
  const apple = (typeof isIOS === 'function' && isIOS()) || (typeof SAFARI !== 'undefined' && SAFARI), hdrScreen = mq('(dynamic-range: high)');
  const short = typeof screen === 'object' ? Math.min(screen.width, screen.height) : 1080;
  const uhd = tv ? call(() => W.productinfo.isUdPanelSupported()) : undefined, tvHdr = tv ? call(() => W.avinfo.isHdrTvSupport()) : undefined;
  return (screenProfile.v = {
    phone: !tv && mq('(pointer: coarse)') && short < 900,
    maxHeight: tv ? (uhd === false ? 1080 : 2160) : Math.round(short * (window.devicePixelRatio || 1)),
    hdr10: tv ? tvHdr !== false : hdrScreen,
    dv: !tv && apple && hdrScreen,
    hdr10plus: tv && tvHdr !== false,   // Samsung TVs show HDR10+; browsers play it as HDR10
    dvDisc: false,
  });
}
function streamScore(s, orig) {
  const text = (s.label + ' ' + s.details), up = text.toUpperCase(), words = new Set(up.split(/[^A-Z0-9-]+/));
  const langs = new Set(Object.entries(LANG_WORDS).filter(([, ws]) => ws.some(w => words.has(w))).map(([l]) => l));
  for (const f of text.match(/[\u{1F1E6}-\u{1F1FF}]{2}/gu) || []) if (FLAG_LANG[f]) langs.add(FLAG_LANG[f]);
  const multi = /\b(MULTI|DUAL)\b/.test(up), o = (orig && orig !== 'xx' ? orig : 'en').toLowerCase(), scr = screenProfile();
  let sc = 0;
  // the original sound first; for a film made in another language an English-only copy is a dub too (above other dubs)
  if (langs.size && !langs.has(o) && !multi) sc -= o !== 'en' && langs.has('en') ? 350 : 2000;
  if (o !== 'en' && langs.has(o)) sc += 40;
  if (/\b(DUB|DUBBED|DUBBING|DUBLADO|LEKTOR)\b/.test(up) && !langs.has(o) && !multi) sc -= 600;
  if (/\[(RD|TB|AD|PM|DL|ED|OC|PK)\+]/.test(s.label) || s.label.includes('⚡')) sc += 400;
  // as sharp as this screen shows: the Samsung TV app on a 4K TV puts the sharpest copy first (an HD Samsung TV: 1080p);
  // a phone or an HD screen gets a good 1080p (as sharp there, lighter, starts faster)
  sc += (window.LumioTV ? (scr.maxHeight >= 2000 ? { '4K': 560, '1080p': 300, '720p': 120 } : { '1080p': 560, '4K': 300, '720p': 160 })
    : scr.phone ? { '1080p': 260, '4K': 225, '720p': 150 } : scr.maxHeight >= 2000 ? { '4K': 260, '1080p': 200, '720p': 110 } : { '1080p': 260, '4K': 215, '720p': 120 })[s.q] ?? 70;
  if (window.LumioTV && scr.hdr10 && s.h === 'HDR10+') sc += 30;   // Samsung's own HDR
  // HDR before SDR at the same size; a Dolby Vision copy that also carries HDR10 after a plain HDR10 one (the TV plays
  // only its HDR10 part, and disc copies of it — profile 7 — can stall there)
  if (window.LumioTV && s.h && scr.hdr10) sc += s.h !== 'Dolby Vision' ? 120 : /HDR/.test(up) ? 40 : 0;
  if (/\b(CAM|HDCAM|TS|TELESYNC|HDTS|TC)\b/.test(up)) sc -= 900;
  // Samsung TVs don't play Dolby Vision: a Dolby Vision-only copy shows purple and green there (one that also carries
  // HDR10 plays as HDR10)
  // Browsers: only Apple's play Dolby Vision (iPhone, iPad, Mac with an HDR screen); elsewhere a Dolby Vision-only copy
  // shows green and purple too, and HDR suits only an HDR screen
  if (s.h === 'Dolby Vision') sc += window.LumioTV ? (/HDR/.test(up) ? 0 : -1500) : scr.dv ? 60 : /HDR/.test(up) ? (scr.hdr10 ? 30 : -10) : -1500;
  else if (s.h) sc += window.LumioTV ? 20 : scr.hdr10 ? 40 : -10;
  // Samsung: a whole-disc copy (REMUX, 60-100 Mbit/s) or a very large file stalls over Wi-Fi in the TV's player
  if (window.LumioTV && (/\bREMUX\b/.test(up) || (s.gb || 0) > 45)) sc -= 200;
  // Samsung: Dolby Vision in an MP4 (e.g. WEB-DL.DV.HDR10+.MP4): every crash the TV reported on 5 December was one —
  // frozen while getting it ready, or after a jump — so it goes below 1080p (still there to pick by hand)
  if (window.LumioTV && s.h === 'Dolby Vision' && containerOf(s) === 'mp4') sc -= 900;
  if (s.imax) sc += squareScreen() ? 40 : 15;                     // more picture; never outranks a sharper resolution
  sc += containerScore(s, isIOS() || SAFARI);                      // Safari / iPhone can't play MKV: a copy they can play first
  // Sound the browser can actually play: no browser decodes DTS or TrueHD, and only Safari (Apple) decodes Dolby
  // Digital / Digital+ / Atmos — elsewhere those play as a silent picture. AAC / Opus / MP3 play everywhere.
  const dts = /\bDTS\b|DTS-HD|DTS:X/.test(up) || s.a === 'DTS:X' || s.a === 'DTS-HD MA', truehd = s.a === 'Dolby TrueHD' || /TRUE-?HD/.test(up);
  const dolby = ['Dolby Atmos', 'Dolby Digital+', 'Dolby Digital'].includes(s.a);
  // Samsung TVs don't decode TrueHD, nor DTS (since 2018): a copy with that sound stalls or plays silent there
  if (dts || truehd) sc -= window.LumioTV ? 450 : 700;
  else if (dolby) sc += SAFARI || window.LumioTV ? 10 : -700;   // Safari and Samsung TVs play Dolby sound
  if (/\bAAC\b|\bOPUS\b|\bMP3\b/.test(up)) sc += 60;
  // size: on a TV a bigger file is more detail; on a phone past ~15 GB it's only slower to start and heavier on data
  sc += scr.phone ? Math.min(s.gb || 0, 12) / 3 - Math.max(0, (s.gb || 0) - 15) * 1.5 : Math.min(s.gb || 0, 60) / 6;
  const seeds = +((text.match(/👤\s*(\d+)/) || [])[1] ?? NaN);
  if (!isNaN(seeds)) sc += Math.min(seeds, 200) / 20 - (seeds === 0 ? 120 : 0);
  return sc;
}
const SAFARI = /^((?!chrome|chromium|crios|android|fxios|edg|opr).)*safari/i.test(navigator.userAgent);

/**
 * What plays on this device, learnt as you watch: each copy is described by its traits (file type, picture codec,
 * HDR kind, sound, source addon). A copy that played well adds a point to each of its traits; one that wouldn't play
 * (or played silent) takes one off. Later copies get a bonus or penalty from those points, so after one hunt for a
 * copy that works on this iPhone, the next films and episodes start with that kind of copy. Kept on this device only.
 */
function playTraits(s) {
  const up = `${s.label || ''} ${s.details || ''} ${s.file || ''}`.toUpperCase();
  const codec = /\bAV1\b/.test(up) ? 'av1' : /HEVC|X265|H\.?265/.test(up) ? 'hevc' : /X264|H\.?264|\bAVC\b/.test(up) ? 'h264' : '';
  const sound = /\bDTS\b|DTS-HD|DTS:X/.test(up) || ['DTS:X', 'DTS-HD MA'].includes(s.a) ? 'dts' : /TRUE-?HD/.test(up) || s.a === 'Dolby TrueHD' ? 'truehd'
    : ['Dolby Atmos', 'Dolby Digital+', 'Dolby Digital'].includes(s.a) || /\bDDP?\b|EAC3|\bAC3\b|ATMOS/.test(up) ? 'dolby' : /\bAAC\b/.test(up) ? 'aac' : '';
  return [`c:${containerOf(s) || '?'}`, codec && `v:${codec}`, `h:${s.h || 'sdr'}`, sound && `a:${sound}`, s.addon && `src:${s.addon}`].filter(Boolean);
}
// the Samsung TV keeps its own (fresh) record: what failed on it during its early builds says nothing about it now
// (tv3: the record of 5 December had whole servers and kinds marked down for single files that froze the TV)
const PLAYS_KEY = globalThis.LumioTV ? 'lumio.plays.tv3' : 'lumio.plays';
/** A copy with these [traits] played well (+1) or wouldn't play here (−1). */
function learnPlay(traits, ok) {
  if (!traits?.length) return;
  const m = raw.get(PLAYS_KEY, {});
  for (const t of traits) m[t] = Math.max(-5, Math.min(5, (m[t] || 0) + (ok ? 1 : -1)));
  raw.set(PLAYS_KEY, m);
}
/** The bonus (or penalty) for a copy from what has played on this device. */
const playBonus = (s, m = raw.get(PLAYS_KEY, {})) => {
  const b = playTraits(s).reduce((sum, t) => sum + (m[t] || 0), 0) * 120;
  return globalThis.LumioTV ? Math.max(-240, Math.min(240, b)) : b;   // on the TV it can't outweigh 4K and HDR
};

// Samsung: copies that made the TV close Lumio soon after opening them (tv.js tells, at the next start): last in the
// list for 2 weeks, so the next-best one plays instead of the same one again
const TV_BAD_KEY = 'lumio.tvbad2';   // 2: the first list also held copies that played and froze on a jump (fine copies)
globalThis.lumioTvBadCopy = c => {
  if (!c?.url) return;
  const m = raw.get(TV_BAD_KEY, {}), now = Date.now();
  m[c.url.slice(0, 400)] = now;
  for (const [k, t] of Object.entries(m)) if (now - t > 14 * 864e5) delete m[k];
  raw.set(TV_BAD_KEY, Object.fromEntries(Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 60)));
  // only that file: one file freezing the TV says nothing about its server or its kind (it marked down every
  // TorBox, MP4 and Dolby Vision copy, so a 1080p one came first)
};
const tvBad = (s, bad) => globalThis.LumioTV && s.url && bad[s.url.slice(0, 400)] ? -5000 : 0;
// Samsung: the copies a title starts with, best first, with each one's score (names, never links): once per title and
// launch, so a TV that picks an odd copy shows why
const tvPicked = new Set(), noHalf = s => s.replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])/g, '');   // a cut through an emoji leaves half of it, and the server refuses that
function tvPickReport(ranked, orig, what) {
  if (!globalThis.LumioTV || tvPicked.has(what)) return; tvPicked.add(what);
  const m = raw.get(PLAYS_KEY, {}), bad = raw.get(TV_BAD_KEY, {});
  const rows = ranked.slice(0, 6).map((s, i) => `${i + 1}) ${Math.round(streamScore(s, orig))}${playBonus(s, m) ? ' learnt ' + playBonus(s, m) : ''}${tvBad(s, bad) ? ' FROZE' : ''} · ${s.q || '?'} ${s.h || 'SDR'} ${s.a || ''} ${s.gb ? s.gb + ' GB' : ''} · ${(s.label || '').replace(/\s+/g, ' ').slice(0, 40)} · ${(s.details || '').replace(/\s+/g, ' ').slice(0, 110)}`);
  fetch(`${SB_URL}/rest/v1/crash_reports`, { method: 'POST', headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ platform: 'tv', device: 'Samsung TV', message: noHalf(`PICK · ${what} · ${ranked.length} copies · first: ${rows[0] || 'none'}`.slice(0, 500)), stack: noHalf(rows.join('\n').slice(0, 4000)) }) }).catch(() => {});
}
const rankStreams = (list, orig) => { const m = raw.get(PLAYS_KEY, {}), bad = globalThis.LumioTV ? raw.get(TV_BAD_KEY, {}) : {}; return list.map(s => [s, streamScore(s, orig) + playBonus(s, m) + tvBad(s, bad)]).sort((a, b) => b[1] - a[1]).map(x => x[0]); };
const AUDIO_RANK = ['Dolby Atmos', 'Dolby TrueHD', 'DTS:X', 'DTS-HD MA', 'Dolby Digital+', 'Dolby Digital'];
const audioTag = s => { s = s.toUpperCase();
  return /ATMOS/.test(s) ? 'Dolby Atmos' : /TRUE-?HD/.test(s) ? 'Dolby TrueHD' : /DTS[:-]?X/.test(s) ? 'DTS:X' : /DTS-HD|DTS HD|DTS-MA/.test(s) ? 'DTS-HD MA'
    : /\bDD\+|\bDDP|E-?AC-?3|DOLBY DIGITAL PLUS/.test(s) ? 'Dolby Digital+' : /\bDD\b|\bDD5|\bAC-?3\b|DOLBY DIGITAL/.test(s) ? 'Dolby Digital' : ''; };
const sizeGb = s => { const m = s.match(/(\d+(?:[.,]\d+)?)\s*GB/i); return m ? parseFloat(m[1].replace(',', '.')) : 0; };
/** What a source's description says, tidied up: instant (debrid cache), size, seeders, source, codec, channels, languages. */
function srcInfo(st) {
  const all = st.label + '\n' + st.details, up = all.toUpperCase();
  return {
    instant: /\[(RD|TB|AD|PM|DL|ED|OC|PK)\+]/.test(st.label) || st.label.includes('⚡'),
    size: (all.match(/💾\s*([\d.,]+\s*[GMT]B)/) || all.match(/([\d.,]+\s*GB)\b/i) || [])[1] || null,
    seeds: (all.match(/👤\s*(\d+)/) || [])[1] || null,
    site: (all.match(/⚙️\s*([^\s\n]+)/) || [])[1] || null,
    source: /REMUX/.test(up) ? 'Remux' : /BLU-?RAY|BDRIP/.test(up) ? 'Blu-ray' : /WEB-?DL/.test(up) ? 'WEB-DL' : /WEBRIP/.test(up) ? 'WEBRip' : /HDTV/.test(up) ? 'HDTV' : /\b(CAM|HDCAM|TS|TELESYNC)\b/.test(up) ? 'CAM' : null,
    codec: /X265|H\.?265|HEVC/.test(up) ? 'HEVC' : /AV1/.test(up) ? 'AV1' : /X264|H\.?264|AVC/.test(up) ? 'H.264' : null,
    channels: (up.match(/\b([257]\.1|2\.0)\b/) || [])[1] || null,
    multi: /MULTI|DUAL/.test(up),
    flags: [...new Set(st.details.match(/[\u{1F1E6}-\u{1F1FF}]{2}/gu) || [])],
    file: st.details.split('\n').map(x => x.trim()).find(x => x && !x.startsWith('👤')) || null,
  };
}
/**
 * How the search for a title's sources is going, for the line under Play (as in the apps): "Finding sources… 3 found"
 * while add-ons are still answering, then "12 sources ready". The last 20 searches are kept; each change is announced
 * with a 'lumio:sources' event (its detail is the search's key).
 */
/* source-count helpers: begin */
const SRC = new Map();
const srcKey = (type, imdb, season, episode) => [type, imdb, season ?? '', episode ?? ''].join(':');
function srcNote(key, change) {
  const p = change(SRC.get(key)); if (!p) return;
  keepNew(SRC, key, p, 20);
  if (typeof dispatchEvent === 'function') dispatchEvent(new CustomEvent('lumio:sources', { detail: key }));
}
const srcWords = p => p.answered < p.addons ? [true, 'Finding sources… {n} found'] : !p.found ? [false, 'No sources found'] : p.found === 1 ? [false, '1 source ready'] : [false, '{n} sources ready'];
/**
 * Why an add-on gave no copy: its own words (Aradeb and others answer with a line of text instead of a video when
 * something is wrong), or that it was too slow (streams null). '' when it simply has none. Same as SourceSearch.note in the app.
 */
function srcWhy(addon, streams, arabic) {
  if (!streams) return `${addon}: ${T('no answer in time. Try again in a moment.')}`;
  const said = streams.find(x => !x.url && !x.infoHash); if (!said) return '';
  const parts = String(said.title || said.description || said.name || '').split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
  const text = parts.find(p => /[\u0600-\u06FF]/.test(p) === arabic) || parts[0];
  return text ? `${addon}: ${text.slice(0, 300)}` : '';
}
/** An add-on answered with an error ("HTTP 500") or not at all; '' for "I don't know this title" (404 and the like). Same as SourceSearch.failed in the app. */
function srcFailed(addon, message) {
  const code = +(/^HTTP (\d+)$/.exec(message || '') || [])[1] || 0;
  if (code >= 400 && code < 500 && ![401, 403, 429].includes(code)) return '';
  return `${addon}: ${T('gave an error. Try again in a moment.')}${code ? ` (${code})` : ''}`;
}
/**
 * An add-on with its own episode list (Aradeb) can number a Turkish series its own way, and then looks episodes up by
 * those numbers. Lumio's are TMDB's, so an episode is found in the add-on's list first. Same as AddonEpisodes in the app.
 */
const epList = r => (r?.meta?.videos || []).map(v => { const m = /:(\d+):(\d+)$/.exec(v.id || ''); return m && { s: +m[1], e: +m[2], date: String(v.released || '').slice(0, 10) }; })
  .filter(x => x && x.s > 0).sort((a, b) => a.s - b.s || a.e - b.e);
/** The one shown the same day, else the same place in the whole series when both have as many episodes; null when it can't be told. ours: that season's episodes. */
function epMatch(theirs, ours, seasons, season, episode) {
  const order = [...ours].sort((a, b) => a.episode_number - b.episode_number), me = order.find(x => x.episode_number === episode);
  if (!me) return null;
  const day = Date.parse(me.air_date || '');
  if (day) for (const shift of [0, -1, 1]) {   // a day off: the add-on's times are in another time zone
    const d = new Date(day + shift * 864e5).toISOString().slice(0, 10);
    if (shift && order.some(x => x.air_date === d)) continue;
    const same = order.filter(x => x.air_date === me.air_date), there = theirs.filter(x => x.date === d);
    // shortcut: an episode the add-on splits into parts gives the first part, until its real lists have been seen
    const hit = there.length === same.length ? there[same.indexOf(me)] : same.length === 1 ? there[0] : null;
    if (hit) return [hit.s, hit.e];
  }
  const main = seasons.filter(x => x.season_number > 0), sum = l => l.reduce((n, x) => n + (x.episode_count || 0), 0);
  if (!theirs.length || sum(main) !== theirs.length) return null;
  const x = theirs[sum(main.filter(x => x.season_number < season)) + order.indexOf(me)];
  return x ? [x.s, x.e] : null;
}
/* source-count helpers: end */
const EPLISTS = new Map();
/** A Turkish episode in add-on a's own numbers, when it has an episode list and the episode is surely in it. */
async function numberedBy(a, title, imdb, season, episode) {
  const key = addonBase(a) + '|' + imdb;
  try {
    const theirs = EPLISTS.get(key) || epList(await getJSON(`${addonBase(a)}/meta/series/${imdb}.json`, 5000));
    if (!theirs.length) return null;
    keepNew(EPLISTS, key, theirs, 20);
    return epMatch(theirs, await api.season(title.tmdb, season), title.seasons, season, episode);
  } catch { return null; }
}
/** One add-on's answer for a title: its streams (null: too slow) and, when it failed, why. */
async function askStreams(a, type, imdb, season, episode) {
  const title = REGIONAL.get(imdb), st = type === 'tv' ? 'series' : 'movie';
  const ep = season == null ? null : (title?.turkish && !a.builtIn && supports(a, 'meta') && await numberedBy(a, title, imdb, season, episode)) || [season, episode];
  const ask = (id, wait) => getJSON(`${addonBase(a)}/stream/${st}/${[id, ...(ep || [])].join(':')}.json`, wait).then(r => r.streams || []);
  let error = '', said;
  try { said = await ask(imdb); } catch (e) { if (e.name === 'AbortError') return { said: null }; error = srcFailed(a.name, e.message); said = []; }
  // an Arabic or Turkish title with none under its IMDb number: asked once more with TMDB's
  if (title && String(imdb).startsWith('tt') && !said.some(x => x.url)) {
    const again = await ask('tmdb:' + title.tmdb, 6000).catch(() => []);
    if (again.some(x => x.url)) said = again;
  }
  return { said, error };
}
async function getStreams(type, imdb, season, episode) {
  const asked = S.addons.filter(a => supports(a, 'stream')), key = srcKey(type, imdb, season, episode);
  srcNote(key, () => ({ addons: asked.length, answered: 0, found: 0, notes: [] }));
  const lists = await Promise.all(asked.map(a =>
    askStreams(a, type, imdb, season, episode).then(({ said, error }) => {
      const list = (said || []).filter(x => x.url).map(x => {
        const label = (x.name || a.name).replace(/\n/g, ' '), details = [x.title, x.description].filter(Boolean).join('\n');
        const all = label + ' ' + details;
        subNamed(x.url, x.behaviorHints?.filename, details);
        return { addon: a.name, label, details, url: x.url, file: String(x.behaviorHints?.filename || ''), q: quality(all), h: hdr(all), a: audioTag(all), gb: sizeGb(all), imax: imax(all) };
      });
      const why = srcWhy(a.name, said, S.lang === 'ar') || error;
      srcNote(key, p => p && { ...p, answered: Math.min(p.addons, p.answered + 1), found: p.found + list.length, notes: why ? [...p.notes, why] : p.notes });
      return list;
    })));
  // Best picture first, then the richest sound, then the biggest file (more bitrate at the same resolution)
  const rank = s => ({ '4K': 0, '1080p': 1, '720p': 2 }[s.q] ?? 3) * 100 + ({ 'Dolby Vision': 0, 'HDR10+': 1, HDR: 2 }[s.h] ?? 3) * 10 + (s.a ? AUDIO_RANK.indexOf(s.a) : 7);
  return lists.flat().sort((a, b) => rank(a) - rank(b) || b.gb - a.gb);
}
async function getSubtitles(type, imdb, season, episode) {
  const st = type === 'tv' ? 'series' : 'movie';
  const id = season != null ? `${imdb}:${season}:${episode}` : imdb;
  const lists = await Promise.all(S.addons.filter(a => supports(a, 'subtitles')).map(a =>
    getJSON(`${addonBase(a)}/subtitles/${st}/${id}.json`, 10000).then(r => (r.subtitles || []).map(x => ({ ...x, addon: a.name }))).catch(() => [])));
  const seen = new Set();
  return lists.flat().filter(s => s.url && !seen.has(s.url) && seen.add(s.url));
}
async function introSegments(type, id, season, episode, durMs) {
  let q = `tmdb_id=${id}`;
  if (type === 'tv' && season != null) q += `&season=${season}&episode=${episode}`;
  if (durMs > 0) q += `&duration_ms=${Math.round(durMs)}`;
  try {
    const r = await getJSON(`https://api.theintrodb.org/v4/media?${q}`, 10000);
    const out = [];
    for (const k of ['recap', 'intro', 'credits', 'preview']) (r[k] || []).forEach(t => {
      const start = t.start_ms ?? ((k === 'intro' || k === 'recap') ? 0 : null);
      if (start == null || (t.end_ms == null && k !== 'credits' && k !== 'preview')) return;
      out.push({ kind: k, start, end: t.end_ms ?? null, source: 'TheIntroDB' });
    });
    return out;
  } catch { return []; }
}

// ============================================================================ views: shared pieces
/** [first] = the main picture of the screen: fetched straight away at high priority (everything else waits until it's near). */
function img(src, alt = '', first = false) { return src ? `<img src="${esc(src)}" alt="${esc(alt)}" ${first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" data-ok>` : ''; }
const badgesHTML = e => `${e && e.watched ? `<span class="watched" title="${T('Watched')}">${ic('check')}</span>` : ''}${e && e.pin ? `<span class="locked">${ic('lock')}</span>` : ''}`;
/** Continue Watching: which episode (S2 E5) and how much is left ("42m left"), over the progress line. Same as the apps. */
function contLabel(type, season, episode, pos, dur, ar = S.lang === 'ar') {
  const ep = type === 'tv' && season != null && episode != null ? `S${season} E${episode}` : null;
  let left = null;
  if (dur > 0) {
    const mins = Math.floor(Math.max(0, dur - Math.min(Math.max(pos, 0), dur)) / 60000), h = Math.floor(mins / 60), m = mins % 60;
    if (mins < 1) left = ar ? 'متبقٍّ أقل من دقيقة' : '<1m left';
    else left = ar ? 'متبقٍّ ' + [h ? `${h} س` : '', m ? `${m} د` : ''].filter(Boolean).join(' ')
      : [h ? `${h}h` : '', m ? `${m}m` : ''].filter(Boolean).join(' ') + ' left';
  }
  return [ep, left].filter(Boolean).join(' · ') || null;
}
function posterCard(x, i = 0, prog, cont, from = '') {
  const t = x.media_type || 'movie', e = libEntry(t, x.id);
  return `<a class="poster fly" style="animation-delay:${Math.min(i, 12) * 28}ms" href="#/details/${t}/${x.id}" data-k="${t}-${x.id}" data-type="${t}" data-id="${x.id}" ${cont ? 'data-cont="1"' : ''} ${from ? `data-from="${from}"` : ''} data-title="${esc(titleOf(x))}" data-poster="${esc(x.poster_path || '')}" data-year="${yearOf(x)}">
    <div class="art">${img(x.poster_path && IMG + 'w342' + x.poster_path, titleOf(x))}
      ${scoreSlot(t, x.id, 'rates')}
      <span class="badges">${badgesHTML(e)}</span>
      ${prog && cont && e && !e.newEp ? (l => l ? `<span class="cont-label">${esc(l)}</span>` : '')(contLabel(t, e.season, e.episode, e.pos, e.dur)) : ''}
      ${cont && e && e.next && !e.newEp && !resuming(e) ? `<span class="cont-label">${esc(T('Next episode'))} · S${e.season} E${e.episode}</span>` : ''}
      ${prog ? `<span class="prog"><i style="width:${prog * 100}%"></i></span>` : ''}${x.mark || ''}</div>
    <div class="t">${esc(titleOf(x))}</div>${x.line || yearOf(x) ? `<div class="y">${esc(x.line || yearOf(x))}</div>` : ''}</a>`;
}
/* series helpers: begin */
// A film's other parts for the row under its buttons: its TMDB collection's films that are out, oldest first, each
// once; empty (no row) when there's no other part. Same rules as the app's SeriesParts and the Samsung app's.
function seriesParts(parts, today, currentId) {
  const seen = new Set(), out = (parts || []).filter(x => x && x.release_date && x.release_date <= today && !seen.has(x.id) && seen.add(x.id))
    .sort((a, b) => a.release_date < b.release_date ? -1 : a.release_date > b.release_date ? 1 : 0)
    .map(x => ({ ...x, media_type: 'movie' }));
  return out.length < 2 || !out.some(x => x.id !== currentId) ? [] : out;
}
/* series helpers: end */
/* scores helpers: begin */
const scoreKey = (type, id) => `${type === 'tv' ? 'tv' : 'movie'}:${id}`;
/** The IMDb and Rotten Tomatoes pills for a title's score (from title-scores); '' when there's none. Same as the apps. */
function scorePills(s) {
  if (!s) return '';
  const imdb = typeof s.imdb === 'number' && s.imdb > 0 ? `<span class="rate imdb" aria-label="IMDb ${s.imdb.toFixed(1)}"><i>IMDb</i>${s.imdb.toFixed(1)}</span>` : '';
  const pct = typeof s.rt === 'number' ? Math.round(Math.min(100, Math.max(0, s.rt))) : null;
  const rt = pct == null ? '' : `<span class="rate rt ${pct >= 60 ? 'fresh' : 'rotten'}" aria-label="Rotten Tomatoes ${pct}%"><i></i>${pct}%</span>`;
  return imdb + rt;
}
/**
 * The server's answer to an ask about `asked`: the scores it had, and which titles to ask about again shortly (it looks
 * up a dozen new ones per ask). An empty answer (no network, no scores to give) means wait a while instead.
 */
function scoresAnswer(asked, json) {
  const sc = json && json.scores && typeof json.scores === 'object' ? json.scores : {}, got = {};
  for (const k of asked) { const v = sc[k]; if (v && (typeof v.imdb === 'number' || typeof v.rt === 'number')) got[k] = v; }
  const quiet = !Object.keys(got).length;
  return { got, quiet, again: quiet ? [] : asked.filter(k => !got[k]) };
}
/* scores helpers: end */

/**
 * IMDb and Rotten Tomatoes beside the TMDB ★ (posters and title pages). Any element with data-sc="movie:603" that
 * appears on the page is filled in; the titles that appear together are asked about in one go (up to 60), and the
 * answers are kept for 3 days. Nothing shows until Lumio's server has scores (Supabase → MDBLIST_KEY).
 */
const SCORES = { known: {}, at: {}, pending: new Set(), tries: {}, rest: {}, timer: 0 };
try {
  const o = JSON.parse(localStorage.getItem('lumio.scores') || '{}'), t = Date.now();
  for (const [k, v] of Object.entries(o)) if (v && t - v.at < 3 * 864e5) { SCORES.known[k] = v.s; SCORES.at[k] = v.at; }
} catch (e) {}
const scoreSlot = (type, id, cls = '') => { const k = scoreKey(type, id), s = SCORES.known[k];
  return `<span class="sc ${cls}" data-sc="${k}"${s ? ' data-done="1"' : ''}>${scorePills(s)}</span>`; };
/** Scores for titles drawn outside the page (the TV's Lightning pages): the known ones, after asking for the rest. */
async function scoresFor(keys) {
  const now = Date.now(), want = keys.filter(k => !SCORES.known[k] && !((SCORES.rest[k] || 0) > now));
  if (want.length) { want.forEach(k => SCORES.pending.add(k)); clearTimeout(SCORES.timer); SCORES.timer = 0; await scoresFlush(); }
  return Object.fromEntries(keys.filter(k => SCORES.known[k]).map(k => [k, SCORES.known[k]]));
}
function scoresWant(el) {
  const k = el.dataset.sc;
  if (SCORES.known[k]) { el.innerHTML = scorePills(SCORES.known[k]); el.dataset.done = '1'; return; }
  if ((SCORES.rest[k] || 0) > Date.now()) return;
  SCORES.pending.add(k);
  if (!SCORES.timer) SCORES.timer = setTimeout(scoresFlush, 250);
}
async function scoresFlush() {
  SCORES.timer = 0;
  const batch = [...SCORES.pending].slice(0, 60);
  batch.forEach(k => SCORES.pending.delete(k));
  if (!batch.length) return;
  const json = await fetch(`${SB_URL}/functions/v1/title-scores`, { method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ items: batch.map(k => { const [type, id] = k.split(':'); return { type, id: +id }; }) }) })
    .then(r => r.ok ? r.json() : null).catch(() => null);
  const { got, quiet, again } = scoresAnswer(batch, json), now = Date.now();
  // the TV's Lightning pages: the ones that needed asking again (they draw their own posters, see lumio.js lateScores)
  const late = Object.fromEntries(Object.entries(got).filter(([k]) => SCORES.tries[k]));
  for (const k in got) { SCORES.known[k] = got[k]; SCORES.at[k] = now; delete SCORES.tries[k]; }
  if (!quiet) {
    document.querySelectorAll('[data-sc]').forEach(el => { const s = got[el.dataset.sc]; if (s) { el.innerHTML = scorePills(s); el.dataset.done = '1'; } });
    try { localStorage.setItem('lumio.scores', JSON.stringify(Object.fromEntries(Object.entries(SCORES.known).slice(-3000).map(([k, s]) => [k, { at: SCORES.at[k] || now, s }])))); } catch (e) {}
  }
  for (const k of batch) if (!got[k]) {
    const n = (SCORES.tries[k] || 0) + 1;
    if (again.includes(k) && n < 8) { SCORES.tries[k] = n; SCORES.pending.add(k); } else { delete SCORES.tries[k]; SCORES.rest[k] = now + 30 * 6e4; }
  }
  if (SCORES.pending.size) SCORES.timer = setTimeout(scoresFlush, again.length ? 4000 : 250);
  if (Object.keys(late).length) dispatchEvent(new CustomEvent('lumio:scores', { detail: late }));
}
new MutationObserver(ms => {
  for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1) {
    if (n.matches('[data-sc]:not([data-done])')) scoresWant(n);
    if (n.firstElementChild) n.querySelectorAll('[data-sc]:not([data-done])').forEach(scoresWant);
  }
}).observe(document.body, { childList: true, subtree: true });

const rail = (title, items, progress, cont) => items && items.length ? `<div class="rail-title gutter">${esc(T(title))}</div><div class="rail gutter">${items.map((x, i) => posterCard(x, i, progress && progress(x), cont)).join('')}</div>` : '';
const sectionH = (t, sub) => `<div class="section-h gutter"><div><h2>${esc(T(t))}</h2><div class="bar"></div>${sub ? `<p>${esc(T(sub))}</p>` : ''}</div></div>`;
const skeletonRows = () => Array.from({ length: 3 }, () => `<div class="gutter" style="padding-top:22px"><div class="sk" style="width:140px;height:18px;margin-bottom:10px"></div><div style="display:flex;gap:12px;overflow:hidden">${Array.from({ length: 6 }, () => '<div class="sk" style="flex:0 0 var(--poster);aspect-ratio:2/3"></div>').join('')}</div></div>`).join('');
const msg = (h, p, action = '') => `<div class="msg"><h3>${esc(T(h))}</h3><p>${esc(T(p))}</p>${action}</div>`;
const logoHTML = (s, i, size) => s.logo ? `<span class="logo m-${s.motion}" style="--c1:${s.c1};--d:${(i % 5) * .45}s;animation-delay:${100 + i * 60}ms${size ? `;width:${size}px;height:${size}px;border-radius:${size * .25}px` : ''}"><img src="${IMG}w154${s.logo}" alt=""><span class="sheen"></span></span>` : '';
const tileStyle = (c1, c2, i) => `--c1:${c1};--c2:${c2};--ang:${120 + (i * 37) % 120}deg;animation-delay:${i * 45}ms,0s`;

/**
 * A category's card (Discover, Franchises, Genres, Studios, Decades), like a service's (see mountShowcases): its iconic
 * picture under its colours, its emoji or logo, name and its row's line; in view, the titles its page opens with
 * cross-fade one after another. Same as the apps.
 */
const catCard = (kind, key, i, c1, c2, name, line, pic, badge, cls) => `<a class="tile show cat ${cls}" href="#/catalog/${kind}/${key}" data-cat="${kind}/${key}" style="${tileStyle(c1, c2, i)}">
  <span class="show-pics">${pic}</span><span class="show-wash"></span>
  <span class="show-lbl">${badge}<span>${kind === 'franchise' ? `<img class="flogo" data-flogo="${key}" alt="${esc(name)}">` : ''}<b>${esc(name)}</b><small>${esc(line)}</small></span></span>
  <span class="show-line"><i></i></span></a>`;
const rowPic = (row, key) => `<img class="on" data-row="${row}" data-key="${key}" alt="" decoding="async">`;
const emojiBadge = c => `<i class="show-logo emo" style="background:linear-gradient(135deg, ${c.c1}, ${c.c2})">${c.emoji}</i>`;
// where app.js came from: on a Samsung TV the page is the app's own copy but this script is the live website's, and
// the marks are only on the website
const SITE_BASE = (() => { const src = (document.currentScript && document.currentScript.src) || ''; return /^https?:/.test(src) ? src.replace(/app\.js.*$/, '') : ''; })();
/** A category's mark (Discover, Genres, Decades): a little poster of it in a circle, the same pictures as the apps. */
const markBadge = key => `<img class="show-logo mark" src="${SITE_BASE}marks/${key}.webp" alt="" decoding="async">`;
const CATPICKS = {};
/** A category's card: the titles its page opens with (most popular first), series and films taking turns. Same as the apps. */
function catPicks(kind, key) {
  const k = kind + '/' + key; if (CATPICKS[k]) return CATPICKS[k];
  const info = catalogInfo(kind, key); if (!info) return Promise.resolve([]);
  const once = (kind === 'discover' && key === 'foryou') || sagaParts(info.franchise);
  const get = t => catalogPage(kind, key, info, SORTS, t, 'popular', 1).catch(() => []);
  const p = CATPICKS[k] = Promise.all([info.tq != null && !once ? get('tv') : [], info.mq != null || once ? get('movie') : []]).then(([tv, films]) => showcaseMix(tv, films));
  p.then(l => { if (!l.length) delete CATPICKS[k]; });
  return p;
}

/** Discover's rows (Home's browse and Search's Browse); with [only], just that one (a Browse tile opened). */
function discoverSections(only) {
  const rows = {
    services: () => `${sectionH('Streaming Services', 'Browse every catalog')}
  <div class="rail gutter" id="services-rail">${servicesHTML(SERVICES.filter(s => s.logo))}</div>`,
    discover: () => `${sectionH('Discover', 'Curated lists, updated daily')}
  <div class="rail gutter">${DISCOVER.map((d, i) => catCard('discover', d.key, i, d.c1, d.c2, T(d.name), T(d.sub), rowPic('discover', d.key), markBadge(d.key), 'discover ph')).join('')}</div>`,
    franchises: () => `${sectionH('Franchises', 'Every saga, film by film')}
  <div class="rail gutter">${FRANCHISES.map((f, i) => catCard('franchise', f.key, i, f.c1, f.c2, T(f.name), T('Every saga, film by film'), `<img class="on" data-art="${f.key}" alt="" decoding="async">`, '', 'fr')).join('')}</div>`,
    genres: () => `${sectionH('Genres', 'Something for every mood')}
  <div class="rail gutter">${GENRES.map((g, i) => catCard('genre', g.key, i, g.c1, g.c2, T(g.name), T('Something for every mood'), rowPic('genres', g.key), markBadge(g.key), 'genre ph small')).join('')}</div>`,
    studios: () => `${sectionH('Production Studios', 'The studios behind the movies')}
  <div class="rail gutter">${STUDIOS.map((st, i) => catCard('studio', st.key, i, st.c1, st.c2, st.name, T('The studios behind the movies'), '', `<img class="show-logo slogo-c" data-art="${st.key}" data-size="w300" alt="">`, 'st small')).join('')}</div>`,
    decades: () => `${sectionH('Decades', 'Movies from every era')}
  <div class="rail gutter">${DECADES.map((d, i) => catCard('decade', d.key, i, d.c1, d.c2, T(d.label), T('Movies from every era'), rowPic('decades', d.key), markBadge(d.key), 'dec small')).join('')}</div>`,
  };
  return (only ? [only] : Object.keys(rows)).map(k => rows[k]()).join('\n');
}
/** TMDB discover filter for what's streaming on a service (its region's catalog for regional services abroad). Same as the apps. */
const serviceQuery = s => `with_watch_providers=${s.ids}&with_watch_monetization_types=flatrate${s.region ? '&watch_region=' + s.region : ''}`;
/** A service's most popular series and films, taking turns; only ones with a picture, each once, at most `max`. Same as the apps. */
function showcaseMix(tv, films, max = 6) {
  const a = tv.filter(x => x.backdrop_path), b = films.filter(x => x.backdrop_path), out = [], seen = new Set();
  for (let i = 0; i < Math.max(a.length, b.length); i++) for (const x of [a[i], b[i]]) if (x && out.length < max && !seen.has(x.id)) { seen.add(x.id); out.push(x); }
  return out;
}
/** service_top10 rows → per kind, Netflix's own list for your country when there is one, else trending. Same as the apps' ServiceTop10. */
function top10Parse(rows) {
  const out = {};
  for (const kind of ['movie', 'tv']) {
    const mine = (Array.isArray(rows) ? rows : []).filter(r => r && r.kind === kind && r.top10_items && r.top10_items.item);
    if (!mine.length) continue;
    const source = mine.some(r => r.source === 'netflix') ? 'netflix' : mine[0].source;
    const pick = mine.filter(r => r.source === source).sort((a, b) => a.rank - b.rank), seen = new Set(), items = [];
    for (const r of pick) { const x = { ...r.top10_items.item, media_type: kind }; if (!seen.has(x.id)) { seen.add(x.id); items.push(x); } }
    out[kind] = { source, week: (pick.find(r => r.week) || {}).week || null, items };
  }
  return out;
}
/** Row title before the service's name: Netflix's own list is a Top 10; the others are what's trending there. */
const top10Label = (kind, source) => source === 'netflix' ? (kind === 'movie' ? 'Top 10 movies on' : 'Top 10 series on') : (kind === 'movie' ? 'Trending movies on' : 'Trending series on');
/** TMDB discover filter: released in the last year (when a region has no list yet). */
const recentFilter = (kind, today = new Date()) => { const d = new Date(today); d.setFullYear(d.getFullYear() - 1); return (kind === 'movie' ? 'primary_release_date' : 'first_air_date') + '.gte=' + d.toISOString().slice(0, 10); };
const TOP10 = {};   // service + region → its lists, for 3 hours
/** A service's Top 10 movies and series for your region (kept fresh by the service-top10 job), else its most popular titles of the last year. */
function serviceTop10(s) {
  const region = (s.region || S.region || 'US').toUpperCase(), k = s.key + '|' + region + '|' + s.ids, hit = TOP10[k];
  if (hit && Date.now() - hit.at < 3 * 3600e3) return hit.p;
  const p = fetch(`${SB_URL}/rest/v1/service_top10?select=kind,source,rank,week,top10_items(item)&service=eq.${encodeURIComponent(s.key)}&region=eq.${encodeURIComponent(region)}&order=kind.asc,source.asc,rank.asc`,
    { headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY }, cache: 'no-store' })
    .then(r => r.ok ? r.json() : []).catch(() => []).then(top10Parse)
    .then(got => Promise.all(['movie', 'tv'].map(kind => got[kind] && got[kind].items.length >= 3 ? got[kind]
      : api.discover(kind, serviceQuery(s) + '&' + recentFilter(kind), 'popularity.desc', 1).catch(() => [])
          .then(l => ({ source: 'recent', week: null, items: l.filter(x => x.poster_path).slice(0, 10) }))))
    .then(([movie, tv]) => ({ movie, tv })));
  TOP10[k] = { at: Date.now(), p };
  p.then(v => { if (!v.movie.items.length && !v.tv.items.length) delete TOP10[k]; });
  return p;
}
const SHOWCASE = {};   // service key + query → its picks, for this visit
/**
 * Streaming Services, showcase style (like the apps): each service's own top titles slowly cross-fades behind its
 * brand colour, with "Now: <title>" and a thin line counting down to the next. Pictures load when a card comes into
 * view; only cards on screen move, and nothing moves when motion is reduced.
 */
const servicesHTML = list => list.map((s, i) => `<a class="tile service show" href="#/catalog/service/${s.key}" data-svc="${s.key}" style="${tileStyle(s.c1, s.c2, i)}">
  <span class="show-pics"></span><span class="show-wash"></span>
  <span class="show-lbl">${s.logo ? `<img class="show-logo" src="${IMG}w154${s.logo}" alt="">` : '<i class="show-logo"></i>'}<span><b>${esc(s.name)}</b><small>${esc(T('Streaming now'))}</small></span></span>
  <span class="show-line"><i></i></span></a>`).join('');
function mountShowcases(root, list) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.querySelectorAll('.tile.show, .banner.show').forEach((card, i) => {
    const cat = card.dataset.cat, s = cat ? null : list.find(x => x.key === card.dataset.svc); if ((!s && !cat) || card._show) return;
    // a category card shows its own picture first; the first title then fades in over it
    const cover = !!(cat && $('.show-pics img', card));
    const st = card._show = { at: cover ? -1 : 0, picks: null, timer: 0, seen: false, first: true };
    const pics = $('.show-pics', card), now = $('.show-lbl small', card), line = $('.show-line', card);
    const show = (k, first) => {
      const p = st.picks[k], img = new Image();
      img.alt = ''; img.className = first ? 'on' : ''; img.src = `${IMG}${card.dataset.size || 'w780'}${p.backdrop_path}`;
      img.onload = () => { requestAnimationFrame(() => img.classList.add('on')); setTimeout(() => { [...pics.children].slice(0, -1).forEach(o => o.remove()); }, 1000); };
      pics.appendChild(img);
      if (now) { now.textContent = `${T('Now')}: ${titleOf(p)}`; now.classList.remove('tick'); void now.offsetWidth; now.classList.add('tick'); }
    };
    const run = () => {
      clearTimeout(st.timer);
      if (still || !st.seen || document.hidden || !st.picks || st.picks.length < 2) { card.classList.remove('cycling'); return; }
      card.classList.add('cycling'); if (line) { line.classList.remove('go'); void line.offsetWidth; line.classList.add('go'); }
      st.timer = setTimeout(() => { st.at = (st.at + 1) % st.picks.length; show(st.at); run(); }, 4200 + (st.first ? 900 * (i % 5) : 0));   // the cards don't all change at once
      st.first = false;
    };
    card.addEventListener('showcase', run);
    const load = () => {
      let got;
      if (cat) got = catPicks(...cat.split('/'));
      else { const key = s.key + '|' + serviceQuery(s); got = SHOWCASE[key] || (SHOWCASE[key] = serviceTop10(s).then(t => showcaseMix(t.tv.items, t.movie.items))); }   // its own top titles
      got.then(p => { if (!p.length) return; st.picks = p; if (!cover) show(0, true); run(); });
    };
    const io = new IntersectionObserver(es => es.forEach(e => {
      st.seen = e.isIntersecting;
      if (st.seen && !st.picks) load(); else run();
    }), { rootMargin: '0px 200px' });
    io.observe(card);
  });
  if (!mountShowcases.vis) { mountShowcases.vis = true; document.addEventListener('visibilitychange', () => document.querySelectorAll('.tile.show, .banner.show').forEach(c => c._show && c.dispatchEvent(new Event('showcase')))); }
}
function mountDiscover(root) {
  root.querySelectorAll('[data-art]').forEach(el => artObserver ? artObserver.observe(el) : fillArt(el));
  root.querySelectorAll('img[data-flogo]').forEach(im => franchiseLogo(im.dataset.flogo).then(async p => { if (p) { const u = p.startsWith('/') ? IMG + 'w300' + p : p; im.src = WHITE_INK.has(im.dataset.flogo) ? await whiteInk(u) : u; im.closest('.show-lbl').classList.add('has-flogo'); } }));
  fillRowArt(root);
  mountShowcases(root, []);
  loadServices().then(list => { const r = $('#services-rail', root); if (r) { r.innerHTML = servicesHTML(list); mountShowcases(r, list); } });
}

// ============================================================================ router
const view = $('#view');
let routeToken = 0;
const TABS = [['home', 'Home', 'home'], ['livetv', 'Live TV', 'livetv'], ['soccer', 'Soccer', 'soccer'], ['search', 'Search', 'search'], ['library', 'Library', 'library'], ['diwaniya', 'Diwaniya', 'group'], ['settings', 'Profile', 'avatar']];
const scrollMemo = {};
// the country your titles are for, in your language (old TVs without Intl.DisplayNames: its code)
const regionName = r => { try { return new Intl.DisplayNames([S.lang === 'ar' ? 'ar' : 'en'], { type: 'region' }).of(r) || r; } catch (e) { return r; } };
// a tab's name in the bar: Arabic uses the short "nav" words that fit under an icon (مباشر, كورة, حسابي)
const navName = l => (S.lang === 'ar' && window.LUMIO_AR && (window.LUMIO_AR[l + '|nav'] || window.LUMIO_AR[l])) || l;
/**
 * Bottom bar: a lamp on the bar's top edge shines down on the open tab (theme colour) and glides to the next one.
 * Built once and updated in place, so the lamp can slide instead of jumping.
 */
/** The bar's tabs: while one of your TVs has Lumio open, the Remote sits before your profile (as the apps' bar). */
const navTabs = () => { const tabs = TABS.filter(t => (t[0] !== 'soccer' || S.soccerTab !== false) && (t[0] !== 'diwaniya' || S.diwaniyaTab !== false));   // Settings → Layout → Tabs
  return !window.LumioTV && SESSION && linkTvs().length ? [...tabs.slice(0, -1), ['remote', 'Remote', 'remote'], tabs[tabs.length - 1]] : tabs; };
function renderNav(active) {
  const nav = $('#nav'), tabs = navTabs();
  // the Profile tab shows your picture (like the phone app and Nuvio)
  const me = activeProfile(), sig = [S.lang, me.avatar, me.avatarUrl, tabs.length].join('|');
  const fresh = nav.dataset.sig !== sig;
  if (fresh) {
    nav.dataset.sig = sig;
    // the island (what's playing on your TV / Chromecast) opens above the tabs, like the apps' bar
    // Samsung TV: the bar of Lumio for Android TV — Settings as a gear in the bar, your picture on its own at the top left
    const tvBar = !!window.LumioTV;
    nav.innerHTML = `<div class="nav-island" id="nav-island"><div></div></div><div class="nav-row"><i class="nav-lamp" aria-hidden="true"></i>` + tabs.map(([k, l, i]) => `<a class="nav-item ${i === 'avatar' && !tvBar ? 'nav-me' : ''}" data-k="${k}" href="#/${k}" aria-label="${T(i === 'avatar' && tvBar ? 'Settings' : l)}" title="${T(i === 'avatar' && tvBar ? 'Settings' : l)}">${i === 'avatar' ? (tvBar ? ic('gear') : avatarHTML(me.avatar, me.avatarUrl, 26)) : ic(i)}<span class="nav-lbl" aria-hidden="true">${navName(i === 'avatar' && tvBar ? 'Settings' : l)}</span></a>`).join('') + '</div>';
    if (tvBar) tvCorners(me);
    // TV: the lamp follows the remote along the bar, and goes back to the open tab when it leaves
    if (tvBar && !nav.dataset.lampFocus) {
      nav.dataset.lampFocus = '1';
      nav.addEventListener('focusin', () => placeLamp(nav));
      nav.addEventListener('focusout', () => setTimeout(() => placeLamp(nav), 0));
    }
    navIsland(true);
  }
  nav.classList.toggle('compact', S.navStyle === 'compact');   // Settings → Appearance → Navigation bar
  // names under the icons (TV: beside the icon of the tab the remote is on)
  nav.classList.toggle('labels', S.navLabels !== false);
  nav.querySelectorAll('.nav-item').forEach(a => { const on = a.dataset.k === active; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  nav.classList.toggle('hidden', !active);
  document.documentElement.classList.toggle('nav-off', !active);
  view.classList.toggle('no-nav', !active);
  placeLamp(nav, fresh || !nav.dataset.lit);
}
/** Samsung TV: your profile picture at the top left (switch profile) and the time at the top right, as on Android TV. */
function tvCorners(me) {
  let a = $('#tvme'), c = $('#tvclock');
  if (!a) { a = document.createElement('button'); a.id = 'tvme'; a.className = 'tv-corner'; a.onclick = () => profilesView(); document.body.appendChild(a); }
  a.setAttribute('aria-label', T('Switch profile'));
  a.innerHTML = avatarHTML(me.avatar, me.avatarUrl, 46);
  if (!c) {
    c = document.createElement('div'); c.id = 'tvclock'; c.className = 'tv-corner'; document.body.appendChild(c);
    const tick = () => { try { c.textContent = clockText(Date.now(), { hour: 'numeric', minute: '2-digit' }, 'en-US'); } catch (e) { c.textContent = ''; } };
    tick(); setInterval(tick, 20000);
  }
}
function placeLamp(nav, instant) {
  // on the TV the lamp follows the remote along the bar (there's no other highlight there)
  const at = window.LumioTV && document.activeElement && nav.contains(document.activeElement) && document.activeElement.closest('.nav-item');
  const lamp = $('.nav-lamp', nav), on = at || $('.nav-item.on', nav);
  if (!lamp) return;
  if (!on) { lamp.style.opacity = 0; return; }
  if (instant) lamp.style.transition = 'none';
  lamp.style.opacity = 1;
  // over the icon itself: with the name showing beside it (TV), the middle of the item is between icon and name
  const icon = on.querySelector('svg, .av') || on, row = lamp.parentElement.getBoundingClientRect(), r = icon.getBoundingClientRect();
  lamp.style.transform = `translateX(${r.left + r.width / 2 - row.left}px)`;
  nav.dataset.lit = '1';
  if (instant) { void lamp.offsetWidth; lamp.style.transition = ''; }
}
addEventListener('resize', () => { const n = $('#nav'); if (n) placeLamp(n, true); });
let lastHash = '';
let PAGE_OLD = false;   // this page was drawn before the last change from another device (see showChanges)
async function route() {
  // lumiotv.github.io/#/privacy and #/terms: the policies over whatever's open (links on Google's sign-in screen)
  const doc = (location.hash.match(/^#\/(privacy|terms)\/?$/) || [])[1];
  if (doc) { history.replaceState(null, '', location.pathname + (lastHash && !/privacy|terms/.test(lastHash) ? lastHash : '#/home')); docSheet(doc); return; }
  if (!SESSION) { loginView(); return; }
  if (!PROFILE_CHOSEN) { profilesView(); return; }
  PAGE_OLD = false;
  const hash = location.hash || '#/home';
  scrollMemo[lastHash] = scrollY; lastHash = hash;
  const [, name = 'home', ...args] = hash.slice(1).split('/');
  if (name !== 'play') closePlayer(true);
  const token = ++routeToken;
  linkKeep();
  const tab = navTabs().some(t => t[0] === name) ? name : null;
  renderNav(tab);
  setTimeout(pPill, 0);
  view.classList.remove('view-enter'); void view.offsetWidth; view.classList.add('view-enter');
  closeSheet();
  try {
    switch (name) {
      case 'home': await homeView(token); break;
      case 'livetv': await liveTvView(token); break;
      case 'soccer': if (S.soccerTab === false) { location.replace('#/home'); return; } soccerView(); break;
      case 'diwaniya': if (S.diwaniyaTab === false) { location.replace('#/home'); return; } diwaniyaView(args[0] === 'add' ? String(args[1] || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 8) : '', args[0] === 'room' ? String(args[1] || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 8) : '', args[0] === 'chat' ? String(args[1] || '').replace(/[^A-Za-z0-9-]/g, '').slice(0, 36) : ''); break;
      case 'tv': await channelsView(args[0], args[1], token); break;
      case 'search': searchView(args[0]); break;
      case 'library': await libraryView(args[0], token); break;
      case 'settings': settingsView(args[0] || ''); break;
      case 'remote': remoteView(); break;
      case 'appearance': appearanceView(); break;
      case 'party': partyView(args[0]); break;
      case 'catalog': catalogView(args[0], args[1], token); break;
      case 'details': await detailsView(args[0], +args[1], token); break;
      case 'person': await personView(+args[0], token); break;
      case 'streams': await streamsView(args[0], +args[1], args[2] === '-' ? null : +args[2], args[3] === '-' ? null : +args[3], token); break;
      case 'play': if (!PLAYER.req) { location.replace('#/home'); return; } break;
      default: location.replace('#/home'); return;
    }
  } catch (e) {
    if (token === routeToken) view.innerHTML = msg("Couldn't load this page", navigator.onLine === false ? "You're offline. Check your Wi-Fi or mobile data." : 'Check your connection, then try again.', `<button class="btn acc" data-act="retry">${ic('replay')}${T('Try again')}</button>`);
  }
  requestAnimationFrame(() => window.scrollTo(0, scrollMemo[hash] || 0));
}
window.addEventListener('hashchange', route);
// What used to be written into the page as onload= / onerror= / onclick= (the content security policy allows no
// script inside the page's markup, so a title or channel name can never carry script in): handled here instead.
document.addEventListener('load', e => { const t = e.target; if (t.tagName === 'IMG' && t.hasAttribute('data-ok')) t.classList.add('ok'); }, true);
document.addEventListener('error', e => {
  const t = e.target, how = t.tagName === 'IMG' && t.getAttribute('data-err');
  if (how === 'remove') t.remove();
  else if (how === 'hide') t.style.visibility = 'hidden';
  else if (how === 'title') { const h = document.createElement('h1'); h.className = 'tlogo-txt ' + (t.dataset.cls || ''); h.textContent = t.alt; t.replaceWith(h); }
}, true);
document.addEventListener('click', e => {
  const a = e.target.closest('[data-act], [data-href]'); if (!a) return;
  if (a.dataset.href) { location.hash = a.dataset.href; return; }
  if (a.dataset.act === 'back') { e.preventDefault(); history.back(); }
  else if (a.dataset.act === 'retry') route();
});

// ============================================================================ home
/**
 * Harry Potter: the eight films and the HBO series (TMDB ids), and only those, get the enchanted banner and Play button
 * (hp.js, loaded the first time one is shown). The apps use the same list (Enchanted.kt).
 */
const HP_IDS = new Set(['movie:671', 'movie:672', 'movie:673', 'movie:674', 'movie:675', 'movie:767', 'movie:12444', 'movie:12445', 'tv:224377']);
const isHP = (type, id) => HP_IDS.has(`${type === 'tv' ? 'tv' : 'movie'}:${id}`);
/** A script of Lumio's own that only some screens need, loaded the first time: → what it leaves on window as [name]. */
const lazyJs = {};
function lazyScript(file, name) {
  if (window[name]) return Promise.resolve(window[name]);
  return lazyJs[file] || (lazyJs[file] = new Promise((ok, fail) => {
    const s = document.createElement('script'), v = (document.querySelector('script[src*="app.js"]')?.src.match(/\?v=[^&]+/) || [''])[0];
    // beside app.js, wherever that is (the Samsung TV app's own page isn't where the site's files are)
    s.src = (document.querySelector('script[src*="app.js"]')?.src || '').replace(/app\.js.*$/, '') + file + v; s.onload = () => ok(window[name]); s.onerror = () => { delete lazyJs[file]; fail(); };
    document.head.appendChild(s);
  }));
}
const loadHP = () => lazyScript('hp.js', 'LumioHP'), loadPanels = () => lazyScript('panels.js', 'LumioPanels');
/** Puts the enchanted layer on [host] and dresses [pill] when [type]/[id] is Harry Potter; [slot] keeps what's mounted. */
function hpEnchant(slot, type, id, host, pill) {
  if (slot.on) { slot.on.destroy(); slot.on = null; }
  const want = slot.want = {};
  if (!isHP(type, id) || !host) return;
  loadHP().then(HP => { if (slot.want === want && host.isConnected) slot.on = HP.mount(host, pill && pill.isConnected ? pill : null); }).catch(() => {});
}
/**
 * A banner's buttons for title [x], as on Home: Play plays (Resume with what's left; a series names the episode; hold it
 * for the list of copies), My List adds or takes it off (the tick shows), Details opens its page. [tint]: Play's colour.
 */
function heroButtons(x, { tint = null, cls = 'hero-pp' } = {}) {
  const e = libEntry(x.media_type, x.id), res = e && resuming(e) ? e : null, tv = x.media_type === 'tv';
  const ps = res && tv ? res.season : tv ? 1 : null, pe = res && tv ? res.episode : tv ? 1 : null, mine = !!(e && e.watch);
  const html = `${playPill({ cls: cls + ' hb-play', label: res ? T('Resume') : T('Play'), tint,
      sub: tv ? `S${ps} · E${pe}` : '', progress: res && res.dur ? res.pos / res.dur : null, left: res && res.dur ? `${minutesLeft(res.pos, res.dur)} ${T('min left')}` : '' })}
    <button class="hb-glass hb-list${mine ? ' on' : ''}" aria-label="${esc(T('My List'))}">${ic(mine ? 'check' : 'plus')}</button>
    <a class="hb-glass" href="#/details/${x.media_type}/${x.id}" aria-label="${esc(T('Details'))}">${ic('info')}</a>`;
  const bind = root => {
    const play = $('.hb-play', root), list = $('.hb-list', root);
    if (play) tapOrHold(play, () => quickPlay(x.media_type, x.id, ps, pe), () => { location.hash = tv ? `#/streams/tv/${x.id}/${ps}/${pe}` : `#/streams/movie/${x.id}/-/-`; });
    if (list) list.onclick = ev => {
      ev.preventDefault();
      updateLib(x.media_type, x.id, cur => Object.assign(cur || { type: x.media_type, id: x.id, title: titleOf(x), poster: x.poster_path, backdrop: x.backdrop_path, pos: 0, dur: 0 }, cur && cur.watch ? { watch: false } : { watch: true, noUp: false }));
      const on = !!libEntry(x.media_type, x.id)?.watch;
      list.classList.toggle('on', on); list.innerHTML = ic(on ? 'check' : 'plus');
      toast(on ? 'Added to My List' : 'Removed from My List');
    };
  };
  return { html, bind };
}
// (the Samsung TV app: the full-size picture, sharp on a big screen)
const heroSrc = (x, wide) => wide ? IMG + (window.LumioTV ? 'original' : 'w1280') + x.backdrop_path : IMG + 'w780' + (x.poster_path || x.backdrop_path);
const hpHome = {};
async function homeView(token) {
  setTimeout(handoffOffer, 1600);   // "Continue from 42:13 — from another device", once
  if (window.LumioTV && LumioTV.fastHome && LumioTV.fastHome()) { view.innerHTML = ''; return; }   // Samsung TV: the fast home (test)
  view.innerHTML = `<div class="sk" style="height:min(560px,78vh);border-radius:0"></div>${skeletonRows()}`;
  const [trend, popM, popT, now, air, topM, topT, trendM, trendT] = await Promise.all([
    api.trending(), api.list('movie', 'popular'), api.list('tv', 'popular'), api.list('movie', 'now_playing'),
    api.list('tv', 'on_the_air'), api.list('movie', 'top_rated'), api.list('tv', 'top_rated'),
    // the first rows: this week's trending films, then series (the banner keeps both together)
    api.trending('movie', 'week').catch(() => []), api.trending('tv', 'week').catch(() => [])]);
  if (token !== routeToken) return;
  const hero = trend.filter(x => x.backdrop_path).slice(0, 8);
  const cont = LIB.filter(isContinue).map(e => ({ id: e.id, media_type: e.type, title: e.title, poster_path: e.poster }));
  const wide = innerWidth >= 700;
  view.innerHTML = `
    <section class="hero">
      <div class="hero-track" id="hero-track">${hero.map((x, i) => `<div class="hero-slide">${i === 0 ? img(heroSrc(x, wide), titleOf(x), true) : `<img data-src="${esc(heroSrc(x, wide))}" alt="${esc(titleOf(x))}" decoding="async" data-ok>`}</div>`).join('')}</div>
      <div class="hero-info gutter" id="hero-info"></div>
    </section>
    ${rail('Continue Watching', cont, x => progressOf(libEntry(x.media_type, x.id)), true)}
    ${discoverSections()}
    ${rail('Trending Movies This Week', trendM.length ? trendM : trend.filter(x => x.media_type === 'movie'))}${rail('Trending Series This Week', trendT.length ? trendT : trend.filter(x => x.media_type === 'tv'))}${rail('Popular Movies', popM)}${rail('Popular Shows', popT)}
    ${rail('In Theaters', now)}${rail('Airing Now', air)}${rail('Top Rated Movies', topM)}${rail('Top Rated Shows', topT)}`;
  mountDiscover(view);
  // hero carousel
  const track = $('#hero-track'), info = $('#hero-info');
  let idx = -1;
  let show = i => {
    if (i === idx || !hero[i]) return; idx = i; const x = hero[i];
    // as in the apps: IMDb and Rotten Tomatoes beside what it is; Play plays (Resume with what's left; a series names
    // the episode), My List and Details beside it; the ring, the lit dot and My List's tick in the title's own colour
    const hb = heroButtons(x);
    info.innerHTML = `<div class="hero-logo" id="hero-logo"></div><div class="meta hero-meta">${scoreSlot(x.media_type, x.id, 'hero-sc')}<span>${esc(metaLine(x))}</span></div>
      ${wide ? `<p class="dim" style="margin:0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">${esc(x.overview)}</p>` : ''}
      <div class="row-btns hb-btns" style="justify-content:${wide ? 'flex-start' : 'center'}">${hb.html}</div>
      <div class="dots">${hero.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>`;
    hb.bind(info);
    hpEnchant(hpHome, x.media_type, x.id, track.parentElement, $('.hb-play', info));
    info.style.removeProperty('--pt'); info.style.removeProperty('--pi');
    artTint(x.poster_path).then(c => { if (c && idx === i) { const t = themed(c); info.style.setProperty('--pt', t); info.style.setProperty('--pi', inkOn(t)); } });
    info.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'ease-out' });
    // The title's own logo (space held for a moment while it's looked up; then the name shows until the logo arrives)
    const put = path => { const box = $('#hero-logo'); if (box && idx === i) box.innerHTML = titleArt(path, titleOf(x)); };
    let done = false;
    const hold = setTimeout(() => { if (!done) put(null); }, 900);
    logoPath(x.media_type, x.id).then(path => { done = true; clearTimeout(hold); if (path || !$('#hero-logo')?.firstChild) put(path); });
  };
  hero.forEach(x => logoPath(x.media_type, x.id));   // ready before their slide
  // The other slides' pictures download one step ahead of the carousel (all at once if you start swiping), so on a
  // slow connection they don't compete with the first picture and the rows below.
  const slideImg = i => { const im = track.children[i]?.querySelector('img[data-src]'); if (im) { im.src = im.dataset.src; im.removeAttribute('data-src'); } };
  const first = track.querySelector('img');
  const ahead = () => slideImg(1);
  first && !first.complete ? first.addEventListener('load', ahead, { once: true }) : ahead();
  track.addEventListener('pointerdown', () => hero.forEach((_, i) => slideImg(i)), { once: true, passive: true });
  const show0 = show;
  show = i => { slideImg(i); if (i > 0) slideImg(i + 1); show0(i); };   // slide 1 itself waits for the first picture (above)
  show(0);
  track.addEventListener('scroll', () => show(Math.round(track.scrollLeft / track.clientWidth)), { passive: true });
  const timer = setInterval(() => {
    if (!track.isConnected) return clearInterval(timer);
    if (document.hidden) return;
    if (window.LumioTV && track.parentElement.contains(document.activeElement)) return;   // TV: not while you're on its buttons
    track.scrollTo({ left: ((idx + 1) % hero.length) * track.clientWidth, behavior: 'smooth' });
  }, 7000);
}

// ============================================================================ search
/** Search's Browse: six ways in, each one of Discover's rows (the apps' BrowseTiles). */
const SEARCH_TILES = [['services', 'apps', '#FFB547', 'Streaming Services', 'Browse every catalog'], ['discover', 'sparkle', '#FF5C9A', 'Discover', 'Curated lists, updated daily'],
  ['franchises', 'layers', '#A99CFF', 'Franchises', 'Every saga, film by film'], ['genres', 'movie', '#2EE6D6', 'Genres', 'Something for every mood'],
  ['studios', 'business', '#7FB2FF', 'Production Studios', 'Who made it'], ['decades', 'hourglass', '#FF8A5C', 'Decades', 'Every era']];
/** TV: a page in two columns (the apps' Search and Live TV on a TV); each is a column of its own for the remote (tv.js). */
const tvCols = (left, right) => `<div class="tvh gutter"><div class="tvh-l">${left}</div><div class="tvh-r">${right}</div></div>`;
const tvRow = (tag, attrs, icon, tint, name, sub) => `<${tag} class="nrow" ${attrs} style="--t:${tint}"><span class="tvh-ic">${ic(icon)}</span><span class="nt"><b>${esc(T(name))}</b><i>${esc(T(sub))}</i></span><span class="chev">${S.lang === 'ar' ? '‹' : '›'}</span></${tag}>`;
/** TV: one of Search's Browse rows on a page of its own, every card as a grid (Back returns to Search). */
function searchBrowseView([k, icon, c, name, sub]) {
  view.innerHTML = `<div class="gutter pg-top"><div class="tvh-crumb">${T('Search')}</div><h1 class="setb-title">${esc(T(name))}</h1><div class="lib-sync" style="--t:${c}">${ic(icon)}${esc(T(sub))}</div></div>
    <div class="tvh-grid">${discoverSections(k)}</div><p class="srch-hint gutter">${esc(T('Back returns to Search.'))}</p>`;
  mountDiscover(view);
}
function searchView(only) {
  const tv = onTV(), page = tv && SEARCH_TILES.find(x => x[0] === only);
  if (page) return searchBrowseView(page);
  const kindYear = x => esc(T(x.media_type === 'tv' ? 'Series' : 'Movie')) + (yearOf(x) ? ' · ' + yearOf(x) : '');
  if (tv) view.innerHTML = tvCols(`<h1 class="setb-title">${T('Search')}</h1><div class="lib-sync">${ic('search')}${T('Movies, series and actors')}</div>
    <div class="search"><form id="qf" role="search"><label>${ic('search')}<input id="q" type="search" placeholder="${T('Search movies & shows')}" autocomplete="off" enterkeyhint="search"></label></form></div><div id="tvh-a"></div>`, '<div id="tvh-b"></div>') + '<div id="results"></div>';
  else view.innerHTML = `<div class="gutter pg-top"><h1 class="setb-title">${T('Search')}</h1><div class="lib-sync">${ic('search')}${T('Movies, series and actors')}</div></div><div class="search gutter"><form id="qf" role="search"><label>${ic('search')}<input id="q" type="search" placeholder="${T('Search movies & shows')}" autocomplete="off" enterkeyhint="search"></label></form></div><div id="results"></div>`;
  const input = $('#q'), out = $('#results');
  // Recent searches (spec: docs/superpowers/specs/2026-12-09-search-recent-and-trending-design.md): kept when you press
  // Enter / search or open a result; hold (or right-click) one for Remove / Clear all
  const keep = (q) => { if (searchTidy(q).length < 2) return; S.recentSearches = searchAdd(S.recentSearches, q, Date.now()); saveSettings(); };
  const forget = (q) => { S.recentSearches = searchRemove(S.recentSearches, q); saveSettings(); refresh(); };
  const forgetAll = () => { S.recentSearches = []; saveSettings(); refresh(); };
  const chips = (list) => list.map((r) => `<button class="srch-chip" type="button" data-q="${esc(r.q)}">${ic('history')}<span>${esc(r.q)}</span></button>`).join('');
  const bindChips = (root) => root.querySelectorAll('.srch-chip').forEach((b) => tapOrHold(b, () => { input.value = b.dataset.q; keep(b.dataset.q); run(); },
    () => sheet(b.dataset.q, [{ t: 'Remove from recent', icon: 'close', fn: () => forget(b.dataset.q) }, { t: 'Clear all searches', icon: 'history', fn: forgetAll }])));
  let trendAll = false, browseOpen = null;
  const trendRow = (x, i) =>
    `<a class="nrow srch-r" href="#/details/${x.media_type}/${x.id}" data-k="${x.media_type}-${x.id}" style="--t:#FF5C9A"><b class="${i < 3 ? 'top' : ''}">${i + 1}</b>${x.poster_path ? `<img src="${IMG}w92${x.poster_path}" alt="" loading="lazy" decoding="async">` : '<i></i>'}
      <span class="nt"><b>${esc(titleOf(x))}</b><i>${kindYear(x)}</i></span><span class="chev">${S.lang === 'ar' ? '‹' : '›'}</span></a>`;
  const trendHTML = (list) => list.length ? `<div class="gutter pg-sec">${libLab('Trending this week', '#FF5C9A', list.length > 5 ? `<button class="lib-all" type="button" id="strall" style="--t:#FF5C9A">${T(trendAll ? 'Show less' : 'Top 10')}</button>` : '')}
    <div class="ngroup srch-rank">${list.slice(0, trendAll ? 10 : 5).map(trendRow).join('')}</div></div>` : '';
  const bindTrend = () => { const b = $('#strall'); if (b) b.onclick = () => { trendAll = !trendAll; const box = $('#strend'); if (box) { box.innerHTML = trendHTML(searchTrending || []); bindTrend(); } }; };
  // TV: Recent and this week's number one under the box; the rest of Trending and Browse beside them (the apps' TV search)
  const tvEmpty = (recent) => {
    const [top, ...more] = searchTrending || [], pic = top && (top.backdrop_path ? IMG + 'w780' + top.backdrop_path : top.poster_path && IMG + 'w500' + top.poster_path);
    $('#tvh-a').innerHTML = (recent.length ? `${libLab('Recent', '#60A5FA')}<div class="rail tvh-chips">${chips(recent)}</div>` : '') + (top ? `${libLab('Trending this week', '#FF5C9A')}
      <a class="tvh-lead tvh-one" href="#/details/${top.media_type}/${top.id}" style="--t:#FF5C9A">${pic ? `<img src="${pic}" alt="">` : ''}<i class="tvh-1" aria-hidden="true">1</i><span class="tvh-t"><b>${esc(titleOf(top))}</b><small>${kindYear(top)}</small></span></a>` : '');
    $('#tvh-b').innerHTML = (more.length ? `${libLab('Also trending', '#FF5C9A')}<div class="ngroup">${more.slice(0, 5).map((x, i) => trendRow(x, i + 1)).join('')}</div>` : '')
      + `${libLab('Browse', '#FBBF24')}<div class="ngroup">${SEARCH_TILES.map(([k, icon, c, name, sub]) => tvRow('a', `href="#/search/${k}"`, icon, c, name, sub)).join('')}</div>`;
    out.innerHTML = ''; bindChips($('#tvh-a'));
  };
  const empty = () => {
    const recent = searchShown(S.recentSearches);
    if (!searchTrending) api.trending('all', 'week').then((r) => {
      searchTrending = (r || []).filter((x) => x.media_type === 'movie' || x.media_type === 'tv').slice(0, 10);
      if (!input.isConnected || input.value.trim()) return;
      if (tv) tvEmpty(searchShown(S.recentSearches)); else { const box = $('#strend'); if (box) { box.innerHTML = trendHTML(searchTrending); bindTrend(); } }
    }).catch(() => {});
    if (tv) return tvEmpty(recent);
    out.innerHTML = (recent.length ? `<div class="gutter pg-sec">${libLab('Recent', '#60A5FA', `<button class="lib-all" type="button" id="sclear" style="--t:#60A5FA">${esc(T('Clear all'))}</button>`)}</div>
      <div class="srch-chips gutter">${chips(recent)}</div>` : '') + `<div id="strend">${trendHTML(searchTrending || [])}</div><div class="gutter pg-sec">${libLab('Browse', '#FBBF24')}</div>
      <div class="srch-tiles gutter">${SEARCH_TILES.map(([k, icon, c, name, sub]) => `<button class="srch-tile ${k === browseOpen ? 'on' : ''}" type="button" data-b="${k}" style="--c:${c}">${ic(icon)}<b>${esc(T(name))}</b><small>${esc(T(sub))}</small></button>`).join('')}</div>
      <div id="sbrowse">${browseOpen ? discoverSections(browseOpen) : ''}</div><p class="srch-hint gutter">${esc(T('Hold a recent search to remove it.'))}</p>`;
    mountDiscover(out); bindChips(out); bindTrend();
    // a Browse tile opens its row under the tiles (as the phone app); tap it again to close it
    out.querySelectorAll('.srch-tile').forEach(b => b.onclick = () => {
      browseOpen = browseOpen === b.dataset.b ? null : b.dataset.b;
      out.querySelectorAll('.srch-tile').forEach(x => x.classList.toggle('on', x.dataset.b === browseOpen));
      const box = $('#sbrowse'); box.innerHTML = browseOpen ? discoverSections(browseOpen) : ''; mountDiscover(box);
      if (browseOpen) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    $('#sclear')?.addEventListener('click', forgetAll);
  };
  // while typing: your matching past searches, then a few titles, then the posters
  const suggest = (q, res) => {
    const past = searchMatching(S.recentSearches, q), k = searchTidy(q).toLowerCase();
    const mark = (s) => { const i = s.toLowerCase().indexOf(k); return i < 0 || !k ? esc(s) : `${esc(s.slice(0, i))}<b>${esc(s.slice(i, i + k.length))}</b>${esc(s.slice(i + k.length))}`; };
    const rows = past.map((r) => `<button class="srch-sg srch-chip" type="button" data-q="${esc(r.q)}">${ic('history')}<span>${mark(r.q)}</span></button>`)
      .concat((res || []).slice(0, 4).map((x) => `<a class="srch-sg" href="#/details/${x.media_type}/${x.id}">${ic('search')}<span>${mark(titleOf(x))}</span></a>`));
    return rows.length ? `<div class="srch-sgs gutter">${rows.join('')}</div>` : '';
  };
  let t, n = 0;
  const run = () => {
    clearTimeout(t);
    const q = input.value.trim();
    if (q.length < 2) { n++; empty(); return; }
    t = setTimeout(async () => {
      const my = ++n;
      if (tv) $('#tvh-a').innerHTML = $('#tvh-b').innerHTML = '';   // the results take the whole page
      out.innerHTML = suggest(q, []) + `<div class="gutter" style="padding-top:12px"><div class="grid">${Array.from({ length: 9 }, () => '<div class="sk" style="aspect-ratio:2/3"></div>').join('')}</div></div>`;
      bindChips(out);
      const res = await api.search(q).catch(() => []);
      if (my !== n) return;
      out.innerHTML = suggest(q, res) + (res.length ? `<div class="gutter" style="padding-top:12px"><div class="grid">${res.map(posterCard).join('')}</div></div>`
        : `<div class="msg"><h3>${esc(T('Nothing called'))} “<bdi>${esc(q)}</bdi>”</h3><p>${esc(T("Check the spelling, use fewer words, or search the English title. You can also search an actor's name."))}</p></div><div id="strend">${trendHTML(searchTrending || [])}</div>`);
      bindChips(out);
    }, 300);
  };
  const refresh = () => { if (input.value.trim().length < 2) empty(); else run(); };
  input.addEventListener('input', run);
  $('#qf').addEventListener('submit', (e) => { e.preventDefault(); keep(input.value); input.blur(); });
  // opening a title from here (a result, a suggestion or trending) keeps what you typed
  out.addEventListener('click', (e) => { if (e.target.closest('a[href^="#/details/"]') && input.value.trim()) keep(input.value); });
  empty();
}
let searchTrending = null;   // Trending this week, once per visit to the site

// ============================================================================ library
// Library, in Settings' style: what you watched last leads, your four shelves as tiles, then each shelf's newest titles.
// The shelves themselves (#/library/watchlist …) are the full lists. Same on the phone, the TV and the Samsung TV.
const LIB_TABS = [['watchlist', 'My List'], ['continue', 'Continue watching'], ['upcoming', 'Coming up'], ['history', 'History']];
const LIB_TINT = { watchlist: '#A78BFA', continue: '#2DD4BF', upcoming: '#FB923C', history: '#60A5FA', shelves: '#FBBF24' };
let LIB_SORT = 'added';   // My List: newest first, or 'az'
const libNewest = (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0);
const libSorted = list => LIB_SORT === 'az' ? list.slice().sort((a, b) => (a.title || '').localeCompare(b.title || '')) : list.slice().sort(libNewest);
const libShelf = tab => tab === 'continue' ? LIB.filter(isContinue).sort(libNewest) : tab === 'history' ? LIB.filter(e => e.pos > 0).sort(libNewest) : libSorted(LIB.filter(e => e.watch));
const libLab = (text, tint, more = '') => `<div class="nlab" style="--t:${tint}"><i></i>${esc(T(text))}${more}</div>`;
const libSeeAll = (tab, tint) => `<a class="lib-all" href="#/library/${tab}" style="--t:${tint}">${T('See all')}</a>`;
const libSortBtn = () => `<button class="lib-sort" data-act="lib-sort" aria-label="${T('Sort')}">${ic('sort')}${T(LIB_SORT === 'az' ? 'A to Z' : 'Recently added')}</button>`;
const LIB_LINE = { watchlist: 'Saved for later, on your phone, TV and the website', continue: 'Pick up where you left off, on any screen', upcoming: 'New episodes and films you saved, by day', history: 'Only you see this' };
const LIB_KIND = {};   // each shelf's filter: all, movie, tv, or new (My List: not started)
const LIB_KINDS = [['all', 'All', () => true], ['movie', 'Movies', e => e.type === 'movie'], ['tv', 'Series', e => e.type === 'tv'], ['new', 'Not started', e => !(e.pos > 0) && !e.watched]];
/** A shelf's head as the apps': Back and a quiet "Library", the name in the serif with its count, what it's for, and the
 *  filters with how many (All, Movies, Series, and on My List Not started) when there's more than one kind. */
const libHead = (tab, list) => { const [, name] = LIB_TABS.find(t => t[0] === tab) || LIB_TABS[0], tint = LIB_TINT[tab];
  const kinds = list ? LIB_KINDS.filter(([k]) => k !== 'new' || tab === 'watchlist').map(([k, l, f]) => [k, l, list.filter(f).length]).filter(([k, , n]) => k === 'all' || n) : [];
  return `<div class="lib-head gutter" style="--t:${tint}"><a class="icon-btn" href="#/library" aria-label="${T('Back')}">${ic('back')}</a><span class="lib-crumb">${T('Library')}</span>${tab === 'watchlist' ? libSortBtn() : ''}</div>
    <div class="lib-title gutter" style="--t:${tint}"><h1 class="setb-title">${T(name)}</h1>${list ? `<b class="lib-n">${list.length}</b>` : ''}</div><div class="lib-sync gutter lib-line" style="--t:${tint}"><i></i>${esc(T(LIB_LINE[tab]))}</div>
    ${kinds.length > 2 ? `<div class="chips gutter lib-kinds" style="--t:${tint}">${kinds.map(([k, l, n]) => `<button class="chip ${k === (LIB_KIND[tab] || 'all') ? 'on' : ''}" data-kind="${k}">${T(l)}<small>${n}</small></button>`).join('')}</div>` : ''}`; };
/** "Watched yesterday", "Watched 3 days ago"… from when it was last watched. */
function watchedWhen(t) {
  const days = t ? Math.floor((Date.now() - t) / 864e5) : null;
  if (days == null || days < 0) return T('Watched');
  if (days === 0) return T('Watched today');
  if (days === 1) return T('Watched yesterday');
  if (days < 7) return S.lang === 'ar' ? `شوهد قبل ${days} أيام` : `Watched ${days} days ago`;
  if (days < 14) return T('Watched last week');
  return (S.lang === 'ar' ? 'شوهد ' : 'Watched ') + new Date(t).toLocaleDateString(S.lang === 'ar' ? 'ar' : 'en', { day: 'numeric', month: 'short' });
}
function libraryView(tab = 'home', token) {
  if (tab === 'home') return libraryHome(token);
  if (window.LumioTV && LumioTV.fastLibrary && LumioTV.fastLibrary(tab)) { view.innerHTML = ''; return; }   // Samsung TV: the shelves are drawn with Lightning
  if (tab === 'upcoming') return upcomingView(token);
  const all = libShelf(tab), f = (LIB_KINDS.find(k => k[0] === LIB_KIND[tab]) || LIB_KINDS[0])[2], list = all.filter(f);
  view.innerHTML = `${libHead(tab, all)}
    ${list.length ? `<div class="gutter" style="padding-top:12px"><div class="grid lib-g">${list.map((e, i) => posterCard({ id: e.id, media_type: e.type, title: e.title, poster_path: e.poster }, i, tab === 'watchlist' ? 0 : progressOf(e), tab === 'continue', tab === 'history' ? 'history' : '')).join('')}</div></div>`
      : libEmpty(tab)}`;
  libSortWire(() => libraryView(tab, token));
  view.querySelectorAll('[data-kind]').forEach(b => b.onclick = () => { LIB_KIND[tab] = b.dataset.kind; libraryView(tab, token); });
  libPopular(tab, list);
}
const libSortWire = again => { const b = view.querySelector('[data-act="lib-sort"]'); if (b) b.onclick = () => { LIB_SORT = LIB_SORT === 'az' ? 'added' : 'az'; again(); view.querySelector('[data-act="lib-sort"]')?.focus(); }; };
/** An empty My List: this week's popular titles to start from. */
function libPopular(tab, list) {
  if (list.length || tab !== 'watchlist') return;
  api.trending('all', 'week').then(r => {
    const box = $('#lib-pop'), pop = (r || []).filter(x => x.media_type === 'movie' || x.media_type === 'tv').slice(0, 12);
    if (box && box.isConnected && pop.length) { box.innerHTML = pop.map(posterCard).join(''); box.closest('.lib-pop').hidden = false; }
  }).catch(() => {});
}
/** Library's own page: Pick up where you left off, Your shelves, then Continue watching, Coming up, My List and History. */
function libraryHome(token) {
  const cont = libShelf('continue'), list = libShelf('watchlist'), hist = libShelf('history');
  if (!cont.length && !list.length && !hist.length) {
    view.innerHTML = `<div class="libx gutter"><h1 class="setb-title">${T('Library')}</h1></div>${libEmpty('watchlist')}`;
    return libPopular('watchlist', []);
  }
  const top = cont[0], tint = LIB_TINT;
  const tile = (tab, icon, n, name, sub) => `<a class="qs on lib-tile" href="#/library/${tab}" style="--t:${tint[tab]}"><span class="qs-top">${ic(icon)}<span class="lib-n" ${tab === 'upcoming' ? 'id="lib-up-n"' : ''}>${n}</span></span><b>${T(name)}</b><small ${tab === 'upcoming' ? 'id="lib-up-s"' : ''}>${esc(sub)}</small></a>`;
  const hero = top ? (() => {
    const pic = top.backdrop ? IMG + 'w780' + top.backdrop : top.poster ? IMG + 'w500' + top.poster : '';
    const going = resuming(top), line = going ? contLabel(top.type, top.season, top.episode, top.pos, top.dur) : top.season != null ? `${T('Next episode')} · S${top.season} E${top.episode}` : '';
    return `${libLab('Pick up where you left off', tint.continue)}<button class="lib-hero" data-act="lib-resume" aria-label="${esc(T('Resume') + ' ' + top.title)}">
      ${pic ? `<img src="${esc(pic)}" alt="" fetchpriority="high" decoding="async">` : ''}<span class="lib-shine"></span>
      <span class="prev-chip" style="--accent:${tint.continue}"><i></i>${T('Continue')}${top.season != null ? ` · S${top.season} E${top.episode}` : ''}</span>
      <span class="lib-hero-t"><b>${esc(top.title)}</b>${line ? `<small>${esc(line)}</small>` : ''}${going ? `<span class="prog"><i style="width:${progressOf(top) * 100}%"></i></span>` : ''}</span>
      <span class="lib-play">${ic('play')}</span></button>`;
  })() : '';
  const wide = (e, i) => `<a class="poster lw fly" style="animation-delay:${i * 28}ms" href="#/details/${e.type}/${e.id}" data-k="${e.type}-${e.id}" data-type="${e.type}" data-id="${e.id}" data-cont="1" data-title="${esc(e.title)}" data-poster="${esc(e.poster || '')}">
    <div class="art">${img(e.backdrop ? IMG + 'w500' + e.backdrop : e.poster && IMG + 'w342' + e.poster, e.title)}${resuming(e) ? `<span class="prog"><i style="width:${progressOf(e) * 100}%"></i></span>` : ''}</div>
    <div class="t">${esc(e.title)}</div><div class="y">${esc(resuming(e) ? contLabel(e.type, e.season, e.episode, e.pos, e.dur) || '' : e.season != null ? `${T('Next episode')} · S${e.season} E${e.episode}` : '')}</div></a>`;
  const hrow = e => `<a class="poster lrow nrow" href="#/details/${e.type}/${e.id}" data-k="${e.type}-${e.id}" data-type="${e.type}" data-id="${e.id}" data-from="history" data-title="${esc(e.title)}" data-poster="${esc(e.poster || '')}" style="--t:${tint.history}">
    <span class="lrow-pic">${e.poster ? `<img src="${IMG}w92${esc(e.poster)}" alt="" loading="lazy" decoding="async">` : ''}</span><span class="nt"><b>${esc(e.title)}</b><i>${esc(watchedWhen(e.updatedAt))}</i></span><span class="lrow-ic">${ic('checkC')}</span></a>`;
  view.innerHTML = `<div class="libx gutter">
    <div class="lib-top"><h1 class="setb-title">${T('Library')}</h1><div class="lib-sync">${ic('sync')}${T('Synced on your phone, TV and the website')}</div></div>
    <div class="lib-lead">${hero}
      ${libLab('Your shelves', tint.shelves)}<div class="qsw">${tile('watchlist', 'bookmark', list.length, 'My List', T('Saved for later'))}${tile('continue', 'playC', cont.length, 'Continue watching', T('In progress'))}${tile('upcoming', 'cal', '…', 'Coming up', T('Checking…'))}${tile('history', 'history', hist.length, 'History', T('Watched'))}</div></div>
    <div class="lib-lists">
      ${cont.length > 1 ? `${libLab('Continue watching', tint.continue, libSeeAll('continue', tint.continue))}<div class="rail lib-rail">${cont.slice(1, 10).map(wide).join('')}</div>` : ''}
      <div id="lib-up" hidden></div>
      ${libLab('My List', tint.watchlist, list.length > 1 ? libSortBtn() : '')}${list.length ? `<div class="lib-grid">${list.slice(0, 6).map((e, i) => posterCard({ id: e.id, media_type: e.type, title: e.title, poster_path: e.poster }, i)).join('')}</div>
        ${list.length > 6 ? `<a class="ngroup lib-more" href="#/library/watchlist" style="--t:${tint.watchlist}">${T('See all')} (${list.length})<span class="chev">${S.lang === 'ar' ? '‹' : '›'}</span></a>` : ''}`
        : `<div class="ngroup lib-none"><span style="color:${tint.watchlist}">${ic('bookmark')}</span><span>${T('Tap the bookmark on any title and it waits here, on your phone, TV and the website.')}</span></div>`}
      ${hist.length ? `${libLab('History', tint.history, hist.length > 3 ? libSeeAll('history', tint.history) : '')}<div class="ngroup">${hist.slice(0, 3).map(hrow).join('')}</div><div class="lib-hint">${T('Only you see this. Hold a title to remove it.')}</div>` : ''}
    </div></div>`;
  const res = view.querySelector('[data-act="lib-resume"]');
  if (res) res.onclick = () => resuming(top) ? unlockThen(top.type, top.id, top.title, () => playEntry(top)) : (location.hash = `#/details/${top.type}/${top.id}`);
  libSortWire(() => libraryHome(token));
  libUpcoming(token);
}
/** Library → Coming up on its own page: the soonest three, each with its day on a calendar leaf; the bell takes it off. */
async function libUpcoming(token) {
  const now = new Date(), today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const wanted = upCandidates(LIB, 20), items = [];
  for (let i = 0; i < wanted.length; i += 5) {
    const part = await Promise.all(wanted.slice(i, i + 5).map(e => upNext(e.type, e.id).then(n => upItem(e, n, today), () => null)));
    if (token !== routeToken) return;
    items.push(...part.filter(Boolean));
  }
  const soon = upGroups(items, today).flatMap(g => g.items), n = $('#lib-up-n'), sub = $('#lib-up-s'), box = $('#lib-up');
  if (!box) return;
  const week = soon.filter(x => upDays(x.date, today) <= 6).length;
  n.textContent = soon.length; sub.textContent = T(!soon.length ? 'Nothing yet' : week ? (week === 1 ? 'One this week' : `${week} this week`) : 'Later');
  if (S.lang === 'ar' && week > 1) sub.textContent = `${week} هذا الأسبوع`;
  if (!soon.length) return;
  const lang = S.lang === 'ar' ? 'ar' : 'en', tint = LIB_TINT.upcoming;
  const row = x => { const d = new Date(upDay(x.date)), days = upDays(x.date, today);
    const when = days === 0 ? T('Today') : days === 1 ? T('Tomorrow') : d.toLocaleDateString(lang, { weekday: 'long', timeZone: 'UTC' });
    const line = x.type === 'tv' ? [x.season != null && x.episode != null ? `S${x.season} E${x.episode}` : '', when].filter(Boolean).join(' · ') : `${T('Movie')} · ${when}`;
    return `<div class="nrow lup" style="--t:${tint}"><a class="lup-go" href="#/details/${x.type}/${x.id}"><span class="leafx"><i>${esc(d.toLocaleDateString(lang, { weekday: 'short', timeZone: 'UTC' }))}</i><b>${d.getUTCDate()}</b></span>
      <span class="nt"><b>${esc(x.title)}</b><i>${esc(line)}</i></span></a><button class="lup-bell" data-k="${x.type}-${x.id}" aria-label="${esc(T('Remove from Coming up') + ' ' + x.title)}">${ic('bell')}</button></div>`; };
  box.innerHTML = `${libLab('Coming up', tint, libSeeAll('upcoming', tint))}<div class="ngroup">${soon.slice(0, 3).map(row).join('')}</div><div class="lib-hint">${T('Tap the bell to take a title off Coming up.')}</div>`;
  box.hidden = false;
  box.querySelectorAll('.lup-bell').forEach(b => b.onclick = () => {
    const [type, id] = b.dataset.k.split('-'), was = snap(type, +id);
    updateLib(type, +id, cur => Object.assign(cur || {}, { noUp: true }));
    const r = b.closest('.lup'), g = r.parentElement; r.remove(); if (!g.children.length) box.hidden = true;
    undoToast('Removed from Coming up', type, +id, was);
  });
}
/** An empty Watchlist or Continue Watching says what goes there (Watchlist: and offers this week's popular titles). */
function libEmpty(tab) {
  if (tab === 'watchlist') return `<div class="msg lib-empty"><span class="lib-art">${ic('bookmark')}</span><h3>${T('Save films and shows for later')}</h3>
    <p>${T('Tap the bookmark on any title and it waits here, on your phone, TV and the website.')}</p></div>
    <div class="lib-pop" hidden><h2 class="srch-h2 gutter">${T("Start with what's popular this week")}</h2><div class="rail gutter" id="lib-pop"></div></div>`;
  if (tab === 'continue') return `<div class="msg lib-empty"><span class="lib-art">${ic('history')}</span><h3>${T('Pick up right where you stopped')}</h3>
    <p>${T('Anything you start shows up here, even if you switch from your phone to the TV.')}</p><a class="btn acc" href="#/search">${ic('search')}${T('Find something to watch')}</a></div>`;
  return msg('Nothing here yet', 'Start watching something!');
}

// ---------------------------------------------------------------------------- Library → Coming up
// The next episodes of shows you follow and saved films that aren't out yet, by day. Same rules as the apps (data/Upcoming.kt).
const UP_MAX = 40;
/** The titles worth asking about, most recently touched first: shows you follow (saved or started), saved films you haven't seen. */
function upCandidates(lib, max = UP_MAX) {
  return lib.filter(e => (e.title || '').trim() && !e.noUp && (e.type === 'tv' ? (e.watch || e.season != null || (e.eps || []).length > 0) : e.type === 'movie' && e.watch && !e.watched))
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).slice(0, max);
}
function upDay(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const [y, m, d] = s.split('-').map(Number), t = Date.UTC(y, m - 1, d), back = new Date(t);
  return back.getUTCMonth() === m - 1 && back.getUTCDate() === d ? t : null;       // "2026-13-45" is not a day
}
/** Days from today to date (negative = past); null when either isn't a real date. */
function upDays(date, today) { const a = upDay(today), b = upDay(date); return a == null || b == null ? null : Math.round((b - a) / 864e5); }
/** What comes next for a library title → something coming up, or null: no date, already out, or more than a year away. */
function upItem(e, next, today) {
  const days = next && next.date ? upDays(next.date, today) : null;
  if (days == null || days < 0 || days > 365) return null;
  const tv = e.type === 'tv';
  return { type: e.type, id: e.id, title: e.title, poster: e.poster || null, date: next.date,
    season: tv ? next.season ?? null : null, episode: tv ? next.episode ?? null : null, name: tv ? String(next.name || '').trim() || null : null };
}
/** Soonest first (same day: by name), each title once, in the groups that have something. */
function upGroups(items, today) {
  const seen = new Set(), out = ['Today', 'Tomorrow', 'This week', 'Later'].map(bucket => ({ bucket, items: [] }));
  items.filter(i => !seen.has(i.type + '-' + i.id) && seen.add(i.type + '-' + i.id))
    .map(i => [upDays(i.date, today), i]).filter(([d]) => d != null && d >= 0)
    .sort((a, b) => a[0] - b[0] || a[1].title.toLowerCase().localeCompare(b[1].title.toLowerCase()))
    .forEach(([d, i]) => out[d === 0 ? 0 : d === 1 ? 1 : d <= 6 ? 2 : 3].items.push(i));
  return out.filter(g => g.items.length);
}
/** Library → Coming up: the page. Answers are kept for 3 hours, so coming back asks nothing again. */
const UP_CACHE = new Map();
async function upNext(type, id) {
  const k = type + '-' + id, hit = UP_CACHE.get(k);
  if (hit && Date.now() - hit.at < 3 * 3600e3) return hit.next;
  // one plain request: only dates and numbers are read, so no Arabic text is fetched alongside
  const d = await withTmdbKey(key => getJSON(`${tmdbUrl(key, `${type}/${id}`)}&language=en-US`));
  const n = d.next_episode_to_air, next = type === 'tv' ? (n ? { date: n.air_date, season: n.season_number, episode: n.episode_number, name: n.name } : null) : (d.release_date ? { date: d.release_date } : null);
  UP_CACHE.set(k, { at: Date.now(), next });
  return next;
}
function upCard(x, i, today) {
  const day = new Date(upDay(x.date)), lang = S.lang === 'ar' ? 'ar' : 'en', soon = upDays(x.date, today) <= 6;
  const top = day.toLocaleDateString(lang, soon ? { weekday: 'short', timeZone: 'UTC' } : { month: 'short', timeZone: 'UTC' });
  const line = x.type === 'tv' ? [x.season != null && x.episode != null ? `S${x.season} E${x.episode}` : '', x.name || ''].filter(Boolean).join(' · ') || T('Series') : T('Movie');
  return `<a class="poster fly" style="animation-delay:${Math.min(i, 12) * 28}ms" href="#/details/${x.type}/${x.id}" data-k="${x.type}-${x.id}" data-type="${x.type}" data-id="${x.id}" data-from="upcoming" data-title="${esc(x.title)}" data-poster="${esc(x.poster || '')}">
    <div class="art">${img(x.poster && IMG + 'w342' + x.poster, x.title)}<span class="leaf"><i>${esc(top)}</i><b>${day.getUTCDate()}</b></span></div>
    <div class="t">${esc(x.title)}</div><div class="y">${esc(line)}</div></a>`;
}
async function upcomingView(token) {
  const head = libHead('upcoming'), now = new Date(), today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const wanted = upCandidates(LIB), empty = () => msg('Nothing coming up yet', 'Save a show to your watchlist and its next episode appears here, with the day it comes out.');
  if (!wanted.length) { view.innerHTML = head + empty(); return; }
  view.innerHTML = `${head}<div class="gutter" style="padding-top:12px"><div class="grid">${Array.from({ length: 6 }, () => '<div class="sk" style="aspect-ratio:2/3"></div>').join('')}</div></div>`;
  let failed = 0; const items = [];
  for (let i = 0; i < wanted.length; i += 5) {       // five at a time
    const part = await Promise.all(wanted.slice(i, i + 5).map(e => upNext(e.type, e.id).then(n => upItem(e, n, today), () => { failed++; return null; })));
    if (token !== routeToken) return;
    items.push(...part.filter(Boolean));
  }
  const groups = upGroups(items, today);
  view.innerHTML = head + (groups.length
    ? groups.map(g => `<div class="rail-title gutter">${esc(T(g.bucket))}</div><div class="gutter"><div class="grid">${g.items.map((x, i) => upCard(x, i, today)).join('')}</div></div>`).join('')
    : failed === wanted.length ? msg("Couldn't load this page", 'Check your connection, then try again.', `<button class="btn acc" data-act="retry">${ic('replay')}${esc(T('Try again'))}</button>`) : empty());
}

// ============================================================================ catalog
function catalogInfo(kind, key) {
  if (kind === 'discover') { const d = DISCOVER.find(x => x.key === key), r = REGIONS[key];
    if (d && r) return { title: d.name, sub: d.sub, emoji: d.emoji, row: 'discover', scene: 'fx_' + DISCOVER_FX[key], c1: d.c1, c2: d.c2, mq: r.lists['pop-tv'][2], tq: r.lists['pop-tv'][2], sortable: false };
    return d && { title: d.name, sub: d.sub, emoji: d.emoji, row: 'discover', scene: 'fx_' + DISCOVER_FX[key], c1: d.c1, c2: d.c2, mq: '', tq: key === 'foryou' ? null : '', sortable: false }; }
  if (kind === 'service') { const s = SERVICES.find(x => x.key === key); return s && { title: s.name, sub: `Streaming now on ${s.name}`, service: s, c1: s.c1, c2: s.c2, sortable: true }; }
  if (kind === 'world') { const w = WORLD.find(x => x.key === key); return w && { title: w.name, sub: w.tq ? 'Series everyone is watching' : 'The best films', scene: 'tv_' + w.scene, c1: w.c1, c2: w.c2, mq: w.mq, tq: w.tq, sortable: true }; }
  if (kind === 'franchise') { const f = FRANCHISES.find(x => x.key === key); return f && { title: f.name, sub: 'Every film, in release order', franchise: f, scene: 'fx_' + f.fx, c1: f.c1, c2: f.c2, mq: franchiseQuery(f), tq: null, sortable: true, sorts: [ORDER_SORT, ...SORTS] }; }
  if (kind === 'studio') { const st = STUDIOS.find(x => x.key === key); return st && { title: st.name, studio: st, scene: 'fx_' + st.fx, c1: st.c1, c2: st.c2, mq: `with_companies=${st.cos}&vote_count.gte=50&primary_release_date.lte=${new Date().toISOString().slice(0, 10)}`, tq: null, sortable: true }; }
  if (kind === 'decade') { const d = DECADES.find(x => x.key === key); return d && { title: d.label, decade: d, row: 'decades', scene: 'dec_' + d.key, c1: d.c1, c2: d.c2, mq: decadeQuery(d), tq: null, sortable: true }; }
  const g = GENRES.find(x => x.key === key); return g && { title: g.name, sub: `The best ${g.name.toLowerCase()} titles`, genre: g.key, row: 'genres', scene: 'fx_' + (GENRE_FX[g.key] || 'sheen'), c1: g.c1, c2: g.c2, mq: g.mq, tq: g.tq, sortable: true };
}
/* cast: begin */
// What a cast row and an actor's page show, from TMDB's lists. Same rules as the apps' CastPicks (data/Credits.kt).
/** A series' cast, those in most episodes first (as TMDB orders them when it's the same number), each with the role they had most. */
const seriesCast = (c, max = 30) => [...new Map((c.cast || []).filter(a => a.name).map(a => [a.id, a])).values()]
  .sort((a, b) => (b.total_episode_count || 0) - (a.total_episode_count || 0) || (a.order ?? 999) - (b.order ?? 999)).slice(0, max)
  .map(a => ({ id: a.id, name: a.name, profile_path: a.profile_path, episodes: a.total_episode_count || 0, character: [...(a.roles || [])].sort((x, y) => (y.episode_count || 0) - (x.episode_count || 0))[0]?.character || '' }));
const SELF_GENRES = [10767, 10763, 10764];   // talk shows, news and reality: people are in them as themselves
const isSelf = c => !c.job && ((c.genre_ids || []).some(g => SELF_GENRES.includes(g)) || /\b(self|himself|herself|themselves|themself)\b|^(guest|host|presenter)\b|archive footage/i.test(c.character || '') || (!(c.character || '').trim() && (c.genre_ids || []).includes(99)));
/** "Mabel Mora / Mabel" → Mabel Mora; "Mavis (voice)" → "Mavis, voice". */
const roleName = c => String(c || '').split(' / ')[0].trim().replace(' (voice)', ', voice');
/** Every film and series someone is in that has a poster, each once, what's most popular first. [job]: what they did when they aren't in front of the camera. */
function castWorks(credits) {
  const groups = new Map();
  for (const c of [...(credits?.cast || []), ...(credits?.crew || []).filter(c => c.job === 'Director' || c.job === 'Creator')]) {
    if (!c.poster_path || (c.media_type !== 'movie' && c.media_type !== 'tv')) continue;
    const k = `${c.media_type}-${c.id}`; groups.has(k) ? groups.get(k).push(c) : groups.set(k, [c]);
  }
  return [...groups].map(([key, g]) => {
    const acted = g.filter(c => !c.job), real = acted.filter(c => !isSelf(c)), named = (real.length ? real : acted).find(c => (c.character || '').trim());
    return { key, x: g[0], role: roleName(named?.character), job: acted.length ? '' : g[0].job, self: acted.length > 0 && !real.length && acted.length === g.length,
      episodes: acted.reduce((n, c) => n + (c.episode_count || 0), 0), order: Math.min(99, ...acted.map(c => c.order ?? 99)), date: g[0].release_date || g[0].first_air_date || '' };
  }).sort((a, b) => (b.x.popularity || 0) * .6 + (b.x.vote_count || 0) / 400 - (a.x.popularity || 0) * .6 - (a.x.vote_count || 0) / 400);
}
/** What people know them from: titles many have seen, where they had more than a passing part; not [except] (the title you came from); the sequels of one that's there come after the others. [jobs]: a director's films count. */
function knownFor(works, max, except = '', jobs = false) {
  const part = w => w.job ? 1.4 : w.x.media_type === 'tv' ? Math.min(1, w.episodes / 10) : w.order < 3 ? 1.4 : w.order < 7 ? .9 : .35, score = w => Math.sqrt(w.x.vote_count || 0) * part(w);
  const l = works.filter(w => !w.self && (jobs || !w.job) && w.x.backdrop_path && w.key !== except).sort((a, b) => score(b) - score(a));
  const name = w => String(w.x.title || w.x.name || '').split(': ')[0].replace(/\s+(\d+|[IVX]+)$/, ''), seen = new Set(), first = l.filter(w => !seen.has(name(w)) && seen.add(name(w)));
  return [...first, ...l.filter(w => !first.includes(w))].slice(0, max);
}
/** The works behind a filter; "all" leaves out what they did as themselves, which has its own. */
const worksOf = (works, show, mine) => works.filter(w => show === 'yours' ? mine(w.key) : show === 'self' ? w.self : !w.self && (show === 'all' || w.x.media_type === show));
/** Whole years from [born] to [until] ("yyyy-MM-dd"); null when either isn't a full date. */
function ageAt(born, until) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(born || '') || !/^\d{4}-\d{2}-\d{2}$/.test(until || '')) return null;
  const n = until.slice(0, 4) - born.slice(0, 4) - (until.slice(5) < born.slice(5) ? 1 : 0);
  return n >= 0 && n <= 130 ? n : null;
}
/* cast: end */
let CAST_FROM = null;   // the card you pressed: who they play in the title you came from, for their page
const castFrom = (c, type, id, title) => { CAST_FROM = { person: c.id, character: roleName(c.character), episodes: c.episodes || 0, title, key: `${type}-${id}` }; };
/** The titles someone "is also in", for the line under a cast row. */
const alsoIn = async (id, type, title) => knownFor(castWorks((await api.person(id)).combined_credits), 3, `${type}-${title}`).map(w => w.x);
/** The cast under a title: the names on the photos. A series brings its guests a moment later; on a wide screen a line says where else you know the one you're on from. */
function castRow(type, d) {
  const box = $('#tp-cast'); if (!box) return;
  const row = $('.rail', box), line = $('.also', box), page = routeToken; let list = [], timer = null, on = 0, want = 0;
  const put = l => { list = l; box.hidden = !l.length; row.innerHTML = l.map(c => `<a class="who" href="#/person/${c.id}" data-who="${c.id}"><span class="who-p">${c.profile_path ? img(IMG + 'w342' + c.profile_path, '') : ic('user')}</span><span class="who-t"><b><bdi>${esc(c.name)}</bdi></b><small><bdi>${esc(roleName(c.character))}</bdi></small></span></a>`).join(''); };
  put((d.credits?.cast || []).slice(0, 30));
  if (type === 'tv') api.everyone(d.id).then(c => { const l = seriesCast(c); if (page === routeToken && l.length && !row.contains(document.activeElement) && !row.scrollLeft) put(l); }).catch(() => {});
  const at = e => { const a = e.target.closest?.('[data-who]'); return a && list.find(c => c.id === +a.dataset.who); };
  row.addEventListener('click', e => { const c = at(e); if (c) castFrom(c, type, d.id, titleOf(d)); });
  const look = e => {
    const c = at(e); if (!c || !line.offsetHeight) return; clearTimeout(timer); want = c.id; if (c.id === on) return;
    timer = setTimeout(async () => {
      const l = await alsoIn(c.id, type, d.id).catch(() => []); if (page !== routeToken || !line.isConnected || want !== c.id) return;
      on = c.id; line.innerHTML = l.length ? `<span><b><bdi>${esc(c.name)}</bdi></b>${T('is also in')}</span>${l.map(x => `<div><img src="${IMG}w300${esc(x.backdrop_path)}" alt=""><span><b><bdi>${esc(titleOf(x))}</bdi></b><small>${yearOf(x)}</small></span></div>`).join('')}` : '';
    }, 400);
  };
  row.addEventListener('focusin', look); row.addEventListener('mouseover', look);
}
/** Actor / director page: who they are, what you know them from, and every film and series they're in. */
async function personView(id, token) {
  view.innerHTML = `<div class="gutter" style="padding-top:80px">${'<div class="sk" style="height:140px;border-radius:20px"></div>'}</div>`;
  const p = await api.person(id);
  if (token !== routeToken) return;
  const from = CAST_FROM?.person === id ? CAST_FROM : null, today = new Date().toISOString().slice(0, 10);
  const works = castWorks(p.combined_credits), known = knownFor(works, 6, from?.key, p.known_for_department !== 'Acting');
  const inLib = k => { const [t, n] = k.split('-'); return libEntry(t, +n); }, mine = k => { const e = inLib(k); return !!e && (e.watched || (e.eps || []).length > 0 || !!isContinue(e)); };
  const says = w => w.self ? '' : w.job ? T(w.job) : w.role ? T('as %s').replace('%s', w.role) : '';
  const mark = k => { if (!mine(k)) return ''; const e = inLib(k), on = isContinue(e); return `<span class="apg-mk">${ic(on ? 'play' : 'check')}${on ? (e.type === 'tv' ? `S${e.season} E${e.episode}` : `${Math.round(progressOf(e) * 100)}%`) : T('Watched')}</span>`; };
  const shows = [['all', 'All'], ['yours', 'Yours'], ['movie', 'Movies'], ['tv', 'Shows'], ['self', 'As themselves']].map(([k, name]) => [k, name, worksOf(works, k, mine).length]).filter(x => x[2]);
  let show = shows[0]?.[0] === 'yours' ? shows.find(x => x[0] !== 'yours')?.[0] || 'yours' : shows[0]?.[0], newest = false;   // someone who is only ever themselves: that's what shows
  const age = p.deathday ? (p.birthday ? `${p.birthday.slice(0, 4)} – ${p.deathday.slice(0, 4)}` : '') : (n => n == null ? '' : T('%s years old').replace('%s', n))(ageAt(p.birthday, today));
  const facts = [p.known_for_department === 'Acting' ? T('Actor') : p.known_for_department && T(p.known_for_department), age, (p.place_of_birth || '').split(',').map(x => x.trim()).filter(Boolean).slice(0, 2).join(S.lang === 'ar' ? '، ' : ', ')].filter(Boolean);
  const as = from?.character && [`<b><bdi>${esc(from.character)}</bdi></b>`, `<bdi>${esc(from.title)}</bdi>`, from.episodes].reduce((t, x) => t.replace('%s', () => x), T(from.episodes ? '%s in %s, %s episodes' : '%s in %s'));
  view.innerHTML = `<div class="apg">
    <div class="apg-pic">${p.profile_path ? `<img src="${IMG}h632${esc(p.profile_path)}" alt="">` : ''}</div>
    <a class="icon-btn back" href="#" data-act="back" aria-label="${T('Back')}">${ic('back')}</a>
    <div class="apg-inf"><h1><bdi>${esc(p.name)}</bdi></h1>${facts.length ? `<p class="apg-f">${esc(facts.join(' · '))}</p>` : ''}${as ? `<p class="apg-as">${as}</p>` : ''}
      ${p.biography ? `<p class="apg-bio" dir="auto">${esc(p.biography)}</p><button class="apg-more" aria-expanded="false" hidden>${T('Read more')}</button>` : ''}</div>
    ${known.length ? `<h2 class="tp-h apg-h">${T('You know them from')}</h2><div class="rail apg-kn">${known.map(w => `<a class="kn" href="#/details/${w.x.media_type}/${w.x.id}">${img(IMG + 'w780' + w.x.backdrop_path, '')}<span><b><bdi>${esc(titleOf(w.x))}</bdi></b><small><bdi>${esc(says(w))}</bdi></small></span></a>`).join('')}</div>` : ''}
    ${shows.length ? `<div class="apg-flt" role="group" aria-label="${T('Filter')}">${shows.map(([k, name, n]) => `<button data-f="${k}" aria-pressed="${k === show}">${T(name)} <small>${n}</small></button>`).join('')}<button data-sort>${ic('unfold')}<span></span></button></div>` : ''}
    <div class="gutter"><div class="grid apg-g"></div></div></div>`;
  const list = () => {
    let l = worksOf(works, show, mine); if (newest) l = [...l].sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0);
    $('.apg-g', view).innerHTML = l.map((w, i) => posterCard({ ...w.x, line: says(w), mark: mark(w.key) }, i)).join('');
    const s = $('[data-sort]', view); if (s) { s.hidden = l.length < 2; $('span', s).textContent = T(newest ? 'Newest first' : 'Most popular first'); }
    view.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === show));
  };
  list();
  view.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { show = b.dataset.f; list(); });
  if ($('[data-sort]', view)) $('[data-sort]', view).onclick = () => { newest = !newest; list(); };
  const bio = $('.apg-bio', view), more = $('.apg-more', view);
  if (more) { more.hidden = bio.scrollHeight <= bio.clientHeight + 2; more.onclick = () => { const o = bio.classList.toggle('open'); more.textContent = T(o ? 'Show less' : 'Read more'); more.setAttribute('aria-expanded', o); }; }
}


// ============================================================================ Live TV
// Free, legal channels from iptv-org (streams the broadcasters publish themselves) + your own M3U / Xtream playlists.
const FREE_TV = 'https://iptv-org.github.io/iptv';
const TV_COUNTRIES = [['kw', 'Kuwait', '🇰🇼', '#007A3D', '#0B2A18'], ['sa', 'Saudi Arabia', '🇸🇦', '#006C35', '#032715'], ['ae', 'UAE', '🇦🇪', '#CE1126', '#2A0508'],
  ['qa', 'Qatar', '🇶🇦', '#8A1538', '#2A0612'], ['bh', 'Bahrain', '🇧🇭', '#CE1126', '#33060B'], ['om', 'Oman', '🇴🇲', '#DB161B', '#0A3B12'], ['eg', 'Egypt', '🇪🇬', '#C8A24B', '#2E2208'],
  ['iq', 'Iraq', '🇮🇶', '#007A3D', '#1A0505'], ['jo', 'Jordan', '🇯🇴', '#007A3D', '#140A0A'], ['lb', 'Lebanon', '🇱🇧', '#00A651', '#2A0505'], ['ara', 'All Arabic', '🌙', '#1E3A8A', '#0B1230']]
  .map(([key, name, emoji, c1, c2]) => ({ key, name, emoji, c1, c2, path: key === 'ara' ? 'languages/ara' : 'countries/' + key }));
const TV_CATS = [['news', 'News', '📰', '#B91C1C', '#2A0606'], ['sports', 'Sports', '⚽', '#16A34A', '#062A14'], ['kids', 'Kids', '🧸', '#F59E0B', '#3A2405'],
  ['movies', 'Movies', '🎬', '#7C3AED', '#1E0B3A'], ['series', 'Series', '📺', '#DB2777', '#3A0A20'], ['music', 'Music', '🎵', '#EC4899', '#3A0B26'],
  ['religious', 'Religious', '🕌', '#0F766E', '#04241F'], ['documentary', 'Documentary', '🌍', '#0EA5E9', '#052A3D'], ['entertainment', 'Entertainment', '✨', '#F97316', '#3A1805'],
  ['general', 'General', '📡', '#64748B', '#1A2230'], ['business', 'Business', '📈', '#22C55E', '#082A14'], ['culture', 'Culture', '🎭', '#A855F7', '#2A0B3A']]
  .map(([key, name, emoji, c1, c2]) => ({ key, name, emoji, c1, c2, group: name }));
const tvCache = {};
function parseM3U(text) {
  const out = []; let cur = null;
  const attr = (l, k) => { const m = l.match(new RegExp(k + '="([^"]*)"', 'i')); return m && m[1] ? m[1] : null; };
  for (const raw of text.split(/\r?\n/)) {
    const l = raw.trim();
    if (/^#EXTINF/i.test(l)) {
      const m = l.match(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/g); const idx = l.lastIndexOf(m ? m[m.length - 1] : ',');
      cur = { name: l.slice(idx + 1).trim(), logo: attr(l, 'tvg-logo'), groups: (attr(l, 'group-title') || '').split(';').map(x => x.trim()).filter(x => x && x !== 'Undefined') };
    } else if (/^#EXTGRP:/i.test(l) && cur && !cur.groups.length) cur.groups = [l.slice(8).trim()];
    else if (l && !l.startsWith('#') && cur) { out.push(Object.assign(cur, { url: l })); cur = null; }
  }
  return out;
}
const cleanName = n => n.replace(/\s*\[[^\]]*]/g, '').replace(/\s*\((\d{3,4}p|SD|HD)\)/g, '').trim();
const chNote = n => [...n.matchAll(/\[([^\]]*)]/g)].map(m => m[1]).join(' · ');
/* channel names: begin */
// Providers' names come dressed up ("##### THMANYAH F #####", "8K: STC THMANYAH ᴴᴰ", "UK| SPORT SD ᵛᴵᴾ"). For display only
// they're tidied as the apps' ChannelNames: decoration and the quality go, the quality comes back as a small tag, shouting
// capitals calm down (STC or BBC stay). Search keeps the raw names.
const CH_TINY = { 'ᴴ': 'H', 'ᴰ': 'D', 'ᵛ': 'V', 'ᴵ': 'I', 'ᴾ': 'P', 'ᴿ': 'R', 'ᴬ': 'A', 'ᵂ': 'W', 'ᴷ': 'K', 'ᴸ': 'L' };
const chPlain = s => [...String(s)].map(c => CH_TINY[c] || c).join('');
const CH_Q = /(?<![\p{L}\d])(8K|4K|UHD|FHD|HD|SD|RAW|VIP|HEVC|H265|60FPS|50FPS)(?![\p{L}\d])/giu;
/** The best quality written in a name (8K, 4K, FHD, HD, SD, RAW, VIP), or ''. */
function chQuality(raw) {
  const found = new Set([...chPlain(raw).matchAll(CH_Q)].map(m => m[1].toUpperCase()));
  const q = ['8K', '4K', 'UHD', 'FHD', 'HD', 'SD', 'RAW', 'VIP'].find(k => found.has(k) || (k === '4K' && found.has('UHD'))) || '';
  return q === 'UHD' ? '4K' : q;
}
const chCalm = s => s.split(' ').map(w => { const l = w.replace(/[^\p{L}]/gu, ''); return l.length > 3 && /^[A-Z]+$/.test(l) ? w.charAt(0) + w.slice(1).toLowerCase() : w; }).join(' ');
/** "##### THMANYAH F #####" → "Thmanyah F"; "8K: STC THMANYAH ᴴᴰ" → "STC Thmanyah". Nothing left → the raw name. */
function chName(raw) {
  const t = chPlain(raw).replace(/^\s*(8K|4K|UHD|FHD|HD|SD)\s*[:|\-]\s*/i, '').replace(CH_Q, ' ').replace(/[#★☆•●◆◇■□▶►|_~*=]+/g, ' ')
    .replace(/\s*[:\-]\s*$/, '').replace(/\s+/g, ' ').trim();
  return chCalm(t) || String(raw).trim();
}
/** "UK| SPORT SD ᵛᴵᴾ" → "UK · Sport"; "AR| THMANYAH 8K ⚽" → "AR · Thmanyah ⚽". */
function chGroup(raw) {
  const p = chPlain(raw || ''), cut = /^\s*([A-Za-z]{2,3})\s*[|:]\s*(.*)$/.exec(p);
  const head = cut ? cut[1].toUpperCase() : null, rest = cut ? cut[2] : p;
  const body = rest.trim() ? chName(rest) : '';
  return [head, body].filter(Boolean).join(' · ') || String(raw || '').trim();
}
/* channel names: end */
async function fetchText(url) { const r = await fetch(url, { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); }
async function tvList(key, load) { const c = tvCache[key]; if (c && Date.now() - c.t < 30 * 6e4) return c.v; const v = await load(); tvCache[key] = { t: Date.now(), v }; return v; }
async function freeChannels(cat) {
  if (cat.path) return tvList(cat.path, async () => parseM3U(await fetchText(`${FREE_TV}/${cat.path}.m3u`)));
  const lists = await Promise.all(['languages/ara', 'countries/kw', 'countries/sa', 'countries/ae'].map(p => tvList(p, async () => parseM3U(await fetchText(`${FREE_TV}/${p}.m3u`))).catch(() => [])));
  const seen = new Set(); return lists.flat().filter(ch => ch.groups.some(g => g.toLowerCase() === cat.group.toLowerCase()) && !seen.has(ch.url) && seen.add(ch.url));
}
const xtBase = s => { const b = s.server.trim().replace(/\/+$/, ''); return /^https?:\/\//.test(b) ? b : 'http://' + b; };
const xtApi = (s, action) => `${xtBase(s)}/player_api.php?username=${encodeURIComponent(s.username)}&password=${encodeURIComponent(s.password)}${action ? '&action=' + action : ''}`;
/** "…/get.php?username=X&password=Y" links are Xtream servers — read them through the API instead. */
function xtFromLink(src) {
  try { const u = new URL(src.url); if (!u.pathname.endsWith('get.php')) return null; const user = u.searchParams.get('username'), pass = u.searchParams.get('password');
    return user && pass ? Object.assign({}, src, { kind: 'xtream', server: u.origin, username: user, password: pass }) : null; } catch { return null; }
}
async function sourceChannels(src0) {
  const src = src0.kind === 'xtream' ? src0 : (xtFromLink(src0) || src0);
  return tvList('src:' + src.id + src.url + src.server + src.username, async () => {
    if (src.kind !== 'xtream') { const list = parseM3U(await fetchText(src.url)); if (!list.length) throw new Error("That link didn't return a channel list"); return list; }
    const [cats, streams] = await Promise.all([getJSON(xtApi(src, 'get_live_categories')).catch(() => []), getJSON(xtApi(src, 'get_live_streams'))]);
    const names = Object.fromEntries((cats || []).map(c => [String(c.category_id), c.category_name]));
    return (streams || []).map(o => ({ name: o.name || 'Channel ' + o.stream_id, logo: /^http/.test(o.stream_icon || '') ? o.stream_icon : null,
      groups: names[String(o.category_id)] ? [names[String(o.category_id)]] : [], url: `${xtBase(src)}/live/${src.username}/${src.password}/${o.stream_id}.m3u8` }));
  });
}
function playChannel(list, i) {
  const ch = list[i]; if (!ch) return;
  S.recents = [{ name: cleanName(ch.name), url: ch.url, logo: ch.logo || null, group: ch.groups[0] || '' }, ...(S.recents || []).filter(x => x.url !== ch.url)].slice(0, 20); saveSettings();
  PLAYER.channels = list; PLAYER.chIndex = i;
  startPlayer({ type: 'live', id: null, local: true, title: chName(cleanName(ch.name)), subtitle: `${i + 1} · ${ch.groups[0] ? chGroup(ch.groups[0]) : T('Live TV')}`, url: ch.url });
}
function toggleFav(ch, card) {
  const has = (S.favs || []).some(x => x.url === ch.url);
  if (!has && card) flyTo(card, '❤', '#FF4D6D', true);   // a heart pops out and settles in the corner
  S.favs = has ? S.favs.filter(x => x.url !== ch.url) : [...(S.favs || []), { name: cleanName(ch.name), url: ch.url, logo: ch.logo || null, group: ch.groups[0] || '' }];
  saveSettings(); toast(T(has ? 'Removed from Favourites' : 'Added to Favourites'));
}
const savedToCh = x => ({ name: x.name, url: x.url, logo: x.logo, groups: x.group ? [x.group] : [] });
function chCard(ch, i, favs) {
  const note = chNote(ch.name), sub = [ch.groups[0] && chGroup(ch.groups[0]), note].filter(Boolean).map(x => T(x)).join(' · '), q = chQuality(ch.name);
  return `<button class="ch" data-i="${i}"><span class="ch-logo">${ch.logo ? `<img src="${esc(ch.logo)}" alt="" loading="lazy" data-err="remove">` : ''}<b class="ch-ph">${esc(chName(cleanName(ch.name)).replace(/[^\p{L}\p{N}]/gu, '').slice(0, 3).toUpperCase())}</b><span class="ch-live">${T('LIVE')}</span>${favs.has(ch.url) ? `<span class="ch-fav">${ic('star')}</span>` : ''}</span>
    <span class="ch-name">${esc(chName(cleanName(ch.name)))}${q ? `<em class="ch-q q${q}">${q}</em>` : ''}</span>${sub ? `<span class="dim ch-sub">${esc(sub)}</span>` : ''}</button>`;
}
function bindChannels(box, list, from = 0) {
  [...box.querySelectorAll('.ch')].slice(from).forEach(b => {
    let t = null, long = false;
    b.onpointerdown = () => { long = false; t = setTimeout(() => { long = true; toggleFav(list[+b.dataset.i], b.querySelector('.ch-logo')); }, 550); };
    b.onpointerup = b.onpointerleave = () => clearTimeout(t);
    b.oncontextmenu = e => { e.preventDefault(); };
    b.onclick = () => { if (!long) playChannel(list, +b.dataset.i); };
  });
}
const tvTile = (c, i, href, label, emoji, scene, extra = '') => `<a class="tile genre tv" href="${href}" style="${tileStyle(c.c1, c.c2, i)}"><canvas data-scene="${scene}" data-i="${i}"></canvas>${extra}<span class="lbl"><b>${emoji} ${esc(label)}</b></span></a>`;

// ---- Football: live scores, fixtures and results (ESPN's public scoreboard, same leagues as the apps)
const LEAGUES = [['ksa.1', 'Saudi Pro League', 'دوري روشن السعودي'], ['afc.champions', 'AFC Champions League', 'دوري أبطال آسيا'], ['egy.1', 'Egyptian Premier League', 'الدوري المصري'],
  ['uefa.champions', 'Champions League', 'دوري أبطال أوروبا'], ['eng.1', 'Premier League', 'الدوري الإنجليزي'], ['esp.1', 'LaLiga', 'الدوري الإسباني'], ['ita.1', 'Serie A', 'الدوري الإيطالي'],
  ['ger.1', 'Bundesliga', 'الدوري الألماني'], ['fra.1', 'Ligue 1', 'الدوري الفرنسي'], ['uefa.europa', 'Europa League', 'الدوري الأوروبي'], ['uefa.europa.conf', 'Conference League', 'دوري المؤتمر الأوروبي'],
  ['por.1', 'Liga Portugal', 'الدوري البرتغالي'], ['ned.1', 'Eredivisie', 'الدوري الهولندي'], ['tur.1', 'Süper Lig', 'الدوري التركي'], ['eng.fa', 'FA Cup', 'كأس الاتحاد الإنجليزي'],
  ['eng.league_cup', 'Carabao Cup', 'كأس الرابطة الإنجليزية'], ['esp.copa_del_rey', 'Copa del Rey', 'كأس ملك إسبانيا'], ['ita.coppa_italia', 'Coppa Italia', 'كأس إيطاليا'],
  ['ger.dfb_pokal', 'DFB-Pokal', 'كأس ألمانيا'], ['fifa.world', 'FIFA World Cup', 'كأس العالم'], ['fifa.worldq.afc', 'World Cup Qualifiers (Asia)', 'تصفيات كأس العالم – آسيا'],
  ['fifa.worldq.uefa', 'World Cup Qualifiers (Europe)', 'تصفيات كأس العالم – أوروبا'], ['uefa.nations', 'UEFA Nations League', 'دوري الأمم الأوروبية'], ['fifa.cwc', 'FIFA Club World Cup', 'كأس العالم للأندية'],
  ['fifa.friendly', 'International Friendlies', 'مباريات ودية دولية'], ['usa.1', 'MLS', 'الدوري الأمريكي']].map(([key, name, ar]) => ({ key, name, ar }));
let matchCache = null;
async function soccerMatches() {
  if (matchCache && Date.now() - matchCache.t < 45000) return matchCache.v;
  const now = Date.now(), from = now - 3 * 864e5, to = now + 7 * 864e5;
  const months = [...new Set([from, now, to].map(t => new Date(t).toISOString().slice(0, 7).replace('-', '')))];
  const side = o => { const t = o.team || {}; return { id: String(t.id || ''), name: t.displayName || t.name || '', short: t.shortDisplayName || t.abbreviation || '', logo: t.logo || t.logos?.[0]?.href || null, color: /^[0-9a-f]{6}$/i.test(t.color || '') ? t.color : null, score: o.score ?? null, winner: !!o.winner }; };
  const lists = await Promise.all(LEAGUES.flatMap(lg => months.map(m => getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${lg.key}/scoreboard?dates=${m}`, 12000).then(j => (j.events || []).map(e => {
    try {
      const c = e.competitions[0], st = e.status || c.status, ty = st.type || {}, cs = c.competitors || [];
      const home = cs.find(x => x.homeAway === 'home') || cs[0], away = cs.find(x => x.homeAway === 'away') || cs[1];
      return { id: e.id, league: lg, start: Date.parse(e.date), state: ty.state, clock: st.displayClock || '', detail: ty.shortDetail || ty.detail || '',
        home: side(home), away: side(away), tv: [...new Set((c.broadcasts || []).flatMap(b => b.names || []))] };
    } catch { return null; }
  }).filter(Boolean)).catch(() => []))));
  const seen = new Set();
  const v = lists.flat().filter(m => m.start >= from && m.start <= to && !seen.has(m.id) && seen.add(m.id)).sort((a, b) => a.start - b.start);
  v.forEach(m => { m.live = m.state === 'in'; m.finished = m.state === 'post'; m.upcoming = m.state === 'pre' && !/postpon|cancel/i.test(m.detail); });
  if (v.length) matchCache = { t: Date.now(), v };
  return v;
}
function dayLabel(t) {
  const d = new Date(t), key = x => x.toDateString(), today = new Date();
  const shift = n => { const x = new Date(); x.setDate(x.getDate() + n); return key(x); };
  return key(d) === key(today) ? T('Today') : key(d) === shift(1) ? T('Tomorrow') : key(d) === shift(-1) ? T('Yesterday')
    : d.toLocaleDateString(S.lang === 'ar' ? 'ar' : undefined, { weekday: 'long', day: 'numeric', month: 'long' });
}
/** A time of day to read. Arabic: 12-hour with ص / م, never AM / PM (same as the apps). Otherwise as the browser writes it. */
function clockText(t, opts = { hour: '2-digit', minute: '2-digit' }, locale = []) {
  const d = new Date(t);
  if (S.lang === 'ar') { const h = d.getHours(); return `${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')} ${h < 12 ? 'ص' : 'م'}`; }
  return d.toLocaleTimeString(locale, opts);
}
const hhmm = t => clockText(t);
/**
 * Channels in your playlists that should be showing this match: the broadcasters the feed lists, plus the usual
 * Arabic-region broadcaster of the competition (beIN SPORTS for the big European leagues, SSC / Thmanyah for the
 * Saudi league …). Best first: the exact channel name, then 4K / FHD / HD.
 */
function channelsForMatch(m, channels) {
  const k = m.league.key;
  const region = k === 'ksa.1' ? ['ssc', 'thmanyah', 'shahid'] : k === 'egy.1' ? ['ontime', 'on sport', 'ssc'] : k.startsWith('afc') || k.startsWith('fifa.worldq.afc') ? ['ssc', 'bein sport', 'alkass'] : k === 'tur.1' ? ['bein sport', 's sport'] : ['bein sport'];
  // whole words only (as the apps): "SSC" must be a word of the channel's name, not three letters inside "Classic"
  const len = w => w.join('').length;
  const names = [...new Map([...m.tv, ...region].map(matchWords).filter(w => len(w) >= 3).map(w => [w.join(' '), w])).values()];
  const teams = [m.home.name, m.away.name, m.home.short, m.away.short].map(matchWords).filter(w => len(w) >= 4);
  const seen = new Set();
  return channels.map(ch => {
    const n = matchWords(cleanName(ch.name)); let score = 0;
    names.forEach((tv, i) => {
      let e = tv.length; while (e > 0 && /^\d+$/.test(tv[e - 1])) e--;
      const base = tv.slice(0, e);
      if (hasRun(n, tv)) score = Math.max(score, 30 - i); else if (base.length && base.length < tv.length && hasRun(n, base)) score = Math.max(score, 15 - i);
    });
    if (teams.some(t => hasRun(n, t))) score += 20;
    const q = cleanName(ch.name).toLowerCase();   // the copy's quality from the name as written ("4K" is one word there)
    return score ? [ch, score * 10 + (/\b(4k|8k|uhd)\b/.test(q) ? 4 : /\bfhd\b/.test(q) ? 3 : /\bhd\b/.test(q) ? 2 : /\bsd\b/.test(q) ? -1 : 0)] : null;
  }).filter(Boolean).sort((a, b) => b[1] - a[1]).map(x => x[0]).filter(ch => !seen.has(ch.url) && seen.add(ch.url)).slice(0, 24);
}
/** A name as lower-case words, letters and numbers apart ("SSC1 HD" → ssc, 1, hd; "Sports" → sport), as the apps. */
const matchWords = s => (String(s).toLowerCase().match(/\p{L}+|\d+/gu) || []).map(w => w === 'sports' ? 'sport' : w);
/** True when [run] appears in [words], one after another. */
const hasRun = (words, run) => run.length > 0 && run.length <= words.length && words.some((_, i) => i <= words.length - run.length && run.every((w, j) => words[i + j] === w));
/** Remind me before this match (synced: your phone and TV remind you, 15 minutes before kick-off). */
const matchReminded = m => (S.alerts || []).some(x => x.id === m.id);
function toggleRemind(m) {
  const on = matchReminded(m);
  S.alerts = on ? S.alerts.filter(x => x.id !== m.id) : [...(S.alerts || []).filter(x => x.start > Date.now() - 3 * 3600e3),
    { id: m.id, title: `${m.home.name} vs ${m.away.name}`, league: m.league.name, start: m.start, tv: m.tv[0] || '' }];
  saveSettings(); toast(T(on ? 'Reminder off' : 'We’ll remind you on your phone and TV'));
}
const mCrest = (sd, cls = 'mp-cr') => `<span class="${cls}" style="--tc:${teamColor(sd.color, sd.id)}">${sd.logo ? `<img src="${esc(sd.logo)}" alt="" loading="lazy" data-err="hide">` : `<b>${esc((sd.short || sd.name || '').slice(0, 3).toUpperCase())}</b>`}</span>`;
/** The scoreboard at the top of a match's panel: competition, where it's on, both teams, the score or kick-off. */
function matchBoard(m, lineups = false) {
  const mid = m.live ? `<b class="mp-score">${esc(m.home.score ?? 0)} – ${esc(m.away.score ?? 0)}</b><span class="mt-live"><i></i>${esc(m.clock || m.detail)}</span>`
    : m.finished ? `<b class="mp-score">${esc(m.home.score)} – ${esc(m.away.score)}</b><small>${esc(m.detail || 'FT')}</small>` : `<b class="mp-score">${esc(hhmm(m.start))}</b><small>${esc(dayLabel(m.start))}</small>`;
  return `<div class="mp-board" style="--h:${teamColor(m.home.color, m.home.id)};--a:${teamColor(m.away.color, m.away.id)}"><div class="mp-top"><span>${esc(S.lang === 'ar' ? m.league.ar : m.league.name)}</span>${m.tv.length ? `<span>${ic('livetv')}${esc(m.tv.slice(0, 2).join(' · '))}</span>` : ''}</div>
    <div class="mp-row">${team(m.home, 'home')}<span class="mp-mid">${mid}</span>${team(m.away, 'away')}</div></div>`;
  function team(sd, k) {
    return lineups ? `<button class="mp-team mp-lu" data-lu="${k}">${mCrest(sd)}<b>${esc(sd.name)}</b><small class="mp-lul">${T('Lineup')}${ic('chevR')}</small></button>`
      : `<span class="mp-team">${mCrest(sd)}<b>${esc(sd.name)}</b></span>`;
  }
}

// ---------------------------------------------------------------------------- lineups (tap a crest on the scoreboard)
const luCache = new Map();
/** A match's detail from ESPN (lineups among it): 3 min for a match to come (so the official XI shows soon), longer once played. */
async function luSummary(lg, id, keep) {
  const c = luCache.get(id);
  if (c && Date.now() - c.t < keep) return c.v;
  const v = await getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${lg.key}/summary?event=${id}`, 12000);
  luCache.set(id, { t: Date.now(), v });
  return v;
}
/** How far up the pitch a position plays (1 defence … 5 attack), and its side (−2 wide right … 2 wide left), from ESPN's "CD-R", "AM", "LB"… */
function luDepth(pos) {
  const b = String(pos || '').toUpperCase().replace(/\s/g, '').split('-')[0];
  return /^(D|CD|CB|RB|LB|SW)$/.test(b) || b.startsWith('CD') ? 1 : b.endsWith('WB') ? 1.5 : /^(DM|CDM)/.test(b) ? 2 : /^(AM|CAM)/.test(b) ? 4
    : /^(RW|LW|RF|LF)$/.test(b) ? 4.5 : /^(F|FW)$/.test(b) || /^(CF|ST)/.test(b) ? 5 : 3;
}
function luSide(pos) {
  const p = String(pos || '').toUpperCase().replace(/\s/g, '');
  return p.length > 1 && p[0] === 'R' ? -2 : p.endsWith('-R') ? -1 : p.length > 1 && p[0] === 'L' ? 2 : p.endsWith('-L') ? 1 : 0;
}
/** [teamId]'s lineup in a match detail: { formation, starters, bench, lines } (lines from the keeper up, each from the team's right to its left). */
function luParse(j, teamId) {
  const r = (j?.rosters || []).find(x => String(x.team?.id) === String(teamId));
  if (!r) return null;
  const ps = (r.roster || []).map(o => ({ starter: !!o.starter, n: String(o.jersey ?? ''), name: o.athlete?.displayName || o.athlete?.fullName || '', pos: o.position?.abbreviation || '', place: +o.formationPlace || 0 })).filter(p => p.name);
  const starters = ps.filter(p => p.starter), bench = ps.filter(p => !p.starter);
  if (starters.length < 11) return null;
  const formation = typeof r.formation === 'string' ? r.formation : r.formation?.summary || '';
  const keeper = starters.find(p => /^G/i.test(p.pos)) || starters.find(p => p.place === 1) || starters[0];
  const rest = starters.filter(p => p !== keeper).sort((a, b) => luDepth(a.pos) - luDepth(b.pos) || a.place - b.place);
  let counts = formation.split('-').map(Number).filter(n => n > 0);
  if (counts.reduce((a, b) => a + b, 0) !== rest.length) { const g = {}; rest.forEach(p => { const k = Math.floor(luDepth(p.pos)); g[k] = (g[k] || 0) + 1; }); counts = Object.keys(g).sort().map(k => g[k]); }
  const lines = [[keeper]]; let at = 0;
  counts.forEach(n => { lines.push(rest.slice(at, at + n).sort((a, b) => luSide(a.pos) - luSide(b.pos))); at += n; });
  return { formation: formation || null, starters, bench, lines: lines.filter(l => l.length) };
}
/** The team's official lineup, or before it's announced the XI that started its last played match (official: false). */
async function luLineup(m, sd) {
  const now = await luSummary(m.league, m.id, m.upcoming ? 180000 : 900000).catch(() => null);
  const off = now && luParse(now, sd.id);
  if (off) return { ...off, official: true };
  if (!m.upcoming) return null;
  const sch = await getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${m.league.key}/teams/${sd.id}/schedule`, 12000).catch(() => null);
  const last = (sch?.events || []).filter(e => { const st = e.competitions?.[0]?.status || e.status; return st?.type?.state === 'post' && Date.parse(e.date) < m.start; })
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))[0];
  if (!last) return null;
  const prev = await luSummary(m.league, last.id, 6 * 3600e3).catch(() => null);
  const xi = prev && luParse(prev, sd.id);
  return xi ? { ...xi, bench: [], official: false } : null;
}
/** A team's lineup in the sheet: switch teams, Expected XI / Official, the formation, the XI on a pitch, then the bench (or when the official one comes). */
function lineupSheet(m, k, back) {
  const sd = m[k], short = n => { let w = n.trim().split(/\s+/); while (w.length > 1 && w.join(' ').length > 13) w = w.slice(1); return w.join(' '); };
  const root = sheet('', [], `<div class="mp lu"><div class="lu-head"><button class="lu-back" id="lu-back" aria-label="${esc(T('Back'))}">${ic('back')}</button><div><b>${esc(m.home.name)} ${T('vs')} ${esc(m.away.name)}</b><small>${esc(S.lang === 'ar' ? m.league.ar : m.league.name)}</small></div></div>
    <div class="lu-sw">${['home', 'away'].map(x => `<button class="lu-seg ${x === k ? 'on' : ''}" data-k="${x}" style="--tc:${teamColor(m[x].color, m[x].id)}">${mCrest(m[x], 'mp-cr sm')}${esc(m[x].short || m[x].name)}</button>`).join('')}</div>
    <div id="lu-body"><div class="sk lu-sk"></div></div></div>`);
  const box = $('.lu', root);
  $('#lu-back', box).onclick = back;
  box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (b.dataset.k !== k) lineupSheet(m, b.dataset.k, back); });
  setTimeout(() => $('.lu-seg.on', box)?.focus(), 30);
  const draw = l => {
    const body = $('#lu-body', box);
    if (!body?.isConnected) return false;
    if (!l) { body.innerHTML = `<p class="dim lu-none">${T('No lineup for this match yet.')}</p>`; return true; }
    const c = teamColor(sd.color, sd.id), n = l.lines.length;
    body.innerHTML = `<div class="lu-st"><span class="lu-chip ${l.official ? 'ok' : 'ex'}">${ic(l.official ? 'check' : 'hourglass')}<b>${T(l.official ? 'Official lineup' : 'Expected XI')}</b>${l.official ? '' : `<small>· ${T('who started their last match')}</small>`}</span>${l.formation ? `<b class="lu-f" dir="ltr">${esc(l.formation)}</b>` : ''}</div>
      <div class="lu-pitch ${l.official ? '' : 'ex'}" dir="ltr" style="--tc:${c}"><i class="lu-c"></i>${l.lines.map((row, i) => row.map((p, j) => `<span class="lu-p" style="left:${((row.length - j) / (row.length + 1) * 100).toFixed(1)}%;top:${((0.86 - i * (0.66 / Math.max(1, n - 1))) * 100).toFixed(1)}%"><i>${esc(p.n)}</i><b>${esc(short(p.name))}</b></span>`).join('')).join('')}</div>
      ${l.official ? (l.bench.length ? `<div class="mp-h"><span>${T('Bench')}</span></div><div class="lu-bench">${l.bench.map(p => `<button class="lu-b"><i>${esc(p.n)}</i><b>${esc(p.name)}</b><small>${esc(p.pos)}</small></button>`).join('')}</div>` : '')
        : `<div class="mp-card lu-note">${ic('info')}<small>${T('The official lineup replaces this on its own when it’s announced, usually an hour before kick-off.')}</small></div>`}`;
    return true;
  };
  (async () => {
    for (;;) {
      const l = await luLineup(m, sd).catch(() => null);
      if (!draw(l) || l?.official || !m.upcoming) return;
      await new Promise(r => setTimeout(r, 180000));
    }
  })();
}
/** Tap a live / upcoming match: the scoreboard, Remind me, then the channels in your playlists showing it (best
 *  first, as the apps), and Follow either team. */
async function watchMatch(m, redraw) {
  const ids = new Set((S.teams || []).map(x => String(x.id))), sw = on => `<button class="switch ${on ? 'on' : ''}" role="switch" aria-checked="${on}" id="mp-rem"></button>`;
  const root = sheet('', [], `<div class="mp">${matchBoard(m, true)}
    ${m.upcoming ? `<div class="mp-card mp-rem"><span class="ap-disc" style="--c:#FFB547">${ic('bell')}</span><div><b>${T('Remind me')}</b><small>${T('15 min before kick-off')} · ${esc(hhmm(m.start - 15 * 60000))}</small></div>${sw(matchReminded(m))}</div>` : ''}
    <div class="mp-h"><span>${T('Watch on your channels')}</span><small id="mp-n"></small></div><div id="mp-ch"><div class="sk mp-sk"></div><div class="sk mp-sk"></div></div>
    ${(S.iptv || []).length ? `<button class="mp-search" id="mp-find">${ic('search')}${esc(`${T('Search all channels for')} “${m.home.name}”`)}</button>` : ''}
    <div class="mp-follow">${[m.home, m.away].map(sd => `<button class="mp-fl ${ids.has(sd.id) ? 'on' : ''}" data-f="${esc(sd.id)}">${mCrest(sd, 'mp-cr sm')}${esc(`${T(ids.has(sd.id) ? 'Following' : 'Follow')} ${sd.short || sd.name}`)}</button>`).join('')}</div></div>`);
  const box = $('.mp', root);
  box.querySelectorAll('[data-lu]').forEach(b => b.onclick = () => lineupSheet(m, b.dataset.lu, () => watchMatch(m, redraw)));
  $('#mp-find', box)?.addEventListener('click', () => { closeSheet(); location.hash = '#/livetv'; setTimeout(() => { const q = $('#lt-q'); if (q) { q.value = m.home.name; q.dispatchEvent(new Event('input')); q.focus(); } }, 400); });
  $('#mp-rem', box)?.addEventListener('click', e => { toggleRemind(m); e.currentTarget.classList.toggle('on', matchReminded(m)); redraw?.(); });
  box.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const sd = [m.home, m.away].find(x => x.id === b.dataset.f); toggleTeam(sd); const on = (S.teams || []).some(x => String(x.id) === sd.id);
    b.classList.toggle('on', on); b.lastChild.textContent = `${T(on ? 'Following' : 'Follow')} ${sd.short || sd.name}`; redraw?.(); });
  const lists = await Promise.all([...(S.iptv || []).map(p => sourceChannels(p).catch(() => [])), freeChannels(TV_CATS.find(c => c.key === 'sports')).catch(() => [])]);
  const picks = channelsForMatch(m, lists.flat()), list = $('#mp-ch', box);
  if (!list || !list.isConnected) return;
  $('#mp-n', box).textContent = picks.length ? `${picks.length} ${T('found')}` : '';
  const qual = n => ['8K', '4K', 'FHD', 'HD'].includes(chQuality(n)) ? chQuality(n) : '';
  const badge = n => cleanName(n).replace(/[^\p{L}\p{N}]/gu, '').slice(0, 4).toUpperCase();
  list.innerHTML = picks.length ? picks.slice(0, 8).map((ch, i) => { const q = qual(ch.name);
      return `<button class="mp-chn ${i ? '' : 'best'}" data-i="${i}"><span class="mp-bd" style="--c:${['#2563EB', '#7C3AED', '#0D9488', '#EA580C'][i % 4]}">${esc(badge(ch.name))}</span><span class="mp-cn"><b>${esc(chName(cleanName(ch.name)))}${q ? `<em class="q${q}">${q}</em>` : ''}</b><small>${esc(ch.groups?.[0] ? chGroup(ch.groups[0]) : '')}</small></span>${i ? '' : `<span class="mp-best">${T('Best')}</span>`}${ic('play')}</button>`; }).join('')
    : `<div class="mp-card mp-none"><b>${T('None of your channels has this match')}</b><small>${esc(m.tv.length ? `${T('Shown on')}: ${m.tv.join(', ')}` : T("Add your TV provider's playlist in Live TV → My playlists"))}</small></div>`;
  list.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { closeSheet(); playChannel(picks, +b.dataset.i); });
}
/** A competition's part of the world, as the apps group them. */
const leagueRegion = k => /^(ksa|afc|egy)/.test(k) ? 'Gulf & Arab' : k.startsWith('fifa') || k === 'uefa.nations' ? 'International'
  : /\.fa$|cup|copa|coppa|pokal/.test(k) ? 'Cups' : k.startsWith('usa') ? 'Americas' : 'Europe';
/** Every competition by region: tap shows only that one (or all), ★ stars it (starred ones come first in the row). */
function competitionsSheet(list, onPick, redraw) {
  const starred = new Set(S.favLeagues || []), liveIn = k => list.filter(m => m.live && m.league.key === k).length;
  const regions = [...new Set(LEAGUES.map(lg => leagueRegion(lg.key)))];
  const root = sheet('Competitions', [], `<div class="mp"><p class="dim" style="margin:0">${T('Star the ones you follow: they come first in the row.')}</p>
    <button class="mp-card mp-act" data-pick="">${ic('soccer')}<b>${T('All competitions')}</b></button>
    ${regions.map(r => `<div class="mp-h"><span>${T(r)}</span></div><div class="cp-grid">${LEAGUES.filter(lg => leagueRegion(lg.key) === r).map(lg => { const n = liveIn(lg.key), on = starred.has(lg.key);
      return `<div class="cp-lg ${on ? 'on' : ''}"><button class="cp-go" data-pick="${lg.key}"><b>${esc(S.lang === 'ar' ? lg.ar : lg.name)}</b>${n ? `<small class="cp-live">${n} ${T('live')}</small>` : ''}</button><button class="cp-star" data-star="${lg.key}" aria-label="${esc(T(on ? 'Unstar' : 'Star'))}">${on ? '★' : '☆'}</button></div>`; }).join('')}</div>`).join('')}</div>`);
  root.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { closeSheet(); onPick(b.dataset.pick || null); });
  root.querySelectorAll('[data-star]').forEach(b => b.onclick = () => { const k = b.dataset.star;
    S.favLeagues = starred.has(k) ? S.favLeagues.filter(x => x !== k) : [...(S.favLeagues || []), k]; saveSettings(); redraw(); competitionsSheet(list, onPick, redraw); });
}
/** Hold a match: both teams as cards (Follow / Following in one press, what's next for each), Remind me, Share. */
function holdMatch(m, all, redraw) {
  const next = sd => all.filter(x => x !== m && (x.home.id === sd.id || x.away.id === sd.id) && !x.finished).sort((a, b) => a.start - b.start)[0];
  const card = sd => { const n = next(sd), other = n && (n.home.id === sd.id ? n.away : n.home), on = (S.teams || []).some(x => String(x.id) === sd.id);
    return `<div class="mh-card" style="--tc:${teamColor(sd.color, sd.id)}">${mCrest(sd)}<b>${esc(sd.name)}</b><small>${esc(n ? `${T('Next')}: ${T('vs')} ${other.short || other.name} · ${dayLabel(n.start)} ${hhmm(n.start)}` : T('No matches in the next few days'))}</small>
      <button class="mp-fl ${on ? 'on' : ''}" data-f="${esc(sd.id)}">${ic('star')}${T(on ? 'Following' : 'Follow')}</button></div>`; };
  const root = sheet(`${m.home.name} ${T('vs')} ${m.away.name}`, [], `<div class="mp"><div class="mh-cards">${card(m.home)}${card(m.away)}</div>
    ${m.upcoming ? `<button class="mp-card mp-act" id="mh-rem"><span class="ap-disc" style="--c:#FFB547">${ic('bell')}</span><b>${T(matchReminded(m) ? 'Reminder on' : 'Remind me for this match')}</b></button>` : ''}
    <button class="mp-card mp-act" id="mh-share"><span class="ap-disc" style="--c:#7FB2FF">${ic('share')}</span><b>${T('Share')}</b></button></div>`);
  root.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const sd = [m.home, m.away].find(x => x.id === b.dataset.f); toggleTeam(sd); redraw?.(); holdMatch(m, all, redraw); });
  $('#mh-rem', root)?.addEventListener('click', () => { toggleRemind(m); redraw?.(); holdMatch(m, all, redraw); });
  $('#mh-share', root).onclick = () => { const t = `${m.home.name} vs ${m.away.name} · ${S.lang === 'ar' ? m.league.ar : m.league.name} · ${dayLabel(m.start)} ${hhmm(m.start)}${m.tv[0] ? ' · ' + m.tv[0] : ''}`;
    closeSheet(); navigator.share ? navigator.share({ text: t }).catch(() => {}) : navigator.clipboard?.writeText(t).then(() => toast(T('Copied'))); };
}
/* soccer helpers: begin */
/** Played: finished with a score (a postponed or cancelled match also ends as "post" in the feed, without one). */
const played = m => m.finished && m.home.score != null && m.away.score != null && !/postpon|cancel/i.test(m.detail || '');
/** Results: yesterday's and today's; if there were none, the last day that had any (as in the apps). */
function recentResults(list, now = Date.now()) {
  const sod = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const done = list.filter(m => played(m) && m.start <= now).sort((a, b) => b.start - a.start);
  const recent = done.filter(m => m.start >= sod(now) - 864e5);
  if (recent.length) return recent;
  return done.length ? done.filter(m => m.start >= sod(done[0].start)) : [];
}
/** The Soccer tab's rows, in the apps' order: Live now, Today, Tomorrow, Coming up, Results (empty rows left out). */
function soccerRows(list, now = Date.now()) {
  const day = t => new Date(t).toDateString(), today = day(now), tomorrow = day(now + 864e5);
  const later = m => m.start > now && day(m.start) !== today && day(m.start) !== tomorrow;
  return [['Live now', list.filter(m => m.live)], ['Today', list.filter(m => m.upcoming && day(m.start) === today)],
    ['Tomorrow', list.filter(m => m.upcoming && day(m.start) === tomorrow)], ['Coming up', list.filter(m => m.upcoming && later(m))],
    ['Results', recentResults(list, now)]].filter(r => r[1].length);
}
/** A club's own colour from the feed, darkened so white text and crests stand out; a steady fallback otherwise. */
function teamColor(hex, id) {
  let c = /^[0-9a-f]{6}$/i.test(hex || '') ? [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16)) : null;
  if (!c) { let h = 0; for (const ch of String(id)) h = (h * 31 + ch.charCodeAt(0)) | 0;
    c = [[0x7A, 0x1F, 0x2B], [0x1F, 0x3F, 0x7A], [0x1F, 0x6B, 0x4A], [0x5B, 0x2A, 0x7A], [0x7A, 0x5A, 0x1F], [0x2A, 0x2F, 0x3A]][Math.abs(h) % 6]; }
  return `rgb(${c.map(v => Math.round(v * 0.6)).join(',')})`;
}
/* soccer helpers: end */

/** Kick-off time on a 24-hour clock, as in the apps ("14:25"). */
const kickoff = t => new Date(t).toLocaleTimeString(S.lang === 'ar' ? 'ar' : 'en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
/** Match card (as in the apps): the two clubs' colours split on a slant with their crests, the score or kick-off between. */
function matchTile(m, teams) {
  const star = sd => teams.has(sd.id) ? '⭐ ' : '';
  const crest = sd => sd.logo ? `<img src="${esc(sd.logo)}" alt="" loading="lazy" data-err="hide">` : `<b>${esc((sd.short || sd.name).slice(0, 3).toUpperCase())}</b>`;
  const mid = m.upcoming || m.home.score == null ? kickoff(m.start) : `${m.home.score} - ${m.away.score}`;
  const when = m.live ? T('Live now') : m.finished ? `${m.detail || 'FT'} · ${dayLabel(m.start)}` : `${dayLabel(m.start)} ${kickoff(m.start)}`;
  return `<button class="mt" data-mid="${esc(m.id)}"><span class="mt-card" style="--h:${teamColor(m.home.color, m.home.id)};--a:${teamColor(m.away.color, m.away.id)}">
      <span class="mt-crest">${crest(m.home)}</span><span class="mt-crest">${crest(m.away)}</span><span class="mt-mid">${esc(mid)}</span>
      ${m.live ? `<span class="mt-live"><i></i>${esc(m.clock || m.detail)}</span>` : ''}</span>
    <span class="mt-teams"><b class="${m.home.winner ? 'win' : ''}">${star(m.home)}${esc(m.home.short || m.home.name)}</b><span>${T('vs')}</span><b class="${m.away.winner ? 'win' : ''}">${star(m.away)}${esc(m.away.short || m.away.name)}</b></span>
    <span class="mt-when">${esc(when)} · ${esc(S.lang === 'ar' ? m.league.ar : m.league.name)}</span></button>`;
}
let soccerLeague = null;
const soccerOpen = new Set();   // the Soccer groups opened with Show all
/** The Soccer tab's body: competition chips, then Live now, Today, My teams, Tomorrow, Coming up and Results. */
async function mountSoccer(box) {
  const draw = list => {
    if (!box.isConnected) return;
    const shown = list.filter(m => !soccerLeague || m.league.key === soccerLeague);
    const leagues = LEAGUES.filter(lg => list.some(m => m.league.key === lg.key)), live = list.filter(m => m.live).length;
    const pill = $('#sc-live'); if (pill) pill.innerHTML = live ? `<span class="mt-live"><i></i>${live}</span>` : '';
    const teams = S.teams || [], ids = new Set(teams.map(x => String(x.id)));
    const lead = shown.find(m => m.live) || shown.filter(m => m.upcoming).sort((x, y) => x.start - y.start)[0];
    const rows = soccerRows(shown).map(([n, ms]) => [n, ms.filter(m => m !== lead)]).filter(r => r[1].length);
    const tint = { 'Live now': '#FF4D5E', Today: '#2DD4BF', Tomorrow: '#A78BFA', 'Coming up': '#A78BFA', Results: '#60A5FA' };
    const crest = (sd, cls = 'sc-cr') => `<span class="${cls}">${sd.logo ? `<img src="${esc(sd.logo)}" alt="" loading="lazy" data-err="hide">` : `<b>${esc((sd.short || sd.name || '').slice(0, 3).toUpperCase())}</b>`}</span>`;
    const lg = m => esc(S.lang === 'ar' ? m.league.ar : m.league.name);
    const line = m => { const dim = sd => m.finished && !sd.winner ? ' dim' : '';
      const side = sd => `<span class="sc-side${dim(sd)}">${crest(sd)}<b>${ids.has(sd.id) ? '⭐ ' : ''}${esc(sd.name)}</b>${!m.upcoming && sd.score != null ? `<em>${esc(sd.score)}</em>` : ''}</span>`;
      const when = m.live ? `<span class="sc-min">${esc(m.clock || m.detail)}</span>` : m.finished ? `<span class="sc-ft">${esc(m.detail || 'FT')}</span>` : `<span class="sc-ko"><b>${esc(kickoff(m.start))}</b><small>${esc(dayLabel(m.start))}</small></span>`;
      return `<button class="nrow sc-row" data-mid="${esc(m.id)}" style="--t:${m.live ? '#FF4D5E' : '#2DD4BF'}">${when}<span class="sc-sep"></span><span class="sc-ms">${side(m.home)}${side(m.away)}<small>${lg(m)}${m.tv?.[0] ? ' · ' + esc(m.tv[0]) : ''}</small></span></button>`; };
    const group = ([n, ms]) => { const head = n === 'Live now' && lead?.live ? 'Also live' : n, open = soccerOpen.has(n);
      return `${libLab(head, tint[n] || '#A78BFA', ms.length > 5 ? `<button class="lib-all" type="button" data-more="${esc(n)}" style="--t:${tint[n] || '#A78BFA'}">${T(open ? 'Show less' : 'Show all')}</button>` : '')}<div class="ngroup">${(open ? ms : ms.slice(0, 5)).map(line).join('')}</div>`; };
    const mins = lead?.live ? parseInt(String(lead.clock).replace(/\D/g, ''), 10) : NaN;
    const leadHTML = lead ? `${libLab(lead.live ? 'Live now' : 'Next match', lead.live ? '#FF4D5E' : '#2DD4BF')}<button class="sc-lead" data-mid="${esc(lead.id)}" style="--t:${lead.live ? '#FF4D5E' : '#2DD4BF'}">
        <span class="sc-lead-top">${lead.live ? `<span class="mt-live"><i></i>${esc(lead.clock || lead.detail)}</span>` : `<span class="sc-chip">${esc(dayLabel(lead.start))} ${esc(kickoff(lead.start))}</span>`}<small>${lg(lead)}</small></span>
        <span class="sc-board">${[lead.home].map(sd => `<span class="sc-team">${crest(sd, 'sc-big')}<b>${esc(sd.short || sd.name)}</b></span>`).join('')}
          <span class="sc-score"><b>${esc(lead.upcoming || lead.home.score == null ? kickoff(lead.start) : `${lead.home.score} – ${lead.away.score}`)}</b>${Number.isFinite(mins) ? `<span class="prog"><i style="width:${Math.min(100, mins / 90 * 100)}%"></i></span>` : ''}</span>
          <span class="sc-team">${crest(lead.away, 'sc-big')}<b>${esc(lead.away.short || lead.away.name)}</b></span></span>
        <span class="sc-acts"><span class="sc-go">${ic(lead.live ? 'play' : 'bell')}${T(lead.live ? 'Watch live' : 'Watch or remind')}</span>${lead.tv?.[0] ? `<span class="sc-tv">${ic('livetv')}${esc(lead.tv[0])}</span>` : ''}</span></button>` : '';
    const teamTile = tm => { const next = list.filter(m => (m.home.id === String(tm.id) || m.away.id === String(tm.id)) && !m.finished).sort((a, b) => a.start - b.start)[0];
      const other = next && (next.home.id === String(tm.id) ? next.away : next.home);
      const sub = next ? (next.live ? `${T('Live now')} ${next.home.score}-${next.away.score}` : `${dayLabel(next.start)} ${kickoff(next.start)} · ${T('vs')} ${other.short || other.name}`) : T('No matches in the next few days');
      return `<button class="qs on lib-tile" data-team="${esc(tm.id)}" style="--t:#FBBF24"><span class="qs-top">${crest(tm, 'sc-cr sc-tc')}${next?.live ? `<span class="sc-livetag">${T('LIVE')}</span>` : ic('star')}</span><b>${esc(tm.name)}</b><small>${esc(sub)}</small></button>`; };
    const teamsHTML = `${libLab('My teams', '#FBBF24')}<div class="qsw">${teams.map(teamTile).join('')}<button class="qs on lib-tile" id="sc-add" style="--t:#FBBF24"><span class="qs-top">${ic('plus')}</span><b>${T('Follow a team')}</b><small>${T('We remind you before kick-off')}</small></button></div>`;
    // competitions as the apps: All (opens every competition by region), then each with a red count while matches
    // are live; the ones you star first
    const liveIn = k => list.filter(m => m.live && m.league.key === k).length, starred = new Set(S.favLeagues || []);
    const shownLg = [...leagues].sort((a, b) => (starred.has(b.key) - starred.has(a.key)) || (liveIn(b.key) - liveIn(a.key)));
    const chips = leagues.length > 1 ? `<div class="chips sc-chips"><button class="chip sm ${!soccerLeague ? 'on' : ''}" data-l="">${T('All')} <small>${LEAGUES.length}</small></button>${shownLg.map(lg => { const n = liveIn(lg.key);
      return `<button class="chip sm ${soccerLeague === lg.key ? 'on' : ''}" data-l="${lg.key}">${starred.has(lg.key) ? '★ ' : ''}${esc(S.lang === 'ar' ? lg.ar : lg.name)}${n ? `<span class="sc-cn">${n}</span>` : ''}</button>`; }).join('')}</div>` : '';
    box.innerHTML = `<div class="libx"><div class="lib-lead">${leadHTML}${teamsHTML}</div><div class="lib-lists">${chips}
      ${!list.length ? `<p class="dim">${T("Couldn't load the matches — check your internet connection.")}</p>`
        : rows.map(group).join('') + (rows.length || lead ? `<div class="lib-hint">${T('Tap a match to watch it, or get a reminder before kick-off.')}</div>` : `<p class="dim">${T('Nothing here for this competition.')}</p>`)}</div></div>`;
    box.querySelectorAll('[data-more]').forEach(b => b.onclick = () => { const n = b.dataset.more; soccerOpen.has(n) ? soccerOpen.delete(n) : soccerOpen.add(n); draw(list); });
    box.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { if (!b.dataset.l) return competitionsSheet(list, k => { soccerLeague = k; draw(list); }, () => draw(list)); soccerLeague = b.dataset.l; draw(list); });
    box.querySelectorAll('[data-mid]').forEach(b => tapOrHold(b, () => { const m = list.find(x => x.id === b.dataset.mid); if (m && (m.live || m.upcoming)) watchMatch(m, () => draw(list)); else if (m) matchSheet(m, () => draw(list)); },
      () => { const m = list.find(x => x.id === b.dataset.mid); if (m) holdMatch(m, list, () => draw(list)); }));
    box.querySelectorAll('[data-team]').forEach(b => b.onclick = () => { const tm = (S.teams || []).find(x => String(x.id) === b.dataset.team); if (tm) teamSheet(tm, list, () => draw(list)); });
    $('#sc-add', box)?.addEventListener('click', () => followSheet(() => draw(list)));
  };
  box.innerHTML = `<div class="rail gutter sc-rail" style="padding-top:44px">${'<div class="mt"><div class="sk mt-card"></div></div>'.repeat(4)}</div>`;
  const list = await soccerMatches().catch(() => []);
  draw(list);
  // keep live scores fresh while you're on the page
  const timer = setInterval(async () => { if (!box.isConnected) return clearInterval(timer); if (document.hidden) return; draw(await soccerMatches().catch(() => list)); }, list.some(m => m.live) ? 30000 : 120000);
}
/** Follow or unfollow a club (synced with the apps, which remind you before its matches). */
function toggleTeam(tm) {
  const on = (S.teams || []).some(x => String(x.id) === String(tm.id));
  S.teams = on ? S.teams.filter(x => String(x.id) !== String(tm.id)) : [...(S.teams || []), { id: String(tm.id), name: tm.name, logo: tm.logo || null, color: tm.color || null }];
  saveSettings(); toast(`${T(on ? 'Unfollow' : 'Following')} · ${tm.name}`);
}
/** A finished match: follow either club. */
function matchSheet(m, redraw) {
  const ids = new Set((S.teams || []).map(x => String(x.id)));
  sheet(`${m.home.name} ${T('vs')} ${m.away.name}`, [...['home', 'away'].map(k => ({ t: `${T('Lineup')} · ${m[k].name}`, icon: 'soccer', fn: () => lineupSheet(m, k, () => matchSheet(m, redraw)) })),
    ...[m.home, m.away].map(sd => ({ t: `${T(ids.has(sd.id) ? 'Unfollow' : 'Follow')} ${sd.name}`, icon: 'star', fn: () => { toggleTeam(sd); redraw(); } }))]);
}
/** A club you follow: its next matches, and Unfollow. */
function teamSheet(tm, list, redraw) {
  const id = String(tm.id), games = list.filter(m => m.home.id === id || m.away.id === id);
  const pick = [...games.filter(m => m.live), ...games.filter(m => m.upcoming), ...games.filter(played).sort((a, b) => b.start - a.start).slice(0, 2)];
  sheet(tm.name, [...pick.map(g => { const other = g.home.id === id ? g.away : g.home;
      return { t: `${T('vs')} ${other.name}`, s: g.live ? `${T('LIVE')} ${g.home.score}-${g.away.score}` : g.finished ? `${g.home.score}-${g.away.score} · ${dayLabel(g.start)}` : `${dayLabel(g.start)} ${hhmm(g.start)}`,
        icon: g.live ? 'livetv' : 'cal', fn: () => { if (g.live || g.upcoming) watchMatch(g); } }; }),
    { t: `${T('Unfollow')} ${tm.name}`, icon: 'star', fn: () => { toggleTeam(tm); redraw(); } }]);
}
/** Follow a team: choose a competition, then its clubs (ESPN's list, as in the apps). */
function followSheet(redraw) {
  sheet('Follow a team', LEAGUES.map(lg => ({ t: S.lang === 'ar' ? lg.ar : lg.name, icon: 'soccer', fn: async () => {
    const name = S.lang === 'ar' ? lg.ar : lg.name;
    sheet(name, [{ t: 'Loading…' }]);
    const j = await getJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/${lg.key}/teams`, 12000).catch(() => null);
    const teams = (j?.sports?.[0]?.leagues?.[0]?.teams || []).map(e => e.team).filter(t => t && t.id)
      .map(t => ({ id: String(t.id), name: t.displayName || t.name, logo: t.logos?.[0]?.href || null, color: /^[0-9a-f]{6}$/i.test(t.color || '') ? t.color : null })).sort((a, b) => a.name.localeCompare(b.name));
    if (!$('.sheet')) return;
    if (!teams.length) return sheet(name, [{ t: "Couldn't load", s: 'Check your internet connection.' }]);
    const draw = () => sheet(name, teams.map(tm => ({ t: tm.name, on: (S.teams || []).some(x => String(x.id) === tm.id), icon: 'star', keep: true, fn: () => { toggleTeam(tm); redraw(); draw(); } })));
    draw();
  } })));
}

/** Soccer tab (as in the phone app): competitions, then Live now, Today, My teams, Tomorrow, Coming up and Results. */
function soccerView() {
  if (window.LumioTV && LumioTV.fastSoccer && LumioTV.fastSoccer()) { view.innerHTML = ''; return; }   // Samsung TV: drawn with Lightning
  view.innerHTML = `<div class="sc gutter"><div class="pg-top"><h1 class="setb-title">${T('Soccer')}<span id="sc-live"></span></h1><div class="lib-sync">${ic('soccer')}${T('Live scores and where to watch')}</div></div><div id="soc-matches"></div></div>`;
  mountSoccer($('#soc-matches', view));
}

/**
 * Live TV tab, like the phone app's: your lists as rows (Favourites, Recently watched), then your playlists and "Add
 * playlist", then the free channels by country and by type. Each row: its picture on its colours, name and count.
 */
async function liveTvView(token) {
  if (needsHls('x.m3u8')) setTimeout(() => needLib('hls'), 1500);   // channels are HLS: have the player library ready before one is picked
  if (onTV()) return liveTvHome(token);
  const favs = S.favs || [], recents = S.recents || [];
  const cols = [['#2563EB', '#0B1E45'], ['#9333EA', '#2A0B45'], ['#0D9488', '#052A26'], ['#EA580C', '#3A1505']];
  const row = (href, c1, c2, pic, label, count, extra = '') => `<a class="lt-row fly" href="${href}"><span class="lt-ic" style="--c1:${c1};--c2:${c2}">${pic}</span><b>${esc(label)}</b>${count != null ? `<span class="lt-n">${count}</span>` : ''}${extra}</a>`;
  const emoji = e => `<span class="lt-emo">${e}</span>`;
  // as the apps' lists page: the serif title, Find a channel, Favourites and Recently watched as tiles, sections as
  // coloured tiles two across
  const tile = (c, href, label) => `<a class="lt-tile" href="${href}" style="--c1:${c.c1};--c2:${c.c2}"><b>${esc(label)}</b><span class="lt-big">${c.emoji}</span>${tvCache[c.path || '']?.v ? `<span class="lt-cnt">${tvCache[c.path].v.length.toLocaleString()}</span>` : ''}</a>`;
  view.innerHTML = `<div class="lt"><div class="pg-top gutter"><h1 class="setb-title">${T('Live TV')}</h1><div class="lib-sync">${ic('livetv')}${esc(T((S.iptv || []).length ? 'Your playlists and free channels' : 'Free channels and your TV subscription'))}</div></div>
    <div class="lt-l"><div class="gutter"><label class="ch-search lt-find">${ic('search')}<input id="lt-q" type="search" placeholder="${esc(T('Find a channel'))}" autocomplete="off"></label></div><div class="gutter"><div class="ch-rows" id="lt-found"></div></div>
    ${libLab('Your lists', '#FBBF24')}<div class="lt-mine gutter"><a class="lt-mt" href="#/tv/my/fav">${ic('heart')}<b class="lt-mn">${favs.length}</b><b>${T('Favourites')}</b><small>${T('Hold a channel to add')}</small></a>
      <a class="lt-mt" href="#/tv/my/recent">${ic('history')}<b class="lt-mn">${recents.length}</b><b>${T('Recently watched')}</b><small>${T('Channels you watched')}</small></a></div>
    ${(S.iptv || []).length ? `<h2 class="lt-sec gutter">${T('My playlists')}</h2>` : ''}
    <div class="lt-list gutter">${(S.iptv || []).map((p, i) => row(`#/tv/src/${p.id}`, cols[i % 4][0], cols[i % 4][1], emoji(p.kind === 'xtream' ? '🔐' : '📃'), p.name, null,
      `<span class="lt-x" data-del="${esc(p.id)}" role="button" aria-label="${esc(T('Remove'))}">${ic('close')}</span>`)).join('')}
</div>
    <div class="lt-sub gutter"><div class="lt-sub-card"><b class="lt-sub-h">${T('Have a TV subscription?')}</b><small>${T('Watch its channels here, with the guide.')}</small>
      <div class="lt-sub-opts"><button class="lt-sub-opt" id="add-pl" type="button">${ic('link')}<b>${T('Playlist link')}</b><small>${T('A web address your provider sent (M3U)')}</small></button>
        <button class="lt-sub-opt" id="add-xt" type="button">${ic('lock')}<b>${T('Login')}</b><small>${T('Server, username and password (Xtream Codes)')}</small></button></div>
      <small class="lt-sub-note">${T('Not sure which? Look in the email or message from your provider.')}</small></div></div></div>
    <div class="lt-r">${libLab('Countries', '#FF5C9A')}<div class="lt-tiles gutter">${TV_COUNTRIES.map(c => tile(c, `#/tv/free/${c.key}`, T(c.name))).join('')}</div>
    ${libLab('Categories', '#FF5C9A')}<div class="lt-tiles gutter">${TV_CATS.map(c => tile(c, `#/tv/free/${c.key}`, T(c.name))).join('')}</div></div>
    <p class="gutter dim small-note">${T('Free channels come from iptv-org, an open list of streams the broadcasters publish themselves. Some may be offline or blocked outside their country.')}</p></div>`;
  view.querySelectorAll('.lt-row.fly').forEach((r, i) => r.style.animationDelay = Math.min(i, 14) * 25 + 'ms');
  bindFindChannel();
  $('#add-pl').onclick = () => addPlaylistSheet(false);
  $('#add-xt').onclick = () => addPlaylistSheet(true);
  view.querySelectorAll('[data-del]').forEach(x => x.onclick = e => { e.preventDefault(); e.stopPropagation(); removePlaylist(x.dataset.del, token); });
}
/** Takes a playlist out of your account, once you've said yes. */
function removePlaylist(id, token) {
  const p = (S.iptv || []).find(q => q.id === id), go = () => { S.iptv = S.iptv.filter(q => q.id !== id); saveSettings(); liveTvView(token); };
  if (!p) return;
  if (onTV()) return sheet('Remove this playlist from your account?', [{ t: 'Remove', s: p.name, icon: 'close', fn: go }]);
  if (confirm(`${T('Remove this playlist from your account?')}\n${p.name}`)) go();
}
/** Live TV's "Find a channel": across your favourites, recently watched and playlists (the ones this browser can read). */
function bindFindChannel() {
  const favs = S.favs || [], recents = S.recents || [];
  let qt, run = 0;
  $('#lt-q').oninput = e => { clearTimeout(qt); qt = setTimeout(async () => {
    const q = e.target.value.trim().toLowerCase(), box = $('#lt-found'), me = ++run;
    if (q.length < 2) { box.innerHTML = ''; return; }
    const lists = [favs.map(savedToCh), recents.map(savedToCh), ...await Promise.all((S.iptv || []).map(p => sourceChannels(p).catch(() => [])))];
    if (me !== run || !box.isConnected) return;
    const seen = new Set(), hits = lists.flat().filter(ch => ch.name.toLowerCase().includes(q) && !seen.has(ch.url) && seen.add(ch.url)).slice(0, 30);
    const favSet = new Set(favs.map(x => x.url));
    box.innerHTML = hits.length ? hits.map((c, i) => chCard(c, i, favSet)).join('') : `<p class="dim">${T('Try a different name.')}</p>`;
    if (hits.length) bindChannels(box, hits);
  }, 200); };
}

/**
 * Live TV on a TV, as the apps' (LiveTvHome.kt): the channel you watched last (what's on now when its guide says), your
 * channels as tiles; beside them your playlists and the two ways to add one, then the free channels.
 */
function liveTvHome(token) {
  const favs = S.favs || [], recents = S.recents || [], lists = S.iptv || [], last = recents[0] && savedToCh(recents[0]);
  const name = last && chName(cleanName(last.name));
  const tile = (attrs, icon, tint, n, label, sub) => `<a class="qs on" ${attrs} style="--t:${tint}"><span class="qs-top">${ic(icon)}<span class="tvh-n">${n}</span></span><b>${esc(T(label))}</b><small>${esc(T(sub))}</small></a>`;
  const place = c => `<a class="lt-tile" href="#/tv/free/${c.key}" style="--c1:${c.c1};--c2:${c.c2}"><b>${esc(T(c.name))}</b><span class="lt-big">${c.emoji}</span></a>`;
  view.innerHTML = tvCols(`<h1 class="setb-title">${T('Live TV')}</h1>
    ${last ? `<button class="tvh-lead tvh-last" id="lt-last" type="button" aria-label="${esc(T('Watch again') + ' ' + name)}" style="--t:#2DD4BF"><i class="tvh-clock" aria-hidden="true"></i><span class="prev-chip" style="--accent:#FF4D5E"><i></i>${T('On now')}</span>
      <span class="tvh-t"><span class="tvh-logo"><em>${esc(name.replace(/[^\p{L}\p{N}]/gu, '').slice(0, 3).toUpperCase())}</em>${last.logo ? `<img src="${esc(last.logo)}" alt="" data-err="remove">` : ''}</span><span class="tvh-tt"><b id="lt-now">${esc(name)}</b><small id="lt-next">${T('Watch again')}</small></span></span>
      <span class="lib-play">${ic('play')}</span><span class="tvh-prog" id="lt-prog" hidden><i></i></span></button>` : ''}
    ${libLab('Your channels', '#FBBF24')}<div class="qsw tvh-3">${tile('href="#/tv/my/fav"', 'heart', '#FF5C9A', favs.length, 'Favourites', 'Hold OK to add')}${tile('href="#/tv/my/recent"', 'history', '#60A5FA', recents.length, 'Recently watched', 'Channels you watched')}${tile(lists.length ? `href="#/tv/src/${esc(lists[0].id)}"` : 'href="#" id="lt-pl"', 'livetv', '#A78BFA', lists.length, 'My playlists', lists.length ? 'Your TV subscription' : 'None yet')}</div>`,
  `${favs.length || recents.length || lists.length ? `<label class="ch-search lt-find">${ic('search')}<input id="lt-q" type="search" placeholder="${esc(T('Find a channel'))}" autocomplete="off"></label><div class="ch-rows" id="lt-found"></div>` : ''}
    ${libLab('My playlists', '#A78BFA')}<div class="ngroup">${lists.map(p => tvRow('a', `href="#/tv/src/${esc(p.id)}" data-pl="${esc(p.id)}"`, p.kind === 'xtream' ? 'lock' : 'link', '#A78BFA', p.name, p.kind === 'xtream' ? 'Login' : 'Playlist link')).join('')}
      ${tvRow('button', 'type="button" id="add-pl"', 'link', '#A78BFA', 'Add a playlist link', 'A web address your provider sent (M3U)')}${tvRow('button', 'type="button" id="add-xt"', 'lock', '#A78BFA', 'Add a login', 'Server, username and password (Xtream Codes)')}</div>
    <p class="srch-hint">${esc(T(lists.length ? 'Hold OK on a playlist to remove it.' : "Use a playlist or login from a provider you subscribe to. It's saved in your account, so it appears on all your devices."))}</p>
    ${libLab('Countries', '#FF5C9A')}<div class="lt-tiles">${TV_COUNTRIES.map(place).join('')}</div>${libLab('Categories', '#FF5C9A')}<div class="lt-tiles">${TV_CATS.map(place).join('')}</div>
    <p class="srch-hint">${T('Free channels come from iptv-org, an open list of streams the broadcasters publish themselves. Some may be offline or blocked outside their country.')}</p>`);
  if ($('#lt-q')) bindFindChannel();
  $('#add-pl').onclick = () => addPlaylistSheet(false);
  $('#add-xt').onclick = () => addPlaylistSheet(true);
  if ($('#lt-pl')) $('#lt-pl').onclick = e => { e.preventDefault(); addPlaylistSheet(false); };
  view.querySelectorAll('[data-pl]').forEach(x => x.oncontextmenu = e => { e.preventDefault(); removePlaylist(x.dataset.pl, token); });
  if (!last) return;
  $('#lt-last').onclick = () => playChannel(recents.map(savedToCh), 0);
  xtGuide(last.url).then(g => {
    const [now, next] = g || [], bar = $('#lt-prog');
    if (!now || token !== routeToken || !bar) return;
    $('#lt-now').textContent = now.title; $('#lt-next').textContent = name + (next ? ` · ${T('Next')}: ${next.title}` : '');
    bar.hidden = false; bar.firstElementChild.style.width = Math.max(0, Math.min(1, (Date.now() - now.start) / (now.end - now.start))) * 100 + '%';
  }).catch(() => {});
}

/** Favourites / Recently watched: one channel a row (logo, name, category), as in the phone app. Long-press = favourite. */
function myChannelsView(key) {
  const fav = key === 'fav', list = ((fav ? S.favs : S.recents) || []).map(savedToCh), favSet = new Set((S.favs || []).map(x => x.url));
  view.innerHTML = `<div class="lt"><div class="lt-head gutter"><a class="icon-btn" href="#" data-act="back" aria-label="${esc(T('Back'))}">${ic('back')}</a>
      <h1>${T(fav ? 'Favourites' : 'Recently watched')}</h1><sup>${list.length}</sup></div>
    <div class="gutter">${list.length ? `<div class="ch-rows" id="ch-rows">${list.map((c, i) => chCard(c, i, favSet)).join('')}</div>`
      : `<p class="dim">${T(fav ? 'Hold a channel to add it to your favourites' : 'Channels you watch show up here')}</p>`}</div></div>`;
  if (list.length) bindChannels($('#ch-rows'), list);
}

/** One country / category / playlist: search, category chips, channel grid. Long-press = favourite. */
async function channelsView(kind, key, token) {
  if (kind === 'my') return myChannelsView(key);
  const cat = kind === 'free' ? [...TV_COUNTRIES, ...TV_CATS].find(c => c.key === key) : null;
  const src = kind === 'src' ? (S.iptv || []).find(p => p.id === key) : null;
  if (!cat && !src) { location.replace('#/livetv'); return; }
  const c1 = cat?.c1 || '#2563EB', title = cat ? T(cat.name) : src.name;
  // as the apps' section: Back and the serif name, its count, search inside it, groups as chips with clean names and
  // counts, then All channels with a sort, as rows with the quality as a tag
  view.innerHTML = `<div class="set-top gutter" style="--pt:${c1}"><a class="icon-btn" href="#" data-act="back" aria-label="${T('Back')}">${ic('back')}</a><h1 class="setb-title">${esc(title)}</h1></div>
    <div class="lib-sync gutter lib-line set-line" style="--t:${c1}"><i></i><span id="ch-count">${T('Loading channels…')}</span></div>
    <div id="ch-tools"></div><div class="gutter"><div id="ch-now"></div><div class="ch-allh" id="ch-allh"></div><div class="ch-rows" id="ch-grid">${'<div class="sk" style="height:62px;border-radius:16px"></div>'.repeat(6)}</div></div>`;
  let all;
  try { all = cat ? await freeChannels(cat) : await sourceChannels(src); }
  catch (e) { if (token === routeToken) $('#ch-grid').outerHTML = msg("Couldn't load", src && src.kind === 'xtream' ? 'This server may not allow websites to read it. Xtream logins work best in the Lumio app.' : (e.message || 'Network error'), `<button class="btn acc" data-act="retry">${T('Retry')}</button>`); return; }
  if (token !== routeToken) return;
  $('#ch-count').textContent = `${all.length} ${T(cat ? 'channels' : 'in your playlists')}`;
  const counts = {}; all.forEach(ch => ch.groups.forEach(g => { counts[g] = (counts[g] || 0) + 1; }));
  const groups = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 40);
  let group = null, q = '', az = false;
  $('#ch-tools').innerHTML = `${all.length > 12 ? `<div class="gutter"><label class="ch-search">${ic('search')}<input id="ch-q" type="search" placeholder="${esc(`${T('Search')} ${title}`)}"></label></div>` : ''}
    ${groups.length > 1 ? `<div class="gutter chips ch-groups" id="ch-g" style="--t:${c1}"><button class="chip on" data-g="">${T('All')}<small>${all.length}</small></button>${groups.map(([g, n]) => `<button class="chip" data-g="${esc(g)}">${esc(T(chGroup(g)))}<small>${n}</small></button>`).join('')}</div>` : ''}`;
  // Big playlists have thousands of channels: show them 120 at a time, the next batch well before you reach the end
  let io = null;
  const draw = () => {
    const favSet = new Set((S.favs || []).map(x => x.url));
    const list = all.filter(ch => (!group || ch.groups.includes(group)) && (!q || ch.name.toLowerCase().includes(q)));
    if (az) list.sort((x, y) => chName(cleanName(x.name)).localeCompare(chName(cleanName(y.name))));
    $('#ch-allh').innerHTML = `<span>${T('All channels')} · ${list.length}</span><button class="lib-sort" id="ch-sort">${ic('sort')}<span>${T(az ? 'A to Z' : 'Playlist order')}</span></button>`;
    $('#ch-sort').onclick = () => { az = !az; draw(); };
    const box = $('#ch-grid'); io?.disconnect();
    if (!list.length) { box.innerHTML = `<p class="dim">${T(q ? 'Try a different name.' : 'This list has no channels right now.')}</p>`; return; }
    box.innerHTML = ''; let shown = 0;
    const more = () => {
      const from = shown; shown = Math.min(list.length, shown + 120);
      box.insertAdjacentHTML('beforeend', list.slice(from, shown).map((ch, j) => chCard(ch, from + j, favSet)).join(''));
      bindChannels(box, list, from);
      if (shown < list.length) io.observe(box.lastElementChild);
    };
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); more(); } }), { rootMargin: '1200px 0px' });
    more();
  };
  let qt;
  $('#ch-q')?.addEventListener('input', e => { clearTimeout(qt); qt = setTimeout(() => { q = e.target.value.trim().toLowerCase(); draw(); }, 150); });
  $('#ch-g')?.querySelectorAll('.chip').forEach(b => b.onclick = () => { $('#ch-g').querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === b)); group = b.dataset.g || null; draw(); onNow(); });
  let nowRun = 0;
  draw(); onNow();
  // On now (as the apps): what the first channels of the list are showing, from the provider's guide (Xtream logins),
  // four asked at a time; up to six shown with how far along they are
  async function onNow() {
    const box = $('#ch-now'); if (!box || !src || src.kind !== 'xtream') return;
    const me = ++nowRun, pool = all.filter(ch => !group || ch.groups.includes(group)).slice(0, 40), hits = [];
    for (let i = 0; i < pool.length && hits.length < 6; i += 4) {
      const got = await Promise.all(pool.slice(i, i + 4).map(ch => xtGuide(ch.url).then(l => l && l[0] && l[0].start <= Date.now() ? [ch, l[0]] : null).catch(() => null)));
      if (me !== nowRun || !box.isConnected) return;
      hits.push(...got.filter(Boolean));
    }
    const list = hits.slice(0, 6).map(([ch]) => ch);
    box.innerHTML = hits.length ? `<div class="ch-allh ch-nowh"><span>${T('On now')}</span></div><div class="ch-rows">${hits.slice(0, 6).map(([ch, p], i) => {
      const f = Math.max(0, Math.min(1, (Date.now() - p.start) / (p.end - p.start)));
      return chCard(ch, i, new Set((S.favs || []).map(x => x.url))).replace('</button>', `<span class="ch-prog"><b>${esc(p.title)} · ${esc(clockText(p.start))}</b><i><em style="width:${(f * 100).toFixed(0)}%"></em></i></span></button>`); }).join('')}</div>` : '';
    if (hits.length) bindChannels($('.ch-rows', box), list);
  }
}

/** Add an M3U link or an Xtream Codes login (checked before saving; synced to all your devices). */
function addPlaylistSheet(xtream = false) {
  let xt = !!xtream;
  const bg = document.createElement('div'); bg.className = 'pop-bg';
  const draw = () => {
    bg.innerHTML = `<div class="pop add-pl-pop" role="dialog"><h3>${T('Add playlist')}</h3>
      <div class="seg"><button data-m="0" class="${!xt ? 'on' : ''}">M3U</button><button data-m="1" class="${xt ? 'on' : ''}">Xtream Codes</button></div>
      <input class="field" id="pl-name" placeholder="${T('Name (optional)')}">
      ${xt ? `<input class="field" id="pl-server" inputmode="url" autocapitalize="off" placeholder="${T('Server (e.g. http://line.example.com:8080)')}">
        <input class="field" id="pl-user" autocapitalize="off" placeholder="${T('Username')}"><input class="field" id="pl-pass" type="password" placeholder="${T('Password')}">`
        : `<input class="field" id="pl-url" inputmode="url" autocapitalize="off" placeholder="${T('Playlist link (.m3u / .m3u8)')}">`}
      <div class="werr" id="pl-err"></div>
      <p class="dim" style="font-size:12px">${T("Use a playlist or login from a provider you subscribe to. It's saved in your account, so it appears on all your devices.")}</p>
      <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn tonal" id="pl-cancel">${T('Cancel')}</button><button class="btn acc" id="pl-save">${T('Add')}</button></div></div>`;
    bg.querySelectorAll('.seg button').forEach(b => b.onclick = () => { xt = b.dataset.m === '1'; draw(); });
    $('#pl-cancel', bg).onclick = () => bg.remove();
    $('#pl-save', bg).onclick = async () => {
      const err = $('#pl-err', bg), val = id => ($('#' + id, bg)?.value || '').trim();
      const src = { id: 'p' + Date.now().toString(36), kind: xt ? 'xtream' : 'm3u', url: val('pl-url'), server: val('pl-server'), username: val('pl-user'), password: val('pl-pass') };
      src.name = val('pl-name') || (xt ? src.server.replace(/^https?:\/\//, '').split(/[/:]/)[0] : T('My playlist'));
      if (xt && (!src.server || !src.username || !src.password)) { err.textContent = T('Fill in the server, username and password'); return; }
      if (!xt && !/^https?:\/\//.test(src.url)) { err.textContent = T('Paste the full playlist link (starts with http)'); return; }
      const go = $('#pl-save', bg); go.disabled = true; go.innerHTML = '<span class="mini-spin"></span>';
      // Browsers can't read most IPTV servers (http:// links on a secure site, no cross-site permission).
      // In that case we still save it — it syncs to the Lumio apps, which can read it.
      const browserBlocked = e => e instanceof TypeError || /fetch|network|load failed|cors/i.test(e.message || '');
      let note = 'Playlist added';
      try {
        if (location.protocol === 'https:' && /^http:\/\//i.test(xt ? xtBase(src) : src.url)) throw new TypeError('mixed');
        if (xt) { const info = await getJSON(xtApi(src)); if (!info?.user_info) throw new Error("That server didn't answer like an Xtream Codes server"); if (String(info.user_info.auth) !== '1') throw new Error('Wrong username or password'); }
        else if (!(await sourceChannels(src)).length) throw new Error('That link has no channels');
      } catch (e) {
        if (browserBlocked(e)) note = 'Saved — this provider only works in the Lumio app (phone / TV)';
        else {
          const m = /HTTP (52\d)/.exec(e.message || '');
          err.textContent = m ? T(`This server address is up but your provider's server behind it isn't answering (HTTP ${m[1]}). If you have an M3U link that works, add that instead — Lumio reads it as Xtream, so movies, series and the TV guide still come with it.`) : T(e.message || 'Network error');
          go.disabled = false; go.textContent = T('Add'); return;
        }
      }
      S.iptv = [...(S.iptv || []), src]; saveSettings(); bg.remove(); toast(T(note)); route();
    };
  };
  draw(); document.body.appendChild(bg);
  bg.onclick = e => { if (e.target === bg) bg.remove(); };
}

/** One page of a catalog's titles (a category, franchise, studio, decade, curated list), for its type and sort. */
async function catalogPage(kind, key, info, sorts, myType, mySort, page) {
  let res = [];
  try {
    const sort = sorts.find(s => s[0] === mySort);
    if (kind === 'discover' && REGIONS[key]) res = await api.discover(myType, info.tq, 'popularity.desc', page);
    else if (sagaParts(info.franchise)) {
      if (page === 1) {
        const all = await api.parts(info.franchise.cols, info.franchise.movies), by = {
          order: (a, b) => a.release_date.localeCompare(b.release_date), new: (a, b) => b.release_date.localeCompare(a.release_date),
          top: (a, b) => (b.vote_average || 0) - (a.vote_average || 0), popular: (a, b) => (b.popularity || 0) - (a.popularity || 0) };
        res = all.sort(by[mySort] || by.order);
      }
    } else if (kind === 'discover') {
      if (key === 'foryou') res = await forYou();
      else if (key === 'trending') res = await api.trending(myType, 'week', page);
      else res = await api.list(myType, key, page);
    } else {
      res = await api.discover(myType, (myType === 'movie' ? info.mq : info.tq) || '', myType === 'movie' ? sort[2] : sort[3], page);
      if (info.franchise && info.franchise.ex.length) { const skip = await excludedIds(info.franchise.ex); res = res.filter(x => !skip.has(x.id)); }
    }
  } catch (e) { res = []; }
  return res;
}
async function catalogView(kind, key, token) {
  if (kind === 'discover' && REGIONS[key]) return regionView(key, token);
  if (window.LumioTV && LumioTV.fastCatalog && LumioTV.fastCatalog(kind, key)) { view.innerHTML = ''; return; }   // Samsung TV: drawn with Lightning
  const info = catalogInfo(kind, key);
  if (!info) { location.replace('#/home'); return; }
  if (info.service) {
    const list = await loadServices(); const s = list.find(x => x.key === key) || info.service;
    const q = serviceQuery(s);
    Object.assign(info, { service: s, mq: q, tq: q });
  }
  if (token !== routeToken) return;
  const sorts = info.sorts || SORTS;
  const st = { type: info.mq == null ? 'tv' : 'movie', sort: sorts[0][0], page: 0, items: [], loading: false, end: false };
  const titleHTML = info.decade ? decadeLabel(info.decade, true) : `<h1>${esc(info.service || info.studio ? info.title : T(info.title))}</h1>`;
  const subText = info.studio ? `${T('Films from')} ${info.title}` : info.decade ? (S.lang === 'ar' ? `${T('The best films of the')} ${T(info.title)}` : `The best films of the ${info.title}`) : null;
  const head = `<a class="icon-btn back" href="#" data-act="back" aria-label="Back">${ic('back')}</a>
    <div class="banner show" ${info.service ? `data-svc="${key}"` : `data-cat="${kind}/${key}"`} data-size="w1280" style="--c1:${info.c1};--c2:${info.c2}"><span class="show-pics">${info.row ? `<img class="on" data-row="${info.row}" data-key="${key}" data-size="w1280" alt="">` : ''}${info.franchise ? `<img class="on" data-art="${info.franchise.key}" data-size="w1280" alt="">` : ''}</span><i class="scrim"></i>${kind === 'world' ? `<canvas id="bn-scene"></canvas>` : ''}${info.studio ? `<img class="show-logo slogo-c bn" data-art="${info.studio.key}" data-size="w300" alt="">` : ''}
      <div class="ttl">${info.service ? (info.service.logo ? `<img class="bn-logo" src="${IMG}w154${info.service.logo}" alt="">` : '') : (!info.genre && info.emoji ? `<span style="font-size:44px">${info.emoji}</span>` : '')}
        <div>${titleHTML}<p>${esc(subText || (info.service ? `${T('Streaming now on')} ${info.title}` : info.genre ? (S.lang === 'ar' ? `أفضل عناوين ${T(info.title)}` : info.sub) : T(info.sub)))}</p></div></div></div>`;
  if (info.service) { serviceRows(info, head, token); return; }
  // as the apps' category page: the banner as a card, Movies / Series as one track with the sort beside it, the most
  // watched title big, then three posters a row on phones
  view.innerHTML = `<div class="cg"><div class="cg-side">${head}
    <div class="gutter">
      <div class="cg-bar">${info.mq != null && info.tq != null ? `<div class="cg-track" id="types"><button class="on" data-t="movie">${T("Movies")}</button><button data-t="tv">${T("Series")}</button></div>` : ''}
      ${info.sortable ? `<button class="lib-sort cg-sort" id="csort">${ic('sort')}<span>${T(sorts[0][1])}</span></button>` : ''}</div></div></div>
    <div class="gutter cg-main"><div id="ctop"></div><div class="grid g3" id="cgrid" style="padding-top:12px"></div><div id="cmore" style="height:1px"></div>
    </div></div>`;
  if (kind === 'world') GenreScenes.attach($('#bn-scene'), info.scene, 0);
  fillRowArt(view);
  // a franchise: its own logo in the banner (as on its card); the name stays until the logo is known, or if it has none
  if (info.franchise) franchiseLogo(key).then(async p => {
    const h = $('.banner .ttl h1', view); if (!p || !h || token !== routeToken) return;
    const u = p.startsWith('/') ? IMG + 'w500' + p : p, src = WHITE_INK.has(key) ? await whiteInk(u) : u;
    h.innerHTML = `<img class="cat-flogo" src="${esc(src)}" alt="${esc(T(info.title))}">`;
  }).catch(() => {});
  view.querySelectorAll('.banner [data-art]').forEach(fillArt);
  mountShowcases(view, []);
  const grid = $('#cgrid');
  const load = async () => {
    if (st.loading || st.end) return; st.loading = true;
    const page = st.page + 1, myType = st.type, mySort = st.sort;
    if (!st.items.length) grid.innerHTML = Array.from({ length: 12 }, () => '<div class="sk" style="aspect-ratio:2/3"></div>').join('');
    const res = await catalogPage(kind, key, info, sorts, myType, mySort, page);
    if (myType !== st.type || mySort !== st.sort || !grid.isConnected) return;
    st.loading = false; st.page = page;
    const seen = new Set(st.items.map(x => x.media_type + x.id));
    const fresh = res.filter(x => !seen.has(x.media_type + x.id));
    if (!st.items.length) grid.innerHTML = '';
    // the first page's number one, big: "Most watched in Action" (popular order only)
    const top = page === 1 && mySort === sorts[0][0] && fresh[0]?.backdrop_path && !document.documentElement.classList.contains('tv') ? fresh.shift() : null, tbox = $('#ctop');   // (not on a TV or tablet: as on Android TV, the grid starts at once)
    if (page === 1 && tbox) tbox.innerHTML = top ? `<a class="cg-top" href="#/details/${top.media_type}/${top.id}" style="--c1:${info.c1};--c2:${info.c2}">${img(IMG + 'w780' + top.backdrop_path)}
      <span><small>${esc(S.lang === 'ar' ? `${T('Most watched in')} ${T(info.title)}` : `Most watched in ${info.service || info.studio ? info.title : T(info.title)}`)}</small><b>${esc(titleOf(top))}</b>
      <i>${esc(T(top.media_type === 'tv' ? 'Series' : 'Movie'))}${yearOf(top) ? ' · ' + yearOf(top) : ''}${top.vote_average ? ` · <em>★ ${top.vote_average.toFixed(1)}</em>` : ''}</i></span></a>` : '';
    if (top) st.items.push(top);
    st.items.push(...fresh);
    grid.insertAdjacentHTML('beforeend', fresh.map((x, i) => posterCard(x, i)).join(''));
    st.end = !res.length || key === 'foryou' || page >= 40;
    if (!st.items.length) grid.innerHTML = `<div style="grid-column:1/-1">${msg('Nothing here', 'Try another type, sort, or a different region in Settings.')}</div>`;
  };
  const reset = () => { st.page = 0; st.items = []; st.end = false; st.loading = false; grid.innerHTML = ''; load(); };
  view.querySelectorAll('#types button').forEach(b => b.onclick = () => { view.querySelectorAll('#types button').forEach(x => x.classList.toggle('on', x === b)); st.type = b.dataset.t; reset(); });
  const sortBtn = $('#csort');
  if (sortBtn) sortBtn.onclick = () => sheet('Sort', sorts.map(([k, l]) => ({ t: l, on: st.sort === k, fn: () => { st.sort = k; $('span', sortBtn).textContent = T(l); reset(); } })));
  new IntersectionObserver(es => es[0].isIntersecting && load(), { rootMargin: '900px' }).observe($('#cmore'));
  load();
}
/**
 * Each streaming service's page in its own look, so you know at a glance which one you're in: its colours, its type, its
 * kind of banner, its kind of Top 10, which rows show wide pictures, and one touch of motion. The service's name and
 * logo stay TMDB's own. The same table is in the apps (ServiceLook.kt): change both together.
 *   hero: billboard (a full picture), carousel (cards you swipe), split (picture beside the words), letterbox (wide
 *   screen under a moving light), minimal (one big rounded card), panels (a collage of three)
 *   rank: outline, badge, circle, arabic (Arabic digits), list (numbered list), slim, corner, box, deco (Roman numerals)
 */
const SVC_LOOK = {
  netflix:     { bg: ['#000000', '#000000'], acc: '#E50914', btn: '#E50914', head: 'bebas', up: 1, r: 4, hero: 'billboard', rank: 'outline', wide: ['new-tv'] },
  disney:      { bg: ['#14245E', '#040714'], acc: '#3D8BFF', btn: '#0063E5', head: 'nunito', r: 10, hero: 'carousel', rank: 'badge', wide: ['new-movie'], fx: 'stars' },
  prime:       { bg: ['#0F171E', '#0F171E'], acc: '#00A8E1', btn: '#00A8E1', head: 'inter', r: 6, hero: 'split', rank: 'circle', wide: ['new-movie', 'new-tv'], fx: 'shine' },
  shahid:      { bg: ['#06281F', '#03110D'], acc: '#00C29A', btn: '#00C29A', head: 'kufi', r: 8, hero: 'billboard', rank: 'arabic', wide: ['ar-new', 'pop-movie'], fx: 'lattice', gold: 1 },
  apple:       { bg: ['#000000', '#000000'], acc: '#F5F5F7', btn: '#F5F5F7', head: 'inter', r: 14, hero: 'minimal', rank: 'list', wide: ['new-tv', 'new-movie'] },
  max:         { bg: ['#000000', '#0A1450'], acc: '#6F86FF', btn: '#2547FF', head: 'inter', up: 1, ls: .14, r: 4, hero: 'letterbox', rank: 'slim', wide: ['pop-tv'], fx: 'beam' },
  hulu:        { bg: ['#0B0C0F', '#0B0C0F'], acc: '#1CE783', btn: '#1CE783', head: 'sora', low: 1, r: 16, hero: 'carousel', rank: 'corner', wide: ['new-tv'] },
  paramount:   { bg: ['#001E5C', '#00060F'], acc: '#4D8DFF', btn: '#0064FF', head: 'inter', r: 8, hero: 'split', rank: 'circle', wide: ['new-tv'], fx: 'horizon' },
  peacock:     { bg: ['#000000', '#000000'], acc: '#FFB800', btn: '#FFB800', head: 'sora', r: 10, hero: 'carousel', rank: 'badge', wide: ['pop-movie'], fx: 'halo' },
  crunchyroll: { bg: ['#000000', '#000000'], acc: '#F47521', btn: '#F47521', head: 'inter', r: 2, hero: 'panels', rank: 'corner', wide: [], fx: 'skew' },
  starz:       { bg: ['#000000', '#000000'], acc: '#FFFFFF', btn: '#FFFFFF', head: 'inter', up: 1, ls: .06, r: 0, hero: 'billboard', rank: 'box', wide: ['pop-movie'], fx: 'glint' },
  amc:         { bg: ['#000B11', '#000B11'], acc: '#00B2FF', btn: '#00B2FF', head: 'bebas', up: 1, r: 4, hero: 'billboard', rank: 'slim', wide: ['pop-tv'], fx: 'grain' },
  mgm:         { bg: ['#0A0805', '#0A0805'], acc: '#C8A24B', btn: '#C8A24B', head: 'playfair', up: 1, ls: .06, r: 0, hero: 'letterbox', rank: 'deco', wide: ['new-tv'], fx: 'sunburst' },
  discovery:   { bg: ['#051C40', '#020814'], acc: '#5AA0FF', btn: '#1A73E8', head: 'atkinson', r: 12, hero: 'split', rank: 'badge', wide: ['new-tv', 'pop-tv'], fx: 'contour' },
  osn:         { bg: ['#2A0018', '#0D0008'], acc: '#FF3D9E', btn: '#E2007A', head: 'inter', r: 6, hero: 'billboard', rank: 'box', wide: ['pop-movie'], fx: 'glow' },
  // not services: the Arabic and Turkish pages (REGIONS), laid out the same way
  arabic:      { bg: ['#2B1B09', '#0B0703'], acc: '#E8B54A', btn: '#E8B54A', head: 'playfair', r: 12, hero: 'billboard', rank: 'arabic', wide: ['new-tv', 'new-movie'], fx: 'lattice' },
  turkish:     { bg: ['#3B070C', '#0E0204'], acc: '#FF5A62', btn: '#E5343F', head: 'playfair', r: 12, hero: 'billboard', rank: 'outline', wide: ['new-tv'], fx: 'glow' },
};
const svcLook = key => SVC_LOOK[key] || { bg: ['#0B0B0F', '#0B0B0F'], acc: '#FFFFFF', btn: null, head: 'inter', r: 12, hero: 'billboard', rank: 'outline', wide: [] };
/** A Top 10 number in a service's style: Arabic digits, Roman numerals or plain. */
const svcRankNum = (rank, i) => rank === 'arabic' ? (i + 1).toLocaleString('ar-EG') : rank === 'deco' ? ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][i] : String(i + 1);
/** A wide card: the title's picture with its name on it (the rows a service shows wide). */
function wideCard(x, i = 0) {
  const t = x.media_type || 'movie';
  return `<a class="poster lw svx-w fly" style="animation-delay:${Math.min(i, 12) * 28}ms" href="#/details/${t}/${x.id}" data-k="${t}-${x.id}" data-type="${t}" data-id="${x.id}" data-title="${esc(titleOf(x))}" data-poster="${esc(x.poster_path || '')}" data-year="${yearOf(x)}">
    <div class="art">${img(IMG + 'w780' + x.backdrop_path, titleOf(x))}<span class="badges">${badgesHTML(libEntry(t, x.id))}</span><b class="svx-wt">${esc(titleOf(x))}</b></div>
    <div class="t">${esc(titleOf(x))}</div><div class="y">${esc(metaLine(x))}</div></a>`;
}
/** A row still loading, on a service's page. */
const SVC_SK = `<div class="rail-title gutter"><span class="sk sk-t"></span></div><div class="rail gutter">${'<div class="sk sk-p"></div>'.repeat(6)}</div>`;
/** The start of a page in a look (SVC_LOOK): its colours, type and background touch, and Back. */
function svcOpen(key, L) {
  const font = `'Lumio F ${L.head}', ${L.head === 'kufi' ? "'Lumio F inter', " : ''}var(--display)`;   // (single quotes: it goes in a style attribute)
  const vars = `--sx-bg1:${L.bg[0]};--sx-bg2:${L.bg[1]};--sx-acc:${L.acc};--sx-r:${L.r}px;--sx-head:${font};--sx-ls:${L.ls || 0}em;--sx-tt:${L.up ? 'uppercase' : L.low ? 'lowercase' : 'none'};--c1:${L.acc}`;
  return `<div class="svx svx-${esc(key)} svx-h-${L.hero} svx-k-${L.rank}${L.fx ? ' svx-fx-' + L.fx : ''}" style="${vars}">
    <i class="svx-deco" aria-hidden="true"></i>
    <a class="icon-btn back" href="#" data-act="back" aria-label="${esc(T('Back'))}">${ic('back')}</a>`;
}
/** One row in a look: numbered ('rank', its first ten), wide pictures ('wide') or posters. */
function svcRow(title, items, L, how) {
  const top = items.slice(0, 10);
  return how !== 'rank' ? `${title}<div class="rail gutter${how === 'wide' ? ' svx-wide' : ''}">${items.map((x, i) => how === 'wide' ? wideCard(x, i) : posterCard(x, i)).join('')}</div>`
    : L.rank === 'list' ? `${title}<div class="svx-list gutter">${top.filter(x => x.backdrop_path).map((x, i) => `<a class="poster svx-rl" href="#/details/${x.media_type}/${x.id}" data-k="${x.media_type}-${x.id}" data-type="${x.media_type}" data-id="${x.id}" data-title="${esc(titleOf(x))}" data-poster="${esc(x.poster_path || '')}">
            <span class="svx-rn" aria-hidden="true">${i + 1}</span><div class="art">${img(IMG + 'w780' + x.backdrop_path, titleOf(x))}</div><span class="svx-rt"><b>${esc(titleOf(x))}</b><i>${esc(metaLine(x))}</i></span></a>`).join('')}</div>`
    : `${title}<div class="rail gutter ranked">${top.map((x, i) => `<div class="rank-item"><span class="rank-n" aria-hidden="true">${svcRankNum(L.rank, i)}</span>${posterCard(x, i)}</div>`).join('')}</div>`;
}
/**
 * A streaming service's page, in the service's own look (SVC_LOOK): its banner shows its number one title (Play, My List,
 * Details work as on Home), then its Top 10 movies and series, then the newest and the most popular on it. Rows fill in
 * as they arrive; a row with nothing in it is left out.
 */
function serviceRows(info, head, token) {
  const s = info.service, q = serviceQuery(s), L = svcLook(s.key), arab = s.key === 'shahid' ? Object.entries(SHAHID_ROWS) : [];
  const rows = [...arab.map(([id]) => id.split('-')), ['top', 'movie'], ['top', 'tv'], ['new', 'movie'], ['new', 'tv'], ['pop', 'movie'], ['pop', 'tv']];
  view.innerHTML = `${svcOpen(s.key, L)}
    <div class="svx-top gutter">${s.logo ? `<img class="svx-logo" src="${IMG}w154${s.logo}" alt="">` : ''}<h1 class="svx-name">${esc(s.name)}</h1></div>
    <section class="svx-hero" id="svx-hero" aria-label="${esc(s.name)}"><div class="sk svx-hsk"></div></section>
    ${rows.map(([r, k]) => `<section class="svc-row" id="sr-${r}-${k}">${SVC_SK}</section>`).join('')}<div id="svc-none" hidden></div></div>`;
  let pending = rows.length, shown = 0;
  const fill = (id, label, items, ranked) => {
    const el = $('#sr-' + id); pending--;
    if (token !== routeToken || !el) return;
    const title = `<div class="rail-title gutter">${esc(`${T(label)} ${s.name}`)}</div>`;
    const wide = !ranked && L.wide.includes(id);
    if (wide) items = items.filter(x => x.backdrop_path);
    if (!items.length) el.remove();
    else {
      shown++;
      el.innerHTML = svcRow(title, items, L, ranked ? 'rank' : wide ? 'wide' : '');
    }
    if (!pending && !shown) { const n = $('#svc-none'); n.hidden = false; n.innerHTML = `<div class="gutter">${msg('Nothing here', 'Try another region (Settings → Region).')}</div>`; }
  };
  serviceTop10(s).then(t => {
    ['movie', 'tv'].forEach(k => fill('top-' + k, top10Label(k, t[k].source), t[k].items, true));
    if (token === routeToken) svcHero(s, L, showcaseMix(t.tv.items, t.movie.items).filter(x => x.backdrop_path));
  });
  for (const [id, l] of arab) regionPage(l, 1).then(items => fill(id, l[0], items, false));
  const sorts = { new: SORTS.find(x => x[0] === 'new'), pop: SORTS.find(x => x[0] === 'popular') };
  const label = { new: { movie: 'Newest movies on', tv: 'Newest series on' }, pop: { movie: 'Popular movies on', tv: 'Popular series on' } };
  for (const r of ['new', 'pop']) for (const k of ['movie', 'tv'])
    api.discover(k, q, k === 'movie' ? sorts[r][2] : sorts[r][3], 1).catch(() => [])
      .then(l => fill(`${r}-${k}`, label[r][k], l.filter(x => x.poster_path), false));
}
const hpSvc = {};
/** The service page's banner: its top titles (the carousel and panels show several), with the buttons for the one in front. */
function svcHero(s, L, picks) {
  const box = $('#svx-hero'); if (!box) return;
  if (!picks.length) { box.remove(); return; }
  // every style goes round the Top 10 (films and series); on a TV each one is a full picture like Netflix's billboard
  // (Prime's split keeps its own), so the whole banner is on screen from the start
  const tvs = document.documentElement.classList.contains('tv'), hero = tvs && L.hero !== 'split' ? 'billboard' : L.hero;
  if (hero !== L.hero) box.closest('.svx')?.classList.replace('svx-h-' + L.hero, 'svx-h-' + hero);
  const many = picks.slice(0, 10), n = many.length;
  const wide = innerWidth >= 700 || tvs;
  const pic = (x, i) => img(IMG + (wide ? 'w1280' : 'w780') + x.backdrop_path, titleOf(x), i === 0);
  box.innerHTML = (hero === 'carousel' ? `<div class="svx-track" id="svx-track">${many.map((x, i) => `<div class="svx-slide">${pic(x, i)}</div>`).join('')}</div>`
    : hero === 'panels' ? `<div class="svx-panels">${[0, 1, 2].map(k => `<div class="svx-pn"><span class="svx-ly">${pic(many[k % n], k)}</span></div>`).join('')}<div class="svx-pn svx-pnew" aria-hidden="true">${esc(T('New'))}</div></div>`
    : `<div class="svx-art"><span class="svx-ly">${pic(many[0], 0)}</span><i class="svx-beam" aria-hidden="true"></i></div>`) + `<div class="svx-info" id="svx-info"></div>`;
  const info = $('#svx-info', box), track = $('#svx-track', box);
  // a new picture fades in over the old one, which then goes
  const swap = (el, x) => {
    const old = el.querySelectorAll('.svx-ly'), ly = document.createElement('span'); ly.className = 'svx-ly in'; ly.innerHTML = pic(x, 1);
    const beam = $('.svx-beam', el); beam ? el.insertBefore(ly, beam) : el.appendChild(ly);
    setTimeout(() => old.forEach(o => o.remove()), 700);
  };
  let at = -1, timer = 0;
  const show = i => {
    if (i === at || !many[i] || !info.isConnected) return;
    const first = at < 0; at = i; const x = many[i];
    if (!first && !track) {
      if (hero === 'panels') box.querySelectorAll('.svx-pn:not(.svx-pnew)').forEach((el, k) => swap(el, many[(i + k) % n]));
      else { const art = $('.svx-art', box); if (art) swap(art, x); }
    }
    // the remote stays on the same button while the words change under it
    const keep = info.contains(document.activeElement) ? [...info.querySelectorAll('button, a')].indexOf(document.activeElement) : -1;
    const hb = heroButtons(x, { tint: L.btn, cls: 'svx-pp' });
    const rank = picks.indexOf(x) + 1;
    info.innerHTML = `<span class="svx-tag">${esc(`${s.name} · ${T(x.media_type === 'tv' ? 'Series' : 'Movie')}`)}${rank && !REGIONS[s.key] ? ` · #${rank}` : ''}</span>
      <div class="svx-tl" id="svx-tl"><h2 class="svx-ttl">${esc(titleOf(x))}</h2></div>
      <div class="meta svx-meta">${scoreSlot(x.media_type, x.id, 'hero-sc')}<span>${esc(metaLine(x))}</span></div>
      ${x.overview ? `<p class="svx-ov">${esc(x.overview)}</p>` : ''}
      <div class="row-btns hb-btns">${hb.html}</div>
      ${n > 1 ? `<div class="dots" aria-hidden="true">${many.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>` : ''}`;
    hb.bind(info);
    if (keep >= 0) { const b = info.querySelectorAll('button, a')[keep]; try { b && b.focus({ preventScroll: true }); } catch (e) { /* gone */ } }
    hpEnchant(hpSvc, x.media_type, x.id, box, $('.hb-play', info));
    logoPath(x.media_type, x.id).then(path => { const t = $('#svx-tl', info); if (path && t && at === i) t.innerHTML = titleArt(path, titleOf(x)); }).catch(() => {});
    arm();
  };
  // on to the next one every 7 s (counted again after each change, and not while the page is out of sight)
  const arm = () => { clearTimeout(timer); if (n > 1) timer = setTimeout(() => { if (!box.isConnected) return; if (document.hidden) return arm(); go(1); }, 7000); };
  const step = () => { const c = track.children; return c[1] ? Math.abs(c[1].offsetLeft - c[0].offsetLeft) : track.clientWidth; };   // a card and the gap after it
  // one more or one fewer: the carousel scrolls (its scroll picks the words), the rest change in place
  const go = d => {
    const to = (at + d + n) % n;
    if (track) track.scrollTo({ left: (document.dir === 'rtl' ? -1 : 1) * to * step(), behavior: 'smooth' });
    else show(to);
  };
  info.svxGo = go;   // the TV remote's Left / Right on the banner's first / last button (tv.js heroStep)
  show(0);
  if (track) track.addEventListener('scroll', () => show(Math.round(Math.abs(track.scrollLeft) / step())), { passive: true });
}

// ============================================================================ Arabic and Turkish
/** The addon lists the pages know (REGIONS), of those in this addon's manifest: { 'series/gulf_series': has more pages }. */
function regionLists(manifest) {
  const known = new Set(Object.values(REGIONS).flatMap(r => Object.values(r.lists).map(l => l[4])).filter(Boolean)), out = {};
  for (const c of (manifest && manifest.catalogs) || []) { const k = `${c.type}/${c.id}`; if (known.has(k)) out[k] = (c.extra || []).some(e => e && e.name === 'skip'); }
  return out;
}
/** An addon's titles as TMDB's: those it gives a TMDB number for, with its own name and pictures until TMDB's are in. */
function addonTitles(answer, type) {
  const pic = u => (String(u || '').match(/^https:\/\/image\.tmdb\.org\/t\/p\/\w+(\/[\w.-]+)$/) || [])[1] || null;
  return ((answer && answer.metas) || []).map(m => {
    const id = Number(m._tmdbId || (String(m.id || '').match(/^tmdb:(\d+)$/) || [])[1]);
    return id > 0 ? { id, media_type: type, [type === 'tv' ? 'name' : 'title']: String(m.name || ''), poster_path: pic(m.poster), backdrop_path: pic(m.background), overview: String(m.description || ''),
      [type === 'tv' ? 'first_air_date' : 'release_date']: String(m.released || m.year || '').slice(0, 10) } : null;
  }).filter(Boolean);
}
/** Lists taking turns, each title once, only those with a poster. */
function takeTurns(lists) {
  const out = [], seen = new Set();
  for (let i = 0; i < Math.max(0, ...lists.map(l => l.length)); i++) for (const l of lists) { const x = l[i], k = x && x.media_type + x.id; if (x && x.poster_path && !seen.has(k)) { seen.add(k); out.push(x); } }
  return out;
}
const REGION_ADDON = { key: null, p: null };
/** The installed addon that holds Arabic or Turkish lists: its address (it can carry a debrid key: never shown or logged) and which lists. */
function regionAddon() {
  const asked = S.addons.filter(a => !a.builtIn && supports(a, 'catalog')), key = asked.map(a => a.url).join('|');
  if (REGION_ADDON.key === key) return REGION_ADDON.p;
  let missed = false;
  REGION_ADDON.key = key;
  return REGION_ADDON.p = Promise.all(asked.map(a => getJSON(a.url, 8000).then(m => ({ base: addonBase(a), has: regionLists(m) })).catch(() => { missed = true; return null; }))).then(l => {
    const got = l.find(x => x && Object.keys(x.has).length) || null;
    if (!got && missed && REGION_ADDON.key === key) REGION_ADDON.key = null;   // it didn't answer: asked again next time
    return got;
  });
}
let titleSlots = 8; const titleWait = [];
/** A title's own card (name, pictures, score) from TMDB by its number, eight at a time. An addon's name is in Arabic; Lumio's are in English. */
async function tmdbCard(x) {
  if (titleSlots > 0) titleSlots--; else await new Promise(r => titleWait.push(r));
  try { const d = await tmdb(`${x.media_type}/${x.id}`); return Object.assign({}, d, { media_type: x.media_type, genre_ids: (d.genres || []).map(g => g.id), poster_path: d.poster_path || x.poster_path, backdrop_path: d.backdrop_path || x.backdrop_path, overview: d.overview || x.overview }); }
  catch (e) { return e.message === 'HTTP 404' ? null : x; }
  finally { const n = titleWait.shift(); if (n) n(); else titleSlots++; }
}
/** One page of a list of REGIONS: the addon's titles first, then TMDB's, each once. */
async function regionPage([, type, q, sort, from], page) {
  const by = SORTS.find(x => x[0] === sort)[type === 'movie' ? 2 : 3];
  const tmdbs = q ? api.discover(type, q, by, page).catch(() => []) : Promise.resolve([]);
  const theirs = async () => {
    const a = from && await regionAddon();
    if (!a || !(from in a.has) || (page > 1 && !a.has[from])) return [];
    const r = await getJSON(`${a.base}/catalog/${from}${page > 1 ? `/skip=${(page - 1) * 20}` : ''}.json`, 8000);
    const known = new Map((await tmdbs).map(x => [x.id, x]));   // already in TMDB's page: no asking for those
    return (await Promise.all(addonTitles(r, type).map(x => known.get(x.id) || tmdbCard(x)))).filter(Boolean);
  };
  const [own, ours] = await Promise.all([theirs().catch(() => []), tmdbs]);
  return takeTurns([[...own, ...ours]]);
}
/** The Arabic or Turkish page: laid out like a service's, with filter buttons; a filter shows one long grid in place of the rows. */
function regionView(key, token) {
  const r = REGIONS[key], L = svcLook(key), name = T(DISCOVER.find(d => d.key === key).name);
  view.innerHTML = `${svcOpen(key, L)}
    <div class="svx-top gutter"><img class="rg-mk" src="${SITE_BASE}marks/${key}.webp" alt=""><h1 class="svx-name">${esc(name)}</h1></div>
    <section class="svx-hero" id="svx-hero" aria-label="${esc(name)}"><div class="sk svx-hsk"></div></section>
    <div class="chips gutter rg-chips" role="group" aria-label="${esc(T('Filter'))}">${['All', ...Object.keys(r.chips)].map(c => `<button class="chip" data-chip="${esc(c)}">${esc(T(c))}</button>`).join('')}</div>
    <div id="rg-rows">${r.rows.map(id => `<section class="svc-row" id="sr-${id}">${SVC_SK}</section>`).join('')}</div>
    <div class="gutter" id="rg-list" hidden><div class="grid g3" id="rg-grid"></div><div id="rg-more" style="height:1px"></div></div></div>`;
  // a filter only the addon can fill (Theatre, Dubbed) waits until it's known to have it
  const chips = [...view.querySelectorAll('.rg-chips .chip')];
  const addonOnly = c => (r.chips[c.dataset.chip] || []).length && r.chips[c.dataset.chip].every(id => !r.lists[id][2]);
  chips.filter(addonOnly).forEach(c => { c.hidden = true; regionAddon().then(a => { c.hidden = !(a && r.chips[c.dataset.chip].some(id => r.lists[id][4] in a.has)); }); });
  // the rows: each is asked for as it comes near the screen (the banner's two at once), as an addon's titles are looked up one by one
  let pending = r.rows.length, shown = 0; const got = {}, asked = new Set();
  const row = id => asked.has(id) || asked.add(id) && regionPage(r.lists[id], 1).then(items => {
    const el = $('#sr-' + id); if (token !== routeToken || !el) return;
    got[id] = items; pending--;
    const how = L.wide.includes(id) ? 'wide' : id === 'pop-tv' ? 'rank' : '', list = how === 'wide' ? items.filter(x => x.backdrop_path) : items;
    if (list.length) { shown++; el.innerHTML = svcRow(`<div class="rail-title gutter">${esc(T(r.lists[id][0]))}</div>`, list.slice(0, 40), L, how); } else el.remove();
    if (got['new-tv'] && got['new-movie'] && !got.hero) { got.hero = true; svcHero({ key, name }, L, showcaseMix(got['new-tv'], got['new-movie'], 10)); }
    if (!pending && !shown) $('#rg-rows').innerHTML = msg("Couldn't load this page", 'Check your connection, then try again.', `<button class="btn acc" data-act="retry">${ic('replay')}${esc(T('Try again'))}</button>`);
  });
  ['new-tv', 'new-movie'].forEach(row);
  const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { near.unobserve(e.target); row(e.target.id.slice(3)); } }), { rootMargin: '600px 0px' });
  r.rows.forEach(id => near.observe($('#sr-' + id)));
  // a filter
  const grid = $('#rg-grid'), st = { chip: 'All', pick: 0, page: 0, busy: false, end: false, seen: new Set() };
  const more = async () => {
    if (st.chip === 'All' || st.busy || st.end) return;
    const chip = st.chip, run = st.pick, page = st.page + 1; st.busy = true;
    if (page === 1) grid.innerHTML = '<div class="sk" style="aspect-ratio:2/3"></div>'.repeat(12);
    const res = takeTurns(await Promise.all(r.chips[chip].map(id => regionPage(r.lists[id], page))));
    if (run !== st.pick || !grid.isConnected) return;   // another filter since
    const fresh = res.filter(x => !st.seen.has(x.media_type + x.id) && st.seen.add(x.media_type + x.id));
    if (page === 1) grid.innerHTML = '';
    grid.insertAdjacentHTML('beforeend', fresh.map((x, i) => posterCard(x, i)).join(''));
    st.page = page; st.busy = false; st.end = !res.length || page >= 40;
    if (st.end && !st.seen.size) grid.innerHTML = `<div style="grid-column:1/-1">${msg("Couldn't load this page", 'Check your connection, then try again.', `<button class="btn acc" data-act="retry">${ic('replay')}${esc(T('Try again'))}</button>`)}</div>`;   // (every filter has titles)
    else if (!st.end && $('#rg-more').getBoundingClientRect().top < innerHeight + 900) more();
  };
  const pick = chip => {
    Object.assign(st, { chip, pick: st.pick + 1, page: 0, busy: false, end: false, seen: new Set() });
    chips.forEach(c => { const on = c.dataset.chip === chip; c.classList.toggle('on', on); c.setAttribute('aria-pressed', on); });
    $('#rg-rows').hidden = chip !== 'All'; $('#rg-list').hidden = chip === 'All'; grid.innerHTML = '';
    more();
  };
  chips.forEach(c => c.onclick = () => {
    pick(c.dataset.chip); c.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    history.replaceState(Object.assign({}, history.state, { chip: c.dataset.chip }), '');   // Back from a title: the same filter
  });
  const was = history.state && history.state.chip; pick(r.chips[was] ? was : 'All');
  new IntersectionObserver(es => es[0].isIntersecting && more(), { rootMargin: '900px' }).observe($('#rg-more'));
}
async function forYou() {
  const seeds = LIB.slice().sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 6);
  const owned = new Set(LIB.map(e => e.type + e.id));
  const lists = await Promise.all(seeds.map(e => api.recs(e.type, e.id)));
  const mixed = [], seen = new Set();
  for (let i = 0; i < Math.max(0, ...lists.map(l => l.length)); i++) lists.forEach(l => { const x = l[i]; if (x && !seen.has(x.media_type + x.id) && !owned.has(x.media_type + x.id)) { seen.add(x.media_type + x.id); mixed.push(x); } });
  return mixed.length ? mixed : api.trending('all', 'day');
}

// ============================================================================ details
/* title-page helpers: begin */
/**
 * The picture at the top of a title's page (as in the apps): on a phone-shaped screen a poster without writing on it
 * (TMDB marks those with no language), with the title's logo over it; else the wide backdrop, then the normal poster.
 */
function heroPick(images, backdrop, poster, tall) {
  const plain = (images?.posters || []).filter(p => !p.iso_639_1 && !/\.svg$/i.test(p.file_path || '')).sort((a, b) => (b.vote_average || 0) - (a.vote_average || 0))[0];
  if (tall && plain) return { path: plain.file_path, portrait: true };
  if (backdrop) return { path: backdrop, portrait: false };
  if (plain) return { path: plain.file_path, portrait: true };
  if (poster) return { path: poster, portrait: true };
  return { path: null, portrait: false };
}
/** "2021–2024" for a show that ended, "2021–" while it runs, one year for a film or a one-year show. */
function yearsOf(first, last, ended) {
  const a = /^\d{4}/.test(first || '') ? first.slice(0, 4) : '';
  if (!a) return '';
  const b = /^\d{4}/.test(last || '') ? last.slice(0, 4) : '';
  if (!b) return a;
  return !ended ? `${a}–` : a === b ? a : `${a}–${b}`;
}
/** Minutes still to watch, rounded up; null when not started, finished or of unknown length. */
function minutesLeft(pos, dur) {
  if (!(dur > 0) || !(pos > 0) || pos >= dur) return null;
  return Math.ceil((dur - pos) / 60000);
}
/** "Classroom of the Elite 5th Season" → "5th Season" on that show's own page; other names stay as they are. */
const seasonName = (name, show) => { const n = String(name || ''), t = String(show || ''), rest = n.slice(t.length).replace(/^[\s:–—-]+/, ''); return t && rest && n.toLowerCase().startsWith(t.toLowerCase()) && /^[\s:–—-]/.test(n.slice(t.length)) ? rest : n; };
const seasonsText = n => n === 1 ? T('1 Season') : `${n} ${T('Seasons')}`;
/** Episode search: a number finds that episode; words find names that contain them (accents ignored). */
function episodeMatches(q, number, name) {
  q = String(q || '').trim();
  if (!q) return true;
  if (/^\d+$/.test(q)) return +q === number;
  const plain = x => String(x || '').normalize('NFD').replace(/\p{Mn}+/gu, '').toLowerCase();
  return plain(name).includes(plain(q));
}
/** TMDB's rating for an episode, "8.4"; '' until a few people have rated it (as in the apps). */
const epRating = ep => ep && ep.vote_average > 0 && (ep.vote_count || 0) >= 5 ? ep.vote_average.toFixed(1) : '';
/* title-page helpers: end */

/**
 * A title's page, the same as the phone app's: the picture fills the top with the logo over it (the trailer plays
 * there by itself), then what it is, one Watch button ("Resume S1 E5 · 5 min left"), a row of actions (My List,
 * Trailer, Cast, Download, Share), seasons and episodes, and the cast. Scroll, and a bar keeps Back and the logo
 * pinned at the top.
 */
const hpTitle = {};
async function detailsView(type, id, token) {
  // placeholder shapes where the picture, logo, story, Play and the buttons will be, until the title arrives
  view.innerHTML = `<div class="tp-sk" aria-hidden="true"><div class="sk tp-sk-hero"></div><div class="tp-sk-body">
    <div class="sk" style="width:min(320px,62%);height:44px"></div><div class="sk" style="width:200px;height:14px"></div>
    <div class="sk" style="width:min(360px,84%);height:12px;margin-top:10px"></div><div class="sk" style="width:min(300px,70%);height:12px"></div>
    <div class="sk" style="width:220px;height:52px;border-radius:999px;margin-top:12px"></div>
    <div style="display:flex;gap:22px;margin-top:8px">${'<div class="sk" style="width:44px;height:44px;border-radius:50%"></div>'.repeat(4)}</div></div></div>`;
  if (await lockGate(type, id, token)) return;
  if (window.LumioTV && LumioTV.fastTitle && LumioTV.fastTitle(type, id)) { view.innerHTML = ''; return; }   // Samsung TV: drawn with Lightning
  const d = await api.details(type, id);
  if (token !== routeToken) return;
  const e = libEntry(type, id), resume = isContinue(e) ? e : null;
  let tall = innerHeight > innerWidth * 1.1;                         // a phone held upright: the poster fills the top
  const hero = heroPick(d.images, d.backdrop_path, d.poster_path, tall);
  const heroSrc = hero.path && IMG + (hero.portrait ? 'w780' : innerWidth >= 1000 ? 'original' : 'w1280') + hero.path;
  const seasons = (d.seasons || []).filter(s => s.season_number > 0);
  let season = resume?.season || seasons[0]?.season_number || 1;
  const runtime = d.runtime || (d.episode_run_time || [])[0];
  const ps = type === 'tv' ? (resume?.season || season) : null, pe = type === 'tv' ? (resume?.episode || 1) : null;
  const left = resume && resuming(resume) ? minutesLeft(resume.pos, resume.dur) : null;
  const playHref = type === 'tv' ? `#/streams/tv/${id}/${ps}/${pe}` : `#/streams/movie/${id}/-/-`;
  const logo = pickLogo(d.images?.logos), name = titleOf(d);
  const trKey = bestTrailer(d.videos);
  const canCast = SESSION || /Chrome\//.test(navigator.userAgent);
  const meta = [yearsOf(d.release_date || d.first_air_date, type === 'tv' ? d.last_air_date : null, d.status === 'Ended' || d.status === 'Canceled'),
    type === 'movie' && runtime ? `${Math.floor(runtime / 60) ? Math.floor(runtime / 60) + 'h ' : ''}${runtime % 60}m` : '', type === 'tv' ? seasonsText(seasons.length) : ''].filter(Boolean);
  // sense: words with two meanings ("Cast" = send to a TV here, not the actors), as the apps' t(en, sense)
  const act = (key, icon, label, on, sense) => `<button class="tp-act ${on ? 'on' : ''}" id="${key}">${ic(icon)}<span>${esc(sense && S.lang === 'ar' && window.LUMIO_AR?.[label + '|' + sense] || T(label))}</span></button>`;
  view.innerHTML = `<div class="tp">
    <a class="icon-btn back tp-back" href="#" data-act="back" aria-label="${esc(T('Back'))}">${ic('back')}</a>
    <div class="tp-bar" id="tp-bar" aria-hidden="true"><a class="icon-btn" href="#" data-act="back" aria-label="${esc(T('Back'))}" tabindex="-1">${ic('back')}</a>
      <div class="tp-bar-logo">${titleArt(logo, name, 'tp-mini')}</div><button class="icon-btn" id="tp-wl2" tabindex="-1" aria-label="${esc(T('My List'))}">${ic(e?.watch ? 'bookmark' : 'bookmarkO')}</button></div>
    <div class="tp-hero ${hero.portrait ? 'portrait' : ''}" id="d-top">
      <div class="tp-pic">${img(heroSrc, '', true)}</div><div class="trailer-box" id="d-trailer"></div><div class="tp-shade"></div>
      <div class="tp-head">${titleArt(logo, name, 'tp-logo')}
        <div class="tp-scores">${scoreSlot(type, d.id)}${d.vote_average ? `<span class="tp-star">${ic('star')}${d.vote_average.toFixed(1)}</span>` : ''}</div>
        <div class="tp-meta">${meta.map(m => `<span>${esc(m)}</span>`).join('')}<span id="d-age"></span></div>
        ${(d.genres || []).length ? `<div class="tp-genres">${esc(d.genres.map(g => g.name).join(' · '))}</div>` : ''}</div>
      <button class="icon-btn mute-btn" id="d-mute" hidden aria-label="${esc(T('Sound'))}">${ic('volOff')}</button>
    </div>
    <div class="tp-watch">${playPill({ tag: 'a', href: playHref, id: 'd-play', cls: 'wide tp-pp', title: T('Hold or right-click to choose the source yourself'),
      label: resume && !(type === 'tv' && resume.next && !resuming(resume)) ? T('Resume') : T('Play'), sub: type === 'tv' ? `S${resume ? resume.season : season} · E${resume ? resume.episode : 1}` : '',
      progress: resume && resuming(resume) && resume.dur ? resume.pos / resume.dur : null, left: left ? `${left} ${T('min left')}` : '' })}</div>
    <div class="tp-src" id="d-src" aria-live="polite"></div>
    <div class="tp-acts">${act('wl', e?.watch ? 'bookmark' : 'bookmarkO', e?.watch ? 'In My List' : 'My List', e?.watch)}${trKey ? act('d-tr', 'smartDisplay', 'Trailer') : ''}${canCast ? act('d-tv', 'cast', 'Cast', false, 'to TV') : ''}${act('d-dl', 'download', 'Download')}${SESSION && S.diwaniyaTab !== false ? act('d-dw', 'group', 'Diwaniya') : ''}${act('d-share', 'share', 'Share')}</div>
    <div class="tp-story">${d.overview ? `<h2 class="tp-h">${esc(T('Story'))}</h2><p class="tp-ov" id="tp-ov">${esc(d.overview)}</p><button class="tp-more" id="tp-more" hidden>${esc(T('More'))}</button>` : ''}</div>
    <div id="tp-parts"></div>
    ${type === 'tv' ? `<h2 class="tp-h tp-eph">${esc(T('Episodes'))}</h2>${seasons.length > 1 ? `<div class="tp-seasons" id="seasons">${seasons.map(s => `<button class="tp-pill ${s.season_number === season ? 'on' : ''}" data-n="${s.season_number}">${esc(seasonName(s.name, titleOf(d)))}</button>`).join('')}</div>` : ''}
      <div class="tp-search" id="tp-search" hidden><input type="search" id="tp-q" placeholder="${esc(T('Search episodes'))}" autocomplete="off">${ic('search')}</div><div class="tp-eps" id="eps"></div>` : ''}
    <div id="tp-cast" hidden><h2 class="tp-h">${esc(T('Cast'))}</h2><div class="rail tp-cast"></div><div class="also" aria-live="polite"></div></div>
  </div>`;
  castRow(type, d);
  // The film's other parts (its series), under the buttons: only films in a series ask for it
  if (type === 'movie' && d.belongs_to_collection) api.collection(d.belongs_to_collection.id).then(c => {
    const box = $('#tp-parts'), parts = seriesParts(c.parts, new Date().toISOString().slice(0, 10), d.id);
    if (!box || !box.isConnected || !parts.length) return;
    box.innerHTML = `<h2 class="tp-h">${esc(c.name || d.belongs_to_collection.name)}</h2><div class="rail tp-parts">${parts.map((x, i) =>
      `<div class="tp-part ${x.id === d.id ? 'here' : ''}">${posterCard(x, i)}${x.id === d.id ? `<span class="tp-here">${esc(T('This film'))}</span>` : ''}</div>`).join('')}</div>`;
    box.querySelector('.tp-part.here .poster')?.addEventListener('click', ev => ev.preventDefault());
  }).catch(() => {});
  artTint(d.poster_path).then(c => { const x = $('.tp'); if (c && x) { const t = themed(c); x.style.setProperty('--pt', t); x.style.setProperty('--pi', inkOn(t)); } });
  ageRating(type, id).then(a => { const el = $('#d-age'); if (el && a?.label) el.outerHTML = `<span class="tp-age">${esc(a.label)}</span>`; });
  // The story: three lines, "Show more" when there's more
  const ov = $('#tp-ov'), more = $('#tp-more');
  if (ov && more) {
    requestAnimationFrame(() => { if (ov.scrollHeight > ov.clientHeight + 2) more.hidden = false; });
    more.onclick = () => { const open = ov.classList.toggle('open'); more.textContent = T(open ? 'Show less' : 'Show more'); };
  }
  // The trailer starts by itself over the picture (muted unless Settings → Appearance says sound; tap 🔇 for sound);
  // it pauses while you've scrolled the picture away and carries on when you come back up
  let detailTrailer = null, trailerOn = false;
  if (trKey) $('#d-tr').onclick = () => { detailTrailer?.cmd('pauseVideo'); trailerOverlay(trKey); };
  if (trKey && S.trailers !== 'off') setTimeout(() => {
    const box = $('#d-trailer'); if (!box || token !== routeToken) return;
    let muted = S.trailers === 'muted';
    const mb = $('#d-mute');
    detailTrailer = mountTrailer(box, trKey, { muted,
      onPlay: () => { mb.hidden = false; box.classList.add('on'); $('#d-top')?.classList.add('playing'); trailerOn = true; },
      onSound: on => { muted = !on; mb.innerHTML = ic(on ? 'volOn' : 'volOff'); },
      onFail: () => { mb.hidden = true; }, onEnd: () => { mb.hidden = true; box.classList.remove('on'); $('#d-top')?.classList.remove('playing'); trailerOn = false; detailTrailer?.stop(); detailTrailer = null; } });
    mb.innerHTML = ic('volOff');
    mb.onclick = () => detailTrailer?.setSound(muted);
  }, 1200);
  // Scrolling: the picture drifts at half speed, and a bar with Back · logo · My List fades in as it leaves
  const top = $('#d-top'), bar = $('#tp-bar'), pic = $('.tp-pic', top);
  let paused = false;
  const onScroll = () => {
    if (!top.isConnected) return removeEventListener('scroll', onScroll);
    const h = top.offsetHeight, y = scrollY;
    if (pic && y < h) pic.style.transform = `translateY(${y * 0.45}px)`;
    const shown = y > h - 120;
    bar.classList.toggle('on', shown); bar.setAttribute('aria-hidden', String(!shown));
    bar.querySelectorAll('a,button').forEach(x => x.tabIndex = shown ? 0 : -1);
    const away = y > h * 0.6;
    if (trailerOn && detailTrailer && away !== paused) { paused = away; detailTrailer.cmd(away ? 'pauseVideo' : 'playVideo'); }
  };
  addEventListener('scroll', onScroll, { passive: true });
  // folding, unfolding or turning the phone: the poster or the wide picture again, to fit the new shape
  const reshape = () => {
    if (!top.isConnected) return removeEventListener('resize', reshape);
    const t2 = innerHeight > innerWidth * 1.1; if (t2 === tall) return;
    tall = t2;
    const h2 = heroPick(d.images, d.backdrop_path, d.poster_path, tall), im = $('.tp-pic img', top);
    top.classList.toggle('portrait', h2.portrait);
    if (im && h2.path) im.src = IMG + (h2.portrait ? 'w780' : innerWidth >= 1000 ? 'original' : 'w1280') + h2.path;
  };
  addEventListener('resize', reshape);
  // Watch: the best stream straight away; hold / right-click: the sources list
  tapOrHold($('#d-play'), () => quickPlay(type, id, ps, pe), () => { location.hash = playHref; });
  if (isHP(type, id)) hpEnchant(hpTitle, type, id, $('#d-top'), $('#d-play'));   // Harry Potter: the enchanted look
  else tintPill($('#d-play'), d.poster_path);
  // the first title page you open: one tip about Play, then never again (TV: it goes when you press a button)
  if (!raw.get('lumio.tip.play', false)) {
    raw.set('lumio.tip.play', true);
    const tip = document.createElement('div'), tv = !!window.LumioTV;
    tip.className = 'tp-tip'; tip.setAttribute('role', 'note');
    tip.innerHTML = `<b>${T('Lumio picks the copy for you')}</b><span>${T(tv ? 'Press OK and it plays the best quality this TV can show. To choose yourself, hold OK on Play.' : 'Press Play and it plays the best quality this screen can show. To choose yourself, hold Play.')}</span>${tv ? '' : `<button type="button">${T('Got it')}</button>`}`;
    $('.tp-watch')?.appendChild(tip);
    const gone = () => { document.removeEventListener('keydown', gone); tip.classList.add('out'); setTimeout(() => tip.remove(), 250); };
    if (tv) setTimeout(() => document.addEventListener('keydown', gone), 400); else $('button', tip).onclick = gone;
  }
  // Instant: the sources are looked up while you read the page (Play then uses that look-up), counting up as each add-on answers
  const imdbT = d.imdb_id || d.external_ids?.imdb_id;
  if (imdbT && S.addons.some(a => supports(a, 'stream'))) {
    const key = srcKey(type, imdbT, ps, pe);
    const drawSrc = () => { const box = $('#d-src'); if (!box) { removeEventListener('lumio:sources', onSrc); return; } const p = SRC.get(key); box.innerHTML = p ? srcLine(p) : ''; };
    const onSrc = ev => { if (ev.detail === key) drawSrc(); };
    addEventListener('lumio:sources', onSrc);
    drawSrc();
    setTimeout(() => { if (token === routeToken) streamsFor(type, id, ps, pe).catch(() => {}); }, 700);
  }
  $('#d-dl').onclick = () => downloadSheet(type, id, type === 'tv' ? season : null);
  if ($('#d-tv')) $('#d-tv').onclick = () => playOnTv({ type, id, title: name, season: ps, episode: pe, poster: d.poster_path });
  $('#d-share').onclick = () => shareTitle(name, type, id);
  const dwb = $('#d-dw'); if (dwb) dwb.onclick = () => dwRecommend({ type, tmdbId: d.id, title: name, poster: d.poster_path || null });
  const toggleList = () => {
    updateLib(type, id, cur => Object.assign(cur || { type, id, title: name, poster: d.poster_path, backdrop: d.backdrop_path, pos: 0, dur: 0 }, cur && cur.watch ? { watch: false } : { watch: true, noUp: false }));
    const on = !!libEntry(type, id)?.watch;
    $('#wl').innerHTML = `${ic(on ? 'bookmark' : 'bookmarkO')}<span>${esc(T(on ? 'In My List' : 'My List'))}</span>`; $('#wl').classList.toggle('on', on);
    $('#tp-wl2').innerHTML = ic(on ? 'bookmark' : 'bookmarkO');
    toast(on ? 'Added to Watchlist' : 'Removed from Watchlist');
  };
  $('#wl').onclick = toggleList; $('#tp-wl2').onclick = toggleList;
  if (type === 'tv') {
    let eps = [], q = '';
    const drawEps = () => {
      const box = $('#eps'); if (!box) return;
      const le = libEntry(type, id);
      const shown = eps.filter(ep => episodeMatches(q, ep.episode_number, ep.name));
      if (!shown.length) { box.innerHTML = q ? `<p class="dim tp-none">${esc(T('No episodes match'))}</p>` : ''; return; }
      box.innerHTML = shown.map((ep, i) => {
        const cur = le && le.season === ep.season_number && le.episode === ep.episode_number, p = cur ? progressOf(le) : 0;
        const seen = (le?.eps || []).includes(`${ep.season_number}:${ep.episode_number}`);
        const hide = S.antiSpoiler && !seen && !(cur && p > 0);   // Anti Spoiler: not watched yet → no picture, no story
        const mins = cur && !seen ? minutesLeft(le.pos, le.dur) : null;
        const sub = [prettyDate(ep.air_date), ep.runtime ? ep.runtime + 'm' : ''].filter(Boolean).join('  ·  ');
        return `<a class="tp-ep fly ${cur ? 'cur' : ''} ${seen ? 'seen' : ''}" style="animation-delay:${Math.min(i, 12) * 30}ms" href="#/streams/tv/${id}/${ep.season_number}/${ep.episode_number}">
          <div class="still">${hide ? `<span class="spoiler">${ic('eyeoff')}</span>` : img(ep.still_path && IMG + 'w300' + ep.still_path)}${seen ? `<span class="ep-tick">${ic('check')}</span>` : ''}${p && !seen ? `<span class="prog" style="width:${Math.max(4, p * 100)}%"></span>` : ''}</div>
          <div><b><span class="n">${ep.episode_number} ·</span> ${esc(ep.name || `${T('Episode')} ${ep.episode_number}`)}</b>${sub || epRating(ep) ? `<small class="dim">${esc(sub)}${epRating(ep) ? `${sub ? '  ·  ' : ''}<span class="ep-star">${ic('star')}${epRating(ep)}</span>` : ''}</small>` : ''}${mins ? `<small class="tp-left">${esc(T('Watching'))} · ${mins} ${esc(T('min left'))}</small>` : ''}${hide ? `<small class="dim"><i>${T("Hidden until you've watched it")}</i></small>` : ''}</div></a>`;
      }).join('');
      box.querySelectorAll('.tp-ep').forEach(a => { const [, , , , sn, en] = a.getAttribute('href').split('/'); tapOrHold(a, () => quickPlay('tv', id, +sn, +en), () => { location.hash = a.getAttribute('href'); }); });
    };
    const showSeason = async n => {
      season = n; view.querySelectorAll('#seasons .tp-pill').forEach(c => c.classList.toggle('on', +c.dataset.n === n));
      const box = $('#eps'); box.innerHTML = '<div class="sk" style="height:90px;border-radius:16px"></div><div class="sk" style="height:90px;border-radius:16px"></div>';
      const got = await api.season(id, n).catch(() => []);
      if (!box.isConnected || season !== n) return;
      eps = got;
      $('#tp-search').hidden = eps.length < 6 && !q;
      drawEps();
    };
    let qt;
    $('#tp-q').addEventListener('input', ev => { clearTimeout(qt); qt = setTimeout(() => { q = ev.target.value; drawEps(); }, 120); });
    view.querySelectorAll('#seasons .tp-pill').forEach(c => c.onclick = () => showSeason(+c.dataset.n));
    showSeason(season);
  }
}
/** "9 Nov 2024" in the website's language, from a TMDB date. */
function prettyDate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return '';
  try { return new Date(iso + 'T12:00:00').toLocaleDateString(S.lang === 'ar' ? 'ar' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); } catch { return iso; }
}
/** Share a title as a link to its page here (the system share sheet, or the link copied). */
async function shareTitle(name, type, id) {
  const url = `https://lumiotv.github.io/#/details/${type}/${id}`;
  if (navigator.share) { try { await navigator.share({ title: name, text: name, url }); return; } catch (err) { if (err && err.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); toast('Link copied'); } catch { prompt(T('Share'), url); }
}

// ============================================================================ streams
/* ---- Sources page helpers (as in the apps): servers grouped into versions of the film, each with colour tags and a
   line on how it plays on this screen. */
/* source-versions: begin */
const SRX_TAG = { // a colour tag: gradient top, bottom, ink, stroke icon
  DV: ['#a98cff', '#6a43e0', '#fff', 'M2 12c3-5 7-7 10-7s7 2 10 7c-3 5-7 7-10 7s-7-2-10-7zM12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6'],
  'HDR10+': ['#ffe28f', '#e8a636', '#2b1a00', 'M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'],
  HDR10: ['#f3d58f', '#c9973c', '#2b1a00', 'M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'],
  Atmos: ['#c4e5ff', '#5aa9f5', '#04203f', 'M4 19a8 8 0 0 1 16 0zM8 8a6 6 0 0 1 8 0M5.5 5a10 10 0 0 1 13 0'],
  'DTS:X': ['#b3f3e3', '#2fb592', '#032b22', 'M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4'],
  TrueHD: ['#ffd3e2', '#e2648f', '#3a0a1d', 'M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4'],
  IMAX: ['#c2f6fb', '#2fbfd0', '#032a30', 'M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5'],
  Disc: ['#ebe8f0', '#a9a4b4', '#1b1820', 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4'],
};
const SRX_FIT = { best: ['Best for you', 1], perfect: ['Perfect here', 1], more: ['More picture', 1], lighter: ['Lighter', 1], heavy: ['Heavy on data', 0], hdr10: ['Plays as HDR10', 0], nohdr: ['Plays without HDR', 0], wrong: ['Wrong colours here', 0] };
const srxHdr = s => ({ 'Dolby Vision': 'DV', 'HDR10+': 'HDR10+', HDR: 'HDR10', HDR10: 'HDR10' })[s.h] || '';
const srxDisc = s => /\bREMUX\b|BDREMUX/i.test(s.label + ' ' + s.details);
const srxSound = s => ({ 'Dolby Atmos': 'Atmos', 'DTS:X': 'DTS:X', 'Dolby TrueHD': 'TrueHD' })[s.a] || null;
const srxRes = s => s.q || 'SD';
const SRX_ORDER = ['4K', '1080p', '720p'];
/** [ranked] = servers best first; [scr] = what this screen shows (screenProfile). */
function srxVersions(ranked, scr) {
  if (!ranked.length) return [];
  const top = ranked[0], groups = new Map();
  for (const s of ranked) {
    const k = [srxRes(s), srxHdr(s), srxDisc(s) ? 'disc' : '', s.imax ? 'imax' : ''].join('|');
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(s);
  }
  return [...groups.values()].map(list => {
    const b = list[0];
    return { res: srxRes(b), tags: [srxHdr(b) || null, srxSound(b), b.imax ? 'IMAX' : null, srxDisc(b) ? 'Disc' : null].filter(Boolean), streams: list, fit: srxFit(b, top, list.includes(top), scr) };
  });
}
function srxFit(b, top, isBest, scr) {
  if (isBest) return 'best';
  const h = srxHdr(b), up = (b.label + ' ' + b.details).toUpperCase();
  if (h === 'DV') {
    const withHdr = /HDR10\+?|\bHDR\b/.test(up.replace(/DOLBY VISION/g, ' ').replace(/\bDV\b|DOVI/g, ' '));
    if (srxDisc(b)) { if (!scr.dvDisc) return scr.hdr10 || scr.dv ? 'hdr10' : 'nohdr'; }
    else if (!withHdr) { if (!scr.dv) return 'wrong'; }
    else if (!scr.dv) return scr.hdr10 ? 'hdr10' : 'nohdr';
  } else if (h === 'HDR10+') { if (!scr.hdr10plus) return scr.hdr10 ? 'hdr10' : 'nohdr'; }
  else if (h === 'HDR10') { if (!scr.hdr10) return 'nohdr'; }
  const size = (srcInfo(b).size || '').replace(',', '.'), gb = b.gb || parseFloat(size) * (/TB/i.test(size) ? 1024 : /MB/i.test(size) ? 1 / 1024 : 1);
  if (scr.phone && gb > 20) return 'heavy';
  if (b.imax) return 'more';
  const r = x => { const i = SRX_ORDER.indexOf(srxRes(x)); return i < 0 ? 9 : i; };
  if (r(b) > r(top)) return 'lighter';
  return 'perfect';
}
const srxClock = ms => { const t = Math.floor(ms / 1000), h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), x = t % 60, p = n => String(n).padStart(2, '0'); return h ? `${h}:${p(m)}:${p(x)}` : `${m}:${p(x)}`; };
/* source-versions: end */
const srxTag = t => { const c = { DV: '#C89AFF', 'HDR10+': '#FFB547', HDR10: '#FFB547', Atmos: '#7FB2FF', 'DTS:X': '#2EE6D6', TrueHD: '#FF9FC0', IMAX: '#7FE6F0' }[t] || '#D9D5E2';
  return `<span class="srx-tag" style="--c:${c}">${esc(t)}</span>`; };
// a badge for the picked version: dark glass with the icon's own colour glowing inside ([glass] is 'r,g,b')
const srxBadge = (d, glass, ink, label) => `<span class="srx-badge"><svg viewBox="0 0 24 24" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg><bdi>${esc(label)}</bdi></span>`;
const SRX_SCREEN = 'M3 5h18v12H3zM8 21h8M12 17v4';
// the resume ring: how far in you are, drawn round the play icon
const srxLang = code => { if (!code || code === 'xx') return null; try { return new Intl.DisplayNames([S.lang === 'ar' ? 'ar' : 'en'], { type: 'language' }).of(code); } catch { return null; } };

async function streamsView(type, id, season, episode, token) {
  if (await lockGate(type, id, token)) return;
  const d = await api.details(type, id);
  if (token !== routeToken) return;
  const imdb = d.imdb_id || d.external_ids?.imdb_id;
  const wide = !!window.LumioTV || innerWidth >= 900, scr = screenProfile();
  const e = libEntry(type, id), resume = e && resuming(e) && (type !== 'tv' || (e.season === season && e.episode === episode)) ? e : null;
  const bg = wide ? d.backdrop_path && IMG + (innerWidth >= 1400 ? 'original' : 'w1280') + d.backdrop_path : d.poster_path && IMG + 'w780' + d.poster_path;
  // The Sources page (as in the apps): the title's picture behind everything, its logo, the version picked for this
  // screen as badges, one Play / Resume, then versions with colour tags and the servers of the chosen one
  view.innerHTML = `<div class="srx ${wide ? 'wide' : ''}"><div class="srx-bg">${img(bg)}</div><div class="srx-shade"></div>
    <a class="icon-btn back" href="#" data-act="back" aria-label="${esc(T('Back'))}">${ic('back')}</a>
    <div class="srx-top"><span class="srx-chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${scr.phone ? 'M7 2h10v20H7z' : SRX_SCREEN}"/></svg>${esc(T(window.LumioTV ? 'Picked for your TV' : scr.phone ? 'Picked for your phone' : 'Picked for your screen'))}</span></div>
    <div class="srx-hero">${titleArt(pickLogo(d.images?.logos), titleOf(d), 'srx-logo')}
      ${season != null ? `<div class="srx-ep"><button class="srx-step" data-dir="-1" aria-label="${esc(T('Previous episode'))}">${ic('back')}</button><b><em class="srx-se">${esc(T('S'))}${season} · ${esc(T('E'))}${episode}</em><span id="xepname"></span></b><button class="srx-step next" data-dir="1" aria-label="${esc(T('Next episode'))}">${ic('back')}</button></div>` : ''}
      <div class="srx-badges" id="xbadges"></div>
      ${playPill({ id: 'xplay', cls: 'srx-pp', label: resume ? T('Resume') : T('Play'), sub: resume ? srxClock(resume.pos) : '', progress: resume && resume.dur ? resume.pos / resume.dur : null,
        left: resume ? `${Math.max(1, Math.round((resume.dur - resume.pos) / 60000))} ${T('min left')}` : '' })}</div>
    <div class="srx-dock"><div class="srx-vers"><div class="srx-head"><h2><i style="--d:#A99CFF"></i>${esc(T('Versions'))}</h2><span id="xcount"></span></div>
        <div class="srx-cards" id="xcards"><div class="tp-src" id="d-src"></div>${'<div class="sk srx-sk"></div>'.repeat(3)}</div>
</div>
      <div class="srx-srv"><div class="srx-head"><h2><i style="--d:#2EE6D6"></i>${esc(T('Servers'))}</h2><span id="xscount"></span></div><div id="xservers"></div><p class="srx-note">${esc(T('Tap one to play it. The first one starts fastest.'))}</p></div>
</div></div>`;
  const play = (url, extra = {}) => startPlayer(Object.assign({ url, title: titleOf(d), subtitle: season != null ? `S${season} • E${episode}` : yearOf(d), type, id, imdb, season, episode, poster: d.poster_path, backdrop: d.backdrop_path }, extra));
  // the episode chip: its name, and the arrows to the next / previous episode (into the next or previous season)
  if (season != null) {
    api.season(id, season).then(eps => { const ep = eps.find(x => x.episode_number === episode); const n = $('#xepname'); if (ep?.name && n) n.textContent = '  ' + ep.name; }).catch(() => {});
    view.querySelectorAll('.srx-step').forEach(b => b.onclick = async () => {
      const dir = +b.dataset.dir, eps = (await api.season(id, season).catch(() => [])).map(x => x.episode_number).sort((x, y) => x - y), i = eps.indexOf(episode);
      let to = i >= 0 && eps[i + dir] != null ? [season, eps[i + dir]] : null;
      if (!to) {
        const ss = (d.seasons || []).map(x => x.season_number).filter(n => n > 0).sort((x, y) => x - y), other = ss[ss.indexOf(season) + dir];
        if (other != null) { const l = (await api.season(id, other).catch(() => [])).map(x => x.episode_number).sort((x, y) => x - y); const ep = dir > 0 ? l[0] : l[l.length - 1]; if (ep != null) to = [other, ep]; }
      }
      if (to) location.replace(`#/streams/tv/${id}/${to[0]}/${to[1]}`);
    });
  }
  const cards = $('#xcards');
  tintPill($('#xplay'), d.poster_path);
  artTint(d.poster_path).then(c => { const x = $('.srx'); if (c && x) x.style.setProperty('--pt', themed(c)); });
  const fail = (h, m, extra) => { cards.innerHTML = msg(h, m, extra); $('#xplay').disabled = true; };
  if (!S.addons.some(a => supports(a, 'stream'))) return fail('No sources installed yet', 'Add one in Settings → Sources.', `<a class="btn acc" href="#/settings/addons">${T('Check my sources')}</a>`);
  // the live count while add-ons answer (the same look-up the title page started, when there was one)
  const key = srcKey(type, imdb, season, episode), drawSrc = () => { const box = $('#d-src'), p = SRC.get(key); if (box && p) box.innerHTML = srcLine(p); };
  const onSrc = ev => { if (ev.detail === key) drawSrc(); else if (!$('#d-src')) removeEventListener('lumio:sources', onSrc); };
  addEventListener('lumio:sources', onSrc); drawSrc();
  const streams = rankStreams(await getStreams(type, imdb, season, episode), d.original_language);
  removeEventListener('lumio:sources', onSrc);
  if (!cards.isConnected) return;
  if (!streams.length) return fail('No copies yet', SRC.get(key)?.notes.join('\n') || 'Your sources have nothing for this title right now. New releases often appear within a day or two.', `<div class="row-btns" style="justify-content:center"><button class="btn white" data-act="retry">${ic('replay')}${T('Try again')}</button><a class="btn tonal" href="#/settings/addons">${T('Check my sources')}</a></div>`);
  const versions = srxVersions(streams, scr);
  let sel = 0;
  const comma = S.lang === 'ar' ? '، ' : ', ';
  const count = k => k === 1 ? `1 ${T('server')}` : `${k} ${T('servers')}`;
  $('#xcount').textContent = count(streams.length);
  const ios = SAFARI || isIOS();
  const playStream = s => play(s.url, { addon: s.addon, traits: playTraits(s), tags: streamTags(s), ...(resume ? { start: resume.pos } : {}) });
  const draw = () => {
    const v = versions[sel], b = v.streams[0], h = srxHdr(b), hName = { DV: 'Dolby Vision', 'HDR10+': 'HDR10+', HDR10: 'HDR10' }[h];
    $('#xbadges').innerHTML = [srxBadge(SRX_SCREEN, '', '#7FB2FF', v.res),
      h ? srxBadge(SRX_TAG[h][3], '', h === 'DV' ? '#C89AFF' : '#FFB547', hName) : '',
      b.a ? srxBadge(SRX_TAG.Atmos[3], '', '#A99CFF', srxSound(b) || T(b.a)) : ''].join('');
    if (!resume) { let sub = $('#xplay .pp-s'); if (!sub) { sub = document.createElement('small'); sub.className = 'pp-s'; $('#xplay').appendChild(sub); } sub.textContent = [v.res, hName].filter(Boolean).join(' · '); }
    $('#xplay').onclick = () => playStream(b);
    cards.innerHTML = versions.map((x, i) => { const [w, ok] = SRX_FIT[x.fit]; return `<button class="srx-card ${i === sel ? 'on' : ''}" data-i="${i}" aria-pressed="${i === sel}">
      <span class="srx-tags">${x.tags.length ? x.tags.map(srxTag).join('') : `<span class="srx-plain">${esc(T('Standard picture'))}</span>`}</span>
      <b><bdi>${esc(x.res)}</bdi></b><small class="${ok ? 'ok' : 'warn'}">${esc(T(w))}</small>${i === sel ? `<i class="srx-tick">${ic('check')}</i>` : ''}</button>`; }).join('');
    cards.querySelectorAll('.srx-card').forEach(c => c.onclick = () => { const left = cards.scrollLeft; sel = +c.dataset.i; draw(); cards.scrollLeft = left; const f = cards.querySelector(`[data-i="${sel}"]`); try { f.focus({ preventScroll: true }); } catch { /* old browser */ } });
    $('#xscount').textContent = count(v.streams.length);
    $('#xservers').innerHTML = v.streams.map((s, i) => {
      const n = srcInfo(s), hue = [...s.addon].reduce((x, c) => (x * 31 + c.charCodeAt(0)) >>> 0, 7) % 4, speed = n.instant ? (i ? 2 : 3) : +n.seeds >= 50 ? 2 : 1;
      const line = [n.source, n.channels && `${n.channels} ch`, n.flags.slice(0, 4).join(' '), n.seeds && `${n.seeds} ${T('seeds')}`, n.instant && T('instant')].filter(Boolean).join(comma);
      const mkv = ios && (/\.(mkv|avi)(\?|$)/i.test(s.url) || /\bmkv\b/i.test(s.details));
      return `<button class="srx-row ${i ? '' : 'first'}" data-i="${i}"><span class="srx-av h${hue}">${esc(s.addon.slice(0, 1).toUpperCase())}</span>
        <span class="srx-what"><span><b>${esc(s.addon)}</b>${n.size ? `<em><bdi>${esc(n.size)}</bdi></em>` : ''}</span><small>${esc(line || s.label)}</small>${mkv ? `<small class="warn">${T('MKV file: Safari may not play it. Use “Open in…” in the player for Infuse or VLC.')}</small>` : ''}</span>
        <span class="srx-bars" role="img" aria-label="${esc(T(['', 'Slow start', 'Good speed', 'Fast here'][speed]))}">${[1, 2, 3].map(k => `<i class="${speed >= k ? 'on' : ''}"></i>`).join('')}</span>
        ${i ? '' : `<span class="srx-first"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2v11h3v9l7-12h-4l4-8z"/></svg>${esc(T('Starts first'))}</span>`}</button>`;
    }).join('');
    $('#xservers').querySelectorAll('.srx-row').forEach(r => r.onclick = () => playStream(v.streams[+r.dataset.i]));
  };
  draw();
  // Samsung TV: the remote starts on Play
  if (window.LumioTV && !(document.activeElement && document.activeElement.closest && document.activeElement.closest('.srx'))) try { $('#xplay').focus({ preventScroll: true }); } catch { /* old browser */ }
}

// ============================================================================ scripts loaded only when needed
/** hls.js (live channels in Chrome / Android) and the QR library (watch party invite) download on first use, not on every visit. */
const LIBS = { hls: 'https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js', qr: 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js' };
// Fingerprints of the exact files: the browser refuses to run them if the download was changed on the way or at the CDN.
const LIB_SRI = { hls: 'sha384-9v3HcdYrO3D+OPDTjZ40RXocgE4GtXVCd3/mCS62JsM93JXgI1afJVuwjFvsu6ni', qr: 'sha384-lQXOAyZwHXE55JFyrOMB7nY2Wv+m5ZWNtJcHrd1rceRQXAYNLak8ukN5TjBTcIwz' };
const libLoads = {};
function needLib(k) {
  return libLoads[k] || (libLoads[k] = new Promise(res => {
    const sc = document.createElement('script'); sc.src = LIBS[k]; sc.integrity = LIB_SRI[k]; sc.async = true; sc.crossOrigin = 'anonymous';
    sc.onload = () => res(true); sc.onerror = () => { delete libLoads[k]; res(false); };
    document.head.appendChild(sc);
  }));
}
// (the Samsung TV app's player plays HLS itself)
const needsHls = url => !window.LumioTV && /\.m3u8(\?|$)/i.test(url) && !document.createElement('video').canPlayType('application/vnd.apple.mpegurl');

// ============================================================================ little moments (same as the apps)
/** A star / heart flies from the middle of the screen (where menus open) — or out of the card — to the card. */
function flyTo(target, glyph, colour, corner) {
  if (!target || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = target.getBoundingClientRect(), to = corner ? [r.right - 16, r.top + 16] : [r.left + r.width / 2, r.top + r.height / 2];
  const from = corner ? [r.left + r.width / 2, r.top + r.height / 2] : [innerWidth / 2, innerHeight / 2];
  const f = document.createElement('div'); f.className = 'fly-fx'; f.textContent = glyph; f.style.color = colour;
  document.body.appendChild(f);
  const lift = Math.max(160, Math.hypot(to[0] - from[0], to[1] - from[1])) * .35, frames = [];
  for (let i = 0; i <= 12; i++) { const p = i / 12, x = from[0] + (to[0] - from[0]) * p, y = from[1] + (to[1] - from[1]) * p - lift * 4 * p * (1 - p), sc = p < .35 ? .6 + p / .35 * .9 : 1.5 - (p - .35) / .65 * .9;
    frames.push({ transform: `translate(${x - 15}px, ${y - 15}px) scale(${sc}) rotate(${(1 - p) * -40}deg)`, opacity: 1 }); }
  f.animate(frames, { duration: 620, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => {
    f.remove();
    const b = document.createElement('div'); b.className = 'burst-fx'; b.style.left = to[0] + 'px'; b.style.top = to[1] + 'px'; b.style.color = colour;
    document.body.appendChild(b); setTimeout(() => b.remove(), 500);
  };
}
/** "Remove from Continue Watching": the poster crumbles away as drifting dust (Lumio's take on Nuvio's), then leaves. */
function dissolve(el, then) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return then();
  const r = el.getBoundingClientRect(), img = el.querySelector('img');
  let colours = ['#d9d2c5', '#8f8577', '#5b5249', '#c9a46a'];
  try {   // the poster's own colours (TMDB pictures allow it)
    const c = document.createElement('canvas'); c.width = 6; c.height = 9; const g = c.getContext('2d'); g.drawImage(img, 0, 0, 6, 9);
    const d = g.getImageData(0, 0, 6, 9).data; colours = []; for (let i = 0; i < d.length; i += 4) colours.push(`rgb(${d[i]},${d[i + 1]},${d[i + 2]})`);
  } catch { /* cross-origin: neutral dust */ }
  const layer = document.createElement('div'); layer.className = 'dust-fx'; Object.assign(layer.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  document.body.appendChild(layer);
  for (let i = 0; i < 70; i++) {
    const g = document.createElement('i'), nx = Math.random(), ny = Math.random(), delay = ((.55 * nx + .45 * (1 - ny)) * 650) | 0, size = 3 + Math.random() * 5;
    Object.assign(g.style, { left: nx * 100 + '%', top: ny * 100 + '%', width: size + 'px', height: size + 'px', background: colours[(Math.random() * colours.length) | 0] });
    layer.appendChild(g);
    g.animate([{ transform: 'translate(0,0)', opacity: 0 }, { opacity: 1, offset: .05 }, { transform: `translate(${(25 + Math.random() * 55) * r.width / 100}px, ${-(30 + Math.random() * 60) * r.height / 100}px) scale(.4)`, opacity: 0 }],
      { duration: 650, delay, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'both' });
  }
  el.style.transition = 'none';
  el.animate([{ clipPath: 'polygon(0 0,100% 0,100% 100%,0 100%)' }, { clipPath: 'polygon(100% 0,100% 0,100% 100%,100% 100%)' }], { duration: 760, easing: 'linear', fill: 'forwards' })
    .onfinish = () => { setTimeout(() => layer.remove(), 700); el.animate([{ width: el.offsetWidth + 'px', marginInlineEnd: '0px' }, { width: '0px', marginInlineEnd: '-12px' }], { duration: 300, easing: 'ease-out', fill: 'forwards' }).onfinish = then; };
}
/**
 * The crumble's shape, the same as the apps': it starts at the card's top-right and sweeps left along a gently wavy
 * edge; front() says when a spot breaks off (0 → 1), edgeX() where the still-whole part ends at a height.
 */
const DUST = {
  front: (nx, ny, wob) => Math.min(1, Math.max(0, (0.8 * (1 - nx) + 0.2 * ny + Math.sin(ny * 7 + wob) * 0.035 + 0.035) / 1.07)),
  edgeX: (reach, ny, wob) => Math.min(1, Math.max(0, 1 - (reach * 1.07 - 0.2 * ny - Math.sin(ny * 7 + wob) * 0.035 - 0.035) / 0.8)),
  fade: t => { const x = Math.min(1, Math.max(0, (t - 0.35) / 0.65)); return 1 - x * x * (3 - 2 * x); },
  LIFE: 0.5, MS: 1100,
};
/**
 * Turns `card` into fine dust in its own colours, like Nuvio: the right side breaks first, grains blow up and a little
 * to the side and fade, about one in seven sparkling warm white. The grains are painted pixel by pixel into one canvas
 * each frame, which stays smooth on iPhones even with thousands of them. Resolves when it has gone (at once when
 * motion is reduced; a plain fade where the picture's colours can't be read).
 */
function crumble(card, src) {
  return new Promise(done => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { card.style.opacity = '0'; return done(); }
    const r = card.getBoundingClientRect(), w = r.width, h = r.height;
    const fade = () => card.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.85)' }], { duration: DUST.MS, easing: 'ease-in', fill: 'forwards' }).onfinish = () => done();
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onerror = fade;
    img.onload = () => {
      const cols = Math.max(40, Math.min(96, Math.round(w / 2.4))), rows = Math.round(cols * h / w);
      let px;
      try { const c = document.createElement('canvas'); c.width = cols; c.height = rows; const g = c.getContext('2d'); g.drawImage(img, 0, 0, cols, rows); px = g.getImageData(0, 0, cols, rows).data; }
      catch { return fade(); }   // the picture's colours can't be read here
      const n = cols * rows, wob = Math.random() * 6.28;
      const delay = new Float32Array(n), drift = new Float32Array(n), rise = new Float32Array(n), phase = new Float32Array(n), spark = new Uint8Array(n), rgb = new Uint32Array(n);
      for (let i = 0; i < n; i++) {
        const nx = (i % cols + .5) / cols, ny = ((i / cols | 0) + .5) / rows;
        delay[i] = Math.min(1 - DUST.LIFE, Math.max(0, DUST.front(nx, ny, wob) * (1 - DUST.LIFE) + (Math.random() - .5) * .05));
        drift[i] = Math.random(); rise[i] = .35 + Math.random() * .9; phase[i] = Math.random() * 6.28;
        let R = px[i * 4], G = px[i * 4 + 1], B = px[i * 4 + 2];
        if (Math.random() < .14) { spark[i] = 1; R += (255 - R) * .65; G += (236 - G) * .65; B += (200 - B) * .65; }
        rgb[i] = (B << 16) | (G << 8) | R;   // canvas pixels are R,G,B,A in memory (little-endian)
      }
      // the canvas covers the card plus the space the dust blows into (mostly above it)
      const dpr = Math.min(devicePixelRatio || 1, 2), ox = r.left - w * .35, oy = r.top - h * .95, cw = w * 2.05, ch = h * 2.05;
      const cv = document.createElement('canvas'); cv.className = 'dust-cv';
      const W = Math.round(cw * dpr), H = Math.round(ch * dpr); cv.width = W; cv.height = H;
      Object.assign(cv.style, { left: ox + 'px', top: oy + 'px', width: cw + 'px', height: ch + 'px' });
      document.body.appendChild(cv);
      const g = cv.getContext('2d'), frame = g.createImageData(W, H), buf = new Uint32Array(frame.data.buffer);
      const cellW = w / cols, cellH = h / rows, t0 = performance.now();
      const step = now => {
        const p = Math.min(1, (now - t0) / DUST.MS), reach = p / (1 - DUST.LIFE);
        // what's still whole: the left part the edge hasn't reached yet
        if (reach < 1.06) {
          const pts = ['0 0']; for (let k = 0; k <= 24; k++) { const ny = k / 24; pts.push(`${(DUST.edgeX(reach, ny, wob) * 100).toFixed(2)}% ${(ny * 100).toFixed(2)}%`); }
          pts.push('0 100%'); card.style.clipPath = card.style.webkitClipPath = `polygon(${pts.join(',')})`;
        } else card.style.visibility = 'hidden';
        buf.fill(0);
        for (let i = 0; i < n; i++) {
          const t = (p - delay[i]) / DUST.LIFE; if (t <= 0 || t >= 1) continue;
          const e = Math.pow(t, 1.6), nx = (i % cols + .5) / cols, ny = ((i / cols | 0) + .5) / rows;
          const x = nx * w + (drift[i] * .55 - .12) * w * e + Math.sin(phase[i] + t * 6) * w * .04 * t + (r.left - ox);
          const y = ny * h - rise[i] * e * h * .75 + Math.cos(phase[i] + t * 5) * h * .012 * t + (r.top - oy);
          let a = DUST.fade(t), sz;
          if (spark[i]) { sz = .75; a *= .6 + .4 * Math.sin(phase[i] * 3 + t * 25); } else sz = 1 - .5 * t;
          if (a <= .01) continue;
          const half = Math.max(.5, cellW * sz * dpr / 2), halfH = Math.max(.5, cellH * sz * dpr / 2);
          const x0 = Math.max(0, Math.round(x * dpr - half)), x1 = Math.min(W, Math.round(x * dpr + half));
          const y0 = Math.max(0, Math.round(y * dpr - halfH)), y1 = Math.min(H, Math.round(y * dpr + halfH));
          const v = ((Math.min(1, a) * 255 | 0) << 24 | rgb[i]) >>> 0;
          for (let yy = y0; yy < y1; yy++) { const row = yy * W; for (let xx = x0; xx < x1; xx++) buf[row + xx] = v; }
        }
        g.putImageData(frame, 0, 0);
        if (p < 1) requestAnimationFrame(step); else { cv.remove(); done(); }
      };
      requestAnimationFrame(step);
    };
    img.src = src;
  });
}
/**
 * Long-press on Continue Watching, like Nuvio (and Lumio's apps): the page blurs and darkens, the poster lifts into
 * the middle with its title and options under it. Remove fades the options, the poster crumbles into dust right
 * there, the title leaves the rows behind the blur, and then the blur fades away.
 */
const liftClock = ms => { const t = Math.floor((ms || 0) / 1000); return t >= 3600 ? `${Math.floor(t / 3600)}:${String(Math.floor(t / 60) % 60).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}` : `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
const liftRow = (o, i, k) => `<button class="lift-opt${o.danger ? ' danger' : ''}" data-i="${i}" style="animation-delay:${60 + k * 35}ms;--oc:${o.c || OPT_TINT[o.icon] || 'var(--accent)'}"><span class="oi">${ic(o.icon)}</span><span>${esc(T(o.t))}${o.s ? `<small>${esc(T(o.s))}</small>` : ''}</span></button>`;
function liftMenu(p, e, opts) {
  closePop(); document.querySelector('.lift-bg')?.remove();
  const type = p.dataset.type, title = p.dataset.title, poster = p.dataset.poster, prog = progressOf(e);
  const sub = e.season != null ? `S${e.season} • E${e.episode}` : (type === 'tv' ? (S.lang === 'ar' ? T('Series|one') : 'Series') : T('Movie'));
  const bg = document.createElement('div'); bg.className = 'lift-bg';
  bg.innerHTML = `<div class="lift" role="dialog" aria-label="${esc(title)}">
    <div class="lift-card">${poster ? `<img src="${IMG}w342${esc(poster)}" alt="">` : ''}${prog > 0 ? `<i class="lift-prog"><b style="width:${(prog * 100).toFixed(1)}%"></b></i>` : ''}</div>
    <div class="lift-panel"><b class="lift-name">${esc(title)}</b>
      <div class="lift-line">${e.season != null ? `<span class="lift-tag">S${e.season} E${e.episode}</span>` : `<span class="dim">${esc(sub)}</span>`}${e.dur > e.pos ? `<span class="lift-left">· ${minutesLeft(e.pos, e.dur)} ${esc(T('min left'))}</span>` : ''}</div>
      ${prog > 0 ? `<div class="lift-bar"><i><b style="width:${(prog * 100).toFixed(1)}%"></b></i><small>${liftClock(e.pos)} / ${liftClock(e.dur)}</small></div>` : ''}
      <button class="lift-opt lift-play" data-i="0">${ic('play')}<b>${esc(T('Continue'))}</b>${e.season != null ? `<small>S${e.season} · E${e.episode}</small>` : ''}</button>
      <div class="lift-opts">${opts.map((o, i) => [o, i]).slice(1).filter(([o]) => !o.danger).map(([o, i], k) => liftRow(o, i, k)).join('')}</div>
      ${opts.some(o => o.danger) ? `<div class="lift-opts danger">${opts.map((o, i) => [o, i]).filter(([o]) => o.danger).map(([o, i], k) => liftRow(o, i, k + 3)).join('')}</div>` : ''}</div></div>`;
  let busy = false;
  const close = () => { if (busy) return; document.removeEventListener('keydown', key); bg.classList.add('out'); setTimeout(() => bg.remove(), 320); };
  const key = ev => { if (ev.key === 'Escape') { ev.preventDefault(); close(); } };   // handled: a TV remote's Back stops here
  document.addEventListener('keydown', key);
  bg.onclick = ev => { if (!ev.target.closest('.lift-opt') && !busy) close(); };
  bg.querySelectorAll('.lift-opt').forEach(b => b.onclick = () => {
    if (busy) return;
    const o = opts[+b.dataset.i];
    if (!o.crumble) { close(); return o.fn(); }
    busy = true; haptic('del');
    bg.classList.add('removing');   // the options and words leave first
    setTimeout(async () => {
      const card = $('.lift-card', bg);
      await crumble(card, poster ? IMG + 'w342' + poster : '');
      o.fn();                        // the title leaves the rows while the blur still covers them
      setTimeout(() => { document.removeEventListener('keydown', key); bg.classList.add('out'); setTimeout(() => bg.remove(), 340); }, 260);
    }, 200);
  });
  document.body.appendChild(bg);
}
/**
 * Computers (mouse): rest on a poster and it opens into a wide card with the artwork and the trailer (muted),
 * like Netflix; it closes when the mouse leaves. Click it to open the title.
 */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  let timer = null, pop = null, src = null;
  const close = () => { clearTimeout(timer); pop?.remove(); pop = null; src = null; };
  document.addEventListener('mouseover', e => {
    const p = e.target.closest('.poster');
    if (pop && (e.target.closest('.pv-pop') || p === src)) return;
    if (!p) { if (pop && !e.target.closest('.pv-pop')) close(); clearTimeout(timer); return; }
    if (p === src) return;
    close(); src = p;
    timer = setTimeout(async () => {
      if (S.trailers === 'off' || src !== p || !p.isConnected || PLAYER.el) return;
      const type = p.dataset.type, id = +p.dataset.id, r = p.querySelector('.art').getBoundingClientRect();
      const w = Math.min(r.width * 2.667, innerWidth - 32), left = r.left + w > innerWidth - 16 ? Math.max(16, r.right - w) : r.left;
      pop = document.createElement('a'); pop.className = 'pv-pop'; pop.href = `#/details/${type}/${id}`;
      Object.assign(pop.style, { left: left + 'px', top: r.top + 'px', width: w + 'px', height: r.height + 'px', transformOrigin: left < r.left ? 'right center' : 'left center' });
      pop.innerHTML = `<img class="pv-bg" alt=""><div class="trailer-box"></div><div class="pv-shade"></div><div class="pv-logo"></div>`;
      document.body.appendChild(pop);
      pop.addEventListener('mouseleave', close); pop.addEventListener('click', () => setTimeout(close, 0));
      const d = await api.details(type, id).catch(() => null); if (!pop || src !== p || !d) return;
      $('.pv-bg', pop).src = IMG + 'w780' + (d.backdrop_path || d.poster_path);
      $('.pv-logo', pop).innerHTML = titleArt(pickLogo(d.images?.logos), titleOf(d), 'pv-l');
      const k = bestTrailer(d.videos);
      if (k) setTimeout(() => { if (pop && src === p) mountTrailer($('.trailer-box', pop), k, { muted: true }); }, 500);
    }, 900);
  });
  addEventListener('scroll', close, { passive: true }); addEventListener('hashchange', close);
})();

// ============================================================================ play straight away
/** Press Play → the best stream starts by itself (no sources list). Hold / right-click → choose the source yourself. */
let QP = 0;
// ---- downloads (website): the same copy the apps would download, saved through the browser's own downloads
/** The best copy, as Play would pick it, but not bigger than 1080p (same rule as the app's DownloadPick). */
const dlPick = ranked => ranked.find(x => x.q !== '4K') || ranked[0] || null;
/** "Black Doves S01E02.mkv" — the file's own type when its address shows one. */
const dlName = (title, season, episode, url) => {
  const ext = ((String(url || '').split(/[?#]/)[0].match(/\.(mkv|mp4|m4v|webm|avi|mov|ts)$/i) || [])[1] || 'mp4').toLowerCase();
  const clean = String(title || 'Video').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim();
  const pad = n => String(n).padStart(2, '0');
  return `${clean}${season != null ? ` S${pad(season)}E${pad(episode)}` : ''}.${ext}`;
};
/** Download sheet (website): a film straight away, a series → choose episodes; then a Save button per file. */
async function downloadSheet(type, id, startSeason) {
  const d = await api.details(type, id), title = titleOf(d), imdb = d.imdb_id || d.external_ids?.imdb_id;
  const root = $('#sheet-root');
  const frame = inner => {
    root.innerHTML = `<div class="sheet-bg"></div><div class="sheet dl-sheet" role="dialog" aria-label="${esc(T('Download'))}"><div class="grab"></div>
      <div class="dl-top">${img(d.backdrop_path && IMG + 'w780' + d.backdrop_path)}<div><b>${esc(title)}</b><small>${T(type === 'tv' ? 'Download episodes' : 'Download')}</small></div></div>${inner}</div>`;
    $('.sheet-bg', root).onclick = closeSheet;
  };
  // find each file, then list them with Save buttons (a click per file: browsers only allow downloads you start)
  const resolve = async picks => {
    frame(`<div class="dl-busy"><span class="mini-spin"></span>${T('Finding the best copy…')}</div>`);
    const out = [];
    for (const p of picks) {
      const best = dlPick(rankStreams(await getStreams(type, imdb, p.season, p.episode).catch(() => []), d.original_language));
      out.push({ ...p, best });
    }
    if (!root.querySelector('.dl-sheet')) return;   // closed meanwhile
    frame(`<div class="dl-list">${out.map(o => `<div class="dl-file">
        <div><b>${esc(o.season != null ? `S${o.season} E${o.episode}${o.name ? ' · ' + o.name : ''}` : title)}</b>
        <small>${o.best ? esc([o.best.q, o.best.gb ? o.best.gb + ' GB' : '', o.best.addon].filter(Boolean).join(' · ')) : T('No stream found to download')}</small></div>
        ${o.best ? `<a class="btn acc" href="${esc(o.best.url)}" download="${esc(dlName(title, o.season, o.episode, o.best.url))}" target="_blank" rel="noopener noreferrer">${ic('download')}${T('Save')}</a>` : ''}</div>`).join('')}</div>
      <p class="dl-hint">${T('Each file saves through your browser. If one opens in a new tab instead, use the browser’s Save option there.')}</p>`);
  };
  if (!imdb || !S.addons.some(a => supports(a, 'stream'))) { toast(T('No stream found to download')); return; }
  if (type !== 'tv') return resolve([{ season: null, episode: null }]);
  // series: season chips, episodes with a tick, Select all, Download N episodes
  const seasons = (d.seasons || []).filter(s => s.season_number > 0);
  const chosen = new Map(); let season = seasons.some(s => s.season_number === startSeason) ? startSeason : seasons[0]?.season_number ?? 1;
  const cache = {};
  const draw = async () => {
    const eps = cache[season] || (cache[season] = await api.season(id, season).catch(() => []));
    const sel = chosen.get(season) || new Set(), total = [...chosen.values()].reduce((n, s) => n + s.size, 0), all = eps.length && eps.every(e => sel.has(e.episode_number));
    frame(`<div class="chips dl-seasons">${seasons.map(s => { const c = chosen.get(s.season_number)?.size; return `<button class="chip ${s.season_number === season ? 'on' : ''}" data-n="${s.season_number}"><span class="dl-sn">${esc(seasonName(s.name, titleOf(d)))}</span>${c ? ' · ' + c : ''}</button>`; }).join('')}</div>
      <div class="dl-bar"><span>${sel.size} ${T('of')} ${eps.length} ${T('selected')}</span>${eps.length ? `<button class="btn acc sm" id="dl-all">${T(all ? 'Clear' : 'Select all')}</button>` : ''}</div>
      <div class="dl-eps">${eps.map(e => `<button class="dl-ep ${sel.has(e.episode_number) ? 'on' : ''}" data-e="${e.episode_number}">
        <span class="st">${e.still_path ? `<img src="${IMG}w300${e.still_path}" alt="" loading="lazy">` : ''}<i>${e.episode_number}</i></span>
        <span class="tx"><b>${esc(e.name || T('Episode') + ' ' + e.episode_number)}</b><small>S${season} E${e.episode_number}</small></span><span class="ck">${sel.has(e.episode_number) ? ic('check') : ''}</span></button>`).join('')}</div>
      <div class="dl-go"><small>${total} ${T(total === 1 ? 'episode' : 'episodes')}</small><button class="btn acc" id="dl-go" ${total ? '' : 'disabled'}>${ic('download')}${total ? (total === 1 ? T('Download 1 episode') : `${T('Download')} ${total} ${T('episodes')}`) : T('Choose episodes')}</button></div>`);
    root.querySelectorAll('.dl-seasons .chip').forEach(b => b.onclick = () => { season = +b.dataset.n; draw(); });
    root.querySelectorAll('.dl-ep').forEach(b => b.onclick = () => { const s = chosen.get(season) || new Set(), n = +b.dataset.e; s.has(n) ? s.delete(n) : s.add(n); chosen.set(season, s); draw(); });
    $('#dl-all', root) && ($('#dl-all', root).onclick = () => { chosen.set(season, all ? new Set() : new Set(eps.map(e => e.episode_number))); draw(); });
    $('#dl-go', root).onclick = () => resolve([...chosen.entries()].sort((a, b) => a[0] - b[0]).flatMap(([s, set]) =>
      [...set].sort((a, b) => a - b).map(n => ({ season: s, episode: n, name: (cache[s] || []).find(e => e.episode_number === n)?.name || '' }))));
  };
  draw();
}
/** The next-best copies of the same film or episode, for when [best] won't play. */
const otherCopies = (ranked, best) => [...new Map(ranked.filter(x => x.url !== best.url && !((isIOS() || SAFARI) && containerOf(x) === 'mkv')).map(x => [x.url, { url: x.url, addon: x.addon, traits: playTraits(x), tags: streamTags(x) }])).values()].slice(0, 3);
async function quickPlay(type, id, season, episode) {
  const my = ++QP;
  document.querySelector('.qp')?.remove();
  const card = document.createElement('div'); card.className = 'qp';
  card.innerHTML = `<span class="mini-spin"></span><div><b>${T('Finding the best stream…')}</b><small id="qp-t"></small></div><button>${T('Cancel')}</button>`;
  document.body.appendChild(card);
  const done = () => card.remove();
  $('button', card).onclick = () => { QP++; done(); };
  const manual = msg => { if (my !== QP) return; done(); if (msg) toast(msg); location.hash = `#/streams/${type}/${id}/${season ?? '-'}/${episode ?? '-'}`; };
  try {
    const d = await api.details(type, id); if (my !== QP) return;
    $('#qp-t', card).textContent = titleOf(d) + (season != null ? `  ·  S${season} • E${episode}` : '');
    const imdb = d.imdb_id || d.external_ids?.imdb_id;
    if (!imdb || !S.addons.some(a => supports(a, 'stream'))) return manual();
    const ranked = (await streamsFor(type, id, season, episode)).ranked, best = ranked[0];   // the look-up already made while you were on the title
    tvPickReport(ranked, d.original_language, `${type} ${id}${season != null ? ` S${season}E${episode}` : ''}`);
    if (my !== QP) return;
    if (!best) return manual('No stream found — choose one yourself');
    done();
    startPlayer({ url: best.url, title: titleOf(d), subtitle: season != null ? `S${season} • E${episode}` : yearOf(d), type, id, imdb, season, episode, poster: d.poster_path, backdrop: d.backdrop_path, addon: best.addon,
      traits: playTraits(best), tags: streamTags(best),
      alts: otherCopies(ranked, best) });
  } catch { manual(); }
}
/** The line under Play: a dot (looking / ready / none), the count, and a thin bar while add-ons are still answering. */
function srcLine(p) {
  const [busy, words] = srcWords(p);
  return `<span class="tp-dot ${busy ? 'busy' : p.found ? 'ok' : ''}"></span><span>${esc(T(words).replace('{n}', p.found))}</span>` +
    (busy && p.addons ? `<i class="tp-srcbar"><b style="width:${Math.round(100 * p.answered / p.addons)}%"></b></i>` : '');
}
/** Click = [tap]; touch-and-hold or right-click = [hold] (used for Play buttons and episodes). */
function tapOrHold(el, tap, hold) {
  let t = null, held = false;
  el.addEventListener('touchstart', () => { held = false; t = setTimeout(() => { held = true; haptic('tap'); hold(); }, 500); }, { passive: true });
  ['touchend', 'touchmove', 'touchcancel'].forEach(ev => el.addEventListener(ev, () => clearTimeout(t), { passive: true }));
  el.addEventListener('contextmenu', e => { e.preventDefault(); hold(); });
  el.addEventListener('click', e => { e.preventDefault(); if (held) { held = false; return; } tap(); });
}

// ============================================================================ sheets
function closeSheet() { PLAYER.panelOff?.(); $('#sheet-root').innerHTML = ''; }
function sheet(title, opts, extraHTML = '') {
  const root = $('#sheet-root'); PLAYER.panelOff?.();
  root.innerHTML = `<div class="sheet-bg"></div><div class="sheet" role="dialog" aria-label="${esc(T(title))}"><div class="grab"></div><h3>${esc(T(title))}</h3>
    ${opts.map((o, i) => `<button class="opt ${o.on ? 'on' : ''}" data-i="${i}">${o.icon ? ic(o.icon) : ''}<div>${esc(T(o.t))}${o.s ? `<small>${esc(T(o.s))}</small>` : ''}</div>${o.on ? `<span class="chk">${ic('check', 'width="20" height="20"')}</span>` : ''}</button>`).join('')}${extraHTML}</div>`;
  $('.sheet-bg', root).onclick = closeSheet;
  root.querySelectorAll('.opt').forEach(b => b.onclick = () => { const o = opts[+b.dataset.i]; if (o.keep !== true) closeSheet(); o.fn && o.fn(); });
  return root;
}
function promptSheet(title, placeholder, onOk) {
  const root = sheet(title, [], `<form class="pad" id="pf"><input class="field" id="pv" type="url" placeholder="${esc(placeholder)}" autocomplete="off" required><button class="btn acc" type="submit">${T("OK")}</button></form>`);
  const f = $('#pf', root); setTimeout(() => $('#pv', root).focus(), 50);
  f.onsubmit = e => { e.preventDefault(); const v = $('#pv', root).value.trim(); closeSheet(); if (v) onOk(v); };
}

// ---------------------------------------------------------------------------- live rooms (shared)
// The pieces watch parties and Play on TV both need to talk on a Supabase realtime channel. A "room" is any object
// with { ws, ref, joinRef, hb, presence }.
const rtSocket = () => new WebSocket(SB_URL.replace('https://', 'wss://') + '/realtime/v1/websocket?apikey=' + SB_KEY + '&vsn=1.0.0');
/** Sends one message on the room's socket; false when it isn't open. */
function rtSend(room, topic, event, payload) {
  const msg = { topic, event, payload, ref: String(++room.ref) };
  if (topic !== 'phoenix' && room.joinRef) msg.join_ref = room.joinRef;
  try { if (room.ws?.readyState === 1) { room.ws.send(JSON.stringify(msg)); return true; } } catch { /* closed meanwhile */ }
  return false;
}
/** Joins a topic on a socket that has just opened, and keeps the connection alive. */
function rtJoin(room, ws, topic, presence, token, isPrivate) {
  room.joinRef = String(++room.ref);
  ws.send(JSON.stringify({ topic, event: 'phx_join', ref: room.joinRef, join_ref: room.joinRef,
    payload: { config: { broadcast: { self: false, ack: false }, presence, private: isPrivate }, access_token: token } }));
  clearInterval(room.hb); room.hb = setInterval(() => rtSend(room, 'phoenix', 'heartbeat', {}), 25000);
}
/** Keeps room.presence (who's here: key → their entries) up to date. True when the message was about presence. */
function rtPresence(room, m) {
  const p = m.payload || {};
  if (m.event === 'presence_state') { room.presence = {}; for (const [k, v] of Object.entries(p)) room.presence[k] = v.metas || []; return true; }
  if (m.event !== 'presence_diff') return false;
  for (const [k, v] of Object.entries(p.joins || {})) room.presence[k] = (room.presence[k] || []).concat(v.metas || []);
  for (const [k, v] of Object.entries(p.leaves || {})) {
    const gone = new Set((v.metas || []).map(x => x.phx_ref));
    room.presence[k] = (room.presence[k] || []).filter(x => !gone.has(x.phx_ref)); if (!room.presence[k].length) delete room.presence[k];
  }
  return true;
}

// ============================================================================ Play on TV (Lumio Link)
// The account's private channel (supabase/link.sql): the database lets only this account's signed-in devices join it.
// The website only ever sends "play <TMDB id>" to a TV you pick — never a link; the TV finds its own server.
const LINK = { ws: null, ref: 0, joinRef: null, joined: false, presence: {}, hb: null, idle: null, since: 0, want: null };
const linkClean = (s, max) => String(s ?? '').replace(/[\u0000-\u001f\u007f]/g, '').slice(0, max).trim();
function linkId() {
  let v = raw.get('lumio.link.id');
  if (!/^web-[0-9a-f]{12}$/.test(v || '')) { v = 'web-' + [...crypto.getRandomValues(new Uint8Array(6))].map(b => b.toString(16).padStart(2, '0')).join(''); raw.set('lumio.link.id', v); }
  return v;
}
const linkTopic = () => 'realtime:lumio-link:' + String(SESSION?.uid || '').toLowerCase();
function linkTvs() {
  return Object.entries(LINK.presence).map(([id, metas]) => ({ id, m: metas[metas.length - 1] || {} }))
    .filter(d => /^[A-Za-z0-9-]{4,40}$/.test(d.id) && d.m.platform === 'tv')
    .map(d => ({ id: d.id, name: linkClean(d.m.name, 40) || 'TV', playing: linkClean(d.m.playing, 80) }))
    .sort((a, b) => a.name.localeCompare(b.name)).slice(0, 12);
}
const linkSend = (event, payload, topic) => rtSend(LINK, topic || linkTopic(), event, payload);
function linkClose() {
  clearInterval(LINK.hb); clearInterval(LINK.idle);
  const ws = LINK.ws; Object.assign(LINK, { ws: null, joinRef: null, joined: false, presence: {}, hb: null, idle: null });
  try { ws?.close(); } catch { /* already closed */ }
  setTimeout(linkTvsChanged, 0);   // the Remote tab goes with the TVs
}
async function linkConnect() {
  if (LINK.ws || !/^[0-9a-f-]{36}$/i.test(SESSION?.uid || '')) return;
  LINK.since = Date.now();
  let token; try { token = await sbToken(); } catch { return; }
  if (LINK.ws) return;
  const ws = rtSocket(), topic = linkTopic();
  LINK.ws = ws;
  ws.onopen = () => rtJoin(LINK, ws, topic, { key: linkId(), enabled: true }, token, true);
  ws.onmessage = e => {
    let m; try { m = JSON.parse(e.data); } catch { return; }
    if (LINK.ws !== ws || m.topic !== topic) return;
    const p = m.payload || {};
    if (m.event === 'broadcast' && p.event === 'state') { castHeard(p.payload); remoteHeard(p.payload); return; }
    if (m.event === 'broadcast' && p.event === 'cmd') { if (window.LumioTV) tvLinkCmd(p.payload); return; }   // Cast to TV: what the TV is playing
    if (m.event === 'phx_reply' && m.ref === LINK.joinRef) {
      if (p.status !== 'ok') return linkClose();
      LINK.joined = true; linkSend('presence', { type: 'presence', event: 'track', payload: window.LumioTV ? tvLinkMe() : { name: 'Web', platform: 'web' } });
    } else if (rtPresence(LINK, m)) { linkTvsChanged();
    } else if (m.event === 'phx_error' || m.event === 'phx_close') return linkClose();
    linkSheet();
  };
  ws.onclose = () => { if (LINK.ws === ws) linkClose(); linkSheet(); };
  // the connection lives while the website is open in front (signed in, not on a Samsung TV), or the picker is open
  LINK.idle = setInterval(() => { if (!linkWanted() && !$('#link-mark') && !(CAST.kind === 'lumio' && $('#cast-card'))) linkClose(); }, 15000);
}
function linkSheet(open) {
  if (!open && !$('#link-mark')) return;
  const tvs = SESSION ? linkTvs() : [], looking = !tvs.length && Date.now() - LINK.since < 6000, w = LINK.want || {};
  const chrome = /Chrome\//.test(navigator.userAgent);
  // as in the apps: what you're sending (its poster, the episode, where you'll pick up), "Your Lumio TVs" (signed in,
  // with Lumio open) with a radar while looking, then Chromecast & Google TV
  const e = w.type && libEntry(w.type, w.id), from = e && resuming(e) && (w.type !== 'tv' || (e.season === w.season && e.episode === w.episode)) ? e.pos : 0;
  const poster = w.poster || e?.poster, clk = ms => { const t = Math.floor(ms / 1000); return t >= 3600 ? `${Math.floor(t / 3600)}:${String(Math.floor(t / 60) % 60).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}` : `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  const what = [esc(w.title || ''), w.type === 'tv' && w.season != null ? `<b>S${w.season} · E${w.episode}</b>` : '', from ? `${esc(T('from'))} ${clk(from)}` : ''].filter(Boolean).join(' · ');
  const row = (k, icon, name, sub, live = false) => `<button class="cp-row" data-k="${k}"><span class="cp-ic">${ic(icon)}</span><span class="cp-t"><b>${esc(name)}</b><small>${live ? '<i class="cp-live"></i>' : ''}${esc(sub)}</small></span>${ic('chevR')}</button>`;
  const lumio = tvs.length ? `<div class="cp-group">${tvs.map((tv, i) => row('tv' + i, 'livetv', tv.name, tv.playing ? `${T('Playing')} ${tv.playing}` : T('Ready'), !!tv.playing)).join('')}</div>`
    : looking ? `<div class="cp-group cp-look"><span class="cp-radar"><i></i><i></i></span><span class="cp-t"><b>${esc(T('Looking on this Wi-Fi…'))}</b><small>${esc(T('Open Lumio on your TV, signed in to the same account.'))}</small></span></div>`
    : `<div class="cp-group cp-none"><span class="cp-t"><b>${esc(T('No TV found'))}</b><small>${esc(T(SESSION ? 'Open Lumio on your TV, signed in to the same account.' : 'Sign in to your Lumio account on this phone and on the TV to use the remote.'))}</small></span>${SESSION ? `<button class="btn tonal" id="cp-again">${esc(T('Look again'))}</button>` : ''}</div>`;
  const html = `<div class="cp" id="link-mark" role="status"><div class="cp-head">${poster ? `<img src="${IMG}w154${esc(poster)}" alt="">` : ''}<div><h3 class="cp-h">${esc(T('Play on TV'))}</h3><small>${what}</small></div></div>
    <div class="cp-lab"><i style="--d:#2EE6D6"></i>${esc(T('Your Lumio TVs'))}<small>${esc(T('signed in, with Lumio open'))}</small></div>${lumio}
    ${chrome ? `<div class="cp-lab"><i style="--d:#7FB2FF"></i>${esc(T('Chromecast & Google TV'))}<small>${esc(T('on this Wi-Fi'))}</small></div><div class="cp-group cc">${row('cc', 'cast', T('Chromecast or Google TV'), T('Pick it in Chrome’s list'))}</div>` : ''}</div>`;
  const root = sheet('Play on TV', [], html);
  $('.sheet > h3', root)?.remove();
  root.querySelectorAll('.cp-row').forEach(b => b.onclick = () => { const k = b.dataset.k; closeSheet(); if (k === 'cc') chromecastPlay(LINK.want); else linkPlay(tvs[+k.slice(2)]); });
  const again = $('#cp-again', root); if (again) again.onclick = () => { LINK.since = Date.now(); if (SESSION) linkConnect(); linkSheet(true); setTimeout(linkSheet, 6100); };
}
function linkPlay(tv) {
  const w = LINK.want; if (!w) return;
  const payload = { to: tv.id, c: 'play', type: w.type, id: +w.id, title: linkClean(w.title, 120) };
  if (w.type === 'tv' && w.season != null && w.episode != null) { payload.s = +w.season; payload.e = +w.episode; }
  const sent = linkSend('broadcast', { type: 'broadcast', event: 'cmd', payload });
  toast(sent ? T('Playing on') + ' ' + tv.name : "Couldn't reach the TV. Try again.");
  if (sent) { Object.assign(CAST, { kind: 'lumio', tv: { id: tv.id, name: tv.name }, np: null }); castOpen(); }
}
/** The title page's "Play on TV" button: pick one of your TVs (signed in to this account, Lumio open) and it plays there. */
function playOnTv(want) {
  if (typeof stopPageTrailers === 'function') stopPageTrailers();   // the title page's trailer stops while the Cast window is open
  // already casting this to a Chromecast: its controls come back
  if (CAST.kind === 'chromecast' && CAST.np) return castOpen();
  LINK.want = want; if (SESSION) linkConnect(); linkSheet(true);
  setTimeout(linkSheet, 6100);   // "Looking…" becomes "No TV found" if none answered
}

// As the apps: while the website is open and signed in it is on your account's Lumio Link, so a TV with Lumio open
// brings the Remote tab by itself, and the Samsung TV app is one of your TVs (phones and the website find it and control it) (the TV reports what it plays only while a phone or the website is on the link)
const linkWanted = () => !!SESSION && document.visibilityState === 'visible';
function linkKeep() { if (linkWanted()) linkConnect(); }
document.addEventListener('visibilitychange', linkKeep);
setInterval(linkKeep, 30000);   // back on the link after the network drops
function linkTvsChanged() {
  const n = SESSION ? linkTvs().length : 0;
  if (n !== LINK.count) {
    LINK.count = n;
    const name = (location.hash || '#/home').slice(2).split('/')[0];
    renderNav(navTabs().some(t => t[0] === name) ? name : null);
  }
  if ($('#rm')) remoteTop();
}

// ---- The TV remote (the apps' Remote tab): which TV, what it plays, search on it, the D-pad, Back · Home · My List · Menu
const REMOTE = { id: null, np: {} };
const remoteTv = () => { const tvs = SESSION ? linkTvs() : []; return tvs.find(t => t.id === REMOTE.id) || tvs.find(t => t.playing) || tvs[0] || null; };
const remoteCmd = payload => { const tv = remoteTv(); return !!tv && linkSend('broadcast', { type: 'broadcast', event: 'cmd', payload: { to: tv.id, ...payload } }); };
function remoteHeard(payload) {
  const s = castDecode(payload); if (!s) return;
  const was = REMOTE.np[s.from]; REMOTE.np[s.from] = { ...s, at: Date.now() };
  if (!$('#rm')) return;
  // every second: move the bar and the times in place, so a button isn't swapped under your finger
  const card = $('.rm-np'), tv = remoteTv();
  if (card && was && tv?.id === s.from && was.title === s.title && was.subtitle === s.subtitle && was.playing === s.playing) {
    const clk = ms => { const t = Math.floor(ms / 1000); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; }, t = card.querySelectorAll('.rm-bar span');
    $('.rm-bar b', card).style.width = `${(s.dur ? s.pos / s.dur * 100 : 0).toFixed(1)}%`;
    t[0].textContent = clk(s.pos); t[1].textContent = `−${clk(Math.max(0, s.dur - s.pos))}`;
    return;
  }
  remoteTop();
}
function remoteView() {
  if (window.LumioTV) return location.replace('#/home');
  const key = (k, icon, label, cls = '') => `<button class="rm-k ${cls}" data-key="${k}" aria-label="${esc(T(label))}">${ic(icon)}${cls ? `<b>${esc(T(label))}</b>` : ''}</button>`;
  view.innerHTML = `<div class="rm" id="rm"><h1 class="rm-h">${esc(T('TV remote'))}</h1><div id="rm-top"></div>
    <form class="rm-search" id="rm-q">${ic('keyboard')}<input type="search" placeholder="${esc(T('Type to search on the TV'))}" autocomplete="off" maxlength="100" enterkeyhint="search"><button aria-label="${esc(T('Search'))}">${ic('search')}</button></form>
    <div class="rm-pad"><button class="rm-ar up" data-key="up" aria-label="Up">${ic('chevR')}</button><button class="rm-ar left" data-key="left" aria-label="Left">${ic('chevR')}</button>
      <button class="rm-ok" data-key="ok">${esc(T('OK'))}</button><button class="rm-ar right" data-key="right" aria-label="Right">${ic('chevR')}</button><button class="rm-ar down" data-key="down" aria-label="Down">${ic('chevR')}</button></div>
    <div class="rm-keys">${key('back', 'undo', 'Back')}${key('home', 'home', 'Home')}<button class="rm-k rm-list" id="rm-list">${ic('bookmark')}<b>${esc(T('My List'))}</b></button>${key('menu', 'menu', 'Menu')}</div></div>`;
  remoteTop();
  view.querySelectorAll('[data-key]').forEach(b => b.onclick = () => { remoteCmd({ c: 'key', key: b.dataset.key }); navigator.vibrate?.(8); });
  const q = $('#rm-q'), input = $('input', q);
  q.onsubmit = e => { e.preventDefault(); const t = linkClean(input.value, 100).trim(); if (t && remoteCmd({ c: 'text', text: t, submit: true })) input.value = ''; };
  $('#rm-list').onclick = remoteList;
}
/** The TV card and, while it plays, the now-playing card (from the TV's report, under 5 seconds old). */
function remoteTop() {
  const box = $('#rm-top'); if (!box) return;
  const tvs = SESSION ? linkTvs() : [], tv = remoteTv(), np = tv && REMOTE.np[tv.id], live = np && Date.now() - np.at < 5000 ? np : null;
  if (!tv) {
    box.innerHTML = `<div class="rm-card rm-none"><b>${esc(T(SESSION ? 'No TV found' : 'Sign in to use the remote'))}</b><small>${esc(T(SESSION ? 'Open Lumio on your TV, signed in to the same account.' : 'Sign in to your Lumio account on this phone and on the TV to use the remote.'))}</small></div>`;
    return;
  }
  const f = live && live.dur ? live.pos / live.dur : 0, clk = ms => { const t = Math.floor(ms / 1000); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  box.innerHTML = `<div class="rm-card rm-tv"><span class="rm-ic">${ic('livetv')}<i class="${tv.playing ? 'on' : ''}"></i></span><span class="rm-t"><b>${esc(tv.name)}</b><small>${esc(tv.playing ? `${T('Playing')} · ${tv.playing}` : T('Ready'))}</small></span>
      ${tvs.length > 1 ? `<button class="rm-sw" id="rm-sw" aria-label="${esc(T('Switch TV'))}">${ic('unfold')}</button>` : ''}</div>
    ${live ? `<div class="rm-card rm-np">${live.poster ? `<img src="${IMG}w185${esc(live.poster)}" alt="">` : ''}<div class="rm-t"><b>${esc(live.title)}</b><small>${esc(live.subtitle)}</small></div>
      <div class="rm-bar"><span>${clk(live.pos)}</span><i><b style="width:${(f * 100).toFixed(1)}%"></b></i><span>−${clk(Math.max(0, live.dur - live.pos))}</span></div>
      <div class="rm-ctl"><button data-a="subs" aria-label="${esc(T('Subtitles'))}">${ic('subs')}</button><button data-a="skip" data-v="-10000" aria-label="${esc(T('Back 10 seconds'))}">${ic10('rew')}</button>
        <button class="rm-pp" data-a="toggle" aria-label="${esc(T('Play/Pause'))}">${ic(live.playing ? 'pause' : 'play')}</button><button data-a="skip" data-v="10000" aria-label="${esc(T('Forward 10 seconds'))}">${ic10('fwd')}</button><button data-a="stop" aria-label="${esc(T('Stop'))}">${ic('stop')}</button></div></div>` : ''}`;
  const sw = $('#rm-sw'); if (sw) sw.onclick = () => { REMOTE.id = tvs[(tvs.indexOf(tv) + 1) % tvs.length].id; remoteTop(); };
  box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
    const a = b.dataset.a;
    if (a === 'subs') return sheet('Subtitles', [{ id: 'off', label: T('Off') }, ...live.subs].map(x => ({ t: x.label, on: live.sub === x.id, fn: () => remoteCtl('sub', 0, x.id) })));
    remoteCtl(a, +(b.dataset.v || 0));
  });
}
function remoteCtl(a, v = 0, k = '') { const tv = remoteTv(), p = tv && castCtl(tv.id, a, v, k); if (p) linkSend('broadcast', { type: 'broadcast', event: 'cmd', payload: p }); }
/** My List: pick one, then Play on TV or Details on TV. */
function remoteList() {
  const list = LIB.filter(e => e.watch).sort(libNewest).slice(0, 40);
  if (!list.length) return toast(T('Nothing here yet'));
  sheet('My List', list.map(e => ({ t: e.title || '', s: e.type === 'tv' ? 'Series' : 'Movie', fn: () => popup(`<div class="pop-head">${e.poster ? `<img src="${IMG}w154${esc(e.poster)}" alt="">` : '<span class="ph"></span>'}<div><b class="pop-name">${esc(e.title || '')}</b><small class="dim">${esc(T(e.type === 'tv' ? 'Series' : 'Movie'))}</small></div></div>`, [
    { t: 'Play on TV', icon: 'play', fn: () => remoteCmd({ c: 'play', type: e.type, id: +e.id, title: linkClean(e.title, 120), ...(e.type === 'tv' && e.season != null ? { s: +e.season, e: +e.episode || 1 } : {}) }) },
    { t: 'Details on TV', icon: 'info', fn: () => remoteCmd({ c: 'open', type: e.type, id: +e.id }) }]) })));
}
// ---- The Samsung TV on Lumio Link (as Lumio for Android TV): it answers the phone's remote, Play on TV and Details on TV,
// and reports what it plays every second while a phone or the website is on the link. Everything from the link is
// checked the way the apps' LinkProtocol.decode checks it.
const TV_KEYS = { up: ['ArrowUp', 38], down: ['ArrowDown', 40], left: ['ArrowLeft', 37], right: ['ArrowRight', 39], ok: ['Enter', 13], back: ['XF86Back', 10009],
  playpause: ['MediaPlayPause', 10252], rewind: ['MediaRewind', 412], forward: ['MediaFastForward', 417] };
const tvLinkMe = () => ({ name: 'Samsung TV', platform: 'tv', ...(PLAYER.req?.title ? { playing: linkClean([PLAYER.req.title, PLAYER.req.subtitle].filter(Boolean).join(' · '), 80) } : {}) });
/** A command for this TV, as the apps decode it: null when it isn't for us or fails a check. */
function tvLinkDecode(p, me) {
  if (!p || typeof p !== 'object' || p.to !== me) return null;
  const int = k => typeof p[k] === 'number' && Number.isInteger(p[k]) ? p[k] : null;
  if (p.c === 'play' || p.c === 'open') {
    const type = p.type === 'movie' || p.type === 'tv' ? p.type : null, id = int('id');
    if (!type || id == null || id < 1 || id > 999999999) return null;
    const s = int('s'), e = int('e');
    if (p.c === 'play' && type === 'tv' && s != null && e != null) return s >= 0 && s <= 300 && e >= 1 && e <= 5000 ? { c: 'play', type, id, s, e } : null;
    return { c: p.c, type, id };
  }
  if (p.c === 'key') return Object.prototype.hasOwnProperty.call(TV_KEYS, p.key) || p.key === 'home' || p.key === 'menu' ? { c: 'key', key: p.key } : null;
  if (p.c === 'text') return { c: 'text', text: linkClean(typeof p.text === 'string' ? p.text : '', 100), submit: p.submit === true };
  if (p.c === 'ctl') { const v = typeof p.v === 'number' && isFinite(p.v) ? p.v : 0; return ['toggle', 'stop', 'seek', 'skip'].includes(p.a) ? { c: 'ctl', a: p.a, v } : null; }
  return null;
}
function tvLinkCmd(payload) {
  const cmd = tvLinkDecode(payload, linkId()); if (!cmd) return;
  if (cmd.c === 'play') return quickPlay(cmd.type, cmd.id, cmd.s, cmd.e);
  if (cmd.c === 'open') { location.hash = `#/details/${cmd.type}/${cmd.id}`; return; }
  if (cmd.c === 'text') {
    const fill = () => { const q = $('#q'); if (!q) return; q.value = cmd.text; q.dispatchEvent(new Event('input', { bubbles: true })); if (cmd.submit) q.blur(); };
    if (location.hash.startsWith('#/search')) fill(); else { location.hash = '#/search'; setTimeout(fill, 400); }
    return;
  }
  if (cmd.c === 'ctl') {
    const v = PLAYER.v; if (!v) return;
    if (cmd.a === 'toggle') return tvKey('playpause');
    if (cmd.a === 'stop') return tvKey('back');
    const to = cmd.a === 'seek' ? cmd.v / 1000 : v.currentTime + Math.max(-600, Math.min(600, cmd.v / 1000));
    if (isFinite(to)) v.currentTime = Math.max(0, to);
    return;
  }
  tvKey(cmd.key);
}
/** A remote button pressed on the phone, as if the TV's own remote pressed it (OK is a press and a release). */
function tvKey(key) {
  if (key === 'home') { location.hash = '#/home'; return; }
  const at = document.activeElement || document.body;
  if (key === 'menu') { at.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true })); return; }
  const [k, keyCode] = TV_KEYS[key];
  at.dispatchEvent(new KeyboardEvent('keydown', { key: k, keyCode, which: keyCode, bubbles: true, cancelable: true }));
  if (key === 'ok') (document.activeElement || document.body).dispatchEvent(new KeyboardEvent('keyup', { key: k, keyCode, which: keyCode, bubbles: true, cancelable: true }));
}
/** Every second: its name and title on the link, and what it plays while a phone or the website is on it (the apps' castPush). */
let tvLinkSaid = '';
if (window.LumioTV) setInterval(() => {
  if (!LINK.joined) return;
  const me = JSON.stringify(tvLinkMe());
  if (me !== tvLinkSaid) { tvLinkSaid = me; linkSend('presence', { type: 'presence', event: 'track', payload: JSON.parse(me) }); }
  const r = PLAYER.req, v = PLAYER.v, watched = Object.entries(LINK.presence).some(([id, ms]) => id !== linkId() && (ms[ms.length - 1] || {}).platform !== 'tv');
  if (!r || !v || r.type === 'live' || !watched) return;
  const dur = isFinite(v.duration) ? Math.round(v.duration * 1000) : 0;
  linkSend('broadcast', { type: 'broadcast', event: 'state', payload: { from: linkId(), t: linkClean(r.title, 120), st: linkClean(r.subtitle || '', 80),
    ...(r.poster ? { poster: r.poster } : {}), ...(r.backdrop ? { bd: r.backdrop } : {}), pos: Math.max(0, Math.round((v.currentTime || 0) * 1000)), dur, on: !v.paused, busy: v.readyState != null && v.readyState < 3 } });
}, 1000);

// ---- Cast to TV: the TV's report and the now-playing controls (the same checks as the app's LinkProtocol)
const CAST_SUB = /^(off|t[0-9]{1,3})$/, CAST_AUD = /^a[0-9]{1,3}$/, CAST_PIC = /^\/[A-Za-z0-9_-]{1,80}\.(jpg|png|webp)$/, CAST_DAY = 86400000;
const castNum = v => typeof v === 'number' && isFinite(v) ? v : null;
/** A TV's report if it passes every check (text cleaned, pictures TMDB paths only, numbers in range); otherwise null. */
function castDecode(p) {
  if (!p || typeof p !== 'object') return null;
  const from = typeof p.from === 'string' && /^[A-Za-z0-9-]{4,40}$/.test(p.from) ? p.from : null;
  const pos = castNum(p.pos), dur = castNum(p.dur);
  if (!from || pos == null || dur == null || pos < 0 || dur < 0 || pos > CAST_DAY || dur > CAST_DAY) return null;
  const list = (k, rx) => (Array.isArray(p[k]) ? p[k] : []).filter(o => o && typeof o.id === 'string' && rx.test(o.id) && o.id !== 'off')
    .map(o => ({ id: o.id, label: linkClean(typeof o.l === 'string' ? o.l : '', 60) || o.id })).filter((x, i, a) => a.findIndex(y => y.id === x.id) === i).slice(0, 40);
  const str = (k, max) => linkClean(typeof p[k] === 'string' ? p[k] : '', max);
  const pic = k => typeof p[k] === 'string' && CAST_PIC.test(p[k]) ? p[k] : null;
  return { from, title: str('t', 120), subtitle: str('st', 80), poster: pic('poster'), backdrop: pic('bd'), pos: Math.min(pos, dur > 0 ? dur : CAST_DAY), dur,
    playing: p.on === true, busy: p.busy === true, subs: list('subs', CAST_SUB), sub: typeof p.sub === 'string' && CAST_SUB.test(p.sub) ? p.sub : 'off',
    audios: list('auds', CAST_AUD), audio: typeof p.aud === 'string' && CAST_AUD.test(p.aud) ? p.aud : '',
    size: Math.min(250, Math.max(50, Math.round(castNum(p.size) ?? 100))), bg: p.bg === true, bold: p.bold === true };
}
/** A control for the TV — only ones the TV accepts (it checks again). */
function castCtl(to, a, v = 0, k = '') {
  const ok = { toggle: true, stop: true, seek: v >= 0 && v <= CAST_DAY, skip: v >= -600000 && v <= 600000, sub: CAST_SUB.test(k), audio: CAST_AUD.test(k),
    subSize: v >= 50 && v <= 250, subBg: v === 0 || v === 1, subBold: v === 0 || v === 1 }[a];
  if (!ok || typeof to !== 'string' || !/^[A-Za-z0-9-]{4,40}$/.test(to)) return null;
  const p = { to, c: 'ctl', a, v: Math.round(v) }; if (a === 'sub' || a === 'audio') p.k = k;
  return p;
}
/** The copy a Chromecast gets (the app's CastPick): plain H.264 MP4 / HLS up to 1080p first, never 4K unless that's all. */
function castPick(ranked) {
  const small = ranked.filter(x => x.q !== '4K'), t = x => `${x.label || ''} ${x.details || ''}`;
  const hevc = x => /X265|HEVC|H\.?265/i.test(t(x)), plain = x => /\.(mp4|m4v|m3u8)$/i.test(String(x.url || '').split('?')[0]) || /\bMP4\b/i.test(t(x));
  return small.find(x => !hevc(x) && plain(x)) || small.find(x => !hevc(x)) || small[0] || ranked[0] || null;
}
/**
 * The copies a Chromecast tries, best first (if one won't play, the next): up to 3 — the app's CastPick.candidates.
 * Picture first (H.264 up to 1080p, then HEVC, then 4K), then sound it can play (AAC before Dolby; DTS / TrueHD last:
 * a Google TV Streamer plays those silent), then a plain MP4 / HLS file; otherwise the ranking's own order.
 */
function castCandidates(ranked) {
  const t = x => `${x.label || ''} ${x.details || ''}`.toUpperCase();
  const hevc = x => /X265|HEVC|H\.?265/.test(t(x)), plain = x => /\.(mp4|m4v|m3u8)$/i.test(String(x.url || '').split('?')[0]) || /\bMP4\b/.test(t(x));
  const tier = x => x.q === '4K' ? 2 : hevc(x) ? 1 : 0;
  const sound = x => /\bDTS\b|DTS-HD|DTS:X|TRUE-?HD/.test(t(x)) ? 2 : /\bDDP|\bDD\+|\bDD[ .]?[257]\.1|\bDD\b|E-?AC-?3|\bAC-?3\b|ATMOS|DOLBY DIGITAL/.test(t(x)) ? 1 : 0;
  const seen = new Set();
  return ranked.filter(x => !seen.has(x.url) && seen.add(x.url)).map((x, i) => [x, i])
    .sort((a, b) => tier(a[0]) - tier(b[0]) || sound(a[0]) - sound(b[0]) || (plain(a[0]) ? 0 : 1) - (plain(b[0]) ? 0 : 1) || a[1] - b[1]).map(p => p[0]).slice(0, 3);
}
/** The now-playing card (Lumio TV or Chromecast) */
const CAST = { kind: null, tv: null, np: null, tab: 0, tracks: false, dragging: false, cc: null };
function castHeard(payload) {
  const s = castDecode(payload);
  if (!s || CAST.kind !== 'lumio' || !CAST.tv || s.from !== CAST.tv.id) return;
  const first = !CAST.np; CAST.np = s;
  first ? castOpen(true) : castUpdate();
}
function castSend(a, v = 0, k = '') {
  if (CAST.kind === 'chromecast') return chromecastCtl(a, v, k);
  const p = castCtl(CAST.tv?.id, a, v, k);
  if (p) linkSend('broadcast', { type: 'broadcast', event: 'cmd', payload: p });
}
function castOpen(keep) {
  if (keep && !$('#cast-card')) return;
  const np = CAST.np, root = $('#sheet-root');
  const head = `<div class="cc-top"><span class="cc-chip">${ic('cast')}${esc(CAST.tv?.name || 'TV')}</span><button class="cc-x" id="cc-x">${T('Disconnect')}</button></div>`;
  if (!np) {
    root.innerHTML = `<div class="sheet-bg"></div><div class="sheet cast-sheet" role="dialog" aria-label="${esc(T('Cast to TV'))}"><div class="grab"></div><div id="cast-card">${head}
      <div class="dl-busy"><span class="mini-spin"></span>${esc(T('Starting on'))} ${esc(CAST.tv?.name || 'TV')}…</div></div></div>`;
  } else {
    const pic = np.backdrop || np.poster, web = CAST.kind === 'chromecast';
    const tabs = ['Subtitles', 'Audio', 'Style'].map((n, i) => `<button class="${CAST.tab === i ? 'on' : ''}" data-tab="${i}">${T(n)}</button>`).join('');
    const row = (label, on, a, k, v = 0) => `<button class="cc-opt ${on ? 'on' : ''}" data-a="${a}" data-k="${esc(k)}" data-v="${v}">${esc(label)}${on ? ic('check') : ''}</button>`;
    const list = CAST.tab === 0 ? (web && !np.subs.length ? `<p class="dim">${T('Subtitles from the website aren’t available on a Chromecast. Cast from the phone app to get them.')}</p>`
        : row(T('Off'), np.sub === 'off', 'sub', 'off') + np.subs.map(s => row(s.label, np.sub === s.id, 'sub', s.id)).join('') + (np.subs.length ? '' : `<p class="dim">${T('This video has no subtitles of its own. Add one on the TV from its Subtitles menu.')}</p>`))
      : CAST.tab === 1 ? np.audios.map(x => row(x.label, np.audio === x.id, 'audio', x.id)).join('') + (np.audios.length > 1 ? '' : `<p class="dim">${T('No other sound tracks in this video.')}</p>`)
      : web ? `<p class="dim">${T('Subtitle style can be changed when casting to a Lumio TV.')}</p>`
      : `<div class="cc-size"><span>${T('Subtitle size')}</span><button data-a="subSize" data-v="${Math.max(50, np.size - 10)}">−</button><b>${np.size}%</b><button data-a="subSize" data-v="${Math.min(250, np.size + 10)}">+</button></div>`
        + row(T('Background box'), np.bg, 'subBg', '', np.bg ? 0 : 1) + row(T('Bold'), np.bold, 'subBold', '', np.bold ? 0 : 1);
    root.innerHTML = `<div class="sheet-bg"></div><div class="sheet cast-sheet" role="dialog" aria-label="${esc(T('Cast to TV'))}"><div class="grab"></div><div id="cast-card">${head}
      <div class="cc-art">${img(pic && IMG + 'w780' + pic)}<div class="cc-tt"><b>${esc(np.title)}</b><small>${esc(np.subtitle)}</small></div>
        <div class="cc-ctl"><button data-a="tracks" aria-label="${esc(T('Subtitles and sound'))}">${ic('subs')}</button><button data-a="skip" data-v="-10000" aria-label="${esc(T('Back 10 seconds'))}">${ic10('rew')}</button>
          <button class="cc-pp" data-a="toggle" id="cc-pp" aria-label="${esc(T('Play/Pause'))}">${ic(np.playing ? 'pause' : 'play')}</button>
          <button data-a="skip" data-v="10000" aria-label="${esc(T('Forward 10 seconds'))}">${ic10('fwd')}</button><button data-a="stop" aria-label="${esc(T('Stop'))}">${ic('stop')}</button></div></div>
      <input type="range" class="cc-seek" id="cc-seek" min="0" max="1000" value="0" aria-label="${esc(T('Seek'))}"><div class="cc-times"><span id="cc-a"></span><span id="cc-b"></span></div>
      <div class="cc-tracks" ${CAST.tracks ? '' : 'hidden'}><div class="cc-tabs">${tabs}</div><div class="cc-list">${list}</div></div></div></div>`;
  }
  $('.sheet-bg', root).onclick = closeSheet;
  $('#cc-x', root).onclick = () => { castDisconnect(); closeSheet(); };
  root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { CAST.tab = +b.dataset.tab; castOpen(); });
  root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
    const a = b.dataset.a;
    if (a === 'tracks') { CAST.tracks = !CAST.tracks; return castOpen(); }
    castSend(a, +(b.dataset.v || 0), b.dataset.k || '');
    if (a === 'stop') { CAST.np = null; closeSheet(); }
  });
  const seek = $('#cc-seek', root);
  if (seek) {
    seek.oninput = () => { CAST.dragging = true; castTimes(+seek.value / 1000); };
    seek.onchange = () => { CAST.dragging = false; castSend('seek', Math.round(+seek.value / 1000 * (CAST.np?.dur || 0))); };
  }
  castUpdate();
}
function castTimes(f) {
  const d = CAST.np?.dur || 0, a = $('#cc-a'), b = $('#cc-b');
  if (a) a.textContent = fmt(f * d); if (b) b.textContent = '−' + fmt(d - f * d);
}
/** While something is casting: a small floating Cast button on every page brings its controls back. */
function castFab() {
  navIsland();
  let b = document.getElementById('cast-fab');
  const show = !!(CAST.kind && CAST.np) && !PLAYER.el && !!$('#nav')?.classList.contains('hidden');   // the bar shows it itself
  if (!show) { b?.remove(); return; }
  if (b) return;
  b = document.createElement('button'); b.id = 'cast-fab'; b.className = 'cast-fab';
  b.setAttribute('aria-label', T('Casting controls')); b.innerHTML = ic('cast');
  b.onclick = () => castOpen();
  document.body.appendChild(b);
}
setInterval(castFab, 1500);
/* nav-island helpers: begin */
/** What the bar's island shows: a film playing on your Lumio TV or Chromecast (null: nothing, the bar stays small). */
function islandLive(cast, playerOpen) {
  const np = cast && cast.kind && cast.np;
  if (!np || playerOpen) return null;
  return { title: np.title || '', where: cast.tv?.name || (cast.kind === 'chromecast' ? 'Chromecast' : 'TV'), poster: np.poster || null,
    progress: np.dur > 0 ? Math.min(1, Math.max(0, np.pos / np.dur)) : 0, playing: !!np.playing };
}
/* nav-island helpers: end */
/**
 * The bar grows like the iPhone's island to show what's playing on your TV / Chromecast: picture, what and where,
 * play/pause and how far along; tap it for the controls. It folds away when nothing is playing.
 */
function navIsland(force) {
  const nav = $('#nav'), box = $('#nav-island'); if (!nav || !box) return;
  const live = islandLive(CAST, !!PLAYER.el);
  nav.classList.toggle('island', !!live);
  if (!live) return;
  const inner = box.firstElementChild, key = live.title + '|' + live.where + '|' + live.poster;
  if (force || inner.dataset.key !== key) {
    inner.dataset.key = key;
    inner.innerHTML = `<button class="ni-open" aria-label="${esc(T('Open'))}"><span class="ni-pic">${live.poster ? `<img src="${IMG}w185${esc(live.poster)}" alt="">` : ic('cast')}</span>
      <span class="ni-txt"><b>${esc(live.title)}</b><small>${esc(T('On'))} ${esc(live.where)}</small></span></button>
      <button class="ni-pp" aria-label="${esc(T('Play/Pause'))}"></button><span class="ni-bar"><i></i></span>`;
    $('.ni-open', inner).onclick = () => castOpen();
    $('.ni-pp', inner).onclick = () => { castSend('toggle'); if (CAST.np) { CAST.np.playing = !CAST.np.playing; navIsland(); } };
  }
  const pp = $('.ni-pp', inner), was = pp.dataset.p;
  if (was !== String(live.playing)) { pp.dataset.p = String(live.playing); pp.innerHTML = ic(live.playing ? 'pause' : 'play'); }
  $('.ni-bar i', inner).style.width = (live.progress * 100).toFixed(1) + '%';
}
function castUpdate() {
  castFab();
  const np = CAST.np; if (!np || !$('#cast-card')) return;
  const pp = $('#cc-pp'); if (pp) pp.innerHTML = ic(np.playing ? 'pause' : 'play');
  const f = np.dur ? np.pos / np.dur : 0, seek = $('#cc-seek');
  if (seek && !CAST.dragging) { seek.value = Math.round(f * 1000); castTimes(f); }
}
function castDisconnect() {
  setTimeout(castFab, 0);
  if (CAST.kind === 'chromecast') { try { cast.framework.CastContext.getInstance().endCurrentSession(false); } catch { /* not connected */ } }
  Object.assign(CAST, { kind: null, tv: null, np: null, tracks: false, cc: null });
}

/* cast place: begin */
/** Your place in title [t] while it plays on a Chromecast, told its position (ms) every second: saved every 10 s, and once
 *  more when it stops (a length of 0). Nothing in the first 10 s: the Chromecast may still be moving to where you were. */
function castPlace(t, save, now = Date.now) {
  const start = now(); let last = null, saved = 0, at = start;
  return (pos, dur) => {
    if (now() - start < 10000) return;
    const on = dur > 0 && pos > 0; if (on) last = { pos, dur };
    if (!last || (on && now() - at < 10000)) return;
    if (last.pos !== saved) save(t, last.pos, last.dur, t.next);
    saved = last.pos; at = now();
  };
}
/* cast place: end */
// ---- Chromecast from the website (Chrome only): Chrome's own device list, Google's player on the TV
const CAST_SDK = 'https://www.gstatic.com/cv/js/sender/v1/cast_sender.js?loadCastFramework=1';
function castSdk() {
  if (window.cast?.framework) return Promise.resolve(true);
  return new Promise(res => {
    const t = setTimeout(() => res(false), 9000);
    window.__onGCastApiAvailable = ok => { clearTimeout(t); res(!!ok && !!window.cast?.framework); };
    const s = document.createElement('script'); s.src = CAST_SDK; s.onerror = () => { clearTimeout(t); res(false); };
    document.head.appendChild(s);
  });
}
async function chromecastPlay(want) {
  if (!want) return;
  if (!await castSdk()) return toast(T('Chromecast needs Chrome on a computer or an Android phone.'));
  const ctx = cast.framework.CastContext.getInstance();
  ctx.setOptions({ receiverApplicationId: chrome.cast.media.DEFAULT_MEDIA_RECEIVER_APP_ID, autoJoinPolicy: chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED });
  try { await ctx.requestSession(); } catch { return; }          // the list was closed
  const session = ctx.getCurrentSession(); if (!session) return;
  Object.assign(CAST, { kind: 'chromecast', tv: { id: 'chromecast', name: session.getCastDevice()?.friendlyName || 'Chromecast' }, np: null, tracks: false, cc: null });
  castOpen();
  try {
    const d = await api.details(want.type, want.id), imdb = d.imdb_id || d.external_ids?.imdb_id;
    const copies = imdb ? castCandidates(rankStreams(await getStreams(want.type, imdb, want.season, want.episode), d.original_language)) : [];
    if (!copies.length) { closeSheet(); return toast(T('No copy of this title can play on a Chromecast')); }
    const e = libEntry(want.type, want.id), at = e && e.season == want.season && e.episode == want.episode && isContinue(e) ? e.pos / 1000 : 0;
    let played = null;
    for (const best of copies) {                       // if a copy won't play there, the next best one
      const info = new chrome.cast.media.MediaInfo(best.url, /\.m3u8(\?|$)/i.test(best.url) ? 'application/x-mpegURL' : 'video/mp4');
      info.metadata = new chrome.cast.media.MovieMediaMetadata();
      info.metadata.title = titleOf(d); info.metadata.subtitle = want.season != null ? `S${want.season} • E${want.episode}` : yearOf(d);
      if (d.backdrop_path) info.metadata.images = [new chrome.cast.Image(IMG + 'w1280' + d.backdrop_path)];
      const req = new chrome.cast.media.LoadRequest(info); req.currentTime = at;
      try { await session.loadMedia(req); played = best.url; break; } catch { /* next copy */ }
    }
    if (!played) throw new Error('no copy played');
    const player = new cast.framework.RemotePlayer(), ctl = new cast.framework.RemotePlayerController(player);
    CAST.cc = { player, ctl, title: titleOf(d), subtitle: want.season != null ? `S${want.season} • E${want.episode}` : yearOf(d), backdrop: d.backdrop_path, poster: d.poster_path };
    const t = { type: want.type, id: want.id, season: want.season ?? null, episode: want.episode ?? null, title: titleOf(d), poster: d.poster_path, backdrop: d.backdrop_path, imdb };
    if (t.type === 'tv' && t.season != null) nextEpisode(t.id, t.season, t.episode).then(n => { t.next = n; });
    const who = PROFILE_ID, place = castPlace(t, (...a) => { if (PROFILE_ID === who) savePlace(...a); });   // (another profile opened meanwhile: not its film)
    const report = () => {
      // the TV moved on to something else, or this cast is over: only your last place is kept
      const ours = CAST.cc?.player === player && (!player.mediaInfo || player.mediaInfo.contentId === played);
      place(ours ? (player.currentTime || 0) * 1000 : 0, ours ? (player.duration || 0) * 1000 : 0);
      if (CAST.cc?.player !== player) return;
      const m = session.getMediaSession?.(), tracks = (m?.media?.tracks || []).filter(t => t.type === 'AUDIO');
      const active = new Set(m?.activeTrackIds || []);
      CAST.np = { from: 'chromecast', title: CAST.cc.title, subtitle: CAST.cc.subtitle, poster: CAST.cc.poster, backdrop: CAST.cc.backdrop,
        pos: Math.round((player.currentTime || 0) * 1000), dur: Math.round((player.duration || 0) * 1000), playing: !player.isPaused, busy: false,
        subs: [], sub: 'off', audios: tracks.map((t, i) => ({ id: 'a' + i, label: linkClean(t.name || t.language || 'Audio ' + (i + 1), 60) })),
        audio: (() => { const i = tracks.findIndex(t => active.has(t.trackId)); return i < 0 ? '' : 'a' + i; })(), size: 100, bg: false, bold: false };
      castUpdate();
    };
    ctl.addEventListener(cast.framework.RemotePlayerEventType.ANY_CHANGE, report);
    report(); castOpen(true);
  } catch { closeSheet(); toast(T('The Chromecast couldn’t play this copy')); }
}
function chromecastCtl(a, v) {
  const c = CAST.cc; if (!c) return;
  if (a === 'toggle') c.ctl.playOrPause();
  else if (a === 'seek' || a === 'skip') { c.player.currentTime = Math.max(0, a === 'seek' ? v / 1000 : c.player.currentTime + v / 1000); c.ctl.seek(); }
  else if (a === 'stop') { c.ctl.stop(); castDisconnect(); }
  else if (a === 'audio') {
    const m = cast.framework.CastContext.getInstance().getCurrentSession()?.getMediaSession?.();
    const t = (m?.media?.tracks || []).filter(x => x.type === 'AUDIO')[+String(arguments[2] || '').slice(1)];
    if (m && t) m.editTracksInfo(new chrome.cast.media.EditTracksInfoRequest([t.trackId]), () => {}, () => {});
  }
}

// ============================================================================ player
const PLAYER = { req: null, el: null, v: null, subUrls: [] };
/* mkv: begin */
/** An MKV film's own index: its key pictures (the TV's seek previews) and when its own subtitles have their lines. */
const MkvIndex = (() => {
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
    let scale = 1e6, duration = 0, track = null, codec = '', config = null, w = 0, h = 0; const subs = new Map();
    const readSeekHead = (b, from, to) => children(b, from, to, s => {
      if (s.id !== 0x4DBB) return;
      let id = null, pos = null;
      children(b, s.data, s.end, c => { if (c.id === 0x53AB) id = uint(b, c.data, c.size); if (c.id === 0x53AC) pos = uint(b, c.data, c.size); });
      if (id != null && pos != null && !seeks.has(id)) seeks.set(id, pos);
    });
    const readTracks = (b, from, to) => children(b, from, to, t => {
      if (t.id !== 0xAE) return;
      let num = 0, type = 0, lang = 'eng', cid = '', priv = null, pw = 0, ph = 0;
      children(b, t.data, t.end, c => {
        if (c.id === 0xD7) num = uint(b, c.data, c.size);
        else if (c.id === 0x83) type = uint(b, c.data, c.size);
        else if (c.id === 0x22B59C || c.id === 0x22B59D) lang = String.fromCharCode.apply(null, b.subarray(c.data, c.end));
        else if (c.id === 0x86) cid = String.fromCharCode.apply(null, b.subarray(c.data, c.end));
        else if (c.id === 0x63A2) priv = b.slice(c.data, c.end);
        else if (c.id === 0xE0) children(b, c.data, c.end, v => { if (v.id === 0xB0) pw = uint(b, v.data, v.size); if (v.id === 0xBA) ph = uint(b, v.data, v.size); });
      });
      if (type === 17) subs.set(num, { lang, at: [] });
      if (type === 1 && track == null) { track = num; codec = cid; config = priv; w = pw; h = ph; }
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
      if (time >= 0) for (const x of pos) if (subs.has(x[0])) subs.get(x[0]).at.push(time * scale / 1e6);
      const hit = pos.find(x => x[0] === track && x[1] >= 0);
      if (hit && time >= 0) keys.push({ ms: time * scale / 1e6, cluster: segStart + hit[1], rel: hit[2] });
    });
    if (!keys.length) no('the index lists no key pictures of the video');
    keys.sort((a, b) => a.ms - b.ms);
    return { track, codec, config, width: w, height: h, durationMs: duration * scale / 1e6, keys, subs: [...subs].map(([track, x]) => ({ track, lang: x.lang, at: x.at.sort((a, b) => a - b) })) };
  }
  let last = null;
  /**
   * When the film's own subtitles have their lines ([ms…] per complete track, English first, three at most): what another
   * subtitle is lined up with. One small read of the top and one of the index, 8 s at most; [] when it can't be read.
   */
  function lines(url) {
    if (last && last.url === url) return last.p;
    const c = new AbortController(), t = setTimeout(() => c.abort(), 8000);
    const read = async (off, len) => {
      const r = await fetch(url, { headers: { Range: `bytes=${off}-${off + len - 1}` }, signal: c.signal });
      if (r.status !== 206) { c.abort(); throw new Error('no parts'); }      // not the whole film
      return new Uint8Array(await r.arrayBuffer());
    };
    const p = index(read).then(x => {
      const most = Math.max(0, ...x.subs.map(s => s.at.length));
      return x.subs.filter(s => s.at.length >= 20 && s.at.length >= most * .4).sort((a, b) => /^en/.test(b.lang) - /^en/.test(a.lang)).slice(0, 3).map(s => s.at);
    }).catch(() => []).finally(() => clearTimeout(t));
    last = { url, p };
    return p;
  }
  return { vint, elem, children, index, CLUSTER, lines };
})();
/* mkv: end */
/* sub-sync: begin */
// ---- automatic subtitles: the right file, lined up. The same rules as the apps (SubSearch.rank, SubText.alignTo,
// SubLoader.pick, SubFixes): a subtitle is lined up with the film's own subtitle times (read from the MKV's index), else
// with the subtitle made for the release most like the playing file, or given the timing other viewers fixed for it.
/** Bytes → text: UTF-8 / UTF-16 when that's what they are, else the old code page for the language (Arabic files are
 *  often Windows-1256: read as anything else they come out as gibberish). */
function subDecode(buf, lang) {
  const b = new Uint8Array(buf);
  if (b[0] === 0xFF && b[1] === 0xFE) return new TextDecoder('utf-16le').decode(b).replace(/^\uFEFF/, '');
  if (b[0] === 0xFE && b[1] === 0xFF) return new TextDecoder('utf-16be').decode(b).replace(/^\uFEFF/, '');
  try { return new TextDecoder('utf-8', { fatal: true }).decode(b).replace(/^\uFEFF/, ''); } catch { /* an old code page */ }
  const page = { ar: 'windows-1256', fa: 'windows-1256', ur: 'windows-1256', he: 'windows-1255', ru: 'windows-1251', uk: 'windows-1251', bg: 'windows-1251',
    el: 'windows-1253', tr: 'windows-1254' }[String(lang || '').slice(0, 2).toLowerCase()] || 'windows-1252';
  try { return new TextDecoder(page).decode(b); } catch { return new TextDecoder('latin1').decode(b); }
}
/** SRT, WebVTT or ASS text → lines in time order ({s, e, t}: ms, ms, text), read exactly as the apps read them. */
function subCues(text) {
  const t = String(text).replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const out = [];
  const ms = (h, m, s, f) => ((+(h || '0').replace(':', '')) * 3600 + +m * 60 + +s) * 1000 + +(f + '00').slice(0, 3);
  if (t.includes('[Events]') && t.includes('Dialogue:')) {
    const ev = t.slice(t.indexOf('[Events]'));
    const fl = ev.split('\n').find(l => l.startsWith('Format:'));
    const fmt = fl ? fl.slice(7).split(',').map(x => x.trim().toLowerCase()) : ['layer', 'start', 'end', 'style', 'name', 'marginl', 'marginr', 'marginv', 'effect', 'text'];
    const si = fmt.indexOf('start'), ei = fmt.indexOf('end'), ti = fmt.indexOf('text');
    const at = x => { const m = /(\d+):(\d{2}):(\d{2})[.:](\d{1,3})/.exec(x.trim()); return m ? ms(m[1], m[2], m[3], m[4]) : null; };
    for (const line of ev.split('\n')) {
      if (!line.startsWith('Dialogue:')) continue;
      const body = line.slice(9), parts = [];
      let rest = body;
      for (let k = 0; k < fmt.length - 1; k++) { const c = rest.indexOf(','); if (c < 0) break; parts.push(rest.slice(0, c)); rest = rest.slice(c + 1); }
      parts.push(rest);
      if (parts.length < fmt.length) continue;
      const a = at(parts[si]), b = at(parts[ei]); if (a == null || b == null) continue;
      const txt = parts[ti].replace(/\{[^}]*\}/g, '').replace(/\\N/g, '\n').replace(/\\n/g, '\n').replace(/\\h/g, ' ').trim();
      if (txt && b > a) out.push({ s: a, e: b, t: txt });
    }
  } else {
    const arrow = /(\d{1,2}:)?(\d{1,2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}:)?(\d{1,2}):(\d{2})[,.](\d{1,3})/;
    const lines = t.split('\n');
    for (let i = 0; i < lines.length;) {
      const m = arrow.exec(lines[i]);
      if (!m) { i++; continue; }
      const a = ms(m[1], m[2], m[3], m[4]), b = ms(m[5], m[6], m[7], m[8]);
      const body = []; i++;
      while (i < lines.length && lines[i].trim() && !arrow.test(lines[i])) body.push(lines[i++].trim());
      const txt = body.join('\n').replace(/\{\\[^}]*\}/g, '');
      if (txt.trim() && b > a) out.push({ s: a, e: b, t: txt });
    }
  }
  return out.sort((x, y) => x.s - y.s);
}
/** A file's time → the film's: film = file × scale + off, with another off from each of [steps] on ({at: file ms, off}). */
function subTime(t, tm) {
  let off = tm.off;
  for (const st of tm.steps || []) if (t >= st.at) off = st.off;
  return t * tm.scale + off;
}
/** Lines → WebVTT with a timing applied. */
function subVtt(cues, tm = { off: 0, scale: 1 }) {
  const f = v => { v = Math.max(0, Math.round(v)); const p = (n, w = 2) => String(n).padStart(w, '0'); return `${p(Math.floor(v / 3600000))}:${p(Math.floor(v / 60000) % 60)}:${p(Math.floor(v / 1000) % 60)}.${p(v % 1000, 3)}`; };
  return 'WEBVTT\n\n' + cues.map(c => { const at = subTime(c.s, tm); return `${f(at)} --> ${f(at + (c.e - c.s) * tm.scale)}\n${c.t}\n`; }).join('\n');
}
const SUB_AR = /[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFC]/, SUB_MARKS = /[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g;
/** A translator's credit or a site's line: nobody says it, so it isn't lined up with anything. */
const SUB_CREDIT = /https?:\/\/|www\.|\.(com|net|org|tv)\b|subtitle|translated by|sync|ترجمة|تعديل|ضبط|توقيت/i;
/** The file really is in [lang]: some listed as Arabic hold Polish, or letters broken beyond reading. */
function subIsIn(cues, lang) {
  if (String(lang || '').slice(0, 2).toLowerCase() !== 'ar') return true;
  let ar = 0, all = 0;
  for (const c of cues) { all += (c.t.match(/\p{L}/gu) || []).length; ar += (c.t.match(/[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFC]/g) || []).length; }
  return ar >= all * .4;
}
/** The lines as they show: Arabic goes right to left whatever it starts with, and files made for old players (each line's
 *  full stop kept at its start) get it back at the end. The same as the apps (SubText.shown). */
function subShown(cues) {
  const clean = l => l.replace(SUB_MARKS, '').trim(), plain = l => clean(l).replace(/<[^>]*>/g, '').trim();
  const lines = cues.flatMap(c => c.t.split('\n')).filter(l => SUB_AR.test(l)).map(plain).filter(Boolean);
  if (!lines.length) return cues;
  const flipped = lines.filter(l => '.،,!؟?:؛…'.includes(l[0]) && !l.startsWith('..')).length > lines.length * .05;
  const fix = l => l.replace(/^((?:<[^>]*>)*)([.،,!؟?:؛…]*)\s*(.*?)\s*(-?)((?:<[^>]*>)*)$/, (_, open, end, text, dash, close) => open + (dash ? '- ' : '') + text + end + close);
  return cues.map(c => SUB_AR.test(c.t) ? { ...c, t: c.t.split('\n').map(l => '\u200F' + (flipped ? fix(clean(l)) : clean(l))).join('\n') } : c);
}
/** Line starts [at] lined up with [times], the moments another subtitle of this video has its lines (ms, both sorted):
 *  frame-rate differences, shifts up to ±3 minutes, and cuts (another shift from there on). The same as the apps
 *  (SubText.alignTo). → {timing, share, before, chance, fits} or null with too little to go on. */
function subAlign(at, times) {
  if (at.length < 20 || times.length < 20) return null;
  const REACH = 180000, BIN = 50, NEAR = 300, ref = Float64Array.from(times), bins = 2 * REACH / BIN + 1;
  const gap = x => {
    let lo = 0, hi = ref.length - 1;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (ref[m] < x) lo = m + 1; else hi = m - 1; }
    const after = lo < ref.length ? ref[lo] - x : Infinity, before = lo > 0 ? x - ref[lo - 1] : Infinity;
    return after <= before ? after : -before;
  };
  const middle = (from, to, sc, off, within) => { const g = []; for (let i = from; i < to; i++) { const d = gap(at[i] * sc + off); if (Math.abs(d) <= within) g.push(d); } g.sort((a, b) => a - b); return g.length ? g[g.length >> 1] : 0; };
  // for each speed, how many line starts meet at each shift (within ±200 ms of it)
  const meets = sc => {
    const h = new Int32Array(bins + 1), out = new Int32Array(bins); let lo = 0;
    for (const t of at) {
      const x = t * sc;
      while (lo < ref.length && ref[lo] < x - REACH) lo++;
      for (let j = lo; j < ref.length && ref[j] <= x + REACH; j++) h[Math.floor((ref[j] - x + REACH) / BIN) + 1]++;
    }
    for (let i = 1; i <= bins; i++) h[i] += h[i - 1];
    for (let i = 0; i < bins; i++) out[i] = h[Math.min(bins, i + 5)] - h[Math.max(0, i - 4)];
    return out;
  };
  const max = a => a.reduce((m, x) => x > m ? x : m, 0);
  let scale = 1, near = meets(1), best = max(near);
  for (const sc of [25 / 23.976, 23.976 / 25, 24 / 23.976, 23.976 / 24, 25 / 24, 24 / 25]) { const m = meets(sc), top = max(m) * .93; if (top > best) { best = top; near = m; scale = sc; } }
  // the shifts that could hold for some part of the film
  const floor = Math.max(12, .05 * at.length, .25 * max(near)), shifts = [];
  while (shifts.length < 8) {
    let i = 0; for (let k = 1; k < bins; k++) if (near[k] > near[i]) i = k;
    if (near[i] < floor && shifts.length) break;
    const o = i * BIN - REACH + BIN / 2;
    shifts.push(o + middle(0, at.length, scale, o, 250));
    for (let k = Math.max(0, i - 12); k <= Math.min(bins - 1, i + 12); k++) near[k] = 0;
  }
  // which shift holds where: the best path through the lines, a change of shift costing as much as ten good lines
  const n = shifts.length, top = a => a.reduce((m, x, i) => x > a[m] ? i : m, 0), from = []; let sum = new Array(n).fill(0);
  for (const t of at) {
    const b = top(sum), row = [];
    sum = sum.map((x, k) => {
      const stay = x >= sum[b] - 10, d = Math.abs(gap(t * scale + shifts[k])); row.push(stay ? k : b);
      return (stay ? x : sum[b] - 10) + (d < NEAR ? 1 - d / NEAR : -.25);
    });
    from.push(row);
  }
  const path = []; for (let i = at.length - 1, k = top(sum); i >= 0; i--) { path[i] = k; k = from[i][k]; }
  const steps = [];
  for (let i = 0, j; i < at.length; i = j) { j = i; while (j < at.length && path[j] === path[i]) j++; const o = shifts[path[i]]; steps.push({ at: i ? at[i] : -Infinity, off: o + middle(i, j, scale, o, NEAR) }); }
  const timing = { off: steps[0].off, scale }; if (steps.length > 1) timing.steps = steps;
  const timed = t => { let off = steps[0].off; for (const st of steps) if (t >= st.at) off = st.off; return t * scale + off; };
  let covered = 0, last = -1e12; for (const r of ref) { covered += Math.min(2 * NEAR, r + NEAR - Math.max(last, r - NEAR)); last = r + NEAR; }
  const part = f => at.filter(t => Math.abs(gap(f(t))) <= NEAR).length / at.length, share = part(timed), chance = Math.min(1, covered / Math.max(1, ref[ref.length - 1]));
  // the same film, not luck: another film's subtitle never stood more than 0.19 above chance (254 tried), the right one's ~0.6
  return { timing, share, before: part(t => t), chance, fits: share >= .4 && share - chance >= .25 };
}
const subStarts = cues => cues.filter(c => !SUB_CREDIT.test(c.t)).map(c => c.s);
/** How [target] fits the best of [refs] (each the times of a subtitle in time with this video), or null when it doesn't. */
async function subFit(target, refs) {
  const at = subStarts(target), all = (await Promise.all(refs.map(r => subAlignOff(at, r)))).filter(x => x && x.fits).sort((a, b) => b.share - a.share)[0];
  return all ? { timing: all.timing, share: all.share, moved: Math.abs(all.timing.off) >= 250 || all.timing.scale !== 1 || !!all.timing.steps } : null;
}
/** The line-up runs off the page's thread (a TV's processor would stutter for a second or two otherwise). */
function subAlignOff(target, ref) {
  try {
    if (!subAlignOff.w) {
      const src = `${subAlign.toString()}\nonmessage = e => postMessage({ id: e.data.id, r: subAlign(e.data.t, e.data.r) });`;
      subAlignOff.w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
      subAlignOff.n = 0; subAlignOff.wait = new Map();
      subAlignOff.w.onmessage = e => { const f = subAlignOff.wait.get(e.data.id); subAlignOff.wait.delete(e.data.id); if (f) f(e.data.r); };
    }
    const id = ++subAlignOff.n;
    return new Promise(res => { subAlignOff.wait.set(id, res); subAlignOff.w.postMessage({ id, t: target, r: ref }); setTimeout(() => { if (subAlignOff.wait.delete(id)) res(null); }, 30000); });
  } catch { return Promise.resolve(subAlign(target, ref)); }
}
/** How likely a subtitle [made] for that release is in time with the playing [file]: same group, kind of copy and cut (SubSearch.fitsName). */
function subName(file, made) {
  const flat = x => String(x).toLowerCase().replace(/[._]/g, ' '), words = x => new Set(String(x).toLowerCase().replace(/\.(mkv|mp4)$/, '').split(/[^a-z0-9]+/).filter(w => w.length >= 2));
  const SRC = [['cam', /\b(cam|hdcam|hdts|ts|telesync|hc)\b/], ['disc', /blu ?-?ray|bdrip|brrip|remux|\bbd\b|uhd/], ['web', /web ?-?dl|web ?-?rip|\bweb\b|amzn|\bnf\b|dsnp|hmax|\bmax\b|atvp|hulu/], ['tv', /hdtv|pdtv|dsr/], ['dvd', /dvd/]];
  const src = x => (SRC.find(y => y[1].test(flat(x))) || [])[0], eds = x => new Set(flat(x).match(/extended|director|theatrical|unrated|imax|remaster|uncut|final cut|encore/g) || []);
  const f = words(file), m = words(made), g = (/-([a-z0-9]{2,})(?:\[[^\]]*\])?(?:_\d+)?(?:\.(?:mkv|mp4|srt))?$/.exec(String(file).toLowerCase().trim()) || [])[1];
  let s = g && m.has(g) ? 6 : 0;
  for (const w of f) if (m.has(w)) s += .3 + (/^(amzn|nf|dsnp|hmax|max|atvp|hulu|pcok)$/.test(w) ? 2 : 0);
  const a = src(file), b = src(made); if (a && b) s += a === b ? 4 : -4;
  const ea = eds(file), eb = eds(made); for (const w of new Set([...ea, ...eb])) s += ea.has(w) && eb.has(w) ? 2 : -3;
  return s;
}
/** Best first: found by this very file, then made for a release like the playing one. */
function subRank(list, filename) {
  const v = x => (x.m === 'h' ? 100 : 0) + (filename ? subName(filename, x.movieReleaseName || x.id || '') : 0);
  return list.map((x, i) => [x, v(x), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map(a => a[0]);
}
/** The automatic subtitle, in time from its first line (the same as the apps, SubLoader.pick): of [ranked], those really in
 *  their language, lined up with the film's own subtitle [lines], else with the subtitle (any language) made for the
 *  release most like the playing [file]. → {sub, cues, fit, exact} */
async function subPick(ranked, all, lines, file) {
  const load = async l => (await Promise.all(l.map(async s => { const c = await subFetch(s.url, s.lang); return c && c.length >= 10 && subIsIn(c, s.lang) ? { sub: s, cues: c } : null; }))).filter(Boolean);
  const best = async (from, refs, exact) => {
    const whole = Math.max(1, ...from.map(x => x.cues.length)), out = [];
    for (const x of from) { const fit = await subFit(x.cues, refs); if (fit) out.push({ ...x, fit, exact }); }
    return out.sort((a, b) => b.fit.share + .3 * b.cues.length / whole - a.fit.share - .3 * a.cues.length / whole)[0];
  };
  const first = await load(ranked.slice(0, 8));
  if (lines.length) {
    let p = await best(first, lines, true);
    if (!p || p.fit.share < .6) p = await best(first.concat(await load(ranked.slice(8, 20))), lines, true) || p;
    if (p) return p;
  }
  let ref = null;
  for (const s of subRank([...new Set(ranked.concat(all.filter(x => /^en/i.test(x.lang))))], file).slice(0, 3)) { ref = first.find(x => x.sub === s) || (await load([s]))[0]; if (ref) break; }
  if (ref && first.includes(ref)) return ref;                          // it is one of yours: as it is
  return (ref && await best(first, [subStarts(ref.cues)])) || first[0] || null;
}
/** The copies' own names as the add-ons gave them, by link: many links (debrid ones) don't say what file they are. */
const SUB_NAMES = new Map();
function subNamed(url, file, details) {
  const n = file || String(details).split('\n').filter(l => /\d{3,4}p|blu-?ray|web|hdtv|remux|[a-z0-9]\.[a-z0-9]+\./i.test(l)).sort((a, b) => b.length - a.length)[0];
  if (n) SUB_NAMES.set(url, n.trim().slice(0, 190));
}
/** The playing file's name (from its link), when it looks like a video file; else as its add-on named it. */
function subFileName(url) {
  const n = subLinkName(url); return n || SUB_NAMES.get(url) || null;
}
function subLinkName(url) {
  try { const n = decodeURIComponent(String(url).split('?')[0].split('/').pop() || ''); return /\.(mkv|mp4|avi|m4v|mov|ts|webm)$/i.test(n) ? n : null; } catch { return null; }
}
/** Shared timing fixes (supabase/sub_fixes.sql), as the apps key them: the video file and the subtitle's own lines. */
async function subSharedFix(filename, cues) {
  if (!filename || filename.trim().length < 4 || !cues.length || !crypto.subtle) return null;
  try {
    const d = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(cues.map(c => `${c.s}|${c.e}|${c.t}\n`).join('')));
    const sub = Array.from(new Uint8Array(d), b => b.toString(16).padStart(2, '0')).join('');
    const r = await fetch(`${SB_URL}/rest/v1/rpc/sub_fix_get`, { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_video: 'name:' + filename.trim().toLowerCase().slice(0, 190), p_sub: sub }) });
    const o = r.ok ? (await r.json())[0] : null;
    return o && o.offset_ms != null ? { off: o.offset_ms, scale: o.scale || 1 } : null;
  } catch { return null; }
}
/** A subtitle file from the web → its lines (null when it can't be read). */
async function subFetch(url, lang) {
  try { const r = await fetch(url); if (!r.ok) return null; const b = await r.arrayBuffer(); if (b.byteLength > 5e6) return null; const c = subCues(subDecode(b, lang)); return c.length ? c : null; }
  catch { return null; }
}
/* sub-sync: end */
function srtToVtt(t) {
  t = t.replace(/\r/g, '').replace(/^﻿/, '');
  if (/^WEBVTT/.test(t)) return t;
  return 'WEBVTT\n\n' + t.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2').replace(/^\d+\n(?=\d{2}:\d{2})/gm, '');
}
function assToVtt(t) {
  const out = ['WEBVTT', ''];
  const tm = s => { const [h, m, rest] = s.trim().split(':'); const [sec, cs = '0'] = rest.split('.'); return `${h.padStart(2, '0')}:${m}:${sec.padStart(2, '0')}.${(cs + '00').slice(0, 3)}`; };
  t.replace(/\r/g, '').split('\n').forEach(l => {
    if (!l.startsWith('Dialogue:')) return;
    const p = l.slice(9).split(','); if (p.length < 10) return;
    out.push(`${tm(p[1])} --> ${tm(p[2])}`, p.slice(9).join(',').replace(/\{[^}]*\}/g, '').replace(/\\N/gi, '\n'), '');
  });
  return out.join('\n');
}
const titleKey = r => r.type && r.id ? (r.season != null ? `${r.type}-${r.id}-s${r.season}e${r.episode}` : `${r.type}-${r.id}`) : null;
function parseFilter(text) {
  const out = [], lines = text.replace(/\r/g, '').split('\n');
  const tm = s => { const m = s.trim().match(/(?:(\d{1,2}):)?(\d{1,2}):(\d{2})[.,](\d{1,3})/); return m ? ((+(m[1] || 0)) * 3600 + +m[2] * 60 + +m[3]) * 1000 + +m[4].padEnd(3, '0') : null; };
  if (lines.some(l => l.includes('-->'))) {
    lines.forEach((l, i) => {
      if (!l.includes('-->')) return;
      const [a, b] = l.split('-->'); const s = tm(a), e = tm(b);
      let body = ''; for (let j = i + 1; j < lines.length && lines[j].trim(); j++) body += lines[j].toLowerCase() + ' ';
      if (s != null && e > s && (/nudity|sex|nude/.test(body) || !body.trim())) out.push({ kind: 'nudity', start: s, end: e, source: 'Filter file' });
    });
  } else lines.forEach(l => { const p = l.trim().split(/\s+/); const s = parseFloat(p[0]), e = parseFloat(p[1]), a = p[2] == null ? 0 : parseInt(p[2]); if (e > s && (a === 0 || a === 3)) out.push({ kind: 'nudity', start: s * 1000, end: e * 1000, source: 'Filter file' }); });
  return out.sort((a, b) => a.start - b.start);
}
const segLabel = k => ({ intro: 'Skip Intro', recap: 'Skip Recap', credits: 'Skip Credits', preview: 'Skip Preview' }[k] || 'Skip Scene');

/** What the player shows about a copy at the top: picture (4K, HDR…), IMAX and sound, read from its description. */
const streamTags = x => ({ q: x.q || '', h: x.h || '', a: x.a || '', imax: !!x.imax });
/**
 * A title's (or episode's) copies from your addons, ranked as on the sources page, kept for 10 minutes and asked for
 * once even when several parts of the app want them at the same time: the player's Sources list, and on the Samsung
 * TV the Play button (looked up ahead while you're on a title, so Play starts at once).
 */
const STREAMS = new Map();
function streamsFor(type, id, season, episode) {
  const key = [type, id, season ?? '', episode ?? ''].join(':'), hit = STREAMS.get(key);
  if (hit && Date.now() - hit.t < 10 * 6e4) return hit.p;
  const p = (async () => {
    const d = await api.details(type, id), imdb = d.imdb_id || d.external_ids?.imdb_id;
    if (!imdb || !S.addons.some(a => supports(a, 'stream'))) return { d, imdb, ranked: [] };
    return { d, imdb, ranked: rankStreams(await getStreams(type, imdb, season, episode), d.original_language) };
  })();
  keepNew(STREAMS, key, { t: Date.now(), p }, 20);
  p.then(v => { if (!v.ranked.length) STREAMS.delete(key); }, () => STREAMS.delete(key));
  return p;
}
const playerStreams = r => streamsFor(r.type, r.id, r.season, r.episode).then(v => v.ranked);
/**
 * Samsung TV, like Netflix: while you're on a title its copies are looked up ahead (resting on a movie's poster, or on
 * its page), and on its page the best one is asked for ahead too (its first megabyte), so the server has it ready
 * and Play starts straight away.
 */
const WARMED = new Set();
async function prewarm(type, id, season, episode, lookOnly) {
  try {
    const { ranked } = await streamsFor(type, id, season, episode), best = ranked[0];
    // only a copy your debrid service already has (⚡): asking for any other would start a download there
    if (lookOnly || !best || WARMED.has(best.url) || !srcInfo(best).instant) return;
    WARMED.add(best.url);
    const ac = new AbortController(); setTimeout(() => ac.abort(), 8000);
    const res = await fetch(best.url, { mode: 'no-cors', headers: { Range: 'bytes=0-1048575' }, signal: ac.signal });
    if (res.body) { const rd = res.body.getReader(); let n = 0; while (n < 1048576) { const c = await rd.read(); if (c.done) break; n += c.value.length; } ac.abort(); }
  } catch (e) { /* only a head start */ }
}
function startPlayer(req) {
  const e = libEntry(req.type, req.id);
  req.start = req.resumeAt != null ? req.resumeAt * 1000 : e && e.season == req.season && e.episode == req.episode && isContinue(e) ? e.pos : 0;
  delete req.resumeAt;
  PLAYER.req = req;
  if (location.hash !== '#/play') location.hash = '#/play';
  openPlayer();
}
/** Full screen on / off. The whole page, not only the player: its panels and menus are beside the player, and would stay behind. */
const fullScreen = () => (document.fullscreenElement ? document.exitFullscreen?.() : document.documentElement.requestFullscreen?.())?.catch?.(() => { });
function closePlayer(fromRoute, skipSave) {
  if (!PLAYER.el) return;
  if (!skipSave && document.fullscreenElement) fullScreen();            // (the next episode, or another copy, stays full screen)
  if (!skipSave) saveProgress();
  try { PLAYER.hls?.destroy(); PLAYER.hls = null; PLAYER.v.pause(); PLAYER.v.removeAttribute('src'); PLAYER.v.load(); } catch { /* ignore */ }
  if (PLAYER.panelOff) closeSheet();
  PLAYER.thumbs?.close(); PLAYER.thumbs = undefined;
  PLAYER.subUrls.splice(0).forEach(u => URL.revokeObjectURL(u));   // its subtitle files leave the memory
  clearInterval(PLAYER.saveT); clearInterval(PLAYER.partyT);
  PLAYER.el.remove(); PLAYER.el = null; PLAYER.v = null;
  if (isCtl()) pPublish();   // host closed the player → party pauses
  setTimeout(pPill, 0);
  document.body.style.overflow = '';
  if (!fromRoute && location.hash === '#/play') history.back();
}
/** The episode after this one (this season's, or the next season's first) and whether it's out; null: there is none. */
async function nextEpisode(id, season, episode) {
  const today = new Date().toISOString().slice(0, 10);
  const cur = await api.season(id, season).catch(() => []);
  const ep = cur.find(x => x.episode_number === episode + 1) || (await api.season(id, season + 1).catch(() => [])).sort((a, b) => a.episode_number - b.episode_number)[0];
  return ep ? { season: ep.season_number, episode: ep.episode_number, name: ep.name || `${T('Episode')} ${ep.episode_number}`, still: ep.still_path, air: ep.air_date || null,
    runtime: ep.runtime, released: !ep.air_date || ep.air_date <= today } : null;
}
/* episodes: begin */
// The episodes the player lists and steps through. Same rules as the apps' EpisodeSteps (data/EpisodeSteps.kt).
/** A season in order, each with [out]: it has been shown. One without a date is out like the rest, unless one before it isn't. */
function seasonEps(list, today) {
  let waiting = false;
  return [...list].sort((a, b) => a.episode_number - b.episode_number).map(e => { if (e.air_date) waiting = e.air_date > today; return { ...e, out: !waiting }; });
}
/** The episode before (-1) or after (1) this one, over the ends of a season; the specials stay among themselves. Null: there's none. */
async function episodeBeside(id, season, episode, dir) {
  const read = async n => seasonEps(await api.season(id, n).catch(() => []), new Date().toISOString().slice(0, 10)), end = l => (dir > 0 ? l[0] : l[l.length - 1]) || null;
  const here = await read(season), hit = end(here.filter(e => dir > 0 ? e.episode_number > episode : e.episode_number < episode));
  if (hit || !here.length || season < 1) return hit;
  const all = ((await api.details('tv', id).catch(() => ({}))).seasons || []).map(s => s.season_number).filter(n => n > 0 && (dir > 0 ? n > season : n < season)).sort((a, b) => a - b), n = end(all);
  return n ? end(await read(n)) : null;
}
/** A season's own name, when it has one ("Season 6" says nothing its number doesn't). */
const ownSeasonName = (name, show) => { const n = seasonName(name || '', show).trim(); return /^(season|series|الموسم)\s*\d+$/i.test(n) ? '' : n; };
/** "Reminder" is on for this show: it's in your library and you haven't turned its news off. */
const reminds = e => !!(e && e.watch && !e.noUp);
/* episodes: end */
/** "3 Nov", with the year when it isn't this one; [day]: "Tue, 3 Nov". */
function epDay(iso, day) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return '';
  const d = new Date(iso + 'T12:00:00'), y = d.getFullYear() === new Date().getFullYear() ? {} : { year: 'numeric' };
  return d.toLocaleDateString(S.lang === 'ar' ? 'ar' : 'en-GB', { ...(day ? { weekday: 'short' } : {}), day: 'numeric', month: 'short', ...y });
}
/* save place: begin */
/** Where you are in a title (ms), from the player or a Chromecast: [t] says which title; next: the episode after this one. */
function savePlace(t, pos, dur, next) {
  const done = pos / dur >= .92;   // into the credits → watched
  updateLib(t.type, t.id, cur => {
    const same = cur && cur.season == t.season && cur.episode == t.episode;
    const e = Object.assign(cur || { type: t.type, id: t.id, title: t.title, poster: t.poster, backdrop: t.backdrop }, { pos, dur, season: t.season, episode: t.episode, url: t.url || (same && cur.url) || null, imdb: t.imdb || (cur && cur.imdb), addon: t.addon || (cur && cur.addon) });
    if (done && t.type === 'movie') { e.watched = true; e.pos = dur; }   // a finished film leaves Continue Watching, on every device
    if (done && t.season != null) e.eps = [...new Set([...(e.eps || []), `${t.season}:${t.episode}`])];
    e.newEp = false;
    // finished an episode: Continue Watching moves on to the next one (when it's out), from its start
    return onToNext(e, done && t.type === 'tv' ? next : null);
  });
  savedHere(t.type, t.id, t.season, t.episode, pos);
  return done;
}
/* save place: end */
function saveProgress() {
  const r = PLAYER.req, v = PLAYER.v; if (!r || !v || !r.id || r.local || !isFinite(v.duration) || !v.duration) return;
  const pos = v.currentTime * 1000, done = savePlace(r, pos, v.duration * 1000, PLAYER.upNext);
  dwLandedTick(dwWatching(), pos, done);
}

// ---- Handoff: pause on one device, and the next one you open offers "Continue from 42:13". Same rules as the apps
// (data/Handoff.kt): a Continue Watching place that changed on another device in the last 6 hours, offered once.
const HO_KEY = 'lumio.handoff1', hoShown = new Set();
let hoOffered = false;   // one card per opening of Lumio: a newer place waits for the next visit
const hoGet = () => { try { return JSON.parse(localStorage.getItem(HO_KEY)) || {}; } catch (e) { return {}; } };
const hoPut = h => { try { localStorage.setItem(HO_KEY, JSON.stringify(h)); } catch (e) { /* full */ } };
const hoKey = e => `${e.type}-${e.id}@${e.updatedAt}`;
/** Only moments after this browser / TV started keeping track (your own older plays never show up as handoffs). */
function hoSince() { const h = hoGet(); if (!h.since) { h.since = Date.now(); hoPut(h); } return h.since; }
/** This device saved its place in a title. */
function savedHere(type, id, season, episode, pos) {
  const h = hoGet(); h.since = h.since || Date.now(); h.mine = h.mine || {};
  h.mine[type + '-' + id] = { season, episode, pos, at: Date.now() };
  const ks = Object.keys(h.mine);
  if (ks.length > 300) ks.sort((a, b) => h.mine[a].at - h.mine[b].at).slice(0, ks.length - 300).forEach(k => delete h.mine[k]);
  hoPut(h);
}
/** The most recent place you reached on another device, still to offer here (or null). */
function handoffCandidate(now = Date.now()) {
  const h = hoGet(), since = hoSince(), gone = new Set(h.dismissed || []), mine = h.mine || {};
  return LIB.filter(e => isContinue(e) && e.pos > 60000 && (e.updatedAt || 0) > since && now - e.updatedAt < 6 * 3600000)
    .filter(e => {
      const m = mine[e.type + '-' + e.id];
      const ours = m && (m.at >= e.updatedAt - 5000 || (m.season == e.season && m.episode == e.episode && Math.abs(m.pos - e.pos) < 15000));
      return !ours && !gone.has(hoKey(e)) && !hoShown.has(hoKey(e));
    })
    .sort((a, b) => b.updatedAt - a.updatedAt)[0] || null;
}
function handoffDone(e) { const h = hoGet(); h.dismissed = [...(h.dismissed || []), hoKey(e)].slice(-100); hoPut(h); }
/** On Home: "Continue from 42:13 — from another device" with Resume (the remote starts on it) and Not now. */
function handoffOffer() {
  if (!/^(#\/?(home)?)?$/.test(location.hash) || PLAYER.v || document.querySelector('.pop-bg, .sheet, .welcome, .player, .profiles')) return;
  const e = hoOffered ? null : handoffCandidate(); if (!e) return;
  hoShown.add(hoKey(e)); hoOffered = true;
  const clock = ms => { const s = Math.floor(ms / 1000); return s >= 3600 ? `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const pic = e.backdrop || e.poster, ep = e.season != null && e.episode != null ? `S${e.season} • E${e.episode}  ·  ` : '';
  const bg = document.createElement('div'); bg.className = 'pop-bg';
  bg.innerHTML = `<div class="pop handoff" role="dialog"><div class="ho-pic">${pic ? `<img src="${IMG}w780${esc(pic)}" alt="">` : ''}<span class="ho-chip">${ic('cast')}${T('From another device')}</span></div>
    <div class="ho-body"><b>${esc(e.title || '')}</b><small>${ep}${T('Continue from')} ${clock(e.pos)}</small><div class="ho-bar"><i style="width:${Math.round(progressOf(e) * 100)}%"></i></div>
    <div class="ho-btns">${playPill({ id: 'ho-go', label: T('Resume'), progress: progressOf(e) })}<button class="btn tonal" id="ho-x">${T('Not now')}</button></div></div></div>`;
  bg.onclick = x => { if (x.target === bg) { handoffDone(e); closePop(); } };
  $('#ho-x', bg).onclick = () => { handoffDone(e); closePop(); };
  $('#ho-go', bg).onclick = () => { handoffDone(e); closePop(); quickPlay(e.type, e.id, e.season, e.episode); };
  tintPill($('#ho-go', bg), e.poster);
  document.body.appendChild(bg);
  setTimeout(() => { try { $('#ho-go', bg).focus({ preventScroll: true }); } catch (x) { /* gone */ } }, 150);
}
/** Samsung TV: a skip / next-episode prompt has the remote while the controls are hidden (OK presses it), as on Android TV. */
function tvPrompt(el) {
  if (!window.LumioTV) return;
  const ui = el.querySelector('.p-ui'), pr = el.querySelector('.skip-pill, .upnext .un-play, .notyet #ny-r');
  // the controls are showing (drawn with Lightning on the TV: fast-ctl; otherwise the page's own) → they keep the remote
  const html = document.documentElement, showing = html.classList.contains('fast-player') ? html.classList.contains('fast-ctl') : ui && !ui.classList.contains('off');
  if (!pr || showing) return;
  const a = document.activeElement;
  if (a && a.closest && a.closest('.skip-pill, .upnext, .notyet')) return;
  try { pr.focus({ preventScroll: true }); } catch (x) { /* gone */ }
}
/** Trailers stop when a video starts: the title page's own trailer, the hover card's and a full-screen one. */
function stopPageTrailers() {
  document.querySelectorAll('iframe.yt').forEach(f => { if (!f.closest('.player')) f.remove(); });
  document.querySelectorAll('.pv-pop, .trailer-full').forEach(x => x.remove());
}
// ---- seek previews: the spot and one picture before / after it (same rules as the app's SeekStrip)
const STRIP_STEP = 10000;
const stripGap = d => Math.min(120000, Math.max(10000, Math.floor((Math.floor(d / 40) + 5000) / 10000) * 10000));
const stripTimes = (t, d) => {
  const at = Math.floor(Math.max(0, Math.min(t, Math.max(0, d))) / STRIP_STEP) * STRIP_STEP, g = stripGap(d);
  return { prev: at - g >= 0 ? at - g : null, at, next: at + g < d ? at + g : null };
};
const stripJump = (t, cur) => { const d = t - cur; return Math.abs(d) < 1000 ? '' : (d > 0 ? '+' : '−') + fmt(Math.abs(d)); };
/** Seek previews in the website player: a muted copy of the video jumps to the spot and its picture is kept. */
function seekPictures(url) {
  if (window.LumioTV) return null;   // the Samsung TV app: one copy of the video at a time
  // plain video files only (like the apps): streamed playlists (.m3u8 / .mpd) have no cheap way to jump around
  if (!/^https?:|^blob:/i.test(url || '') || /\.(m3u8|mpd)(\?|$)/i.test(url)) return null;
  // on the page (invisible): browsers only paint frames for a video that is part of the page and allowed to load
  const pv = document.createElement('video');
  pv.muted = true; pv.preload = 'metadata'; pv.playsInline = true; pv.setAttribute('playsinline', ''); pv.setAttribute('aria-hidden', 'true');
  pv.style.cssText = 'position:fixed;left:0;bottom:0;width:4px;height:4px;opacity:0;pointer-events:none;z-index:-1';
  pv.src = url; document.body.appendChild(pv);
  const pics = new Map(); let dead = false, queue = [], running = false;
  pv.addEventListener('error', () => { dead = true; });
  // after a jump: wait until the new picture is really there (not just "seeked")
  const painted = () => new Promise(res => {
    const t = setTimeout(res, 700);
    const ok = () => { clearTimeout(t); res(); };
    if (pv.requestVideoFrameCallback) pv.requestVideoFrameCallback(ok);
    else if (pv.readyState >= 2) ok(); else pv.addEventListener('loadeddata', ok, { once: true });
  });
  const grab = t => new Promise(res => {
    let to;
    const done = async ok => {
      pv.removeEventListener('seeked', on); clearTimeout(to);
      if (!ok) return res(null);
      await painted();
      if (pv.readyState < 2) return res(null);
      const c = document.createElement('canvas'); c.width = 320; c.height = 180;
      try { c.getContext('2d').drawImage(pv, 0, 0, 320, 180); } catch { return res(null); }
      pics.set(t, c); if (pics.size > 24) pics.delete(pics.keys().next().value);
      res(c);
    };
    const on = () => done(true);
    pv.addEventListener('seeked', on);
    to = setTimeout(() => { if (!pics.size) dead = true; done(false); }, pics.size ? 6000 : 12000);   // the first one never came: no previews for this video
    try { pv.currentTime = t / 1000; } catch { done(false); }
  });
  async function pump(onPic) {
    if (running) return; running = true;
    while (queue.length && !dead) { const t = queue.shift(); if (!pics.has(t) && await grab(t)) onPic(t); }
    running = false;
  }
  return {
    get: t => pics.get(t), dead: () => dead,
    /** the newest request wins: the spot first, then the pictures either side */
    want(times, onPic) { queue = times.filter(t => t != null && !pics.has(t)); pump(onPic); },
    close() { dead = true; queue = []; try { pv.removeAttribute('src'); pv.load(); pv.remove(); } catch { /* ignore */ } },
  };
}
function openPlayer() {
  if (PLAYER.el) closePlayer(true, true); // switching episode: progress already saved
  stopPageTrailers();
  const r = PLAYER.req;
  const el = document.createElement('div'); el.className = 'player';
  const live = r.type === 'live';
  const zap = live && PLAYER.channels && PLAYER.channels.length > 1;
  const series = r.type === 'tv' && r.id && r.imdb && r.season != null && r.episode != null && !r.local;   // its other episodes can be opened from here
  // Clean, Nuvio-style: back on the left and a few icons on the right; a small smoked-glass play button in the
  // middle (a light ring turns around it while loading); title, guide line, seek bar and buttons along the bottom.
  el.innerHTML = `<video playsinline webkit-playsinline preload="auto" x-webkit-airplay="allow"></video>
    <div class="spinner" id="spin"></div>
    <div class="p-ui" id="pui">
      <div class="p-top"><button class="p-ic" id="pclose" aria-label="${T('Back')}">${ic('back')}</button>
        <div class="p-head"><div class="p-title">${live ? `<span class="p-live">${T('LIVE')}</span>` : ''}<b>${esc(r.title)}</b></div><div class="p-meta" id="pmeta">${esc(r.subtitle || '')}</div></div><span class="p-sp"></span>${live ? '' : '<div class="p-tags" id="ptags"></div>'}
        ${r.id && !r.local && !live ? `<button class="p-ic pparty" id="pparty" aria-label="${T('Watch party')}">${ic('group')}</button>` : ''}${r.id && !r.local && !live && SESSION && S.diwaniyaTab !== false && DW.me ? `<button class="p-ic" id="pmoment" aria-label="${T('Leave a moment')}">${ic('heart')}</button>` : ''}<button class="p-ic" id="pair" aria-label="AirPlay">${ic('airplay')}</button><button class="p-ic" id="ppip" aria-label="Picture in picture">${ic('pip')}</button></div>
      <div class="p-mid">${series ? `<button class="p-ic big step" id="pprev" aria-label="${T('Previous episode')}">${ic('prevT')}</button>` : ''}${zap ? `<button class="p-ic big" id="prew" aria-label="${T('Previous channel')}">${ic('prevT')}</button>` : live ? '<span class="p-gap"></span>' : `<button class="p-ic big" id="prew" aria-label="Back 10 seconds">${ic10('rew')}</button>`}
        <div class="p-pwrap"><button class="p-play" id="ppp" aria-label="Play or pause">${playSign()}</button></div>
        ${zap ? `<button class="p-ic big" id="pfwd" aria-label="${T('Next channel')}">${ic('next')}</button>` : live ? '<span class="p-gap"></span>' : `<button class="p-ic big" id="pfwd" aria-label="Forward 10 seconds">${ic10('fwd')}</button>`}${series ? `<button class="p-ic big step" id="pnexte" aria-label="${T('Next episode')}">${ic('next')}</button>` : ''}</div>
      <div class="p-bot">
        <div class="p-next" id="pnext"></div>
        ${live ? '<div class="p-prog" id="pprog" hidden><i></i></div>' : `<div class="p-seek" id="seek"><div class="p-strip" id="pstrip" hidden><canvas width="320" height="180"></canvas><div class="mid"><canvas width="320" height="180"></canvas><b></b><small></small></div><canvas width="320" height="180"></canvas></div><div class="tr"><div class="buf" id="sbuf"></div><div class="cur" id="scur"></div></div><div class="th" id="sth"></div></div>`}
        <div class="p-row"><div class="p-btns">${r.id && !r.local && !live ? `<button id="bsrc">${ic('srcs')}<span>${T("Sources")}</span></button>` : ''}${series ? `<button id="beps">${ic('eps')}<span>${T('Episodes')}</span><small>S${r.season} E${r.episode}</small></button>` : ''}<button id="bsub">${ic('subs')}<span>${T("Subtitles")}</span></button><button id="baud">${ic('audio')}<span>${T("Audio")}</span></button>${live ? '' : `<button id="bspd">${ic('speed')}<span>${T("Speed")}</span></button>`}
          <button id="bsize">${ic('aspect')}<span>${T("Size")}</span></button>${live ? '' : `<button id="bscn">${ic('eyeOff')}<span>${T("Scenes")}</span></button>`}<button id="bopen">${ic('open')}<span>${T("Open in…")}</span></button><button id="bfull">${ic('full')}<span>${T("Full screen")}</span></button></div>
          <span class="p-clocks"><span class="p-clock" id="ptime">${live ? '' : '0:00 / 0:00'}</span>${live ? '' : '<small class="p-ends" id="pends"></small>'}</span></div></div>
    </div>`;
  document.body.appendChild(el); document.body.style.overflow = 'hidden';
  // the Samsung TV app plays through Samsung's own player (web/tv/tv.js), which stands in for the video element
  const v = window.LumioTV ? LumioTV.video(el) : $('video', el); PLAYER.el = el; PLAYER.v = v;
  const ui = $('#pui', el), spin = $('#spin', el);
  // the dock says what is set (as the apps': Subtitles · Arabic, Speed · 1×)
  ['bsub', 'bspd'].forEach(id => $('#' + id, el)?.insertAdjacentHTML('beforeend', '<small></small>'));
  const dock = () => {
    const put = (id, t) => { const b = $(`#${id} small`, el); if (b) b.textContent = t; };
    put('bspd', `${v.playbackRate || 1}×`);
    const on = [...(v.textTracks || [])].find(t => t.mode === 'showing');
    put('bsub', on ? on.label || on.language || T('On') : T('Off'));
  };
  v.addEventListener('ratechange', dock); v.textTracks?.addEventListener?.('change', dock); dock();
  const st = { segs: [], filters: store.get('filters', {})[titleKey(r)] || [], handled: new Set(), markStart: null, size: 0, subs: [] };
  PLAYER.st = st;

  if (needsHls(r.url)) needLib('hls').then(ok => {
    if (PLAYER.v !== v) return;
    if (ok && window.Hls && Hls.isSupported()) { PLAYER.hls = new Hls(); PLAYER.hls.loadSource(r.url); PLAYER.hls.attachMedia(v);
      PLAYER.hls.on(Hls.Events.ERROR, (_, x) => { if (x.fatal && PLAYER.v === v) v.dispatchEvent(new Event('error')); });   // a dead stream: hls.js tells only itself
    } else v.src = r.url;
    v.play().catch(() => { /* user taps play */ });
  });
  else v.src = r.url;
  v.addEventListener('loadedmetadata', () => {
    if (r.start) v.currentTime = r.start / 1000;
    if (r.id && !r.local) introSegments(r.type, r.id, r.season, r.episode, v.duration * 1000).then(s => { st.segs = s; st.introLoaded = true; });
    else st.introLoaded = true;
  }, { once: true });
  v.play().catch(() => { /* user taps play */ });
  // Age rating + what it contains, top-left for ~7 s once it starts (like Netflix)
  if (r.id && !r.local && r.type !== 'live') v.addEventListener('playing', async () => {
    const a = await ageRating(r.type, r.id); if (!a || PLAYER.el !== el) return;
    const b = document.createElement('div'); b.className = 'p-adv';
    b.innerHTML = `<i></i><div>${a.label ? `<b>${T('Rated')} ${esc(a.label)}</b>` : ''}${a.adv.length ? `<span>${a.adv.map(x => T(x).toLowerCase()).join(', ')}</span>` : ''}</div>`;
    setTimeout(() => { if (PLAYER.el !== el) return; el.appendChild(b); setTimeout(() => { b.classList.add('out'); setTimeout(() => b.remove(), 800); }, 7000); }, 1200);
  }, { once: true });

  // ---- picture and sound tags at the top (as in the apps): the size the video really is once it's open, else what
  // the copy's description says; HDR kind, IMAX and Dolby / DTS sound from the description
  const drawTags = () => {
    const box = $('#ptags', el); if (!box) return;
    const t = r.tags || {}, vh = v.videoHeight || 0, vw = v.videoWidth || 0;
    const res = vh >= 2000 || vw >= 3800 ? '4K' : vh >= 1000 || vw >= 1900 ? '1080p' : vh >= 700 ? '720p' : t.q;
    const list = [t.imax && ['IMAX', 'teal'], res && [res, ''], t.h && [t.h === 'HDR' ? 'HDR10' : t.h, 'gold'], t.a && /Dolby|DTS/.test(t.a) && [t.a, 'blue']].filter(Boolean);
    box.innerHTML = list.map(([x, c]) => `<span class="p-tag ${c}">${esc(x)}</span>`).join('');
  };
  drawTags(); v.addEventListener('loadedmetadata', drawTags);

  // ---- controls visibility
  let hideT;
  const showUI = () => { ui.classList.remove('off'); clearTimeout(hideT); hideT = setTimeout(() => { if (!v.paused && !$('.sheet')) ui.classList.add('off'); }, 3800); };
  showUI();
  const setPP = () => { el.classList.toggle('paused', v.paused); $('#ppp', el).setAttribute('aria-label', T(v.paused ? 'Play' : 'Pause')); };
  setPP();
  v.addEventListener('play', () => { setPP(); showUI(); pLocal('play'); });
  v.addEventListener('pause', () => { setPP(); ui.classList.remove('off'); if (PLAYER.req === r) saveProgress(); pLocal('pause'); });   // (Samsung says "paused" while the next episode is already taking over: that isn't its progress)
  v.addEventListener('seeked', () => pLocal('seek'));
  v.addEventListener('waiting', () => { PLAYER.waitingSince = performance.now(); if (isCtl()) setTimeout(() => { if (PLAYER.waitingSince && PLAYER.v === v) pPublish(); }, 1100); });
  v.addEventListener('playing', () => { const was = PLAYER.waitingSince; PLAYER.waitingSince = 0; if (was && isCtl()) pPublish(); });
  PARTY.ourSeeks = r.start ? 1 : 0;   // the start position jump is ours too
  v.addEventListener('canplay', () => { if (isCtl()) pPublish(); }, { once: true });
  $('#pparty', el)?.addEventListener('click', e => { e.stopPropagation(); partySheet(); });
  $('#pmoment', el)?.addEventListener('click', e => { e.stopPropagation(); dwMomentSheet(); });
  dwPlayerStart(v);
  PLAYER.partyT = setInterval(() => { if (PLAYER.v === v) pSync(); }, 500);
  if (isCtl()) setTimeout(pPublish, 300);
  setTimeout(pRender, 0);
  const loading = on => { el.classList.toggle('loading', on); };
  loading(true);
  v.addEventListener('waiting', () => loading(true));
  v.addEventListener('seeking', () => loading(true));
  v.addEventListener('playing', () => loading(false));
  v.addEventListener('canplay', () => { if (!v.paused || v.readyState >= 3) loading(false); });
  v.addEventListener('pause', () => loading(false));
  v.addEventListener('ended', onEnded);
  // Samsung: a copy that never starts within 25 s, or starts and then freezes for 12 s in its first minutes (too heavy
  // for the TV: a disc copy over Wi-Fi, sound it can't decode) moves on to the next copy where it was, instead of
  // hanging until the TV gives up
  if (window.LumioTV && !live && r.alts?.length) {
    let last = 0, frozen = 0, began = false;
    const opened = Date.now();
    const watch = setInterval(() => {
      if (PLAYER.v !== v) return clearInterval(watch);
      const t = v.currentTime || 0;
      if (!began && t > 0.5) began = true;
      if (!began) { if (Date.now() - opened < 25000) return; frozen = 12000; }
      else if (v.paused || t > 600) { last = t; frozen = 0; if (t > 600) clearInterval(watch); return; }
      else if (Math.abs(t - last) > 0.2) { last = t; frozen = 0; return; }
      if (began && (frozen += 2000) < 12000) return;
      clearInterval(watch);
      learnPlay(r.traits, false);
      const [next, ...rest] = r.alts;
      toast(T('This copy stalls on this TV. Trying another…'));
      startPlayer(Object.assign({}, r, { url: next.url, addon: next.addon, traits: next.traits, tags: next.tags, alts: rest, resumeAt: began ? t : r.resumeAt ?? (r.start ? r.start / 1000 : undefined) }));
    }, 2000);
  }
  v.addEventListener('error', () => {
    // the TV couldn't take the subtitles playlist: back to the plain stream (the copy itself is fine)
    if (ap.key) { ap.key = null; toast("The TV couldn't take the subtitles"); return swapSource(r.url); }
    // this copy won't play here: try the next one by itself before saying so
    if (!v.currentTime) learnPlay(r.traits, false);               // this kind of copy doesn't play here
    if (r.alts?.length && !v.currentTime) {
      const [next, ...rest] = r.alts;
      toast(T('Trying another copy…'));
      return startPlayer(Object.assign({}, r, { url: next.url, addon: next.addon, traits: next.traits, tags: next.tags, alts: rest, resumeAt: r.start ? r.start / 1000 : undefined }));
    }
    const mkv = /\.(mkv|avi)(\?|$)/i.test(r.url);
    const box = document.createElement('div'); box.className = 'p-err';
    const srcBtn = r.id && !r.local && !live ? `<button class="btn ${window.LumioTV ? 'white' : 'tonal'}" id="esrc">${ic('srcs')}${T("Choose a version myself")}</button>` : '';
    box.innerHTML = `<div><span class="err-ic">${ic('replay')}</span><h3>${T("This copy didn't play")}</h3><p class="dim">${window.LumioTV ? T("This copy won't play on this TV. Pick another one from Sources.") : mkv ? "Safari can't play MKV files. Open it in Infuse or VLC instead (both free on the App Store)." : 'This source failed to load in Safari. Try another source, or open it in another player.'}</p>
      <div class="row-btns" style="justify-content:center">${window.LumioTV ? '' : `<button class="btn white" id="eopen">${ic('open')}${T("Open in…")}</button>`}${srcBtn}<button class="btn tonal" id="eclose">${T("Close")}</button></div></div>`;
    el.appendChild(box); loading(false);
    $('#eopen', box) && ($('#eopen', box).onclick = openIn); $('#eclose', box).onclick = () => closePlayer();
    $('#esrc', box) && ($('#esrc', box).onclick = () => { box.remove(); sourcesSheet(); });
    if (window.LumioTV) ($('#esrc', box) || $('#eclose', box)).focus();   // the fix is already picked
  });

  // ---- buttons
  $('#pclose', el).onclick = () => closePlayer();
  $('#ppp', el).onclick = e => { e.stopPropagation(); v.paused ? v.play() : v.pause(); };
  const seekBy = s => { v.currentTime = Math.max(0, Math.min((v.duration || 0) - .5, v.currentTime + s)); flash(s); showUI(); };
  const zapBy = n => { const list = PLAYER.channels, i = (PLAYER.chIndex + n + list.length) % list.length; playChannel(list, i); };
  $('#prew', el) && ($('#prew', el).onclick = e => { e.stopPropagation(); zap ? zapBy(-1) : seekBy(-10); });
  $('#pfwd', el) && ($('#pfwd', el).onclick = e => { e.stopPropagation(); zap ? zapBy(1) : seekBy(10); });
  // a series: the episode before and after, faint when there's none or it isn't out yet
  if (series) [['#pprev', -1, 'Previous episode'], ['#pnexte', 1, 'Next episode']].forEach(([id, dir, name]) => {
    const b = $(id, el), beside = episodeBeside(r.id, r.season, r.episode, dir);
    beside.then(e => { b.classList.toggle('off', !e || !e.out); b.disabled = !e; if (e) b.setAttribute('aria-label', `${T(name)}: ${e.name || e.episode_number}`); });
    b.onclick = ev => { ev.stopPropagation(); showUI(); beside.then(e => e && playEpisode(e)); };
  });
  $('#pair', el).onclick = () => v.webkitShowPlaybackTargetPicker ? v.webkitShowPlaybackTargetPicker() : toast('AirPlay is available in Safari on iPhone');
  $('#ppip', el).onclick = async () => {
    try { if (v.webkitSupportsPresentationMode && v.webkitSupportsPresentationMode('picture-in-picture')) v.webkitSetPresentationMode(v.webkitPresentationMode === 'picture-in-picture' ? 'inline' : 'picture-in-picture'); else if (document.pictureInPictureEnabled) await v.requestPictureInPicture(); else toast('Picture in Picture is not available here'); } catch { toast('Picture in Picture is not available here'); }
  };
  $('#bfull', el).onclick = () => { if (v.webkitEnterFullscreen && (isIOS() || SAFARI || !document.documentElement.requestFullscreen)) v.webkitEnterFullscreen(); else fullScreen(); };
  $('#bspd', el) && ($('#bspd', el).onclick = () => sheet('Playback speed', [.5, .75, 1, 1.25, 1.5, 1.75, 2].map(x => ({ t: x === 1 ? 'Normal' : x + 'x', on: v.playbackRate === x, fn: () => v.playbackRate = x }))));
  $('#bsize', el).onclick = () => sheet('Video size', [['Fit', 'Whole picture', ''], ['Zoom / Crop', 'Fills the screen', 'zoom'], ['Stretch', 'Fills screen, distorts picture', 'fill']].map(([t, s, c]) => ({ t, s, on: el.classList.contains(c) || (!c && !el.classList.contains('zoom') && !el.classList.contains('fill')), fn: () => { el.classList.remove('zoom', 'fill'); c && el.classList.add(c); } })));
  $('#baud', el).onclick = () => {
    const at = v.audioTracks;
    if (!at || at.length < 2) return sheet('Audio', [{ t: 'Default audio track', s: at && at.length === 1 ? (at[0].label || langName(at[0].language) || 'Track 1') : 'Only one audio track in this stream', on: true }]);
    sheet('Audio', Array.from(at).map((t, i) => ({ t: t.label || langName(t.language) || `Track ${i + 1}`, s: langName(t.language) || '', on: t.enabled, fn: () => { for (let j = 0; j < at.length; j++) at[j].enabled = j === i; } })));
  };
  // Sources and Subtitles: their own panels (panels.js), with the film beside them
  let panels = null;
  const withPanels = fn => loadPanels().then(make => { if (PLAYER.el === el) fn(panels = panels || make({ el, v, r, st, SUBS, showUI, selectText, alignSubs, retime, showCues, addFromText, online, filmLines, playEpisode })); }, () => toast("Couldn't load this. Check your connection."));
  const sourcesSheet = () => withPanels(p => p.sources());
  $('#bsub', el).onclick = () => withPanels(p => p.subtitles());
  if (series) $('#beps', el).onclick = () => withPanels(p => p.episodes());
  $('#bsrc', el) && ($('#bsrc', el).onclick = sourcesSheet);
  loadPanels().catch(() => {});

  $('#bscn', el) && ($('#bscn', el).onclick = scenesSheet);
  $('#bopen', el).onclick = openIn;

  function openIn() {
    if (r.local) return toast('Local files can only play here');
    const u = encodeURIComponent(r.url);
    sheet('Open in another player', [
      { t: 'Infuse', s: 'Best for MKV, Dolby Vision & Atmos', icon: 'open', fn: () => location.href = `infuse://x-callback-url/play?url=${u}` },
      { t: 'VLC', s: 'Plays almost anything', icon: 'open', fn: () => location.href = `vlc-x-callback://x-callback-url/stream?url=${u}` },
      { t: 'Outplayer', icon: 'open', fn: () => location.href = `outplayer://${r.url}` },
      { t: 'Copy link', icon: 'link', fn: () => navigator.clipboard?.writeText(r.url).then(() => toast('Link copied'), () => toast("Couldn't copy")) },
    ]);
  }

  // ---- subtitles
  /**
   * AirPlay from a web page sends the TV the video's address only, so subtitles added here never reach it on their
   * own. Streams (HLS) can carry them: Lumio's airplay-subs function wraps the stream in a playlist that adds the
   * subtitle as a real HLS subtitle track, and that playlist is what the TV gets (Apple TV, or Samsung / LG with
   * "Subtitles" on in their AirPlay settings). The video still comes from its own server. Plain video files (MP4)
   * can't carry a track, so for those we say so and offer what works.
   */
  const airplaying = () => !!v.webkitCurrentPlaybackTargetIsWireless;
  const SUBS = new WeakMap();   // TextTrack → { vtt, label, lang, key }
  const isStream = /\.m3u8(\?|$)/i.test(r.url);
  const ap = { key: null, busy: false, at: 0 };
  function airplaySubsNote() {
    sheet('Subtitles over AirPlay', [
      { t: T("This copy can't carry subtitles to the TV"), s: T('Only stream copies (HLS) can. This one is a video file'), icon: 'info', fn: () => {} },
      { t: 'Screen Mirroring', s: T('Control Centre → Screen Mirroring: the TV shows Lumio with its subtitles'), icon: 'cast', fn: () => {} },
      ...(r.local ? [] : [{ t: 'Infuse', s: T('Plays it on the Apple TV and finds subtitles itself'), icon: 'open', fn: () => location.href = `infuse://x-callback-url/play?url=${encodeURIComponent(r.url)}` }]),
    ]);
  }
  /** Switches what the TV plays, keeping the place and whether it was playing. */
  function swapSource(url) {
    const at = v.currentTime, playing = !v.paused;
    ap.at = performance.now(); v.src = url;
    v.addEventListener('loadedmetadata', () => { try { v.currentTime = at; } catch { } if (playing) v.play().catch(() => {}); }, { once: true });
  }
  async function airplaySubs() {
    if (!airplaying() || ap.busy) return;
    const showing = Array.from(v.textTracks).find(t => t.mode === 'showing' && SUBS.has(t));
    const info = showing && SUBS.get(showing);
    if (!info) return;
    if (!isStream) return airplaySubsNote();
    if (ap.key === info.key) return;
    ap.busy = true; toast('Sending subtitles to the TV…');
    const res = await fetch(SB_URL + '/functions/v1/airplay-subs', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ video: r.url, vtt: info.vtt, lang: info.lang, label: info.label, duration: v.duration || 0 }) }).then(x => x.ok ? x.json() : null).catch(() => null);
    ap.busy = false;
    if (PLAYER.el !== el) return;
    if (!res?.url) return toast("Couldn't send the subtitles to the TV");
    ap.key = info.key; swapSource(res.url); toast('Subtitles sent to the TV');
  }
  /** Back to the plain stream (AirPlay ended, or subtitles turned off): the page draws its own subtitles again. */
  function airplaySubsOff() { if (ap.key) { ap.key = null; swapSource(r.url); } }
  v.addEventListener('webkitcurrentplaybacktargetiswirelesschanged', () => {
    if (performance.now() - ap.at < 4000) return;   // our own source switch can flicker the route: ignore that
    if (airplaying()) airplaySubs(); else airplaySubsOff();
  });
  let subN = 0;
  /** [raw]: its lines as the file has them; [tm]: the timing they show with; [exact]: lined up with the film's own lines. */
  function addTrack(vttText, label, lang, { raw = null, tm = { off: 0, scale: 1 }, exact = false, url: from = '', quiet = false } = {}) {
    if (!PLAYER.el || PLAYER.el !== el) return;
    const url = URL.createObjectURL(new Blob([vttText], { type: 'text/vtt' })); PLAYER.subUrls.push(url);
    const tr = document.createElement('track'); tr.kind = 'subtitles'; tr.label = label; tr.srclang = lang || 'und'; tr.src = url;
    if (exact) tr.track.exact = true;                                    // lined up with the film's own lines: the TV needn't check it
    v.appendChild(tr);
    SUBS.set(tr.track, { vtt: vttText, label, lang: lang || 'und', key: ++subN, url: from, raw, el: tr,
      shown: raw && subShown(raw).map(c => { const at = subTime(c.s, tm); return { s: at, e: at + (c.e - c.s) * tm.scale, t: c.t }; }).sort((x, y) => x.s - y.s) });
    setTimeout(() => { if (PLAYER.el === el) selectText(Array.from(v.textTracks).indexOf(tr.track)); }, 60);
    if (!quiet) toast(T('Added subtitle: %s').replace('%s', label));
  }
  /** The same subtitle with another timing, in place of the one showing. */
  function retime(track, tm, exact) {
    const s = SUBS.get(track); if (!s?.raw) return;
    try { v.removeChild(s.el); URL.revokeObjectURL(s.el.src); } catch { /* gone */ }
    addTrack(subVtt(subShown(s.raw), tm), s.label, s.lang, { raw: s.raw, tm, exact, url: s.url, quiet: true });
  }
  /** The TV's player moved a subtitle by itself (the film's own as the ruler): the panels and the timing bar go by its new times. */
  v.onmoved = (track, lines) => { const s = SUBS.get(track); if (s) s.shown = lines; };
  function selectText(idx) {
    for (let i = 0; i < v.textTracks.length; i++) v.textTracks[i].mode = i === idx ? 'showing' : 'disabled';
    if (airplaying()) { if (idx < 0) airplaySubsOff(); else airplaySubs(); }
    if (st.subDelay || S.subRaise) { setTimeout(alignSubs, 300); setTimeout(alignSubs, 1500); }   // a track's lines arrive a moment after it's picked
  }
  /** Subtitle timing: the TV's player moves them itself; in a browser each line of the tracks is moved. */
  function alignSubs() {
    const d = st.subDelay || 0;
    if ('subDelay' in v) { v.subDelay = d; return; }
    const up = S.subRaise || 0;                                           // lifted above their usual place
    for (const t of Array.from(v.textTracks)) {
      if (t.mode === 'showing' && t.cues && (up || t._up)) { t._up = up; for (const c of Array.from(t.cues)) try { c.snapToLines = !up; c.line = up ? 92 - up * 100 : 'auto'; c.lineAlign = up ? 'end' : 'start'; } catch { /* this browser keeps its own place */ } }
      const by = (d - (t._shift || 0)) / 1000;
      if (!by || !t.cues || !t.cues.length) continue;
      for (const c of Array.from(t.cues)) { c.endTime = Math.max(0, c.endTime + by); c.startTime = Math.max(0, c.startTime + by); }
      t._shift = d;
    }
  }
  const delayText = d => `${d > 0 ? '+' : '−'}${(Math.abs(d) / 1000).toFixed(2)} s`;
  async function addFromText(text, name, lang) {
    const cues = subCues(text); if (!cues.length) return toast("Couldn't load that subtitle");
    addTrack(subVtt(subShown(cues)), name, lang, { raw: cues });
  }
  /** Every subtitle your add-ons have for this title, asked for once while it plays. */
  const online = again => st.online && !again ? st.online : st.online = r.imdb ? getSubtitles(r.type, r.imdb, r.season, r.episode).catch(() => []) : Promise.resolve([]);
  // ---- scenes (skip intro / nudity filters)
  const saveFilters = list => { st.filters = list.sort((a, b) => a.start - b.start); const k = titleKey(r); if (!k) return toast('Filters are saved only for catalog titles'); const all = store.get('filters', {}); if (list.length) all[k] = st.filters; else delete all[k]; store.set('filters', all); };
  function scenesSheet() {
    const opts = [
      { t: 'Auto-skip nudity scenes', s: S.skipNudity ? 'On – uses filter files and scenes you mark' : 'Off', icon: 'eyeOff', on: S.skipNudity, keep: true, fn: () => { S.skipNudity = !S.skipNudity; saveSettings(); scenesSheet(); } },
      st.markStart == null
        ? { t: 'Mark scene start', s: 'Now at ' + fmt(v.currentTime * 1000), icon: 'flag', fn: () => { st.markStart = v.currentTime * 1000; drawMark(); toast('Scene start marked'); } }
        : { t: 'Set scene end', s: 'Started at ' + fmt(st.markStart), icon: 'flag', fn: markEnd },
      { t: 'Import filter file…', s: 'EDL (.edl) or MovieContentFilter (.mcf)', icon: 'folder', fn: () => pickFile('.edl,.mcf,.txt,.vtt,text/*', f => f.text().then(importFilter)) },
      { t: 'Load filter from URL…', icon: 'link', fn: () => promptSheet('Filter file URL', 'https://…/movie.edl', u => fetch(u).then(x => x.text()).then(importFilter).catch(() => toast("Couldn't load that filter file"))) },
      { t: 'Intro & recap data', s: !st.introLoaded ? 'Looking up TheIntroDB…' : st.segs.length ? st.segs.map(s => s.kind + ' ' + fmt(s.start)).join(', ') : 'Not available for this title yet', icon: 'ffwd' },
    ];
    if (!st.filters.length) opts.push({ t: 'No scenes to skip yet', s: 'Mark one or import a filter file' });
    st.filters.forEach(f => opts.push({ t: `${fmt(f.start)} – ${fmt(f.end)}`, s: `${f.source} • tap to remove`, icon: 'del', fn: () => { saveFilters(st.filters.filter(x => x !== f)); toast('Scene removed'); } }));
    sheet('Skip scenes', opts);
  }
  function importFilter(text) { const p = parseFilter(text); if (!p.length) return toast('No nudity scenes found in that file'); saveFilters([...st.filters, ...p]); toast(`Loaded ${p.length} scenes to skip`); }
  function markEnd() {
    const s = st.markStart, e = v.currentTime * 1000; st.markStart = null; drawMark();
    if (s == null || e - s < 500) return toast('Scene too short');
    saveFilters([...st.filters, { kind: 'custom', start: s, end: e, source: 'Marked by you' }]); toast('Scene saved – it will be skipped from now on');
  }
  function drawMark() {
    $('.mark-chip', el)?.remove();
    if (st.markStart == null) return;
    const c = document.createElement('div'); c.className = 'mark-chip';
    c.innerHTML = `<i></i>Marking from ${fmt(st.markStart)}<button id="mend">${T("Set end")}</button><button id="mx" aria-label="Cancel">${ic('close', 'width="18" height="18"')}</button>`;
    el.appendChild(c); $('#mend', c).onclick = markEnd; $('#mx', c).onclick = () => { st.markStart = null; drawMark(); };
  }
  let pill = null;
  function showPill(seg) {
    if (pill && pill._seg === seg) return;
    pill?.remove(); pill = null; if (!seg) return;
    const nextEp = (seg.kind === 'credits' || seg.kind === 'preview') && r.type === 'tv' && S.autoNext;
    pill = document.createElement('button'); pill.className = 'skip-pill'; pill._seg = seg;
    pill.innerHTML = `${ic(nextEp ? 'next' : 'ffwd')}${nextEp ? 'Next Episode' : segLabel(seg.kind)}`;
    pill.onclick = e => { e.stopPropagation(); skipSeg(seg); };
    el.appendChild(pill);
  }
  function skipSeg(seg) {
    st.handled.add(seg); showPill(null);
    const dur = v.duration * 1000;
    if ((seg.kind === 'credits' || seg.kind === 'preview') && r.type === 'tv' && S.autoNext && (seg.end == null || seg.end >= dur - 5000)) return playNext();
    v.currentTime = Math.min(dur, seg.end ?? dur) / 1000;
  }
  v.addEventListener('timeupdate', () => {
    const pos = v.currentTime * 1000, dur = v.duration * 1000; if (!dur) return;
    if (PARTY.code && !isCtl() && !PARTY.detached) return showPill(null);   // in a party, the one in control skips
    const f = st.filters.find(f => (S.skipNudity || f.kind === 'custom') && pos >= f.start && pos < f.end - 300);
    if (f) { v.currentTime = f.end / 1000; toast('Scene skipped'); return; }
    const seg = st.segs.find(s => pos >= s.start && pos < (s.end ?? dur) - 300);
    const mode = seg ? (seg.kind === 'intro' ? S.skipIntro : seg.kind === 'recap' ? S.skipRecap : S.skipCredits) : 'off';
    if (!seg || mode === 'off' || (up.shown && (seg.kind === 'credits' || seg.kind === 'preview'))) return showPill(null);
    if (mode === 'auto' && !st.handled.has(seg)) { skipSeg(seg); toast(segLabel(seg.kind).replace('Skip', 'Skipped')); return; }
    showPill(seg);
    tvPrompt(el);
  });

  // ---- next episode: "Up next" glass card near the end (or "not out yet" in the middle), like the apps
  const up = { next: undefined, shown: false, closed: false, at: 0 };
  PLAYER.upNext = null;
  async function findNext() {
    if (up.next !== undefined || r.type !== 'tv' || r.season == null || !r.id) return;
    up.next = null;
    up.next = await nextEpisode(r.id, r.season, r.episode);
    if (PLAYER.req === r) PLAYER.upNext = up.next;     // saveProgress moves Continue Watching on to it once this one's finished
  }
  const shortDate = iso => { if (!iso) return ''; const d = new Date(iso + 'T12:00:00'); return d.toLocaleDateString(S.lang === 'ar' ? 'ar' : undefined, d.getFullYear() === new Date().getFullYear() ? { weekday: 'short', day: 'numeric', month: 'short' } : { day: 'numeric', month: 'short', year: 'numeric' }); };
  function showUpNext() {
    const n = up.next; if (!n || up.shown || up.closed) return;
    up.shown = true; up.at = v.currentTime;
    saveProgress();                                       // ticks the episode as watched
    const card = document.createElement('div');
    if (n.released) {
      card.className = 'upnext glass';
      card.innerHTML = `<div class="un-pic">${S.antiSpoiler ? `<span class="spoiler">${ic('eyeoff')}</span>` : n.still ? `<img src="${IMG}w300${esc(n.still)}" alt="">` : ''}<span>S${n.season} • E${n.episode}</span></div>
        <div class="un-txt"><small class="un-l">${T('Next episode')}</small><b>${esc(n.name)}</b><small class="dim">${[n.runtime ? n.runtime + 'm' : '', shortDate(n.air)].filter(Boolean).join('  ·  ')}</small>
        <div class="un-btns"><button class="un-play"><i></i>${ic('play')}<span>${T('Play now')}</span></button><button class="un-x" aria-label="${T('Close')}">${ic('close')}</button></div></div>`;
      $('.un-play', card).onclick = e => { e.stopPropagation(); card.remove(); playNext(n); };
      $('.un-x', card).onclick = e => { e.stopPropagation(); up.closed = true; card.remove(); };
      const fill = $('.un-play i', card), label = $('.un-play span', card);
      const tick = () => { if (!card.isConnected) return; const d = v.duration || 1, f = Math.min(1, (v.currentTime - up.at) / Math.max(1, d - up.at)), left = Math.max(0, Math.round(d - v.currentTime));
        if (S.autoNext) { fill.style.width = f * 100 + '%'; label.textContent = left > 0 && left <= 90 ? `${T('Next in')} ${left}s` : T('Play now'); } requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    } else {
      // not out yet: the credits keep playing underneath (like Netflix)
      card.className = 'notyet glass';
      card.innerHTML = `<span class="ny-ic">${ic('cal')}</span><b>${T("The next episode isn't out yet")}</b><small>S${n.season} • E${n.episode}${n.name ? '  ·  ' + esc(n.name) : ''}</small>
        <em>${n.air ? `${T('Comes out')} ${shortDate(n.air)}` : T('No release date yet')}</em>
        <div class="row-btns"><button class="btn acc" id="ny-r">${T('Remind me')}</button><button class="btn tonal" id="ny-x">${T('Not now')}</button></div>`;
      $('#ny-r', card).onclick = e => { e.stopPropagation(); updateLib(r.type, r.id, cur => Object.assign(cur || { type: r.type, id: r.id, title: r.title, poster: r.poster, backdrop: r.backdrop }, { watch: true, noUp: false })); toast("Added to your Library — the Lumio app will let you know when it's out"); up.closed = true; card.remove(); };
      $('#ny-x', card).onclick = e => { e.stopPropagation(); up.closed = true; card.remove(); if (v.ended) closePlayer(); };
    }
    card.addEventListener('click', e => e.stopPropagation());
    el.appendChild(card);
  }
  v.addEventListener('timeupdate', () => {
    const d = v.duration; if (!d || !isFinite(d) || d < 120) return;
    if (v.currentTime > d / 3) findNext();
    const credits = st.segs.find(x => x.kind === 'credits' || x.kind === 'preview');
    const at = credits && credits.start / 1000 > d / 2 ? credits.start / 1000 : d - 40;
    if (v.currentTime >= at) showUpNext();
    tvPrompt(el);
  });
  async function onEnded() {
    saveProgress();
    if (going) return;                                               // one is being looked for already
    if (up.next && !up.next.released && !up.closed) return;          // "not out yet" card stays until closed
    if (up.closed && up.next) return closePlayer();                   // you closed the card: no auto-play
    if (r.type === 'tv' && S.autoNext && r.imdb && r.season != null) playNext(up.next); else closePlayer();
  }
  let going = 0, runs = 0;   // the look-up under way (0: none)
  /** The next episode, or one you [picked]: the best copy of it, found as Play does, in this same player. */
  async function playNext(target, picked) {
    if (going && !picked) return;                                     // pressed, and the episode ended meanwhile: once
    const run = going = ++runs;                                       // one you pick takes over from the one being looked for
    toast(picked ? T('Starting %s').replace('%s', `${target.episode}. ${target.name}`) : 'Loading next episode…');
    if (picked) loading(true);
    const season = target?.season ?? r.season, next = target?.episode ?? r.episode + 1;
    const orig = (await api.details('tv', r.id).catch(() => ({}))).original_language;
    const streams = rankStreams(await getStreams('tv', r.imdb, season, next).catch(() => []), orig);
    if (PLAYER.el !== el || run !== going) return;                    // closed, or another one picked, while looking
    const pick = streams.slice(0, 3).find(s => s.addon === r.addon) || streams[0];
    if (!pick && picked) { going = 0; loading(false); toast('No sources found'); if (v.ended) onEnded(); return; }   // the one playing goes on
    if (!pick) { toast('No stream found for the next episode'); return closePlayer(); }
    saveProgress();
    PLAYER.req = Object.assign({}, r, { url: pick.url, addon: pick.addon, season, episode: next, subtitle: `S${season} • E${next}`, start: 0, resumeAt: undefined,
      traits: playTraits(pick), tags: streamTags(pick), alts: otherCopies(streams, pick) });
    openPlayer();
  }

  function playEpisode(e) {
    if (PARTY.code && !isCtl()) return toast(pName(PARTY.controllerId) + ' ' + T('is in control'));   // the party would take you back
    if (!e.out) return toast(T('Episode %s is out %s').replace('%s', e.episode_number).replace('%s', epDay(e.air_date, true)));
    playNext({ season: e.season_number, episode: e.episode_number, name: e.name || `${T('Episode')} ${e.episode_number}` }, true);
  }

  // ---- seek bar
  const timeEl = $('#ptime', el);
  if (live) {
    const clock = () => { if (PLAYER.el !== el) return clearInterval(ct); timeEl.textContent = clockText(Date.now()); };
    const ct = setInterval(clock, 15000); clock();
    liveGuide(r.url, el);
  } else {
  const seek = $('#seek', el), scur = $('#scur', el), sbuf = $('#sbuf', el), sth = $('#sth', el), endsEl = $('#pends', el);
  let scrubbing = false;
  const paint = frac => { scur.style.width = frac * 100 + '%'; sth.style.left = frac * 100 + '%'; };
  const tick = () => {
    if (!PLAYER.el || PLAYER.el !== el) return;
    const d = isFinite(v.duration) ? v.duration : 0;
    if (!scrubbing && d) { paint(v.currentTime / d); timeEl.textContent = `${fmt(v.currentTime * 1000)} / ${fmt(d * 1000)}`; }
    // when it will finish, by the clock on the wall (at the speed you're watching)
    if (d && endsEl) { const txt = T('Ends at {time}').replace('{time}', clockText(Date.now() + (d - v.currentTime) * 1000 / (v.playbackRate || 1), { hour: 'numeric', minute: '2-digit' }));
      if (endsEl.textContent !== txt) endsEl.textContent = txt; }
    if (d && v.buffered.length) sbuf.style.width = (v.buffered.end(v.buffered.length - 1) / d) * 100 + '%';
    again();
  };
  const again = () => window.LumioTV ? setTimeout(tick, 250) : requestAnimationFrame(tick);   // a TV: four times a second is plenty, the film needs the rest
  again();
  const fracAt = e => { const b = seek.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)); };
  // picture strip while dragging (or pointing with a mouse): the spot, a little before and after, the time and the jump
  const strip = $('#pstrip', el), [sPrev, sMid, sNext] = strip.querySelectorAll('canvas'), sTime = $('b', strip), sJump = $('small', strip);
  let shownAt = null;
  const drawPic = (cv, t, keep) => {
    const pic = t != null && PLAYER.thumbs?.get(t);
    if (pic) { cv.getContext('2d').drawImage(pic, 0, 0); cv.style.visibility = ''; } else if (!keep) cv.style.visibility = 'hidden';
    return !!pic;
  };
  const preview = f => {
    const d = (v.duration || 0) * 1000; if (!d) return;
    if (PLAYER.thumbs === undefined) PLAYER.thumbs = seekPictures(v.currentSrc || r.url);   // made on first use
    const pics = PLAYER.thumbs; if (!pics || pics.dead()) return (strip.hidden = true);
    const t = f * d, times = stripTimes(t, d);
    sTime.textContent = fmt(t); sJump.textContent = stripJump(t, v.currentTime * 1000);
    strip.style.left = f * 100 + '%';
    const redraw = () => {
      if (drawPic(sMid, times.at, true)) shownAt = times.at;
      drawPic(sPrev, times.prev); drawPic(sNext, times.next);
      strip.hidden = shownAt == null;
    };
    redraw();
    pics.want([times.at, times.prev, times.next], redraw);
  };
  const hidePreview = () => { strip.hidden = true; };
  seek.addEventListener('pointerdown', e => { e.stopPropagation(); scrubbing = true; seek.setPointerCapture(e.pointerId); paint(fracAt(e)); preview(fracAt(e)); showUI(); });
  seek.addEventListener('pointermove', e => {
    if (!scrubbing) { if (e.pointerType === 'mouse') preview(fracAt(e)); return; }
    const f = fracAt(e); paint(f); preview(f); timeEl.textContent = `${fmt(f * v.duration * 1000)} / ${fmt(v.duration * 1000)}`; showUI();
  });
  seek.addEventListener('pointerleave', () => { if (!scrubbing) hidePreview(); });
  seek.addEventListener('pointerup', e => { if (!scrubbing) return; scrubbing = false; hidePreview(); v.currentTime = fracAt(e) * (v.duration || 0); });
  }

  // ---- keyboard (computers, TV browsers): Space/K play, ←/→ ±10 s, ↑/↓ volume, M mute, F full screen,
  // Esc / Back closes an open window in one press, otherwise leaves the player
  const onKey = e => {
    if (PLAYER.el !== el) return removeEventListener('keydown', onKey);
    if (document.documentElement.classList.contains('fast-ctl')) return;   // the TV's controls drawn with Lightning have the keys
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    const k = e.key;
    if (k === 'Escape' || k === 'GoBack' || k === 'BrowserBack') {
      if ($('.sheet') || document.querySelector('.pop-bg')) { closeSheet(); closePop(); e.preventDefault(); return; }
      if (document.fullscreenElement) return;
      e.preventDefault(); closePlayer(); return;
    }
    if ($('.sheet')) return;
    if (k === ' ' || k === 'k' || k === 'MediaPlayPause') { e.preventDefault(); v.paused ? v.play() : v.pause(); showUI(); }
    else if (k === 'ArrowLeft' && !live) { e.preventDefault(); seekBy(-10); }
    else if (k === 'ArrowRight' && !live) { e.preventDefault(); seekBy(10); }
    else if ((k === 'ArrowLeft' || k === 'ChannelDown') && zap) { e.preventDefault(); zapBy(-1); }
    else if ((k === 'ArrowRight' || k === 'ChannelUp') && zap) { e.preventDefault(); zapBy(1); }
    else if (k === 'ArrowUp') { e.preventDefault(); v.volume = Math.min(1, v.volume + .1); v.muted = false; toast(`${T('Volume')} ${Math.round(v.volume * 100)}%`); }
    else if (k === 'ArrowDown') { e.preventDefault(); v.volume = Math.max(0, v.volume - .1); toast(`${T('Volume')} ${Math.round(v.volume * 100)}%`); }
    else if (k === 'm' || k === 'M') { v.muted = !v.muted; toast(v.muted ? 'Muted' : 'Sound on'); }
    else if (k === 'f' || k === 'F') $('#bfull', el).click();
    else showUI();
  };
  addEventListener('keydown', onKey);
  // a real mouse only: phones send a fake mousemove with every tap, which showed the controls just before the tap hid them
  el.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') showUI(); });

  // ---- The film's own sound: a copy with several languages often lists a dub first, so the original-language track
  // is turned on when the copy has one (Safari and the Samsung TV show the tracks; other browsers play the first)
  if (!live && r.id) v.addEventListener('loadedmetadata', () => setTimeout(async () => {
    const at = v.audioTracks; if (!at || at.length < 2 || PLAYER.el !== el) return;
    const d = await api.details(r.type === 'tv' ? 'tv' : 'movie', r.id).catch(() => null), want = d && d.original_language;
    if (!want || want === 'xx' || PLAYER.el !== el) return;
    const i = Array.from(at).findIndex(t => langIs(t.language, want));
    if (i >= 0 && !at[i].enabled) for (let j = 0; j < at.length; j++) at[j].enabled = j === i;
  }, 300), { once: true });

  // ---- Subtitles in your language, ready by themselves (Arabic by default — Settings → Subtitles)
  if (!live) v.addEventListener('loadedmetadata', () => setTimeout(autoSubs, 400), { once: true });
  async function autoSubs() {
    const pref = (S.subLang || 'ar').slice(0, 2).toLowerCase();
    const tt = Array.from(v.textTracks);
    const own = tt.findIndex(t => langIs(t.language, pref));
    if (own >= 0) { selectText(own); return; }
    // the file's own choice (many copies turn a Russian subtitle on) isn't yours: off, and only an English one comes
    // back when there is none in your language
    const fileEn = tt.findIndex(t => t.mode === 'showing' && langIs(t.language, 'en'));
    if (tt.some(t => t.mode === 'showing')) selectText(-1);
    const none = () => { if (fileEn >= 0 && PLAYER.el === el && !Array.from(v.textTracks).some(t => t.mode === 'showing')) selectText(fileEn); };
    if (!r.imdb) return none();
    const [all, lines] = await Promise.all([online(), filmLines()]);
    const file = subFileName(r.url), pick = PLAYER.el === el && await subPick(subRank(all.filter(x => langIs(x.lang, pref)), file), all, lines, file);
    if (PLAYER.el !== el) return;
    if (!pick) return none();
    await showCues(pick.cues, `${langName(pref) || pref} · ${T('auto')}`, pref, pick);
  }
  /** When the film's own subtitles have their lines (what the others are lined up with). */
  const filmLines = () => live || r.local || !/^http/.test(r.url) ? Promise.resolve([]) : MkvIndex.lines(r.url);
  /** Shows a subtitle's lines in time: by the film's own lines ([exact]), as other viewers fixed it on this file, or by its [fit]. */
  async function showCues(cues, label, lang, { fit, exact, sub } = {}) {
    const shared = exact ? null : await subSharedFix(subFileName(r.url), cues);
    if (PLAYER.el !== el) return;
    const tm = shared || fit?.timing;
    addTrack(subVtt(subShown(cues), tm || undefined), label, lang, { raw: cues, tm: tm || undefined, exact, url: sub?.url });
    if (shared || fit?.moved) setTimeout(() => toast(`${T(shared ? 'Subtitle timing fixed by other viewers' : 'Subtitles lined up with the video')} (${delayText(Math.round(tm.off))})`), 900);
  }

  // ---- tap / double-tap gestures
  let lastTap = 0, tapT, pointer = 'touch';
  el.addEventListener('pointerdown', e => { pointer = e.pointerType || 'mouse'; }, true);
  el.addEventListener('click', e => {
    if (e.target.closest('button, .p-seek, .sheet, .p-err, .mark-chip, .upnext, .notyet')) return;
    if (pointer === 'mouse') {
      // computers: a click plays / pauses (the mouse already shows the controls), a double-click goes full screen
      clearTimeout(tapT);
      if (e.detail >= 2) { fullScreen(); return; }
      tapT = setTimeout(() => { v.paused ? v.play() : v.pause(); showUI(); }, 220);
      return;
    }
    const now = Date.now();
    if (now - lastTap < 300) { clearTimeout(tapT); lastTap = 0; seekBy(e.clientX < innerWidth / 2 ? -10 : 10); return; }
    lastTap = now;
    tapT = setTimeout(() => { ui.classList.contains('off') ? showUI() : ui.classList.add('off'); }, 260);
  });
  function flash(s) {
    const f = document.createElement('div'); f.className = 'flash'; f.style[s < 0 ? 'left' : 'right'] = '64px';
    f.innerHTML = `${ic(s < 0 ? 'rew' : 'fwd')}${s < 0 ? '-' : '+'}10s`; el.appendChild(f); setTimeout(() => f.remove(), 700);
  }
  // Silent source (sound format this browser can't decode): after a few seconds of playing, switch to the next best
  // source automatically, from the same moment (only when Play straight away had alternatives)
  let soundChecked = false, learnt = false;
  v.addEventListener('timeupdate', () => {
    if (soundChecked || v.currentTime < 4 || v.muted) return;
    soundChecked = true;
    const silent = (typeof v.webkitAudioDecodedByteCount === 'number' && v.webkitAudioDecodedByteCount === 0) || v.mozHasAudio === false
      || (v.audioTracks && v.audioTracks.length === 0);
    if (!silent) { if (!learnt) { learnt = true; learnPlay(r.traits, true); } return; }   // picture and sound: this kind plays here
    learnPlay(r.traits, false);
    if (!r.alts?.length) return;
    const [next, ...rest] = r.alts;
    toast('This source had no sound in your browser — trying another');
    saveProgress();
    startPlayer(Object.assign({}, r, { url: next.url, addon: next.addon, traits: next.traits, alts: rest, resumeAt: v.currentTime }));
  });
  PLAYER.saveT = setInterval(saveProgress, 10000);
}
const LANG3 = { ar: ['ara'], en: ['eng'], fr: ['fre', 'fra'], es: ['spa'], de: ['ger', 'deu'], tr: ['tur'], it: ['ita'], pt: ['por', 'pob'], ru: ['rus'],
  fa: ['per', 'fas'], ur: ['urd'], hi: ['hin'], ko: ['kor'], ja: ['jpn'], zh: ['chi', 'zho'], nl: ['dut', 'nld'], id: ['ind'], ms: ['may', 'msa'] };
/** Is this track / subtitle language code (ar, ara, ar-SA, "Arabic"…) the language [p] (2 letters)? */
const langIs = (c, p) => { c = String(c || '').toLowerCase(); return !!c && (c === p || c.startsWith(p + '-') || c.startsWith(p + '_') || (LANG3[p] || []).includes(c.slice(0, 3)) || c === String(langName(p) || '').toLowerCase()); };
/** Live channel from an Xtream provider: what's on now and next (the provider's guide), refreshed every minute. */
const XT_GUIDE = new Map();   // url → { at, list }: a channel's next programmes, kept 3 minutes
/** An Xtream channel's programmes from now on (the provider's guide), or null when there's none / it can't be read. */
async function xtGuide(url) {
  const m = String(url).match(/^(https?:\/\/[^/]+)\/live\/([^/]+)\/([^/]+)\/(\d+)/);
  if (!m || (location.protocol === 'https:' && m[1].startsWith('http:'))) return null;   // browsers block http:// from a secure page
  const c = XT_GUIDE.get(url); if (c && Date.now() - c.at < 180000) return c.list;
  const b64 = x => { try { return decodeURIComponent(escape(atob(x))); } catch { return x || ''; } };
  const j = await getJSON(`${m[1]}/player_api.php?username=${m[2]}&password=${m[3]}&action=get_short_epg&stream_id=${m[4]}&limit=3`, 10000);
  const list = (j.epg_listings || []).map(o => ({ title: b64(o.title), start: (+o.start_timestamp || Date.parse(o.start) / 1000) * 1000, end: (+o.stop_timestamp || Date.parse(o.end) / 1000) * 1000 }))
    .filter(p => p.end > Date.now()).sort((a, b) => a.start - b.start);
  XT_GUIDE.set(url, { at: Date.now(), list }); if (XT_GUIDE.size > 400) XT_GUIDE.delete(XT_GUIDE.keys().next().value);
  return list;
}
async function liveGuide(url, el) {
  const hm = t => clockText(t);
  while (PLAYER.el === el) {
    try {
      const list = await xtGuide(url); if (!list) return;
      const now = list[0], next = list[1];
      if (PLAYER.el !== el || !now) return;
      $('#pmeta', el).textContent = `${now.title}  ·  ${hm(now.start)}–${hm(now.end)}`;
      $('#pnext', el).textContent = next ? `${T('Next')}  ${hm(next.start)}  ${next.title}` : '';
      const bar = $('#pprog', el); bar.hidden = false; bar.firstElementChild.style.width = Math.max(0, Math.min(1, (Date.now() - now.start) / (now.end - now.start))) * 100 + '%';
    } catch { return; }
    await new Promise(res => setTimeout(res, 60000));
  }
}
// Esc / a remote's Back closes the open window or pop-up in one press (the player handles its own)
addEventListener('keydown', e => {
  if (e.key !== 'Escape' && e.key !== 'GoBack' && e.key !== 'BrowserBack') return;
  const tf = document.querySelector('.trailer-full'); if (tf) { tf.querySelector('.tf-x')?.click(); e.preventDefault(); return; }
  if (PLAYER.el) return;
  if ($('.sheet')) { closeSheet(); e.preventDefault(); } else if (document.querySelector('.pop-bg')) { closePop(); e.preventDefault(); }
});
function pickFile(accept, cb) { const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.onchange = () => i.files[0] && cb(i.files[0]); i.click(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) saveProgress(); });
addEventListener('pagehide', saveProgress);

// ============================================================================ long-press menus, watched & PIN lock
const unlocked = new Set();
const lockKey = (t, id) => `${t}-${id}`;
async function pinHash(type, id, pin) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`lumio:${type}:${id}:${pin}`));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function refreshBadges(type, id) {
  const e = libEntry(type, id);
  document.querySelectorAll(`.poster[data-k="${type}-${id}"] .badges`).forEach(b => { b.innerHTML = badgesHTML(e); });
}
function closePop() { document.querySelectorAll('.pop-bg').forEach(x => x.remove()); }
/** Small centred window with a header and options (iOS-style context menu). */
/** An option's own colour (the hold windows, in the Settings style): blue sources, gold My List, teal watched… */
const OPT_TINT = { speed: '#7FB2FF', bookmark: '#FFC94D', bookmarkO: '#FFC94D', checkC: '#2EE6D6', lock: '#FFB547', unlock: '#FFB547', remove: '#FF5A5F',
  replay: '#A99CFF', info: '#A99CFF', play: '#2EE6D6' };
function popup(header, opts, { lead = false } = {}) {
  closePop();
  const bg = document.createElement('div'); bg.className = 'pop-bg';
  // with [lead]: the first option is the big Play under the header, the others one card of rows
  const first = lead ? opts[0] : null, rows = opts.map((o, i) => [o, i]).filter(([o]) => o !== first);
  const row = ([o, i], k) => `<button class="opt${o.danger ? ' danger' : ''}" data-i="${i}" style="animation-delay:${k * 40}ms;--oc:${o.c || OPT_TINT[o.icon] || 'var(--accent)'}"><span class="oi">${ic(o.icon)}</span><div>${esc(T(o.t))}${o.s ? `<small>${esc(T(o.s))}</small>` : ''}</div></button>`;
  bg.innerHTML = `<div class="pop${lead ? ' hold' : ''}" role="dialog">${header}${first ? `<button class="pop-play" data-i="0">${ic('play')}<b>${esc(T(first.t))}</b>${first.s ? `<small>${esc(T(first.s))}</small>` : ''}</button>` : ''}
    <div class="pop-opts">${rows.map(row).join('')}</div></div>`;
  bg.onclick = e => { if (e.target === bg) closePop(); };
  bg.querySelectorAll('.opt, .pop-play').forEach(b => b.onclick = () => { closePop(); opts[+b.dataset.i].fn(); });
  document.body.appendChild(bg);
}
/**
 * Haptics. Android (Chrome) uses the vibration motor directly. iPhone Safari has no vibrate(), but toggling a hidden
 * system switch gives the phone's own light "tick" (Safari 18+), so we use that and repeat it for success / errors.
 */
const haptic = (() => {
  let sw = null;
  const tick = () => {
    if (!sw) { const l = document.createElement('label'); l.setAttribute('aria-hidden', 'true'); l.style.cssText = 'position:fixed;left:-99px;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none';
      l.innerHTML = '<input type="checkbox" switch tabindex="-1">'; document.body.appendChild(l); sw = l; }
    sw.click();
  };
  const P = { tap: [10, 1], del: [6, 1], ok: [[14, 70, 22], 2], error: [[45, 55, 45, 55, 70], 3] };
  return kind => {
    const [pat, n] = P[kind] || P.tap;
    try { if (navigator.vibrate) { navigator.vibrate(pat); return; } } catch { }
    if (!/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent) || !('ontouchend' in document)) return;
    for (let i = 0; i < n; i++) setTimeout(tick, i * 110);
  };
})();
/** A small "are you sure?" card. Resolves true when confirmed. */
function askSure(title, msg, yes) {
  return new Promise(resolve => {
    closePop();
    const bg = document.createElement('div'); bg.className = 'pop-bg';
    bg.innerHTML = `<div class="pop sure" role="alertdialog"><h3>${T(title)}</h3><p class="dim">${T(msg)}</p>
      <div class="row-btns"><button class="btn tonal" data-a="0">${T('Cancel')}</button><button class="btn acc" data-a="1">${T(yes)}</button></div></div>`;
    document.body.appendChild(bg);
    const end = v => { bg.remove(); document.removeEventListener('keydown', key); resolve(v); };
    const key = e => { if (e.key === 'Escape') end(false); };
    document.addEventListener('keydown', key);
    bg.onclick = e => { const b = e.target.closest('[data-a]'); if (b) end(b.dataset.a === '1'); else if (e.target === bg) end(false); };
    $('[data-a="1"]', bg).focus();
  });
}
/**
 * Delete account: what goes, then type DELETE (Arabic: حذف) before "Delete forever" lights up. Resolves true to go on.
 */
function typedDelete() {
  return new Promise(resolve => {
    closePop();
    const word = T('DELETE');
    const bg = document.createElement('div'); bg.className = 'pop-bg';
    bg.innerHTML = `<div class="pop sure del-pop" role="alertdialog" aria-labelledby="del-h"><span class="del-ic">${ic('del')}</span><h3 id="del-h">${T('Delete your account?')}</h3>
      <p class="dim">${T("This erases everything below on every device, at once. It can't be undone.")}</p>
      <ul class="del-list">${['All profiles and their pictures', 'Your library, watch history and progress', 'Sources, playlists and settings'].map(x => `<li>${ic('close')}${T(x)}</li>`).join('')}</ul>
      <label class="del-lbl" for="del-in">${T('To confirm, type')} <b>${esc(word)}</b></label>
      <input class="field" id="del-in" autocomplete="off" autocapitalize="characters" spellcheck="false">
      <div class="row-btns"><button class="btn tonal" data-a="0">${T('Cancel')}</button><button class="btn del-go" data-a="1" disabled>${ic('del')}${T('Delete forever')}</button></div>
      <small class="dim del-note">${T("Lumio checks it's really you before anything is deleted.")}</small></div>`;
    document.body.appendChild(bg);
    const inp = $('#del-in', bg), go = $('.del-go', bg);
    const ok = () => inp.value.trim().toUpperCase() === word.toUpperCase();
    inp.oninput = () => { go.disabled = !ok(); bg.querySelector('.del-pop').classList.toggle('ready', ok()); };
    const end = v => { bg.remove(); document.removeEventListener('keydown', key); resolve(v); };
    const key = e => { if (e.key === 'Escape') end(false); if (e.key === 'Enter' && ok() && document.activeElement === inp) end(true); };
    document.addEventListener('keydown', key);
    bg.onclick = e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) end(b.dataset.a === '1'); else if (e.target === bg) end(false); };
    inp.focus();
  });
}
/** 4-digit PIN pad. setNew → enter + confirm, resolves with the PIN; otherwise resolves true once `check(pin)` passes. */
function pinPad({ title, setNew, check, poster = null, avatar = '' }) {
  return new Promise(resolve => {
    closePop();
    // As in the apps: on a phone a sheet from the bottom (every key under your thumb), on a big screen a compact card;
    // Cancel sits in the keypad's free corner. Digits, Backspace and Esc work from a keyboard too.
    const bg = document.createElement('div'); bg.className = 'pop-bg pin-bg';
    let pin = '', first = null;
    // as in the apps: what you're locking or opening with an amber lock badge, a heading in the serif, amber dots
    // (red when it's wrong), two steps when choosing a PIN, and round keys
    const head = () => T(setNew ? (first == null ? 'Choose a PIN' : 'Once more') : 'Enter PIN');
    const sub = () => setNew && first != null ? T('Type the same 4 digits') : setNew ? `${T('To lock')} ${title || ''}` : (title || '');
    const pic = poster || (title && (LIB || []).find(x => x && x.title === title && x.poster)?.poster);
    const art = avatar || (pic ? `<img src="${IMG}w154${esc(pic)}" alt="">` : '<span class="pin-blank"></span>');
    bg.innerHTML = `<div class="pop pin" role="dialog" aria-modal="true" aria-labelledby="pinh"><i class="pin-grab" aria-hidden="true"></i><div class="pin-art">${art}<i class="pin-badge">${ic('lock')}</i></div>
      <h3 id="pinh">${head()}</h3><small class="dim" id="psub">${esc(sub())}</small>
      <div class="dots4" id="dots" aria-hidden="true">${'<i></i>'.repeat(4)}</div>${setNew ? '<div class="pin-steps" id="psteps"><i class="on"></i><i></i></div>' : ''}<div class="pin-err" id="perr" role="status">&nbsp;</div>
      <div class="pad">${['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(k => `<button data-k="${k}">${k}</button>`).join('')}
        <button class="pk-plain pk-cancel" id="pcancel">${T('Cancel')}</button><button data-k="0">0</button><button class="pk-plain" data-k="del" aria-label="${T('Delete')}">${ic('backspace')}</button></div></div>`;
    document.body.appendChild(bg);
    const dots = bg.querySelectorAll('#dots i'), err = $('#perr', bg);
    const paint = () => dots.forEach((d, i) => d.classList.toggle('on', i < pin.length));
    const done = v => { if (v) haptic('ok'); bg.remove(); document.removeEventListener('keydown', onKey); resolve(v); };
    const fail = m => { err.textContent = T(m); const box = $('.pop', bg); box.classList.add('wrong'); dots.forEach(d => d.classList.add('on'));
      setTimeout(() => { box.classList.remove('wrong'); pin = ''; paint(); }, 650); box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); haptic('error'); };
    const complete = async () => {
      if (setNew) {
        const step = () => { $('#pinh', bg).textContent = head(); $('#psub', bg).textContent = sub(); bg.querySelectorAll('#psteps i').forEach((x, i) => x.classList.toggle('on', i === (first == null ? 0 : 1))); };
        if (first == null) { first = pin; pin = ''; paint(); step(); err.innerHTML = '&nbsp;'; }
        else if (first === pin) done(pin);
        else { first = null; step(); fail("PINs don't match. Try again."); }
      } else if (await check(pin)) done(true); else fail('Wrong PIN');
    };
    const press = k => { if (k === 'del') { if (pin) haptic('del'); pin = pin.slice(0, -1); paint(); return; } if (pin.length < 4) { haptic('tap'); pin += k; paint(); if (pin.length === 4) setTimeout(complete, 120); } };
    bg.querySelectorAll('.pad button').forEach(b => b.onclick = () => press(b.dataset.k));
    const onKey = e => { if (/^\d$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('del'); else if (e.key === 'Escape') done(null); };
    document.addEventListener('keydown', onKey);
    $('#pcancel', bg).onclick = () => done(null);
    bg.addEventListener('click', e => { if (e.target === bg) done(null); });   // tap outside: like Cancel
    $('.pad button[data-k="1"]', bg).focus({ preventScroll: true });
  });
}
const verifyPin = (type, id, title) => pinPad({ title, poster: libEntry(type, id)?.poster, check: async p => (await pinHash(type, id, p)) === libEntry(type, id)?.pin });
async function unlockThen(type, id, title, fn) {
  const e = libEntry(type, id);
  if (!e?.pin || unlocked.has(lockKey(type, id))) return fn();
  if (await verifyPin(type, id, title)) { unlocked.add(lockKey(type, id)); fn(); }
}
/** Locked titles show this instead of their page until the PIN is entered. */
async function lockGate(type, id, token) {
  const e = libEntry(type, id);
  if (!e?.pin || unlocked.has(lockKey(type, id))) return false;
  view.innerHTML = `<a class="icon-btn back" href="#" data-act="back" aria-label="${T('Back')}">${ic('back')}</a>
    <div class="msg" style="min-height:70dvh;align-content:center"><div class="pin-ic big">${ic('lock')}</div><h3>${T('This title is locked')}</h3><p>${T('Enter the 4-digit PIN to open it')}</p>
    <button class="btn acc" id="gpin">${T('Enter PIN')}</button></div>`;
  const ask = async () => { if (await verifyPin(type, id, e.title)) { unlocked.add(lockKey(type, id)); if (token === routeToken) route(); } };
  $('#gpin').onclick = ask; ask();
  return true;
}
function playEntry(e, fromStart) {
  if (fromStart) updateLib(e.type, e.id, cur => Object.assign(cur, { pos: 0 }));
  // resuming: the same copy (its scenes line up); starting over on the Samsung TV: the best copy now (a copy picked by hand
  // once, or one that froze, isn't kept for the next watch)
  if (e.url && !e.url.startsWith('blob:') && !(fromStart && window.LumioTV)) startPlayer({ url: e.url, title: e.title, subtitle: e.season != null ? `S${e.season} • E${e.episode}` : '', type: e.type, id: e.id, imdb: e.imdb, season: e.season, episode: e.episode, poster: e.poster, backdrop: e.backdrop, addon: e.addon });
  else quickPlay(e.type, e.id, e.season, e.episode);   // e.g. a new episode: the best stream straight away
}
function openPosterMenu(p) {
  if (document.querySelector('.pop-bg, .lift-bg')) return;
  const type = p.dataset.type, id = +p.dataset.id, title = p.dataset.title, poster = p.dataset.poster, cont = p.dataset.cont === '1', from = p.dataset.from || '';
  const e = libEntry(type, id);
  const what = [T(type === 'tv' ? 'Series' : 'Movie'), p.dataset.year].filter(Boolean).join(' · ');
  const header = `<div class="pop-head">${poster ? `<img src="${IMG}w154${esc(poster)}" alt="">` : '<span class="ph"></span>'}<div><b class="pop-name">${esc(title)}</b><small class="dim">${esc(what)}</small>${scoreSlot(type, id, 'pop-sc')}</div></div>`;
  const base = cur => cur || { type, id, title, poster, pos: 0, dur: 0 };
  let opts;
  // the poster crumbles away; an emptied day of Coming up loses its heading too
  const leave = () => dissolve(p, () => { const g = p.parentElement; p.remove(); if (g && !g.querySelector('.poster') && from === 'upcoming') { g.parentElement?.previousElementSibling?.remove(); g.parentElement?.remove(); } });
  if (from === 'upcoming') {
    opts = [
      { icon: 'info', t: 'Open', fn: () => { location.hash = `#/details/${type}/${id}`; } },
      { icon: 'remove', t: 'Remove from Coming up', fn: () => { updateLib(type, id, cur => Object.assign(base(cur), { noUp: true })); leave(); toast('Removed from Coming up'); } },
    ];
    return popup(header, opts);
  }
  if (cont && e) {
    // kept, cleared and newer — a deleted one came back from other devices' copy
    const clearCont = () => updateLib(type, id, cur => Object.assign(cur, { pos: 0, dur: 0, next: false }));
    const conts = () => document.querySelectorAll(`.poster[data-cont="1"][data-k="${type}-${id}"]`);
    const dropPoster = x => { const r = x.parentElement; x.remove(); if (r && !r.querySelector('.poster')) { r.previousElementSibling?.remove(); r.remove(); } };
    opts = [
      { icon: 'play', t: 'Continue watching', s: e.season != null ? `S${e.season} • E${e.episode}` : '', fn: () => unlockThen(type, id, title, () => playEntry(libEntry(type, id), false)) },
      { icon: 'replay', t: 'Play from beginning', fn: () => unlockThen(type, id, title, () => playEntry(libEntry(type, id), true)) },
      { icon: 'speed', t: 'Play manually', s: 'Choose the source yourself', fn: () => unlockThen(type, id, title, () => { location.hash = `#/streams/${type}/${id}/${e.season ?? (type === 'tv' ? 1 : '-')}/${e.episode ?? (type === 'tv' ? 1 : '-')}`; }) },
      // a locked title asks for its PIN first and then crumbles in the row; otherwise it crumbles in the lifted menu
      e.pin && !unlocked.has(lockKey(type, id))
        ? { icon: 'remove', t: 'Remove from Continue Watching', danger: true, fn: () => unlockThen(type, id, title, () => { const was = snap(type, id); clearCont(); conts().forEach(x => dissolve(x, () => dropPoster(x))); undoToast('Removed from Continue Watching', type, id, was); }) }
        : { icon: 'remove', t: 'Remove from Continue Watching', danger: true, crumble: true, fn: () => { const was = snap(type, id); clearCont(); conts().forEach(dropPoster); undoToast('Removed from Continue Watching', type, id, was); } },
      e.pin
        ? { icon: 'unlock', t: 'Unlock this title', fn: async () => { if (await verifyPin(type, id, title)) { updateLib(type, id, cur => { delete cur.pin; return cur; }); unlocked.delete(lockKey(type, id)); refreshBadges(type, id); toast('Title unlocked'); } } }
        : { icon: 'lock', t: 'Lock this title', s: 'Needs your 4-digit PIN to open', fn: async () => { const pin = await pinPad({ title, setNew: true, poster }); if (!pin) return; const h = await pinHash(type, id, pin); updateLib(type, id, cur => Object.assign(base(cur), { pin: h })); refreshBadges(type, id); toast('Title locked'); } },
    ];
    return liftMenu(p, e, opts);
  } else {
    const inLib = !!(e && e.watch), watched = !!(e && e.watched);
    const s0 = type === 'tv' ? (e?.season || 1) : null, e0 = type === 'tv' ? (e?.episode || 1) : null;
    opts = [
      { icon: 'play', t: 'Play', s: type === 'tv' ? `S${s0} • E${e0}` : '', fn: () => unlockThen(type, id, title, () => quickPlay(type, id, s0, e0)) },
      { icon: 'speed', t: 'Play manually', s: 'Choose the source yourself', fn: () => unlockThen(type, id, title, () => { location.hash = `#/streams/${type}/${id}/${s0 ?? '-'}/${e0 ?? '-'}`; }) },
      { icon: inLib ? 'bookmark' : 'bookmarkO', t: inLib ? 'Remove from My List' : 'Add to My List', fn: () => { if (!inLib) flyTo(p, '★', '#FFC94D'); const was = snap(type, id); updateLib(type, id, cur => Object.assign(base(cur), inLib ? { watch: false } : { watch: true, noUp: false })); if (inLib) { if (!from && (/^#\/library\/watchlist$/.test(location.hash) || p.closest('.lib-grid'))) leave(); undoToast('Removed from My List', type, id, was); } else toast('Added to My List'); } },
      { icon: 'checkC', t: watched ? 'Mark as unwatched' : 'Mark as watched', fn: () => { updateLib(type, id, cur => Object.assign(base(cur), { watched: !watched })); refreshBadges(type, id); toast(watched ? 'Marked as unwatched' : 'Marked as watched'); } },
      e && e.pin
        ? { icon: 'unlock', t: 'Unlock this title', fn: async () => { if (await verifyPin(type, id, title)) { updateLib(type, id, cur => { delete cur.pin; return cur; }); unlocked.delete(lockKey(type, id)); refreshBadges(type, id); toast('Title unlocked'); } } }
        : { icon: 'lock', t: 'Lock this title', s: 'Needs your 4-digit PIN to open', fn: async () => { const pin = await pinPad({ title, setNew: true, poster }); if (!pin) return; const h = await pinHash(type, id, pin); updateLib(type, id, cur => Object.assign(base(cur), { pin: h })); refreshBadges(type, id); toast('Title locked'); } },
    ];
    // Library → History: out of History (and Continue Watching); My List, ticks and locks stay — same as the apps
    if (from === 'history' && e) opts.push({ icon: 'remove', t: 'Remove from History', fn: () => unlockThen(type, id, title, () => {
      const was = snap(type, id); updateLib(type, id, cur => Object.assign(cur, { pos: 0, dur: 0, newEp: false, next: false })); leave(); undoToast('Removed from History', type, id, was);
    }) });
  }
  popup(header, opts, { lead: true });
}
// Touch & hold on any poster (iPhone / Android), right-click on desktop
let lpTimer = null, lpFired = false, lpXY = null;
document.addEventListener('touchstart', e => {
  const p = e.target.closest('.poster'); if (!p) return;
  lpFired = false; const t = e.touches[0]; lpXY = [t.clientX, t.clientY];
  clearTimeout(lpTimer); lpTimer = setTimeout(() => { lpFired = true; haptic('tap'); p.classList.add('pressed'); setTimeout(() => p.classList.remove('pressed'), 250); openPosterMenu(p); }, 480);
}, { passive: true });
document.addEventListener('touchmove', e => { if (!lpXY) return; const t = e.touches[0]; if (Math.hypot(t.clientX - lpXY[0], t.clientY - lpXY[1]) > 10) clearTimeout(lpTimer); }, { passive: true });
['touchend', 'touchcancel'].forEach(ev => document.addEventListener(ev, () => clearTimeout(lpTimer), { passive: true }));
document.addEventListener('click', e => { if (lpFired && e.target.closest('.poster')) { e.preventDefault(); e.stopPropagation(); lpFired = false; } }, true);
document.addEventListener('contextmenu', e => { const p = e.target.closest('.poster'); if (p) { e.preventDefault(); openPosterMenu(p); } });

// ============================================================================ sign-in, profiles & avatars
const AVATARS_ANIMATED = [
  ['a:rocket', '🚀', '#3A2D8F', '#120B3D', 'fly'], ['a:unicorn', '🦄', '#E66BD1', '#5B1E7A', 'bounce'], ['a:fire', '🔥', '#FF7A1A', '#5C1300', 'flicker'],
  ['a:alien', '👾', '#27C281', '#06402A', 'wobble'], ['a:dragon', '🐉', '#2F9E44', '#0D3316', 'sway'], ['a:butterfly', '🦋', '#3BA7FF', '#0B2F5C', 'flutter'],
  ['a:dino', '🦖', '#6B8E23', '#23300A', 'stomp'], ['a:star', '⭐', '#F5B700', '#5C4400', 'spin'], ['a:popcorn', '🍿', '#E63946', '#5C0A12', 'pop'],
  ['a:planet', '🪐', '#8E7CFF', '#221A5C', 'orbit'], ['a:whale', '🐳', '#1A8FE3', '#07304F', 'float'], ['a:wave', '👋', '#FFB86B', '#5C3300', 'wave'],
  ['a:ghost', '👻', '#6C63FF', '#1B1747', 'float'], ['a:clapper', '🎬', '#4A4E69', '#101222', 'wobble'],
];
const AVATARS_CLASSIC = [
  ['s:fox', '🦊', '#FF8C42', '#7A2E00'], ['s:panda', '🐼', '#9AA5B1', '#2B3138'], ['s:tiger', '🐯', '#FFA62B', '#6B3A00'], ['s:lion', '🦁', '#E9B949', '#5E4100'],
  ['s:frog', '🐸', '#52B788', '#143D28'], ['s:penguin', '🐧', '#4D96FF', '#0E2A57'], ['s:koala', '🐨', '#A0A0B0', '#33333F'], ['s:octopus', '🐙', '#FF6B9A', '#5C0F2E'],
  ['s:cat', '🐱', '#F4A261', '#5E2F0D'], ['s:dog', '🐶', '#D4A373', '#4A2F14'], ['s:robot', '🤖', '#00BBF9', '#003A52'], ['s:astronaut', '🧑‍🚀', '#5E60CE', '#1A1B4B'],
  ['s:ninja', '🥷', '#495057', '#121416'], ['s:wizard', '🧙', '#7209B7', '#22033A'], ['s:crown', '👑', '#FFC300', '#5C4600'], ['s:heart', '💜', '#B5179E', '#3D0636'],
];
/** Lumio avatars: drawn pictures that move (av/<name>.svg), in five sets; av/<name>-s.png is a still for the pickers. */
const AV_SETS = [
  ['Kuwait', ['kuwait-towers', 'al-hamra', 'dhow', 'falcon', 'dallah', 'gargeean', 'liberation-tower', 'camel']],
  ['Cozy', ['cocoa', 'cat-nap', 'reading-nook', 'snow-window', 'blanket-fort', 'knitting', 'fireplace', 'rainy-window']],
  ['Cinema', ['popcorn', 'golden-ticket', 'clapper', 'projector', 'red-seats', '3d-glasses', 'film-reel', 'marquee']],
  ['Heroes', ['lightning', 'fire', 'ice', 'cosmic', 'nature', 'shadow', 'speedster', 'tech']],
  ['Premium', ['misbaha', 'pearls', 'oud', 'supercar', 'perfume', 'gold-falcon', 'yacht', 'private-jet']],
];
const AVATARS_LUMIO = AV_SETS.flatMap(([, l]) => l.map(n => 'l:' + n));
const AV_LUMIO = new Set(AVATARS_LUMIO);
/** Picture file of a Lumio avatar: svg (moving), png (still) or s (small still); null for other avatars. */
const avatarSrc = (id, kind = 'svg') => AV_LUMIO.has(id) ? `${SITE_BASE}av/${id.slice(2)}${kind === 's' ? '-s.png' : '.' + kind}` : null;
const AVATAR_MAP = Object.fromEntries([...AVATARS_ANIMATED, ...AVATARS_CLASSIC].map(a => [a[0], a]));
/** A profile picture: its own link, a Lumio avatar (still = no motion), or one of the older emoji avatars. */
function avatarHTML(id, url, size = 96, still = false) {
  const r = Math.round(size * .24);
  if (url) return `<span class="av" style="width:${size}px;height:${size}px;border-radius:${r}px"><img src="${esc(url)}" alt=""></span>`;
  const src = avatarSrc(id, still ? (size <= 64 ? 's' : 'png') : 'svg');
  if (src) return `<span class="av av-l" style="width:${size}px;height:${size}px;border-radius:${r}px"><img src="${src}" alt="" width="${size}" height="${size}" decoding="async"></span>`;
  const [, emoji, c1, c2, motion] = AVATAR_MAP[id] || AVATARS_ANIMATED[0];
  return `<span class="av ${motion ? 'av-anim m-' + motion : ''}" style="width:${size}px;height:${size}px;border-radius:${r}px;--c1:${c1};--c2:${c2};font-size:${Math.round(size * .52)}px"><i>${emoji}</i></span>`;
}
const profilePinHash = async (id, pin) => {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`lumio:profile:${id}:${pin}`));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
};
let PROFILE_CHOSEN = false;
/** Lumio's mark, the same as the apps: the icon (in your icon colour) and the name in the startup animation's serif, side by side. */
function lumioLogo() { return `<div class="logo-row"><img class="lmark" src="${iconURL((typeof S !== 'undefined' && S && S.iconColor) || 'midnight', 128)}" alt=""><b class="lword">LUMIO</b></div>`; }

// ---- sign in / create account (same account as the apps): artwork, the logo, and the ways in at the bottom
/* sign-in helpers: begin */
/** Base64url without padding (PKCE). */
const b64url = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
/** A one-time secret for Google / Apple sign-in (PKCE): 64 url-safe characters. */
function pkceVerifier() { const a = new Uint8Array(48); crypto.getRandomValues(a); return b64url(a.buffer); }
/** What's sent to Google / Apple instead of the secret: its SHA-256, base64url. */
async function pkceChallenge(v) { return b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))); }
/** The ways in this Lumio server offers, besides email: Apple and Google once they're switched on in Supabase. */
function providersFrom(settings) { const x = (settings && settings.external) || {}; return ['apple', 'google'].filter(p => x[p] === true); }
/** Which buttons to show, in order, and which carries the "Last used" badge. */
function signInButtons(providers, last) {
  return [...providers, 'email'].map(m => ({ method: m, last: m === last }));
}
/* sign-in helpers: end */
const SIGN_IN_ICONS = {
  apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.37 12.47c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.31-3.5zM14.2 6.03c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.64-1.05 1.67-.92 2.66.97.08 1.96-.49 2.56-1.21z"/></svg>',
  google: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.09 3.57-5.16 3.57-8.81z"/><path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.9l-3.87-3.01c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.95H1.27v3.11A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.6h-4a12 12 0 0 0 0 10.8l4-3.11z"/><path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.43-3.43A11.97 11.97 0 0 0 12 0 12 12 0 0 0 1.27 6.6l4 3.11C6.22 6.88 8.87 4.77 12 4.77z"/></svg>',
};
const SIGN_IN_LABEL = { apple: 'Continue with Apple', google: 'Continue with Google', email: 'Continue with email' };
let PROVIDERS = raw.get('lumio.providers', null);
async function loadProviders() {
  try {
    const r = await fetch(`${SB_URL}/auth/v1/settings`, { headers: { apikey: SB_KEY }, cache: 'no-store' });
    if (r.ok) { PROVIDERS = providersFrom(await r.json()); raw.set('lumio.providers', PROVIDERS); }
  } catch { /* offline: last known */ }
  return PROVIDERS || [];
}
const lastSignIn = () => raw.get('lumio.lastSignIn', null);
const rememberSignIn = m => raw.set('lumio.lastSignIn', m);
/** Google / Apple: off to their page; they send you back here with a one-time code (see oauthReturn). */
async function startProviderSignIn(provider, extra = {}) {
  const v = pkceVerifier();
  sessionStorage.setItem('lumio.oauth', JSON.stringify(Object.assign({ v, provider, hash: location.hash || '#/home' }, extra)));
  const back = location.origin + location.pathname;
  location.href = `${SB_URL}/auth/v1/authorize?provider=${provider}&redirect_to=${encodeURIComponent(back)}&code_challenge=${await pkceChallenge(v)}&code_challenge_method=s256`;
}
/** Back from Google / Apple: the one-time code in the address (taken out at once) → { code | error, state }. */
function oauthReturn() {
  let st = null; try { st = JSON.parse(sessionStorage.getItem('lumio.oauth') || 'null'); } catch { /* none */ }
  const q = new URLSearchParams(location.search), h = new URLSearchParams((location.hash || '').replace(/^#\/?/, ''));
  const code = q.get('code'), error = q.get('error_description') || q.get('error') || (st && (h.get('error_description') || h.get('error')));
  if (!code && !error) return null;
  sessionStorage.removeItem('lumio.oauth');
  history.replaceState(null, '', location.pathname + ((st && st.hash) || '#/home'));
  return { code, error: error ? String(error).replace(/\+/g, ' ') : null, st };
}
/** Swap the one-time code for a session. */
async function finishProviderSignIn(ret) {
  if (ret.error) throw new Error(ret.error);
  if (!ret.st || !ret.st.v) throw new Error('That sign-in expired. Try again.');
  return authCall('token?grant_type=pkce', { auth_code: ret.code, code_verifier: ret.st.v });
}

/**
 * The sign-in screen: real artwork across the top, then the logo and the ways in near your thumb, the policy links at
 * the very bottom. `methods` draws the buttons; `extra` goes above them (the TV code on the TV page).
 */
function signInShell() {
  renderNav(null); view.innerHTML = ''; document.querySelectorAll('.welcome').forEach(x => x.remove());
  const w = document.createElement('div'); w.className = 'welcome signin';
  w.innerHTML = `<div class="shero" id="shero"></div><div class="sshade"></div>
    <div class="sbottom"><div class="sbrand">${lumioLogo()}</div><div class="sbody"></div>
      <div class="sfoot"><button data-doc="privacy">${T('Privacy policy')}</button><button data-doc="terms">${T('Terms of service')}</button>
        <button class="slang">${S.lang === 'ar' ? 'English' : 'العربية'}</button></div></div>`;
  document.body.appendChild(w);
  w.querySelectorAll('.sfoot [data-doc]').forEach(b => b.onclick = () => docSheet(b.dataset.doc));
  heroArt($('#shero', w));
  return w;
}
/**
 * Trending artwork, one at a time, slowly drifting and cross-fading (still for reduced motion): the poster where the
 * space is tall (a phone held upright: it fits with almost nothing cut off), the wide backdrop elsewhere.
 */
async function heroArt(el) {
  let list = [];
  try { list = (await api.trending('all', 'week')).filter(x => x.backdrop_path && x.poster_path).slice(0, 6); } catch { return; }
  if (!list.length || !el.isConnected) return;
  const tall = el.clientHeight > el.clientWidth;
  el.classList.toggle('tall', tall);
  el.innerHTML = list.map((x, i) => `<img src="${IMG}${tall ? 'w780' + esc(x.poster_path) : 'w1280' + esc(x.backdrop_path)}" alt="" class="${i ? '' : 'on'}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`).join('');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || list.length < 2) return;
  let i = 0;
  const t = setInterval(() => {
    if (!el.isConnected) return clearInterval(t);
    const imgs = el.querySelectorAll('img'); imgs[i].classList.remove('on'); i = (i + 1) % imgs.length; imgs[i].classList.add('on');
  }, 7000);
}
/** The buttons: Apple and Google (when switched on), then email; the one you used last time wears a badge. */
function methodButtons(providers) {
  return signInButtons(providers, lastSignIn()).map(b => `<button class="sbtn ${b.method === 'email' ? 'dark' : 'light'}" data-method="${b.method}">
    ${SIGN_IN_ICONS[b.method] || ''}<span>${T(SIGN_IN_LABEL[b.method])}</span>${b.last ? `<em class="slast">${T('Last used')}</em>` : ''}</button>`).join('');
}
/** Email and password: sign in, or make an account with the same two fields (no tabs). `go(mode, email, pw)` does it. */
function emailForm(w, { onBack, go, forgot = true, prefill = '' }) {
  const body = $('.sbody', w);
  body.innerHTML = `<form class="sform" novalidate>
      <input class="field" id="se" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="${T('Email')}" aria-label="${T('Email')}" value="${esc(prefill)}">
      <div class="pw"><input class="field" id="sp" type="password" autocomplete="current-password" placeholder="${T('Password')}" aria-label="${T('Password')}"><button type="button" id="sshow" aria-label="Show password">${ic('eyeOff')}</button></div>
      <div class="werr" id="serr" role="status"></div>
      <button class="sbtn light" type="submit" data-mode="in">${T('Sign in')}</button>
      <button class="sbtn dark" type="button" data-mode="up">${T('Create account')}</button>
      <div class="srow"><button type="button" class="linkbtn" id="sback">${ic('back')}${T('Other ways')}</button>${forgot ? `<button type="button" class="linkbtn" id="sforgot">${T('Forgot password?')}</button>` : ''}</div>
    </form>`;
  const err = $('#serr', w), email = $('#se', w), pw = $('#sp', w), form = $('.sform', w);
  const say = (m, ok) => { err.textContent = T(m); err.style.color = ok ? '#B5D46B' : '#FF6B6B'; if (!ok) { form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); } };
  (email.value ? pw : email).focus();
  $('#sshow', w).onclick = () => { pw.type = pw.type === 'password' ? 'text' : 'password'; };
  $('#sback', w).onclick = onBack;
  $('#sforgot', w)?.addEventListener('click', async () => {
    if (!validEmail(email.value)) return say('Enter your email above, then tap “Forgot password?”');
    try { await authCall('recover?redirect_to=' + encodeURIComponent(location.origin + location.pathname), { email: normEmail(email.value) }); say('Password reset email sent', true); } catch (e) { say(e.message); }
  });
  const submit = async mode => {
    if (!validEmail(email.value)) return say('Enter a valid email address');
    if (pw.value.length < 8) return say('Password must be at least 8 characters');
    const btn = form.querySelector(`[data-mode="${mode}"]`), label = btn.innerHTML;
    form.querySelectorAll('.sbtn').forEach(b => b.disabled = true); btn.innerHTML = '<span class="mini-spin"></span>';
    try { const msg = await go(mode, normEmail(email.value), pw.value); if (msg) say(msg, true); }
    catch (ex) { say(ex.message || 'Network error'); }
    if (btn.isConnected) { form.querySelectorAll('.sbtn').forEach(b => b.disabled = false); btn.innerHTML = label; }
  };
  form.onsubmit = e => { e.preventDefault(); submit('in'); };
  form.querySelector('[data-mode="up"]').onclick = () => submit('up');
}
/** Sign in or create an account with email + password → the session (or null when the email must be confirmed first). */
async function emailSession(mode, email, pw) {
  if (mode === 'up') raw.set('lumio.madeHere', email);   // its "confirm your email" link needs no question here
  const j = mode === 'up' ? await authCall('signup?redirect_to=' + encodeURIComponent(location.origin + location.pathname), { email, password: pw })
                          : await authCall('token?grant_type=password', { email, password: pw });
  return j.access_token ? j : null;
}

async function loginView() {
  if (window.LumioTV) return LumioTV.signIn();   // the Samsung TV app: QR code sign-in, like Lumio on Android TV
  const w = signInShell();
  w.querySelector('.slang').onclick = () => { const l = S.lang === 'ar' ? 'en' : 'ar'; raw.set('lumio.deviceLang', l); S.lang = l; applyLang(); loginView(); };
  const signedIn = async (j, method) => { saveSession(j); rememberSignIn(method); await afterSignIn(); w.remove(); };
  const methods = providers => {
    const body = $('.sbody', w); body.innerHTML = `<div class="smethods">${methodButtons(providers)}</div>`;
    body.querySelectorAll('[data-method]').forEach(b => b.onclick = () => {
      if (b.dataset.method !== 'email') return startProviderSignIn(b.dataset.method);
      emailForm(w, {
        onBack: () => methods(PROVIDERS || []),
        go: async (mode, email, pw) => {
          const j = await emailSession(mode, email, pw);
          if (!j) return 'Account created. Check your email to confirm it, then sign in.';
          await signedIn(j, 'email');
        },
      });
    });
  };
  methods(PROVIDERS || []);
  loadProviders().then(p => { if (w.isConnected && $('.smethods', w)) methods(p); });
  return { w, signedIn };
}
/** Back from Google / Apple on this website: finish signing in (or the TV page's sign-in). */
async function oauthSignIn(ret) {
  if (ret.st && ret.st.tv) return tvLinkView(ret);
  const { w, signedIn } = await loginView();
  try { await signedIn(await finishProviderSignIn(ret), ret.st.provider); }
  catch (e) { const b = $('.sbody', w); if (b) b.insertAdjacentHTML('afterbegin', `<div class="werr" style="color:#FF6B6B">${esc(T(e.message || 'Network error'))}</div>`); }
}

// ---- Sign in a TV (page opened by scanning the QR code on Lumio TV): the same screen, with the TV's code above the buttons
function tvLinkView(ret) {
  const clean = v => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  const pretty = c => c.length > 4 ? c.slice(0, 4) + '-' + c.slice(4) : c;
  let code = clean((ret && ret.st && ret.st.tv) || new URLSearchParams(location.hash.split('?')[1] || '').get('c'));
  const w = signInShell();
  w.querySelector('.slang').onclick = () => { const l = S.lang === 'ar' ? 'en' : 'ar'; raw.set('lumio.deviceLang', l); S.lang = l; applyLang(); location.hash = '#/tv?c=' + code; tvLinkView(); };
  const body = () => $('.sbody', w);
  const done = () => {
    body().innerHTML = `<div class="sdone">${ic('check')}<b>${T('Your TV is signed in')}</b><span>${T('You can close this page. Lumio on your TV opens in a moment.')}</span></div>
      <button class="sbtn dark" id="thome">${T('Open Lumio here')}</button>`;
    $('#thome', w).onclick = () => { location.hash = '#/home'; location.reload(); };
  };
  // A sign-in just for the TV: its session goes to the TV, this page's own sign-in is left alone
  const link = async j => {
    const r = await fetch(`${SB_URL}/rest/v1/rpc/link_tv`, { method: 'POST',
      headers: { apikey: SB_KEY, Authorization: 'Bearer ' + j.access_token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_code: code, p_refresh: j.refresh_token }) });
    if (r.status === 404) throw new Error("QR sign-in isn't set up on the server yet");
    if (!r.ok) throw new Error('Network error');
    if ((await r.json()) !== true) throw new Error('That code expired or is wrong. Check the TV and try again.');
    done();
  };
  const methods = (providers, problem) => {
    body().innerHTML = `<input class="field tvcode" id="tc" maxlength="9" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="${T('TV code')}" aria-label="${T('TV code')}" value="${pretty(code)}">
      <div class="werr" id="terr" role="status">${problem ? esc(T(problem)) : ''}</div><div class="smethods">${methodButtons(providers)}</div>`;
    const tc = $('#tc', w), err = $('#terr', w);
    tc.oninput = () => { code = clean(tc.value); tc.value = pretty(code); };
    if (code.length !== 8) tc.focus();
    body().querySelectorAll('[data-method]').forEach(b => b.onclick = () => {
      code = clean(tc.value);
      if (code.length !== 8) { err.style.color = '#FF6B6B'; err.textContent = T('Enter the 8-character code from your TV'); return tc.focus(); }
      if (b.dataset.method !== 'email') return startProviderSignIn(b.dataset.method, { tv: code });
      emailForm(w, { forgot: false, prefill: (SESSION && SESSION.email) || '', onBack: () => methods(PROVIDERS || []),
        go: async (mode, email, pw) => {
          const j = await emailSession(mode, email, pw);
          if (!j) return 'Account created. Check your email to confirm it, then sign in.';
          rememberSignIn('email'); await link(j);
        } });
    });
  };
  if (ret) {
    body().innerHTML = '<span class="mini-spin big"></span>';
    finishProviderSignIn(ret).then(j => { rememberSignIn(ret.st.provider); return link(j); })
      .catch(e => methods(PROVIDERS || [], e.message || 'Network error'));
  } else methods(PROVIDERS || []);
  loadProviders().then(p => { if (w.isConnected && $('.smethods', w)) { const v = $('#tc', w)?.value; methods(p); if (v) $('#tc', w).value = v; } });
}

// ---- Privacy policy and Terms of service (also reachable when signed out, from the sign-in screen)
const DOCS = {
  privacy: ['Privacy Policy', [
    ['In short', 'Lumio has no ads, no analytics and no trackers, and never sells or shares your data. It only keeps what it needs to sync your account between your phone, TV and the website, plus anonymous crash reports to fix problems.'],
    ['Your account', 'You sign in with Google, Apple or your email and a password, handled by Supabase Auth (a password is stored only as a secure hash; with Google or Apple, Lumio gets your email address from them and never sees your password). Your profiles, settings, library, watch progress, add-on links and Live TV playlists are saved with your account so every device stays in sync. Database rules make sure only you can read or change them.'],
    ['On this device', 'Images, catalogs and playlists are cached on the device to make Lumio fast. Reminders and episode alerts are scheduled on the device itself. Clearing the app’s storage removes all of this.'],
    ['Services Lumio talks to', 'TMDB for titles, artwork and details · the stream and subtitle add-ons you install (they receive the title you ask for) · your IPTV provider and the free channel lists · ESPN’s public scoreboard for football scores · TheIntroDB for intro / credit times · Lumio’s own servers for sync, updates and watch parties. Each service has its own privacy policy.'],
    ['Watch parties', 'Party messages, reactions and playback position go live between the people in the party and are not stored. Only your profile name is shown to others.'],
    ['Your content, your responsibility', 'Lumio doesn’t host or provide any videos. You choose the add-ons and playlists you use — only use sources you have the right to watch.'],
    ['Crash reports', 'If Lumio crashes, or the website hits an error, a short report is sent automatically so the problem can be fixed: the app build, the device model, the Android or browser version and the error itself. It never includes your account, email, or anything you watched. Reports are kept for 90 days and only the Lumio owner can read them.'],
    ['Removing your data', 'Signing out removes your data from this device. To delete your account and everything synced with it, use Delete account on your Profile (phone or website) or in Settings → Account (TV). It’s erased on every device at once and can’t be undone.'],
  ]],
  terms: ['Terms of Service', [
    ['Using Lumio', 'Lumio is an app and website for organising and playing what you watch. By creating an account or using Lumio you agree to these terms. If you don’t agree, please don’t use Lumio.'],
    ['Your account', 'Keep your sign-in safe and don’t share it outside your household. You’re responsible for what happens on your account. You can delete it at any time from your Profile or Settings → Account.'],
    ['Content', 'Lumio doesn’t host, sell or provide any videos. Titles, artwork and details come from TMDB. What you play comes from add-ons, playlists and services you choose yourself; only use sources you have the right to watch.'],
    ['Fair use', 'Don’t misuse Lumio: no attacking or overloading its servers, no getting round its security, and no using it to break the law or anyone’s rights.'],
    ['Changes and availability', 'Lumio is offered as it is and may change, pause or stop features at any time. Important changes to these terms will be shown in the app.'],
    ['Liability', 'As far as the law allows, Lumio isn’t liable for losses that come from using it, from content you choose to play, or from services it links to.'],
    ['Privacy', 'How your data is handled is set out in the Privacy Policy.'],
  ]],
};
function docSheet(which) {
  const [title, paras] = DOCS[which] || DOCS.privacy;
  const s = document.createElement('div'); s.className = 'docsheet'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-label', T(title));
  s.innerHTML = `<div class="docbox"><div class="dochead"><h2>${T(title)}</h2><button class="icon-btn" aria-label="${T('Close')}">${ic('close')}</button></div>
    ${paras.map(([h, p]) => `<section><h3>${T(h)}</h3><p>${T(p)}</p></section>`).join('')}</div>`;
  const close = () => s.remove();
  s.onclick = e => { if (e.target === s) close(); };
  s.querySelector('.dochead button').onclick = close;
  document.body.appendChild(s); s.querySelector('.dochead button').focus();
}

const normEmail = e => String(e || '').trim().toLowerCase();
const validEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normEmail(e));

/** Load the account: cloud first; if the cloud is empty, upload what this browser had before. */
/**
 * The link in a "reset your password" email (sent from the apps or this site) lands here with a one-time sign-in in
 * the address: #access_token=…&type=recovery. It's taken out of the address bar at once, then you choose a new
 * password; changing it signs you out everywhere else (the old password may be known to someone).
 */
function recoveryLink() {
  const h = new URLSearchParams((location.hash || '').replace(/^#\/?/, ''));
  if (h.get('type') === 'recovery' && h.get('access_token')) return { access: h.get('access_token'), refresh: h.get('refresh_token'), expiresIn: +h.get('expires_in') || 3600 };
  if (h.get('error_code') || h.get('error_description')) return { error: true };
  return null;
}
/** The link in a "confirm your email" email lands here with a sign-in in the address (#access_token=…&type=signup). */
function confirmLink() {
  const h = new URLSearchParams((location.hash || '').replace(/^#\/?/, ''));
  const type = h.get('type');
  if ((type === 'signup' || type === 'email' || type === 'email_change') && h.get('access_token') && h.get('refresh_token'))
    return { access_token: h.get('access_token'), refresh_token: h.get('refresh_token'), expires_in: +h.get('expires_in') || 3600 };
  return null;
}
/** Whose sign-in a link carries. */
async function linkUser(access) {
  const r = await fetch(`${SB_URL}/auth/v1/user`, { headers: { apikey: SB_KEY, Authorization: 'Bearer ' + access } });
  if (!r.ok) throw new Error('expired');
  return r.json();
}
/* confirm link: begin */
/** The link is surely yours: it's the account that's signed in here, or the one this browser just made. Anything else asks
 *  first: a link someone sent you must not quietly put you in their account. */
const linkIsMine = (user, session, madeHere) => session ? session.uid === user.id : !!madeHere && normEmail(user.email) === normEmail(madeHere);
/* confirm link: end */
async function signInFromConfirm(t) {
  history.replaceState(null, '', location.pathname + location.search + '#/home');   // the sign-in leaves the address bar at once
  const stay = () => { if (!SESSION) return loginView(); profilesView(); refreshFromCloud(); };
  let user;
  try { user = await linkUser(t.access_token); } catch { stay(); return toast(T(SESSION ? 'This link has expired.' : 'This link has expired. Sign in with your email and password.')); }
  const go = async () => {
    try { saveSession(Object.assign({}, t, { user })); raw.del('lumio.madeHere'); await afterSignIn(); toast(T("Email confirmed. You're signed in.")); }
    catch { stay(); toast(T('Network error')); }
  };
  if (linkIsMine(user, SESSION, raw.get('lumio.madeHere', ''))) return go();
  renderNav(null); view.innerHTML = ''; document.querySelectorAll('.welcome').forEach(x => x.remove());
  const w = document.createElement('div'); w.className = 'welcome';
  w.innerHTML = `<div class="wall"></div><div class="wshade"></div><div class="wbox">${lumioLogo()}
    <h1>${T('Is this your account?')}</h1>
    <p class="dim">${T('This link signs you in to:')}<br><b dir="ltr">${esc(user.email || '')}</b></p>
    <p class="dim">${T('Continue only if this is your email. If someone sent you this link, choose Not me.')}</p>
    <button class="btn wgo olive" id="clyes">${T('Continue')}</button><button class="btn tonal wgo" id="clno">${T('Not me')}</button></div>`;
  document.body.appendChild(w);
  $('#clyes', w).onclick = () => { w.remove(); go(); };
  $('#clno', w).onclick = () => { w.remove(); stay(); };
}
function newPasswordView(link) {
  history.replaceState(null, '', location.pathname + location.search + '#/home');
  renderNav(null); view.innerHTML = ''; document.querySelectorAll('.welcome').forEach(x => x.remove());
  const w = document.createElement('div'); w.className = 'welcome';
  w.innerHTML = `<div class="wall"></div><div class="wshade"></div><div class="wbox">${lumioLogo()}
    <h1>${T(link.error ? 'This reset link has expired' : 'Choose a new password')}</h1>
    <p class="dim">${T(link.error ? 'Reset links work once and for one hour. Ask for a new one from the sign-in page.' : 'You will stay signed in here and be signed out on your other devices.')}</p>
    ${link.error ? `<button class="btn wgo olive" id="npback">${T('Sign in')}</button>` : `<p class="dim"><b id="npwho" dir="ltr"></b></p><form id="npf" novalidate>
      <input class="field" id="np1" type="password" autocomplete="new-password" placeholder="${T('New password')}" aria-label="${T('New password')}">
      <input class="field" id="np2" type="password" autocomplete="new-password" placeholder="${T('Repeat the new password')}" aria-label="${T('Repeat the new password')}">
      <div class="werr" id="nperr"></div>
      <button class="btn wgo olive" type="submit" id="npgo">${T('Save new password')}</button>
    </form>`}</div>`;
  document.body.appendChild(w);
  const back = () => { w.remove(); loginView(); };
  if (link.error) { $('#npback', w).onclick = back; return; }
  linkUser(link.access).then(u => { $('#npwho', w).textContent = u.email || ''; }).catch(() => { /* saving says so */ });   // whose password this is
  const err = $('#nperr', w);
  $('#npf', w).onsubmit = async e => {
    e.preventDefault();
    const a = $('#np1', w).value, b = $('#np2', w).value;
    err.style.color = '#FF6B6B';
    if (a.length < 8) { err.textContent = T('Password must be at least 8 characters'); return; }
    if (a !== b) { err.textContent = T('The two passwords are different'); return; }
    const go = $('#npgo', w); go.disabled = true; go.innerHTML = '<span class="mini-spin"></span>';
    try {
      const h = { apikey: SB_KEY, Authorization: 'Bearer ' + link.access, 'Content-Type': 'application/json' };
      const r = await fetch(`${SB_URL}/auth/v1/user`, { method: 'PUT', headers: h, body: JSON.stringify({ password: a }) });
      const user = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(r.status === 401 || r.status === 403 ? 'This reset link has expired' : friendlyAuth(user.msg || user.error_description || user.message || 'HTTP ' + r.status));
      await fetch(`${SB_URL}/auth/v1/logout?scope=others`, { method: 'POST', headers: h }).catch(() => {});   // everywhere else
      saveSession({ access_token: link.access, refresh_token: link.refresh, expires_in: link.expiresIn, user });
      await afterSignIn();
      w.remove();
      toast(T('Password changed. You were signed out on your other devices.'));
    } catch (ex) { go.disabled = false; go.textContent = T('Save new password'); err.textContent = T(ex instanceof TypeError ? 'Network error' : ex.message || 'Network error'); }
  };
}
async function afterSignIn() {
  CD = raw.get(cacheKey(), {}) || {};
  loadSyncState();
  let found = false;
  try { found = await cloudPull(); } catch { /* offline: use cached copy */ }
  if (!found && !Object.keys(CD).length) {
    // Bring over data from the older email-only website login, if any
    const oldId = (() => { let h = 0x811c9dc5; for (const c of normEmail(SESSION.email)) { h ^= c.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); })();
    const oldS = raw.get(`lumio.u.${oldId}.settings`, null) || raw.get('lumio.settings', null);
    const oldL = raw.get(`lumio.u.${oldId}.library`, null) || raw.get('lumio.library', null);
    const oldF = raw.get(`lumio.u.${oldId}.filters`, null) || raw.get('lumio.filters', null);
    PROFILE_ID = MAIN;
    if (oldS) { S = Object.assign({}, DEFAULT_SETTINGS, oldS); CD[kS(MAIN)] = JSON.stringify(toApp(S, {})); }
    if (oldL) CD[kL(MAIN)] = JSON.stringify(oldL.map(toEntry));
    if (oldF) { const o = {}; for (const [k, l] of Object.entries(oldF)) o[k] = l.map(x => ({ kind: x.kind, startMs: Math.round(x.start), endMs: Math.round(x.end), source: x.source || '' })); CD[kF(MAIN)] = JSON.stringify(o); }
    // Only upload when there is real data to bring over — never a blank starter profile
    if (oldS || oldL || oldF) { raw.set(cacheKey(), CD); await cloudPush(true); }
  }
  PROFILE_ID = raw.get('lumio.activeProfile.' + SESSION.uid, MAIN);
  if (!profiles().some(p => p.id === PROFILE_ID)) PROFILE_ID = MAIN;
  loadProfileData(); applyTheme(); applyLang();
  PROFILE_CHOSEN = false;
  profilesView();
}
async function signOut() {
  closePlayer(true);
  await cloudPush(true);
  // scope=local: only this browser signs out (the server's default signed out every device on the account)
  try { await authCall('logout?scope=local', {}, await sbToken().catch(() => SESSION?.access)); } catch { /* ignore */ }
  raw.del(cacheKey()); raw.del(baseKey()); raw.del(pushedKey()); raw.del('lumio.session'); SESSION = null; CD = {}; PROFILE_ID = MAIN; PROFILE_CHOSEN = false;
  unlocked.clear(); loadProfileData(); applyTheme(); applyLang();
  loginView();
}

/** Delete account: everything in it, on every device, for good (Lumio's server checks it's really you). */
async function deleteAccount() {
  if (!await typedDelete()) return;
  try {
    const r = await fetch(`${SB_URL}/functions/v1/delete-account`, { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + await sbToken(), 'Content-Type': 'application/json' }, body: '{}' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
  } catch { return toast("Couldn't delete the account. Check your connection and try again."); }
  closePlayer(true);
  raw.del(cacheKey()); raw.del(baseKey()); raw.del(pushedKey()); raw.del('lumio.session'); SESSION = null; CD = {}; PROFILE_ID = MAIN; PROFILE_CHOSEN = false;
  unlocked.clear(); loadProfileData(); applyTheme(); applyLang();
  toast('Your account was deleted');
  loginView();
}

// ---------------------------------------------------------------------------- error reports (Sentry)
// Errors on the website also go to Sentry (project lumio-web, EU), where they are grouped and followed up — the same
// rules as the apps: no account, email, what you watched, links, server names, addresses or keys (sentryScrub). Only
// this page's own files are named in "where it happened"; anything else (an extension, another site) shows as
// <other>. The key below only lets a page send reports into that project (Sentry's design: it's meant to be public).
const SENTRY = { url: 'https://o4512447255937024.ingest.de.sentry.io/api/4512447279792208/envelope/?sentry_key=3640a8bfe1a731402e784ca47afeee43&sentry_version=7' };
/** The text without anything personal (same rules as the apps' CrashReports.scrub). */
const sentryScrub = t => String(t || '')
  .replace(/\b[a-zA-Z][a-zA-Z0-9+.-]{1,12}:\/\/[^\s"'<>)\]}]+/g, m => m.split('://')[0] + '://<link>')
  .replace(/\/(live|movie|series|timeshift)\/[^/\s]+\/[^/\s]+\//g, '/$1/<hidden>/<hidden>/')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '<email>')
  .replace(/\b\d{1,3}(\.\d{1,3}){3}(:\d{1,5})?\b/g, '<ip>')
  .replace(/\b(authorization\s*[:=]\s*(bearer\s+|basic\s+)?|bearer\s+)[^\s,;"')]{3,}/gi, '<key>')
  .replace(/\b(username|user|password|pass|pwd|token|apikey|api_key|key|auth|refresh_token|access_token)\s*[=:]\s*[^\s&,;"')]+/gi, '$1=<hidden>')
  .slice(0, 1000);
/** A browser's stack → Sentry frames, oldest call first: our files by name and line, anything else as <other>. */
function sentryFrames(stack, origin) {
  const out = [];
  for (const line of String(stack || '').split('\n')) {
    const m = line.match(/^\s*at (?:(.+?) \()?(.+?):(\d+):(\d+)\)?\s*$/) || line.match(/^\s*(.*?)@(.+?):(\d+):(\d+)\s*$/);
    if (!m) continue;
    const own = m[2].startsWith(origin + '/');
    out.push({ function: own && m[1] ? m[1].slice(0, 120) : '?', filename: own ? m[2].slice(origin.length + 1).split('?')[0].slice(0, 80) : '<other>',
      lineno: +m[3], colno: +m[4], in_app: own });
  }
  return out.slice(0, 50).reverse();
}
/** One error → the envelope Sentry takes (header, item header, event; one per line). */
function sentryEnvelope({ message, stack, name, version, origin, now, id }) {
  const event = { event_id: id, timestamp: now / 1000, platform: 'javascript', level: 'error', release: 'lumio-web@' + version,
    environment: 'production', tags: { form: 'web' },
    exception: { values: [{ type: String(name || 'Error').slice(0, 60), value: sentryScrub(message), stacktrace: { frames: sentryFrames(stack, origin) } }] } };
  return [JSON.stringify({ event_id: id, sent_at: new Date(now).toISOString() }), JSON.stringify({ type: 'event' }), JSON.stringify(event)].join('\n');
}

/**
 * Crash reports: errors on the website go to Lumio's crash log (table crash_reports — only you can read it, in the
 * Supabase dashboard): the page version, browser and the error. No account, email or what you watched. Each
 * different error once per visit, at most 5; harmless browser noise is skipped.
 */
(() => {
  const seen = new Set();
  const send = (msg, stack, name) => {
    msg = String(msg || '').slice(0, 500);
    if (!msg || /^Script error\.?$|ResizeObserver loop|AbortError|NetworkError|Failed to fetch|Load failed|NotAllowedError/i.test(msg + ' ' + (name || '')) || seen.has(msg) || seen.size >= 5) return;
    seen.add(msg);
    const ver = (document.querySelector('script[src*="app.js"]')?.src.match(/v=([\w]+)/) || [])[1] || '';
    fetch(`${SB_URL}/rest/v1/crash_reports`, { method: 'POST', keepalive: true,
      headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ platform: 'web', app_version: ver.slice(0, 40), device: navigator.userAgent.slice(0, 120), os: (navigator.userAgentData?.platform || navigator.platform || '').slice(0, 60), message: msg, stack: String(stack || '').slice(0, 16000) }) }).catch(() => { });
  };
  // the same errors (same filter, once each, at most 5 a visit) also go to Sentry
  const toSentry = (msg, stack, name) => {
    msg = String(msg || '').slice(0, 500);
    if (!msg || /^Script error\.?$|ResizeObserver loop|AbortError|NetworkError|Failed to fetch|Load failed|NotAllowedError/i.test(msg + ' ' + (name || '')) || toSentry.seen.has(msg) || toSentry.seen.size >= 5) return;
    toSentry.seen.add(msg);
    const version = (document.querySelector('script[src*="app.js"]')?.src.match(/v=([\w]+)/) || [])[1] || 'dev';
    const id = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
    try {
      fetch(SENTRY.url, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: sentryEnvelope({ message: msg, stack, name, version, origin: location.origin, now: Date.now(), id }) }).catch(() => {});
    } catch { /* never let a report break the page */ }
  };
  toSentry.seen = new Set();
  addEventListener('error', e => { send(e.message, e.error?.stack || `${e.filename}:${e.lineno}:${e.colno}`, e.error?.name); toSentry(e.message, e.error?.stack || `${e.filename}:${e.lineno}:${e.colno}`, e.error?.name); });
  addEventListener('unhandledrejection', e => { send(e.reason?.message || e.reason, e.reason?.stack, e.reason?.name); toSentry(e.reason?.message || e.reason, e.reason?.stack, e.reason?.name); });
})();

// ---- Who's watching? / Manage Profiles / edit a profile: one page (its styles: .wh in app.css). Phone: the last person
// large, low near the thumb. Computer and TV: tall cards. Pixie dust drifts round the glowing ring of the one it's on.
/** Each avatar's own colour (its ring, glow and dust); the older emoji ones have theirs in AVATAR_MAP. */
const AV_COL = { '3d-glasses': '#F46777', 'al-hamra': '#678CF4', 'blanket-fort': '#6783F4', camel: '#E79BC9', 'cat-nap': '#FFA25C', clapper: '#AFC1DE', cocoa: '#5FD3D6', cosmic: '#C067F4',
  dallah: '#EBC062', dhow: '#678DF4', falcon: '#F0B35E', 'film-reel': '#D9C7A8', fire: '#FF9440', fireplace: '#F4A367', gargeean: '#F58BC0', 'gold-falcon': '#F2C84E', 'golden-ticket': '#F5CC55',
  ice: '#8FD6F5', knitting: '#F2A06A', 'kuwait-towers': '#FFA06B', 'liberation-tower': '#678FF4', lightning: '#6794F4', marquee: '#FF9A66', misbaha: '#C78BF0', nature: '#67F482', oud: '#D99A63',
  pearls: '#DADAE6', perfume: '#EE9C62', popcorn: '#FF7D78', 'private-jet': '#FFA58F', projector: '#6794F4', 'rainy-window': '#F4A167', 'reading-nook': '#F48C67', 'red-seats': '#F46770',
  shadow: '#A167F4', 'snow-window': '#679EF4', speedster: '#F46777', supercar: '#F46771', tech: '#67EDF4', yacht: '#FF9C7A' };
/* who: begin */
const hexRGB = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgbHex = c => '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
/** The colour of a photo ([d]: its RGBA bytes): its average, made lively and light enough to glow on black. */
function photoColour(d) {
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i + 2 < d.length; i += 332) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
  if (!n) return '#A99CFF';
  const m = (r + g + b) / 3, up = [r, g, b].map(v => Math.max(0, m + (v - m) * 2.6)), k = 255 / Math.max(...up, 1);
  return rgbHex(up.map(v => v * k * .72 + 66));
}
/** The quiet picture behind [entries]' owner: the newest title with a wide picture; never a locked or removed one. */
const quietPicture = entries => entries.filter(e => e && e.backdropPath && !e.pinHash && !e.removed && ((e.positionMs || 0) > 0 || e.watched || e.upNext))
  .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))[0]?.backdropPath || null;
/** The point [o] px outside a rounded square [x, y, w, h, radius], [u] of the way round it (0 to 1, from its top left). */
function onRing([x, y, w, h, r], u, o) {
  const a = w - 2 * r, c = h - 2 * r, k = Math.PI * r / 2; let s = ((u % 1) + 1) % 1 * (2 * (a + c) + 4 * k);
  const arc = (cx, cy, from) => { const t = from + s / r; return [cx + Math.cos(t) * (r + o), cy + Math.sin(t) * (r + o)]; };
  if (s < a) return [x + r + s, y - o]; s -= a;
  if (s < k) return arc(x + w - r, y + r, -Math.PI / 2); s -= k;
  if (s < c) return [x + w + o, y + r + s]; s -= c;
  if (s < k) return arc(x + w - r, y + h - r, 0); s -= k;
  if (s < a) return [x + w - r - s, y + h + o]; s -= a;
  if (s < k) return arc(x + r, y + h - r, Math.PI / 2); s -= k;
  if (s < c) return [x - o, y + h - r - s]; s -= c;
  return arc(x + r, y + r, Math.PI);
}
/* who: end */
const PHOTO_COL = new Map();   // own photo → its colour, once read
function profileColour(p, then) {
  if (!p.avatarUrl) return (p.avatar.startsWith('l:') && AV_COL[p.avatar.slice(2)]) || '#A99CFF';   // (the older emoji pictures: Lumio's lilac, as in the apps)
  if (!p.avatarUrl.startsWith('data:')) return '#A99CFF';
  if (PHOTO_COL.has(p.avatarUrl)) return PHOTO_COL.get(p.avatarUrl);
  const im = new Image();
  im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.drawImage(im, 0, 0, 64, 64); PHOTO_COL.set(p.avatarUrl, photoColour(g.getImageData(0, 0, 64, 64).data)); then && then(); };
  im.src = p.avatarUrl;
  return '#A99CFF';
}
/** --c the colour, --rgb the same for see-through mixes (older TVs have no color-mix), --cl a lighter one. */
const tone = hex => { const c = hexRGB(hex); return `--c:${hex};--rgb:${c.join(',')};--cl:${rgbHex(c.map(v => v * .78 + 56))}`; };

/** Pixie dust round a ring: it follows the ring from one person to the next, and never stops drifting (30 pictures a second). */
function pixieDust(cv) {
  const g = cv.getContext('2d'), off = matchMedia('(prefers-reduced-motion: reduce)').matches, tints = {};
  let W = 0, H = 0, q = 1, raf = 0, last = 0, now = 0, to = null, from = null, t0 = -9, col = '#ffffff', leaving = false, gone = 0;
  const rnd = Math.random, grains = Array.from({ length: 96 }, (_, i) => ({ u: rnd(), o: 3 + rnd() ** 2.2 * 46, size: .5 + rnd() ** 2.4 * 1.7, wait: rnd() * .34, time: .62 + rnd() * .42, arch: -30 - rnd() * 70, k: rnd() * 6.28,
    v: (rnd() < .5 ? -1 : 1) * (.002 + rnd() * .006), keep: i % 5 < 3, star: i % 11 === 0, white: rnd() < .42 }));
  const sprite = f => { const s = document.createElement('canvas'); s.width = s.height = 48; f(s.getContext('2d')); return s; };
  const glow = (a, b) => sprite(x => { const e = x.createRadialGradient(24, 24, 0, 24, 24, 24); [[0, '#fff'], [.12, a], [.34, b], [1, 'rgba(0,0,0,0)']].forEach(s => e.addColorStop(...s)); x.fillStyle = e; x.fillRect(0, 0, 48, 48); });
  const sprites = c => tints[c] || (tints[c] = (() => { const t = hexRGB(c).join(','); return [glow(rgbHex(hexRGB(c).map(v => v * .7 + 76)), `rgba(${t},.38)`), glow('#fff6e4', `rgba(${t},.26)`), sprite(x => {
    x.globalCompositeOperation = 'lighter';
    for (const up of [0, 1]) { const e = up ? x.createLinearGradient(0, 0, 0, 48) : x.createLinearGradient(0, 0, 48, 0); e.addColorStop(0, 'rgba(255,255,255,0)'); e.addColorStop(.5, '#fff'); e.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = e; up ? x.fillRect(23.2, 0, 1.6, 48) : x.fillRect(0, 23.2, 48, 1.6); }
    const e = x.createRadialGradient(24, 24, 0, 24, 24, 11); e.addColorStop(0, '#fff'); e.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = e; x.fillRect(0, 0, 48, 48);
  })]; })());
  const paint = () => {
    g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, W, H);
    if (!to) return;
    g.globalCompositeOperation = 'lighter';
    const pics = sprites(col), big = W > 700;
    for (const p of grains) {
      const f = Math.max(0, Math.min(1, (now - t0 - p.wait) / p.time)), e = f < .5 ? 4 * f * f * f : 1 - (-2 * f + 2) ** 3 / 2;
      let [x, y] = onRing(to, p.u + p.v * now - (1 - e) * .16, p.o + Math.sin(now * .7 + p.k) * 2.5);
      if (f < 1) {
        const s = from ? onRing(from, p.u, p.o) : [W / 2 + (p.u - .5) * W * 1.1, H + 20 + p.o];
        x = s[0] + (x - s[0]) * e; y = s[1] + (y - s[1]) * e + p.arch * Math.sin(Math.PI * e) * (from ? 1 : .4);
      }
      const fly = Math.sin(Math.PI * f), rest = p.keep || big ? (.3 + .6 * (.55 + .45 * Math.sin(now * 1.5 + p.k * 3))) * (1 - p.o / 64) : 0;
      const a = (f <= 0 ? (from ? rest * .8 : 0) : f < 1 ? Math.max(fly * .95, rest * e) : rest) * (1 - gone);
      if (a < .015) continue;
      const z = p.size * (p.star ? 13 : 7.5) * (1 + fly * .35) * (big ? 1.6 : 1);
      g.globalAlpha = Math.min(1, a); g.drawImage(pics[p.star ? 2 : p.white ? 1 : 0], x - z / 2, y - z / 2, z, z);
    }
  };
  const step = t => {
    raf = 0; if (!cv.isConnected) return;
    if (t - last < 28 && now - t0 > 1.7) { raf = requestAnimationFrame(step); return; }
    const dt = Math.min(.05, (t - last) / 1000); last = t; now += dt;
    if (leaving) gone = Math.min(1, gone + dt * 1.6);
    paint(); if (to && gone < 1) raf = requestAnimationFrame(step);
  };
  /** [b]: the ring as [x, y, w, h, radius]. fresh: the dust rises from below; jump: it's simply there; out: it fades on its way. */
  return (b, c, { fresh, jump, out } = {}) => {
    if (off) return;
    const w = cv.clientWidth, h = cv.clientHeight, k = w * h > 1.2e6 ? 1 : Math.min(2, devicePixelRatio || 1);
    if (w !== W || h !== H || k !== q) { W = w; H = h; q = k; cv.width = W * q; cv.height = H * q; }
    gone = 0; leaving = !!out; if (!b) { to = null; paint(); return; }
    col = c;
    if (jump) { from = to = b; t0 = now - 9; } else if (fresh) { from = null; to = b; t0 = now; }
    else if (out || !to || Math.hypot(b[0] - to[0], b[1] - to[1]) > 4) { from = to; to = b; t0 = now; } else to = b;
    if (!raf) { last = performance.now() - 16; raf = requestAnimationFrame(step); }
  };
}

const WH_IC = { pen: 'M3 17.46v3.04c0 .28.22.5.5.5h3.04c.13 0 .26-.05.35-.15L17.81 9.94l-3.75-3.75L3.15 17.1c-.1.1-.15.22-.15.36zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
  img: 'M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.9 13.98l2.1 2.53 3.1-3.99c.2-.26.6-.26.8.01l3.51 4.68a.5.5 0 0 1-.4.8H6.02c-.42 0-.65-.48-.39-.81L8.12 14c.19-.26.57-.27.78-.02z',
  src: 'M20 13H4c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h16c.55 0 1-.45 1-1v-6c0-.55-.45-1-1-1zM7 19c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM20 3H4c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h16c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1zM7 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z' };
const whIc = n => WH_IC[n] ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${WH_IC[n]}"/></svg>` : ic(n);
let WHO = null;   // the open page: { redraw() }

function profilesView(managing = false) {
  renderNav(null); closePop();
  document.querySelectorAll('.welcome').forEach(x => x.remove());
  const w = document.createElement('div'); w.className = 'welcome profiles wh';
  w.innerHTML = '<div class="wh-pg"></div><canvas class="wh-fx" aria-hidden="true"></canvas>';
  document.body.appendChild(w);
  const pg = w.firstChild, dust = pixieDust(w.lastChild), tv = !!window.LumioTV, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = () => innerWidth > 700 && innerHeight > 520;
  let list = profiles(), at = managing ? 'manage' : 'who', hi = list.some(p => p.id === PROFILE_ID) ? PROFILE_ID : list[0].id, order = null, pin = null, busy = false, edit = null, lastWide = wide();
  const by = id => list.find(p => p.id === id) || list[0], name = p => p.name || T('Profile'), colour = p => profileColour(p, light);
  const RING = '<span class="wh-rg" aria-hidden="true"><i></i><svg><rect class="b" pathLength="100"/><rect class="w" pathLength="100"/></svg></span>';
  const lock = p => p.pinHash ? `<span class="wh-lk">${ic('lock')}</span>` : '';
  const pic = (p, moves, size) => avatarHTML(p.avatar, p.avatarUrl, size, !moves);
  const face = (p, on, size) => `<span class="wh-face" data-face="${esc(p.id)}">${RING}${pic(p, on, size)}${pin != null ? '' : lock(p)}</span>`;
  const logo = () => `<div class="wh-logo"><img class="lmark" src="${iconURL((S && S.iconColor) || 'midnight', 64)}" alt=""><b>LUMIO</b></div>`;
  const long = p => name(p).length > 12 ? ' lg' : '';
  const facts = p => [p.id === MAIN ? T('Main profile') : '', p.pinHash ? T('PIN on') : '', p.id === MAIN ? '' : T(p.shareAddons ? 'Uses the main sources' : 'Own sources')].filter(Boolean).join(' · ');
  const feet = () => `<div class="wh-end"><button class="wh-btn quiet" id="pmanage" data-f="man">${whIc('pen')}${T('Manage Profiles')}</button><button class="wh-btn dim" id="psignout" data-f="out"><span>${T('Sign out')} · <bdi>${esc(SESSION?.email || '')}</bdi></span></button></div>`;

  // ------------------------------------------------------------------ who's watching
  function who() {
    const h = by(hi), many = list.length > 4 ? ' many' : '', others = list.filter(p => p.id !== hi).map(p => p.id);
    if (!order || order.length !== others.length || !others.every(id => order.includes(id))) order = others;
    if (pin != null) return `<div class="wh-1 pin"><div class="wh-bg"></div><div class="wh-lit"></div><div class="wh-p">${logo()}<div class="wh-hero hi" style="--n:0">${face(h, true, 232)}<h1>${T('Hi %s').replace('%s', `<bdi>${esc(name(h))}</bdi>`)}</h1><p class="wh-say" role="status">${T('Enter your PIN')}</p></div>
      <div class="wh-pad" dir="ltr">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button data-d="${d}" data-f="d${d}">${d}</button>`).join('')}<button class="t" data-d="cancel" data-f="dc">${T('Cancel')}</button><button data-d="0" data-f="d0">0</button><button class="t" data-d="del" data-f="dx" aria-label="${T('Delete a digit')}">${ic('backspace')}</button></div></div></div>`;
    if (wide()) return `<div class="wh-2"><div class="wh-lit"></div><div class="wh-p${many}">${logo()}<h1 class="q">${T("Who's watching?")}</h1><div class="wh-cards${many}">${list.map(p => `<button class="ptile wh-card" data-id="${esc(p.id)}" data-f="p${esc(p.id)}" style="${tone(colour(p))}">${RING}<span class="cc">${pic(p, p.id === hi, 240)}${lock(p)}<b class="${long(p)}" dir="auto">${esc(name(p))}</b></span></button>`).join('')}</div>${feet()}</div></div>`;
    return `<div class="wh-1"><div class="wh-bg"></div><div class="wh-lit"></div><div class="wh-p${many}">${logo()}<div class="wh-hero hi"><button class="ptile" data-id="${esc(h.id)}" aria-label="${esc(name(h))}">${face(h, true, 164)}</button><h1 class="${long(h)}" dir="auto">${esc(name(h))}</h1><button class="wh-btn main" id="pgo" data-f="go">${ic(h.pinHash ? 'lock' : 'play')}${T(h.pinHash ? 'Enter PIN' : 'Start watching')}</button></div>
      ${others.length ? `<p class="wh-els">${T('Someone else?')}</p>` : ''}<div class="wh-oth">${order.map(by).map(p => `<button class="ptile" data-id="${esc(p.id)}" style="${tone(colour(p))}"><span class="wh-face" data-face="${esc(p.id)}">${pic(p, false, 68)}${lock(p)}</span><span class="n" dir="auto">${esc(name(p))}</span></button>`).join('')}</div>${feet()}</div></div>`;
  }
  // ------------------------------------------------------------------ manage
  const side = p => `${pic(p, true, 232)}<h2 dir="auto">${esc(name(p))}</h2><p class="dim">${facts(p)}</p>`;
  function manage() {
    const rows = `<div class="wh-rows${list.length > 5 ? ' many' : ''}">${list.map(p => `<button class="wh-row ptile" data-id="${esc(p.id)}" data-f="p${esc(p.id)}" style="${tone(colour(p))}" aria-label="${T('Edit Profile')}: ${esc(name(p))}">${pic(p, false, 64)}<span class="t"><b class="nn" dir="auto">${esc(name(p))}</b><small>${facts(p)}</small></span>${whIc('pen')}</button>`).join('')}
      ${list.length < 8 ? `<button class="wh-row add" id="padd" data-f="add"><span class="pl">${ic('plus')}</span><span class="t"><b class="nn">${T('Add Profile')}</b><small>${T('%s of %s used').replace('%s', list.length).replace('%s', 8)}</small></span></button>` : ''}</div>`;
    const head = `<div class="wh-hd">${wide() ? '' : `<button class="wh-ib" data-back aria-label="${T('Back')}">${ic('back')}</button>`}<h1>${T('Manage Profiles')}</h1><button class="wh-btn quiet" data-back data-f="done">${T('Done')}</button></div>`;
    return `<div class="wh-m"><div class="wh-lit"></div>${wide() ? `<div class="wh-cols"><div class="a">${side(by(hi))}</div><div class="b">${head}${rows}</div></div>` : `<div class="wh-p">${head}${rows}</div>`}</div>`;
  }
  // ------------------------------------------------------------------ add / edit one
  function editor() {
    const { d, isNew } = edit, link = edit.set === 'link', photo = !!d.avatarUrl && d.avatarUrl.startsWith('data:');
    const own = tv ? `<div class="wh-tip">${whIc('img')}<p><b>${T(photo ? 'Your own photo is on' : 'Want your own photo here?')}</b><span>${T(photo ? 'Change it on your phone, or pick an avatar.' : 'Add it from your phone and it shows here by itself.')}</span></p></div>`
      : `<div class="wh-tip"><button class="wh-btn pri" id="ephoto" data-f="photo">${whIc('img')}${T(photo ? 'Change photo' : wide() ? 'Choose a photo' : 'Photo from gallery')}</button></div>`;
    const top = `${pic(d, true, 232)}<label class="wh-nm"><input id="ename" data-f="name" class="${d.name.length > 12 ? 'lg' : ''}" maxlength="20" value="${esc(d.name)}" placeholder="${T('Name')}" aria-label="${T('Profile name')}" autocomplete="off" dir="auto">${whIc('pen')}</label>`;
    const chip = (k, label) => `<button class="wh-chip" data-set="${k}" data-f="s${k}" aria-pressed="${edit.set === k}">${esc(label)}</button>`;
    const pick = link ? `<div class="wh-url"><input id="eurl" type="url" data-f="url" value="${esc(photo ? '' : d.avatarUrl || '')}" placeholder="https://…/avatar.gif" aria-label="${T('Custom avatar URL')}"><p class="dim">${T('Paste a link to a picture or a moving GIF. Leave it empty to use an avatar.')}</p></div>`
      : `<div class="wh-avs">${(AV_SETS.find(s => s[0] === edit.set) || AV_SETS[0])[1].map(n => { const id = 'l:' + n, on = !d.avatarUrl && d.avatar === id; return `<button class="wh-av" data-av="${id}" data-f="a${n}" aria-pressed="${on}" aria-label="${esc(n.replace(/-/g, ' '))}" style="${tone(AV_COL[n])}">${avatarHTML(id, null, 96, true)}${on ? `<span class="tick">${ic('check')}</span>` : ''}</button>`; }).join('')}</div>`;
    const row = (id, icon, b, s, on) => `<button class="wh-row" id="${id}" data-f="${id}" role="switch" aria-checked="${!!on}">${whIc(icon)}<span class="t"><b>${T(b)}</b><small>${T(s)}</small></span><i class="tg"></i></button>`;
    const opts = `<div class="wh-opts">${row('epin', 'lock', 'Profile PIN', d.pinHash ? 'This profile needs a 4-digit PIN to open' : 'Anyone can open this profile', d.pinHash)}${d.id === MAIN ? '' : row('eshare', 'src', 'Use primary addons', "Share the main profile's addon setup instead of managing a separate list", d.shareAddons)}</div>
      ${d.id === MAIN || isNew ? '' : `<button class="wh-del${edit.sure ? ' sure' : ''}" id="edel" data-f="del">${T(edit.sure ? 'Tap again to delete this profile' : 'Delete profile')}</button>`}`;
    const save = `<button class="wh-btn main" id="esave" data-f="save">${T(isNew ? 'Add Profile' : 'Save changes')}</button>`, back = `<button class="wh-ib" id="eback" data-f="back" aria-label="${T('Back')}">${ic('back')}</button>`;
    const chips = `<div class="wh-chips">${AV_SETS.map(([n]) => chip(n, S.lang === 'ar' ? T(n + '|avatars') : n)).join('')}${chip('link', T('GIF or link'))}</div>`;
    return `<div class="wh-e"><div class="wh-lit"></div>${wide() ? `<div class="wh-cols"><div class="a">${back}${top}${save}</div><div class="b">${own}${chips}${pick}${opts}</div></div>`
      : `<div class="wh-p"><div class="wh-hd">${back}</div><div class="top">${top}</div>${own}${chips}${pick}${opts}<div class="wh-save">${save}</div></div>`}</div>`;
  }

  // ------------------------------------------------------------------ drawing
  /** Where [e] will rest, in page pixels (moving parts are measured where they end). */
  const box = e => { let x = 0, y = 0, n = e; const sc = pg.querySelector('.wh-p'); while (n && n !== w) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return [x, y - (sc ? sc.scrollTop : 0), e.offsetWidth, e.offsetHeight]; };
  const chosen = () => pg.querySelector('.wh-hero .wh-face, .wh-card.hi');
  function sprinkle(o) {
    const e = at === 'who' && chosen(); if (!e) return dust(null);
    const card = e.matches('.wh-card'), k = card ? 1.06 : 1, [x, y, bw, bh] = box(e), W = bw * k, H = bh * k;
    dust([x - (W - bw) / 2 - 8, y - (H - bh) / 2 - 8, W + 16, H + 16, (card ? 28 * k : W * .24) + 8], colour(by(hi)), o);
  }
  /** The page takes the colour of the one it's on; behind them, quietly, what they watched last (never with a PIN). */
  function light() {
    const p = at === 'edit' ? edit.d : by(hi), bg = pg.querySelector('.wh-bg');
    w.style.cssText = tone(colour(p));
    if (!bg) return;
    const path = p.pinHash ? null : quietPicture(jparse(CD[kL(p.id)], [])), src = path ? `${IMG}w780${path}` : '';
    if ((bg.dataset.src || '') === src) return;
    bg.dataset.src = src; [...bg.children].forEach(x => { x.classList.remove('on'); setTimeout(() => x.remove(), 600); });
    if (!src) return;
    const im = new Image(); im.alt = ''; im.onload = () => { if (bg.dataset.src === src) { bg.appendChild(im); void im.offsetWidth; im.classList.add('on'); } }; im.src = src;
  }
  function draw(how) {
    const old = pg.querySelector('.wh-cols .b, .wh-p'), top = old && how !== 'new' ? old.scrollTop : 0, cx = pg.querySelector('.wh-chips')?.scrollLeft || 0, f = document.activeElement?.dataset?.f;
    const was = at === 'who' && how !== 'new' && !wide() ? spots() : null, bg = how !== 'new' && pg.querySelector('.wh-bg');
    w.classList.toggle('first', how === 'new' && at === 'who' && !still); w.classList.toggle('editor', at === 'edit'); w.classList.toggle('wide', wide());
    pg.innerHTML = at === 'who' ? who() : at === 'manage' ? manage() : editor();
    const nb = pg.querySelector('.wh-bg'); if (bg && nb) nb.replaceWith(bg);   // the same picture stays while the rest changes
    const now = pg.querySelector('.wh-cols .b, .wh-p'); if (now) now.scrollTop = top;
    const ch = pg.querySelector('.wh-chips'); if (ch) ch.scrollLeft = cx;
    mark(); light(); wire();
    if (was) fly(was);
    const el = (how !== 'new' && f && pg.querySelector(`[data-f="${CSS.escape(f)}"]`)) || pg.querySelector(pin != null ? '[data-d="1"]' : at === 'who' ? '.wh-card.hi, #pgo' : at === 'manage' ? `[data-id="${CSS.escape(hi)}"]` : '[aria-pressed="true"]') || pg.querySelector('button');
    if (tv || wide()) el?.focus({ preventScroll: how !== 'new' });
    sprinkle(how === 'new' ? { fresh: true } : how === 'jump' ? { jump: true } : undefined);
  }
  const mark = () => pg.querySelectorAll('.wh-card').forEach(c => c.classList.toggle('hi', c.dataset.id === hi));
  const spots = () => { const o = {}; pg.querySelectorAll('[data-face]').forEach(e => { o[e.dataset.face] = box(e); }); return o; };
  /** Phone: the picture you tap flies up, and the one that was there takes its place. */
  function fly(was) {
    if (still) return;
    pg.querySelectorAll('[data-face]').forEach(e => {
      const a = was[e.dataset.face], b = box(e);
      if (!a || (Math.abs(a[0] - b[0]) < 2 && Math.abs(a[1] - b[1]) < 2 && a[2] === b[2])) return;
      const up = b[2] > a[2]; e.style.zIndex = up ? 3 : 1;
      e.animate([{ transform: `translate(${a[0] + a[2] / 2 - b[0] - b[2] / 2}px,${a[1] + a[3] / 2 - b[1] - b[3] / 2}px) scale(${a[2] / b[2]})` }, { transform: 'none' }], { duration: up ? 720 : 560, easing: 'cubic-bezier(.3,.75,.15,1)' });
      if (up && a[2] < b[2] - 40) pg.querySelectorAll('.wh-hero h1, .wh-hero .main, .wh-say').forEach(x => x.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, delay: 320, fill: 'backwards' }));
    });
  }
  /** Computer and TV: the remote (or the mouse) is on [id]. */
  function over(id) {
    if (busy || id === hi || !list.some(p => p.id === id)) return;
    const was = hi; hi = id;
    if (at === 'manage') { const s = pg.querySelector('.wh-cols .a'); if (s) s.innerHTML = side(by(id)); light(); return; }
    [was, id].forEach(x => { const im = pg.querySelector(`.wh-card[data-id="${CSS.escape(x)}"] .cc .av img`), s = im && !by(x).avatarUrl && avatarSrc(by(x).avatar, x === id ? 'svg' : 'png'); if (s) im.src = s; });   // the one you're on moves
    mark(); light(); sprinkle();
  }

  // ------------------------------------------------------------------ what the buttons do
  const go = to => { at = to; pin = null; list = profiles(); if (to !== 'edit') edit = null; draw('new'); };
  function choose(id) {
    if (busy) return;
    const p = by(id), old = hi;
    if (wide()) { over(id); return ask(p); }
    if (id === old) return ask(p);
    hi = id; order = order.map(x => x === id ? old : x); busy = true; draw();
    setTimeout(() => { busy = false; if (w.isConnected) ask(p); }, still ? 0 : p.pinHash ? 620 : 820);
  }
  function ask(p) { if (!p.pinHash) return leave(p); pin = ''; draw(); }
  function leave(p) { busy = true; const e = chosen(), b = e && e.getBoundingClientRect(); enterProfile(p.id, () => outTo(p, b)); }
  /** The page opens into Home: it fades, and the picture goes to its place in the menu with the dust behind it. */
  function outTo(p, b) {
    if (still || !b) return;
    w.className = 'wh wh-go' + (wide() ? ' wide' : ''); w.setAttribute('aria-hidden', 'true'); w.inert = true; document.body.appendChild(w);
    setTimeout(() => {
      const t = $('#tvme .av, .nav-me .av'), r = t && t.getBoundingClientRect();
      if (r && r.width) {
        const a = document.createElement('span'), s = r.width, side = Math.min(b.width, b.height); a.className = 'wh-fl'; a.innerHTML = pic(p, true, Math.round(s)); w.appendChild(a);
        a.style.cssText = `width:${s}px;height:${s}px`;
        a.animate([{ transform: `translate(${b.left + b.width / 2 - s / 2}px,${b.top + side / 2 - s / 2}px) scale(${side / s})` }, { transform: `translate(${r.left}px,${r.top}px)` }], { duration: 900, easing: 'cubic-bezier(.6,0,.12,1)', fill: 'both' });
        dust([r.left - 5, r.top - 5, s + 10, s + 10, s * .24 + 5], colour(p), { out: true });
      }
      w.classList.add('go');
    }, 30);
    setTimeout(() => w.remove(), 1250);
  }
  const say = t => { const e = pg.querySelector('.wh-say'); if (e) e.textContent = t; };
  function digit(k) {
    if (pin == null || busy) return;
    if (k === 'cancel') { pin = null; list = profiles(); if (!list.some(p => p.id === hi)) hi = list[0].id; draw(); if (tv || wide()) pg.querySelector('.wh-card.hi')?.focus(); return; }
    if (k === 'del') { if (pin) haptic('del'); pin = pin.slice(0, -1); } else if (pin.length < 4) { haptic('tap'); pin += k; }
    const hero = pg.querySelector('.wh-hero'), fill = () => { hero.style.setProperty('--n', pin.length * 25); pg.querySelector('.wh-say').setAttribute('aria-label', `${pin.length} / 4`); };
    fill(); if (pin.length < 4) return;
    busy = true; const p = by(hi), typed = pin;
    profilePinHash(p.id, typed).then(h => {
      if (!w.isConnected) return;
      if (h === p.pinHash) { haptic('ok'); say(T('Welcome')); setTimeout(() => leave(p), still ? 0 : 480); return; }
      haptic('error'); say(T('Wrong PIN')); hero.classList.remove('no'); void hero.offsetWidth; hero.classList.add('no');
      setTimeout(() => { busy = false; pin = ''; if (w.isConnected) fill(); }, 650);
    });
  }
  function open(p, isNew) { edit = { d: Object.assign({}, p), orig: p, isNew, sure: false, set: p.avatarUrl && !p.avatarUrl.startsWith('data:') ? 'link' : (AV_SETS.find(s => s[1].includes(p.avatar.slice(2))) || AV_SETS[0])[0] }; at = 'edit'; draw('new'); }
  function wire() {
    const on = (sel, fn) => pg.querySelectorAll(sel).forEach(b => { b.onclick = () => fn(b); });
    if (at === 'who') {
      on('.ptile', b => choose(b.dataset.id)); on('#pgo', () => choose(hi)); on('#pmanage', () => go('manage')); on('#psignout', signOut); on('[data-d]', b => digit(b.dataset.d));
      pg.querySelectorAll('.wh-card').forEach(b => { b.onfocus = () => over(b.dataset.id); b.onpointerenter = e => { if (e.pointerType === 'mouse') over(b.dataset.id); }; });
      return;
    }
    if (at === 'manage') {
      on('.ptile', b => { hi = b.dataset.id; open(by(hi), false); }); on('[data-back]', () => go('who'));
      pg.querySelectorAll('.wh-row.ptile').forEach(b => { b.onfocus = () => over(b.dataset.id); });
      on('#padd', () => open({ id: 'p' + Date.now().toString(36), name: '', avatar: AVATARS_LUMIO[(list.length * 9) % AVATARS_LUMIO.length], avatarUrl: null, pinHash: null, shareAddons: true }, true));
      return;
    }
    const { d, orig, isNew } = edit, nm = $('#ename', w), url = $('#eurl', w);
    const fit = () => { nm.classList.toggle('lg', nm.value.length > 12); nm.style.width = '4ch'; nm.style.width = Math.max(nm.scrollWidth + 8, 70) + 'px'; };   // the pencil sits right after the name
    nm.oninput = () => { d.name = nm.value; fit(); };
    fit();
    nm.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); nm.blur(); } };
    if (url) url.onchange = () => { d.avatarUrl = url.value.trim() || null; pg.querySelector('.wh-e .a > .av, .wh-e .top > .av').outerHTML = pic(d, true, 232); light(); };   // (only the picture: the tap that ended the typing may be on Save)
    on('#eback', () => go('manage')); on('[data-set]', b => { edit.set = b.dataset.set; draw(); });
    on('.wh-av', b => { d.avatar = b.dataset.av; d.avatarUrl = null; draw(); });
    on('#ephoto', () => pickFile('image/*', f => photoCrop(f, w, src => { if (!edit) return; d.avatarUrl = src; if (edit.set === 'link') edit.set = AV_SETS[0][0]; draw(); })));
    on('#eshare', () => { d.shareAddons = !d.shareAddons; draw(); });
    on('#epin', async () => {
      const av = avatarHTML(d.avatar, d.avatarUrl, 76, true);
      if (!d.pinHash) { const p = await pinPad({ title: d.name || T('Profile'), setNew: true, avatar: av }); if (p) d.pinHash = await profilePinHash(d.id, p); }
      else if (!orig.pinHash) d.pinHash = null;
      else if (await pinPad({ title: d.name, avatar: av, check: async p => (await profilePinHash(d.id, p)) === orig.pinHash })) d.pinHash = null;
      if (edit && w.isConnected) { draw(); if (tv) $('#epin', w)?.focus(); }
    });
    on('#esave', () => {
      const now = profiles(), p = { id: d.id, name: d.name.trim() || T('Profile'), avatar: d.avatar, avatarUrl: d.avatarUrl, pinHash: d.pinHash, shareAddons: d.shareAddons };
      const i = now.findIndex(x => x.id === p.id); if (i >= 0) now[i] = p; else now.push(p);
      saveProfiles(now); hi = p.id; go('manage');
    });
    on('#edel', () => {
      if (isNew) return;
      if (!edit.sure) { edit.sure = true; draw(); return; }
      saveProfiles(profiles().filter(x => x.id !== d.id));
      delete CD[kS(d.id)]; delete CD[kL(d.id)]; delete CD[kF(d.id)]; dataChanged();
      hi = MAIN; go('manage');
    });
  }
  const key = e => {
    if (!w.isConnected || w.inert) { document.removeEventListener('keydown', key); return; }
    if (document.querySelector('.pop-bg')) return;   // the PIN box of the editor has the keys
    const crop = $('.wh-crop', w);
    if (e.key === 'Escape') {
      if (crop) { e.preventDefault(); $('#cno', w).click(); } else if (pin != null) { e.preventDefault(); digit('cancel'); }
      else if (at !== 'who') { e.preventDefault(); go(at === 'edit' ? 'manage' : 'who'); }
      return;
    }
    if (crop || pin == null) return;
    if (/^\d$/.test(e.key)) digit(e.key); else if (e.key === 'Backspace') { e.preventDefault(); digit('del'); }
  };
  document.addEventListener('keydown', key);
  const resized = () => {
    if (!w.isConnected || w.inert) { removeEventListener('resize', resized); return; }
    if (wide() !== lastWide && document.activeElement?.tagName !== 'INPUT') { lastWide = wide(); draw('jump'); } else sprinkle({ jump: true });
  };
  addEventListener('resize', resized);
  pg.addEventListener('scroll', () => sprinkle({ jump: true }), { capture: true, passive: true });
  // changes from another device: shown at once, but never in the middle of a PIN or an edit
  WHO = { redraw() { if (!w.isConnected || busy || pin != null || at === 'edit') return; const was = JSON.stringify(list); list = profiles(); if (JSON.stringify(list) === was) return; if (!list.some(p => p.id === hi)) hi = list[0].id; draw('jump'); } };
  draw('new');
}
/** Your own photo: move it and zoom it in the square, kept as a small picture (256 px) inside the profile itself. */
function photoCrop(file, w, done) {
  const u = URL.createObjectURL(file), im = new Image(), bad = () => { URL.revokeObjectURL(u); toast(T("That photo didn't open. Try another one.")); };
  im.onerror = bad;
  im.onload = () => {
    if (!im.naturalWidth || !w.isConnected) return bad();
    let x = 0, y = 0, z = 1, gap = 0; const pt = new Map();
    const el = document.createElement('div'); el.className = 'wh-crop'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', T('Your photo'));
    el.innerHTML = `<h2>${T('Your photo')}</h2><p class="dim">${T('Drag to move it')}</p><div class="sq"><canvas width="640" height="640"></canvas></div>
      <div class="zm">${whIc('img')}<input type="range" min="1" max="4" step=".01" value="1" aria-label="${T('Zoom')}">${whIc('img')}</div>
      <div class="two"><button class="wh-btn quiet" id="cno">${T('Cancel')}</button><button class="wh-btn pri" id="cok">${T('Use photo')}</button></div>`;
    w.appendChild(el);
    const cv = $('canvas', el), sq = $('.sq', el), range = $('input', el);
    const paint = c => {
      const n = c.width, g = c.getContext('2d'), s = Math.max(n / im.naturalWidth, n / im.naturalHeight) * z, iw = im.naturalWidth * s, ih = im.naturalHeight * s, mx = (iw - n) / 2 / n, my = (ih - n) / 2 / n;
      x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y));
      g.imageSmoothingQuality = 'high'; g.fillStyle = '#15151C'; g.fillRect(0, 0, n, n); g.drawImage(im, (n - iw) / 2 + x * n, (n - ih) / 2 + y * n, iw, ih);
    };
    const zoom = v => { z = Math.max(1, Math.min(4, v)); range.value = z; paint(cv); }, end = () => { el.remove(); URL.revokeObjectURL(u); };
    paint(cv);
    sq.onpointerdown = e => { sq.setPointerCapture(e.pointerId); pt.set(e.pointerId, [e.clientX, e.clientY]); gap = 0; };
    sq.onpointerup = sq.onpointercancel = e => { pt.delete(e.pointerId); gap = 0; };
    sq.onpointermove = e => {
      const o = pt.get(e.pointerId); if (!o) return; pt.set(e.pointerId, [e.clientX, e.clientY]);
      if (pt.size > 1) { const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) zoom(z * d / gap); gap = d; }
      else { const n = sq.getBoundingClientRect().width; x += (e.clientX - o[0]) / n; y += (e.clientY - o[1]) / n; paint(cv); }
    };
    range.oninput = () => zoom(+range.value); sq.onwheel = e => { e.preventDefault(); zoom(z * (e.deltaY < 0 ? 1.08 : .93)); };
    $('#cno', el).onclick = end;
    $('#cok', el).onclick = () => {
      const c = document.createElement('canvas'); c.width = c.height = 256; paint(c);
      let out = ''; for (const v of [.86, .74, .6, .45, .3]) { out = c.toDataURL('image/jpeg', v); if (out.length < 40000) break; }
      end(); done(out);
    };
    $('#cok', el).focus({ preventScroll: true });
  };
  im.src = u;
}
/** [then]: what the profiles page does as it goes (its way into Home). */
function enterProfile(id, then) {
  PROFILE_ID = id; raw.set('lumio.activeProfile.' + SESSION.uid, id);
  unlocked.clear(); loadProfileData(); applyTheme(); applyLang();
  PROFILE_CHOSEN = true; WHO = null;
  document.querySelectorAll('.welcome').forEach(x => x.remove());
  if (then) setTimeout(then, 0);
  // the same hash fires no hashchange, so route it here (the page stayed empty)
  if (PENDING_LINK) { const h = PENDING_LINK; PENDING_LINK = null; if (location.hash === h) route(); else location.hash = h; return; }
  if (location.hash !== '#/home') location.hash = '#/home'; else route();
  setTimeout(welcomeOnce, 600);
}

/**
 * First run: a short welcome, once for each profile on this device, and only for a profile that has nothing saved or
 * watched yet (people who already use Lumio don't need it). Phone: a card at the bottom; TV: the whole screen.
 */
function welcomeOnce() {
  const key = `lumio.welcomed.${SESSION?.uid}.${PROFILE_ID}`;
  if (raw.get(key, false) || $('.wx')) return;
  raw.set(key, true);
  if (LIB.length) return;
  const tv = !!window.LumioTV, me = activeProfile();
  const pts = [['play', "Press Play. That's it.", tv ? 'Lumio picks the best copy for this TV and starts it.' : 'Lumio picks the best copy for this screen and starts it.'],
    ['bookmark', 'Save it for later', tv ? 'Choose My List on any title. It waits in Library on every screen.' : 'Tap the bookmark on any title. It waits in Library on every screen.'],
    tv ? ['group', 'Watch together', 'Start a watch party from the player and invite family.'] : ['cast', 'Watch on the big screen', 'Send it to your TV, or watch together with family.']];
  const w = document.createElement('div');
  w.className = 'wx';
  const close = () => { document.removeEventListener('keydown', back); w.classList.add('out'); setTimeout(() => w.remove(), 300); };
  function back(e) { if (e.key === 'Escape' || e.key === 'Backspace' || e.keyCode === 10009) { e.preventDefault(); close(); } }
  document.addEventListener('keydown', back);
  w.onclick = e => { if (e.target === w) close(); };
  const draw = () => {
    w.innerHTML = `<div class="wx-card" role="dialog" aria-modal="true" aria-labelledby="wx-h">
      <button class="wx-lang" type="button" lang="${S.lang === 'ar' ? 'en' : 'ar'}">${S.lang === 'ar' ? 'English' : 'العربية'}</button>
      <img class="wx-mark" src="${iconURL(S.iconColor || 'midnight', 112)}" alt="">
      <h1 id="wx-h">${T('Welcome,')} <bdi>${esc(me?.name || '')}</bdi></h1>
      <p class="wx-sub">${T("Three things, then it's movie time.")}</p>
      <ul class="wx-pts">${pts.map(([i, h, s]) => `<li><span class="wx-ic">${ic(i)}</span><div><b>${T(h)}</b><small>${T(s)}</small></div></li>`).join('')}</ul>
      <button class="tp-play wx-go" type="button">${ic('play')}<b>${T('Start watching')}</b></button>
      <small class="wx-note">${T('Shows once for each profile.')}</small></div>`;
    $('.wx-go', w).onclick = close;
    $('.wx-lang', w).onclick = () => { S.lang = S.lang === 'ar' ? 'en' : 'ar'; saveSettings(); applyLang(); renderNav(null); route(); draw(); $('.wx-go', w).focus(); };
  };
  draw();
  document.body.appendChild(w);
  setTimeout(() => $('.wx-go', w)?.focus(), 50);
}

// ============================================================================ settings
/**
 * Settings, organised like the phone & TV apps: a hub (profile card, then Account / General / About groups — each row a
 * coloured icon, title, summary and chevron) and one page per topic at #/settings/<page>.
 */
let SET_PAGE = null;
// Android / desktop Chrome: keep the browser's install prompt so "Install Lumio" is one tap
let INSTALL_PROMPT = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); INSTALL_PROMPT = e; });
window.addEventListener('appinstalled', () => { INSTALL_PROMPT = null; toast('Lumio installed'); });
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isIOSSafari = () => isIOS() && /Safari/.test(navigator.userAgent) && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(navigator.userAgent);
const SET_LINE = { account: 'Email, sign out and delete account', party: 'Watch together, in sync', language: 'The language the app speaks', content: 'Region and catalogs',
  addons: 'Where titles play from', playback: 'Player, subtitles and skipping', install: 'Lumio on your home screen', about: 'Version and what’s new' };
const SET_PAGES = {
  account: ['Account', 'user', '#3B82F6'], party: ['Watch party', 'group', '#EC4899'], language: ['Language', 'lang', '#0EA5E9'],
  content: ['Titles & region', 'movie', '#F59E0B'], addons: ['Sources', 'ext', '#8B5CF6'], playback: ['Playback', 'playC', '#22C55E'],
  install: ['Install the app', 'phone', '#14B8A6'], about: ['About Lumio', 'info', '#64748B'],
};
/**
 * Is each switched-on source answering? One quiet request each (at most 6 s): a site that can't be reached is "not
 * answering". Kept 5 minutes. Install links can carry personal keys: they're only fetched, never sent anywhere.
 * (no-cors: the answer itself can't be read, only whether the site answered, so a CORS rule never counts as down.)
 */
const SRC_HEALTH = { at: 0, st: {} };
const srcCheckable = a => a.enabled !== false && !a.builtIn && /^https?:/.test(a.url || '');
async function srcPing(url) {
  const c = new AbortController(), timer = setTimeout(() => c.abort(), 6000);
  try { await fetch(url, { mode: 'no-cors', cache: 'no-store', signal: c.signal }); return 'ok'; } catch (e) { return 'down'; } finally { clearTimeout(timer); }
}
async function srcHealth(force) {
  const list = S.addons.filter(srcCheckable);
  const fresh = Date.now() - SRC_HEALTH.at < 3e5 && list.every(a => SRC_HEALTH.st[a.url] === 'ok' || SRC_HEALTH.st[a.url] === 'down');
  if (!list.length || (fresh && !force)) return;
  SRC_HEALTH.at = Date.now();
  await Promise.all(list.map(async a => { SRC_HEALTH.st[a.url] = 'checking'; SRC_HEALTH.st[a.url] = await srcPing(a.url); }));
}
/** The Sources row's value: how many don't answer (amber), Checking…, or how many are on. */
function srcSummary() {
  const list = S.addons.filter(srcCheckable), down = list.filter(a => SRC_HEALTH.st[a.url] === 'down').length;
  if (down) return { text: `${down} ${T('not answering')}`, warn: true };
  if (list.some(a => !SRC_HEALTH.st[a.url] || SRC_HEALTH.st[a.url] === 'checking')) return { text: T('Checking…'), warn: false };
  return { text: `${S.addons.filter(a => a.enabled !== false).length} ${T('on')}` + (list.length ? ` · ${T('all answering')}` : ''), warn: false };
}
/** Your Lumio Premium seat (drop_status), or null: shown on the Settings ticket. Remembered for this visit. */
async function dropSeat() {
  if (dropSeat.m !== undefined) return dropSeat.m;
  try {
    const r = await fetch(`${SB_URL}/rest/v1/rpc/drop_status`, { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + await sbToken(), 'Content-Type': 'application/json' }, body: '{}' });
    dropSeat.m = r.ok ? ((await r.json())?.me?.member || null) : null;
  } catch (e) { return null; }
  return dropSeat.m;
}
function settingsView(page) {
  if (page !== undefined) SET_PAGE = page || null;
  page = SET_PAGE;
  if (window.LumioTV) return tvSettings(page);
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  const chev = `<span class="chev">${S.lang === 'ar' ? '‹' : '›'}</span>`;
  const row = (href, icon, tint, title, sub) => `<a class="hub-row" href="${href}"><span class="hub-ic" style="--t:${tint}">${ic(icon)}</span><div><b>${esc(T(title))}</b><small>${esc(sub)}</small></div>${chev}</a>`;
  const go = k => row('#/settings/' + k, SET_PAGES[k][1], SET_PAGES[k][2], SET_PAGES[k][0], settingsSummary(k));
  if (!page || !SET_PAGES[page]) {
    // Settings, "Souq at night": you as a Premium ticket, a live preview, quick switches, then groups with a coloured dot
    const p = activeProfile(), th = BG_THEMES.find(t => t[0] === bgThemeKey(S.bgTheme)) || BG_THEMES[0];
    const nrow = (href, icon, tint, title, val, id, hint) => `<a class="nrow" ${href ? `href="${href}"` : `role="button" tabindex="0"`} ${id ? `id="${id}"` : ''} style="--t:${tint}"><span class="nic">${ic(icon)}</span><span class="nt"><b>${esc(T(title))}</b>${hint ? `<i>${esc(T(hint))}</i>` : ''}</span>${val ? `<small>${esc(val)}</small>` : ''}${chev}</a>`;
    const qs = (key, icon, tint, title, sub) => { const on = key === 'skip' ? S.skipIntro !== 'off' : !!S[key];
      if (key === 'skip' && S.skipIntro === 'auto') sub = 'Skips by itself';   // set to Auto on the Playback page
      return `<button class="qs ${on ? 'on' : ''}" data-qs="${key}" style="--t:${tint}" role="switch" aria-checked="${on}"><span class="qs-top">${ic(icon)}<span class="switch ${on ? 'on' : ''}"></span></span><b>${T(title)}</b><small>${on ? T(sub) : T('Off')}</small></button>`; };
    const lab = (text, tint) => `<div class="nlab" style="--t:${tint}"><i></i>${esc(text)}</div>`;
    const teal = '#2DD4BF', pink = '#F472B6', amber = '#FBBF24', violet = '#A78BFA';
    view.innerHTML = `<div class="setb gutter">
      <h1 class="setb-title">${T('Settings')}</h1>
      <div class="setb-you">${lab(T('You'), amber)}<div class="ticket"><div class="tk-paper">
        <div class="tk-top"><span class="tk-mark"><img src="drop/mark.png" alt=""><span dir="ltr">LUMIO</span></span><span class="tk-tag" id="tk-tag"></span></div>
        <div class="tk-mid"><span class="tk-av">${avatarHTML(p.avatar, p.avatarUrl, 46)}</span><div><b>${esc(p.name)}</b><small id="tk-line">${esc(SESSION?.email || T('Not signed in'))}</small></div><button class="tk-switch" id="me-switch" type="button">${T('Switch profile')}</button></div>
        <div class="tk-bot" id="tk-seat">${T('Not a member yet')}</div></div>
        <div class="tk-stub"><div class="v"><b id="tk-stub">LUMIO</b><small id="tk-no"></small></div></div></div></div>
      <div class="setb-prev"><div class="prev"><span class="prev-chip"><i></i>${T('Live preview')}</span>
        <span class="prev-sub ${S.subBg ? 'box' : ''}" style="font-size:${(15 * S.subScale).toFixed(1)}px">${T('Hell answers to me! For I am DOOM!')}</span></div>
        ${lab(T('Quick switches'), teal)}<div class="qsw">${qs('autoNext', 'playC', teal, 'Auto-play', 'Next episode starts')}${qs('skip', 'ffwd', teal, 'Skip button', 'Intro and recap')}${qs('amoled', 'moon', violet, 'Pure black', 'No glow, true black')}${qs('subBg', 'subs', amber, 'Subtitle box', 'Behind subtitles')}</div></div>
      <div class="setb-list">
        ${lab(S.lang === 'ar' ? T('Watching|group') : 'Watching', teal)}<div class="ngroup">
          <div class="nrow nsize" style="--t:${teal}"><span class="nic">${ic('subs')}</span><b>${T('Subtitle size')}</b><small id="sz-v">${Math.round(S.subScale * 100)}%</small>
            <input type="range" id="sz" min="0.5" max="2" step="0.1" value="${S.subScale}" aria-label="${T('Subtitle size')}"></div>
          ${nrow('#/settings/playback', 'subs', teal, 'Playback', (() => { try { return new Intl.DisplayNames([S.lang === 'ar' ? 'ar' : 'en'], { type: 'language' }).of(S.subLang); } catch (e) { return S.subLang; } })(), '', 'Player, subtitles and skipping')}</div>
        ${lab(T('Look'), pink)}<div class="ngroup">${nrow('#/appearance', 'palette', pink, 'Appearance', T(th[1]), '', 'Background, colour, font and app icon')}${nrow('#/settings/language', 'lang', pink, 'Language', S.lang === 'ar' ? 'العربية' : 'English')}</div>
        ${lab(T('Sources & Live TV'), amber)}<div class="ngroup">${nrow('#/settings/addons', 'ext', amber, 'Sources', srcSummary().text, 'src-row', 'Where titles play from')}${nrow('#/settings/content', 'movie', amber, 'Titles & region', regionName(S.region), '', "What's popular where you are")}</div>
        ${lab(T('Account'), violet)}<div class="ngroup">${nrow('', 'user', violet, 'Profiles', '', 'me-profiles', 'Switch or add a profile')}${SESSION ? nrow('#/settings/account', 'user', violet, 'Account', '', '', 'Email, sign out and delete account') : ''}${nrow('#/settings/party', 'group', violet, 'Watch party', PARTY.code ? `${T('In party')} ${PARTY.code}` : '')}${standalone ? '' : nrow('#/settings/install', 'phone', violet, 'Install the app', '')}${nrow('#/settings/about', 'info', violet, 'About Lumio', '')}${SESSION ? nrow('', 'logout', 'var(--dim)', 'Sign out', '', 'me-out') : ''}</div>
      </div><div style="height:30px"></div></div>`;
    const tap = (el, fn) => { if (!el) return; el.onclick = fn; el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } }; };
    $('#me-switch').onclick = () => profilesView();
    tap($('#me-profiles'), () => profilesView());
    tap($('#me-out'), async () => { if (await askSure('Sign out?', 'Your library and settings stay saved in your account.', 'Sign out')) signOut(); });
    view.querySelectorAll('[data-qs]').forEach(b => b.onclick = () => {
      const k = b.dataset.qs;
      if (k === 'skip') { const m = S.skipIntro === 'off' ? 'button' : 'off'; S.skipIntro = m; S.skipRecap = m; }   // on: a Skip intro / Skip recap button in the player
      else S[k] = !S[k];
      saveSettings(); if (k === 'amoled') applyTheme(); settingsView(null);
      view.querySelector(`[data-qs="${k}"]`)?.focus();
    });
    const sz = $('#sz'), sub = view.querySelector('.prev-sub');
    sz.oninput = () => { S.subScale = +sz.value; $('#sz-v').textContent = Math.round(S.subScale * 100) + '%'; sub.style.fontSize = (15 * S.subScale).toFixed(1) + 'px'; };
    sz.onchange = () => saveSettings();
    const srcRow = () => { const r = $('#src-row'); if (!r) return; const { text, warn } = srcSummary(); r.classList.toggle('warn', warn);
      let v = r.querySelector('small'); if (!v) { v = document.createElement('small'); r.insertBefore(v, r.lastElementChild); } v.textContent = text; };
    srcRow(); srcHealth().then(srcRow);
    if (SESSION) dropSeat().then(m => {
      if (!m || !$('#tk-seat')) return;
      const days = Math.max(0, Math.floor((Date.parse(m.ends_at) - Date.now()) / 864e5)), seat = String(m.seat_no).padStart(4, '0');
      $('#tk-tag').textContent = m.drop_name || '';
      $('#tk-line').textContent = T('Premium membership');
      $('#tk-seat').innerHTML = `${T('Seat')} <b>${seat}</b> · ` + esc(S.lang === 'ar' ? `باقي ${days} يوم` : `${days} days left`);
      $('#tk-stub').textContent = T('PREMIUM');
      $('#tk-no').textContent = `${T('No.')} ${seat}`;
    });
    return;
  }
  const [title, , tint] = SET_PAGES[page];
  // the hub's parts (as the apps): Back and the serif title, one line on what the page is for, groups with a dot in the
  // page's colour, choices as one track and switches lit in it
  const head = `<div class="set-top gutter" style="--pt:${tint}"><a class="icon-btn" href="#/settings" aria-label="${T('Back')}">${ic('back')}</a><h1 class="setb-title">${T(title)}</h1></div>
    <div class="lib-sync gutter lib-line set-line" style="--t:${tint}"><i></i>${esc(T(SET_LINE[page]))}</div><div class="gutter set-page" style="--pt:${tint}">`;
  const body = settingsPage(page, standalone);
  view.innerHTML = head + body + '<div style="height:40px"></div></div>';
  bindSettings(page);
}
/**
 * Settings on the Samsung TV app, the way TV apps lay them out: the list on the left, the open page on the right. Moving
 * through the list shows each page by itself; OK (or →) goes into it. Appearance opens as its own page.
 */
/** Settings → About on the TV: the fast home (drawn with Lightning; on unless switched off) and a speed meter. */
function tvTests() {
  const isOn = key => key === 'lumio.fasthome' ? localStorage.getItem(key) !== '0' : localStorage.getItem(key) === '1';   // the fast home is on unless switched off
  const sw2 = (key, title, sub) => `<div class="set-row"><div><b>${T(title)}</b><small>${T(sub)}</small></div><button class="switch ${isOn(key) ? 'on' : ''}" data-tvtest="${key}" role="switch" aria-checked="${isOn(key)}"></button></div>`;
  return `<div class="set-h">${T('Speed')}</div><div class="card">
    ${sw2('lumio.fasthome', 'Fast home', 'Home drawn straight on the TV’s graphics chip (Lightning) instead of as a web page')}
    ${sw2('lumio.speedmeter', 'Speed meter', 'Frames a second and how long a remote press takes, in the top corner')}</div>`;
}
const TV_SET = ['me', 'party', 'appearance', 'language', 'content', 'addons', 'playback', 'about'];
function tvSettings(page) {
  // drawn with Lightning: the hub (and its Language, Playback and About pages) there; a page that needs typing here, alone
  if (!page && window.LumioTV.fastSettings && window.LumioTV.fastSettings()) { view.innerHTML = ''; return; }
  if (page && window.LumioFast && (TV_SET.includes(page) || page === 'account')) return tvSettingsPage(page);
  page = TV_SET.includes(page) ? page : 'me';
  const p = activeProfile();
  const label = k => k === 'me' ? p.name : k === 'appearance' ? T('Appearance') : T(SET_PAGES[k][0]);
  const sub = k => k === 'me' ? T('Profile and sign out') : k === 'appearance' ? T('Theme, title colour, Arabic font and app icon') : k === 'about' ? T('Version and this TV') : settingsSummary(k);
  const icon = k => k === 'me' ? `<span class="tvset-av">${avatarHTML(p.avatar, p.avatarUrl, 40)}</span>`
    : k === 'appearance' ? `<span class="hub-ic" style="--t:#A855F7">${ic('palette')}</span>` : `<span class="hub-ic" style="--t:${SET_PAGES[k][2]}">${ic(SET_PAGES[k][1])}</span>`;
  view.innerHTML = `<div class="tvset"><div class="tvset-nav" id="tvset-nav">${TV_SET.map(k => `<button class="tvset-row ${k === page ? 'on' : ''}" data-set="${k}">${icon(k)}<div><b>${esc(label(k))}</b><small>${esc(sub(k))}</small></div></button>`).join('')}</div>
    <div class="tvset-pane" id="tvset-pane"></div></div>`;
  const pane = $('#tvset-pane'), nav = $('#tvset-nav');
  const show = k => {
    if (k === 'appearance') { pane.innerHTML = `<div class="tvset-go">${ic('palette')}<h2>${T('Appearance')}</h2><p class="dim">${T('Theme, title colour, Arabic font and app icon')}</p><a class="btn acc" href="#/appearance">${ic('palette')}${T('Appearance')}</a></div>`; return; }
    SET_PAGE = k;
    nav.querySelectorAll('.tvset-row').forEach(b => b.classList.toggle('on', b.dataset.set === k));
    if (k === 'me') {
      pane.innerHTML = `<div class="me-head"><span class="me-av">${avatarHTML(p.avatar, p.avatarUrl, 104)}</span><h1>${esc(p.name)}</h1><small class="dim">${esc(SESSION?.email || '')}</small>
        <div class="row-btns"><button class="btn tonal" id="me-switch">${ic('user')}${T('Switch profile')}</button>${SESSION ? `<button class="btn outline" id="me-out">${ic('logout')}${T('Sign out')}</button>` : ''}</div>${SESSION ? `<button class="danger-link" id="me-del">${T('Delete account')}</button>` : ''}</div>`;
      $('#me-switch').onclick = () => profilesView();
      $('#me-del') && ($('#me-del').onclick = deleteAccount);
      $('#me-out') && ($('#me-out').onclick = async () => { if (await askSure('Sign out?', 'Your library and settings stay saved in your account.', 'Sign out')) signOut(); });
      return;
    }
    pane.innerHTML = `<h1 class="tvset-h">${esc(label(k))}</h1>${settingsPage(k, false)}${k === 'about' ? tvTests() : ''}`;
    bindSettings(k);
    if (k === 'about') pane.querySelectorAll('[data-tvtest]').forEach(b => b.onclick = () => {
      const key = b.dataset.tvtest, on = key === 'lumio.fasthome' ? localStorage.getItem(key) !== '0' : localStorage.getItem(key) === '1';
      try { localStorage.setItem(key, on ? '0' : '1'); } catch (e) { /* storage full */ }
      if (key === 'lumio.speedmeter') location.reload(); else show('about');
    });
  };
  show(page);
  let t;
  nav.addEventListener('focusin', e => { const b = e.target.closest('.tvset-row'); clearTimeout(t); if (b && b.dataset.set !== SET_PAGE) t = setTimeout(() => { if (document.activeElement === b) show(b.dataset.set); }, 220); });
  nav.querySelectorAll('.tvset-row').forEach(b => b.onclick = () => {
    if (b.dataset.set === 'appearance') { location.hash = '#/appearance'; return; }
    if (b.dataset.set !== SET_PAGE) show(b.dataset.set);
    const first = [...pane.querySelectorAll('button, a[href], input, select, textarea')].find(x => x.offsetParent !== null);
    first && first.focus();
  });
}
/** One settings page by itself (opened from the Lightning hub; Back goes to the hub). */
function tvSettingsPage(page) {
  const title = page === 'me' ? activeProfile().name : T((SET_PAGES[page] || [page])[0]);
  view.innerHTML = `<div class="tvset tvset-solo"><div class="tvset-pane"><h1 class="tvset-h">${esc(title)}</h1>${settingsPage(page, false)}${page === 'about' ? tvTests() : ''}</div></div>`;
  bindSettings(page);
}
function settingsSummary(k) {
  switch (k) {
    case 'account': return T('Profile and sign out');
    case 'party': return PARTY.code ? `${T('In party')} ${PARTY.code}` : T('Watch together in sync, chat and reactions');
    case 'language': return S.lang === 'ar' ? 'العربية' : 'English';
    case 'content': return `${T('Your country:')} ${regionName(S.region)}`;
    case 'addons': return `${S.addons.filter(a => a.enabled !== false).length} ${T('of')} ${S.addons.length} ${T('on')} · ${T('Where Lumio looks for a copy to play')}`;
    case 'playback': return T('Player, subtitles, skipping and auto-play');
    case 'install': return T(isIOS() ? 'One tap, then confirm in Settings' : 'Add Lumio to your Home Screen');
    default: return T('Version and this browser');
  }
}
const sw = (id, on) => `<button class="switch ${on ? 'on' : ''}" id="${id}" role="switch" aria-checked="${!!on}"></button>`;
function settingsPage(page, standalone) {
  const modeChips = (id, val) => `<div class="chips" style="padding:8px 0 0">${['off', 'button', 'auto'].map(m => `<button class="chip sm ${val === m ? 'on' : ''}" data-mode="${id}:${m}">${T({ off: 'Off', button: 'Button', auto: 'Auto' }[m])}</button>`).join('')}</div>`;
  switch (page) {
    case 'account': return `<div class="card">
      <div class="set-row">${avatarHTML(activeProfile().avatar, activeProfile().avatarUrl, 48)}<div><b>${esc(activeProfile().name)}</b><small>${T(activeProfile().id === MAIN ? 'Main profile' : activeProfile().shareAddons ? "Uses the main profile's addons" : 'Own addon list')}</small></div><button class="btn tonal" id="pswitch" style="height:36px;padding:0 14px">${T('Switch profile')}</button></div>
      <div class="set-row"><span class="pin-ic">${ic('user')}</span><div><b>${esc(SESSION?.email || '')}</b><small>${T('Syncs automatically')}</small></div></div>
      <div class="set-row" style="gap:10px"><button class="btn outline" id="signout" style="height:36px;padding:0 14px">${T('Sign out')}</button><button class="btn danger-link" id="delacct" style="height:36px;padding:0 14px">${T('Delete account')}</button></div></div>`;
    case 'party': return partySettingsHTML();
    case 'language': return `<div class="card"><div class="set-row" style="display:block"><b>${T('App language')}</b><small>${T('Movie and show titles always stay in English')}</small>
      <div class="chips" style="padding:10px 0 0"><button class="chip ${S.lang !== 'ar' ? 'on' : ''}" data-lang="en">English</button><button class="chip ${S.lang === 'ar' ? 'on' : ''}" data-lang="ar">العربية</button></div></div></div>`;
    case 'content': return `<div class="card">
      <div class="set-row" style="display:block"><b>${T("Streaming region")}</b><small>${T("Which country's Netflix, Disney+, Prime Video… catalogs to show")} (US, KW, SA, AE, GB…)</small><input class="field" id="region" style="margin-top:8px" maxlength="2" value="${esc(S.region)}"></div>
      <div class="set-row" style="display:block"><b>${T("TMDB API key")}</b><small>${T(S.tmdbKey ? 'Using your own key. Clear the field and save to go back to the built-in key.' : 'Built-in key is active. Paste your own key only if you want to override it.')}</small><input class="field" id="tmdbKey" style="margin-top:8px" type="password" autocomplete="off" value="${esc(S.tmdbKey)}"></div></div>`;
    case 'addons': return `<div class="card"><form class="set-row" style="display:grid;gap:10px" id="addf"><small style="margin:0">${T("Paste the link of a source you trust (it ends in manifest.json). Only add sources you have the right to stream.")}</small>
      <input class="field" id="addu" type="url" placeholder="https://…/manifest.json" autocomplete="off"><button class="btn acc" type="submit" style="justify-self:start">${T("Install addon")}</button>
      ${window.LumioTV ? `<button class="btn" type="button" id="addphone" style="justify-self:start">${ic('phone')}${T('Add with your phone')}</button>` : ''}</form><div id="addph"></div></div>
      <p class="dim" style="font-size:12px;margin:12px 4px">${T("Addons at the top are asked first. Switch one off to keep it without using it.")}</p>
      ${S.addons.map((a, i) => `<div class="card addon ${a.enabled === false ? 'off' : ''} ${a.enabled !== false && SRC_HEALTH.st[a.url] === 'down' ? 'down' : ''}" data-ai="${i}">
        <div class="set-row"><span class="ad-logo">${a.logo ? `<img src="${esc(a.logo)}" alt="">` : ic('ext')}</span><div><b>${esc(a.name)}</b><small>${[a.builtIn ? T('Built-in') : '', a.version ? 'v' + esc(a.version) : '', (a.resources || []).map(r => T(r)).join(' · ')].filter(Boolean).join('  •  ')}</small></div>${sw('aon' + i, a.enabled !== false)}</div>
        <div class="ad-down"><i></i><span>${T("Didn't answer just now. Its site may be down, or its link needs updating.")}</span><button class="btn sm" data-retry="${i}">${T('Try again')}</button></div>
        ${a.description ? `<p class="ad-desc">${esc(a.description)}</p>` : ''}
        <div class="ad-acts">${a.builtIn ? '' : `<button class="btn tonal sm" data-cfg="${i}">${ic('tune')}${T('Configure')}</button><button class="icon-btn" data-link="${i}" title="${T('Update link')}">${ic('link')}</button>`}
          <button class="icon-btn" data-ref="${i}" title="${T('Refresh')}">${ic('sync')}</button><span style="flex:1"></span>
          <button class="icon-btn" data-mv="${i}:-1" ${i ? '' : 'disabled'} title="${T('Move up')}">${ic('up')}</button><button class="icon-btn" data-mv="${i}:1" ${i < S.addons.length - 1 ? '' : 'disabled'} title="${T('Move down')}">${ic('down')}</button>
          <button class="icon-btn danger" data-del="${i}" title="${T('Remove')}">${ic('del')}</button></div>
        <form class="ad-link hidden" data-lf="${i}"><small>${T("After saving your settings on the addon's page, copy its new install link (…/manifest.json) and paste it here.")}</small><div class="prow"><input class="field" value="${esc(a.url)}" autocomplete="off"><button class="btn acc">${T('Save')}</button></div></form>
      </div>`).join('') || `<div class="card"><div class="set-row"><small>${T("No addons installed")}</small></div></div>`}`;
    case 'playback': return `<div class="set-h">${ic('ffwd')}${T("Skipping")}</div><div class="card">
      <div class="set-row" style="display:block"><b>${T("Skip intros")}</b><small>${T("Opening titles and theme songs")}</small>${modeChips('skipIntro', S.skipIntro)}</div>
      <div class="set-row" style="display:block"><b>${T("Skip recaps")}</b><small>${T("“Previously on…” at the start of episodes")}</small>${modeChips('skipRecap', S.skipRecap)}</div>
      <div class="set-row" style="display:block"><b>${T("Skip credits")}</b><small>${T("Shows “Next Episode” on series")}</small>${modeChips('skipCredits', S.skipCredits)}</div>
      <div class="set-row"><div><b>${T("Auto-skip nudity scenes")}</b><small>${T("Skips scenes in filter files you import, and scenes you mark yourself in the player under Scenes")}</small></div>${sw('skipNudity', S.skipNudity)}</div></div>
      <div class="set-h">${ic('playC')}${T("Player")}</div><div class="card">
      <div class="set-row"><div><b>${T("Auto-play next episode")}</b></div>${sw('autoNext', S.autoNext)}</div>
      <div class="set-row" style="display:block"><b>${T('Subtitle size')}: <span id="ssv">${Math.round(S.subScale * 100)}%</span></b><input type="range" id="subScale" min="0.6" max="2" step="0.1" value="${S.subScale}"></div>
      <div class="set-row" style="display:block"><b>${T("Preferred subtitle language")}</b><small>${T("ISO code, e.g. en, ar")}</small><input class="field" id="subLang" style="margin-top:8px" maxlength="3" value="${esc(S.subLang)}"></div></div>`;
    case 'install': return installPage();
    default: return `<div class="card"><div class="set-row"><span class="pin-ic">${ic('info')}</span><div><b>${window.LumioTV ? 'Lumio for Samsung TV' : 'Lumio web'}</b><small>${T('Version')} ${esc((document.querySelector('script[src*="app.js"]')?.getAttribute('src') || '').split('v=')[1] || '')}</small></div></div>
      <div class="set-row"><div><b>${T(window.LumioTV ? 'This TV' : 'This browser')}</b><small>${esc(navigator.userAgent.replace(/^Mozilla\/5\.0 /, '').slice(0, 120))}${window.LumioTV ? ` · ${innerWidth}×${innerHeight} · ${getComputedStyle(document.documentElement).getPropertyValue('--z').trim() || 1}×` : ''}</small></div></div>
      ${window.LumioTV ? '' : `<div class="set-row"><div><small>${T('Works best in Safari on iPhone. HDR & Dolby Vision play natively on supported iPhones for HLS/MP4 streams.')}</small></div></div>`}</div>`;
  }
}
/** Settings → Install the app. iPhone: a one-tap installer profile (Settings → Install). Android/desktop: the browser's own install. */
function installPage() {
  const icon = `<img class="inst-ic" src="${iconURL(S.iconColor || 'classic', 120)}" alt="">`;
  const steps = list => `<ol class="inst-steps">${list.map(([e, t, d]) => `<li><span class="n">${e}</span><div><b>${T(t)}</b>${d ? `<small>${T(d)}</small>` : ''}</div></li>`).join('')}</ol>`;
  if (isIOS() && !isIOSSafari()) return `<div class="card inst">${icon}<h2>${T('Open this page in Safari')}</h2>
    <p class="dim">${T('iPhone only installs apps from Safari. Copy the link, open Safari and paste it, then come back here.')}</p>
    <button class="btn acc big" id="instcopy">${ic('link')}${T('Copy link')}</button></div>`;
  if (isIOS()) return `<div class="card inst">${icon}<h2>${T('Install Lumio on your iPhone')}</h2>
      <p class="dim">${T('Lumio opens full-screen from your Home Screen like a real app — with the icon you picked in Appearance.')}</p>
      <a class="btn acc big" id="instgo" href="${SB_URL}/functions/v1/install-profile?icon=${encodeURIComponent(S.iconColor || 'classic')}">${ic('phone')}${T('Install Lumio')}</a></div>
    <div class="card inst-how" id="insthow">${steps([
      ['1', 'Tap “Allow”', 'Safari asks to download a configuration profile.'],
      ['2', 'Open the Settings app', 'Tap “Profile Downloaded” at the top (or General → VPN & Device Management).'],
      ['3', 'Tap “Install”', 'Enter your passcode and tap Install again. It only adds the Lumio icon.'],
      ['✓', 'Open Lumio from your Home Screen', 'Sign in once inside the app.']])}</div>
    <details class="card inst-alt"><summary>${T('Prefer the classic way?')}</summary>${steps([
      ['1', 'Tap the Share button in Safari', null], ['2', 'Choose “Add to Home Screen”', null], ['3', 'Tap “Add”', null]])}</details>`;
  return `<div class="card inst">${icon}<h2>${T('Install Lumio')}</h2>
    <p class="dim">${T('Opens in its own window from your home screen or desktop, like a real app.')}</p>
    ${INSTALL_PROMPT ? `<button class="btn acc big" id="instprompt">${ic('phone')}${T('Install Lumio')}</button>`
      : `<p class="dim" style="font-size:13px">${T('In Chrome or Edge: open the browser menu (⋮) and choose “Install app” or “Add to Home screen”.')}</p>`}</div>`;
}

function bindSettings(page) {
  $('#instgo')?.addEventListener('click', () => setTimeout(() => $('#insthow')?.classList.add('lit'), 600));
  $('#instcopy')?.addEventListener('click', () => { navigator.clipboard?.writeText(location.origin + location.pathname).then(() => toast('Link copied'), () => toast('Copy failed')); });
  $('#instprompt')?.addEventListener('click', async () => { const p = INSTALL_PROMPT; if (!p) return; p.prompt(); const r = await p.userChoice.catch(() => null); INSTALL_PROMPT = null; if (r?.outcome === 'accepted') toast('Lumio installed'); settingsView(); });
  const re = () => settingsView();
  const on = (sel, ev, fn) => { const el = $(sel); if (el) el[ev] = fn; };
  on('#signout', 'onclick', signOut);
  on('#delacct', 'onclick', deleteAccount);
  on('#pswitch', 'onclick', () => { PROFILE_CHOSEN = false; profilesView(); });
  view.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { S.lang = b.dataset.lang; saveSettings(); renderNav(null); re(); renderNav('settings'); });
  const toggle = (id, key) => on('#' + id, 'onclick', () => { S[key] = !S[key]; saveSettings(); re(); });
  toggle('skipNudity', 'skipNudity'); toggle('autoNext', 'autoNext');
  const psetDraw = () => { const old = $('.pset'); if (!old) return; const t = document.createElement('div'); t.innerHTML = partySettingsHTML(); old.replaceWith(t.firstElementChild); partySettingsWire($('.pset'), psetDraw); };
  if ($('.pset')) partySettingsWire($('.pset'), psetDraw);
  view.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { const [k, m] = b.dataset.mode.split(':'); S[k] = m; saveSettings(); re(); });
  on('#subScale', 'oninput', e => { S.subScale = +e.target.value; $('#ssv').textContent = Math.round(S.subScale * 100) + '%'; saveSettings(); });
  on('#subLang', 'onchange', e => { S.subLang = e.target.value.trim().toLowerCase(); saveSettings(); });
  on('#region', 'onchange', e => { const v = e.target.value.trim().toUpperCase(); if (/^[A-Z]{2}$/.test(v)) { S.region = v; saveSettings(); servicesReady = null; cache.clear(); toast('Region set to ' + v); } else toast('Use a 2-letter country code'); });
  on('#tmdbKey', 'onchange', e => { S.tmdbKey = e.target.value.trim(); saveSettings(); cache.clear(); servicesReady = null; toast('Saved'); });
  if (page !== 'addons') return;
  const keep = (old, fresh) => Object.assign(fresh, { enabled: old.enabled !== false, builtIn: !!old.builtIn });
  // sources that don't answer get an amber note with Try again (same check as the Settings row)
  const marks = () => view.querySelectorAll('.addon[data-ai]').forEach(c => { const a = S.addons[+c.dataset.ai]; c.classList.toggle('down', !!a && a.enabled !== false && SRC_HEALTH.st[a.url] === 'down'); });
  if ($('#addf')) srcHealth().then(marks);
  view.querySelectorAll('[data-retry]').forEach(b => b.onclick = async () => { const a = S.addons[+b.dataset.retry]; b.disabled = true; SRC_HEALTH.st[a.url] = await srcPing(a.url); b.disabled = false; marks(); });
  on('#addf', 'onsubmit', async e => {
    e.preventDefault(); const u = $('#addu').value.trim(); if (!u) return;
    try { const a = await fetchManifest(u); S.addons = S.addons.filter(x => x.url !== a.url).concat(a); saveSettings(); toast('Installed ' + a.name); re(); }
    catch (err) { toast("Couldn't load that manifest"); }
  });
  on('#addphone', 'onclick', () => addFromPhone($('#addph')));
  S.addons.forEach((a, i) => on('#aon' + i, 'onclick', () => { a.enabled = a.enabled === false; saveSettings(); re(); }));
  view.querySelectorAll('[data-cfg]').forEach(b => b.onclick = () => window.open(addonBase(S.addons[+b.dataset.cfg]) + '/configure', '_blank', 'noopener'));
  view.querySelectorAll('[data-link]').forEach(b => b.onclick = () => view.querySelector(`[data-lf="${b.dataset.link}"]`).classList.toggle('hidden'));
  view.querySelectorAll('[data-lf]').forEach(f => f.onsubmit = async e => {
    e.preventDefault(); const i = +f.dataset.lf, u = f.querySelector('input').value.trim();
    try { const a = keep(S.addons[i], await fetchManifest(u)); S.addons[i] = a; S.addons = S.addons.filter((x, j) => j === i || x.url !== a.url); saveSettings(); toast('Addon updated'); re(); }
    catch { toast("Couldn't load manifest"); }
  });
  view.querySelectorAll('[data-ref]').forEach(b => b.onclick = async () => {
    const i = +b.dataset.ref; try { S.addons[i] = keep(S.addons[i], await fetchManifest(S.addons[i].url)); saveSettings(); toast('Addon updated'); re(); } catch { toast("Couldn't load manifest"); }
  });
  view.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => { const [i, d] = b.dataset.mv.split(':').map(Number), j = i + d; if (j < 0 || j >= S.addons.length) return; const [x] = S.addons.splice(i, 1); S.addons.splice(j, 0, x); saveSettings(); re(); });
  view.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { const a = S.addons[+b.dataset.del]; S.addons.splice(+b.dataset.del, 1); saveSettings(); toast('Removed ' + a.name); re(); });
}

/**
 * "Add with your phone" on the Samsung TV (supabase/addon_handoff.sql, as on Android TV): a QR to
 * lumiotv.github.io/add/?c=CODE; the phone pastes the install link there and this TV installs it. Codes last 10 minutes.
 */
function addFromPhone(box) {
  if (!box) return;
  const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const call = (name, code) => fetch(`${SB_URL}/rest/v1/rpc/${name}`, { method: 'POST',
    headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_code: code }) })
    .then(async r => { const t = await r.text(); if (r.status === 404 || /PGRST202/.test(t)) throw new Error("Adding from your phone isn't set up on the server yet"); if (!r.ok) throw new Error('HTTP ' + r.status); return t ? JSON.parse(t) : null; });
  const run = {}; box._run = run;
  const code = Array.from(crypto.getRandomValues(new Uint8Array(8)), b => ABC[b % ABC.length]).join(''), url = `https://lumiotv.github.io/add/?c=${code}`, t0 = Date.now();
  let msg = T('Waiting for your phone…'), bad = false;
  const live = () => box._run === run && box.isConnected;
  const draw = () => {
    if (!live()) return;
    const qr = window.qrcode ? (() => { const q = qrcode(0, 'M'); q.addData(url); q.make(); return q.createSvgTag({ cellSize: 6, margin: 2, scalable: true }); })() : '';
    box.innerHTML = `<div class="card addph"><div class="tvsi-qr">${qr}</div><div><b>${esc(T('Add with your phone'))}</b>
      <small>${esc(T("Scan with your phone and paste the add-on's install link there. It's added here in a few seconds."))}</small>
      <div class="addph-code" dir="ltr">${code}</div><small dir="ltr">lumiotv.github.io/add</small><p class="${bad ? 'err' : 'dim'}">${esc(msg)}</p></div></div>`;
  };
  draw();
  if (!window.qrcode) needLib('qr').then(ok => { if (ok) draw(); });
  (async () => {
    try { await call('addon_handoff_start', code); } catch (e) { msg = T(e.message); bad = true; return draw(); }
    while (live()) {
      await new Promise(r => setTimeout(r, 2000));
      if (!live()) return;
      if (Date.now() - t0 > 9 * 60000) return addFromPhone(box);   // a fresh code before this one runs out
      try {
        const link = await call('addon_handoff_take', code);
        if (!link) { if (bad) { bad = false; msg = T('Waiting for your phone…'); draw(); } continue; }
        msg = T('Installing…'); bad = false; draw();
        const a = await fetchManifest(link).catch(() => null);
        if (!a) { msg = T("Couldn't load that manifest"); bad = true; draw(); return setTimeout(() => live() && addFromPhone(box), 4000); }
        S.addons = S.addons.filter(x => x.url !== a.url).concat(a); saveSettings(); toast('Installed ' + a.name);
        return settingsView();
      } catch (e) { msg = T(e.message); bad = true; draw(); }
    }
  })();
}

/** A sheet of fonts, each name shown in its own font; [list] is [key, name, sample, font file key]. */
function fontSheet(title, list, current, onPick) {
  const root = sheet(title, list.map(([k, n, smp]) => ({ t: n, s: smp, on: k === current, fn: () => onPick(k) })));
  root.querySelectorAll('.opt').forEach((b, i) => { const f = list[i][3]; if (f) b.style.fontFamily = `"Lumio F ${f}", ${fontStacks().text}`; });
  return root;
}
/** Subtitle font: Standard (the device's own) or one of Lumio's text fonts; [back] reopens the sheet it came from. */
function subFontSheet(back) {
  fontSheet('Subtitle font', SUB_FONTS.map(([k, n, f]) => [k, n, f && /plex|kufi|almarai|readex|alex/.test(f) ? 'عند منو الريموت؟' : (f ? "Who's watching?" : ''), f]), S.subFont || 'standard',
    k => { S.subFont = k; saveSettings(); applyTheme(); if (back) setTimeout(back, 0); });
}

/** Settings → Appearance: theme colour, AMOLED, title colour, Arabic font, app icon colour (synced with the apps). */
function appearanceView() {
  const sw = (id, on) => `<button class="switch ${on ? 'on' : ''}" id="${id}" role="switch" aria-checked="${!!on}"></button>`;
  const cinemaOn = S.accent === 'cinema' && S.titleColor === 'cinema' && S.arabicFont === 'kufi' && S.englishFont === 'poster' && S.iconColor === 'cinema';
  const arF = AR_FONTS.find(f => f[0] === arFontKey(S.arabicFont)), enF = EN_FONTS.find(f => f[0] === enFontKey(S.englishFont));
  const pt = '#8B7CFF', bgNow = BG_THEMES.find(t => t[0] === bgThemeKey(S.bgTheme)) || BG_THEMES[0];
  const row = (icon, c, title, sub, end, cls = '') => `<div class="set-row ap-r ${cls}"><span class="ap-disc" style="--c:${c}">${ic(icon)}</span><div><b>${T(title)}</b><small>${T(sub)}</small></div>${end}</div>`;
  const grp = (name, extra = '') => `<div class="set-h ap-h"><span>${T(name)}</span>${extra}</div>`;
  // as the apps: a live preview on top drawn in your choices, then One tap, Colour, Background, Letters, Motion & sound,
  // App icon (and on the website the navigation bar), each a group with a dot in the page's colour
  view.innerHTML = `<div class="set-top gutter" style="--pt:${pt}"><a class="icon-btn" href="#" data-act="back" aria-label="${T('Back')}">${ic('back')}</a><h1 class="setb-title">${T("Appearance")}</h1></div>
  <div class="lib-sync gutter lib-line set-line" style="--t:${pt}"><i></i>${esc(T('Saved to your account: phone, TV and web follow it'))}</div>
  <div class="gutter set-page" style="--pt:${pt}">
    <div class="card ap-live" style="${bgNow[7] ? `background-image:linear-gradient(to bottom, rgba(0,0,0,.25), rgba(0,0,0,.75)), url('${scenePath(bgNow[0], true, S.amoled, true)}')` : `background:${bgNow[3]}`}">
      <div class="ap-live-top"><img src="${iconURL(S.iconColor || 'classic', 72)}" alt=""><span class="ap-live-tag"><i></i>${T('Live preview')}</span></div>
      <h2 class="ap-live-h">${S.lang === 'ar' ? 'السينما الليلة' : T('Tonight at the movies')}</h2>
      <div class="ap-live-btns">${playPill({ label: T('Play'), cls: 'ap-pp' }).replace('<button', '<button tabindex="-1" aria-hidden="true"')}<span class="ap-det">${ic('info')}${T('Details')}</span></div></div>
    ${grp('One tap')}
    <button class="ap-cinema ap-strip ${cinemaOn ? 'on' : ''}" id="apcin"><span class="ap-film">${ic('movie')}</span><div><b>${T("Classic cinema look")}</b><small>${T("Red titles, poster headings, red theme and icon in one tap")}</small></div><span class="ap-apply">${T(cinemaOn ? 'Applied' : 'Apply')}</span></button>
    ${grp('Colour')}
    <div class="card"><div class="set-row" style="display:block"><b>${T("Theme colour")}</b><small class="dim">${T("Buttons, highlights, the navigation pill and progress bars")}</small>
      <div class="colors" style="padding-top:14px">${ACCENTS.map(([k, n, c]) => `<button class="dot ${S.accent === k ? 'on' : ''}" data-acc="${k}"><i style="background:${c}">${ic('check')}</i>${T(n)}</button>`).join('')}
        <button class="dot custom ${S.accent === 'custom' ? 'on' : ''}" data-acc="custom"><i><span style="background:${esc(S.customAccent)}">${ic('check')}</span></i>${T("Custom")}</button></div>
      ${S.accent === 'custom' ? `<div style="padding-top:14px"><input type="color" id="custc" value="${esc(S.customAccent)}" aria-label="Custom colour"></div>` : ''}</div>
      <div class="set-row" style="display:block"><b>${T("Title colour")}</b><small class="dim">${T("Page titles and section headings")}</small>
      <div class="ap-aas">${TITLES.map(([k, n, c]) => `<button class="ap-aa ${S.titleColor === k ? 'on' : ''}" data-title="${k}" style="--c:${c || 'var(--accent)'}"><b>Aa</b><small>${T(n)}</small></button>`).join('')}</div></div></div>
    ${grp('Background', `<small class="ap-more">${BG_THEMES.length} · ${T('swipe for more')}</small>`)}
    <div class="card"><div class="set-row" style="display:block"><small class="dim">${T("Behind every page and the cards on it")}</small>
      <div class="ap-bgs">${BG_THEMES.map(([k, n, about, bg, s1, s2, glows, scene]) => `<button class="ap-bg ${bgThemeKey(S.bgTheme) === k ? 'on' : ''}" data-bgt="${k}">
        <span class="sw" style="background:${scene ? `url('${scenePath(k, true, S.amoled, true)}') center/cover, ${bg}` : glows.map(([c, x, y, r, a]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, ${c === 'accent' ? 'var(--accent)' : c}${c === 'accent' ? '' : Math.round(Math.min(.6, a * 1.6) * 255).toString(16).padStart(2, '0')}, transparent ${Math.round(r * 70)}%)`).concat([bg]).join(', ')}">
          <i style="background:${s1}"></i><i style="background:${s2};width:70%"></i>${ic('check')}</span><b>${T(n)}</b><small class="dim">${T(about)}</small></button>`).join('')}</div></div>
      ${row('moon', '#2EE6D6', 'AMOLED black', 'Pure black under any background, for OLED screens', sw('amoled', S.amoled))}
      ${row('sparkle', '#2EE6D6', 'Neon glow', S.amoled ? 'Off while Pure black is on' : 'Glowing icons and frames in Settings', sw('neonglow', !!S.neonGlow && !S.amoled), S.amoled ? 'dis' : '')}</div>
    ${grp('Letters')}
    <div class="card"><button class="set-row ap-font" id="apar"><span class="ap-smp" style="font-family:'Lumio F ${arF[3]}', ${SYS_FONTS}">${arF[2]}</span><div><b>${T('Arabic')} · ${T(arF[1])}</b><small>${T('Used when the app is in Arabic')}</small></div>${ic('chevR')}</button>
      <button class="set-row ap-font" id="apen"><span class="ap-smp" style="font-family:'Lumio F ${enF[4]}', ${SYS_FONTS}${enF[0] === 'poster' ? ';letter-spacing:.03em;font-weight:400' : ''}">${T(enF[1])}</span><div><b>${T('English')} · ${T(enF[1])}</b><small>${T(enF[2])}</small></div>${ic('chevR')}</button></div>
    <p class="dim ap-note">${T('Movie titles stay in English letters.')}</p>
    ${grp('Motion & sound')}
    <div class="card">${row('walk', '#FF8A5C', 'Startup animation', "Lumio's dots appear one by one when it opens", sw('apintro', S.intro !== false))}
      ${S.intro !== false ? row('vol', '#FF8A5C', 'Startup sound', 'Soft and short, at media volume, never over your music', sw('apintros', S.introSound !== false), 'ap-sub') : ''}
      <div class="set-row ap-r" style="flex-wrap:wrap"><span class="ap-disc" style="--c:#FF8A5C">${ic('movie')}</span><div><b>${T("Trailers")}</b><small>${T("Play by themselves on a title's page")}</small></div>
        <div class="chips" style="padding-top:12px">${[['sound', 'With sound'], ['muted', 'Muted'], ['off', 'Off']].map(([k, n]) => `<button class="chip ${S.trailers === k ? 'on' : ''}" data-trl="${k}">${T(n)}</button>`).join('')}</div></div>
      ${row('eyeOff', '#FF8A5C', 'Anti Spoiler', "Hide pictures and descriptions of episodes you haven't watched", sw('antisp', !!S.antiSpoiler))}</div>
    ${grp('App icon')}
    <div class="card"><div class="set-row" style="display:block"><small class="dim">${T("Changes the browser and new Home Screen icon; the phone and TV apps follow too")}</small>
      <div class="ap-icons">${ICONS.map(([k, n]) => `<button class="ap-icon ${S.iconColor === k ? 'on' : ''}" data-icon="${k}"><img src="${iconURL(k, 116)}" alt="">${T(n)}</button>`).join('')}</div></div></div>
    ${grp('Navigation bar')}
    <div class="card"><div class="set-row" style="display:block"><b>${T("Navigation bar")}</b><small class="dim">${T("Either size grows to show what's going on (casting, a film on your TV, downloads), like the iPhone's island. Tap it for the controls.")}</small>
      <div class="chips" style="padding-top:12px">${[['standard', 'Standard'], ['compact', 'Compact']].map(([k, n]) => `<button class="chip ${(S.navStyle || 'standard') === k ? 'on' : ''}" data-nav="${k}">${T(n)}</button>`).join('')}</div></div>
      <div class="set-row"><div><b>${T("Names in the navigation bar")}</b><small>${T(window.LumioTV ? "Show the name of the page the remote is on" : "A small name under each icon")}</small></div>${sw('navlbl', S.navLabels !== false)}</div></div>
    ${grp('Tabs')}
    <div class="card"><div class="set-row"><div><b>${T("Soccer")}</b><small>${T("Live scores and where to watch, in the menu bar")}</small></div>${sw('soctab', S.soccerTab !== false)}</div>
      <div class="set-row"><div><b>${T("Diwaniya")}</b><small>${T("Friends and family, in the menu bar")}</small></div>${sw('dwtab', S.diwaniyaTab !== false)}</div></div>
    <div style="height:40px"></div>
  </div>`;
  const set = patch => { Object.assign(S, patch); saveSettings(); appearanceView(); };
  $('#apcin').onclick = () => set({ accent: 'cinema', titleColor: 'cinema', arabicFont: 'kufi', englishFont: 'poster', iconColor: 'cinema' });
  $('#apar').onclick = () => fontSheet('Arabic font', AR_FONTS.map(([k, n, ar, f]) => [k, ar, T(n), f]), arFontKey(S.arabicFont), k => set({ arabicFont: k }));
  $('#apen').onclick = () => { const root = fontSheet('English font', EN_FONTS.map(([k, n, about, f]) => [k, n, about, f]), enFontKey(S.englishFont), k => set({ englishFont: k }));
    // the name in each font's headings style (serif for Premium, tall capitals for Movie poster)
    root.querySelectorAll('.opt > div').forEach((d, i) => { const h = EN_FONTS[i][4]; d.firstChild && d.firstChild.nodeType === 3 && d.insertBefore(Object.assign(document.createElement('b'), { textContent: d.firstChild.textContent, style: `display:block;font-family:"Lumio F ${h}";font-size:${h === 'bebas' ? 24 : 18}px;font-weight:${h === 'bebas' ? 400 : 700};letter-spacing:${h === 'bebas' ? '.03em' : '0'}` }), d.firstChild) && d.firstChild.nextSibling.remove(); }); };
  $('#amoled').onclick = () => set({ amoled: !S.amoled });
  $('#neonglow').onclick = () => { if (!S.amoled) set({ neonGlow: !S.neonGlow }); };
  $('#navlbl').onclick = () => set({ navLabels: S.navLabels === false });
  $('#soctab').onclick = () => set({ soccerTab: S.soccerTab === false });
  $('#dwtab').onclick = () => set({ diwaniyaTab: S.diwaniyaTab === false });
  $('#antisp').onclick = () => set({ antiSpoiler: !S.antiSpoiler });
  view.querySelectorAll('[data-nav]').forEach(b => b.onclick = () => { set({ navStyle: b.dataset.nav }); $('#nav')?.classList.toggle('compact', S.navStyle === 'compact'); });
  view.querySelectorAll('[data-bgt]').forEach(b => b.onclick = () => set({ bgTheme: b.dataset.bgt }));
  // TV: highlighting a background tries it in the preview ("Trying …, OK keeps it"), as Lumio for Android TV
  if (window.LumioTV) view.querySelectorAll('[data-bgt]').forEach(b => b.addEventListener('focus', () => {
    const t = BG_THEMES.find(x => x[0] === b.dataset.bgt), live = $('.ap-live'), tag = $('.ap-live-tag', live); if (!t || !live) return;
    live.style.background = t[7] ? `linear-gradient(to bottom, rgba(0,0,0,.25), rgba(0,0,0,.75)) center/cover, url('${scenePath(t[0], true, S.amoled, true)}') center/cover` : t[3];
    tag.lastChild.textContent = t[0] === bgThemeKey(S.bgTheme) ? T('Live preview') : `${T('Trying')} ${T(t[1])} · ${T('OK keeps it')}`;
  }));
  $('#apintro').onclick = () => set({ intro: S.intro === false });
  $('#apintros') && ($('#apintros').onclick = () => set({ introSound: S.introSound === false }));
  view.querySelectorAll('[data-acc]').forEach(b => b.onclick = () => set({ accent: b.dataset.acc }));
  $('#custc')?.addEventListener('input', e => { S.customAccent = e.target.value; saveSettings(); });
  $('#custc')?.addEventListener('change', () => appearanceView());
  view.querySelectorAll('[data-title]').forEach(b => b.onclick = () => set({ titleColor: b.dataset.title }));
  view.querySelectorAll('[data-trl]').forEach(b => b.onclick = () => set({ trailers: b.dataset.trl }));
  view.querySelectorAll('[data-icon]').forEach(b => b.onclick = () => set({ iconColor: b.dataset.icon }));
}


// ============================================================================ watch party
/**
 * Watch together with the phone and TV apps: same rooms (Supabase Realtime, nothing stored), same rules.
 * Whoever is in control sends the playback state; everyone else follows (±5% speed for small drift,
 * a jump for big drift). Guests play from their own add-ons, with the host's stream as a backup.
 */
const PARTY = {
  id: Array.from({ length: 10 }, () => 'abcdefghjkmnpqrstuvwxyz23456789'[Math.floor(Math.random() * 31)]).join(''),
  code: null, ws: null, joined: false, connected: false, ref: 0, joinRef: null, hb: null, retry: 0, closed: true,
  members: [], presence: {}, hostId: null, controllerId: null, title: null, remote: null, chat: [], unread: 0,
  requests: [], detached: false, asked: false, shareStream: false, opening: null, applyUntil: 0, joinedAt: 0, ticker: null, hostCheck: null,
  // the host's rules (who can pause and skip: me | ask | anyone; wait for everyone; 3-2-1), who's behind, reactions on the timeline
  rules: { who: 'ask', wait: true, countdown: true }, behind: {}, marks: [], countdownEnd: 0, autoPaused: false, iBehind: false, statusAt: 0,
};
const QUICK_MSGS = ['Ready! 👍', 'Pause please ⏸️', 'Wait for me ⏳', "Can't hear 🔇", 'Back in a minute', 'Good night 👋'];
const REACTS = ['❤️', '😂', '😮', '😢', '👏', '🔥'];
const isHost = () => PARTY.hostId === PARTY.id, isCtl = () => PARTY.controllerId === PARTY.id;
const pName = id => (PARTY.members.find(m => m.id === id) || {}).name || '?';
const myName = () => activeProfile().name || 'Me';
// invite links go through /i/: on a phone with Lumio they open the app, elsewhere the website
const INVITE = 'https://lumiotv.github.io/i/#/';
const inviteUrl = () => INVITE + 'party/' + PARTY.code;
const pKey = t => t ? `${t.type}-${t.tmdbId}-${t.season || 0}-${t.episode || 0}` : '';
const reqKey = r => r && r.id && r.type ? `${r.type}-${r.id}-${r.season || 0}-${r.episode || 0}` : '';

const pSend = (event, payload, topic) => { rtSend(PARTY, topic || 'realtime:lumio-party-' + PARTY.code, event, payload); };
const pCast = (event, payload) => pSend('broadcast', { type: 'broadcast', event, payload });
function pTrack() { if (PARTY.joined) pSend('presence', { type: 'presence', event: 'track', payload: { id: PARTY.id, name: myName(), device: 'web', joinedAt: PARTY.joinedAt } }); }

function pConnect() {
  const ws = rtSocket();
  PARTY.ws = ws;
  ws.onopen = () => rtJoin(PARTY, ws, 'realtime:lumio-party-' + PARTY.code, { key: PARTY.id }, SB_KEY, false);
  ws.onmessage = e => { try { pOnMessage(JSON.parse(e.data)); } catch { /* ignore */ } };
  ws.onclose = () => {
    PARTY.joined = false; PARTY.connected = false; clearInterval(PARTY.hb); pRender();
    if (PARTY.closed) return;
    setTimeout(() => { if (!PARTY.closed) pConnect(); }, Math.min(15000, 1000 * 2 ** Math.min(4, PARTY.retry++)));
  };
}
function pOnMessage(m) {
  if (m.topic !== 'realtime:lumio-party-' + PARTY.code) return;
  const p = m.payload || {};
  if (m.event === 'phx_reply' && m.ref === PARTY.joinRef) {
    if (p.status === 'ok') { PARTY.joined = true; PARTY.connected = true; PARTY.retry = 0; pTrack(); if (!isCtl()) pCast('hello', { from: PARTY.id }); pRender(); }
  } else if (m.event === 'broadcast') pHandle(p.event, p.payload || {});
  else if (rtPresence(PARTY, m)) pPresence();
  else if (m.event === 'phx_error' || m.event === 'phx_close') PARTY.ws?.close();
}

function partyStart(code) {
  partyLeave(true);
  Object.assign(PARTY, { code, closed: false, joinedAt: Date.now(), members: [], presence: {}, hostId: null, controllerId: null, title: null, remote: null,
    chat: [], unread: 0, requests: [], detached: false, asked: false, opening: null, rules: { who: 'ask', wait: true, countdown: true }, behind: {}, marks: [], countdownEnd: 0, autoPaused: false, iBehind: false });
  pConnect();
  clearInterval(PARTY.ticker); PARTY.ticker = setInterval(() => { if (isCtl()) { pPublish(); pWaitAll(); } else pStatus(performance.now() - PARTY.statusAt > 8000); }, 4000);
  pRender();
}
function partyCreate() {
  const r = PLAYER.req;
  if (!r || !r.id || !r.type || r.local || r.live) return toast('Watch parties work with movies and series from your add-ons');
  partyStart(Array.from({ length: 6 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 31)]).join(''));
  PARTY.hostId = PARTY.controllerId = PARTY.id;
  PARTY.rules = { who: S.partyWho || 'ask', wait: S.partyWait !== false, countdown: S.partyCountdown !== false }; PARTY.shareStream = S.partyShare === true;
  pPublish(); pRender();
}
// ---------------------------------------------------------------------------- Diwaniya (friends and family)
// The same as the apps (data/Diwaniya.kt): your account talks to Supabase, whose rules (supabase/diwaniya.sql) decide
// who sees what. While the site is open and in front it says you're here once a minute (with what's playing only while
// you share it and it isn't a title you've hidden); the tab reads your friends every 30 s while it's on screen.
/* dw helpers: begin */
const dwKey = (season, episode) => season == null || episode == null ? 0 : season * 1000 + episode;
/** Whether you've watched past what a comment gives away ([key]: season * 1000 + episode, 0 = the film). */
function dwSeen(entry, key) {
  if (!entry) return false;
  if (key === 0) return !!entry.watched || (entry.dur > 0 && entry.pos / entry.dur > 0.9);
  const done = Math.max(0, ...(entry.eps || []).map(e => { const [s, ep] = String(e).split(':').map(Number); return s >= 0 && ep >= 0 && String(e).includes(':') && !isNaN(s) && !isNaN(ep) ? s * 1000 + ep : 0; }));
  return !!entry.watched || done >= key;
}
/** The server's refusal in plain words; never its internals. */
function dwMessage(body) {
  let m = null; try { m = JSON.parse(body).message || null; } catch { /* not JSON */ }
  if (!m) return 'Something went wrong. Try again.';
  if (m.includes('no one has that code')) return 'No one has that code';
  if (m.includes('your own code')) return "That's your own code";
  if (m.includes('too many rooms')) return "You're in 20 rooms already";
  if (m.includes('too many')) return 'Too many tries. Try again later.';
  if (m.includes('set up your diwaniya')) return 'Set up your Diwaniya first';
  if (m.includes('invite has expired')) return 'That invite has expired. Ask for a new link.';
  if (m.includes('room is full')) return 'That room is full';
  if (m.includes('vote has closed')) return 'The vote has closed';
  return 'Something went wrong. Try again.';
}
const dwLabel = t => t ? (t.season != null && t.episode != null ? `${t.title} · S${t.season} E${t.episode}` : t.title) : '';
/** A poster path from TMDB ("/x.jpg") or an https link; anything else is dropped. */
const dwPoster = p => typeof p !== 'string' ? null : p.startsWith('/') ? IMG + 'w185' + p : p.startsWith('https://') ? p : null;
/** "Ahmad", "Ahmad and Noura", "Ahmad, Noura and Saad", "Ahmad, Noura and 3 more". */
const dwNames = n => n.length === 0 ? '' : n.length === 1 ? n[0] : n.length === 2 ? T('%1 and %2').replace('%1', n[0]).replace('%2', n[1])
  : n.length === 3 ? T('%1, %2 and %3').replace('%1', n[0]).replace('%2', n[1]).replace('%3', n[2]) : T('%1, %2 and %d more').replace('%1', n[0]).replace('%2', n[1]).replace('%d', n.length - 2);
/** "S1 E5" for an episode, '' for a film. */
const dwEpOfTitle = t => t && t.season != null && t.episode != null ? `S${t.season} E${t.episode}` : '';
/* dw helpers: end */

// a TV with a remote (not a tablet, which has the TV layout but a touch screen, a keyboard and WhatsApp)
const onTV = () => document.documentElement.classList.contains('tv') && !document.documentElement.classList.contains('tablet');
// tablets: a tap leaves no TV highlight on what was tapped (the remote's highlight follows focus; a finger doesn't need it)
if (document.documentElement.classList.contains('tablet')) document.addEventListener('click', e => {
  const a = document.activeElement;
  if (e.detail && a && a !== document.body && a === e.target.closest('button, a, [tabindex]')) a.blur();
});
const DW = { me: null, known: false, circle: [], requests: [], feed: null, landed: [], offline: false, beat: 0, at: 0, rooms: [], members: [], asks: [], votes: [], chats: [], room: null, openChat: null };
async function dwCall(method, path, body, prefer) {
  if (!SESSION) throw new Error('Sign in to use Diwaniya');
  let r;
  try {
    r = await fetch(`${SB_URL}/rest/v1/${path}`, { method, cache: 'no-store',
      headers: Object.assign({ apikey: SB_KEY, Authorization: 'Bearer ' + await sbToken(), 'Content-Type': 'application/json' }, prefer ? { Prefer: prefer } : {}),
      body: body == null ? (method === 'GET' || method === 'DELETE' ? undefined : '{}') : JSON.stringify(body) });
  } catch { DW.offline = true; throw new Error("Couldn't reach Diwaniya. Check your internet connection."); }
  const text = await r.text();
  if (!r.ok) throw new Error(dwMessage(text));
  DW.offline = false;
  return text ? JSON.parse(text) : null;
}
const dwRpc = (name, args = {}) => dwCall('POST', 'rpc/' + name, args);
async function dwRefresh() {
  if (!SESSION) { Object.assign(DW, { me: null, known: true, circle: [], requests: [], feed: null, landed: [] }); return; }
  try { DW.me = (await dwCall('GET', `dw_people?user_id=eq.${SESSION.uid}&select=user_id,name,avatar,code,sharing,open_party,share_picks`))[0] || null; DW.known = true; }
  catch { DW.known = true; return; }
  if (!DW.me) return;
  const [c, r, f, l] = await Promise.all([dwRpc('dw_circle').catch(() => null), dwRpc('dw_requests').catch(() => null),
    dwRpc('dw_feed', Object.assign({ lim: 40 }, DW.room != null ? { room: DW.room } : {})).catch(() => null), dwRpc('dw_landed_list').catch(() => null), dwLoadRooms().catch(() => {}), dwLoadChats().catch(() => {})]);
  if (c) DW.circle = c; if (r) DW.requests = r; if (f) DW.feed = f; if (l) DW.landed = l;
  const pic = dwMyPic();
  if (pic && pic !== DW.me.avatar) { DW.me.avatar = pic; dwCall('PATCH', `dw_people?user_id=eq.${DW.me.user_id}`, { avatar: pic.slice(0, 300) }, 'return=minimal').catch(() => {}); }
}
/** Your profile's picture is your Diwaniya picture (an https link, else the built-in avatar's id). */
function dwMyPic() { const p = activeProfile() || {}; return p.avatarUrl && String(p.avatarUrl).startsWith('https://') ? p.avatarUrl : p.avatar || null; }
/** A friend's pick you're watching: two minutes in (or a film's end) sends them a note. Only while you share, never a hidden title. */
const DW_SENT = new Set();
function dwLandedTick(w, pos, done) {
  const me = DW.me; if (!w || !me || !me.sharing || !SESSION || (S.dwHidden || []).includes(`${w.type}:${w.tmdbId}`)) return;
  const step = done && w.type === 'movie' ? 'finished' : pos >= 120000 ? 'started' : null; if (!step) return;
  const k = `${w.type}:${w.tmdbId}:${step}`; if (DW_SENT.has(k)) return; DW_SENT.add(k);
  dwRpc('dw_landed_mark', { t: w.type, tmdb: w.tmdbId, step }).catch(() => {});
}
/** What's playing here, as Diwaniya stores it (null: nothing, a live channel, or no TMDB id). */
function dwWatching() {
  const q = PLAYER.el && PLAYER.req;
  if (!q || !q.id || (q.type !== 'movie' && q.type !== 'tv') || q.live || !q.title) return null;
  return { type: q.type, tmdbId: +q.id, title: String(q.title).slice(0, 200), poster: q.poster || null, season: q.season ?? null, episode: q.episode ?? null };
}
async function dwHeartbeat() {
  if (!SESSION || S.diwaniyaTab === false || document.hidden) return;
  if (!DW.known) await dwRefresh();
  const me = DW.me; if (!me) return;
  const w = dwWatching(), hidden = !!w && (S.dwHidden || []).includes(`${w.type}:${w.tmdbId}`);
  DW.beat = Date.now();
  await dwCall('PATCH', `dw_people?user_id=eq.${me.user_id}`, { now: me.sharing && !hidden ? w : null, party: me.open_party && !hidden && PARTY.code && !PARTY.closed ? PARTY.code : null }, 'return=minimal').catch(() => {});
}
setInterval(dwHeartbeat, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - DW.beat > 30000) dwHeartbeat(); });
setTimeout(dwHeartbeat, 4000);
/** My list and what I've watched, for taste match only (never readable by anyone), at most every 6 hours. */
async function dwShelf() {
  if (!DW.me?.share_picks || Date.now() - DW.at < 6 * 3600e3) return;
  DW.at = Date.now();
  const list = [...new Set(LIB.filter(e => e.watch).map(e => `${e.type}:${e.id}`))].slice(0, 500);
  const seen = [...new Set(LIB.filter(e => e.watched || (e.eps || []).length || (e.dur > 0 && e.pos / e.dur > 0.9)).map(e => `${e.type}:${e.id}`))].slice(0, 3000);
  await dwCall('POST', 'dw_shelves?on_conflict=user_id', { list, seen }, 'return=minimal,resolution=merge-duplicates').catch(() => {});
}
const dwPerson = id => DW.me?.user_id === id ? DW.me : DW.circle.find(f => f.user_id === id) || { name: '?' };
function dwFace(avatar, name, size, online) {
  const a = avatar ? avatarHTML(avatar.startsWith('https://') ? '' : avatar, avatar.startsWith('https://') ? avatar : null, size, true)
    : `<span class="dw-ini" style="width:${size}px;height:${size}px;font-size:${Math.round(size * .42)}px">${esc(String(name || '?').slice(0, 1).toUpperCase())}</span>`;
  return `<span class="dw-face">${a}${online == null ? '' : `<i class="dw-dot ${online ? 'on' : ''}"></i>`}</span>`;
}
const dwAgo = iso => { const m = Math.floor((Date.now() - Date.parse(iso)) / 60000); return isNaN(m) ? '' : m < 1 ? T('now') : m < 60 ? m + 'm' : m < 1440 ? Math.floor(m / 60) + 'h' : Math.floor(m / 1440) + 'd'; };
const dwClock = ms => { const s = Math.floor(ms / 1000); return s >= 3600 ? `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
async function dwAct(fn) { try { await fn(); } catch (e) { toast(e.message || 'Something went wrong. Try again.'); } }

/** Diwaniya, built like Home: a banner of what your people are doing right now (stories you step through), then rows. */
const DW_BACK = new Map();
function dwBack(t) {   // the title's wide artwork (looked up once)
  const k = `${t.type}:${t.tmdbId}`;
  if (!DW_BACK.has(k)) DW_BACK.set(k, tmdb(`${t.type}/${+t.tmdbId}`).then(d => d && d.backdrop_path ? IMG + 'w1280' + d.backdrop_path : null).catch(() => null));
  return DW_BACK.get(k);
}
const dwWa = text => 'https://wa.me/?text=' + encodeURIComponent(text);
const dwPartyInvite = (code, t) => T('Join my Lumio watch party') + (t ? ': ' + dwLabel(t) : '') + '\n' + INVITE + 'party/' + code;
const dwInvite = code => T("Add me on Lumio's Diwaniya with my code") + ': ' + code.replace(/(.{4})/, '$1 ') + '\n' + INVITE + 'diwaniya/add/' + code;
const dwFaces = (list, size) => `<span class="dw-stack">${list.slice(0, 4).map(f => dwFace(f.avatar, f.name, size)).join('')}</span>`;
const dwAt = iso => { const t = Date.parse(iso); return isNaN(t) ? 0 : t; };
/** The banner's stories: parties, picks that landed, the next night, what friends watch, new picks (a quiet one otherwise). */
function dwStories(me, go) {
  const out = [], now = Date.now(), isTV = onTV();
  const people = dwPeople(DW.room), room = dwRoomNow(), nights = (DW.nights || []).filter(x => (x.room_id ?? null) === DW.room);
  const parties = {};
  people.filter(f => f.online && f.party).forEach(f => (parties[f.party] = parties[f.party] || []).push(f));
  Object.entries(parties).forEach(([code, fs]) => {
    const t = (fs.find(f => f.now) || {}).now || null;
    out.push({ key: 'party:' + code, t, tint: '#34D399', chip: T('Live now') + (room ? ' ' + T('in %s').replace('%s', room.name) : '') + ' · ' + T("%s's party").replace('%s', fs[0].name), faces: fs,
      line: dwNames(fs.map(f => f.name)) + ' ' + T(fs.length === 1 ? 'is watching' : 'are watching'), sub: [dwEpOfTitle(t), T('everyone in sync')].filter(Boolean).join(' · '),
      action: T('Join the party'), run: () => partyJoin(code), second: isTV ? null : { icon: 'share', label: T('Invite'), href: dwWa(dwPartyInvite(code, t)) } });
  });
  (DW.landed || []).filter(l => now - dwAt(l.created_at) < 48 * 3600e3).slice(0, 2).forEach(l => out.push({ key: 'landed:' + l.id, t: l.title, tint: '#F472B6', chip: T('Your pick landed'),
    faces: [{ name: l.name, avatar: l.avatar }], line: dwLandedLine(l), sub: dwAgo(l.created_at), action: T('Open'), run: () => { location.hash = `#/details/${l.title.type}/${+l.title.tmdbId}`; } }));
  const n = nights.find(x => { const at = dwAt(x.starts_at); return at > now - 3 * 3600e3 && at < now + 48 * 3600e3; });
  if (n) {
    const i = DW.nights.indexOf(n), at = dwAt(n.starts_at), host = n.host === me.user_id, mine = (n.dw_rsvps || []).find(r => r.user_id === me.user_id)?.status;
    const going = [dwPerson(n.host), ...(n.dw_rsvps || []).filter(r => r.status === 'in').map(r => dwPerson(r.user_id))];
    const when = new Date(at).toLocaleString(S.lang === 'ar' ? 'ar' : undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit' });
    out.push({ key: 'night:' + n.id, t: n.title, tint: '#FF8A5C', chip: T('Diwaniya night') + ' · ' + when, faces: going,
      line: host ? T("You're hosting") : dwPerson(n.host).name + ' ' + T('is hosting'), sub: T('%d going').replace('%d', going.length),
      action: dwRoomOpen(at) ? T('Open the room') : host || mine === 'in' ? T('Details') : T("I'm in"),
      run: () => dwRoomOpen(at) ? (DW.pendingNight = n, quickPlay(n.title.type, n.title.tmdbId, n.title.season ?? undefined, n.title.episode ?? undefined))
        : host || mine === 'in' ? go.night(i) : dwAct(async () => { await dwCall('PATCH', `dw_rsvps?night_id=eq.${n.id}&user_id=eq.${me.user_id}`, { status: 'in' }, 'return=minimal'); await dwRefreshMore(); go.redraw(); }) });
  }
  people.filter(f => f.online && f.now && !f.party).slice(0, 3).forEach(f => out.push({ key: 'watch:' + f.user_id, t: f.now, tint: '#ffffff', chip: T('Watching now'), faces: [f],
    line: T('%s is watching').replace('%s', f.name), sub: dwEpOfTitle(f.now), action: T('Watch it too'), run: () => { location.hash = `#/details/${f.now.type}/${+f.now.tmdbId}`; } }));
  (DW.feed || []).filter(p => p.kind === 'pick' && p.user_id !== me.user_id && p.title).slice(0, 2).forEach(p => out.push({ key: 'pick:' + p.id, t: p.title, tint: '#FBBF24',
    chip: T('New pick') + (p.stars ? ' · ' + '★'.repeat(p.stars) : ''), faces: [p], line: p.note ? '“' + p.note + '”' : T('%s recommends it').replace('%s', p.name), sub: p.name,
    action: T('Open'), run: () => { location.hash = `#/details/${p.title.type}/${+p.title.tmdbId}`; }, second: { icon: 'chat', label: T('Comments'), run: () => go.comments(p) } }));
  if (!out.length) {
    const last = (DW.feed || []).find(p => p.kind === 'pick' && p.title);
    out.push({ key: 'quiet', t: last ? last.title : null, tint: '#34D399', chip: room ? room.name : T('%d in your diwaniya').replace('%d', people.length), faces: people,
      line: T("Nobody's watching right now"), sub: T('Plan a night, or ask what to watch'), action: T('Plan a night'), run: () => go.plan(),
      second: room ? null : { icon: 'chat', label: T('Ask the diwaniya'), run: () => go.ask() } });
  }
  return out.slice(0, 6);
}
const dwLandedLine = l => T(l.step === 'finished' ? '%s finished your pick' : '%s pressed play on your pick').replace('%s', l.name);

function diwaniyaView(addCode = '', joinCode = '', chatWith = '') {
  view.innerHTML = `<div class="dw" id="dw-body"></div>`;
  const isTV = document.documentElement.classList.contains('tv');
  let story = 0, stories = [], matches = {}, matchFor = '', drops = [], wall = [], extrasFor = null;
  // the room's extras: episode drops and the wall of nights (looked up when the room changes)
  const extras = async () => {
    const k = String(DW.room); if (k === extrasFor || !DW.me) return; extrasFor = k;
    wall = await dwRpc('dw_wall', Object.assign({ lim: 120 }, DW.room != null ? { room: DW.room } : {})).catch(() => []);
    const people = dwPeople(DW.room);
    drops = DW.room == null ? [] : await dwDrops([...(DW.feed || []).map(p => p.title), ...(DW.nights || []).filter(n => n.room_id === DW.room).map(n => n.title), ...people.map(f => f.now), dwRoomNow()?.series].filter(Boolean), people).catch(() => []);
    if (String(DW.room) === k) draw();
  };
  const go = {
    redraw: () => draw(), ask: () => dwAsk(draw), comments: p => dwComments(p, draw), plan: () => dwPlan(DW.room, null, null, draw),
    night: i => { const root = sheet('Diwaniya night', [], `<div class="dw-sheet">${dwNightHTML(DW.nights[i], i, DW.me)}</div>`); dwNightsWire(root, draw); },
    pact: i => { const root = sheet('Side by side', [], `<div class="dw-sheet"><div class="ngroup">${dwPactHTML(DW.pacts[i], i, DW.me)}</div></div>`); dwNightsWire(root, draw); },
    post: p => {
      const root = sheet(p.title ? dwLabel(p.title) : T('Ask the diwaniya'), [], `<div class="dw-sheet">${dwPostHTML(p, 0, DW.me)}</div>`);
      dwPostWire(root, [p], draw);
    },
  };
  const drawHero = () => {
    const box = $('#dw-hero'); if (!box || !stories.length) return;
    story = (story % stories.length + stories.length) % stories.length;
    const s = stories[story], t = s.t;
    const poster = t && dwPoster(t.poster) ? dwPoster(t.poster).replace('/w185/', '/w780/') : '';
    box.style.setProperty('--t', s.tint);
    box.innerHTML = `<div class="dw-art">${poster ? `<img class="dw-pos" src="${esc(poster)}" alt=""><img class="dw-back" alt="">` : ''}</div><div class="dw-tap" aria-hidden="true"></div>
      ${stories.length > 1 ? `<div class="dw-bars">${stories.map((_, i) => `<i class="${i < story ? 'done' : i === story ? 'on' : ''}"><b></b></i>`).join('')}</div>` : ''}
      <div class="dw-top"><h1>${T('Diwaniya')}</h1><span class="dw-topr">${dwPillHTML()}${dwMsgBtn()}</span></div>${dwChipsHTML()}
      <div class="dw-info"><span class="dw-chip"><i></i>${esc(s.chip)}</span><div class="dw-logo" id="dw-logo">${t ? '' : ''}</div>
        <div class="dw-line">${s.faces.length ? dwFaces(s.faces, 28) : ''}<span>${esc(s.line)}</span></div>${s.sub ? `<small class="dw-sub">${esc(s.sub)}</small>` : ''}
        <div class="row-btns hb-btns">${playPill({ id: 'dw-act', cls: 'hero-pp', label: s.action, tint: s.tint })}
          ${s.second ? (s.second.href ? `<a class="hb-glass dw-wide" href="${esc(s.second.href)}" target="_blank" rel="noopener">${ic(s.second.icon)}<span>${esc(s.second.label)}</span></a>`
            : `<button class="hb-glass dw-wide" id="dw-2nd">${ic(s.second.icon)}<span>${esc(s.second.label)}</span></button>`) : ''}
          ${isTV ? `${s.action === T('Plan a night') ? '' : `<button class="hb-glass dw-wide" data-plan>${ic('cal')}<span>${T('Plan a night')}</span></button>`}<button class="hb-glass dw-wide" data-msgs>${ic('chat')}<span>${T('Messages')}</span></button>` : ''}
          ${isTV && stories.length > 1 ? `<button class="hb-glass" id="dw-next" aria-label="${esc(T('Next'))}">${ic('chevR')}</button>` : ''}</div></div>`;
    $('#dw-act', box).onclick = () => s.run();
    dwChipsWire(box, draw); box.querySelectorAll('[data-plan]').forEach(b => b.onclick = go.plan);
    $('#dw-2nd', box)?.addEventListener('click', () => s.second.run());
    $('#dw-next', box)?.addEventListener('click', () => { story++; drawHero(); $('#dw-next')?.focus(); });
    const pv = $('#dw-priv', box); if (pv) pv.onclick = dwPrivacy;
    $('.dw-tap', box).onclick = e => { if (stories.length < 2) return; const r = box.getBoundingClientRect(); story += (e.clientX - r.left < r.width / 3) ? -1 : 1; drawHero(); };
    $('.dw-bars i.on b', box)?.addEventListener('animationend', () => { if ($('#dw-hero') === box) { story++; drawHero(); } });
    if (t) {
      dwBack(t).then(u => { const im = $('.dw-back', box); if (u && im && stories[story] === s) im.src = u; });
      logoPath(t.type, +t.tmdbId).then(path => { const l = $('#dw-logo'); if (l && stories[story] === s) l.innerHTML = titleArt(path, t.title); });
    }
  };
  const draw = () => {
    const box = $('#dw-body'); if (!box) return;
    const me = DW.me;
    const plain = inner => { box.innerHTML = `<div class="gutter"><div class="pg-top"><h1 class="setb-title">${T('Diwaniya')}</h1><div class="lib-sync">${ic('group')}${T("Friends and family, and what they're watching")}</div></div>${inner}</div>`; };
    if (!SESSION) return plain(`<div class="empty"><b>${T('Your diwaniya')}</b><p>${T("Sign in to add friends and family, see who's online and watch together.")}</p><a class="btn acc" href="#/settings/account">${T('Sign in')}</a></div>`);
    if (!DW.known) return plain('<div class="skel" style="height:90px;border-radius:20px;margin-bottom:12px"></div>'.repeat(3));
    if (!me) {
      plain(`<div class="ngroup dw-pad"><b class="dw-h">${T('Your diwaniya')}</b><p class="dim">${T("Friends and family only. They see you're online; what you watch stays private until you share it.")}</p>
        <form id="dw-setup"><input class="field" id="dw-name" maxlength="30" value="${esc(activeProfile().name || '')}" placeholder="${esc(T('Your name'))}" required><button class="btn dw-go" type="submit">${T('Start my diwaniya')}</button></form></div>`);
      $('#dw-setup').onsubmit = e => { e.preventDefault(); dwAct(async () => { await dwCall('POST', 'dw_people', { name: $('#dw-name').value.trim().slice(0, 30), avatar: dwMyPic() }, 'return=minimal'); await dwRefresh(); draw(); if (addCode && !asked) { asked = true; dwAdd(draw, addCode); } }); };
      return;
    }
    const lab = (t, c, act) => `<div class="nlab dw-lab gutter" style="--t:${c}"><i></i>${esc(T(t))}${act ? `<button class="dw-more" data-dw="${act[1]}">${esc(T(act[0]))}</button>` : ''}</div>`;
    const labT = (t, c, act) => `<div class="nlab dw-lab gutter" style="--t:${c}"><i></i>${esc(t)}${act ? `<button class="dw-more" data-dw="${act[1]}">${esc(T(act[0]))}</button>` : ''}</div>`;
    const reqs = DW.requests.length ? lab('Requests', '#FBBF24') + `<div class="gutter"><div class="ngroup">${DW.requests.map((r, i) => `<div class="dw-req">${dwFace(r.avatar, r.name, 40)}<div><b>${esc(r.name)}</b><small class="dim">${T(r.incoming ? 'Wants to join your diwaniya' : 'Waiting for them to accept')}</small></div>${r.incoming ? `<button class="btn dw-go sm" data-acc="${i}">${T('Accept')}</button>` : ''}<button class="btn sm" data-rm="${i}">${T(r.incoming ? 'Decline' : 'Cancel')}</button></div>`).join('')}</div></div>` : '';
    const askBar = `<div class="gutter"><button class="dw-askbar" data-dw="ask">${dwFace(dwMyPic() || me.avatar, me.name, 32)}<span class="dw-askt">${T('Ask the diwaniya what to watch…')}</span>${ic('chat')}</button></div>`;
    if (!DW.circle.length && !(DW.rooms || []).length) {
      // new, nobody yet: a wall of posters behind "Bring your people"
      const posters = [...new Set(LIB.filter(e => e.poster).map(e => e.poster))].slice(0, 15);
      const wall = posters.length ? `<div class="dw-wall">${Array.from({ length: 30 }, (_, i) => `<img src="${esc(dwPoster(posters[i % posters.length]))}" alt="" loading="lazy">`).join('')}</div>` : '';
      const loved = LIB.filter(e => e.poster && (e.watched || (e.eps || []).length || (e.dur > 0 && e.pos / e.dur > .9))).slice(-12).reverse();
      box.innerHTML = `<section class="dw-hero dw-empty" style="--t:#34D399">${wall}<div class="dw-top"><h1>${T('Diwaniya')}</h1><span class="dw-topr">${dwPillHTML()}${dwMsgBtn()}</span></div>${dwChipsHTML()}
        <div class="dw-info"><div class="dw-slots"><i>${ic('plus')}</i><i>${ic('plus')}</i>${dwFace(dwMyPic() || me.avatar, me.name, 54)}<i>${ic('plus')}</i><i>${ic('plus')}</i></div>
          <h2 class="dw-big">${T('Bring your people')}</h2><p>${T('Watch with family and friends, see what they love, plan a night together. Only the people you accept ever see you.')}</p>
          <div class="row-btns hb-btns">${onTV() ? '' : playPill({ tag: 'a', id: 'dw-inv', href: dwWa(dwInvite(me.code)), label: T('Invite'), tint: '#34D399', cls: 'hero-pp' })}
            <button class="hb-glass dw-wide" data-dw="add">${ic('plus')}<span>${T('Add by code')}</span></button></div>
          <button class="dw-codechip" id="dw-copy"><small>${T('Your code')}</small><b>${esc(me.code.replace(/(.{4})/, '$1 '))}</b>${ic('link')}</button></div></section>
        ${reqs}${loved.length ? lab('Loved something lately?', '#F472B6') + `<p class="dim gutter dw-note">${T('Recommend it now: your people see it the moment they join.')}</p><div class="rail gutter">${loved.map((e, i) =>
          `<div class="dw-loved"><img src="${esc(IMG + 'w342' + e.poster)}" alt="${esc(e.title || '')}" loading="lazy"><button data-rec="${i}">${ic('heart')}${T('Recommend')}</button></div>`).join('')}</div>` : ''}
        ${askBar}${lab("When they're in", '#34D399')}<div class="rail gutter">${[['#34D399', 'group', 'Watch together', 'Their party shows here; join in one tap, talk with the walkie-talkie.'],
          ['#FF8A5C', 'cal', 'Diwaniya nights', 'Pick a film and a time, everyone starts at the same second.'], ['#F472B6', 'heart', 'Moments', 'Reactions left at a second of a film. You find them when you get there.']]
          .map(([c, i, t, l]) => `<div class="dw-prev" style="--c:${c}"><span>${ic(i)}</span><b>${T(t)}</b><small>${T(l)}</small></div>`).join('')}</div>`;
      $('#dw-inv', box)?.setAttribute('target', '_blank'); $('#dw-inv', box)?.setAttribute('rel', 'noopener');
      dwChipsWire(box, draw);
      $('#dw-copy', box).onclick = () => navigator.clipboard?.writeText(me.code).then(() => toast('Copied'), () => toast("Couldn't copy"));
      box.querySelectorAll('[data-rec]').forEach(b => b.onclick = () => { const e = loved[+b.dataset.rec]; dwRecommend({ type: e.type, tmdbId: e.id, title: e.title || '', poster: e.poster }); });
    } else {
      stories = dwStories(me, go);
      const room = dwRoomNow(), people = dwPeople(DW.room), rnights = (DW.nights || []).filter(n => (n.room_id ?? null) === DW.room);
      const online = people.slice().sort((a, b) => (b.online - a.online) || (!!b.party - !!a.party) || (!!b.now - !!a.now));
      const faces = online.map((f, i) => `<button class="dw-friend ${f.online ? '' : 'away'} ${f.party && f.online ? 'party' : f.online && f.now ? 'watching' : ''}" data-f="${i}">${dwFace(f.avatar, f.name, 56, f.online)}<b>${esc(f.name)}</b><small>${esc(f.party && f.online ? T('In a party') : f.online && f.now ? dwLabel(f.now) : T(f.online ? 'Online' : 'Away'))}</small></button>`).join('');
      const now = Date.now(), feed = DW.feed || [];
      const asks = feed.filter(p => p.kind === 'ask').slice(0, 4);
      const moments = Object.values(feed.filter(p => p.kind === 'moment' && p.user_id !== me.user_id && p.title).reduce((m, p) => { const k = `${p.title.type}:${p.title.tmdbId}:${dwEpOfTitle(p.title)}`; (m[k] = m[k] || []).push(p); return m; }, {})).slice(0, 3);
      const older = room ? [] : (DW.landed || []).slice(2, 5);
      const card = (c, icon, label, corner, body, foot, attrs) => `<button class="dw-card" style="--c:${c}" ${attrs}><span class="dw-ch">${ic(icon)}<b>${esc(label)}</b>${corner ? `<small>${esc(corner)}</small>` : ''}</span>${body}<span class="dw-foot">${foot}</span></button>`;
      const ram = room ? dwRamadan() : null;
      const tonight = [
        ...(DW.votes || []).map((v, i) => dwVoteHTML(v, i)),
        ...drops.map((d, i) => card('#2EE6D6', 'playC', T('New episode') + ' · ' + T(d.today ? 'Tonight' : 'Tomorrow'), '', `<b class="dw-ct">${esc(d.title.title + ' S' + d.season + ' E' + d.episode)}</b>${d.watchers.length ? `<small class="dim">${esc(T('%s watch it too').replace('%s', dwNames(d.watchers)))}</small>` : ''}`, `<em class="fill">${T('Watch it together')}</em>`, `data-drop="${i}"`)),
        ...(ram ? [card('#FFB547', 'moon', T('Ramadan') + ' · ' + T('Night %d').replace('%d', ram.day), '', room.series ? `<b class="dw-ct">${esc(T('%s, episode %d, together at %t').replace('%s', room.series.title).replace('%d', ram.day).replace('%t', dwTime(ram.iftar)))}</b><small class="dim">${esc(T('After iftar. Taraweeh night at %s.').replace('%s', dwTime(ram.taraweeh)))}</small>`
          : `<b class="dw-ct">${T("Pick the room's series for Ramadan")}</b><small class="dim">${esc(T('One episode a night, together after iftar (%s tonight).').replace('%s', dwTime(ram.iftar)))}</small>`, '', 'data-ramadan')] : []),
        ...rnights.map(n => {
          const i = DW.nights.indexOf(n);
          const at = dwAt(n.starts_at), host = n.host === me.user_id, mine = (n.dw_rsvps || []).find(r => r.user_id === me.user_id)?.status;
          const going = [dwPerson(n.host), ...(n.dw_rsvps || []).filter(r => r.status === 'in').map(r => dwPerson(r.user_id))];
          const when = new Date(at).toLocaleString(S.lang === 'ar' ? 'ar' : undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit' });
          const act = dwRoomOpen(at) ? `<em class="fill">${T('Open the room')}</em>` : host ? `<em>${T("You're hosting")}</em>` : mine === 'in' ? `<em>${T("You're in")}</em>` : `<em class="fill">${T("I'm in")}</em>`;
          return card('#FF8A5C', 'cal', T('Diwaniya night'), when, `<b class="dw-ct">${esc(dwLabel(n.title))}</b><small class="dim">${esc(host ? T('You picked it') : T('%s picked it').replace('%s', dwPerson(n.host).name))}</small>`,
            `${dwFaces(going, 20)}<small class="dim">${esc(T('%d going').replace('%d', going.length))}</small>${act}`, `data-night="${i}"`);
        }),
        card('#FF8A5C', 'cal', T('Plan a night'), '', `<b class="dw-ct">${T('Now, in 5 minutes, tonight, or any day')}</b><small class="dim">${T('Pick the title and the time; everyone gets a reminder.')}</small>`, '', 'data-plan'),
        ...(room && !(DW.votes || []).some(v => Date.parse(v.closes_at) > Date.now()) ? [card('#FFB547', 'star', T("Tonight's vote"), '', `<b class="dw-ct">${T("Can't decide? Let the room vote")}</b><small class="dim">${T('Two or three titles; the winner becomes the night.')}</small>`, '', 'data-votenew')] : []),
        ...asks.map(p => { const mine = p.user_id === me.user_id; return card('#FBBF24', 'chat', mine ? T('You asked') : T('%s asks').replace('%s', p.name), dwAgo(p.created_at), `<q class="dw-q">${esc(p.note || '')}</q>`,
          `<small class="dim">${esc(p.comments === 1 ? T('1 answer') : T('%d answers').replace('%d', p.comments))}</small><em>${T(mine ? 'See answers ›' : 'Answer ›')}</em>`, `data-cm="${feed.indexOf(p)}"`); }),
        ...(room ? [] : DW.pacts || []).map((p, i) => {
          const other = dwPerson(p.a === me.user_id ? p.b : p.a), mine = p.a === me.user_id ? p.a_at : p.b_at, theirs = p.a === me.user_id ? p.b_at : p.a_at, top = Math.max(mine, theirs, 1);
          const frac = k => Math.max(.04, Math.min(1, Math.floor(k / 1000) === Math.floor(top / 1000) ? (k % 1000) / Math.max(top % 1000, 1) : Math.floor(k / 1000) / Math.max(Math.floor(top / 1000), 1)));
          const bar = (f, k, c) => `<span class="dw-bar">${dwFace(f.avatar, f.name, 20)}<i><b style="width:${(frac(k) * 100).toFixed(0)}%;background:${c}"></b></i><small>${esc(dwEpOf(k))}</small></span>`;
          const line = p.status === 'pending' && p.b === me.user_id ? T('%s wants to watch it with you').replace('%s', other.name) : p.status === 'pending' ? T('Waiting for them to accept')
            : mine > theirs ? T('%s is behind · wait for them').replace('%s', other.name) : mine < theirs ? T("You're behind · catch up") : T('Neck and neck');
          return card('#2DD4BF', 'group', T('Side by side'), p.title.title, bar({ name: T('You'), avatar: dwMyPic() || me.avatar }, mine, '#2DD4BF') + bar(other, theirs, '#fff'), `<small class="dim">${esc(line)}</small>`, `data-pk="${i}"`);
        }),
        ...moments.map(ms => { const t = ms[0].title; return card('#F472B6', 'heart', T('Moments waiting'), T('no spoilers'), `<b class="dw-ct">${esc(T('%d in %s').replace('%d', ms.length).replace('%s', dwLabel(t)))}</b><small class="dim">${esc(T('From %s. Keep watching to find them.').replace('%s', dwNames([...new Set(ms.map(m => m.name))])))}</small>`, '', `data-go="#/details/${t.type}/${+t.tmdbId}"`); }),
        ...older.map(l => card('#F472B6', 'heart', T('Your pick landed'), dwAgo(l.created_at), `<b class="dw-ct">${esc(dwLandedLine(l))}</b><small class="dim">${esc(l.title.title)}</small>`, dwFace(l.avatar, l.name, 20), `data-go="#/details/${l.title.type}/${+l.title.tmdbId}"`)),
        ...(wall.length ? [card('#F3E9D7', 'star', wall.some(n => dwYearAgo(Date.parse(n.starts_at))) ? T('A year ago tonight') : T('The wall of nights'), '', `<span class="dw-wallp">${wall.slice(0, 4).map(n => dwPoster(n.title.poster) ? `<img src="${esc(dwPoster(n.title.poster))}" alt="">` : '').join('')}</span><b class="dw-ct">${esc((wall.find(n => dwYearAgo(Date.parse(n.starts_at))) || {}).title?.title || (wall.length === 1 ? T('1 night together') : T('%d nights together').replace('%d', wall.length)))}</b>`, '', 'data-wall')] : []),
      ].join('');
      const watching = online.filter(f => f.online && f.now);
      const roomAsks = room ? (DW.asks || []).filter(a => a.room_id === room.id) : [];
      const asksHTML = roomAsks.length ? lab('Asking to join', '#FF5C9A') + `<div class="gutter"><div class="ngroup">${roomAsks.map(a => `<div class="dw-req">${dwFace(a.avatar, a.name, 40)}<div><b>${esc(a.name)}</b><small class="dim">${esc(T('%1 asks to join %2').replace('%1', a.name).replace('%2', room.name))}</small></div><button class="btn dw-go sm" data-letin="${DW.asks.indexOf(a)}">${T('Let in')}</button><button class="btn sm" data-turn="${DW.asks.indexOf(a)}">${T('Not now')}</button></div>`).join('')}</div></div>` : '';
      const picks = feed.filter(p => p.kind === 'pick' && p.title);
      const code = `<div class="gutter"><div class="ngroup dw-code"><div><small class="dim">${T('Your code')}</small><b>${esc(me.code.replace(/(.{4})/, '$1 '))}</b><small class="dim">${T('Friends add you with it. Only people you accept see you.')}</small></div>${onTV() ? '' : `<a class="btn" href="${esc(dwWa(dwInvite(me.code)))}" target="_blank" rel="noopener">${ic('share')}${T('Invite on WhatsApp')}</a>`}<button class="btn" data-dw="add">${ic('plus')}${T('Add')}</button></div></div>`;
      const roomBox = room ? `<div class="gutter"><button class="dw-prev dw-roomset" style="--c:${dwRoomColor(room.color)}" data-roomset><span>${ic('tune')}</span><b>${esc(T('%s settings').replace('%s', room.name))}</b><small>${T('Invite, what it tells you, its Ramadan series, leave quietly')}</small></button></div>` : '';
      box.innerHTML = `<section class="dw-hero" id="dw-hero"></section>${room ? labT(T('Online in %s').replace('%s', room.name), '#34D399', ['Room', 'roomset']) : lab('Online now', '#34D399', ['Add', 'add'])}
        ${people.length ? `<div class="rail gutter dw-faces">${faces}</div>` : `<div class="gutter"><button class="dw-prev" style="--c:#34D399" data-roomset><span>${ic('plus')}</span><b>${T('Bring your people in')}</b><small>${T("Send the room's invite link, or add people you know.")}</small></button></div>`}${room ? asksHTML : reqs}
        ${labT(room ? T('Tonight in %s').replace('%s', room.name) : T('Tonight in your diwaniya'), '#FF8A5C', ['Plan a night', 'plan'])}<div class="rail gutter">${tonight}</div>${room ? '' : askBar}
        ${watching.length ? lab('Your people are watching', '#2DD4BF') + `<div class="rail gutter">${watching.map(f => `<a class="dw-watch" href="#/details/${f.now.type}/${+f.now.tmdbId}"><span class="dw-wpic" data-back="${esc(f.now.type + ':' + f.now.tmdbId)}">${dwPoster(f.now.poster) ? `<img src="${esc(dwPoster(f.now.poster).replace('/w185/', '/w342/'))}" alt="">` : ''}<span class="dw-who2">${dwFace(f.avatar, f.name, 26)}<b>${esc(f.name)}</b></span>${f.party ? `<em>${T('Party')}</em>` : ''}</span><b>${esc(f.now.title)}</b><small class="dim">${esc([dwEpOfTitle(f.now), T('now')].filter(Boolean).join(' · '))}</small></a>`).join('')}</div>` : ''}
        ${room ? labT(T("%s's picks").replace('%s', room.name), '#F472B6') : lab('Picks from your diwaniya', '#F472B6')}${DW.feed == null ? '<div class="gutter"><div class="skel" style="height:177px;border-radius:12px"></div></div>' : picks.length ? `<div class="rail gutter">${picks.map(p => `<button class="dw-pickp" data-post="${feed.indexOf(p)}"><span class="dw-pp">${dwPoster(p.title.poster) ? `<img src="${esc(dwPoster(p.title.poster).replace('/w185/', '/w342/'))}" alt="${esc(p.title.title)}" loading="lazy">` : ''}<span class="dw-pf">${dwFace(p.user_id === me.user_id ? dwMyPic() || p.avatar : p.avatar, p.name, 26)}</span>${p.likes ? `<span class="dw-pl">${ic('heart')}${p.likes}</span>` : ''}</span>${p.stars ? `<span class="dw-stars">${'★'.repeat(p.stars)}${'☆'.repeat(5 - p.stars)}</span>` : ''}<small>${esc(p.note ? '“' + p.note + '”' : p.title.title)}</small></button>`).join('')}</div>`
          : `<div class="gutter"><div class="empty"><b>${T('Nothing here yet')}</b><p>${T('Recommend a title from its page (the 👥 button), or ask your diwaniya what to watch.')}</p></div></div>`}
        <div id="dw-tune"></div>${room ? roomBox : code}${DW.offline ? `<p class="dim gutter">${T("Couldn't reach Diwaniya. Check your internet connection.")}</p>` : ''}`;
      drawHero();
      box.querySelectorAll('[data-back]').forEach(el => { const [type, id] = el.dataset.back.split(':'); dwBack({ type, tmdbId: +id }).then(u => { const im = el.querySelector('img'); if (u && im) im.src = u; }); });
      box.querySelectorAll('[data-f]').forEach(b => b.onclick = () => dwFriendPage(online[+b.dataset.f], draw));
      box.querySelectorAll('[data-plan]').forEach(b => b.onclick = go.plan);
      box.querySelectorAll('[data-votenew]').forEach(b => b.onclick = () => dwVoteSheet(room.id, draw));
      box.querySelectorAll('[data-vote]').forEach(b => b.onclick = () => dwAct(async () => { const [i, k] = b.dataset.vote.split(':').map(Number); const v = DW.votes[i]; await dwRpc('dw_vote_cast', { v: v.id, choice: k }); await dwLoadVotes(); draw(); box.querySelector(`[data-vote="${i}:${k}"]`)?.focus(); }));
      box.querySelectorAll('[data-drop]').forEach(b => b.onclick = () => { const d = drops[+b.dataset.drop]; dwPlan(DW.room, { ...d.title, season: d.season, episode: d.episode }, dwDropAt(d), draw); });
      box.querySelectorAll('[data-ramadan]').forEach(b => b.onclick = () => room.series ? dwPlan(room.id, { ...room.series, season: 1, episode: ram.day }, ram.iftar, draw) : dwRoomSheet(room.id, draw));
      box.querySelectorAll('[data-wall]').forEach(b => b.onclick = () => dwWallSheet(room ? room.name : T('your diwaniya'), wall));
      box.querySelectorAll('[data-roomset]').forEach(b => b.onclick = () => dwRoomSheet(room.id, draw));
      box.querySelectorAll('[data-letin]').forEach(b => b.onclick = () => dwAct(async () => { const a = DW.asks[+b.dataset.letin]; await dwRpc('dw_room_let_in', { room: a.room_id, who: a.user_id }); await dwRefresh(); draw(); }));
      box.querySelectorAll('[data-turn]').forEach(b => b.onclick = () => dwAct(async () => { const a = DW.asks[+b.dataset.turn]; await dwCall('DELETE', `dw_members?room_id=eq.${a.room_id}&user_id=eq.${a.user_id}`); DW.asks = DW.asks.filter(x => x !== a); draw(); }));
      box.querySelectorAll('[data-night]').forEach(b => b.onclick = () => { const n = DW.nights[+b.dataset.night]; dwRoomOpen(dwAt(n.starts_at)) ? (DW.pendingNight = n, quickPlay(n.title.type, n.title.tmdbId, n.title.season ?? undefined, n.title.episode ?? undefined)) : go.night(+b.dataset.night); });
      box.querySelectorAll('[data-pk]').forEach(b => b.onclick = () => go.pact(+b.dataset.pk));
      box.querySelectorAll('[data-cm]').forEach(b => b.onclick = () => dwComments(feed[+b.dataset.cm], draw));
      box.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { location.hash = b.dataset.go; });
      box.querySelectorAll('[data-post]').forEach(b => b.onclick = () => go.post(feed[+b.dataset.post]));
      // taste match with each friend, once per visit
      const ids = people.map(f => f.user_id).join();
      const tune = () => {
        const list = people.filter(f => matches[f.user_id]); const t = $('#dw-tune'); if (!t || !list.length) return;
        t.innerHTML = lab('In tune with you', '#A78BFA') + `<div class="rail gutter">${list.map(f => { const m = matches[f.user_id]; return `<button class="dw-tunec" data-tf="${esc(f.user_id)}"><span class="dw-th">${dwFace(f.avatar, f.name, 34)}<span><b>${esc(f.name)}</b><small class="dim">${T('likes what you like')}</small></span><em>${m.score}%</em></span>${m.together?.length ? `<small class="dw-tl2">${T('On both your lists, unwatched')}</small><span class="dw-tp">${m.together.slice(0, 4).map(k => `<i data-key="${esc(k)}"></i>`).join('')}</span>` : ''}</button>`; }).join('')}</div>`;
        t.querySelectorAll('[data-tf]').forEach(b => b.onclick = () => dwFriendPage(DW.circle.find(f => f.user_id === b.dataset.tf), draw));
        t.querySelectorAll('[data-key]').forEach(el => { const [type, id] = el.dataset.key.split(':'); if (type && +id) tmdb(`${type}/${+id}`).then(d => { if (d && d.poster_path) el.innerHTML = `<img src="${esc(IMG + 'w185' + d.poster_path)}" alt="">`; }).catch(() => {}); });
      };
      if (ids !== matchFor) { matchFor = ids; matches = {}; (async () => { for (const f of people.slice(0, 8)) { const m = (await dwRpc('dw_match', { other: f.user_id }).catch(() => []))[0]; if (m && m.score != null) { matches[f.user_id] = m; tune(); } } })(); }
      else tune();
    }
    box.querySelectorAll('[data-dw]').forEach(b => b.onclick = () => b.dataset.dw === 'plan' ? go.plan() : b.dataset.dw === 'roomset' ? dwRoomSheet(DW.room, draw) : (b.dataset.dw === 'add' ? dwAdd : dwAsk)(draw));
    const pv = box.querySelector('#dw-priv'); if (pv) pv.onclick = dwPrivacy;
    box.querySelectorAll('[data-acc]').forEach(b => b.onclick = () => dwAct(async () => { await dwRpc('dw_accept', { who: DW.requests[+b.dataset.acc].user_id }); await dwRefresh(); draw(); }));
    box.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => dwAct(async () => { await dwRemove(DW.requests[+b.dataset.rm].user_id); draw(); }));
  };
  draw();
  // redrawn only when something changed: on a TV a redraw would move the remote's place every 30 s
  let sig = '', asked = false, joined = false, chatted = false;
  const tick = async () => {
    if (!$('#dw-body')) return clearInterval(timer); if (document.hidden) return;
    await dwRefresh(); await dwRefreshMore().catch(() => {});
    const now = JSON.stringify([DW.me, DW.circle, DW.requests, DW.feed, DW.nights, DW.pacts, DW.landed, DW.offline, DW.rooms, DW.members, DW.asks, DW.votes, dwUnread(), DW.room]);
    if (now !== sig) { sig = now; if (!document.querySelector('.dwp')) draw(); }
    extras();
    if (addCode && !asked && DW.me) { asked = true; dwAdd(draw, addCode); }   // a "#/diwaniya/add/CODE" invite link
    if (joinCode && !joined && DW.me) { joined = true; dwJoinRoom(joinCode, draw); }   // a room's invite link
    if (chatWith && !chatted && DW.me) { chatted = true; const f = DW.circle.find(x => x.user_id === chatWith); if (f) dwFriendPage(f, draw, true); }
    dwShelf();
  };
  const timer = setInterval(tick, 30000); tick();
}
const dwPillHTML = () => DW.me ? `<button class="dw-pill ${DW.me.sharing ? 'on' : ''}" id="dw-priv">${ic(DW.me.sharing ? 'eye' : 'eyeOff')}${T(DW.me.sharing ? 'Sharing' : 'Private')}</button>` : '';
// ---- Diwaniya v4: rooms, plan a night from the tab, a person's page, private messages with voice, the room's extras
// (tonight's vote, episode drops, Ramadan nights, the wall of nights) — the same as the apps (DiwaniyaRooms.kt, Rooms.kt…)
const DW_COLORS = ['#34D399', '#7FB0FF', '#FFB547', '#FF5C9A', '#A99CFF', '#2EE6D6'];
const dwRoomColor = i => DW_COLORS[Math.max(0, Math.min(5, +i || 0))];
const dwRoomNow = () => DW.room != null ? (DW.rooms || []).find(r => r.id === DW.room) || null : null;
/** The people a night or a page in [room] is about: its members, or your friends. */
const dwPeople = room => (DW.circle || []).filter(f => room == null ? f.friend !== false : (f.rooms || []).includes(room));
const dwMine = r => (DW.members || []).find(m => m.room_id === r && m.user_id === DW.me?.user_id);
const dwTime = ms => new Date(ms).toLocaleString(S.lang === 'ar' ? 'ar' : undefined, { hour: 'numeric', minute: '2-digit' });
const dwDay = ms => new Date(ms).toLocaleString(S.lang === 'ar' ? 'ar' : undefined, { weekday: 'short' });
const dwLong = ms => new Date(ms).toLocaleString(S.lang === 'ar' ? 'ar' : undefined, { weekday: 'long', hour: 'numeric', minute: '2-digit' });
try { const r = localStorage.getItem('lumio.dw.room'); DW.room = r ? +r : null; } catch { DW.room = null; }

async function dwLoadRooms() {
  const [rs, ms, ak] = await Promise.all([dwCall('GET', 'dw_rooms?select=id,name,color,owner,series&order=created_at').catch(() => null),
    dwCall('GET', 'dw_members?select=room_id,user_id,status,notify,quiet&limit=1000').catch(() => null), dwRpc('dw_room_asks').catch(() => null)]);
  if (rs) DW.rooms = rs; if (ms) DW.members = ms; if (ak) DW.asks = ak;
  if (DW.room != null && rs && !rs.some(r => r.id === DW.room)) dwPickRoom(null, false);
  await dwLoadVotes();
}
async function dwLoadVotes() {
  if (DW.room == null) { DW.votes = []; return; }
  DW.votes = await dwRpc('dw_votes_list', { room: DW.room }).catch(() => DW.votes || []);
  for (const v of DW.votes) if (Date.parse(v.closes_at) <= Date.now() && v.night_id == null) dwRpc('dw_vote_close', { v: v.id }).catch(() => {});
}
async function dwLoadChats() {
  const got = await dwRpc('dw_chats').catch(() => null); if (!got) return;
  const before = new Map((DW.chats || []).map(c => [c.other, c.created_at]));
  if (DW.chatsLoaded) got.filter(c => c.unread && !c.mine && c.other !== DW.openChat && before.get(c.other) !== c.created_at && !(S.dwMuted || []).includes(c.other))
    .forEach(c => toast((c.name || T('Diwaniya')) + ': ' + dwChatLine(c)));
  DW.chats = got; DW.chatsLoaded = true;
}
const dwChatLine = c => c.kind === 'voice' ? '🎤 ' + T('Voice message') : c.kind === 'title' ? '🎬 ' + (c.body || T('Sent you a title')) : c.kind === 'watch' ? '▶ ' + T('Watch with me') : (c.body || '');
const dwUnread = () => (DW.chats || []).reduce((n, c) => n + (c.unread || 0), 0);
async function dwPickRoom(r, reload = true) {
  DW.room = r; try { localStorage.setItem('lumio.dw.room', r == null ? '' : String(r)); } catch { /* private window */ }
  DW.votes = [];
  if (reload) { DW.feed = null; DW.feed = await dwRpc('dw_feed', Object.assign({ lim: 40 }, r != null ? { room: r } : {})).catch(() => []); await dwLoadVotes(); }
}

/** The switcher under the page name: all my friends, each room (how many are online), and + for your rooms. */
function dwChipsHTML() {
  if (!DW.me) return '';
  const chip = (id, name, c, faces, online, on) => `<button class="dwc ${on ? 'on' : ''}" style="--c:${c}" data-room="${id}">${faces.length ? dwFaces(faces, 28) : ''}<b>${esc(name)}</b>${online ? `<i>${online}</i>` : ''}</button>`;
  const fr = dwPeople(null);
  return `<div class="dw-chips">${chip('', T('All my friends'), '#34D399', fr.slice(0, 2), fr.filter(f => f.online).length, DW.room == null)}
    ${(DW.rooms || []).map(r => { const p = dwPeople(r.id); return chip(r.id, r.name, dwRoomColor(r.color), p.slice(0, 2), p.filter(f => f.online).length, DW.room === r.id); }).join('')}
    <button class="dwc-add" data-rooms aria-label="${esc(T('Your rooms'))}">${ic('plus')}${(DW.asks || []).length ? '<i></i>' : ''}</button></div>`;
}
function dwChipsWire(box, redraw) {
  box.querySelectorAll('[data-room]').forEach(b => b.onclick = () => dwAct(async () => { await dwPickRoom(b.dataset.room === '' ? null : +b.dataset.room); redraw(); box.querySelector(`[data-room="${b.dataset.room}"]`)?.focus(); }));
  box.querySelectorAll('[data-rooms]').forEach(b => b.onclick = () => dwRoomsSheet(redraw));
  box.querySelectorAll('[data-msgs]').forEach(b => b.onclick = () => dwChats(redraw));
}
const dwMsgBtn = () => DW.me ? `<button class="dw-msgb" data-msgs aria-label="${esc(T('Messages'))}">${ic('chat')}${dwUnread() ? `<i>${dwUnread() > 9 ? '9+' : dwUnread()}</i>` : ''}</button>` : '';

/** A sheet with its own layout (the plain sheet() is a list of options). */
function dwSheet(label, html, cls = '') {
  const root = $('#sheet-root');
  root.innerHTML = `<div class="sheet-bg"></div><div class="sheet dws ${cls}" role="dialog" aria-label="${esc(label)}"><div class="grab"></div><button class="rx-x" aria-label="${esc(T('Close'))}">✕</button><div class="dws-in">${html}</div></div>`;
  $('.sheet-bg', root).onclick = closeSheet; $('.rx-x', root).onclick = closeSheet;
  setTimeout(() => root.querySelector('.dws-in button, .dws-in input, .dws-in textarea')?.focus(), 60);
  return root;
}
const dwLab = (t, extra = '') => `<div class="rx-lab">${esc(t)}${extra}</div>`;
const dwSw = (id, on) => `<button class="switch ${on ? 'on' : ''}" id="${id}" role="switch" aria-checked="${on}"><i></i></button>`;

/** Your rooms: who's asking to join, each room, and a new room (name, colour, friends). */
function dwRoomsSheet(redraw) {
  const st = { name: '', color: 3, picked: new Set() };
  const friends = dwPeople(null);
  const draw = () => {
    const root = dwSheet(T('Your rooms'), `<h2 class="dws-h">${T('Your rooms')}</h2><p class="dim">${T('Each room is its own diwaniya: its people, its nights, its picks. A room sees only itself.')}</p>
      ${(DW.asks || []).map((a, i) => { const r = (DW.rooms || []).find(x => x.id === a.room_id); return r ? `<div class="dw-askrow">${dwFace(a.avatar, a.name, 36)}<b>${esc(T('%1 asks to join %2').replace('%1', a.name).replace('%2', r.name))}</b><button class="btn sm" data-no="${i}">${T('Not now')}</button><button class="btn dw-go sm" data-in="${i}">${T('Let in')}</button></div>` : ''; }).join('')}
      ${(DW.rooms || []).map(r => { const p = dwPeople(r.id), m = dwMine(r.id), c = dwRoomColor(r.color);
        return `<button class="dw-roomrow" style="--c:${c}" data-open="${r.id}"><span class="dw-rl">${esc(r.name.slice(0, 1).toUpperCase())}</span><span><b>${esc(r.name)}</b><small class="dim">${esc(T('%d people').replace('%d', p.length + 1) + (m?.notify === 'off' ? ' · ' + T('muted') : m?.quiet ? ' · ' + T('quiet at night') : ''))}</small></span>${dwFaces(p, 26)}</button>`; }).join('')}
      <div class="dw-newroom"><b class="dws-h2">${T('New room')}</b><input class="field" id="dwrn" maxlength="30" placeholder="${esc(T('Family, Shabab, Cousins…'))}" value="${esc(st.name)}">
        <div class="dw-colors">${DW_COLORS.map((c, i) => `<button style="--c:${c}" class="${i === st.color ? 'on' : ''}" data-c="${i}" aria-label="${esc(T('Colour'))} ${i + 1}"></button>`).join('')}</div>
        ${friends.length ? dwLab(T('Who from your people?')) + `<div class="rx-ppl">${friends.map((f, i) => `<button class="rx-p ${st.picked.has(f.user_id) ? 'on' : ''}" style="--c:${dwRoomColor(st.color)}" data-p="${i}" aria-pressed="${st.picked.has(f.user_id)}"><span>${dwFace(f.avatar, f.name, 46)}<i>${ic('check')}</i></span><b>${esc(f.name)}</b></button>`).join('')}</div>` : ''}
        <button class="btn rx-go" id="dwmk" style="--c:${dwRoomColor(st.color)};--ink:#0B0B0F" ${st.name.trim() ? '' : 'disabled'}>${ic('check')}${T('Make the room')}</button>
        <small class="dim">${T("Then send its invite link from the room. It works for 3 days; people who use it ask to join and someone in the room lets them in. They see the room's people and what's shared in it, nothing else. Anyone can leave quietly.")}</small></div>
      <div class="dw-hush">${ic('lock')}<span>${T("Nobody sees who you follow. There's no friends list to look at: people only meet inside a room you both are in.")}</span></div>`);
    const n = $('#dwrn', root); n.oninput = () => { st.name = n.value; $('#dwmk', root).disabled = !st.name.trim(); };
    root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { st.color = +b.dataset.c; draw(); $(`[data-c="${st.color}"]`)?.focus(); });
    root.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const id = friends[+b.dataset.p].user_id; st.picked.has(id) ? st.picked.delete(id) : st.picked.add(id); b.classList.toggle('on'); b.setAttribute('aria-pressed', st.picked.has(id)); });
    root.querySelectorAll('[data-open]').forEach(b => b.onclick = () => dwRoomSheet(+b.dataset.open, redraw));
    root.querySelectorAll('[data-in]').forEach(b => b.onclick = () => dwAct(async () => { const a = DW.asks[+b.dataset.in]; await dwRpc('dw_room_let_in', { room: a.room_id, who: a.user_id }); await dwRefresh(); draw(); redraw(); }));
    root.querySelectorAll('[data-no]').forEach(b => b.onclick = () => dwAct(async () => { const a = DW.asks[+b.dataset.no]; await dwCall('DELETE', `dw_members?room_id=eq.${a.room_id}&user_id=eq.${a.user_id}`); DW.asks = DW.asks.filter(x => x !== a); draw(); }));
    $('#dwmk', root).onclick = () => dwAct(async () => {
      const id = await dwRpc('dw_room_make', { room_name: st.name.trim().slice(0, 30), room_color: st.color, people: [...st.picked] });
      await dwRefresh(); await dwPickRoom(+id); closeSheet(); toast('Room made'); redraw();
    });
  };
  draw();
}

/** A room's own sheet: invite link, add people, what it may tell you, its Ramadan series, rename, leave quietly. */
function dwRoomSheet(id, redraw) {
  let code = null, leaving = false, adding = new Set();
  const draw = () => {
    const r = (DW.rooms || []).find(x => x.id === id); if (!r) return closeSheet();
    const people = dwPeople(id), addable = dwPeople(null).filter(f => !(f.rooms || []).includes(id)), m = dwMine(id), c = dwRoomColor(r.color), tv = onTV();
    const series = r.series, options = [...new Map((DW.feed || []).filter(p => p.title && p.title.type === 'tv').map(p => [p.title.tmdbId, p.title])).values()].slice(0, 8);
    const root = dwSheet(r.name, `<h2 class="dws-h"><i class="dw-rdot" style="background:${c}"></i>${esc(r.name)}</h2><p class="dim">${esc(T('%d people').replace('%d', people.length + 1))}</p>
      <div class="dw-fr">${dwFace(dwMyPic() || DW.me.avatar, DW.me.name, 44)}${people.map(f => dwFace(f.avatar, f.name, 44, f.online)).join('')}</div>
      <button class="btn rx-go" id="dwinv" style="--c:#34D399;--ink:#04241A">${ic('send')}${T(tv ? 'Show the invite code' : 'Send the invite link')}</button>
      ${code ? `<div class="dw-codebox"><b>${esc(code.replace(/(.{4})/, '$1 '))}</b><small class="dim">${T('lumiotv.github.io → Diwaniya → Join a room. Works for 3 days.')}</small>${tv ? '' : `<a class="btn" href="${esc(dwWa(dwRoomInvite(r.name, code)))}" target="_blank" rel="noopener">${T('Send on WhatsApp')}</a><button class="btn" id="dwcp">${T('Copy the link')}</button>`}</div>` : ''}
      ${addable.length ? dwLab(T('Add from your people')) + `<div class="rx-ppl">${addable.map((f, i) => `<button class="rx-p ${adding.has(f.user_id) ? 'on' : ''}" style="--c:${c}" data-a="${i}"><span>${dwFace(f.avatar, f.name, 46)}<i>${ic('check')}</i></span><b>${esc(f.name)}</b></button>`).join('')}</div>${adding.size ? `<button class="btn" id="dwadd">${esc(T('Add %d').replace('%d', adding.size))}</button>` : ''}` : ''}
      ${dwLab(T('What this room tells you'))}<div class="dw-seg">${[['all', 'All notes'], ['nights', 'Nights only'], ['off', 'Muted']].map(([k, l]) => `<button class="${(m?.notify || 'all') === k ? 'on' : ''}" data-n="${k}">${T(l)}</button>`).join('')}</div>
      <div class="rx-priv"><span class="rx-pi">${ic('moon')}</span><div><b>${T('Quiet at night')}</b><small>${T('Nothing from this room 11 PM to 8 AM')}</small></div>${dwSw('dwq', !!m?.quiet)}</div>
      ${dwLab(T('Ramadan series'))}${series ? `<div class="dw-series"><b>${esc(series.title)}</b><button class="btn sm" id="dwsc">${T('Clear')}</button></div>`
        : options.length ? `<div class="rx-quick">${options.map((o, i) => `<button data-s="${i}">${esc(o.title)}</button>`).join('')}</div>` : `<p class="dim">${T("Share a series in this room first, then make it the room's series for Ramadan.")}</p>`}
      ${r.owner === DW.me.user_id ? dwLab(T('Name and colour')) + `<input class="field" id="dwnm" maxlength="30" value="${esc(r.name)}"><div class="dw-colors">${DW_COLORS.map((cc, i) => `<button style="--c:${cc}" class="${i === r.color ? 'on' : ''}" data-c="${i}"></button>`).join('')}</div><button class="btn" id="dwsv">${T('Save')}</button>` : ''}
      ${leaving ? `<p class="dim">${T('Leave quietly? Nobody gets a note. You can come back with a new invite.')}</p><div class="rx-row"><button class="btn" id="dwst">${T('Stay')}</button><button class="btn dw-red" id="dwlv">${T('Leave')}</button></div>`
        : `<button class="btn" id="dwl">${T('Leave this room')}</button>`}`);
    $('#dwinv', root).onclick = () => dwAct(async () => { code = code || await dwRpc('dw_room_invite', { room: id }); draw(); });
    $('#dwcp', root)?.addEventListener('click', () => navigator.clipboard?.writeText(dwRoomInvite(r.name, code)).then(() => toast('Copied'), () => toast("Couldn't copy")));
    root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const f = addable[+b.dataset.a]; adding.has(f.user_id) ? adding.delete(f.user_id) : adding.add(f.user_id); draw(); });
    $('#dwadd', root)?.addEventListener('click', () => dwAct(async () => { await dwRpc('dw_room_add', { room: id, people: [...adding] }); adding = new Set(); await dwRefresh(); draw(); redraw(); toast('Added'); }));
    root.querySelectorAll('[data-n]').forEach(b => b.onclick = () => dwAct(async () => { await dwNoiseSave(id, b.dataset.n, !!m?.quiet); draw(); }));
    $('#dwq', root).onclick = () => dwAct(async () => { await dwNoiseSave(id, m?.notify || 'all', !m?.quiet); draw(); });
    $('#dwsc', root)?.addEventListener('click', () => dwAct(async () => { await dwRpc('dw_room_series', { room: id, t: null }); r.series = null; draw(); }));
    root.querySelectorAll('[data-s]').forEach(b => b.onclick = () => dwAct(async () => { const o = options[+b.dataset.s], t = { type: 'tv', tmdbId: +o.tmdbId, title: o.title, poster: o.poster || null }; await dwRpc('dw_room_series', { room: id, t }); r.series = t; draw(); redraw(); }));
    let color = r.color;
    root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { color = +b.dataset.c; root.querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', +x.dataset.c === color)); });
    $('#dwsv', root)?.addEventListener('click', () => dwAct(async () => { const nm = $('#dwnm', root).value.trim().slice(0, 30); if (!nm) return; await dwCall('PATCH', `dw_rooms?id=eq.${id}`, { name: nm, color }, 'return=minimal'); r.name = nm; r.color = color; toast('Saved'); draw(); redraw(); }));
    $('#dwl', root)?.addEventListener('click', () => { leaving = true; draw(); });
    $('#dwst', root)?.addEventListener('click', () => { leaving = false; draw(); });
    $('#dwlv', root)?.addEventListener('click', () => dwAct(async () => { await dwCall('DELETE', `dw_members?room_id=eq.${id}&user_id=eq.${DW.me.user_id}`); if (DW.room === id) await dwPickRoom(null); await dwRefresh(); closeSheet(); redraw(); }));
  };
  draw();
}
async function dwNoiseSave(room, notify, quiet) {
  await dwCall('PATCH', `dw_members?room_id=eq.${room}&user_id=eq.${DW.me.user_id}`, { notify, quiet }, 'return=minimal');
  const m = dwMine(room); if (m) Object.assign(m, { notify, quiet });
}
const dwRoomInvite = (name, code) => T('Join %s on Lumio').replace('%s', name) + '\n' + INVITE + 'diwaniya/room/' + code;

/** An invite link opened the site: ask to join that room. */
function dwJoinRoom(code, redraw) {
  const root = dwSheet(T('Join a room'), `<h2 class="dws-h">${T('Join a room')}</h2><p class="dim">${T("Someone sent you a room's invite. Ask to join, and someone in the room lets you in. You'll see its people and what's shared in it, nothing else.")}</p>
    <input class="field" id="dwjc" maxlength="8" value="${esc(code)}" aria-label="${esc(T('Invite code'))}"><button class="btn rx-go" id="dwjg" style="--c:#34D399;--ink:#04241A">${ic('group')}${T('Ask to join')}</button>`);
  $('#dwjg', root).onclick = () => dwAct(async () => {
    const name = await dwRpc('dw_room_join', { invite: $('#dwjc', root).value.replace(/[^A-Za-z0-9]/g, '').toUpperCase() });
    closeSheet(); toast(T('Asked to join %s. Someone there will let you in.').replace('%s', name)); await dwRefresh(); redraw();
  });
}

/** When? Quick tiles (Now, In 5 min, In 30 min, Tonight, in Ramadan after iftar and taraweeh) and Pick a time. */
function dwWhenState(at) {
  const now = Date.now(), quick = dwWhenQuick(now, dwRamadan(now));
  const hit = at != null ? quick.find(q => q[2] === at) : quick.find(q => q[0] === 'tonight') || quick[2];
  return { now, quick, key: hit ? hit[0] : 'pick', at: at ?? hit[2], day: 0, mins: dwFirstPick(now) };
}
function dwWhenHTML(w) {
  return dwLab(T('When?')) + `<div class="rx-days">${w.quick.map(([k, l, ms]) => `<button class="${w.key === k ? 'on' : ''}" data-wk="${k}"><b>${esc(T(l))}</b><small>${esc(k === 'now' ? T('Start together') : dwTime(ms))}</small></button>`).join('')}
    <button class="${w.key === 'pick' ? 'on' : ''}" data-wk="pick"><b>${T('Pick a time')}</b><small>${esc(w.key === 'pick' ? dwDay(w.at) + ' ' + dwTime(w.at) : T('Any day'))}</small></button></div>
    ${w.key === 'pick' ? `<div class="dw-week">${[0, 1, 2, 3, 4, 5, 6].map(d => { const ms = w.now + d * 864e5; return `<button class="${w.day === d ? 'on' : ''}" data-wd="${d}"><small>${esc(d === 0 ? T('Today') : dwDay(ms))}</small><b>${new Date(ms).getDate()}</b></button>`; }).join('')}</div>
      <div class="dw-step"><button data-ws="-15" aria-label="${esc(T('15 minutes earlier'))}">−</button><b>${esc(dwTime(w.at))}</b><button data-ws="15" aria-label="${esc(T('15 minutes later'))}">+</button></div><small class="dim dw-under">${T('− and + move 15 minutes')}</small>` : ''}`;
}
function dwWhenWire(root, w, redraw) {
  root.querySelectorAll('[data-wk]').forEach(b => b.onclick = () => { w.key = b.dataset.wk; const q = w.quick.find(x => x[0] === w.key); w.at = q ? q[2] : dwWhenPick(w.now, w.day, w.mins); redraw(); root.querySelector(`[data-wk="${w.key}"]`)?.focus(); });
  root.querySelectorAll('[data-wd]').forEach(b => b.onclick = () => { w.day = +b.dataset.wd; w.at = dwWhenPick(w.now, w.day, w.mins); redraw(); root.querySelector(`[data-wd="${w.day}"]`)?.focus(); });
  root.querySelectorAll('[data-ws]').forEach(b => b.onclick = () => { w.mins = Math.max(0, Math.min(23 * 60 + 45, w.mins + +b.dataset.ws)); w.at = dwWhenPick(w.now, w.day, w.mins); redraw(); root.querySelector(`[data-ws="${b.dataset.ws}"]`)?.focus(); });
}
/** Who it goes to: all your friends, or one of your rooms. */
const dwRoomPickHTML = sel => (DW.rooms || []).length ? dwLab(T('Goes to')) + `<div class="rx-quick dw-rp">${[['', T('All my friends'), '#34D399'], ...(DW.rooms || []).map(r => [r.id, r.name, dwRoomColor(r.color)])]
  .map(([id, n, c]) => `<button class="${(sel == null ? '' : sel) === id ? 'on' : ''}" style="--c:${c}" data-rp="${id}"><i class="dw-rdot" style="background:${c}"></i>${esc(n)}</button>`).join('')}</div>` : '';

/** Plan a night from the tab: what, when, who, and a reminder; Now starts it at once and rings everyone. */
function dwPlan(room, preset = null, presetAt = null, redraw = () => {}) {
  const st = { room, title: preset, search: false, q: '', found: [], remind: true, busy: false };
  const w = dwWhenState(presetAt);
  const cands = () => {
    const m = new Map(); const add = t => { if (t && !m.has(t.type + ':' + t.tmdbId)) m.set(t.type + ':' + t.tmdbId, t); };
    add(preset);
    LIB.filter(e => e.poster && isContinue(e)).slice(-6).reverse().forEach(e => add({ type: e.type, tmdbId: +e.id, title: String(e.title || '').slice(0, 200), poster: e.poster }));
    (DW.feed || []).filter(p => p.kind === 'pick' && p.title).slice(0, 8).forEach(p => add({ type: p.title.type, tmdbId: +p.title.tmdbId, title: p.title.title, poster: p.title.poster || null }));
    LIB.filter(e => e.poster && e.watch).slice(-12).reverse().forEach(e => add({ type: e.type, tmdbId: +e.id, title: String(e.title || '').slice(0, 200), poster: e.poster }));
    return [...m.values()];
  };
  let list = cands(); if (!st.title) st.title = list[0] || null;
  let guests = new Set(dwPeople(st.room).map(f => f.user_id));
  const draw = () => {
    const people = dwPeople(st.room), shown = st.search && st.found.length ? st.found : list, r = st.room != null ? (DW.rooms || []).find(x => x.id === st.room) : null;
    const nowish = w.at - Date.now() < 120000;
    const root = dwSheet(T('Plan a night'), `<h2 class="dws-h">${T('Plan a night')}</h2><p class="dim">${T('in')} <i class="dw-rdot" style="background:${r ? dwRoomColor(r.color) : '#34D399'}"></i><b>${esc(r ? r.name : T('All my friends'))}</b></p>
      ${dwLab(T('What are we watching?'), `<button class="rx-every" id="dwps">${ic('search')}${T('Search')}</button>`)}
      ${st.search ? `<input class="field" id="dwpq" placeholder="${esc(T('A film or series'))}" value="${esc(st.q)}">` : ''}
      <div class="dw-posters">${shown.length ? shown.map((t, i) => `<button class="${st.title && st.title.type + ':' + st.title.tmdbId === t.type + ':' + t.tmdbId ? 'on' : ''}" data-t="${i}" aria-label="${esc(t.title)}">${dwPoster(t.poster) ? `<img src="${esc(dwPoster(t.poster))}" alt="">` : `<span>${esc(t.title)}</span>`}<i>${ic('check')}</i></button>`).join('') : `<p class="dim">${T('Add something to your list, or search.')}</p>`}</div>
      ${st.title ? `<b class="dw-ptitle">${esc(dwLabel(st.title))}</b>` : ''}
      ${dwWhenHTML(w)}${room == null ? dwRoomPickHTML(st.room) : ''}
      ${people.length ? dwLab(T("Who's coming?"), `<button class="rx-every" data-every style="color:#FF8A5C">${T('Everyone')}</button>`) + `<div class="rx-ppl">${people.map((f, i) => `<button class="rx-p ${guests.has(f.user_id) ? 'on' : ''}" style="--c:#FF8A5C" data-p="${i}"><span>${dwFace(f.avatar, f.name, 46)}<i>${ic('check')}</i></span><b>${esc(f.name)}</b></button>`).join('')}</div>`
        : `<p class="dim">${T(st.room == null ? 'A night needs your people. Add someone first.' : 'Nobody else is in this room yet. Invite them first.')}</p>`}
      <div class="rx-priv"><span class="rx-pi">${ic('bell')}</span><div><b>${T('Remind everyone')}</b><small>${T('10 minutes before, and when the room opens')}</small></div>${dwSw('dwrm', st.remind)}</div>
      <button class="btn rx-go" id="dwpg" style="--c:#FF8A5C;--ink:#2A1206" ${st.title && guests.size ? '' : 'disabled'}>${ic(nowish ? 'play' : 'cal')}${esc(nowish ? T('Start now') : T('Plan %s').replace('%s', dwLong(w.at)))}</button>
      <small class="dim dw-under">${T('With Now, everyone gets a ring and you start together.')}</small>`, 'dwplan');
    dwWhenWire(root, w, draw);
    $('#dwps', root).onclick = () => { st.search = !st.search; draw(); $('#dwpq')?.focus(); };
    const q = $('#dwpq', root);
    if (q) { let tm; q.oninput = () => { st.q = q.value; clearTimeout(tm); tm = setTimeout(async () => {
      st.found = st.q.trim().length < 2 ? [] : (await api.search(st.q.trim()).catch(() => [])).filter(x => x.poster_path).slice(0, 12).map(x => ({ type: x.media_type, tmdbId: x.id, title: String(x.title || x.name || '').slice(0, 200), poster: x.poster_path }));
      const pos = q.selectionStart; draw(); const q2 = $('#dwpq'); if (q2) { q2.focus(); q2.setSelectionRange(pos, pos); } }, 350); }; }
    root.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { st.title = shown[+b.dataset.t]; draw(); root.querySelector(`[data-t="${b.dataset.t}"]`)?.focus(); });
    root.querySelectorAll('[data-rp]').forEach(b => b.onclick = () => { st.room = b.dataset.rp === '' ? null : +b.dataset.rp; guests = new Set(dwPeople(st.room).map(f => f.user_id)); draw(); });
    root.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const id = people[+b.dataset.p].user_id; guests.has(id) ? guests.delete(id) : guests.add(id); draw(); root.querySelector(`[data-p="${b.dataset.p}"]`)?.focus(); });
    root.querySelector('[data-every]')?.addEventListener('click', () => { guests = guests.size === people.length ? new Set() : new Set(people.map(f => f.user_id)); draw(); });
    $('#dwrm', root).onclick = () => { st.remind = !st.remind; draw(); };
    $('#dwpg', root).onclick = () => { if (st.busy) return; st.busy = true; dwAct(async () => {
      const t = st.title, at = Math.max(w.at, Date.now());
      const id = await dwRpc('dw_plan', Object.assign({ t: { type: t.type, tmdbId: +t.tmdbId, title: t.title, poster: t.poster || null, ...(t.season != null ? { season: t.season, episode: t.episode } : {}) }, at: new Date(at).toISOString(), guests: [...guests] },
        st.room != null ? { room: st.room } : {}, st.remind ? {} : { remind: false }));
      closeSheet(); await dwRefreshMore().catch(() => {});
      if (nowish) { const n = (DW.nights || []).find(x => x.id === +id); if (n) { DW.pendingNight = n; quickPlay(t.type, t.tmdbId, t.season ?? undefined, t.episode ?? undefined); } }
      else toast('Night planned. Your people will see it.');
      redraw();
    }).finally(() => { st.busy = false; }); };
  };
  draw();
}

/** 1 · Tonight's vote: start one (2–3 titles; the winner becomes the night at the time set). */
function dwVoteSheet(room, redraw) {
  const picked = [], w = dwWhenState(null);
  const cands = [...new Map([...(DW.feed || []).filter(p => p.kind === 'pick' && p.title).map(p => p.title), ...LIB.filter(e => e.poster && e.watch).slice(-20).reverse().map(e => ({ type: e.type, tmdbId: +e.id, title: String(e.title || '').slice(0, 200), poster: e.poster }))]
    .map(t => [t.type + ':' + t.tmdbId, { type: t.type, tmdbId: +t.tmdbId, title: t.title, poster: t.poster || null }])).values()].slice(0, 24);
  const draw = () => {
    const soon = w.at - Date.now() < 300000;
    const root = dwSheet(T("Tonight's vote"), `<h2 class="dws-h">${T("Tonight's vote")}</h2><p class="dim">${T('Pick two or three titles. The room votes, and when the time comes the winner becomes the night and everyone gets a ring.')}</p>
      ${dwLab(T('Titles') + ` · ${picked.length}/3`)}<div class="dw-posters">${cands.length ? cands.map((t, i) => { const k = picked.findIndex(x => x.tmdbId === t.tmdbId && x.type === t.type); return `<button class="${k >= 0 ? 'on amber' : ''}" data-t="${i}" aria-label="${esc(t.title)}">${dwPoster(t.poster) ? `<img src="${esc(dwPoster(t.poster))}" alt="">` : `<span>${esc(t.title)}</span>`}${k >= 0 ? `<i class="n">${k + 1}</i>` : ''}</button>`; }).join('') : `<p class="dim">${T('Share picks in this room or add to your list first.')}</p>`}</div>
      ${dwWhenHTML(w)}${soon ? `<p class="dim">${T('A vote needs at least 5 minutes. For right now, plan the night instead.')}</p>` : ''}
      <button class="btn rx-go" id="dwvg" style="--c:#FFB547;--ink:#2A1A04" ${picked.length >= 2 && !soon ? '' : 'disabled'}>${T('Start the vote')}</button>`);
    dwWhenWire(root, w, draw);
    root.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const t = cands[+b.dataset.t], k = picked.findIndex(x => x.tmdbId === t.tmdbId && x.type === t.type); if (k >= 0) picked.splice(k, 1); else if (picked.length < 3) picked.push(t); draw(); root.querySelector(`[data-t="${b.dataset.t}"]`)?.focus(); });
    $('#dwvg', root).onclick = () => dwAct(async () => { await dwCall('POST', 'dw_votes', { room_id: room, titles: picked, closes_at: new Date(w.at).toISOString() }, 'return=minimal'); await dwLoadVotes(); closeSheet(); toast('Vote started'); redraw(); });
  };
  draw();
}
function dwVoteHTML(v, i) {
  const open = Date.parse(v.closes_at) > Date.now(), total = Math.max(1, (v.counts || []).reduce((a, b) => a + b, 0)), lead = dwLeader(v.counts || []);
  return `<div class="dw-card dw-vote" style="--c:#FFB547"><span class="dw-ch">${ic('star')}<b>${T("Tonight's vote")}</b><small>${esc(open ? T('closes %s').replace('%s', dwTime(Date.parse(v.closes_at))) : T('closed'))}</small></span>
    ${v.titles.map((t, k) => { const n = (v.counts || [])[k] || 0, mine = v.mine === k, win = !open && k === lead;
      return `<button class="dw-vrow ${mine ? 'mine' : ''}" data-vote="${i}:${k}" ${open ? '' : 'disabled'}><span class="dw-vp">${dwPoster(t.poster) ? `<img src="${esc(dwPoster(t.poster))}" alt="">` : ''}</span><span class="dw-vt"><b>${win ? '🏆 ' : ''}${esc(t.title)}</b><small>${esc(n === 1 ? T('1 vote') : T('%d votes').replace('%d', n))}</small><i><b style="width:${Math.round(n / total * 100)}%"></b></i></span></button>`; }).join('')}
    <small class="dim">${T(open ? (v.mine == null ? 'Tap one to vote' : 'You can change your vote until it closes') : "The winner is tonight's night")}</small></div>`;
}

/** 2 · Episode drops: the room's series with a new episode today or tomorrow. */
async function dwDrops(titles, people) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const seen = new Set(), out = [];
  for (const t of titles) {
    if (!t || t.type !== 'tv' || seen.has(+t.tmdbId) || seen.size >= 8) continue; seen.add(+t.tmdbId);
    const d = await tmdb(`tv/${+t.tmdbId}`).catch(() => null), n = d && d.next_episode_to_air; if (!n || !n.air_date) continue;
    const day = new Date(n.air_date + 'T00:00:00'), diff = Math.round((day - today) / 864e5);
    if (diff !== 0 && diff !== 1) continue;
    out.push({ title: { type: 'tv', tmdbId: +t.tmdbId, title: t.title, poster: t.poster || d.poster_path || null }, season: n.season_number, episode: n.episode_number, today: diff === 0,
      watchers: people.filter(f => f.now && +f.now.tmdbId === +t.tmdbId).map(f => f.name) });
  }
  return out;
}
const dwDropAt = d => { const x = new Date(); if (!d.today) x.setDate(x.getDate() + 1); x.setHours(22, 0, 0, 0); return Math.max(x.getTime(), Date.now() + 1800000); };

/** 4 · The wall of nights: a ticket for every night watched together. */
function dwWallSheet(name, nights) {
  dwSheet(T('The wall of nights'), `<h2 class="dws-h">${T('The wall of nights')}</h2><p class="dim">${esc(T('Every night %s watched together: the poster, the date, who came, the stars and the best line.').replace('%s', name))}</p>
    ${nights.length ? `<div class="dw-tickets">${nights.map(n => `<a class="dw-ticket" href="#/details/${esc(n.title.type)}/${+n.title.tmdbId}"><span class="dw-tart">${dwPoster(n.title.poster) ? `<img src="${esc(dwPoster(n.title.poster).replace('/w185/', '/w342/'))}" alt="">` : ''}${dwYearAgo(Date.parse(n.starts_at)) ? `<em>${T('A year ago tonight')}</em>` : ''}</span>
      <b>${esc(n.title.title)}</b><small>${esc(new Date(Date.parse(n.starts_at)).toLocaleDateString(S.lang === 'ar' ? 'ar' : undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) + ' · ' + (n.came.length === 1 ? T('1 came') : T('%d came').replace('%d', n.came.length)))}</small>
      <span class="dw-tf">${dwFaces(n.came.map(dwPerson), 18)}${n.stars ? `<i>★ ${(+n.stars).toFixed(1)}</i>` : ''}</span>${n.line ? `<q>${esc(n.line)}</q>` : ''}</a>`).join('')}</div>`
      : `<p class="dim">${T('Your first night together will be the first ticket here.')}</p>`}`, 'dwwall');
}

/** Your conversations, newest first. */
function dwChats(redraw) {
  const people = DW.circle || [];
  const root = dwSheet(T('Messages'), `<h2 class="dws-h">${T('Messages')}</h2><p class="dim">${T("One to one, only you two. Start one from a person's page.")}</p>
    ${(DW.chats || []).length ? (DW.chats || []).map((c, i) => { const f = people.find(x => x.user_id === c.other);
      return `<button class="dw-chatrow" data-c="${i}">${dwFace(c.avatar || f?.avatar, c.name || f?.name || '?', 44, f?.online)}<span><b>${esc(c.name || f?.name || '?')}</b><small class="${c.unread ? '' : 'dim'}">${esc((c.mine ? T('You') + ': ' : '') + dwChatLine(c))}</small></span>${c.unread ? `<i>${c.unread}</i>` : ''}</button>`; }).join('')
      : `<p class="dim">${T('No messages yet.')}</p><div class="dw-fr">${people.slice(0, 12).map((f, i) => `<button class="dw-fface" data-f="${i}">${dwFace(f.avatar, f.name, 46, f.online)}<small>${esc(f.name)}</small></button>`).join('')}</div>`}`);
  root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const c = DW.chats[+b.dataset.c], f = people.find(x => x.user_id === c.other); closeSheet(); if (f) dwFriendPage(f, redraw, true); });
  root.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { closeSheet(); dwFriendPage(people[+b.dataset.f], redraw, true); });
}

/**
 * A person's page: their picks, what they're watching (only while they share it), moments they left (hidden until you
 * get there), how in tune you are, Message / Watch together / Plan a night; block, mute and report in its menu. Wide
 * screens and TVs: the conversation beside it; phones: the conversation over it.
 */
async function dwFriendPage(f, redraw, chat = false) {
  const tv = document.documentElement.classList.contains('tv'), wide = tv || innerWidth >= 900;
  document.querySelector('.dwp')?.remove();
  const el = document.createElement('div'); el.className = 'dwp' + (wide ? ' wide' : ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', f.name);
  document.body.appendChild(el);
  const rooms = (DW.rooms || []).filter(r => (f.rooms || []).includes(r.id));
  const where = rooms.length ? T('In %s with you').replace('%s', rooms.map(r => r.name).join(', ')) : f.friend !== false ? T('In your diwaniya') : '';
  let posts = null, match = null, showChat = chat;
  const close = () => { el.remove(); DW.openChat = null; clearInterval(el._t); removeEventListener('keydown', onKey, true); };
  const onKey = e => { if ((e.key === 'Escape' || e.key === 'Backspace' && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName) || e.keyCode === 10009) && document.body.contains(el) && !$('#sheet-root .sheet')) {
    e.preventDefault(); e.stopPropagation(); if (showChat && !wide) { showChat = false; draw(); } else close(); } };
  addEventListener('keydown', onKey, true);
  const watch = () => { if (f.party) { close(); partyJoin(f.party); } else if (PARTY.code) dwAct(async () => { await dwCall('POST', 'dw_messages', { receiver: f.user_id, kind: 'watch', party: PARTY.code }, 'return=minimal'); toast('Sent'); }); else toast('Press play on something, then send them the party from here.'); };
  const page = () => {
    const picks = (posts || []).filter(p => p.kind === 'pick' && p.title);
    const moments = Object.values((posts || []).filter(p => p.kind === 'moment' && p.title).reduce((m, p) => { const k = dwLabel(p.title); (m[k] = m[k] || []).push(p); return m; }, {})).slice(0, 4);
    const back = f.now && dwPoster(f.now.poster) ? dwPoster(f.now.poster).replace('/w185/', '/w780/') : '';
    return `<div class="dwp-page"><div class="dwp-head">${back ? `<img class="dwp-blur" src="${esc(back)}" alt="">` : ''}${tv ? '' : `<button class="dwp-back" data-x aria-label="${esc(T('Back'))}">${ic('back')}</button><button class="dwp-more" data-more aria-label="${esc(T('More'))}">${ic('more')}</button>`}
      <div class="dwp-who"><span class="dwp-ring">${dwFace(f.avatar, f.name, tv ? 108 : 96, f.online)}</span><h2>${esc(f.name)}</h2><small>${esc(where + (match?.score != null ? ' · ' + T('%s in tune').replace('%s', match.score + '%') : ''))}</small>
        ${f.now ? `<span class="dwp-now">${dwPoster(f.now.poster) ? `<img src="${esc(dwPoster(f.now.poster))}" alt="">` : ''}${esc(T('Watching %s').replace('%s', dwLabel(f.now)))}</span>` : ''}</div></div>
      <div class="dwp-acts">${wide ? '' : `<button class="btn dwp-msg" data-chat>${ic('chat')}${T('Message')}</button>`}<button class="btn dwp-watch" data-watch>${ic('playC')}${T('Watch together')}</button>
        <button class="btn dwp-plan" data-plan>${ic('cal')}${wide ? T('Plan a night') : ''}</button>${tv ? `<button class="btn" data-more aria-label="${esc(T('More'))}">${ic('more')}</button>` : ''}</div>
      ${match?.score != null ? `<div class="dwp-tune"><b>${match.score}%</b><div><b>${T('In tune with you')}</b><small class="dim">${esc(match.together?.length ? T('%d on both your lists that neither of you has watched').replace('%d', match.together.length) : T('From the titles you both watched and rated.'))}</small></div></div>` : ''}
      <div class="nlab dw-lab" style="--t:#F472B6"><i></i>${esc(T("%s's picks").replace('%s', f.name))}</div>
      ${posts == null ? '<div class="skel" style="height:177px;border-radius:12px"></div>' : picks.length ? `<div class="rail">${picks.map(p => `<a class="dw-pickp" href="#/details/${esc(p.title.type)}/${+p.title.tmdbId}"><span class="dw-pp">${dwPoster(p.title.poster) ? `<img src="${esc(dwPoster(p.title.poster).replace('/w185/', '/w342/'))}" alt="${esc(p.title.title)}" loading="lazy">` : ''}</span>${p.stars ? `<span class="dw-stars">${'★'.repeat(p.stars)}${'☆'.repeat(5 - p.stars)}</span>` : ''}<small>${esc(p.note ? '“' + p.note + '”' : p.title.title)}</small></a>`).join('')}</div>`
        : `<p class="dim">${T('No picks shared with you yet.')}</p>`}
      ${moments.length ? `<div class="nlab dw-lab" style="--t:#F472B6"><i></i>${T('Moments they left')}</div>${moments.map(ms => `<a class="dwp-mom" href="#/details/${esc(ms[0].title.type)}/${+ms[0].title.tmdbId}"><b>${esc(T('%d in %s').replace('%d', ms.length).replace('%s', dwLabel(ms[0].title)))}</b><small class="dim">${T('Hidden until you get there. No spoilers.')}</small>${ic('lock')}</a>`).join('')}` : ''}
      <div class="dw-hush">${ic('lock')}<span>${esc(T('You see what %s shares. Their private titles, other rooms and who they know never show here.').replace('%s', f.name))}</span></div></div>`;
  };
  const draw = () => {
    const keep = document.activeElement && el.contains(document.activeElement) ? document.activeElement.getAttribute('data-k') : null;
    el.innerHTML = (wide || !showChat ? page() : '') + (wide || showChat ? `<div class="dwp-chat" id="dwpc"></div>` : '');
    el.querySelectorAll('[data-x]').forEach(b => b.onclick = close);
    el.querySelectorAll('[data-chat]').forEach(b => b.onclick = () => { showChat = true; draw(); });
    el.querySelectorAll('[data-watch]').forEach(b => b.onclick = watch);
    el.querySelectorAll('[data-plan]').forEach(b => b.onclick = () => dwPlan(rooms[0]?.id ?? null, null, null, redraw));
    el.querySelectorAll('[data-more]').forEach(b => b.onclick = () => dwPersonMenu(f, close, redraw));
    const c = $('#dwpc', el); if (c) dwChatPane(c, f, wide, () => { showChat = false; draw(); });
    if (keep) el.querySelector(`[data-k="${keep}"]`)?.focus();
  };
  draw();
  setTimeout(() => el.querySelector(wide ? '[data-watch]' : showChat ? '#dwmt' : '[data-chat], [data-watch]')?.focus(), 60);
  [posts, match] = await Promise.all([dwCall('GET', `dw_posts?user_id=eq.${f.user_id}&kind=in.(pick,moment)&select=id,kind,title,stars,note,pos_ms,created_at&order=created_at.desc&limit=80`).catch(() => []),
    dwRpc('dw_match', { other: f.user_id }).then(r => r[0] || null).catch(() => null)]);
  if (document.body.contains(el)) draw();   // their picks and how in tune you are, once they've come
}
function dwPersonMenu(f, closePage, redraw) {
  const muted = (S.dwMuted || []).includes(f.user_id);
  let sure = false;
  const root = dwSheet(f.name, `<h2 class="dws-h">${esc(f.name)}</h2>
    <div class="rx-priv"><span class="rx-pi">${ic('bell')}</span><div><b>${T('Mute')}</b><small>${T('No notes from their messages')}</small></div>${dwSw('dwmu', muted)}</div>
    ${f.friend !== false ? `<button class="btn" id="dwrmf">${T('Remove from my diwaniya')}</button>` : ''}
    <button class="btn" id="dwrep">${T('Report')}</button><button class="btn dw-red" id="dwblk">${esc(T('Block %s').replace('%s', f.name))}</button>
    <small class="dim">${T("Blocked people can't message you, and their posts and face leave your diwaniya.")}</small>`);
  $('#dwmu', root).onclick = () => { S.dwMuted = muted ? (S.dwMuted || []).filter(x => x !== f.user_id) : [...new Set([...(S.dwMuted || []), f.user_id])]; saveSettings(); dwPersonMenu(f, closePage, redraw); };
  $('#dwrmf', root)?.addEventListener('click', e => { if (!sure) { sure = true; e.currentTarget.textContent = T('Tap again to remove'); return; } dwAct(async () => { await dwRemove(f.user_id); closeSheet(); closePage(); redraw(); }); });
  $('#dwblk', root).onclick = () => dwAct(async () => { await dwCall('POST', 'dw_blocks', { blocked: f.user_id }, 'return=minimal,resolution=ignore-duplicates'); await dwRefresh(); closeSheet(); closePage(); toast('Blocked'); redraw(); });
  $('#dwrep', root).onclick = () => {
    const reasons = ['Spam or scam', 'Bullying or harassment', 'Something inappropriate', "Someone I don't know"];
    const r2 = dwSheet(T('Report'), `<h2 class="dws-h">${esc(T('Report %s').replace('%s', f.name))}</h2>${reasons.map((r, i) => `<button class="btn" data-r="${i}">${T(r)}</button>`).join('')}`);
    r2.querySelectorAll('[data-r]').forEach(b => b.onclick = () => dwAct(async () => { await dwCall('POST', 'dw_reports', { about: f.user_id, reason: reasons[+b.dataset.r] }, 'return=minimal'); closeSheet(); toast('Thanks. Lumio will look at it.'); }));
  };
}

/** Voice messages: hold the mic (or Space / OK on it), let go to send; slide or press Escape to cancel. */
const DM_REC = { rec: null, chunks: [], at: 0, words: '', sr: null, cancel: false };
async function dmRecStart() {
  if (DM_REC.rec) return true;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const type = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg'].find(t => window.MediaRecorder && MediaRecorder.isTypeSupported(t));
    const rec = new MediaRecorder(stream, Object.assign(type ? { mimeType: type } : {}, { audioBitsPerSecond: 32000 }));
    Object.assign(DM_REC, { rec, chunks: [], at: Date.now(), words: '', cancel: false });
    rec.ondataavailable = e => e.data.size && DM_REC.chunks.push(e.data);
    rec.start(250);
    // the words, where the browser can write them out (shown under the message as "Show text")
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) try { const sr = new SR(); sr.lang = S.lang === 'ar' ? 'ar-KW' : 'en-US'; sr.continuous = true; sr.interimResults = false;
      sr.onresult = e => { DM_REC.words = [...e.results].map(r => r[0].transcript).join(' ').trim(); }; sr.start(); DM_REC.sr = sr; } catch { DM_REC.sr = null; }
    setTimeout(() => { if (DM_REC.rec === rec) dmRecStop(); }, 60000);
    return true;
  } catch { toast('Lumio needs the microphone for voice messages'); return false; }
}
function dmRecStop() {
  return new Promise(res => {
    const rec = DM_REC.rec; if (!rec) return res(null);
    try { DM_REC.sr?.stop(); } catch { /* already stopped */ }
    rec.onstop = async () => {
      rec.stream.getTracks().forEach(t => t.stop());
      const ms = Date.now() - DM_REC.at, cancel = DM_REC.cancel; DM_REC.rec = null;
      if (cancel || ms < 400) return res(null);
      const blob = new Blob(DM_REC.chunks, { type: rec.mimeType || 'audio/webm' });
      const b64 = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(String(fr.result).split(',')[1] || ''); fr.readAsDataURL(blob); });
      res(b64 && b64.length <= 330000 ? { b64, ms: Math.min(ms, 60000), words: DM_REC.words } : null);
    };
    try { rec.stop(); } catch { res(null); }
  });
}
const DM_PLAY = { a: null, id: null };
const dmB64ok = s => typeof s === 'string' && s.length <= 330000 && /^[A-Za-z0-9+/=]+$/.test(s);
function dmKind(b64) { const h = atob(b64.slice(0, 24)); return h.slice(4, 8) === 'ftyp' ? 'audio/mp4' : h.charCodeAt(0) === 0x1A && h.charCodeAt(1) === 0x45 ? 'audio/webm' : h.slice(0, 4) === 'OggS' ? 'audio/ogg' : null; }

/** A conversation with f: bubbles (text, voice with 1x/1.5x/2x and its words, a title, a watch card, a reply), quick replies, the composer. */
function dwChatPane(box, f, embedded, onBack) {
  const tv = onTV();
  let msgs = null, reply = null, speed = 1;
  DW.openChat = f.user_id;
  const me = DW.me.user_id;
  const quick = ['Yalla, now?', 'Haha!', 'Thursday works', 'On my way'];
  const bubble = m => {
    const mine = m.sender === me, time = dwTime(Date.parse(m.created_at));
    const body = m.kind === 'voice' ? `<span class="dm-voice">${mine ? '' : dwFace(f.avatar, f.name, 30)}<button class="dm-play" data-play="${m.id}" aria-label="${esc(T(DM_PLAY.id === m.id ? 'Pause' : 'Play'))}">${ic(DM_PLAY.id === m.id ? 'pause' : 'play')}</button><span class="dm-bars">${Array.from({ length: 26 }, (_, i) => `<i style="height:${6 + ((m.id * 7 + i * 13) % 17)}px"></i>`).join('')}</span><button class="dm-speed" data-speed>${speed}x</button></span><small class="dm-len">${esc(dwClock(m.voice_ms || 0))}</small>${m.words ? `<button class="dm-words" data-words>${T('Show text')}</button><q class="dm-wq" hidden>${esc(m.words)}</q>` : ''}`
      : m.kind === 'title' && m.title ? `<a class="dm-title" href="#/details/${esc(m.title.type)}/${+m.title.tmdbId}">${dwPoster(m.title.poster) ? `<img src="${esc(dwPoster(m.title.poster))}" alt="">` : ''}<span><small>${esc(T('Sent from %s').replace('%s', mine ? T('you') : f.name))}</small><b>${esc(dwLabel(m.title))}</b>${m.body ? `<small>${esc(m.body)}</small>` : ''}<em>${T('Open')}</em></span></a>`
      : m.kind === 'watch' ? `<span class="dm-watch"><small>● ${T('Party now')}</small><b>${esc(m.title ? T('Watch %s with me').replace('%s', dwLabel(m.title)) : T('Watch with me'))}</b>${!mine && m.party ? `<button class="btn dw-go" data-join="${esc(m.party)}">${T('Join')}</button>` : ''}</span>`
      : `<span class="dm-text">${esc(m.body || '')}</span>`;
    return `<div class="dm ${mine ? 'mine' : ''}" data-m="${m.id}">${m.reply ? `<span class="dm-reply"><small>${esc(T('Pick') + ' · ' + m.reply.title.title + (m.reply.stars ? ' ' + '★'.repeat(m.reply.stars) : ''))}</small>${m.reply.note ? `<small>“${esc(m.reply.note)}”</small>` : ''}</span>` : ''}${body}
      <span class="dm-meta">${esc(time)}${mine ? `<i class="${m.read_at ? 'read' : ''}">${m.read_at ? '✓✓' : '✓'}</i>` : ''}${mine ? `<button class="dm-un" data-un="${m.id}" aria-label="${esc(T('Unsend'))}">✕</button>` : m.title ? `<button class="dm-un" data-rep="${m.id}">${T('Reply')}</button>` : ''}</span></div>`;
  };
  const draw = () => {
    const keep = document.activeElement && box.contains(document.activeElement) ? document.activeElement.id : null;
    const text = $('#dwmt', box)?.value || '';
    box.innerHTML = `<div class="dm-top">${embedded ? '' : `<button class="dwp-back" data-back aria-label="${esc(T('Back'))}">${ic('back')}</button>`}${embedded ? ic('chat') : dwFace(f.avatar, f.name, 40, f.online)}
      <span><b>${esc(embedded ? T('Messages with %s').replace('%s', f.name) : f.name)}</b>${embedded ? '' : `<small class="dw-g">${esc(f.now ? T('Watching %s').replace('%s', dwLabel(f.now)) : f.online ? T('Online') : '')}</small>`}</span><small class="dim">${ic('lock')}${T('only you two')}</small></div>
      <div class="dm-list" id="dmlist"><p class="dm-lock">${ic('lock')}${esc(T('Only you and %s. Not your rooms, not anyone else.').replace('%s', f.name))}</p>${msgs == null ? '<div class="skel" style="height:60px;border-radius:16px"></div>' : msgs.map(bubble).join('')}</div>
      ${reply ? `<div class="dm-rbar"><span>${esc(T('Replying to') + ' ' + reply.title.title)}</span><button id="dmrx" aria-label="${esc(T('Cancel'))}">✕</button></div>` : ''}
      <div class="dm-quick">${quick.map(q => `<button data-q="${esc(T(q))}">${T(q)}</button>`).join('')}<button data-sendt>${T('Send a title')}</button><button data-plan>${T('Plan a night')}</button><button data-wt>${T('Watch together')}</button></div>
      ${tv ? `<button class="dm-talk" id="dmtalk"><span>${ic('mic')}</span><b>${T(DM_REC.rec ? 'Talking… let go to send' : 'Hold OK here to talk')}</b><small>${T('Let go to send. Or reply from your phone.')}</small></button>`
        : `<form class="dm-bar" id="dmf"><input class="field" id="dwmt" maxlength="1000" autocomplete="off" placeholder="${esc(T('Message %s').replace('%s', f.name))}" value="${esc(text)}"><button class="dm-send" id="dmsend" type="${text.trim() ? 'submit' : 'button'}" aria-label="${esc(T(text.trim() ? 'Send' : 'Hold to record'))}">${ic(text.trim() ? 'send' : 'mic')}</button></form>`}`;
    const l = $('#dmlist', box); l.scrollTop = l.scrollHeight;
    wire();
    if (keep) $('#' + keep, box)?.focus();
  };
  const send = body => dwAct(async () => { await dwCall('POST', 'dw_messages', Object.assign({ receiver: f.user_id }, body), 'return=minimal'); reply = null; await load(); dwLoadChats(); });
  const wire = () => {
    box.querySelectorAll('[data-back]').forEach(b => b.onclick = onBack);
    box.querySelectorAll('[data-q]').forEach(b => b.onclick = () => send(Object.assign({ kind: 'text', body: b.dataset.q }, reply ? { reply } : {})));
    box.querySelectorAll('[data-plan]').forEach(b => b.onclick = () => dwPlan((f.rooms || [])[0] ?? null));
    box.querySelectorAll('[data-wt]').forEach(b => b.onclick = () => { if (f.party) partyJoin(f.party); else if (PARTY.code) send({ kind: 'watch', party: PARTY.code }); else toast('Press play on something, then send them the party from here.'); });
    box.querySelectorAll('[data-sendt]').forEach(b => b.onclick = () => dwSendTitle(t => send({ kind: 'title', title: t })));
    box.querySelectorAll('[data-join]').forEach(b => b.onclick = () => { document.querySelector('.dwp')?.remove(); partyJoin(b.dataset.join); });
    box.querySelectorAll('[data-un]').forEach(b => b.onclick = () => dwAct(async () => { await dwCall('DELETE', `dw_messages?id=eq.${+b.dataset.un}`); await load(); }));
    box.querySelectorAll('[data-rep]').forEach(b => b.onclick = () => { const m = msgs.find(x => x.id === +b.dataset.rep); if (m?.title) { reply = { title: { type: m.title.type, tmdbId: +m.title.tmdbId, title: m.title.title, poster: m.title.poster || null } }; draw(); } });
    $('#dmrx', box)?.addEventListener('click', () => { reply = null; draw(); });
    box.querySelectorAll('[data-words]').forEach(b => b.onclick = () => { const q = b.nextElementSibling; q.hidden = !q.hidden; b.hidden = !q.hidden ? true : false; });
    box.querySelectorAll('[data-speed]').forEach(b => b.onclick = () => { speed = speed === 1 ? 1.5 : speed === 1.5 ? 2 : 1; if (DM_PLAY.a) DM_PLAY.a.playbackRate = speed; box.querySelectorAll('[data-speed]').forEach(x => { x.textContent = speed + 'x'; }); });
    box.querySelectorAll('[data-play]').forEach(b => b.onclick = () => dwAct(async () => {
      const id = +b.dataset.play;
      if (DM_PLAY.id === id) { DM_PLAY.a?.pause(); DM_PLAY.id = null; return draw(); }
      const v = ((await dwCall('GET', `dw_messages?id=eq.${id}&select=voice`)) || [])[0]?.voice;
      const kind = dmB64ok(v) && dmKind(v); if (!kind) return toast("Couldn't play this one");
      DM_PLAY.a?.pause(); DM_PLAY.a = new Audio(`data:${kind};base64,${v}`); DM_PLAY.a.playbackRate = speed; DM_PLAY.id = id;
      DM_PLAY.a.onended = () => { DM_PLAY.id = null; if (box.isConnected) draw(); }; await DM_PLAY.a.play(); draw();
    }));
    const f2 = $('#dmf', box), input = $('#dwmt', box), sendBtn = $('#dmsend', box);
    if (f2) {
      f2.onsubmit = e => { e.preventDefault(); const t = input.value.trim(); if (!t) return; input.value = ''; send(Object.assign({ kind: 'text', body: t.slice(0, 1000) }, reply ? { reply } : {})); };
      input.oninput = () => { const has = !!input.value.trim(); sendBtn.type = has ? 'submit' : 'button'; sendBtn.innerHTML = ic(has ? 'send' : 'mic'); sendBtn.setAttribute('aria-label', T(has ? 'Send' : 'Hold to record')); };
      // hold the mic: press and hold (mouse, touch or Space), slide away to cancel
      let sx = 0;
      const down = async x => { if (input.value.trim()) return; sx = x; if (await dmRecStart()) sendBtn.classList.add('rec'); };
      const up = async () => { if (!DM_REC.rec) return; sendBtn.classList.remove('rec'); const r = await dmRecStop(); if (r) send({ kind: 'voice', voice: r.b64, voice_ms: Math.max(300, r.ms), ...(r.words ? { words: r.words.slice(0, 2000) } : {}) }); };
      sendBtn.onpointerdown = e => { if (sendBtn.type === 'button') { e.preventDefault(); sendBtn.setPointerCapture?.(e.pointerId); down(e.clientX); } };
      sendBtn.onpointermove = e => { if (DM_REC.rec && sx - e.clientX > 90) { DM_REC.cancel = true; up(); } };
      sendBtn.onpointerup = sendBtn.onpointercancel = up;
      sendBtn.onkeydown = e => { if (e.key === ' ' && sendBtn.type === 'button' && !e.repeat) { e.preventDefault(); down(0); } if (e.key === 'Escape' && DM_REC.rec) { DM_REC.cancel = true; up(); } };
      sendBtn.onkeyup = e => { if (e.key === ' ') up(); };
    }
    const talk = $('#dmtalk', box);
    if (talk) {
      talk.onkeydown = e => { if ((e.key === 'Enter' || e.keyCode === 13) && !e.repeat && !DM_REC.rec) { e.preventDefault(); dmRecStart().then(ok => ok && draw()); } };
      talk.onkeyup = async e => { if (e.key === 'Enter' || e.keyCode === 13) { const r = await dmRecStop(); draw(); if (r) send({ kind: 'voice', voice: r.b64, voice_ms: Math.max(300, r.ms), ...(r.words ? { words: r.words.slice(0, 2000) } : {}) }); } };
    }
  };
  const load = async () => {
    const got = await dwCall('GET', `dw_messages?select=id,sender,receiver,kind,body,title,party,voice_ms,words,reply,created_at,read_at&or=(and(sender.eq.${me},receiver.eq.${f.user_id}),and(sender.eq.${f.user_id},receiver.eq.${me}))&order=created_at.desc&limit=60`).catch(() => null);
    if (!got || !box.isConnected) return;
    const changed = JSON.stringify(got) !== JSON.stringify(msgs ? [...msgs].reverse() : null);
    msgs = got.reverse();
    if (msgs.some(m => m.sender === f.user_id && !m.read_at)) dwRpc('dw_dm_read', { other: f.user_id }).then(() => { const c = (DW.chats || []).find(x => x.other === f.user_id); if (c) c.unread = 0; }).catch(() => {});
    if (changed && !DM_REC.rec) draw();
  };
  draw(); load();
  const t = setInterval(() => { if (!box.isConnected) { clearInterval(t); if (DW.openChat === f.user_id) DW.openChat = null; return; } if (!document.hidden) load(); }, 5000);
}
/** Send a title: what you're watching, your list, or a search. */
function dwSendTitle(onPick) {
  let found = [];
  const mine = LIB.filter(e => e.poster && (e.watch || isContinue(e))).slice(-18).reverse().map(e => ({ type: e.type, tmdbId: +e.id, title: String(e.title || '').slice(0, 200), poster: e.poster }));
  const draw = q => {
    const shown = found.length ? found : mine;
    const root = dwSheet(T('Send a title'), `<h2 class="dws-h">${T('Send a title')}</h2><input class="field" id="dwst" placeholder="${esc(T('A film or series'))}" value="${esc(q || '')}">
      <div class="dw-grid">${shown.length ? shown.map((t, i) => `<button data-t="${i}" aria-label="${esc(t.title)}">${dwPoster(t.poster) ? `<img src="${esc(dwPoster(t.poster).replace('/w185/', '/w342/'))}" alt="">` : esc(t.title)}</button>`).join('') : `<p class="dim">${T('Search for a film or series.')}</p>`}</div>`);
    const i = $('#dwst', root); let tm;
    i.oninput = () => { clearTimeout(tm); tm = setTimeout(async () => { const v = i.value.trim(); found = v.length < 2 ? [] : (await api.search(v).catch(() => [])).filter(x => x.poster_path).slice(0, 12).map(x => ({ type: x.media_type, tmdbId: x.id, title: String(x.title || x.name || '').slice(0, 200), poster: x.poster_path })); draw(v); const i2 = $('#dwst'); i2?.focus(); i2?.setSelectionRange(v.length, v.length); }, 350); };
    root.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { closeSheet(); onPick(shown[+b.dataset.t]); });
  };
  draw('');
}
/** A post with its likes, comments and (yours) delete — in its sheet. */
function dwPostHTML(p, i, me) {
  const t = p.title, mine = p.user_id === me.user_id;
  const who = mine ? T({ ask: 'You asked', moment: 'You left a moment' }[p.kind] || 'You recommend') : `<b>${esc(p.name)}</b> ${esc(T({ ask: 'asks', moment: 'left a moment' }[p.kind] || 'recommends'))}`;
  const body = p.kind === 'moment' && t ? `<a class="dw-moment" href="#/details/${t.type}/${+t.tmdbId}">${ic('lock')}${esc(T('In %1 at %2 · you\'ll see it when you get there').replace('%1', dwLabel(t)).replace('%2', dwClock(p.pos_ms || 0)))}</a>`
    : t ? `<div class="dw-pick"><a class="dw-post-pic" href="#/details/${t.type}/${+t.tmdbId}">${dwPoster(t.poster) ? `<img src="${esc(dwPoster(t.poster))}" alt="${esc(t.title)}" loading="lazy">` : ''}</a><div><b class="dw-t">${esc(dwLabel(t))}</b>${p.note ? `<p>“${esc(p.note)}”</p>` : ''}</div></div>`
    : `<p class="dw-ask">${esc(p.note || '')}</p>`;
  return `<div class="dw-post"><div class="dw-who">${dwFace(mine ? dwMyPic() || p.avatar : p.avatar, p.name, 34)}<div>${who}<small class="dim">${dwAgo(p.created_at)}</small></div>${p.stars ? `<span class="dw-stars">${'★'.repeat(p.stars)}${'☆'.repeat(5 - p.stars)}</span>` : ''}${mine ? `<button class="icon-btn" data-del="${i}" aria-label="${esc(T('Delete'))}">${ic('close')}</button>` : ''}</div>${body}
    <div class="dw-acts"><button class="${p.liked ? 'on' : ''}" data-like="${i}" aria-label="${esc(T('Like'))}">${ic(p.liked ? 'heart' : 'heartO')}${p.likes}</button><button data-cm2="${i}" aria-label="${esc(T('Comments'))}">${ic('chat')}${p.comments}</button></div></div>`;
}
function dwPostWire(root, list, redraw) {
  const me = DW.me;
  root.querySelectorAll('[data-like]').forEach(b => b.onclick = () => dwAct(async () => {
    const p = list[+b.dataset.like], on = !p.liked; Object.assign(p, { liked: on, likes: Math.max(0, p.likes + (on ? 1 : -1)) });
    b.classList.toggle('on', on); b.innerHTML = ic(on ? 'heart' : 'heartO') + p.likes;
    try { on ? await dwCall('POST', 'dw_likes', { post_id: p.id }, 'return=minimal,resolution=ignore-duplicates') : await dwCall('DELETE', `dw_likes?post_id=eq.${p.id}&user_id=eq.${me.user_id}`); }
    catch (e) { Object.assign(p, { liked: !on, likes: Math.max(0, p.likes + (on ? -1 : 1)) }); b.classList.toggle('on', !on); b.innerHTML = ic(!on ? 'heart' : 'heartO') + p.likes; throw e; }
  }));
  root.querySelectorAll('[data-cm2]').forEach(b => b.onclick = () => dwComments(list[+b.dataset.cm2], redraw));
  root.querySelectorAll('[data-del]').forEach(b => b.onclick = () => dwAct(async () => { const p = list[+b.dataset.del]; await dwCall('DELETE', `dw_posts?id=eq.${p.id}`); DW.feed = (DW.feed || []).filter(x => x.id !== p.id); closeSheet(); redraw(); }));
}
async function dwRemove(id) {
  const me = DW.me.user_id;
  await dwCall('DELETE', `dw_friends?or=(and(a.eq.${me},b.eq.${id}),and(a.eq.${id},b.eq.${me}))`);
  DW.circle = DW.circle.filter(f => f.user_id !== id); DW.requests = DW.requests.filter(r => r.user_id !== id);
}
function dwAdd(redraw, code = '') {
  const root = sheet('Add to your diwaniya', [], `<form class="dw-sheet" id="dwa"><p class="dim">${T("Type the code from their Diwaniya tab. They'll see your request and accept it.")}</p><input class="field" id="dwc" maxlength="9" autocomplete="off" placeholder="${esc(T('Their code'))}" required style="text-transform:uppercase;letter-spacing:.15em"><button class="btn dw-go" type="submit">${T('Send request')}</button>${DW.me ? `<p class="dim">${T('Your code')}: <b>${esc(DW.me.code)}</b></p>` : ''}</form>`);
  if (code) $('#dwc', root).value = code;
  setTimeout(() => $('#dwc', root)?.focus(), 50);
  $('#dwa', root).onsubmit = e => { e.preventDefault(); dwAct(async () => { const n = await dwRpc('dw_add', { friend_code: $('#dwc', root).value.replace(/[^A-Za-z0-9]/g, '') }); closeSheet(); toast(T('Request sent to') + ' ' + n); await dwRefresh(); redraw(); }); };
}
function dwAsk(redraw) {
  const root = sheet('Ask the diwaniya', [], `<form class="dw-sheet" id="dwq"><textarea class="field" id="dwqt" maxlength="500" rows="3" placeholder="${esc(T('What should I watch tonight?'))}" required></textarea><button class="btn dw-go" type="submit">${T('Ask')}</button></form>`);
  setTimeout(() => $('#dwqt', root)?.focus(), 50);
  let busy = false;     // one question per press, however fast the taps
  $('#dwq', root).onsubmit = e => { e.preventDefault(); if (busy) return; busy = true; const b = $('#dwq button', root); if (b) b.disabled = true;
    dwAct(async () => { await dwCall('POST', 'dw_posts', { kind: 'ask', note: $('#dwqt', root).value.trim().slice(0, 500) }, 'return=minimal'); closeSheet(); await dwRefresh(); redraw(); })
      .finally(() => { busy = false; if (b) b.disabled = false; }); };
}
function dwSwitches(me) {
  const row = (id, icon, c, t, s, on) => `<div class="set-row"><span class="ap-disc" style="--c:${c}">${ic(icon)}</span><div><b>${T(t)}</b><small>${T(s)}</small></div>${sw(id, on)}</div>`;
  return row('dw-s1', 'eyeOff', '#ffffff', 'Watching privately', 'Friends see you online, never what you watch.', !me.sharing)
    + row('dw-s2', 'group', '#2DD4BF', 'Let friends join my parties', 'Your party shows in their Online now', me.open_party)
    + row('dw-s3', 'heart', '#F472B6', 'Taste match', "Your list and what you've watched count towards it. Nobody sees them.", me.share_picks);
}
function dwPrivacy() {
  const me = DW.me; if (!me) return;
  const hidden = (S.dwHidden || []).map(k => `<div class="set-row"><div><b>${esc((LIB.find(e => `${e.type}:${e.id}` === k) || {}).title || k)}</b></div><button class="btn sm" data-show="${esc(k)}">${T('Show again')}</button></div>`).join('');
  const root = sheet('What friends see', [], `<div class="dw-sheet"><p class="dim">${T('Nothing shows until you share it.')}</p><div class="card">${dwSwitches(me)}</div>
    ${hidden ? `<h4>${T('Never shown')}</h4><p class="dim">${T('Hidden from your diwaniya even while you share. Hide a title from its page (the 👥 button).')}</p><div class="card">${hidden}</div>` : ''}
    <form id="dwn" style="margin-top:12px"><input class="field" id="dwnv" maxlength="30" value="${esc(me.name)}"><button class="btn" type="submit">${T('Save name')}</button></form><p class="dim">${T('Your code')}: <b>${esc(me.code)}</b></p></div>`);
  const flip = (id, k, val) => { $('#' + id, root).onclick = () => dwAct(async () => {
    const v = val(); me[k] = v; $('#' + id, root).classList.toggle('on', k === 'sharing' ? !v : v);
    const patch = { [k]: v }; await dwCall('PATCH', `dw_people?user_id=eq.${me.user_id}`, patch, 'return=minimal');
    if (k === 'share_picks' && !v) await dwCall('DELETE', `dw_shelves?user_id=eq.${me.user_id}`).catch(() => {});
    if (k === 'share_picks' && v) { DW.at = 0; dwShelf(); }
    dwHeartbeat(); diwaniyaPill();
  }); };
  flip('dw-s1', 'sharing', () => !me.sharing); flip('dw-s2', 'open_party', () => !me.open_party); flip('dw-s3', 'share_picks', () => !me.share_picks);
  root.querySelectorAll('[data-show]').forEach(b => b.onclick = () => { S.dwHidden = (S.dwHidden || []).filter(k => k !== b.dataset.show); saveSettings(); b.closest('.set-row').remove(); });
  $('#dwn', root).onsubmit = e => { e.preventDefault(); dwAct(async () => { const n = $('#dwnv', root).value.trim().slice(0, 30); if (!n) return; await dwCall('PATCH', `dw_people?user_id=eq.${me.user_id}`, { name: n }, 'return=minimal'); me.name = n; toast('Saved'); }); };
}
function diwaniyaPill() { const p = $('#dw-priv'); if (p && DW.me) { p.classList.toggle('on', DW.me.sharing); p.innerHTML = ic(DW.me.sharing ? 'eye' : 'eyeOff') + T(DW.me.sharing ? 'Sharing' : 'Private'); } }
async function dwComments(p, redraw) {
  const entry = p.title ? libEntry(p.title.type, p.title.tmdbId) : null, me = DW.me;
  const myKey = !p.title ? 0 : p.title.season != null ? dwKey(p.title.season, p.title.episode) : p.title.type === 'tv' ? dwKey(entry?.season, entry?.episode) : 0;
  const root = sheet('Comments', [], `<div class="dw-sheet"><p class="dim">${T("Spoilers stay hidden until you've watched that far.")}</p><div id="dwcl"><div class="skel" style="height:60px;border-radius:12px"></div></div>
    <form id="dwcf"><textarea class="field" id="dwct" maxlength="500" rows="2" placeholder="${esc(T('Add a comment…'))}" required></textarea><label class="dw-sp"><input type="checkbox" id="dwcs"> ${ic('lock')}${T('Spoiler')}</label><button class="btn dw-go" type="submit">${T('Send')}</button></form></div>`);
  const load = async () => {
    const list = await dwCall('GET', `dw_comments?post_id=eq.${p.id}&select=id,post_id,user_id,body,spoiler,created_at&order=created_at&limit=200`).catch(() => []);
    const box = $('#dwcl', root); if (!box) return;
    box.innerHTML = list.length ? list.map(c => {
      const who = dwPerson(c.user_id), hide = c.spoiler != null && c.user_id !== me.user_id && !dwSeen(entry, c.spoiler);
      const lockText = c.spoiler === 0 ? T('Finish it to read') : T('Finish S%1 E%2 to read').replace('%1', Math.floor(c.spoiler / 1000)).replace('%2', c.spoiler % 1000);
      return `<div class="dw-c">${dwFace(who.avatar, who.name, 30)}<div><small class="dim">${esc(who.name)} · ${dwAgo(c.created_at)}</small><p class="${hide ? 'dw-blur' : ''}" ${hide ? `tabindex="0" title="${esc(lockText)}"` : ''}>${esc(c.body)}</p>${hide ? `<span class="dw-lock">${ic('lock')}${esc(lockText)}</span>` : ''}</div>${c.user_id === me.user_id || p.user_id === me.user_id ? `<button class="icon-btn" data-dc="${c.id}" aria-label="${esc(T('Delete'))}">${ic('close')}</button>` : ''}</div>`;
    }).join('') : `<p class="dim">${T('No comments yet')}</p>`;
    box.querySelectorAll('.dw-blur').forEach(el => el.onclick = () => { el.classList.remove('dw-blur'); el.nextElementSibling?.remove(); });
    box.querySelectorAll('[data-dc]').forEach(b => b.onclick = () => dwAct(async () => { await dwCall('DELETE', `dw_comments?id=eq.${+b.dataset.dc}`); load(); }));
  };
  load();
  $('#dwcf', root).onsubmit = e => { e.preventDefault(); dwAct(async () => {
    const body = $('#dwct', root).value.trim().slice(0, 500); if (!body) return;
    await dwCall('POST', 'dw_comments', Object.assign({ post_id: p.id, body }, $('#dwcs', root).checked ? { spoiler: myKey } : {}), 'return=minimal');
    $('#dwct', root).value = ''; $('#dwcs', root).checked = false; p.comments++; load(); redraw && redraw();
  }); };
}
/** "Diwaniya" on a title's page: recommend it with stars and a line, and "never show I'm watching this". */
/**
 * "Diwaniya" on a title's page: recommend it (stars, a line, a preview of what friends get), plan a night, or watch it side by
 * side, one tab at a time; and keep this one private. Phones: a sheet. Wide screens and TVs: a window, the preview beside it.
 */
async function dwRecommend(t) {
  if (!DW.known) await dwRefresh().catch(() => {});
  await dwRefreshMore().catch(() => {});
  const key = `${t.type}:${t.tmdbId}`, me = DW.me, can = !!(SESSION && me);
  let circle = dwPeople(DW.room);   // all my friends, or the room it goes to
  const pace = t.type === 'tv' && !(DW.pacts || []).some(p => p.title.tmdbId === +t.tmdbId);
  const w = dwWhenState(null);
  const st = { tab: 0, stars: 5, note: '', room: DW.room, guests: new Set(circle.map(f => f.user_id)), friend: circle[0]?.user_id || null, busy: false };
  Object.defineProperty(st, 'at', { get: () => w.at });
  const title = { type: t.type, tmdbId: +t.tmdbId, title: String(t.title).slice(0, 200), poster: t.poster || null };
  const pic = dwPoster(t.poster), big = pic ? pic.replace('/w185/', '/w342/') : '';
  const myFace = dwMyPic() || me?.avatar, myName = me?.name || T('You');
  const root = $('#sheet-root');
  root.innerHTML = `<div class="sheet-bg"></div><div class="sheet rx" role="dialog" aria-label="${esc(T('Share with your diwaniya'))}"><div class="grab"></div>
    <aside class="rx-side" id="rxs"></aside><div class="rx-main" id="rxm"></div><button class="rx-x" id="rxx" aria-label="${esc(T('Close'))}">✕</button></div>`;
  $('.sheet-bg', root).onclick = closeSheet; $('#rxx', root).onclick = closeSheet;
  const words = ['Not for me', "It's okay", 'Good', 'Really good', 'Loved it'];
  const starRow = (n, cls) => `<span class="${cls}">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'on' : ''}">${ic('star')}</i>`).join('')}</span>`;
  const pickPrev = () => `<div class="rx-lab">${T('Your diwaniya will see')}</div><div class="rx-prev"><span class="rx-pp">${big ? `<img src="${esc(big)}" alt="">` : ''}<span class="rx-me">${dwFace(myFace, myName, 34)}</span></span>
    <div><b>${esc(T('%s recommends').replace('%s', myName))}</b>${starRow(st.stars, 'rx-st')}${st.note.trim() ? `<q>${esc(st.note.trim())}</q>` : ''}</div></div>`;
  const when = ms => new Date(ms).toLocaleString(S.lang === 'ar' ? 'ar' : undefined, { hour: 'numeric', minute: '2-digit' });
  const day = (l, ms) => new Date(ms).toDateString() === new Date().toDateString() ? T('Tonight') : new Date(ms).toLocaleString(S.lang === 'ar' ? 'ar' : undefined, { weekday: 'short' });
  const nightPrev = () => `<div class="rx-lab">${T('Their invite will look like this')}</div><div class="rx-inv"><div class="rx-inv-art">${big ? `<img src="${esc(big)}" alt="">` : ''}<span>${ic('cal')}${esc(T('Diwaniya night') + ' · ' + day('', st.at) + ' ' + when(st.at))}</span></div>
    <div class="rx-inv-b"><b>${esc(t.title)}</b><small>${esc(T('%s picked it').replace('%s', myName) + ' · ' + T('room opens %s').replace('%s', when(st.at - 300000)))}</small>
    <div class="rx-faces">${circle.filter(f => st.guests.has(f.user_id)).slice(0, 5).map(f => dwFace(f.avatar, f.name, 28)).join('')}<small>${esc(T('%d invited').replace('%d', st.guests.size))}</small></div></div></div>`;
  const pacePrev = () => { const f = circle.find(x => x.user_id === st.friend);
    const bar = (a, n, c) => `<div class="rx-bar">${dwFace(a, n, 32)}<div><small>${esc(n)}</small><i><b style="background:${c}"></b></i></div></div>`;
    return `<div class="rx-lab">${T('Side by side')}</div><div class="rx-pace">${bar(myFace, myName, '#2EE6D6')}${bar(f?.avatar, f?.name || '…', '#fff')}<p>${T('You keep to the same episode. If one of you gets ahead, Lumio holds the next one until the other catches up.')}</p></div>`; };
  const people = (sel, c, head, every) => `<div class="rx-lab">${T(head)}${every ? `<button class="rx-every" style="color:${c}" data-every>${T('Everyone')}</button>` : ''}</div>
    <div class="rx-ppl">${circle.map((f, i) => `<button class="rx-p ${sel.has(f.user_id) ? 'on' : ''}" style="--c:${c}" data-p="${i}" aria-pressed="${sel.has(f.user_id)}"><span>${dwFace(f.avatar, f.name, 46)}<i>${ic('check')}</i></span><b>${esc(f.name)}</b></button>`).join('')}</div>`;
  const addBtns = wa => `<div class="rx-row">${wa && !onTV() ? `<a class="btn rx-wa" href="${esc(dwWa(dwInvite(me.code)))}" target="_blank" rel="noopener">${T('Invite on WhatsApp')}</a>` : ''}<button class="btn" data-add>${T('Add by code')}</button></div>`;
  const panel = () => {
    if (st.tab === 0) return `<div class="rx-lab">${T('How good is it?')}</div><div class="rx-stars" role="radiogroup">${[1, 2, 3, 4, 5].map(i => `<button class="${i <= st.stars ? 'on' : ''}" data-s="${i}" role="radio" aria-checked="${i === st.stars}" aria-label="${esc(T('%d stars').replace('%d', i))}">${ic('star')}</button>`).join('')}<span class="rx-word">${T(words[st.stars - 1])}</span></div>
      <div class="rx-lab">${T('Your line')}</div><textarea class="field rx-line" id="dwrt" maxlength="500" rows="2" placeholder="${esc(T('Say why, in a line (no spoilers)'))}">${esc(st.note)}</textarea>
      <div class="rx-quick">${['Watch it tonight', 'Trust me on this', 'Great with the family', 'Bring snacks'].map(q => `<button class="${st.note === T(q) ? 'on' : ''}" data-q="${esc(T(q))}">${T(q)}</button>`).join('')}</div>
      ${dwRoomPickHTML(st.room)}
      <div class="rx-inline" id="rxi">${pickPrev()}</div>
      <button class="btn rx-go" id="rxgo" style="--c:#34D399;--ink:#04241A">${ic('send')}${T('Recommend')}</button>
      ${circle.length ? `<div class="rx-goes">${circle.slice(0, 5).map(f => dwFace(f.avatar, f.name, 22)).join('')}<small>${esc(T('Goes to %s').replace('%s', dwNames(circle.map(f => f.name))))}</small></div>`
        : `<p class="dim">${T('It waits for them: friends see it when they join.')}</p>${addBtns(true)}`}`;
    if (st.tab === 1) return `${dwWhenHTML(w)}${dwRoomPickHTML(st.room)}
      ${circle.length ? `${people(st.guests, '#FF8A5C', "Who's coming?", true)}
        <div class="rx-note">${ic('cal')}<span>${esc(T('%1 · the room opens at %2 and everyone starts together.').replace('%1', new Date(st.at).toLocaleString(S.lang === 'ar' ? 'ar' : undefined, { weekday: 'long', hour: 'numeric', minute: '2-digit' })).replace('%2', when(st.at - 300000)) + ' ' + T('%d invited').replace('%d', st.guests.size))}</span></div>
        <button class="btn rx-go" id="rxgo" style="--c:#FF8A5C;--ink:#2A1206" ${st.guests.size ? '' : 'disabled'}>${ic('cal')}${T('Plan the night')}</button>`
        : `<p class="dim">${T('A night needs your people. Add someone first.')}</p>${addBtns(false)}`}`;
    const f = circle.find(x => x.user_id === st.friend);
    return `<p class="dim">${T('Pick a friend: you keep to the same episode, and Lumio stops you watching ahead.')}</p>
      ${circle.length ? `${people(new Set([st.friend]), '#2EE6D6', 'Who do you want to keep pace with?', false)}<button class="btn rx-go" id="rxgo" style="--c:#2EE6D6;--ink:#05302C" ${f ? '' : 'disabled'}>${ic('group')}${esc(T('Ask %s').replace('%s', f?.name || ''))}</button>` : addBtns(false)}`;
  };
  const side = () => { const s = $('#rxs', root); if (s) s.innerHTML = can ? [pickPrev, nightPrev, pacePrev][st.tab]() : ''; const i = $('#rxi', root); if (i) i.innerHTML = pickPrev(); };
  const draw = () => {
    const hidden = (S.dwHidden || []).includes(key);
    const tabs = [['star', 'Recommend', '#34D399'], ['cal', 'Plan a night', '#FF8A5C'], ...(pace ? [['group', 'Side by side', '#2EE6D6']] : [])];
    $('#rxm', root).innerHTML = `<div class="rx-head">${big ? `<img class="rx-bg" src="${esc(big)}" alt="">` : ''}<div class="rx-ht">${pic ? `<img class="rx-pst" src="${esc(pic)}" alt="">` : ''}<div><small>${T('Share with your diwaniya')}</small><b>${esc(t.title)}</b><small>${T(t.type === 'tv' ? 'Series' : 'Film')}</small></div></div></div>
      ${can ? `<div class="rx-tabs" role="tablist">${tabs.map(([i, l, c], k) => `<button role="tab" aria-selected="${k === st.tab}" class="${k === st.tab ? 'on' : ''}" style="--c:${c}" data-tab="${k}">${ic(i)}${T(l)}</button>`).join('')}</div>${panel()}`
        : `<p class="dim">${T('Open the Diwaniya tab to set it up first.')}</p>`}
      <div class="rx-priv"><span class="rx-pi">${ic('eyeOff')}</span><div><b>${T('Keep this one private')}</b><small>${T("Never show friends I'm watching it, even while I share")}</small></div>${sw('dwh', hidden)}</div>`;
    side(); wire();
  };
  const go = (what, done) => { if (st.busy) return; st.busy = true; dwAct(async () => { await what(); closeSheet(); toast(done); }).finally(() => { st.busy = false; }); };
  const wire = () => {
    const m = $('#rxm', root);
    m.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { st.tab = +b.dataset.tab; draw(); m.querySelector(`[data-tab="${st.tab}"]`)?.focus(); });
    m.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { st.stars = +b.dataset.s; m.querySelectorAll('[data-s]').forEach(x => { x.classList.toggle('on', +x.dataset.s <= st.stars); x.setAttribute('aria-checked', +x.dataset.s === st.stars); }); $('.rx-word', m).textContent = T(words[st.stars - 1]); side(); });
    const line = $('#dwrt', m);
    if (line) line.oninput = () => { st.note = line.value; m.querySelectorAll('[data-q]').forEach(x => x.classList.toggle('on', x.dataset.q === st.note)); side(); };
    m.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { st.note = st.note === b.dataset.q ? '' : b.dataset.q; line.value = st.note; m.querySelectorAll('[data-q]').forEach(x => x.classList.toggle('on', x.dataset.q === st.note)); side(); });
    dwWhenWire(m, w, draw);
    m.querySelectorAll('[data-rp]').forEach(b => b.onclick = () => { st.room = b.dataset.rp === '' ? null : +b.dataset.rp; circle = dwPeople(st.room); st.guests = new Set(circle.map(f => f.user_id)); st.friend = circle[0]?.user_id || null; draw(); m.querySelector(`[data-rp="${b.dataset.rp}"]`)?.focus(); });
    m.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const id = circle[+b.dataset.p].user_id;
      if (st.tab === 1) st.guests.has(id) ? st.guests.delete(id) : st.guests.add(id); else st.friend = id;
      const i = b.dataset.p; draw(); m.querySelector(`[data-p="${i}"]`)?.focus(); });
    const every = m.querySelector('[data-every]');
    if (every) every.onclick = () => { st.guests = st.guests.size === circle.length ? new Set() : new Set(circle.map(f => f.user_id)); draw(); m.querySelector('[data-every]')?.focus(); };
    m.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { closeSheet(); location.hash = '#/diwaniya'; setTimeout(() => dwAdd(() => {}), 300); });
    const gob = $('#rxgo', m);
    if (gob) gob.onclick = () => {
      if (st.tab === 0) go(async () => { await dwCall('POST', 'dw_posts', Object.assign({ kind: 'pick', title, stars: st.stars, note: st.note.trim().slice(0, 500) || null }, st.room != null ? { room_id: st.room } : {}), 'return=minimal'); DW.feed = null; }, 'Shared with your diwaniya');
      else if (st.tab === 1) go(async () => { await dwRpc('dw_plan', Object.assign({ t: title, at: new Date(Math.max(st.at, Date.now())).toISOString(), guests: [...st.guests] }, st.room != null ? { room: st.room } : {})); dwRefreshMore(); }, 'Night planned. Your diwaniya will see it.');
      else { const f = circle.find(x => x.user_id === st.friend); if (f) go(async () => { await dwCall('POST', 'dw_pacts', { b: f.user_id, title: { ...title, type: 'tv' }, a_at: dwProgress(+t.tmdbId) }, 'return=minimal'); dwRefreshMore(); }, T('Asked') + ' ' + f.name); }
    };
    $('#dwh', m).onclick = () => { const on = !(S.dwHidden || []).includes(key); S.dwHidden = on ? [...new Set([...(S.dwHidden || []), key])] : S.dwHidden.filter(k => k !== key); saveSettings(); $('#dwh', m).classList.toggle('on', on); $('#dwh', m).setAttribute('aria-checked', on); };
  };
  draw();
  setTimeout(() => $('#rxm [data-tab], #rxm .switch', root)?.focus(), 60);
}

// ---- Diwaniya nights, moments and side by side (the same rules as the apps)
/* dw rules: begin */
/** Side by side: starting episode [key] (season * 1000 + episode) would put you ahead of a friend who finished [partner]. */
const dwAhead = (key, partner) => key > partner + 1 && !(key % 1000 === 1 && Math.floor(key / 1000) === Math.floor(partner / 1000) + 1);
/** The room of a night opens 5 minutes early. */
const dwRoomOpen = (at, now = Date.now()) => now >= at - 5 * 60000 && now < at + 4 * 3600000;
/** When a night starts (Plan a night): Now, In 5 min, In 30 min, Tonight (9, 10 or 11 PM, whichever is at least half an
 *  hour away, and not from 11 PM to 5 AM, when it would mean the next evening), and in Ramadan after iftar and taraweeh. */
function dwWhenQuick(now = Date.now(), ram = null) {
  const out = [['now', 'Now', now], ['5', 'In 5 min', now + 300000], ['30', 'In 30 min', now + 1800000]];
  const h = new Date(now).getHours();
  if (h >= 5 && h <= 22) for (const H of [21, 22, 23]) { const d = new Date(now); d.setHours(H, 0, 0, 0); if (d.getTime() - now >= 1800000) { out.push(['tonight', 'Tonight', d.getTime()]); break; } }
  if (ram) { if (ram.iftar - now > 600000) out.push(['iftar', 'After iftar', ram.iftar]); if (ram.taraweeh - now > 600000) out.push(['taraweeh', 'After taraweeh', ram.taraweeh]); }
  return out;
}
/** A picked day (0 = today) and minutes after midnight, as a moment; never earlier than now. */
function dwWhenPick(now, day, mins) { const d = new Date(now); d.setDate(d.getDate() + day); d.setHours(0, 0, 0, 0); return Math.max(d.getTime() + mins * 60000, now); }
/** The first time offered when you pick: the next quarter hour an hour from now. */
function dwFirstPick(now) { const d = new Date(now + 3600000); return Math.min(Math.ceil((d.getHours() * 60 + d.getMinutes()) / 15) * 15, 23 * 60 + 45); }
/** A room's notes: muted never, "nights only" only nights and invites, quiet not 11 PM to 8 AM. */
const dwNoise = (notify, quiet, night, hour) => notify === 'off' ? false : notify === 'nights' && !night ? false : !(quiet && (hour >= 23 || hour < 8));
/** Sunset in minutes after midnight UTC on that day at lat, lon (NOAA's short formula). */
function dwSunsetUtc(y, m, d, lat, lon) {
  const doy = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 1)) / 864e5) + 1, g = 2 * Math.PI / 365 * (doy - 1);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const la = lat * Math.PI / 180, ha = Math.acos(Math.max(-1, Math.min(1, Math.cos(90.833 * Math.PI / 180) / (Math.cos(la) * Math.cos(decl)) - Math.tan(la) * Math.tan(decl))));
  return 720 - 4 * (lon - ha * 180 / Math.PI) - eq;
}
const DW_PLACES = { 'Asia/Riyadh': [24.7136, 46.6753], 'Asia/Dubai': [25.2048, 55.2708], 'Asia/Qatar': [25.2854, 51.531], 'Asia/Bahrain': [26.2285, 50.586], 'Asia/Muscat': [23.588, 58.3829] };
/** The day of Ramadan (1–30) by the Umm al-Qura calendar, or null. */
function dwRamadanDay(now) {
  try { const p = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'numeric', day: 'numeric' }).formatToParts(new Date(now));
    const m = +p.find(x => x.type === 'month').value, d = +p.find(x => x.type === 'day').value; return m === 9 ? d : null; } catch { return null; }
}
/** Tonight in Ramadan: the night's number, after iftar (sunset + 45 min) and after taraweeh (sunset + 2 h 45), or null. */
function dwRamadan(now = Date.now(), zone = null) {
  const day = dwRamadanDay(now); if (!day) return null;
  let tz = zone; try { tz = tz || Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { /* no zone */ }
  const [lat, lon] = DW_PLACES[tz] || [29.3759, 47.9774];
  const d = new Date(now), s = dwSunsetUtc(d.getFullYear(), d.getMonth() + 1, d.getDate(), lat, lon);
  const sunset = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) + s * 60000, r5 = ms => Math.round(ms / 300000) * 300000;
  return { day, iftar: r5(sunset + 45 * 60000), taraweeh: r5(sunset + 165 * 60000) };
}
/** A vote's leader: the most votes, the first one on a tie (as the server decides). */
const dwLeader = counts => counts.reduce((b, c, i) => c > counts[b] ? i : b, 0);
/** A night on the wall that happened on this day in an earlier year. */
const dwYearAgo = (at, now = Date.now()) => { const a = new Date(at), b = new Date(now); return a.getFullYear() < b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); };
/* dw rules: end */
function dwProgress(tmdbId) {
  const e = LIB.find(x => x.type === 'tv' && x.id === tmdbId);
  return Math.max(0, ...((e && e.eps) || []).map(k => { const [s, ep] = String(k).split(':').map(Number); return isNaN(s) || isNaN(ep) ? 0 : s * 1000 + ep; }));
}
async function dwRefreshMore() {
  if (!DW.me) return;
  const since = new Date(Date.now() - 4 * 3600e3).toISOString();
  const [n, p] = await Promise.all([dwCall('GET', `dw_nights?select=id,host,title,starts_at,party,room_id,remind,dw_rsvps(user_id,status)&starts_at=gte.${encodeURIComponent(since)}&order=starts_at&limit=40`).catch(() => null),
    dwCall('GET', 'dw_pacts?select=id,a,b,title,a_at,b_at,status&order=created_at.desc&limit=50').catch(() => null)]);
  if (n) DW.nights = n;
  if (p) {
    DW.pacts = p;
    for (const k of p) { const mine = k.a === DW.me.user_id ? k.a_at : k.b_at, now = dwProgress(k.title.tmdbId); if (k.status === 'on' && now > mine) dwRpc('dw_pact_progress', { p: k.id, at: now }).catch(() => {}); }
  }
}
function dwPactAhead(r) {
  if (!DW.me || !r || r.type !== 'tv' || r.season == null || r.episode == null) return null;
  const key = r.season * 1000 + r.episode, me = DW.me.user_id;
  const k = (DW.pacts || []).find(p => p.status === 'on' && p.title.tmdbId === +r.id && dwAhead(key, p.a === me ? p.b_at : p.a_at));
  return k ? { name: dwPerson(k.a === me ? k.b : k.a).name, at: k.a === me ? k.b_at : k.a_at } : null;
}
function dwNightHTML(n, i, me) {
  const at = Date.parse(n.starts_at), host = n.host === me.user_id, mine = (n.rsvps || n.dw_rsvps || []).find(r => r.user_id === me.user_id)?.status;
  const going = (n.dw_rsvps || []).filter(r => r.status === 'in').length + 1;
  const when = new Date(at).toLocaleString(S.lang === 'ar' ? 'ar' : undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  return `<div class="ngroup dw-night"><div class="dw-pick"><span class="dw-post-pic">${dwPoster(n.title.poster) ? `<img src="${esc(dwPoster(n.title.poster))}" alt="">` : ''}</span><div><small class="dw-o">${esc(when)}</small><b class="dw-t">${esc(dwLabel(n.title))}</b><small class="dim">${esc((host ? T("You're hosting") : dwPerson(n.host).name + ' ' + T('is hosting')) + ' · ' + T('%d going').replace('%d', going))}</small></div></div>
    <div class="dw-rsvp">${dwRoomOpen(at) ? `<button class="btn dw-orange" data-room="${i}">${ic('play')}${T('Open the room')}</button>` : ''}${host ? `<button class="btn sm" data-ncancel="${i}">${T('Cancel the night')}</button>`
      : [['in', "I'm in"], ['maybe', 'Maybe'], ['out', "Can't"]].map(([k, l]) => `<button class="chip sm ${mine === k ? 'on' : ''}" data-rsvp="${i}:${k}">${T(l)}</button>`).join('')}</div></div>`;
}
const dwEpOf = k => k ? `S${Math.floor(k / 1000)} E${k % 1000}` : T('not started');
function dwPactHTML(p, i, me) {
  const other = dwPerson(p.a === me.user_id ? p.b : p.a), incoming = p.status === 'pending' && p.b === me.user_id;
  const line = incoming ? T('Wants to watch it side by side with you') : p.status === 'pending' ? T('Waiting for them to accept') : `${T('You')} ${dwEpOf(p.a === me.user_id ? p.a_at : p.b_at)} · ${other.name} ${dwEpOf(p.a === me.user_id ? p.b_at : p.a_at)}`;
  return `<div class="dw-req">${dwFace(other.avatar, other.name, 38)}<div><b>${esc(p.title.title + ' · ' + other.name)}</b><small class="dim">${esc(line)}</small></div>${incoming ? `<button class="btn dw-go sm" data-pacc="${i}">${T('Accept')}</button>` : ''}<button class="btn sm" data-pend="${i}">${T(incoming ? 'Decline' : 'End')}</button></div>`;
}
function dwNightsWire(box, redraw) {
  const me = DW.me;
  box.querySelectorAll('[data-rsvp]').forEach(b => b.onclick = () => dwAct(async () => { const [i, st] = b.dataset.rsvp.split(':'); const n = DW.nights[+i];
    await dwCall('PATCH', `dw_rsvps?night_id=eq.${n.id}&user_id=eq.${me.user_id}`, { status: st }, 'return=minimal'); closeSheet(); await dwRefreshMore(); redraw(); }));
  box.querySelectorAll('[data-ncancel]').forEach(b => b.onclick = () => dwAct(async () => { const n = DW.nights[+b.dataset.ncancel]; await dwCall('DELETE', `dw_nights?id=eq.${n.id}`); DW.nights = DW.nights.filter(x => x !== n); closeSheet(); redraw(); }));
  box.querySelectorAll('[data-room]').forEach(b => b.onclick = () => { const n = DW.nights[+b.dataset.room]; DW.pendingNight = n; closeSheet(); quickPlay(n.title.type, n.title.tmdbId, n.title.season ?? undefined, n.title.episode ?? undefined); });
  box.querySelectorAll('[data-pacc]').forEach(b => b.onclick = () => dwAct(async () => { const p = DW.pacts[+b.dataset.pacc]; await dwRpc('dw_pact_accept', { p: p.id, at: dwProgress(p.title.tmdbId) }); closeSheet(); await dwRefreshMore(); redraw(); }));
  box.querySelectorAll('[data-pend]').forEach(b => b.onclick = () => dwAct(async () => { const p = DW.pacts[+b.dataset.pend]; await dwCall('DELETE', `dw_pacts?id=eq.${p.id}`); DW.pacts = DW.pacts.filter(x => x !== p); closeSheet(); redraw(); }));
}
// moments in the player
const MOM = { key: null, list: [], last: -1, showing: null, at: 0 };
async function dwMomentsLoad(w) {
  const k = w ? `${w.type}:${w.tmdbId}:${w.season}:${w.episode}` : null;
  if (k === MOM.key) return;
  Object.assign(MOM, { key: k, list: [], last: -1, showing: null });
  if (!w || !SESSION || S.diwaniyaTab === false) return;
  const got = await dwRpc('dw_moments', Object.assign({ t: w.type, tmdb: w.tmdbId }, w.season != null ? { s: w.season, e: w.episode } : {})).catch(() => []);
  if (MOM.key === k) MOM.list = (got || []).filter(m => m.user_id !== DW.me?.user_id).sort((a, b) => a.pos_ms - b.pos_ms);
}
function dwMomentsTick(pos) {
  const now = Date.now(), el = PLAYER.el; if (!el) return;
  if (MOM.showing && now - MOM.at > 4500) { MOM.showing = null; $('#dwmom', el)?.remove(); }
  const prev = MOM.last; MOM.last = pos;
  if (prev < 0 || pos < prev || pos - prev > 3000 || !MOM.list.length) return;
  const m = MOM.list.find(x => x.pos_ms > prev && x.pos_ms <= pos); if (!m) return;
  MOM.showing = m; MOM.at = now;
  let b = $('#dwmom', el); if (!b) { b = document.createElement('div'); b.id = 'dwmom'; b.className = 'dw-mom'; el.appendChild(b); }
  b.innerHTML = `${dwFace(m.avatar, m.name, 34)}<div><b>${esc(m.name)}</b><span>${esc(m.note)}</span></div>`;
}
function dwMomentSheet() {
  const w = dwWatching(); if (!w || !PLAYER.v) return;
  const pos = Math.round(PLAYER.v.currentTime * 1000);
  const emoji = ['😂', '😱', '🔥', '❤️', '😭', '🤯', '👏'];
  let pick = emoji[0];
  const root = sheet('Leave a moment', [], `<form class="dw-sheet" id="dwmf"><p class="dim">${esc(T('Your diwaniya sees it when they get to %s, never before.').replace('%s', dwClock(pos)))}</p>
    <div class="dw-emo">${emoji.map((e, i) => `<button type="button" class="${i ? '' : 'on'}" data-e="${e}">${e}</button>`).join('')}</div><input class="field" id="dwmt" maxlength="120" placeholder="${esc(T('A few words (optional)'))}" autocomplete="off"><button class="btn dw-go" type="submit">${T('Leave it')}</button></form>`);
  root.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { pick = b.dataset.e; root.querySelectorAll('[data-e]').forEach(x => x.classList.toggle('on', x === b)); });
  $('#dwmf', root).onsubmit = e => { e.preventDefault(); dwAct(async () => {
    await dwCall('POST', 'dw_posts', { kind: 'moment', title: w, note: (pick + ' ' + $('#dwmt', root).value.trim()).trim().slice(0, 140), pos_ms: pos }, 'return=minimal');
    closeSheet(); toast('Moment left');
  }); };
}
/** When the player opens: friends' moments, a night's room, and the side-by-side check. */
async function dwPlayerStart(v) {
  const w = dwWatching();
  if (SESSION && S.diwaniyaTab !== false) { if (!DW.known) await dwRefresh().catch(() => {}); await dwRefreshMore().catch(() => {}); }
  dwMomentsLoad(w);
  const t = setInterval(() => { if (PLAYER.v !== v) return clearInterval(t); dwMomentsTick(Math.round(v.currentTime * 1000)); }, 500);
  const n = DW.pendingNight; DW.pendingNight = null;
  if (n && +PLAYER.req?.id === +n.title.tmdbId) setTimeout(() => dwAct(async () => {
    if (n.party) return partyJoin(n.party);
    if (!PARTY.code) partyCreate();
    const mine = PARTY.code; if (!mine) return;
    const got = await dwRpc('dw_night_room', { n: n.id, code: mine });
    if (got && got !== mine) { partyLeave(true); partyJoin(got); }
  }), 1500);
  const ahead = dwPactAhead(PLAYER.req);
  if (ahead) {
    v.pause();
    sheet(T('Side by side with %s').replace('%s', ahead.name), [
      { t: 'Wait for them', fn: () => history.back() },
      { t: 'Watch ahead', fn: () => v.play().catch(() => {}) },
    ], `<p class="dim" style="padding:0 20px">${esc(T("They've watched up to S%1 E%2. Wait for them, or watch ahead?").replace('%1', Math.floor(ahead.at / 1000)).replace('%2', ahead.at % 1000))}</p>`);
  }
}

function partyJoin(raw) {
  const c = String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  if (c.length < 4) return toast('Enter the party code');
  if (PARTY.code === c && !PARTY.closed) return;
  partyStart(c); toast(T('Joining party') + ' ' + c + '…');
}
function partyLeave(quiet) {
  if (!PARTY.code) return;
  talkStop(); TALK.queue.length = 0; try { TALK.playing?.pause(); } catch { /* */ } TALK.playing = TALK.who = null;
  pCast('bye', { from: PARTY.id }); PARTY.closed = true; try { PARTY.ws?.close(); } catch { /* */ }
  clearInterval(PARTY.ticker); clearInterval(PARTY.hb); clearTimeout(PARTY.hostCheck);
  PARTY.code = null; PARTY.members = []; PARTY.hostId = PARTY.controllerId = null; PARTY.title = PARTY.remote = null; PARTY.detached = false;
  if (PLAYER.v) PLAYER.v.playbackRate = 1;
  if (!quiet) pRender();
}

const pExpected = () => { const r = PARTY.remote; return !r ? 0 : r.playing ? r.pos + Math.min(8000, performance.now() - r.at) * r.rate + 120 : r.pos; };
function pPublish(seek) {
  if (!PARTY.code || !isCtl()) return;
  const r = PLAYER.req, v = PLAYER.v;
  let t = PARTY.title;
  if (r && r.id && r.type && !r.local && !r.live) {
    t = { type: r.type, tmdbId: r.id, imdbId: r.imdb || null, season: r.season ?? null, episode: r.episode ?? null, title: r.title || '', subtitle: r.subtitle || '',
      poster: r.poster || null, backdrop: r.backdrop || null, addon: r.addon || null };
    if (PARTY.shareStream && r.addon) t.url = r.url;
  }
  PARTY.title = t;
  // "Playing" only when it really is: stuck loading for over a second counts as paused, so everyone waits together
  const playing = !!v && !v.paused && !v.ended && !(PLAYER.waitingSince && performance.now() - PLAYER.waitingSince > 1000), pos = v ? Math.round(v.currentTime * 1000) : pExpected(), rate = v ? v.playbackRate || 1 : 1;
  PARTY.remote = { playing, pos, rate, at: performance.now() };
  const payload = { from: PARTY.id, host: PARTY.hostId || PARTY.id, controller: PARTY.controllerId || PARTY.id, playing, pos, rate };
  if (seek) payload.seek = true;
  if (t) payload.title = t;
  payload.rules = PARTY.rules;
  pCast('state', payload);
}
/** Guest: tell the one in control whether I've fallen behind (loading, or 3 s from everyone), when it changes and every 8 s. */
function pStatus(force) {
  if (!PARTY.code || isCtl()) return;
  const v = PLAYER.v, r = PARTY.remote;
  const now = !!(v && r && !PARTY.detached && reqKey(PLAYER.req) === pKey(PARTY.title) && (v.readyState < 3 || Math.abs(pExpected() - v.currentTime * 1000) > 3000));
  if (now === PARTY.iBehind && !force) return;
  PARTY.iBehind = now; PARTY.statusAt = performance.now();
  pCast('status', { from: PARTY.id, behind: now });
}
/** In control with Wait for everyone on: pause while someone catches up, play again when they're back. */
function pWaitAll() {
  const now = performance.now();
  for (const [id, at] of Object.entries(PARTY.behind)) if (now - at > 12000 || !PARTY.members.some(m => m.id === id)) delete PARTY.behind[id];
  const v = PLAYER.v, behind = Object.keys(PARTY.behind);
  if (!v || !PARTY.rules.wait) return;
  if (behind.length && !v.paused) { PARTY.autoPaused = true; PARTY.applyUntil = Date.now() + 1500; v.pause(); toast(T('Waiting for %s').replace('%s', behind.map(pName).join(', '))); pPublish(); }
  else if (!behind.length && PARTY.autoPaused) { PARTY.autoPaused = false; PARTY.applyUntil = Date.now() + 1500; v.play().catch(() => {}); pPublish(); }
}
/** 3, 2, 1 on every screen, then play. */
function pCountdown() {
  const v = PLAYER.v; if (!v) return;
  PARTY.applyUntil = Date.now() + 1500; v.pause();
  PARTY.countdownEnd = performance.now() + 3000; pCast('count', { from: PARTY.id, ms: 3000 }); pRender();
  setTimeout(() => { PARTY.countdownEnd = 0; if (PARTY.code && isCtl() && PLAYER.v) { PARTY.applyUntil = Date.now() + 1500; PLAYER.v.play().catch(() => {}); pPublish(); } pRender(); }, 3000);
}
function pSetRules(r) { if (!isHost()) return; PARTY.rules = Object.assign({}, PARTY.rules, r); if (!PARTY.rules.wait && PARTY.autoPaused) { PARTY.autoPaused = false; PLAYER.v?.play().catch(() => {}); } pPublish(); pSheetRefresh(); }
function pMark(pos, emoji) { PARTY.marks.push({ pos, emoji }); if (PARTY.marks.length > 120) PARTY.marks.shift(); pMarks(); }
/** Reactions on the timeline: small marks over the seek bar where everyone reacted. */
function pMarks() {
  const seek = $('#seek'), v = PLAYER.v; if (!seek) return;
  let lay = $('#pmarks', seek);
  if (!PARTY.code || !PARTY.marks.length || !v || !(v.duration > 0)) { lay?.remove(); return; }
  if (!lay) { lay = document.createElement('div'); lay.id = 'pmarks'; lay.className = 'p-marks'; seek.appendChild(lay); }
  lay.innerHTML = PARTY.marks.slice(-40).map(m => `<i style="inset-inline-start:${Math.min(100, Math.max(0, m.pos / 10 / v.duration)).toFixed(2)}%">${esc(m.emoji)}</i>`).join('');
}
function pHandle(ev, o) {
  const from = o.from;
  if (ev === 'state') {
    if (!from || from === PARTY.id) return;
    if (isHost() && o.host === from) { PARTY.hostId = from; PARTY.controllerId = o.controller || from; }
    if (PARTY.hostId && from !== PARTY.hostId && from !== PARTY.controllerId) return;
    if (o.host) PARTY.hostId = o.host;
    if (o.controller && o.controller !== PARTY.controllerId) { PARTY.controllerId = o.controller; if (isCtl()) { toast("You're in control"); PARTY.asked = false; PARTY.detached = false; if (PLAYER.v) PLAYER.v.playbackRate = 1; } }
    if (isCtl()) return;
    PARTY.remote = { playing: !!o.playing, pos: +o.pos || 0, rate: Math.min(3, Math.max(.25, +o.rate || 1)), at: performance.now() };
    if (o.seek) PARTY.forceNext = true;
    if (o.rules && typeof o.rules === 'object') PARTY.rules = { who: ['me', 'ask', 'anyone'].includes(o.rules.who) ? o.rules.who : 'ask', wait: o.rules.wait !== false, countdown: o.rules.countdown !== false };
    if (o.title && o.title.type && o.title.tmdbId) {
      if (pKey(o.title) !== pKey(PARTY.title)) PARTY.marks = [];
      PARTY.title = o.title;
      if (reqKey(PLAYER.el ? PLAYER.req : null) !== pKey(o.title)) pOpenTitle(o.title);
    }
    pSync(); pRender();
  } else if (ev === 'hello') { if (isCtl()) pPublish(); }
  else if (ev === 'status') { if (isCtl() && from) { if (o.behind) PARTY.behind[from] = performance.now(); else delete PARTY.behind[from]; pWaitAll(); pSheetRefresh(); } }
  else if (ev === 'steer') {
    const v = PLAYER.v; if (!isCtl() || !from || PARTY.rules.who !== 'anyone' || !v) return;
    PARTY.applyUntil = Date.now() + 1500;
    if (o.playing) v.play().catch(() => {}); else v.pause();
    if (typeof o.pos === 'number' && (o.seek || Math.abs(o.pos - v.currentTime * 1000) > 2000)) v.currentTime = Math.max(0, o.pos) / 1000;
    toast(pName(from) + ' ' + T(o.playing ? 'pressed play' : 'paused')); pPublish(true);
  } else if (ev === 'count') { if (from && from === PARTY.controllerId) { const ms = Math.min(5000, Math.max(500, +o.ms || 3000)); PARTY.countdownEnd = performance.now() + ms; pRender(); setTimeout(() => { PARTY.countdownEnd = 0; pRender(); }, ms); } }
  else if (ev === 'control') {
    if (from !== PARTY.hostId || !o.controller) return;
    PARTY.controllerId = o.controller;
    if (isCtl()) { toast("You're in control"); PARTY.asked = false; PARTY.detached = false; if (PLAYER.v) PLAYER.v.playbackRate = 1; pPublish(); } else toast(pName(o.controller) + ' ' + T('is in control'));
    pRender();
  } else if (ev === 'ask') { if (isHost() && from && !PARTY.requests.some(m => m.id === from)) { PARTY.requests.push({ id: from, name: o.name || '?' }); pRender(); } }
  else if (ev === 'chat') {
    if (!o.id || PARTY.chat.some(c => c.id === o.id)) return;
    PARTY.chat.push({ id: o.id, from, name: o.name || '?', text: String(o.text || '').slice(0, 300), mine: false, at: Date.now() });
    if (PARTY.chat.length > 200) PARTY.chat.shift();
    if (!$('.sheet.party')) PARTY.unread++;
    pRender(); pSheetRefresh();
  } else if (ev === 'react') { pFloat(o.emoji, o.name); if (typeof o.pos === 'number' && o.pos >= 0 && o.pos <= 864e5) pMark(o.pos, String(o.emoji || '').slice(0, 8)); }
  else if (ev === 'clip') {
    const bytes = clipBytes(o.data, o.ms); if (!bytes) return;
    PARTY.chat.push({ id: String(o.id || Date.now()), from, name: String(o.name || '?').slice(0, 40), text: '🎙 ' + clipLen(o.ms), mine: false, at: Date.now() });
    if (PARTY.chat.length > 200) PARTY.chat.shift();
    TALK.queue.length < 5 && TALK.queue.push([String(o.name || '?').slice(0, 40), bytes]); if (!TALK.playing) talkNext();
    pRender(); pSheetRefresh();
  }
}
/* clip helpers: begin */
// Walkie-talkie clips (the same rules as the apps' VoiceClips): at most 15 s, ~120 KB, and only AAC (MP4), WebM or Ogg sound.
function clipKind(b) {
  if (b.length > 12 && b[4] === 0x66 && b[5] === 0x74 && b[6] === 0x79 && b[7] === 0x70) return 'audio/mp4';
  if (b.length > 4 && b[0] === 0x1A && b[1] === 0x45 && b[2] === 0xDF && b[3] === 0xA3) return 'audio/webm';
  if (b.length > 4 && b[0] === 0x4F && b[1] === 0x67 && b[2] === 0x67 && b[3] === 0x53) return 'audio/ogg';
  return null;
}
function clipBytes(b64, ms) {
  if (typeof b64 !== 'string' || typeof ms !== 'number' || ms < 300 || ms > 15000 || !b64 || b64.length > 160000 || !/^[A-Za-z0-9+/=]+$/.test(b64)) return null;
  let b; try { b = Uint8Array.from(atob(b64), c => c.charCodeAt(0)); } catch { return null; }
  return clipKind(b) ? b : null;
}
const clipLen = ms => '0:' + String(Math.min(15, Math.max(1, Math.round(ms / 1000)))).padStart(2, '0');
/* clip helpers: end */
const TALK = { queue: [], playing: null, rec: null, chunks: [], at: 0, who: null };
function talkDuck(on) { if (PLAYER.v && (!on || S.partyDip !== false)) PLAYER.v.volume = on ? 0.3 : 1; }
function talkNext() {
  const n = TALK.queue.shift();
  if (!n) { TALK.playing = null; TALK.who = null; talkDuck(false); pRender(); return; }
  const url = URL.createObjectURL(new Blob([n[1]], { type: clipKind(n[1]) }));
  const a = new Audio(url); TALK.playing = a; TALK.who = n[0]; talkDuck(true); pRender();
  const done = () => { URL.revokeObjectURL(url); talkNext(); };
  a.onended = done; a.onerror = done; a.play().catch(done);
}
/** Hold to talk: records from the microphone (the browser asks the first time). */
async function talkStart() {
  if (TALK.rec || !PARTY.code || !navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true } });
    const type = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus'].find(t => MediaRecorder.isTypeSupported(t));
    const rec = new MediaRecorder(stream, Object.assign({ audioBitsPerSecond: 32000 }, type ? { mimeType: type } : {}));
    TALK.rec = rec; TALK.chunks = []; TALK.at = Date.now();
    rec.ondataavailable = e => e.data.size && TALK.chunks.push(e.data);
    rec.onstop = async () => {
      stream.getTracks().forEach(t => t.stop());
      const ms = Math.min(15000, Date.now() - TALK.at); TALK.rec = null; pRender();
      if (ms < 400) return;
      const buf = new Uint8Array(await new Blob(TALK.chunks).arrayBuffer());
      let bin = ''; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
      const data = btoa(bin);
      if (!clipBytes(data, ms)) return toast('Too long to send');
      const id = Date.now().toString(36);
      PARTY.chat.push({ id, from: PARTY.id, name: myName(), text: '🎙 ' + clipLen(ms), mine: true, at: Date.now() });
      pCast('clip', { id, from: PARTY.id, name: myName(), ms, data }); pRender(); pSheetRefresh();
    };
    talkDuck(false); rec.start(); setTimeout(() => TALK.rec === rec && rec.stop(), 15000); pRender();
  } catch { toast('Lumio needs the microphone to talk to the party'); }
}
function talkStop() { if (TALK.rec && TALK.rec.state === 'recording') TALK.rec.stop(); }
function pPresence() {
  const before = new Set(PARTY.members.map(m => m.id));
  PARTY.members = Object.entries(PARTY.presence).map(([k, metas]) => { const m = metas[metas.length - 1] || {}; return { id: m.id || k, name: m.name || '?', device: m.device || 'phone', joinedAt: +m.joinedAt || 0 }; })
    .sort((a, b) => a.joinedAt - b.joinedAt);
  const now = new Set(PARTY.members.map(m => m.id));
  if (before.size) for (const id of now) if (!before.has(id) && id !== PARTY.id) toast(pName(id) + ' ' + T('joined'));
  PARTY.requests = PARTY.requests.filter(m => now.has(m.id));
  const host = PARTY.hostId;
  if (host && !now.has(host) && now.has(PARTY.id)) {
    clearTimeout(PARTY.hostCheck);
    PARTY.hostCheck = setTimeout(() => {
      const ids = PARTY.members.map(m => m.id);
      if (!PARTY.code || PARTY.hostId !== host || ids.includes(host) || !ids.length) return;
      PARTY.hostId = ids[0];
      if (!PARTY.controllerId || !ids.includes(PARTY.controllerId)) PARTY.controllerId = ids[0];
      if (isHost()) { toast("You're now the host"); pPublish(); } else toast(pName(ids[0]) + ' ' + T('is now the host'));
      pRender();
    }, 10000);
  } else if (PARTY.controllerId && !now.has(PARTY.controllerId) && isHost()) { PARTY.controllerId = PARTY.id; pPublish(); }
  pRender(); pSheetRefresh();
}
function partyChat(text) {
  text = String(text || '').trim().slice(0, 300); if (!text || !PARTY.code) return;
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  PARTY.chat.push({ id, from: PARTY.id, name: myName(), text, mine: true, at: Date.now() });
  pCast('chat', { id, from: PARTY.id, name: myName(), text }); pRender(); pSheetRefresh();
}
function partyReact(e) { const pos = PLAYER.v ? Math.round(PLAYER.v.currentTime * 1000) : null; pFloat(e, myName()); if (pos != null) pMark(pos, e); pCast('react', Object.assign({ from: PARTY.id, name: myName(), emoji: e }, pos != null ? { pos } : {})); }
function partyGive(id) { if (!isHost()) return; PARTY.controllerId = id; PARTY.requests = PARTY.requests.filter(m => m.id !== id); pCast('control', { from: PARTY.id, controller: id }); if (id === PARTY.id) pPublish(); pRender(); pSheetRefresh(); }

/**
 * How a follower catches up (same rules as the apps): never act while the video is loading, wait a few seconds
 * after a jump, jump *ahead* by the time this device needs to load, and nudge the speed only for small drift.
 */
function pPlan(i) {
  const play = i.localPlaying !== i.remotePlaying ? i.remotePlaying : null;
  if (!i.ready || i.now - i.lastSeekAt < 3500) return { play, seekTo: null, speed: i.rate, strikes: 0 };
  const diff = i.expected - i.localPos;
  const jump = () => ({ play, seekTo: Math.max(0, i.expected + (i.remotePlaying ? i.seekLead : 0)), speed: i.rate, strikes: 0 });
  if (i.forceSeek && Math.abs(diff) > 800) return jump();
  const tol = !i.remotePlaying ? 800 : i.canChangeSpeed ? 4000 : 2500;
  if (Math.abs(diff) > tol) { const k = i.strikes + 1; return k >= 3 || !i.remotePlaying ? jump() : { play, seekTo: null, speed: i.rate, strikes: k }; }   // only drift that lasts ≈1.5 s
  if (i.canChangeSpeed && i.remotePlaying && Math.abs(diff) > 300) { const k = Math.abs(diff) > 1000 ? .08 : .04; return { play, seekTo: null, speed: i.rate * (diff > 0 ? 1 + k : 1 - k), strikes: 0 }; }
  return { play, seekTo: null, speed: i.rate, strikes: 0 };
}
PARTY.lastSeekAt = 0; PARTY.seekLead = 1000; PARTY.waitingSeek = false; PARTY.strikes = 0; PARTY.forceNext = false;
/** Called by the player: follow whoever's in control. */
function pSync() {
  const v = PLAYER.v, r = PARTY.remote;
  if (!v || !PARTY.code || isCtl() || PARTY.detached || !r || reqKey(PLAYER.req) !== pKey(PARTY.title)) { if (v && PARTY.code && !isCtl() && !r) v.playbackRate = 1; return; }
  const now = performance.now(), ready = v.readyState >= 3 && !v.seeking;
  // A jump landed: aim better next time by how far behind (+) or ahead (−) it landed
  if (PARTY.waitingSeek && ready && r.playing) { PARTY.waitingSeek = false; PARTY.seekLead = Math.min(8000, Math.max(0, PARTY.seekLead + (pExpected() - v.currentTime * 1000) * .7)); }
  const plan = pPlan({ ready, localPlaying: !v.paused, localPos: v.currentTime * 1000, remotePlaying: r.playing, expected: pExpected(), rate: r.rate,
    now, lastSeekAt: PARTY.lastSeekAt, seekLead: PARTY.seekLead, canChangeSpeed: true, strikes: PARTY.strikes, forceSeek: PARTY.forceNext });
  PARTY.strikes = plan.strikes;
  if (PARTY.forceNext && ready && now - PARTY.lastSeekAt >= 3500 && plan.seekTo == null && Math.abs(pExpected() - v.currentTime * 1000) <= 800) PARTY.forceNext = false;
  if (plan.play === true) { PARTY.applyUntil = Date.now() + 1500; v.play().catch(() => {}); }
  else if (plan.play === false) { PARTY.applyUntil = Date.now() + 1500; v.pause(); }
  if (plan.seekTo != null) { PARTY.ourSeeks++; PARTY.lastSeekAt = now; PARTY.waitingSeek = true; PARTY.forceNext = false; v.currentTime = plan.seekTo / 1000; }
  if (Math.abs(v.playbackRate - plan.speed) > .001) v.playbackRate = plan.speed;
  pStatus();
}
PARTY.ourSeeks = 0;
function pLocal(kind) {
  if (!PARTY.code) return;
  if (kind === 'seek' && PARTY.ourSeeks > 0) { PARTY.ourSeeks--; return; }   // one of our own catch-up jumps finished
  if (kind !== 'seek' && Date.now() < PARTY.applyUntil) return;
  if (!isCtl() && PLAYER.v && PLAYER.v.readyState < 3 && kind !== 'seek') return;
  if (isCtl()) {
    // pressing play (not a jump) counts down on every screen first
    if (kind !== 'seek' && PARTY.rules.countdown && PLAYER.v && !PLAYER.v.paused && PARTY.remote && !PARTY.remote.playing && !PARTY.countdownEnd) return pCountdown();
    PARTY.autoPaused = false;
    return pPublish(kind === 'seek');
  }
  // anyone can pause and skip: what you did goes to the one in control, who plays it for everyone
  if (PARTY.rules.who === 'anyone' && PLAYER.v) return pCast('steer', { from: PARTY.id, playing: !PLAYER.v.paused, pos: Math.round(PLAYER.v.currentTime * 1000), seek: kind === 'seek' });
  if (PARTY.remote) { PARTY.detached = true; pRender(); } }

async function pOpenTitle(t) {
  if (isCtl() || PARTY.opening === pKey(t)) return;
  PARTY.opening = pKey(t);
  try {
    const d = await api.details(t.type, t.tmdbId).catch(() => null), imdb = t.imdbId || d?.imdb_id;
    const streams = imdb ? await getStreams(t.type, imdb, t.season ?? undefined, t.episode ?? undefined).catch(() => []) : [];
    const pick = streams.find(s => s.addon === t.addon) || streams[0];
    if (pKey(PARTY.title) !== pKey(t) || !PARTY.code) return;
    const base = { title: t.title, subtitle: t.subtitle, type: t.type, id: t.tmdbId, imdb, season: t.season ?? undefined, episode: t.episode ?? undefined, poster: t.poster, backdrop: t.backdrop };
    const req = pick ? Object.assign(base, { url: pick.url, addon: pick.addon }) : t.url ? Object.assign(base, { url: t.url, addon: t.addon }) : null;
    if (!req) return toast('None of your add-ons has this title — ask the host to share their stream');
    req.start = pExpected();
    PLAYER.req = req;
    PARTY.applyUntil = Date.now() + 8000;   // the player's own start-up play/seek is not "you paused"
    if (location.hash !== '#/play') location.hash = '#/play';
    openPlayer();
  } finally { PARTY.opening = null; }
}

// ---- party UI (player overlay + sheet + floating reactions)
function pFloat(emoji, name) {
  const host = PLAYER.el || document.body;
  const f = document.createElement('div'); f.className = 'p-react';
  f.style.setProperty('--x', (Math.random() * 60 - 30) + 'px');
  f.innerHTML = `<span>${esc(String(emoji || '').slice(0, 8))}</span><small>${esc(name || '')}</small>`;
  host.appendChild(f); setTimeout(() => f.remove(), 2700);
}
function pRender() {
  // badge on the player's party button
  const b = $('#pparty'); if (b) b.dataset.badge = PARTY.code ? (PARTY.unread || PARTY.members.length || '') : '';
  const el = PLAYER.el;
  let ov = $('#pov');
  if (!el || !PARTY.code) { ov?.remove(); pPill(); return; }
  if (!ov) { ov = document.createElement('div'); ov.id = 'pov'; ov.className = 'p-ov'; el.appendChild(ov); }
  const recent = PARTY.chat.filter(c => Date.now() - c.at < 8000).slice(-3);
  ov.innerHTML = `<div class="p-who"><i class="${PARTY.connected ? 'on' : ''}"></i>🎉 ${esc(PARTY.code)} · ${PARTY.members.length}${PARTY.controllerId ? ` <small>🎮 ${esc(isCtl() ? T('you') : pName(PARTY.controllerId))}</small>` : ''}</div>
    <div class="p-chat">${recent.map(c => `<div><b>${esc(c.mine ? T('You') : c.name)}</b> ${esc(c.text)}</div>`).join('')}</div>
    ${PARTY.detached && !isCtl() ? `<button class="p-sync" id="psync">${ic('sync')}${T('Back in sync with the party')}</button>` : ''}
    ${isHost() && PARTY.requests.length ? `<div class="p-ask">🎮 ${esc(PARTY.requests[PARTY.requests.length - 1].name)} ${T('asks for control')} <button id="pallow">${T('Allow')}</button></div>` : ''}
    ${TALK.who ? `<div class="p-talking">${ic('mic')}${esc(TALK.who)} · ${T('talking')}</div>` : ''}
    ${PARTY.countdownEnd ? `<div class="p-count"><b>${Math.max(1, Math.ceil((PARTY.countdownEnd - performance.now()) / 1000))}</b></div>` : ''}
    ${!window.LumioTV && navigator.mediaDevices?.getUserMedia ? `<button class="p-talk ${TALK.rec ? 'on' : ''}" id="ptalk">${ic('mic')}${T(TALK.rec ? 'Talking… let go to send' : 'Hold to talk')}</button>` : ''}`;
  const tb = $('#ptalk', ov);
  if (tb) { tb.onpointerdown = e => { e.stopPropagation(); e.preventDefault(); addEventListener('pointerup', talkStop, { once: true }); addEventListener('pointercancel', talkStop, { once: true }); talkStart(); }; tb.onclick = e => e.stopPropagation(); }
  $('#psync', ov)?.addEventListener('click', e => { e.stopPropagation(); PARTY.detached = false; pSync(); pRender(); });
  $('#pallow', ov)?.addEventListener('click', e => { e.stopPropagation(); partyGive(PARTY.requests[PARTY.requests.length - 1].id); });
  if (PARTY.countdownEnd) setTimeout(pRender, 250);
  pMarks(); pPill();
}
setInterval(() => { if (PARTY.code && PLAYER.el) pRender(); }, 2000);   // let chat bubbles fade
function pPill() {
  let pill = $('#ppill');
  if (!PARTY.code || PLAYER.el) { pill?.remove(); return; }
  if (!pill) { pill = document.createElement('div'); pill.id = 'ppill'; pill.className = 'party-pill'; document.body.appendChild(pill); }
  pill.innerHTML = `🎉 ${T('Watch party')} ${esc(PARTY.code)} · ${PARTY.members.length}<button id="ppopen">${T('Open')}</button><button id="ppx" aria-label="${T('Leave party')}">✕</button>`;
  $('#ppopen', pill).onclick = () => PARTY.title ? pOpenTitle(PARTY.title) : toast('Waiting for the host to start playing…');
  $('#ppx', pill).onclick = () => partyLeave();
}
function pSheetRefresh() { if ($('.sheet.party')) partySheet(); }
let P_TAB = 0;
const P_SEAT = ['#2EC4B6', '#F29E4C', '#6C8CFF', '#E0569B', '#9B7BFF', '#34D399'];
const pSeatColor = id => P_SEAT[[...String(id)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 0) % P_SEAT.length];
/** The party's options: who can pause and skip, wait for everyone, 3-2-1, the backup stream (the host's), dipping the film (yours). [defaults]: Settings → Watch party. */
function pOptionsHTML(defaults) {
  const host = !defaults && isHost(), can = defaults || host;
  const who = defaults ? S.partyWho || 'ask' : PARTY.rules.who, wait = defaults ? S.partyWait !== false : PARTY.rules.wait, count = defaults ? S.partyCountdown !== false : PARTY.rules.countdown;
  const share = defaults ? S.partyShare === true : PARTY.shareStream, dip = S.partyDip !== false;
  const row = (id, t, sub, on, ok) => `<div class="po-row ${ok ? '' : 'off'}"><div><b>${T(t)}</b><small>${T(sub)}</small></div><button class="switch amber ${on ? 'on' : ''}" data-po="${id}" role="switch" aria-checked="${on}" ${ok ? '' : 'disabled'}><i></i></button></div>`;
  return `<div class="po">${can ? '' : `<small class="dim">${T('The host sets these.')}</small>`}<small class="po-lab">${T('Who can pause and skip')}</small>
    <div class="po-seg">${[['me', 'Only me'], ['ask', 'Ask me'], ['anyone', 'Anyone']].map(([k, l]) => `<button class="${who === k ? 'on' : ''}" data-who="${k}" ${can ? '' : 'disabled'}>${T(l)}</button>`).join('')}</div>
    ${row('wait', 'Wait for everyone', 'Pauses when someone falls behind, plays when all are back', wait, can)}${row('count', '3, 2, 1 when we start', 'A countdown on every screen before play', count, can)}
    ${row('share', 'Share my stream as a backup', "For friends whose add-ons can't find this title. The link can use your account, so only with people you trust.", share, can)}${row('dip', 'Dip the film when someone talks', 'Their voice comes through clearly', dip, true)}</div>`;
}
function pOptionsWire(root, defaults, redraw) {
  root.querySelectorAll('[data-who]').forEach(b => b.onclick = () => { if (defaults) { S.partyWho = b.dataset.who; saveSettings(); } else pSetRules({ who: b.dataset.who }); redraw(); $(`[data-who="${b.dataset.who}"]`)?.focus(); });
  root.querySelectorAll('[data-po]').forEach(b => b.onclick = () => {
    const k = b.dataset.po, on = !b.classList.contains('on');
    if (k === 'dip') { S.partyDip = on; saveSettings(); }
    else if (defaults) { S[{ wait: 'partyWait', count: 'partyCountdown', share: 'partyShare' }[k]] = on; saveSettings(); }
    else if (k === 'share') { PARTY.shareStream = on; pPublish(); }
    else pSetRules(k === 'wait' ? { wait: on } : { countdown: on });
    redraw(); $(`[data-po="${k}"]`)?.focus();
  });
}
/**
 * The watch party, laid out around the people: the code strip (code, QR, Invite), seats (a crown on the host, a remote on
 * whoever's in control, their device, a green ring while they talk, "catching up"), whether everyone's in sync (and Wait
 * for everyone), reactions, talk and chat. Phones: Chat / People / Options tabs; TV and wide screens: one column.
 */
function partySheet() {
  const r = PLAYER.req, can = r && r.id && r.type && !r.local && !r.live, tv = document.documentElement.classList.contains('tv'), col = tv || innerWidth >= 900;
  PARTY.unread = 0;
  const keep = document.activeElement?.closest?.('.sheet.party') ? (document.activeElement.id ? '#' + document.activeElement.id : null) : null;
  const dev = d => d === 'tv' ? 'livetv' : d === 'web' ? 'lang' : 'phone';
  const qr = () => window.qrcode || (needLib('qr'), false) ? (() => { const q = qrcode(0, 'M'); q.addData(inviteUrl()); q.make(); return `<span class="pqr">${q.createSvgTag({ cellSize: 3, margin: 2, scalable: true })}</span>`; })() : '';
  const behind = Object.keys(PARTY.behind).map(pName);
  const seats = `<div class="p-seats">${PARTY.members.map(m => { const me = m.id === PARTY.id, talking = TALK.who === m.name || (me && TALK.rec), late = !!PARTY.behind[m.id];
    return `<button class="p-seat ${talking ? 'talk' : ''}" data-seat="${esc(m.id)}" ${isHost() && !me ? '' : 'tabindex="-1"'}><span class="ps-face" style="--c:${pSeatColor(m.id)}">${esc(me ? T('You').slice(0, 2).toUpperCase() : m.name.slice(0, 1).toUpperCase())}
      ${m.id === PARTY.hostId ? `<i class="ps-crown">${ic('crown')}</i>` : ''}${m.id === PARTY.controllerId ? `<i class="ps-remote">${ic('remote')}</i>` : ''}<i class="ps-dev">${ic(dev(m.device))}</i></span>
      <b>${esc(me ? T('You') : m.name)}</b><small class="${talking ? 'g' : late ? 'a' : ''}">${T(talking ? 'talking' : late ? 'catching up' : 'in sync')}</small></button>`; }).join('')}
    <button class="p-seat empty" id="pinv2"><span class="ps-face">${ic('plus')}</span><b>${T('Invite')}</b></button></div>`;
  const sync = `<div class="p-syncbar ${behind.length ? 'late' : ''}">${ic('sync')}<div><b>${esc(behind.length ? T('%s is catching up').replace('%s', behind.join(', ')) : T('Everyone in sync'))}</b><small>${T(PARTY.rules.wait ? 'The party waits when someone falls behind' : 'The party keeps playing if someone falls behind')}</small></div>
    <button class="${PARTY.rules.wait ? 'on' : ''}" id="pwait" ${isHost() ? '' : 'disabled'}>${T('Wait for everyone')}</button></div>`;
  const chat = `<div class="pchat-list">${PARTY.chat.map(c => `<div class="${c.mine ? 'me' : ''}"><b style="color:${c.mine ? '#FF5C9A' : pSeatColor(c.from)}">${esc(c.mine ? T('You') : c.name)}</b> <span>${esc(c.text)}</span></div>`).join('') || `<p class="dim">${T('Say hi 👋')}</p>`}</div>
    <div class="pquick">${QUICK_MSGS.map((m, i) => `<button data-q="${i}">${T(m)}</button>`).join('')}</div>`;
  const composer = `<form id="pmsg" class="p-compose">${REACTS.slice(0, 2).map(e => `<button type="button" data-re="${e}">${e}</button>`).join('')}<input class="field" id="pmt" placeholder="${T('Message')}" maxlength="300" autocomplete="off">
    ${!window.LumioTV && navigator.mediaDevices?.getUserMedia ? `<button type="button" class="p-mic ${TALK.rec ? 'on' : ''}" id="pmic" aria-label="${esc(T('Hold to talk'))}">${ic('mic')}</button>` : ''}<button class="p-send" aria-label="${esc(T('Send'))}">${ic('send')}</button></form>`;
  const talk = navigator.mediaDevices?.getUserMedia ? `<button class="p-talkhero ${TALK.rec ? 'on' : ''}" id="ptalkh"><span>${ic('mic')}</span><div><b>${T(TALK.rec ? 'Talking… let go to send' : tv ? 'Hold OK here to talk' : 'Hold to talk')}</b><small>${T('The film dips while someone talks')}</small></div></button>` : '';
  const people = `${PARTY.members.map(m => `<div class="pmem"><span class="av" style="background:${pSeatColor(m.id)}">${esc(m.name.slice(0, 1).toUpperCase())}</span><div><b>${esc(m.name)}${m.id === PARTY.id ? ` (${T('you')})` : ''}</b>
      <small>${m.id === PARTY.hostId ? `<em>${T('Host')}</em>` : ''} ${m.id === PARTY.controllerId ? `<em class="g">${T('In control')}</em>` : ''}</small></div>
      ${isHost() && m.id !== PARTY.id ? `<button data-give="${esc(m.id === PARTY.controllerId ? PARTY.id : m.id)}">${T(m.id === PARTY.controllerId ? 'Take back' : 'Give control')}</button>` : ''}</div>`).join('')}
    ${!isCtl() && PARTY.rules.who === 'ask' ? `<button class="btn outline" id="pask" ${PARTY.asked ? 'disabled' : ''}>${T(PARTY.asked ? 'Asked the host…' : 'Ask for control')}</button>` : ''}`;
  const body = !PARTY.code ? `<div class="pbody">
      <p class="dim">${T("Watch together in sync. Everyone plays from their own add-ons; the host can share their stream as a backup.")}</p>
      <button class="btn p-start" id="pcreate" ${can ? '' : 'disabled'}>${ic('group')}${T('Start a watch party')}</button>
      <b>${T('Join with a code')}</b><form id="pjoin" class="prow"><input class="field" id="pjc" placeholder="ABC123" maxlength="8" autocapitalize="characters" autocomplete="off"><button class="btn tonal">${T('Join')}</button></form></div>`
    : `<div class="pbody">
      <div class="p-head"><h3 class="p-title">${T('Watch party')}</h3><span class="ps-live ${PARTY.connected ? 'on' : ''}"><i></i>${esc((PARTY.connected ? T('Live') + ' · ' : '') + T('%d watching').replace('%d', PARTY.members.length))}</span></div>
      <div class="ps-code"><div><small>${T('Party code')}</small><b>${esc(PARTY.code.replace(/(.{3})/, '$1 '))}</b></div><button class="p-qrb" id="pqrb" aria-label="${esc(T('Show the QR'))}">${ic('qr')}</button>${tv ? '' : `<button class="p-inv" id="pshare">${ic('send')}${T('Invite')}</button>`}
        ${tv || PARTY.showQr ? `<div class="p-qrrow">${qr()}<small>${T('Scan with a phone\'s camera to join, or type the code in Lumio → Settings → Watch party.')}</small></div>` : ''}</div>
      ${seats}
      ${isHost() ? PARTY.requests.map(m => `<div class="preq">${esc(m.name)} ${T('asks for control')} <button data-give="${esc(m.id)}">${T('Allow')}</button></div>`).join('') : ''}
      ${sync}
      ${col ? `<div class="preacts">${REACTS.map(e => `<button data-re="${e}">${e}</button>`).join('')}</div>${talk}${chat}${tv ? '' : composer}<small class="po-lab">${T('Options')}</small>${pOptionsHTML(false)}<small class="po-lab">${T('People')}</small>${people}`
        : `<div class="p-tabs">${['Chat', 'People', 'Options'].map((l, k) => `<button class="${P_TAB === k ? 'on' : ''}" data-ptab="${k}">${T(l)}</button>`).join('')}</div>
          ${P_TAB === 0 ? chat + composer : P_TAB === 1 ? people : pOptionsHTML(false)}`}
      <button class="btn outline danger" id="pleave">${T('Leave party')}</button></div>`;
  const root = sheet('Watch party', [], body);
  const sh = $('.sheet', root); sh.classList.add('party'); if (PARTY.code) sh.querySelector('h3')?.classList.add('p-hide');
  const L = $('.pchat-list', root); if (L) L.scrollTop = L.scrollHeight;
  $('#pcreate', root)?.addEventListener('click', () => { partyCreate(); partySheet(); });
  $('#pjoin', root)?.addEventListener('submit', e => { e.preventDefault(); partyJoin($('#pjc', root).value); partySheet(); });
  const share = () => { const text = T('Join my Lumio watch party') + ': ' + PARTY.code; if (navigator.share) navigator.share({ title: 'Lumio', text, url: inviteUrl() }).catch(() => {}); else navigator.clipboard?.writeText(text + '\n' + inviteUrl()).then(() => toast('Link copied')); };
  $('#pshare', root)?.addEventListener('click', share); $('#pinv2', root)?.addEventListener('click', tv ? () => { PARTY.showQr = true; partySheet(); } : share);
  $('#pqrb', root)?.addEventListener('click', () => { PARTY.showQr = !PARTY.showQr; partySheet(); });
  root.querySelectorAll('[data-seat]').forEach(b => b.onclick = () => { const id = b.dataset.seat; if (isHost() && id !== PARTY.id) partyGive(id === PARTY.controllerId ? PARTY.id : id); });
  root.querySelectorAll('[data-ptab]').forEach(b => b.onclick = () => { P_TAB = +b.dataset.ptab; partySheet(); $(`[data-ptab="${P_TAB}"]`)?.focus(); });
  $('#pwait', root)?.addEventListener('click', () => pSetRules({ wait: !PARTY.rules.wait }));
  root.querySelectorAll('[data-re]').forEach(b => b.onclick = () => partyReact(b.dataset.re));
  root.querySelectorAll('[data-give]').forEach(b => b.onclick = () => partyGive(b.dataset.give));
  $('#pask', root)?.addEventListener('click', () => { PARTY.asked = true; pCast('ask', { from: PARTY.id, name: myName() }); partySheet(); });
  root.querySelectorAll('[data-q]').forEach(b => b.onclick = () => partyChat(T(QUICK_MSGS[+b.dataset.q])));
  $('#pmsg', root)?.addEventListener('submit', e => { e.preventDefault(); const i = $('#pmt', root); partyChat(i.value); i.value = ''; });
  const hold = el => { if (!el) return; el.onpointerdown = e => { e.preventDefault(); addEventListener('pointerup', talkStop, { once: true }); addEventListener('pointercancel', talkStop, { once: true }); talkStart(); };
    el.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); talkStart(); } }; el.onkeyup = e => { if (e.key === 'Enter' || e.key === ' ') talkStop(); }; };
  hold($('#pmic', root)); hold($('#ptalkh', root));
  pOptionsWire(root, false, partySheet);
  $('#pleave', root)?.addEventListener('click', () => { partyLeave(); closeSheet(); });
  if (keep) $(keep, root)?.focus();
}
/** Settings → Watch party: your live party, join with a code in big boxes, your diwaniya online now, how it works, your defaults. */
function partySettingsHTML() {
  const t = PARTY.title, online = (DW.circle || []).filter(f => f.online).slice(0, 6);
  return `<div class="pset">${PARTY.code ? `<div class="pset-live">${t && t.backdrop ? `<img src="${esc(IMG + 'w780' + t.backdrop)}" alt="">` : ''}<span class="pset-chip"><i></i>${T("You're in a party")}</span>
      <div class="pset-b"><b>${esc(t ? t.title + (t.season != null && t.episode != null ? ` · S${t.season} E${t.episode}` : '') : T('Waiting for the host to start playing…'))}</b><small class="dim">${esc(PARTY.members.map(m => m.id === PARTY.id ? T('You') : m.name).join(', ') + ' · ' + PARTY.code.replace(/(.{3})/, '$1 '))}</small>
      <div class="rx-row"><button class="btn p-start" id="pback">${ic('playC')}${T('Back to the party')}</button><button class="btn" id="pleave2">${T('Leave')}</button></div></div></div>`
    : `<div class="pset-join"><b>${T('Join with a code')}</b><form id="sjoin"><label class="pset-boxes">${Array.from({ length: 6 }, (_, i) => `<i data-box="${i}"></i>`).join('')}<input id="sjc" maxlength="6" autocapitalize="characters" autocomplete="off" inputmode="text" aria-label="${esc(T('Party code'))}"></label>
      <div class="rx-row"><button class="btn p-start" type="submit">${ic('playC')}${T('Join')}</button></div></form></div>`}
    ${online.length ? `<div class="nlab dw-lab" style="--t:#34D399"><i></i>${T('Your diwaniya, online now')}</div><div class="ngroup">${online.map((f, i) => `<button class="pset-f" data-pf="${i}">${dwFace(f.avatar, f.name, 42)}<span><b>${esc(f.name)}</b><small class="${f.party ? 'pk' : 'g'}">${esc(f.party ? T('In a party') + (f.now ? ' · ' + f.now.title : '') : f.now ? T('Online') + ' · ' + T('watching %s').replace('%s', f.now.title) : T('Online'))}</small></span><em>${T(f.party ? 'Join' : 'Invite')}</em></button>`).join('')}</div>` : ''}
    <div class="nlab dw-lab" style="--t:#FF5C9A"><i></i>${T('How a party works')}</div>
    <div class="pset-steps">${[['Press play on anything', 'Then the party button in the player.'], ['Send the card', 'WhatsApp, the code, or the QR on the TV.'], ['Everyone starts together', '3, 2, 1 on every screen, then you stay in sync.']].map(([a, b], i) => `<div><i>${i + 1}</i><span><b>${T(a)}</b><small class="dim">${T(b)}</small></span></div>`).join('')}</div>
    <div class="nlab dw-lab" style="--t:#FFB547"><i></i>${T('Your party defaults')}</div><div class="ngroup pset-def">${pOptionsHTML(true)}</div></div>`;
}
function partySettingsWire(root, redraw) {
  const online = (DW.circle || []).filter(f => f.online).slice(0, 6);
  const c = $('#sjc', root);
  if (c) { const paint = () => { c.value = c.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); root.querySelectorAll('[data-box]').forEach((b, i) => { b.textContent = c.value[i] || ''; b.classList.toggle('on', i === c.value.length); }); }; c.oninput = paint; paint(); }
  $('#sjoin', root)?.addEventListener('submit', e => { e.preventDefault(); location.hash = '#/party/' + c.value; });
  $('#pback', root)?.addEventListener('click', () => PARTY.title ? pOpenTitle(PARTY.title) : toast('Waiting for the host to start playing…'));
  $('#pleave2', root)?.addEventListener('click', () => { partyLeave(); redraw(); });
  root.querySelectorAll('[data-pf]').forEach(b => b.onclick = () => { const f = online[+b.dataset.pf];
    if (f.party) partyJoin(f.party); else if (PARTY.code) dwAct(async () => { await dwCall('POST', 'dw_messages', { receiver: f.user_id, kind: 'watch', party: PARTY.code }, 'return=minimal'); toast('Sent'); });
    else toast('Press play on something, then send them the party from here.'); });
  pOptionsWire(root, true, redraw);
}
/** "#/party/CODE" invite links (and the Settings join box). */
function partyView(code) {
  renderNav(null);
  if (code) partyJoin(code);
  view.innerHTML = `<div class="gutter" style="padding-top:calc(30px + var(--safe-t))"><h1 class="page-title" style="padding-top:0">🎉 ${T('Watch party')}</h1>
    <div class="card"><div class="set-row" style="display:block"><b>${PARTY.code ? T('Joining party') + ' ' + esc(PARTY.code) + '…' : T('Join with a code')}</b>
      <small>${T('Waiting for the host to start playing…')}</small>
      <form id="pjoin2" class="prow" style="padding-top:12px"><input class="field" id="pjc2" placeholder="ABC123" value="${esc(PARTY.code || '')}" maxlength="8" autocapitalize="characters"><button class="btn acc">${T('Join')}</button></form></div></div></div>`;
  $('#pjoin2').onsubmit = e => { e.preventDefault(); partyJoin($('#pjc2').value); partyView(); };
}

// ============================================================================ boot
CD = raw.get(cacheKey(), {}) || {};
if (SESSION) loadSyncState();
if (SESSION) { PROFILE_ID = raw.get('lumio.activeProfile.' + SESSION.uid, MAIN); if (!profiles().some(p => p.id === PROFILE_ID)) PROFILE_ID = MAIN; }
loadProfileData();
applyTheme(); applyLang();
playIntro();
if (location.hash === '#/play') history.replaceState(null, '', '#/home');
// an invite link (#/party/CODE, #/diwaniya/add/CODE) waits through sign-in and "Who's watching?"
let PENDING_LINK = (location.hash.match(/^#\/(party\/[A-Za-z0-9]{4,8}|diwaniya\/(add|room)\/[A-Za-z0-9]{4,9})$/) || [])[0] || null;
const DOC = (location.hash.match(/^#\/(privacy|terms)\/?$/) || [])[1];   // opened from a Privacy / Terms link
if (DOC) history.replaceState(null, '', location.pathname + '#/home');
const OAUTH = oauthReturn(), RECOVERY = OAUTH ? null : recoveryLink(), CONFIRMED = confirmLink();
if (OAUTH) oauthSignIn(OAUTH);                        // back from Google / Apple
else if (RECOVERY) newPasswordView(RECOVERY);         // opened from a "reset your password" email
else if (CONFIRMED) signInFromConfirm(CONFIRMED);     // opened from the "confirm your email" email
else if (location.hash.startsWith('#/tv')) tvLinkView();   // opened from the QR code on Lumio TV
else if (!SESSION) loginView();
else {
  profilesView();   // "Who's watching?" on every launch
  // Fetch the latest from the account (changes made on the phone app or another browser)
  refreshFromCloud();
}
if (DOC) docSheet(DOC);
/**
 * Startup animation: Nuqta's dots appear one by one and the white one switches on (same video as the apps, portrait or landscape to
 * fit the screen). Once per visit, only when opening the site normally; any key, click or tap skips it.
 * Browsers don't allow sound before you've touched the page, so it plays muted when they say no.
 */
function playIntro() {
  try {
    if (S.intro === false || sessionStorage.getItem('lumio.intro')) return;
    if (location.hash && !/^#\/?(home)?$/.test(location.hash)) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    sessionStorage.setItem('lumio.intro', '1');
  } catch { return; }
  let wide = innerWidth > innerHeight;
  const src = () => `intro-${wide ? 'landscape' : 'portrait'}.mp4?v=nuqta`;
  const box = document.createElement('div'); box.className = 'intro';
  box.innerHTML = `<video playsinline preload="auto" src="${src()}"></video>`;
  document.body.appendChild(box);
  const v = box.querySelector('video');
  let gone = false;
  // Turned the screen mid-animation → the version for the new shape, from the same moment (no zoomed-in middle)
  const turn = () => {
    if (gone || (innerWidth > innerHeight) === wide) return;
    wide = !wide; const at = v.currentTime;
    v.src = src(); v.addEventListener('loadedmetadata', () => { v.currentTime = at; v.play().catch(() => {}); }, { once: true });
  };
  addEventListener('resize', turn);
  const done = () => {
    if (gone) return; gone = true; v.pause();
    box.classList.add('out'); setTimeout(() => box.remove(), 340);
    removeEventListener('keydown', done, true); removeEventListener('resize', turn);
  };
  v.onended = done; v.onerror = done;
  box.addEventListener('pointerdown', done);
  addEventListener('keydown', done, true);
  setTimeout(done, 7000);
  v.muted = S.introSound === false;
  v.play().catch(() => { v.muted = true; v.play().catch(done); });
}

/** Download the latest and, if anything changed, apply it right away (colours, language, profiles, history…). */
async function refreshFromCloud() {
  const before = JSON.stringify(CD);
  try { await cloudPull(); } catch { return; }
  if (JSON.stringify(CD) !== before) applyCloudChanges(); else if (PAGE_OLD) showChanges();
}
const shownData = () => JSON.stringify([S, LIB, profiles(), PROFILE_ID, PROFILE_CHOSEN]);
function applyCloudChanges() {
  setTimeout(handoffOffer, 400);   // a place reached on another device just came in
  const was = shownData(), lang = S.lang;
  if (!profiles().some(p => p.id === PROFILE_ID)) { PROFILE_ID = MAIN; if (PROFILE_CHOSEN) PROFILE_CHOSEN = false; }
  loadProfileData(); applyTheme(); applyLang();
  if (shownData() !== was) showChanges(S.lang !== lang);   // (another profile's film moving on changes nothing here)
}
/** Draws the page again with the new data, unless you're part-way down it or typing: then it keeps its place, and shows the
 *  changes once you're back at its top or open any other page. */
function showChanges(now) {
  if (!PROFILE_CHOSEN) { WHO?.redraw(); return; }
  if (PLAYER.el || document.querySelector('.pop-bg, .sheet-bg, .welcome')) { PAGE_OLD = true; return; }
  if (!now && (scrollY > 60 || (document.activeElement && document.activeElement.matches('input, textarea')))) { PAGE_OLD = true; return; }
  route();
}
// While the site is open, check for changes from other devices every minute
setInterval(() => { if (SESSION && !document.hidden && !PLAYER.el) refreshFromCloud(); }, 30000);   // always in sync — no "Sync now"
document.addEventListener('visibilitychange', () => { if (document.hidden && SESSION) cloudPush().catch(() => { }); });   // leaving: upload right away
// Coming back to the tab after a while → pick up changes from other devices
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenAt = Date.now(); cloudPush(); return; }
  if (SESSION && Date.now() - hiddenAt > 15000 && !PLAYER.el) refreshFromCloud();
});
