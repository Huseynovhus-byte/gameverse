/* =====================================================
   05-landing-auth.js
   Açılış səhifəsi (landing), giriş / qeydiyyat səhifəsi,
   şifrə bərpası, GSAP animasiyaları
   ===================================================== */

/* ---------- Açılış səhifəsi ---------- */

function landV() {
  // Xüsusiyyət kartları: [başlıq, təsvir, ikon, rəng]
  const F = [
    ['Find players', 'Team up with players who share your games, skill level and language.', 'users',  '#34d399'],
    ['Rate & review','Score the games you play and read what the community thinks.',         'star',   '#fbbf24'],
    ['Communities',  'Join communities around your favorite games and post to the feed.',    'msg',    '#22d3ee'],
    ['Leaderboard',  'Earn XP, complete daily challenges and climb the ranks.',              'bolt',   '#f43f5e']
  ];

  return `
  <div class="land">
    <div class="blob b1"></div>
    <div class="blob b2"></div>
    <div class="prog"></div>

    <nav class="lt">
      <span class="logo"><span class="lg">${ic('bolt', 16)}</span>Gameverse</span>
      <button class="btn" id="mag" data-a="start" data-v="in">Log in</button>
    </nav>

    <section class="hero">
      <div class="gis">${['val', 'elden', 'mc', 'rl', 'hades', 'stardew'].map(i => gi(i)).join('')}</div>
      <h1 id="h1">The home for <span>gamers</span></h1>
      <p>Find your squad, rate what you play and climb the leaderboard.</p>
    </section>

    <!-- Hərəkət edən oyun adları lenti -->
    <div class="mq">
      <div class="mqt">${[...G, ...G].map(g => `<span>${E(g.n)}</span>`).join('')}</div>
    </div>

    <section class="stats">
      <div><b data-n="100">0</b><small>Games</small></div>
      <div><b data-n="50">0</b><small>Communities</small></div>
      <div><b data-n="1000">0</b><small>Players</small></div>
    </section>

    <section class="feat">
      ${F.map(f => `
        <div class="card">
          <span class="gi" style="--g:${f[3]}">${ic(f[2])}</span>
          <h3>${f[0]}</h3>
          <p>${f[1]}</p>
        </div>`).join('')}
    </section>
  </div>`;
}

let landCtx = null;   // GSAP konteksti (təmizləmək üçün)

// Açılış səhifəsinin animasiyaları (GSAP + ScrollTrigger)
function initLand() {
  if (landCtx) {
    landCtx.revert();
    landCtx = null;
  }

  // GSAP yoxdursa və ya istifadəçi animasiyanı istəmirsə — çıx
  if (!window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);

  const h = $('#h1');
  if (!h) return;

  // Başlığı sözlərə bölür (hər söz ayrıca animasiya olunur)
  const split = n => {
    [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();

        c.nodeValue.split(/(\s+)/).forEach(t => {
          if (!t) return;

          if (/^\s+$/.test(t)) {
            f.append(' ');
            return;
          }

          const w = document.createElement('span');
          w.className = 'w' + (n.tagName === 'SPAN' ? ' g' : '');

          const i = document.createElement('i');
          i.textContent = t;

          w.append(i);
          f.append(w);
        });

        c.replaceWith(f);
      } else {
        split(c);
      }
    });
  };

  split(h);

  landCtx = gsap.context(() => {

    /* --- Giriş animasiyası --- */
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.from('.lt',       { y: -40, opacity: 0, duration: .8 })
      .from('.gis .gi',  { scale: 0, rotation: -90, opacity: 0, duration: .8, stagger: .08, ease: 'back.out(2)' }, '-=.5')
      .from('#h1 .w>i',  { yPercent: 115, rotation: 6, duration: 1.1, stagger: .09 }, '-=.5')
      .from('.hero p',   { y: 30, opacity: 0, duration: .9 }, '-=.6')
      .from('.mq',       { opacity: 0, y: 30, duration: .8 }, '-=.4');

    // İkonlar yuxarı-aşağı yellənir
    gsap.to('.gis .gi', {
      y: -9, duration: 1.6, ease: 'sine.inOut',
      yoyo: true, repeat: -1,
      stagger: { each: .2, from: 'random' }
    });

    /* --- Scroll animasiyaları --- */

    // Yuxarıdakı irəliləmə zolağı
    gsap.to('.prog', {
      scaleX: 1, ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: .3 }
    });

    // Hero scroll-da yuxarı çıxıb solur
    gsap.to('.hero', {
      yPercent: -12, opacity: .2, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    // Oyun adları lenti sonsuz hərəkət edir
    const tw = gsap.to('.mqt', { xPercent: -50, ease: 'none', duration: 28, repeat: -1 });

    // Scroll sürətinə görə lent sürətlənir və əyilir
    ScrollTrigger.create({
      onUpdate: s => {
        const v = Math.min(Math.abs(s.getVelocity()) / 250, 6);

        gsap.to(tw, {
          timeScale: 1 + v,
          duration: .2,
          overwrite: true,
          onComplete: () => gsap.to(tw, { timeScale: 1, duration: 1.2 })
        });

        gsap.to('.mqt', {
          skewX: Math.max(-12, Math.min(12, -s.getVelocity() / 180)),
          duration: .3,
          overwrite: 'auto'
        });
      }
    });

    // Statistika rəqəmləri 0-dan sayır
    document.querySelectorAll('.stats b').forEach(b => {
      const o = { v: 0 };
      const n = +b.dataset.n;

      gsap.to(o, {
        v: n,
        duration: 2,
        ease: 'power2.out',
        snap: { v: 1 },
        onUpdate: () => b.textContent = o.v + '+',
        scrollTrigger: { trigger: b, start: 'top 90%', once: true }
      });
    });

    gsap.from('.stats>div', {
      y: 50, opacity: 0, duration: .9, stagger: .12, ease: 'power3.out',
      scrollTrigger: { trigger: '.stats', start: 'top 88%' }
    });

    gsap.from('.feat .card', {
      y: 80, opacity: 0, rotationX: -18, transformPerspective: 800,
      duration: 1, stagger: .14, ease: 'power3.out',
      scrollTrigger: { trigger: '.feat', start: 'top 88%' }
    });

    // Kartlar siçanın hərəkətinə görə 3D əyilir
    document.querySelectorAll('.feat .card').forEach(c => {
      const rx = gsap.quickTo(c, 'rotationX', { duration: .4 });
      const ry = gsap.quickTo(c, 'rotationY', { duration: .4 });

      c.addEventListener('mousemove', e => {
        const r = c.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - .5) * 14);
        rx(-((e.clientY - r.top) / r.height - .5) * 14);
      });

      c.addEventListener('mouseleave', () => {
        rx(0);
        ry(0);
      });

      gsap.set(c, { transformPerspective: 800 });
    });

    // "Log in" düyməsi maqnit kimi siçana yaxınlaşır
    const m = $('#mag');
    const mx = gsap.quickTo(m, 'x', { duration: .5, ease: 'power3' });
    const my = gsap.quickTo(m, 'y', { duration: .5, ease: 'power3' });

    m.addEventListener('mousemove', e => {
      const r = m.getBoundingClientRect();
      mx((e.clientX - r.left - r.width / 2) * .35);
      my((e.clientY - r.top - r.height / 2) * .35);
    });

    m.addEventListener('mouseleave', () => {
      mx(0);
      my(0);
    });

    // Arxa fon "blob"-ları siçanla paralaks hərəkət edir
    const b1  = gsap.quickTo('.b1', 'x', { duration: 1.2 });
    const b1y = gsap.quickTo('.b1', 'y', { duration: 1.2 });
    const b2  = gsap.quickTo('.b2', 'x', { duration: 1.6 });
    const b2y = gsap.quickTo('.b2', 'y', { duration: 1.6 });

    const mv = e => {
      const x = e.clientX / innerWidth - .5;
      const y = e.clientY / innerHeight - .5;
      b1(-x * 120);
      b1y(-y * 120);
      b2(x * 160);
      b2y(y * 160);
    };

    addEventListener('mousemove', mv);

    // Təmizləmə funksiyası
    return () => removeEventListener('mousemove', mv);
  });
}


/* ---------- Giriş / qeydiyyat səhifəsi ---------- */

const AUTH_ICONS = ['val', 'elden', 'mc', 'rl', 'hades', 'stardew'];

let authCtx = null;     // auth animasiya konteksti
let authSeen = false;   // giriş animasiyası artıq göstərilib?
let fpS = null;         // şifrə bərpası vəziyyəti (state)

function authV() {
  const fp = mode === 'fp' || mode === 'fp2';   // şifrə bərpası rejimindədir?

  return `
  <div class="auth">
    <button class="back" data-a="${fp ? 'tab' : 'landing'}" data-v="in">← Back</button>

    <!-- Fırlanan loqo -->
    <div class="alogo">
      <div class="orb">
        <span class="ring r1"></span>
        <span class="ring r2"></span>
        <span class="orbit">
          ${AUTH_ICONS.map((i, k) => `<span class="o" style="--a:${k * 60}deg">${gi(i)}</span>`).join('')}
        </span>
        <span class="mark">${ic('bolt', 38)}</span>
      </div>
      <h1 class="wm" aria-label="Gameverse">Gameverse</h1>
    </div>

    <!-- Giriş / Qeydiyyat tabları -->
    ${fp ? '' : `
      <div class="tabs">
        <button class="btn ${mode === 'in' ? '' : 'ghost'}" data-a="tab" data-v="in">Log in</button>
        <button class="btn ${mode === 'up' ? '' : 'ghost'}" data-a="tab" data-v="up">Create account</button>
      </div>`}

    ${
      /* ----- Addım 1: e-poçt yaz ----- */
      mode === 'fp' ? `
        <form class="card" id="af">
          <h3>Forgot password</h3>
          <small>Enter your account email. We will send you a 6-digit code.</small>
          <input id="em" type="email" placeholder="Email" autocomplete="email" required style="margin-top:10px">
          <div class="err" id="err" role="alert"></div>
          <button class="btn" style="width:100%">Send code</button>
        </form>`

      /* ----- Addım 2: kodu və yeni şifrəni yaz ----- */
      : mode === 'fp2' ? `
        <form class="card" id="af">
          <h3>Enter the code</h3>
          <small>We sent a 6-digit code to ${E(fpS ? fpS.em : '')}. It is valid for 10 minutes.</small>
          <input id="cd" class="codein" inputmode="numeric" maxlength="6" placeholder="000000" autocomplete="one-time-code" required style="margin-top:10px">
          <input id="pw" type="password" placeholder="New password (6+ characters)" autocomplete="new-password" required>
          <input id="pw2" type="password" placeholder="Repeat password" autocomplete="new-password" required>
          <div class="err" id="err" role="alert"></div>
          <button class="btn" style="width:100%">Change password</button>
          <a class="fpl" data-a="fpResend" style="text-align:center;margin-top:10px">Resend code</a>
        </form>`

      /* ----- Adi giriş və ya qeydiyyat formu ----- */
      : `
        <form class="card" id="af">
          <input id="un" placeholder="Username (3–16 letters, numbers, _)" autocomplete="username" required>
          ${mode === 'up' ? '<input id="em" type="email" placeholder="Email" autocomplete="email" required>' : ''}
          <input id="pw" type="password" placeholder="Password (6+ characters)" autocomplete="${mode === 'in' ? 'current-password' : 'new-password'}" required>
          ${mode === 'up' ? '<input id="pw2" type="password" placeholder="Repeat password" autocomplete="new-password" required>' : ''}
          ${mode === 'in' ? '<a class="fpl" data-a="fp">Forgot password?</a>' : ''}
          <div class="err" id="err" role="alert"></div>
          <button class="btn" style="width:100%">${mode === 'in' ? 'Log in' : 'Create account'}</button>
        </form>`
    }

    <small>Accounts are stored in this browser only, so this is a demo login, not a production backend.</small>
  </div>`;
}

// Giriş səhifəsinin animasiyaları
function initAuth() {
  if (!window.gsap || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const wm = $('.wm');
  if (!wm) return;

  // "Gameverse" yazısını hərflərə bölür və gradient rəng verir
  if (!wm.dataset.s) {
    const t = wm.textContent;
    const n = t.length;

    wm.textContent = '';

    [...t].forEach((c, i) => {
      const sp = document.createElement('span');
      sp.className = 'ch';
      sp.textContent = c;
      sp.style.color = `color-mix(in srgb,var(--ac) ${100 - i / (n - 1) * 100}%,var(--ac2))`;
      wm.append(sp);
    });

    wm.dataset.s = 1;
  }

  authCtx = gsap.context(() => {

    // İlk dəfə açılanda giriş animasiyası
    if (!authSeen) {
      authSeen = true;

      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.orb .mark',   { scale: 0, rotation: -200, duration: 1.2, ease: 'back.out(1.7)' })
        .from('.orb .ring',   { scale: .2, opacity: 0, duration: 1, stagger: .15 }, '-=.8')
        .from('.orbit .o .gi',{ scale: 0, opacity: 0, duration: .6, stagger: .08, ease: 'back.out(2.2)' }, '-=.7')
        .from('.wm .ch',      { yPercent: 130, opacity: 0, rotation: 8, duration: .7, stagger: .05, ease: 'power4.out' }, '-=.5')
        .from('.auth>*:not(.alogo):not(.back)', { y: 26, opacity: 0, duration: .7, stagger: .09 }, '-=.4');
    }

    // Daimi animasiyalar
    gsap.to('.orbit',        { rotation: 360,  duration: 24, repeat: -1, ease: 'none' });
    gsap.to('.orbit .o .gi', { rotation: -360, duration: 24, repeat: -1, ease: 'none' });

    gsap.fromTo('.orb .ring',
      { scale: 1,   opacity: .45 },
      { scale: 1.9, opacity: 0, duration: 2.6, repeat: -1, stagger: 1.3, ease: 'power1.out' });

    gsap.to('.orb .mark', { y: -5, duration: 1.8, yoyo: true, repeat: -1, ease: 'sine.inOut' });

    gsap.to('.orb .mark svg', {
      rotation: 12, duration: .12, yoyo: true, repeat: 5, repeatDelay: 3.2,
      ease: 'none', transformOrigin: '50% 50%'
    });

    gsap.to('.wm .ch', {
      y: -7, duration: .35, ease: 'sine.inOut',
      yoyo: true, repeat: -1, repeatDelay: 4.5, stagger: .07
    });

    // Loqonun üzərinə gələndə böyüyür
    const mk = $('.orb .mark');
    if (mk) {
      mk.addEventListener('mouseenter', () => gsap.to(mk, { scale: 1.12, rotation: 8, duration: .4, ease: 'back.out(3)' }));
      mk.addEventListener('mouseleave', () => gsap.to(mk, { scale: 1, rotation: 0, duration: .4 }));
    }
  });
}


/* ---------- Şifrə bərpası: kod göndərmək ---------- */

async function startReset(em, u) {
  // 1) Serverə sorğu göndərməyə çalış (e-poçt serveri varsa)
  try {
    const r = await fetch('/api/send-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: em, username: u.name })
    });

    if (r.ok) {
      fpS = { u: u.name, em, srv: 1, tries: 0 };
      toast('Code sent to ' + em);
      return;
    }

    if (r.status !== 404 && r.status !== 405) throw new Error('mail');
  } catch (x) {
    if (x.message === 'mail') throw x;
  }

  // 2) Server yoxdursa — demo rejim: kodu ekranda göstər
  const code = String(100000 + crypto.getRandomValues(new Uint32Array(1))[0] % 900000);

  fpS = {
    u: u.name,
    em,
    code,
    exp: Date.now() + 6e5,   // 10 dəqiqə
    tries: 0
  };

  modal(
    '<h3>Demo mode</h3>' +
    '<p class="mu" style="margin:6px 0">No email server is running, so the code is shown here instead. Start the included Gameverse server to send it to Gmail.</p>' +
    '<div class="codein card" style="margin:10px 0">' + code + '</div>' +
    '<div class="row" style="justify-content:flex-end"><button class="btn" data-x>OK</button></div>'
  );
}


/* ---------- Medal SVG-si (1, 2, 3-cü yerlər üçün) ---------- */

const medal = (r, z = 34) => {
  const c  = [['#fde68a', '#f59e0b', '#b45309'], ['#f1f5f9', '#94a3b8', '#475569'], ['#fed7aa', '#d97706', '#7c2d12']][r - 1];
  const rb = ['#dc2626', '#2563eb', '#16a34a'][r - 1];   // lent rəngi

  return `<svg class="medal" width="${z}" height="${Math.round(z * 1.2)}" viewBox="0 0 40 48">
    <path d="M9 0h9l4 15h-9zM31 0h-9l-4 15h9z" fill="${rb}"/>
    <circle cx="20" cy="31" r="16"   fill="${c[2]}"/>
    <circle cx="20" cy="31" r="13.5" fill="${c[1]}"/>
    <circle cx="20" cy="31" r="10.5" fill="${c[0]}"/>
    <text x="20" y="36" text-anchor="middle" font-size="15" font-weight="800" fill="${c[2]}" font-family="Inter,Arial,sans-serif">${r}</text>
  </svg>`;
};
