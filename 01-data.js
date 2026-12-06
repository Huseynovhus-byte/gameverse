/* =====================================================
   01-data.js
   Qısa köməkçilər, qlobal vəziyyət, oyunlar, ikonlar,
   icmalar (communities)
   ===================================================== */

/* ---------- Qısa köməkçi funksiyalar ---------- */

// document.querySelector qısaltması
const $ = q => document.querySelector(q);

// HTML-i təhlükəsiz etmək (XSS qarşısı)
const E = s => String(s).replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

// Bu günün tarixi: "2026-12-06"
const today = () => new Date().toISOString().slice(0, 10);

// XP-dən səviyyə: hər 100 XP = 1 səviyyə
const LV = x => Math.floor(x / 100) + 1;

// Bacarıq səviyyələri və dillər
const SK = ['Beginner', 'Casual', 'Intermediate', 'Advanced', 'Expert'];
const LG = ['English', 'Azerbaijani', 'Turkish', 'Russian'];


/* ---------- Qlobal vəziyyət (state) ---------- */

let pend = null;          // paylaşıma əlavə olunan şəkil (gözləyən)
let db;                   // bütün verilənlər bazası (localStorage-də saxlanır)
let me = null;            // daxil olmuş istifadəçi
let view = 'home';        // hazırkı səhifə
let arg = null;           // səhifənin arqumenti (məs. oyun id-si)
let flt = {};             // filtrlər
let mode = 'in';          // giriş rejimi: in / up / fp / fp2
let landing = true;       // açılış səhifəsi göstərilir?


/* ---------- Oyunlar ---------- */
/*
  id  - qısa kod
  n   - ad
  g   - janr
  p   - platforma
  d   - təsvir
  pro - üstünlük
  con - çatışmazlıq
*/
const G = [
  { id: 'val',     n: 'Valorant',          g: 'Shooter',     p: 'PC',            d: '5v5 tactical shooter with agent abilities.',      pro: 'Deep tactics, great ranked',  con: 'Steep learning curve' },
  { id: 'elden',   n: 'Elden Ring',        g: 'Action RPG',  p: 'PC, Console',   d: 'Open-world souls-like from FromSoftware.',         pro: 'Huge world, co-op',           con: 'Punishing difficulty' },
  { id: 'mc',      n: 'Minecraft',         g: 'Sandbox',     p: 'All platforms', d: 'Build, mine and survive in endless worlds.',       pro: 'Endless creativity',          con: 'Slow start for some' },
  { id: 'rl',      n: 'Rocket League',     g: 'Sports',      p: 'PC, Console',   d: 'Soccer with rocket-powered cars.',                 pro: 'Easy to learn',               con: 'High skill ceiling' },
  { id: 'hades',   n: 'Hades II',          g: 'Roguelike',   p: 'PC',            d: 'Fast action roguelike through the underworld.',    pro: 'Superb combat and story',     con: 'Repetitive runs' },
  { id: 'apex',    n: 'Apex Legends',      g: 'Shooter',     p: 'PC, Console',   d: 'Squad-based battle royale with heroes.',           pro: 'Fluid movement',              con: 'Tough lobbies' },
  { id: 'stardew', n: 'Stardew Valley',    g: 'Farming sim', p: 'All platforms', d: 'Run a farm and befriend a village.',               pro: 'Relaxing, lots to do',        con: 'Slow pace' },
  { id: 'lol',     n: 'League of Legends', g: 'MOBA',        p: 'PC',            d: '5v5 strategy battles with 160+ champions.',        pro: 'Huge esports scene',          con: 'Long matches' }
];

// id-yə görə oyunu tapmaq
const gm = id => G.find(x => x.id === id);

// Hər oyun üçün [ikon adı, rəng]
const GI = {
  val:     ['target', '#ff3d81'],
  elden:   ['sword',  '#ffb800'],
  mc:      ['cube',   '#2dff7a'],
  rl:      ['car',    '#38bdf8'],
  hades:   ['flame',  '#ff6b35'],
  apex:    ['shield', '#ff3d81'],
  stardew: ['leaf',   '#2dff7a'],
  lol:     ['crown',  '#a78bfa']
};


/* ---------- SVG ikonlar ---------- */

const IC = {
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v5M12 18v5M1 12h5M18 12h5"/>',
  sword:  '<path d="M5 19L19 5M14 5h5v5M7 14l3 3M4 20l3-3"/>',
  cube:   '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
  ball:   '<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 5h-5L8 10z"/>',
  flame:  '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
  shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
  leaf:   '<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8"/>',
  crown:  '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
  car:    '<path d="M3 15v-3l2-5h14l2 5v3zM3 15v3h3v-3M18 15v3h3v-3"/><circle cx="8" cy="12" r="1"/><circle cx="16" cy="12" r="1"/>',
  ghost:  '<path d="M5 20V10a7 7 0 0 1 14 0v10l-3-2-2 2-2-2-2 2-2-2z"/><circle cx="9.5" cy="10" r="1"/><circle cx="14.5" cy="10" r="1"/>',
  bolt:   '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  star:   '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  paw:    '<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="17" cy="9" r="2"/><path d="M12 12c4 0 6 4 5 6s-3 1-5 1-4 1-5-1 1-6 5-6z"/>',
  mount:  '<path d="M2 20l7-12 4 7 3-4 6 9z"/>',
  bug:    '<ellipse cx="12" cy="14" rx="5" ry="6"/><path d="M12 8V5M7 12H3M17 12h4M8 18l-3 3M16 18l3 3M9 4l3 2 3-2"/>',
  globe:  '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c4 4 4 14 0 18M12 3c-4 4-4 14 0 18"/>',
  skull:  '<path d="M5 12a7 7 0 0 1 14 0v3h-3v4H8v-4H5z"/><circle cx="9.5" cy="12" r="1.3"/><circle cx="14.5" cy="12" r="1.3"/>',
  heart:  '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2 4.5 4.5 0 0 1 8 2c0 6-8 11-8 11z"/>',
  trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H3c0 4 2 5 4 5M17 6h4c0 4-2 5-4 5M12 14v4M8 21h8"/>'
};

// Sonradan əlavə olunan ikonlar
IC.chk = '<path d="M5 12.5l4.5 4.5L19 7"/>';

Object.assign(IC, {
  home:    '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  users:   '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.3c2.2.7 3.5 2.6 3.5 5.7"/>',
  search:  '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  msg:     '<path d="M21 12a8 8 0 0 1-11.6 7.1L3 20.5l1.4-5.1A8 8 0 1 1 21 12z"/>',
  pad:     '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5M4.5 12.5h5"/><circle cx="16" cy="11.5" r="1"/><circle cx="18.5" cy="14" r="1"/>',
  user:    '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  out:     '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  sun:     '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>'
});

// SVG ikon yaradır
const ic = (k, z = 22) =>
  `<svg viewBox="0 0 24 24" width="${z}" height="${z}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;

// Oyun ikonu (rəngli dairəvi qutu içində)
const gi = (id, s = '') =>
  `<span class="gi ${s}" style="--g:${GI[id][1]}">${ic(GI[id][0], s === 'l' ? 30 : 22)}</span>`;


/* ---------- Əlavə oyunlar ---------- */
/*
  Sıra: [id, ad, janr, platforma, təsvir, üstünlük, çatışmazlıq, ikon, rəng]
*/
[
  ['fn',     'Fortnite',                    'Battle royale', 'All platforms', 'Build, shoot and dance to be last squad standing.', 'Free, constant events',     'Skill gap for newcomers',  'bolt',   '#a78bfa'],
  ['cs',     'Counter-Strike 2',            'Shooter',       'PC',            'The classic 5v5 bomb-defusal shooter.',            'Pure competitive core',     'Cheaters in low ranks',    'target', '#ffb800'],
  ['dota',   'Dota 2',                      'MOBA',          'PC',            'Deep 5v5 strategy with 120+ heroes.',              'Huge skill ceiling',        'Very steep learning curve','shield', '#ff3d81'],
  ['gta',    'GTA V',                       'Open world',    'All platforms', 'Crime-filled open world with online mode.',        'Giant sandbox',             'Online can be chaotic',    'car',    '#ffb800'],
  ['mario',  'Super Mario Odyssey',         'Platformer',    'Switch',        'Hat-throwing 3D platforming adventure.',           'Pure joy, great levels',    'Fairly short',             'star',   '#ff3d81'],
  ['zelda',  'Zelda: Tears of the Kingdom', 'Adventure',     'Switch',        'Explore Hyrule and the skies above it.',           'Creative freedom',          'Weapons break',            'sword',  '#2dff7a'],
  ['wow',    'World of Warcraft',           'MMORPG',        'PC',            'The long-running fantasy MMO.',                    'Rich community, raids',     'Time commitment',          'crown',  '#38bdf8'],
  ['among',  'Among Us',                    'Party',         'All platforms', 'Find the impostor among your crew.',               'Perfect with friends',      'Needs a full lobby',       'ghost',  '#ff3d81'],
  ['fifa',   'EA Sports FC',                'Sports',        'All platforms', 'Football with online seasons.',                    'Great online play',         'Monetization',             'ball',   '#2dff7a'],
  ['f1',     'F1 24',                       'Racing',        'All platforms', 'Official Formula 1 racing game.',                  'Realistic handling',        'Steep for casuals',        'car',    '#ff3d81'],
  ['cod',    'Call of Duty: Warzone',       'Shooter',       'All platforms', 'Huge battle royale with fast gunplay.',            'Smooth and free',           'Cheaters, big patches',    'target', '#ffb800'],
  ['pal',    'Palworld',                    'Survival',      'PC, Xbox',      'Catch creatures and build a base.',                'Addictive loop',            'Rough edges',              'paw',    '#38bdf8'],
  ['cele',   'Celeste',                     'Platformer',    'All platforms', 'Climb a mountain in a tight indie platformer.',    'Moving story',              'Hard late levels',         'mount',  '#a78bfa'],
  ['hk',     'Hollow Knight',               'Metroidvania',  'All platforms', 'Explore a dark hand-drawn bug kingdom.',           'Superb atmosphere',         'Brutal bosses',            'bug',    '#38bdf8'],
  ['civ',    'Civilization VI',             'Strategy',      'PC, Console',   'Build an empire to stand the test of time.',       'One more turn',             'Slow late game',           'globe',  '#ffb800'],
  ['rdr',    'Red Dead Redemption 2',       'Open world',    'PC, Console',   'A sweeping Wild West story.',                      'Stunning world',            'Slow controls',            'skull',  '#ff6b35']
].forEach(a => {
  G.push({ id: a[0], n: a[1], g: a[2], p: a[3], d: a[4], pro: a[5], con: a[6] });
  GI[a[0]] = [a[7], a[8]];
});


/* ---------- İcmalar (Communities) ---------- */
/*
  Sıra: [id, ad, təsvir, ikon, rəng, üzv sayı, dil]
*/
const COM = [
  ['az',    'Azerbaijan Gamers',           'Local players, tournaments and meetups across Azerbaijan.', 'globe',  '#2dff7a', 1240, 'Azerbaijani'],
  ['fps',   'FPS Arena',                   'Aim tips, clips and ranked squads for shooter fans.',       'target', '#ff3d81',  980, 'English'],
  ['souls', 'Souls Club',                  'Boss strategies, builds and co-op summons.',                'sword',  '#ffb800',  760, 'English'],
  ['cozy',  'Cozy Corner',                 'Relaxing games, farms and good vibes.',                     'leaf',   '#38bdf8',  655, 'English'],
  ['esp',   'Esports Hub',                 'Pro scene news, brackets and watch parties.',               'trophy', '#a78bfa', 1120, 'English'],
  ['indie', 'Indie Gems',                  'Hidden indie games worth your time.',                       'star',   '#ff6b35',  430, 'English'],
  ['speed', 'Speedrunners',                'Routes, records and world-record chases.',                  'bolt',   '#2dff7a',  390, 'English'],
  ['race',  'Racing Garage',               'Sim racing, setups and lap times.',                         'car',    '#ff3d81',  520, 'English'],
  ['rpg',   'RPG Tavern',                  'Story, lore and long adventures.',                          'crown',  '#ffb800',  840, 'English'],
  ['strat', 'Strategy Minds',              'Grand strategy, 4X and tactics.',                           'shield', '#38bdf8',  360, 'English'],
  ['newb',  'Beginners Welcome',           'New to gaming? Ask anything here.',                         'heart',  '#a78bfa',  910, 'English'],
  ['retro', 'Retro Lounge',                'Classic consoles and nostalgia.',                           'ghost',  '#ff6b35',  300, 'English'],
  ['tr',    'Türkiye Oyuncuları',          'Türkiye’den oyuncular, ekip arayanlar ve turnuvalar.',      'globe',  '#e11d48',  610, 'Turkish'],
  ['ru',    'Русское игровое сообщество',  'Игроки, поиск команды и игровые обсуждения.',               'globe',  '#38bdf8',  540, 'Russian']
].map(a => ({
  id: a[0],
  n: a[1],
  d: a[2],
  i: a[3],
  c: a[4],
  b: a[5],        // başlanğıc üzv sayı
  language: a[6]
}));

// İcmanın dil etiketi (bayraqla)
const communityLanguageLabel = l => ({
  Azerbaijani: '🇦🇿 Azərbaycan dili',
  Turkish:     '🇹🇷 Türkçe',
  English:     '🇬🇧 English',
  Russian:     '🇷🇺 Русский'
}[l] || '🇬🇧 English');

// İcmada yazı qutusunun placeholder-i
const communityPlaceholder = l => ({
  Azerbaijani: 'Bu icmada Azərbaycan dilində paylaşım et...',
  Turkish:     'Bu toplulukta Türkçe paylaşım yap...',
  English:     'Write a post in English for this community...',
  Russian:     'Напишите публикацию на русском языке...'
}[l] || 'Write a post...');

// İcmanı id-yə görə tapmaq
const cm = id => COM.find(c => c.id === id);

// İcmanın üzv sayı = başlanğıc + qoşulan istifadəçilər
const mc = c => c.b + db.u.filter(u => (u.cm || []).includes(c.id)).length;


/* ---------- Oyun üçün avtomatik SVG örtük şəkli ---------- */

// Paylaşımlarda istifadə olunan kiçik şəkil
const art = g => 'data:image/svg+xml,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 200">
    <defs>
      <linearGradient id="a">
        <stop offset="0" stop-color="${GI[g][1]}"/>
        <stop offset="1" stop-color="#050806"/>
      </linearGradient>
    </defs>
    <rect width="480" height="200" fill="url(#a)"/>
    <g transform="translate(180 40) scale(5)" fill="none" stroke="#fff" stroke-opacity=".85" stroke-linecap="round" stroke-linejoin="round">${IC[GI[g][0]]}</g>
  </svg>`
);

// Oyun kartı üçün böyük örtük şəkli (keşlənir)
const _cv = {};
const cover = id => _cv[id] || (_cv[id] = (() => {
  const [k, c] = GI[id];
  const n = gm(id).n;

  return 'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${c}"/>
          <stop offset="1" stop-color="#0a0a0c"/>
        </linearGradient>
        <radialGradient id="b">
          <stop offset="0" stop-color="#fff" stop-opacity=".25"/>
          <stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="480" height="270" fill="url(#a)"/>
      <circle cx="380" cy="60" r="150" fill="url(#b)"/>
      <circle cx="60" cy="260" r="90" fill="#000" opacity=".22"/>
      <path d="M0 200L120 120l90 70 110-110 160 140V270H0z" fill="#000" opacity=".18"/>
      <g transform="translate(300 30) scale(7)" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</g>
      <text x="24" y="238" font-family="Inter,Arial,sans-serif" font-size="${n.length > 18 ? 20 : 30}" font-weight="800" fill="#fff">${E(n)}</text>
    </svg>`
  );
})());

// Yüklənən şəkli kiçildir (profil: 128x128 kvadrat, post: eni max 480)
function shrink(f, m, cb) {
  const r = new FileReader();

  r.onload = () => {
    const i = new Image();

    i.onload = () => {
      const c = document.createElement('canvas');
      const x = c.getContext('2d');

      if (m === 128) {
        // Mərkəzdən kvadrat kəsib 128x128 edir
        const k = Math.min(i.width, i.height);
        c.width = c.height = 128;
        x.drawImage(i, (i.width - k) / 2, (i.height - k) / 2, k, k, 0, 0, 128, 128);
      } else {
        // Sadəcə eni m-ə qədər kiçildir
        const z = Math.min(1, m / i.width);
        c.width = i.width * z;
        c.height = i.height * z;
        x.drawImage(i, 0, 0, c.width, c.height);
      }

      cb(c.toDataURL('image/jpeg', .75));
    };

    i.src = r.result;
  };

  r.readAsDataURL(f);
}
