/* =====================================================
   03-users.js
   İstifadəçi köməkçiləri, avatarlar, XP, nişanlar,
   giriş (enter), şifrə hash-i
   ===================================================== */

/* ---------- Kiçik köməkçilər ---------- */

// İstifadəçini adına görə tapmaq
const U = n => db.u.find(u => u.name === n);

// Addan rəng tonu (hue)
const hue = n => [...n].reduce((a, c) => a + c.charCodeAt(0) * 13, 0) % 360;

// Addan sabit rəqəm (hash) — avatar üçün
const hs = n => [...n].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

// "2 saat əvvəl" formatı
const ago = t => {
  const m = Math.floor((Date.now() - t) / 6e4);
  return m < 1    ? 'just now'
       : m < 60   ? m + 'm ago'
       : m < 1440 ? Math.floor(m / 60) + 'h ago'
       :            Math.floor(m / 1440) + 'd ago';
};

// Oyunun orta balı
const avg = id => {
  const v = Object.values(db.r[id] || {}).map(x => x.s);
  return v.length ? (v.reduce((a, b) => a + b) / v.length).toFixed(1) : '–';
};

// Oyunun rəy sayı
const cnt = id => Object.keys(db.r[id] || {}).length;

// Onlayn? (botlar həmişə onlayn, real istifadəçi isə yalnız özü)
const on = u => u.bot || u.name === me.name;

// <option> siyahısı (massivdən)
const opt = (a, s) => a.map(x => `<option ${x === s ? 'selected' : ''}>${x}</option>`).join('');

// <option> siyahısı (oyunlardan)
const gopt = s => G.map(x => `<option value="${x.id}" ${x.id === s ? 'selected' : ''}>${x.n}</option>`).join('');


/* ---------- Avatarlar ---------- */

// Köhnə sadə avatar (artıq istifadə olunmur, face2 istifadə olunur)
function face(n) {
  const h = hs(n);
  const p = a => a[h % a.length];
  const q = (a, k) => a[(h >>> k) % a.length];

  const sk = p(['#f1c9a5', '#e0ac7f', '#c68642', '#8d5524', '#ffdbb4']);
  const hr = q(['#1a1a1a', '#4a2c17', '#a0522d', '#e6c84f', '#c0392b', '#2d3a8c'], 3);
  const bg = q(['#14532d', '#be185d', '#b45309', '#0369a1', '#6d28d9', '#0f766e'], 6);
  const st = (h >>> 9) % 3;

  return `<svg viewBox="0 0 64 64">
    <rect width="64" height="64" fill="${bg}"/>
    <path d="M6 64c2-14 14-18 26-18s24 4 26 18z" fill="${['#111', '#2a2a2a', '#064e3b'][st]}"/>
    <rect x="27" y="38" width="10" height="9" fill="${sk}"/>
    <ellipse cx="32" cy="29" rx="12" ry="14" fill="${sk}"/>
    ${st === 1
      ? `<path d="M18 30c-2-18 10-22 14-22s16 4 14 22c-1-8-6-12-14-12s-13 4-14 12z" fill="${hr}"/>
         <rect x="17" y="28" width="5" height="16" rx="2" fill="${hr}"/>
         <rect x="42" y="28" width="5" height="16" rx="2" fill="${hr}"/>`
      : `<path d="M19 28c-1-12 6-18 13-18s14 6 13 18c-3-6-7-8-13-8s-10 2-13 8z" fill="${hr}"/>`}
    <circle cx="27" cy="30" r="1.7" fill="#111"/>
    <circle cx="37" cy="30" r="1.7" fill="#111"/>
    <path d="M27 36q5 4 10 0" stroke="#111" stroke-width="1.6" fill="none"/>
    <path d="M17 29a15 15 0 0 1 30 0" fill="none" stroke="#2dff7a" stroke-width="2.5"/>
    <rect x="14.5" y="27" width="5" height="9" rx="2" fill="#2dff7a"/>
    <rect x="44.5" y="27" width="5" height="9" rx="2" fill="#2dff7a"/>
    <path d="M17 36q0 6 10 8" stroke="#2dff7a" stroke-width="1.8" fill="none"/>
  </svg>`;
}

// Əsas avatar generatoru: addan asılı olaraq üz, saç, geyim və s. yaradır
function face2(n) {
  const h = hs(n);
  const r = (m, k = 0) => (h >>> k) % m;     // addan təsadüfi, amma sabit rəqəm

  const sk = ['#f6d5b8', '#e8b98f', '#d29a6b', '#b07a4f', '#8a5a3a', '#5e3b25'][r(6)];                      // dəri
  const hr = ['#15110e', '#2b1b12', '#4a2e1b', '#7a4a25', '#b9863f', '#d8b76a', '#8a8a8a', '#a33a1f'][r(8, 3)]; // saç
  const bg = ['#1f3a2e', '#2b2f4a', '#4a2b3a', '#3a3a2b', '#16394a', '#3b2b4a'][r(6, 6)];                  // fon
  const cl = ['#1f2937', '#0f3d2e', '#7f1d1d', '#334155', '#3f3f46', '#1e3a8a'][r(6, 9)];                  // geyim
  const st = r(6, 12);                                                                                      // saç stili
  const bd = r(5, 15) === 0 && st !== 3 && st !== 4;                                                        // saqqal?
  const gl = r(4, 18) === 0;                                                                                // eynək?
  const hp = r(3, 20) === 0;                                                                                // qulaqlıq?
  const ir = ['#3b2a1a', '#2e5d3b', '#2d5a7a', '#5a4a2a'][r(4, 22)];                                        // göz rəngi
  const id = 'b' + h;

  const hd = 'M48 18c-13 0-19 9-19 23 0 15 8 25 19 25s19-10 19-25c0-14-6-23-19-23z';   // baş forması

  // Saç stilləri (st-ə görə)
  const F = [
    'M29 41C27 24 36 15 48 15s21 9 19 26c-2-7-4-11-9-13-9 4-21 4-30 0-5 2-7 6-9 13z',
    'M29 42C26 22 38 13 52 16c9 2 15 12 15 26-2-8-6-12-12-14-8 3-18 2-26-2-3 3-4 8-4 16z',
    '',
    'M29 44C25 22 38 13 48 13s23 9 19 31c-1-10-6-17-12-19-7 4-17 4-25 0-4 3-5 10-5 19z',
    'M29 42C26 22 38 13 52 16c9 2 15 12 15 26-2-8-6-12-12-14-8 3-18 2-26-2-3 3-4 8-4 16z',
    'M30 38c-1-14 7-21 18-21s19 7 18 21c-4-6-9-9-18-9s-14 3-18 9z'
  ][st];

  return `<svg viewBox="0 0 96 96">
    <defs>
      <radialGradient id="${id}" cx=".5" cy=".3" r=".9">
        <stop offset="0" stop-color="${bg}"/>
        <stop offset="1" stop-color="#0a0a0a"/>
      </radialGradient>
      <radialGradient id="sh" cx=".5" cy=".45" r=".6">
        <stop offset=".6" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity=".3"/>
      </radialGradient>
    </defs>

    <rect width="96" height="96" fill="url(#${id})"/>

    ${st === 3 ? `<path d="M26 40c-4 24 0 40 6 44h32c6-4 10-20 6-44z" fill="${hr}"/>` : ''}

    <!-- Çiyinlər / geyim -->
    <path d="M8 96c0-18 14-26 28-28h24c14 2 28 10 28 28z" fill="${cl}"/>

    <!-- Boyun -->
    <path d="M40 56h16v14c-4 4-12 4-16 0z" fill="${sk}"/>
    <path d="M40 62h16v4c-5 3-11 3-16 0z" fill="#000" opacity=".2"/>

    <!-- Qulaqlar -->
    <ellipse cx="29" cy="44" rx="3" ry="5" fill="${sk}"/>
    <ellipse cx="67" cy="44" rx="3" ry="5" fill="${sk}"/>

    <!-- Baş -->
    <path d="${hd}" fill="${sk}"/>
    <path d="${hd}" fill="url(#sh)"/>

    <!-- Saç -->
    ${st === 2
      ? `<g fill="${hr}">
           <circle cx="36" cy="26" r="9"/>
           <circle cx="48" cy="21" r="10"/>
           <circle cx="60" cy="26" r="9"/>
           <circle cx="30" cy="36" r="6"/>
           <circle cx="66" cy="36" r="6"/>
         </g>`
      : `<path d="${F}" fill="${hr}"/>`}
    ${st === 4 ? `<circle cx="48" cy="12" r="7" fill="${hr}"/>` : ''}

    <!-- Qaşlar -->
    <path d="M34 37q5-3 10-1M52 36q5-2 10 1" stroke="${hr}" stroke-width="2" fill="none" stroke-linecap="round"/>

    <!-- Gözlər -->
    <ellipse cx="39" cy="42" rx="4" ry="2.6" fill="#fff"/>
    <ellipse cx="57" cy="42" rx="4" ry="2.6" fill="#fff"/>
    <circle cx="39.5" cy="42" r="2.1" fill="${ir}"/>
    <circle cx="57.5" cy="42" r="2.1" fill="${ir}"/>
    <circle cx="39.5" cy="42" r="1" fill="#000"/>
    <circle cx="57.5" cy="42" r="1" fill="#000"/>
    <circle cx="40.2" cy="41.2" r=".6" fill="#fff"/>
    <circle cx="58.2" cy="41.2" r=".6" fill="#fff"/>
    <path d="M35 40q4-3 8 0M53 40q4-3 8 0" stroke="#000" stroke-opacity=".35" fill="none"/>

    <!-- Burun və yanaqlar -->
    <path d="M48 44c-1 5-3 8-3 10 2 2 8 2 6 0 0-2-2-5-3-10z" fill="#000" opacity=".1"/>
    <circle cx="36" cy="52" r="4" fill="#e11d48" opacity=".08"/>
    <circle cx="60" cy="52" r="4" fill="#e11d48" opacity=".08"/>

    <!-- Saqqal -->
    ${bd ? `<path d="M30 48c0 16 8 22 18 22s18-6 18-22c-4 6-8 8-18 8s-14-2-18-8z" fill="${hr}" opacity=".85"/>` : ''}

    <!-- Ağız -->
    <path d="M42 58q6-3 12 0q-6 5-12 0z" fill="${bd ? '#7a3a38' : '#b5524f'}"/>

    <!-- Eynək -->
    ${gl ? `<g fill="none" stroke="#111" stroke-width="1.4">
              <rect x="32" y="38" width="14" height="10" rx="4"/>
              <rect x="50" y="38" width="14" height="10" rx="4"/>
              <path d="M46 42h4"/>
            </g>` : ''}

    <!-- Qulaqlıq -->
    ${hp ? `<path d="M27 42a21 21 0 0 1 42 0" fill="none" stroke="#2a2a2e" stroke-width="3"/>
            <rect x="24" y="40" width="6" height="12" rx="3" fill="#2a2a2e"/>
            <rect x="66" y="40" width="6" height="12" rx="3" fill="#2a2a2e"/>
            <path d="M27 52q0 8 10 10" stroke="#34d399" stroke-width="1.8" fill="none"/>` : ''}
  </svg>`;
}

// Avatar elementi: yüklənmiş şəkil varsa onu, yoxsa yaradılmış üzü göstərir
const av = (n, s = '') => {
  const u = db && db.u.find(x => x.name === n);
  return `<span class="av ${s}">${u && u.ph ? `<img src="${u.ph}" alt="">` : face2(n)}</span>`;
};


/* ---------- Gündəlik tapşırıqlar və XP ---------- */

// Bu günün tapşırıq vəziyyəti (yeni gündə sıfırlanır)
function D() {
  if (me.day.d !== today()) {
    me.day = { d: today(), p: 0, l: 0, r: 0 };   // p=post, l=like, r=rating
  }
  return me.day;
}

// XP əlavə edir; səviyyə artarsa və ya 3 tapşırıq bitərsə bildiriş göstərir
function xp(n) {
  const a = LV(me.xp);
  me.xp += n;

  if (LV(me.xp) > a) toast('Level up! You’re level ' + LV(me.xp));

  const d = D();
  if (d.p && d.l >= 3 && d.r && !d.b) {
    d.b = 1;
    me.xp += 20;
    toast('Daily challenges done: +20 XP');
  }

  save();
}

// Nişanlar: [ad, qazanılıb?]
function badges(u) {
  const P = db.p.filter(p => p.u === u.name).length;
  const Q = db.q.filter(q => q.u === u.name).length;
  const T = Object.values(db.r).filter(o => o[u.name]).length;

  return [
    ['First post',   P >= 1],
    ['Critic',       T >= 3],
    ['Squad up',     Q >= 1],
    ['Social',       u.fol.length >= 3],
    ['Level 5',      LV(u.xp) >= 5],
    ['3-day streak', u.streak >= 3]
  ];
}


/* ---------- Şifrə hash-i və giriş ---------- */

// SHA-256 ilə şifrə + duz (salt) hash edir
async function H(p, s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s + p));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

// İstifadəçini daxil edir: seriyanı (streak) yeniləyir, +5 XP verir
function enter(u) {
  me = u;
  u.cm = u.cm || [];

  const t = today();

  if (u.last !== t) {
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);   // dünən
    u.streak = u.last === y ? u.streak + 1 : 1;
    u.last = t;
    u.xp += 5;
  }

  try {
    localStorage.setItem('gv_s', u.name);   // sessiyanı xatırla
  } catch (e) {}

  save();
  view = 'home';
  arg = null;
  R();
}
