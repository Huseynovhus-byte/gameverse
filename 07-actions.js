/* =====================================================
   07-actions.js
   Düymə hərəkətləri (A), bot cavabları, hadisə
   dinləyiciləri (click, change, keydown, submit)
   ===================================================== */

/* ---------- Hərəkətlər: data-a="ad" olan elementlərə basanda işləyir ---------- */

const A = {

  // Şifrə bərpası
  fp: () => { mode = 'fp'; R(); },

  fpResend: async () => {
    if (!fpS) return;
    const u = U(fpS.u);
    try {
      await startReset(fpS.em, u);
    } catch (x) {
      toast('Could not send the email.');
    }
  },

  // İcmaya qoşul və səhifəsinə keç
  joinGo: v => {
    if (!me.cm.includes(v)) {
      me.cm.push(v);
      xp(5);
      toast('Joined ' + cm(v).n);
    }
    view = 'com';
    arg = v;
    R();
    scrollTo(0, 0);
  },

  // Oyun statusu: "play|id" və ya "done|id" (təkrar basanda silinir)
  pst: v => {
    const [k, id] = v.split('|');
    if (me.st[id] === k) delete me.st[id];
    else me.st[id] = k;
    save();
    R();
  },

  // Liderlər cədvəli tabı
  lbs: v => { flt.lb = v; R(); },

  // İcmada post yaz
  cpost: () => {
    const x = $('#cpx').value.trim();
    if (!x) return;

    const np = { id: Date.now(), u: me.name, t: Date.now(), x, l: [], c: [], g: '', cm: arg, img: null };
    inferTag(np);
    db.p.push(np);

    D().p++;
    xp(10);
    R();
  },

  // Landing -> giriş səhifəsi
  start: v => { landing = false; mode = v; R(); scrollTo(0, 0); },
  landing: () => { landing = true; authSeen = false; R(); scrollTo(0, 0); },
  tab: v => { mode = v; R(); },

  // Səhifələrə keçid
  game: v => { view = 'game'; arg = v; R(); scrollTo(0, 0); },
  com:  v => { view = 'com';  arg = v; R(); scrollTo(0, 0); },
  prof: v => { view = 'prof'; arg = v; R(); scrollTo(0, 0); },

  go: v => {
    view = v;
    arg = null;
    sk = 1;                                       // skelet göstər
    R();
    scrollTo(0, 0);
    setTimeout(() => { sk = 0; R(); }, 240);      // 240ms sonra əsl məzmun
  },

  // Oyunu kitabxanaya əlavə et / sil
  lib: v => {
    if (me.st[v]) delete me.st[v];
    else {
      me.st[v] = 'play';
      toast('Added ' + gm(v).n + ' to your library');
    }
    save();
    R();
  },

  // İcmadan çıx / qoşul
  join2: v => {
    const i = me.cm.indexOf(v);
    if (i < 0) {
      me.cm.push(v);
      xp(5);
      toast('Joined ' + cm(v).n);
    } else {
      me.cm.splice(i, 1);
      save();
    }
    R();
  },

  // Tema dəyiş (dark <-> light)
  th: () => {
    const d = document.documentElement;
    d.dataset.theme = d.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('gv_t', d.dataset.theme); } catch (e) {}
  },

  // Çıxış: əvvəlcə təsdiq pəncərəsi
  out: () => modal(
    '<h3>Log out of Gameverse?</h3>' +
    '<p class="mu" style="margin:6px 0 16px">Your account stays saved in this browser.</p>' +
    '<div class="row" style="justify-content:flex-end">' +
      '<button class="btn ghost" data-x>Cancel</button>' +
      '<button class="btn" data-a="out2" data-x>Log out</button>' +
    '</div>'
  ),

  out2: () => {
    me = null;
    landing = true;
    authSeen = false;
    try { localStorage.removeItem('gv_s'); } catch (e) {}
    R();
  },

  // Yeni post paylaş
  post: () => {
    const x = $('#px').value.trim();
    if (!x) return;

    const np = {
      id: Date.now(),
      u: me.name,
      t: Date.now(),
      x,
      l: [],
      c: [],
      g: $('#pg').value,
      cm: $('#pc').value,
      img: pend
    };

    inferTag(np);
    db.p.push(np);
    pend = null;

    D().p++;
    xp(10);
    R();
  },

  // Postu bəyən / bəyənməni geri götür
  like: v => {
    const p = db.p.find(p => p.id == v);
    const i = p.l.indexOf(me.name);

    if (i < 0) {
      p.l.push(me.name);
      D().l++;
      xp(2);
    } else {
      p.l.splice(i, 1);
      save();
    }
    R();
  },

  // İzlə / izləmədən çıx
  fol: v => {
    const i = me.fol.indexOf(v);
    i < 0 ? me.fol.push(v) : me.fol.splice(i, 1);
    save();
    R();
  },

  // Sevimli oyun (ən çox 5)
  fav: v => {
    const i = me.fav.indexOf(v);

    if (i < 0) {
      if (me.fav.length >= 5) return toast('You can pick up to 5 favorites');
      me.fav.push(v);
    } else {
      me.fav.splice(i, 1);
    }

    save();
    R();
  },

  // Oyunu qiymətləndir
  rate: v => {
    db.r[v] = db.r[v] || {};
    const first = !db.r[v][me.name];     // ilk dəfədir?

    db.r[v][me.name] = { s: +$('#s_' + v).value, t: $('#t_' + v).value.trim() };

    D().r++;
    xp(first ? 5 : 0);
    toast('Rating saved');
    R();
  },

  // Oyun sessiyası (LFG) yarat
  lfg: () => {
    db.q.push({
      id: Date.now(),
      u: me.name,
      g: $('#qg').value,
      s: $('#qs').value,
      l: $('#ql').value,
      w: $('#qw').value.trim(),
      n: $('#qn').value.trim()
    });

    xp(15);
    toast('Session posted: +15 XP');
    R();
  },

  // Sessiyaya qoşulmaq üçün mesaj göndər
  join: v => {
    const q = db.q.find(q => q.id == v);
    dm(q.u, 'Hey! I’d like to join your ' + gm(q.g).n + ' session.');
    view = 'msg';
    arg = q.u;
    R();
  },

  // Söhbət aç
  chat: v => { view = 'msg'; arg = v; R(); },

  // Mesaj göndər
  send: () => {
    const x = $('#mx').value.trim();
    if (x) {
      dm(arg, x);
      R();
    }
  },

  // Bio saxla (profil səhifəsində)
  bio: () => {
    me.bio = $('#bio').value.trim();
    save();
    toast('Bio saved');
  },

  // Parametrləri saxla (e-poçt + bio)
  saveSettings: () => {
    const em = $('#setemail').value.trim();

    if (em && !/^\S+@\S+\.\S+$/.test(em)) return toast('Enter a valid email address.');

    if (em && db.u.some(u => u !== me && (u.email || '').toLowerCase() === em.toLowerCase())) {
      return toast('This email is already used.');
    }

    me.email = em;
    me.bio = $('#setbio').value.trim();
    save();
    toast('Profile settings saved');
  }
};


/* =====================================================
   Bot cavabları (söhbət)
   ===================================================== */

// Azərbaycan dili üçün tipik sözlər (dili təyin etmək üçün)
const AZW = new Set(
  'salam necəsən necesen nece sağ sag yaxşı yaxsi bəli beli yox mən men nə gün gun axşam axsam sabah oynayaq oynayırsan oynayiram birlikdə birlikde hələlik helelik görüşərik gorusuruk təşəkkür tesekkur belə bele olar hazıram hazıram haradasan istəyirsən isteyirsen qoşul çox cox necəsiniz sağol bəs bes əla ela'.split(' ')
);

// Türk dili üçün tipik sözlər
const TRW = new Set(
  'merhaba selam nasılsın nasilsin evet hayır hayir tamam bugün bugun akşam aksam yarın yarin oynayalım oynayalim teşekkürler tesekkurler sağol ben bir çok iyi güzel olur peki naber görüşürüz gorusuruz istiyorum musun misin mısın katıl nerdesin ne'.split(' ')
);

// Mətnin dilini təxmin edir: en / az / tr / ru
function detectLang(x) {
  const t = x.toLowerCase();

  if (/[а-яё]/.test(t)) return 'ru';

  let a = /ə/.test(t) ? 3 : 0;   // az balı
  let r = 0;                      // tr balı

  t.split(/[^a-zəıöüçşğ]+/).forEach(w => {
    if (AZW.has(w)) a++;
    if (TRW.has(w)) r++;
  });

  if (/[ıİ]/.test(t) && !a) r += .5;

  if (a > r) return 'az';
  if (r > a) return 'tr';
  return 'en';
}

// Bot cavab şablonları: mövzu -> dil -> cavablar
const BR = {
  join: {
    en: ['Sure, you’re in! Add me and we’ll queue up.', 'Welcome aboard! Bring a mic if you can.'],
    az: ['Əlbəttə, qoşulursan! Məni əlavə et, birlikdə oynayaq.', 'Xoş gəldin! Mümkünsə mikrofonla gəl.'],
    tr: ['Tabii, katıldın! Beni ekle, birlikte oynayalım.', 'Hoş geldin! Mümkünse mikrofonla gel.'],
    ru: ['Конечно, ты в команде! Добавь меня, и сыграем.', 'Добро пожаловать! Приходи с микрофоном, если можешь.']
  },
  how: {
    en: ['Doing great, thanks! And you?', 'All good, just finished a match. How about you?'],
    az: ['Əla, sağ ol! Sən necəsən?', 'Hər şey yaxşıdır, indicə oyundan çıxdım. Səndə necədir?'],
    tr: ['Harikayım, sağ ol! Sen nasılsın?', 'Her şey yolunda, yeni bir maç bitirdim. Sen nasılsın?'],
    ru: ['Отлично, спасибо! А у тебя как?', 'Всё хорошо, только закончил матч. А ты как?']
  },
  hi: {
    en: ['Hey {n}! How’s it going?', 'Hello! Good to see you here.', 'Hi! What have you been playing lately?'],
    az: ['Salam {n}! Necəsən?', 'Salam! Səni burada görmək xoşdur.', 'Salam! Bu yaxınlarda nə oynayırsan?'],
    tr: ['Selam {n}! Nasılsın?', 'Merhaba! Seni burada görmek güzel.', 'Selam! Son zamanlarda ne oynuyorsun?'],
    ru: ['Привет, {n}! Как дела?', 'Здравствуй! Рад тебя видеть.', 'Привет! Во что играешь в последнее время?']
  },
  play: {
    en: ['Sure, I’m up for it. Which game?', 'I mostly play {g}. Want to try that?', 'Sounds fun! When are you free?'],
    az: ['Əlbəttə, hazıram. Hansı oyun?', 'Mən çox vaxt {g} oynayıram. Onu sınayaq?', 'Maraqlı olar! Nə vaxt boşsan?'],
    tr: ['Tabii, hazırım. Hangi oyun?', 'Ben çoğunlukla {g} oynuyorum. Onu deneyelim mi?', 'Eğlenceli olur! Ne zaman müsaitsin?'],
    ru: ['Конечно, я за. Какая игра?', 'Я в основном играю в {g}. Попробуем?', 'Звучит здорово! Когда ты свободен?']
  },
  when: {
    en: ['Tonight around 21:00 works for me.', 'I’m free after 20:00 today.'],
    az: ['Bu axşam təxminən 21:00 mənə uyğundur.', 'Bu gün 20:00-dan sonra boşam.'],
    tr: ['Bu akşam 21:00 civarı bana uyar.', 'Bugün 20:00’den sonra müsaitim.'],
    ru: ['Сегодня вечером около 21:00 мне подходит.', 'Я свободен после 20:00.']
  },
  thx: {
    en: ['No problem!', 'Anytime!'],
    az: ['Problem deyil!', 'Hər zaman!'],
    tr: ['Sorun değil!', 'Her zaman!'],
    ru: ['Не за что!', 'Всегда пожалуйста!']
  },
  bye: {
    en: ['See you around!', 'Bye! GG.'],
    az: ['Görüşərik!', 'Hələlik! GG.'],
    tr: ['Görüşürüz!', 'Hoşça kal! GG.'],
    ru: ['Увидимся!', 'Пока! GG.']
  },
  q: {
    en: ['Good question. I’d say {g} is my go-to.', 'Hmm, not sure. What do you think?'],
    az: ['Yaxşı sualdır. Mənim üçün {g} ən yaxşısıdır.', 'Hmm, əmin deyiləm. Sən nə düşünürsən?'],
    tr: ['İyi soru. Bana göre {g} en iyisi.', 'Hmm, emin değilim. Sen ne düşünüyorsun?'],
    ru: ['Хороший вопрос. Для меня лучший вариант — {g}.', 'Хм, не уверен. А ты как думаешь?']
  },
  d: {   // default (heç bir mövzu uyğun gəlməsə)
    en: ['Nice! Tell me more.', 'Haha, fair enough.', 'Got it. Anything you want to play later?'],
    az: ['Əla! Daha ətraflı danış.', 'Haha, düzdür.', 'Başa düşdüm. Sonra nəsə oynamaq istəyirsən?'],
    tr: ['Güzel! Biraz daha anlat.', 'Haha, haklısın.', 'Anladım. Sonra bir şey oynamak ister misin?'],
    ru: ['Классно! Расскажи подробнее.', 'Haha, справедливо.', 'Понял. Хочешь потом во что-нибудь сыграть?']
  }
};

// Botun cavabını seçir
function bot(u, x) {
  const s = x.toLowerCase().trim();
  const L = detectLang(x);                                       // mesajın dili
  const g = gm(u.fav[0]) ? gm(u.fav[0]).n : 'Valorant';         // botun sevimli oyunu
  const h = r => r.test(s);                                      // regex yoxlaması
  const pk = a => a[Math.floor(Math.random() * a.length)];      // təsadüfi seçim

  // Mesajın mövzusunu təyin et
  const k =
      h(/join|qoş|qos|katıl|katil|присоед/)                                                              ? 'join'
    : h(/how are|how r u|necəsən|necesen|necəsiniz|nasılsın|nasilsin|как дела|kak dela/)                 ? 'how'
    : h(/(^|[\s!.,])(hi|hello|hey|yo|salam|selam|merhaba|salut|privet|hola)($|[\s!.,?])|привет|здравств/) ? 'hi'
    : h(/play|queue|duo|squad|lfg|game|oyna|oyun|играть|игра|сыграем|давай/)                             ? 'play'
    : h(/when|what time|saat|nə vaxt|ne vaxt|ne zaman|когда|во сколько/)                                ? 'when'
    : h(/thank|thx|sağ ol|sag ol|sağol|təşəkkür|tesekkur|teşekkür|спасибо|spasibo/)                     ? 'thx'
    : h(/bye|cya|goodbye|see you|görüşərik|gorusuruk|hələlik|helelik|görüşürüz|güle güle|до свидания|пока/) ? 'bye'
    : h(/\?$/)                                                                                          ? 'q'
    :                                                                                                     'd';

  return pk(BR[k][L]).replace('{n}', me.name).replace('{g}', g);
}

// Mesaj göndər; qarşı tərəf bot-dursa 1.2 saniyə sonra cavab verir
function dm(to, x) {
  db.m.push({ f: me.name, t: to, x });
  save();

  const u = U(to);

  if (u && u.bot) {
    setTimeout(() => {
      db.m.push({ f: to, t: me.name, x: bot(u, x) });
      save();

      // Əgər istifadəçi hələ də həmin söhbətdədirsə, yenilə
      if (view === 'msg' && arg === to && me) R();
    }, 1200);
  }
}


/* =====================================================
   Hadisə dinləyiciləri
   ===================================================== */

// 1) Klik: data-a="..." olan elementə basılanda A[...] işləyir
document.addEventListener('click', e => {
  const t = e.target.closest('[data-a]');
  if (t && A[t.dataset.a]) A[t.dataset.a](t.dataset.v);
});

// 2) Dəyişiklik: select, checkbox, fayl seçimi
document.addEventListener('change', e => {
  const t = e.target;
  const c = t.dataset.c;
  if (!c) return;

  // Şəkil yükləmə: profil şəkli (ph) və ya post şəkli (pi)
  if (c === 'ph' || c === 'pi') {
    const f = t.files[0];

    if (f) {
      shrink(f, c === 'ph' ? 128 : 480, r => {
        if (c === 'ph') {
          me.ph = r;
          save();
          R();
        } else {
          pend = r;
          toast('Photo attached');
        }
      });
    }
    return;
  }

  // Kitabxana statusu
  if (c === 'st') {
    t.value ? me.st[t.dataset.v] = t.value : delete me.st[t.dataset.v];
    save();
  }

  // Post yazarkən icma seçiləndə placeholder dəyişir
  else if (c === 'community') {
    const box = $('#px');
    if (box) {
      const selected = cm(t.value);
      box.placeholder = selected
        ? communityPlaceholder(selected.language)
        : 'What are you playing, ' + me.name + '?';
    }
  }

  // Parametrlər (dil, tema, checkbox-lar)
  else if (c === 'setting') {
    me.settings = me.settings || {};
    me.settings[t.dataset.k] = t.type === 'checkbox' ? t.checked : t.value;

    if (t.dataset.k === 'theme') {
      document.documentElement.dataset.theme = t.value;
      try { localStorage.setItem('gv_t', t.value); } catch (e) {}
    }

    save();

    if (t.dataset.k === 'language') {
      toast('Language preference saved');
      R();
      return;
    }
  }

  // Filtrlər
  else {
    flt[t.dataset.k] = t.value;
    R();
  }
});

// 3) Enter düyməsi: axtarış, mesaj, şərh
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const t = e.target;

  // Axtarış qutusu
  if (t.id === 'gq') {
    flt.q = t.value;
    view = 'srch';
    arg = null;
    R();

    // Fokusu və kursoru geri qaytar
    const g = $('#gq');
    g.focus();
    g.setSelectionRange(g.value.length, g.value.length);
  }

  // Mesaj qutusu
  else if (t.id === 'mx') {
    A.send();
  }

  // Post altında şərh
  else if (t.classList && t.classList.contains('ci') && t.value.trim()) {
    db.p.find(p => p.id == t.dataset.p).c.push({ u: me.name, x: t.value.trim() });
    xp(3);
    R();
  }
});

// 4) Form göndərilməsi: giriş, qeydiyyat, şifrə bərpası
document.addEventListener('submit', async e => {
  if (e.target.id !== 'af') return;
  e.preventDefault();

  const err  = m => { const x = $('#err'); if (x) x.textContent = trText(m); };   // xətanı göstər
  const okm  = v => /^\S+@\S+\.\S+$/.test(v);                                     // e-poçt yoxlaması

  try {

    /* ----- Şifrə bərpası, addım 1: e-poçt ----- */
    if (mode === 'fp') {
      const em = $('#em').value.trim().toLowerCase();

      if (!okm(em)) return err('Enter a valid email address.');

      const u = db.u.find(u => !u.bot && (u.email || '').toLowerCase() === em);
      if (!u) return err('No account is linked to this email. Add an email in Settings first.');

      try {
        await startReset(em, u);
      } catch (x) {
        return err('Could not send the email. Try again later.');
      }

      mode = 'fp2';
      R();
      return;
    }

    /* ----- Şifrə bərpası, addım 2: kod + yeni şifrə ----- */
    if (mode === 'fp2') {
      if (!fpS) return err('The code has expired. Request a new one.');

      const cd = $('#cd').value.trim();
      const p  = $('#pw').value;

      if (p.length < 6) return err('Password needs at least 6 characters.');
      if (p !== $('#pw2').value) return err('Passwords do not match.');

      // Server rejimi: kodu serverdə yoxla
      if (fpS.srv) {
        let r, j = {};

        try {
          r = await fetch('/api/verify-code', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: fpS.em, code: cd })
          });
          j = await r.json();
        } catch (x) {
          return err('Could not send the email. Try again later.');
        }

        if (!r.ok) {
          return err(
            j.error === 'expired'            ? 'The code has expired. Request a new one.'
          : j.error === 'too many attempts'  ? 'Too many attempts. Request a new code.'
          :                                    'Wrong code.'
          );
        }
      }
      // Demo rejim: kodu brauzerdə yoxla
      else {
        if (Date.now() > fpS.exp) return err('The code has expired. Request a new one.');
        if (++fpS.tries > 5)      return err('Too many attempts. Request a new code.');
        if (cd !== fpS.code)      return err('Wrong code.');
      }

      // Yeni şifrəni yaz (yeni duz ilə hash)
      const u  = U(fpS.u);
      const sl = crypto.getRandomValues(new Uint32Array(2)).join('');

      u.s = sl;
      u.h = await H(p, sl);
      save();

      fpS = null;
      mode = 'in';
      R();
      toast('Password changed. You can log in now.');
      return;
    }

    /* ----- Giriş və qeydiyyat ----- */
    const n = $('#un').value.trim();
    const p = $('#pw').value;

    // Qeydiyyat
    if (mode === 'up') {
      const em = $('#em').value.trim();

      if (!/^[A-Za-z0-9_]{3,16}$/.test(n))   return err('Username must be 3–16 letters, numbers or underscores.');
      if (!okm(em))                          return err('Enter a valid email address.');
      if (p.length < 6)                      return err('Password needs at least 6 characters.');
      if (p !== $('#pw2').value)             return err('Passwords do not match.');
      if (db.u.some(u => u.name.toLowerCase() === n.toLowerCase()))          return err('That username is taken. Try another.');
      if (db.u.some(u => (u.email || '').toLowerCase() === em.toLowerCase())) return err('This email is already used.');

      const s2 = crypto.getRandomValues(new Uint32Array(2)).join('');

      const u = {
        name: n,
        email: em,
        s: s2,                    // duz (salt)
        h: await H(p, s2),        // şifrənin hash-i
        bio: 'New to Gameverse.',
        fav: [],
        xp: 50,
        fol: [],
        st: {},
        ts: Date.now(),
        streak: 0,
        day: {}
      };

      db.u.push(u);
      enter(u);
    }

    // Giriş
    else {
      const u = db.u.find(u => u.name.toLowerCase() === n.toLowerCase() && !u.bot);

      if (!u || u.h !== await H(p, u.s)) return err('Wrong username or password.');
      enter(u);
    }

  } catch (x) {
    // crypto.subtle yalnız https və ya localhost-da işləyir
    err('Login needs a secure (https) page.');
  }
});
