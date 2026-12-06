/* =====================================================
   08-matchmaking.js
   Matçmeykinq: ağıllı komanda uyğunlaşdırması, sürətli
   matç, oyun cədvəli, bacarıq balansı, reputasiya,
   şikayətlər
   (Bu fayl A, V, NAV, I18N obyektlərini genişləndirir)
   ===================================================== */

(() => {

  /* ---------- Sabitlər ---------- */

  const DAYS  = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Gün hissələri: [açar, ad, saatlar]
  const SLOTS = [
    ['m', 'Morning',   '06–12'],
    ['a', 'Afternoon', '12–18'],
    ['e', 'Evening',   '18–23'],
    ['n', 'Night',     '23–06']
  ];

  // Şikayət səbəbləri
  const RR = ['Insults or harassment', 'Hate speech', 'Cheating or exploits', 'Griefing or trolling', 'Spam or scams', 'Other'];

  // Komanda yoldaşı rəyi kateqoriyaları
  const RC = [['rel', 'Reliable'], ['team', 'Team player'], ['fri', 'Friendly']];

  // Rəqəmi aralıqda saxlayır
  const clamp = (x, a = 0, b = 100) => Math.max(a, Math.min(b, x));

  // Şikayətlər və rəylər bazada saxlanılır
  const REP = () => db.rep || (db.rep = []);
  const CMD = () => db.cmd || (db.cmd = []);

  // İndiki vaxt hissəsi (m/a/e/n) və gün+hissə açarı
  const nowSlot = () => {
    const h = new Date().getHours();
    return h >= 6 && h < 12 ? 'm' : h >= 12 && h < 18 ? 'a' : h >= 18 && h < 23 ? 'e' : 'n';
  };
  const nowKey = () => DAYS[(new Date().getDay() + 6) % 7] + '|' + nowSlot();

  // İstifadəçinin oynama cədvəli (Set). Botlar üçün avtomatik yaradılır
  const sched = u =>
    u.sched
      ? new Set(u.sched)
      : u.bot
        ? new Set(DAYS.flatMap(d => SLOTS.map(s => d + '|' + s[0])).filter(k => hs(u.name + k) % 5 < 2))
        : new Set();

  // "Mon|e" -> "Mon evening"
  const slotName = k => {
    const [d, s] = k.split('|');
    return d + ' ' + SLOTS.find(x => x[0] === s)[1].toLowerCase();
  };

  // Oyunçunun oyun üzrə bacarıq səviyyəsi (0-4)
  const skl = (u, g) => {
    const s = (u.skill || {})[g];
    if (s != null) return s;
    return clamp(Math.floor((u.xp || 0) / 250) + (u.bot ? hs(u.name + g) % 3 - 1 : 0), 0, 4);
  };

  // Oyunçu bu oyunu oynayır?
  const plays = (u, g) => u.fav.includes(g) || (u.st || {})[g] === 'play';

  // Mənim üçün əlçatan oyunçular (bloklananlar çıxılır)
  const pool = () => db.u.filter(u => u.name !== me.name && !(me.blk || []).includes(u.name));

  // Seçilmiş oyun
  const sg = () => {
    const g = flt.sg || me.fav[0] || 'val';
    return gm(g) ? g : 'val';
  };

  // İki Set-in kəsişmə sayı
  const shared = (a, b) => {
    let n = 0;
    a.forEach(k => { if (b.has(k)) n++; });
    return n;
  };


  /* ---------- Oyun reputasiyası ---------- */
  // Komanda yoldaşı rəyləri + şikayətlər + aktivlik əsasında

  function repOf(u) {
    const rp = new Set(REP().filter(r => r.on === u.name).map(r => r.by)).size;   // neçə nəfər şikayət edib
    const cs = CMD().filter(c => c.on === u.name);                                  // müsbət rəylər
    const by = {};

    RC.forEach(([k]) => by[k] = cs.filter(c => c.k === k).length);

    const base = u.bot ? 66 + hs(u.name) % 24 : 70;
    const sc = clamp(base + Math.min(cs.length, 10) * 2 + Math.min(u.streak || 0, 7) - rp * 10);

    const sub = k => clamp(sc + hs(u.name + k) % 11 - 5 + by[k] * 3 - (k === 'fri' ? rp * 4 : 0));

    const t = sc >= 85 ? ['Trusted', 'got']
            : sc >= 70 ? ['Good',    'got']
            : sc >= 50 ? ['Mixed',   '']
            :            ['Risky',   'warn'];

    return {
      sc,
      rp,
      by,
      tier: t[0],
      cls: t[1],
      flag: rp >= 3,                              // 3+ şikayət = "Under review"
      subs: RC.map(([k, n]) => [n, sub(k)])
    };
  }

  const repTag = u => {
    const r = repOf(u);
    return `<span class="tag ${r.cls}">★ ${r.sc} ${r.tier}</span>`;
  };


  /* ---------- Uyğunluq faizi (mən + başqa oyunçu + oyun) ---------- */

  function mm(u, g) {
    const gg = gm(g).g;

    // Oyun: 40 bal (eyni oyun) / 22 (eyni janr) / 8
    const a = plays(u, g) ? 40 : u.fav.some(i => gm(i) && gm(i).g === gg) ? 22 : 8;

    // Bacarıq: 25 bal, fərq artdıqca azalır
    const b = Math.max(0, 25 - Math.abs(skl(me, g) - skl(u, g)) * 8);

    // Cədvəl: 20 bal
    const mine = sched(me);
    const ov = shared(mine, sched(u));
    const c = mine.size ? Math.min(20, Math.round(ov * 20 / 6)) : 10;

    // Reputasiya: 10 bal
    const r = repOf(u);
    const e = Math.round(r.sc / 10);

    // Ortaq icma: 5 bal
    const f = (u.cm || []).some(x => (me.cm || []).includes(x)) ? 5 : 0;

    let t = a + b + c + e + f;
    if (r.flag) t = Math.round(t * .7);   // "Under review" olanlar üçün endirim

    return {
      pct: clamp(t),
      ov,
      r,
      parts: [['Game', a, 40], ['Skill', b, 25], ['Schedule', c, 20], ['Reputation', e, 10], ['Community', f, 5]]
    };
  }


  /* ---------- Komandanın bacarıq balansı ---------- */

  function bal(names, g) {
    const s = names.map(n => skl(U(n), g));
    const n = s.length;
    const av2 = s.reduce((x, y) => x + y, 0) / n;                                // orta
    const sd = Math.sqrt(s.reduce((x, y) => x + (y - av2) ** 2, 0) / n);         // standart sapma
    const spread = Math.max(...s) - Math.min(...s);                              // ən yaxşı - ən zəif
    const score = clamp(Math.round(100 - sd * 30 - spread * 8));

    return {
      avg: av2,
      spread,
      score,
      verdict: score >= 80 ? 'Well balanced' : score >= 60 ? 'Playable, small skill gap' : 'Unbalanced, big skill gap'
    };
  }

  // Oyunçuları ədalətli iki komandaya böl (ilan sırası ilə)
  const split = (names, g) => {
    const s = [...names].sort((a, b) => skl(U(b), g) - skl(U(a), g));
    const A1 = [];
    const B1 = [];

    s.forEach((n, i) => (i % 4 === 0 || i % 4 === 3 ? A1 : B1).push(n));
    return [A1, B1];
  };

  // Komandanın orta bacarığı
  const mean = (L, g) => L.length ? (L.reduce((x, n) => x + skl(U(n), g), 0) / L.length).toFixed(1) : '–';


  /* ---------- UI hissələri ---------- */

  const SQ = {};   // tablar: match, quick, sched, bal

  const tabs = [
    ['match', 'Smart matching'],
    ['quick', 'Quick match'],
    ['sched', 'Play schedule'],
    ['bal',   'Skill balance']
  ];

  // Oyun seçimi sətri
  const gameBar = (g, extra = '') =>
    `<div class="row"><b>Game</b><select data-c="flt" data-k="sg">${gopt(g)}</select>${extra}</div>`;

  // Öz bacarıq səviyyəni seç
  const skillBar = g => `
    <div class="row" style="margin-top:10px">
      <b>Your skill</b>
      ${SK.map((s, i) => `<button class="btn ${skl(me, g) === i ? '' : 'ghost'}" data-a="mysk" data-v="${g}|${i}">${s}</button>`).join('')}
    </div>`;

  // Bal zolaqları
  const bars = parts => parts.map(([n, v, m]) => `
    <div class="sqr"><small>${n}</small><div class="gbar"><i style="width:${Math.round(v / m * 100)}%"></i></div></div>`).join('');


  /* ----- Tab 1: Ağıllı uyğunlaşdırma ----- */
  SQ.match = () => {
    const g = sg();
    const L = pool().map(u => ({ u, ...mm(u, g) })).sort((a, b) => b.pct - a.pct).slice(0, 9);

    return `
    <div class="card">
      ${gameBar(g)}
      ${skillBar(g)}
      <small style="display:block;margin-top:8px">
        Match % combines game, skill level, shared play times, reputation and communities.${me.sched && me.sched.length ? '' : ' Set your play schedule to improve results.'}
      </small>
    </div>

    <div class="grid">
      ${L.map(r => `
        <div class="card">
          <div class="row">
            ${av(r.u.name, 's')}
            <a data-a="prof" data-v="${r.u.name}">${r.u.name}</a>
            <i class="dot ${on(r.u) ? 'up' : ''}"></i>
            <span class="tag got" style="margin-left:auto">${r.pct}% match</span>
          </div>

          <div style="margin:6px 0">
            <span class="tag">${SK[skl(r.u, g)]}</span>${repTag(r.u)}
          </div>

          ${bars(r.parts)}

          <small style="display:block;margin-top:6px">${r.ov ? r.ov + ' shared play times' : 'No shared play times yet'}</small>

          <div class="row" style="margin-top:8px">
            <button class="btn" data-a="invite" data-v="${r.u.name}|${g}|${r.pct}">Invite to play</button>
            <button class="btn ghost" data-a="chat" data-v="${r.u.name}">Message</button>
          </div>
        </div>`).join('') || '<p class="mu">No players available yet.</p>'}
    </div>`;
  };


  /* ----- Tab 2: Sürətli matç ----- */
  SQ.quick = () => {
    const g = sg();
    const n = flt.qsz || '3';     // komanda ölçüsü
    const r = flt.qr;             // nəticə

    let out = `
    <div class="card">
      ${gameBar(g, `
        <b>Squad size</b>
        <select data-c="flt" data-k="qsz">${['2', '3', '4', '5'].map(x => `<option ${x === n ? 'selected' : ''}>${x}</option>`).join('')}</select>
        <button class="btn" data-a="qm">Find match now</button>`)}
      <small style="display:block;margin-top:8px">Picks online players with a similar skill level, good reputation and the best chance of playing right now.</small>
    </div>`;

    // Axtarış gedir
    if (flt.qs) {
      return out + '<div class="card sk"><i></i><i></i><i style="width:60%"></i></div><p class="mu">Searching for teammates…</p>';
    }

    // Hələ axtarılmayıb
    if (!r) return out;

    // Heç kim tapılmadı
    if (!r.list.length) {
      return out + '<div class="card"><h3>No match found</h3><small>Nobody suitable is available right now. Try another game or a smaller squad.</small></div>';
    }

    const names = [me.name, ...r.list.map(x => x.n)];
    const b = names.length > 1 ? bal(names, r.g) : null;

    return out + `
    <div class="card">
      <h3>Your squad for ${gm(r.g).n}</h3>

      ${[{ n: me.name, pct: 0 }, ...r.list].map(x => {
        const u = U(x.n);
        return `
        <div class="row" style="margin:8px 0">
          ${av(x.n, 's')}
          <a data-a="prof" data-v="${x.n}">${x.n}</a>
          ${x.n === me.name
            ? '<span class="tag got">You</span>'
            : `<span class="tag got">${x.pct}% match</span>${x.now ? '<span class="tag">Free now</span>' : ''}`}
          <span class="tag">${SK[skl(u, r.g)]}</span>
          ${repTag(u)}
        </div>`;
      }).join('')}

      ${b ? `
        <div class="row" style="margin-top:8px">
          <b>Skill balance</b>
          <span class="tag ${b.score >= 80 ? 'got' : b.score < 60 ? 'warn' : ''}">${b.score}/100, ${b.verdict}</span>
        </div>` : ''}

      <div class="row" style="margin-top:12px">
        <button class="btn" data-a="qinv">Invite squad</button>
        <button class="btn ghost" data-a="qm">Search again</button>
      </div>
    </div>`;
  };


  /* ----- Tab 3: Oyun cədvəli ----- */
  SQ.sched = () => {
    const mine = sched(me);
    const others = pool();
    const cntAt = k => others.filter(u => sched(u).has(k)).length;   // həmin vaxt neçə oyunçu boşdur
    const nk = nowKey();

    // Cədvəli mənimlə üst-üstə düşən oyunçular
    const ranked = others
      .map(u => ({ u, ov: shared(mine, sched(u)) }))
      .filter(x => x.ov > 0)
      .sort((a, b) => b.ov - a.ov)
      .slice(0, 8);

    // Ən məşğul 3 vaxt
    const best = DAYS
      .flatMap(d => SLOTS.map(s => d + '|' + s[0]))
      .map(k => [k, cntAt(k)])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    return `
    <div class="card">
      <h3>When do you play?</h3>
      <small>Tap the times you are usually free. The number shows how many other players are free then.</small>

      <div class="sch">
        <span></span>
        ${SLOTS.map(s => `<b>${s[1]}<small>${s[2]}</small></b>`).join('')}

        ${DAYS.map(d => `
          <b>${d}</b>
          ${SLOTS.map(s => {
            const k = d + '|' + s[0];
            return `<button class="sc ${mine.has(k) ? 'on' : ''}" data-a="slot" data-v="${k}" aria-pressed="${mine.has(k)}">${cntAt(k)}</button>`;
          }).join('')}`).join('')}
      </div>

      <div class="row">
        <button class="btn ghost" data-a="slotpre">Evenings and weekends</button>
        <button class="btn ghost" data-a="slotclr">Clear all</button>
        <small>${cntAt(nk)} players are free right now.</small>
      </div>
    </div>

    <div class="card">
      <h3>Busiest times</h3>
      ${best.map(([k, c]) => `<span class="tag got">${slotName(k)}: ${c} players</span>`).join('')}
    </div>

    <h3 style="margin:18px 0 10px">Players who can play at the same time</h3>

    ${mine.size ? `
      <div class="grid">
        ${ranked.map(x => {
          const c = [...mine].filter(k => sched(x.u).has(k)).slice(0, 3);
          return `
          <div class="card">
            <div class="row">
              ${av(x.u.name, 's')}
              <a data-a="prof" data-v="${x.u.name}">${x.u.name}</a>
              <span class="tag got" style="margin-left:auto">${x.ov} shared</span>
            </div>
            <small>${c.map(slotName).join(', ')}</small>
            <div class="row" style="margin-top:8px">
              <button class="btn" data-a="invite" data-v="${x.u.name}|${sg()}|${mm(x.u, sg()).pct}">Invite to play</button>
              <button class="btn ghost" data-a="chat" data-v="${x.u.name}">Message</button>
            </div>
          </div>`;
        }).join('') || '<p class="mu">Nobody shares your times yet. Try adding more slots.</p>'}
      </div>`
    : '<p class="mu">Pick the times you usually play to see who is free at the same time.</p>'}`;
  };


  /* ----- Tab 4: Bacarıq balansı ----- */
  SQ.bal = () => {
    const g = sg();
    const sel = (flt.bal && flt.bal.length ? flt.bal : [me.name]).filter(n => U(n));   // seçilmiş oyunçular
    const everyone = [me, ...pool()];
    const b = sel.length > 1 ? bal(sel, g) : null;

    // Komandaya ən yaxşı əlavə olunacaq oyunçu
    let sug = null;
    if (sel.length && sel.length < 10) {
      sug = pool()
        .filter(u => !sel.includes(u.name))
        .map(u => ({ u, s: bal([...sel, u.name], g).score + repOf(u).sc / 100 }))
        .sort((a, c) => c.s - a.s)[0];
    }

    // 4+ oyunçu varsa iki komandaya böl
    const two = sel.length >= 4 ? split(sel, g) : null;

    return `
    <div class="card">
      ${gameBar(g)}
      <small style="display:block;margin:8px 0">Select the players in your team (up to 10). We check how even their skill levels are.</small>
      <div class="pick">
        ${everyone.map(u => `<button class="pk ${sel.includes(u.name) ? 'on' : ''}" data-a="balt" data-v="${u.name}">${av(u.name, 's')}${u.name} · ${SK[skl(u, g)]}</button>`).join('')}
      </div>
    </div>

    ${b ? `
      <div class="card">
        <h3>Team balance: ${b.score}/100</h3>
        <div class="bar"><i style="width:${b.score}%"></i></div>
        <p style="margin:8px 0 0"><b>${b.verdict}</b></p>
        <small>Average skill: ${SK[Math.round(b.avg)]} (${b.avg.toFixed(1)}/4), gap between best and weakest: ${b.spread} level${b.spread === 1 ? '' : 's'}</small>
        <div style="margin-top:8px">${sel.map(n => `<span class="tag">${n}: ${SK[skl(U(n), g)]}</span>`).join('')}</div>
      </div>`
    : '<div class="card"><small>Select at least two players to check the balance.</small></div>'}

    ${two ? `
      <div class="card">
        <h3>Fair two-team split</h3>
        <div class="grid">
          ${two.map((T, i) => `
            <div class="card">
              <b>Team ${i ? 'B' : 'A'}</b> <span class="tag got">avg ${mean(T, g)}</span>
              ${T.map(n => `
                <div class="row" style="margin:6px 0">
                  ${av(n, 's')}${n}<span class="tag" style="margin-left:auto">${SK[skl(U(n), g)]}</span>
                </div>`).join('')}
            </div>`).join('')}
        </div>
      </div>` : ''}

    ${sug ? `
      <div class="card">
        <h3>Suggested addition</h3>
        <div class="row">
          ${av(sug.u.name, 's')}
          <a data-a="prof" data-v="${sug.u.name}">${sug.u.name}</a>
          <span class="tag">${SK[skl(sug.u, g)]}</span>
          ${repTag(sug.u)}
          <button class="btn" data-a="balt" data-v="${sug.u.name}" style="margin-left:auto">Add to team</button>
        </div>
      </div>` : ''}`;
  };


  /* ---------- Matçmeykinq səhifəsi ---------- */

  V.matchmaking = () => {
    const t = flt.sq || 'match';

    return `
    <h2>Matchmaking</h2>
    <p class="mu" style="border:0;padding:0;text-align:left;margin:-8px 0 12px">Find teammates who fit your games, skill and schedule.</p>

    <div class="lbt">
      ${tabs.map(([k, n]) => `<button class="btn ${t === k ? '' : 'ghost'}" data-a="sqt" data-v="${k}">${n}</button>`).join('')}
    </div>

    ${SQ[t]()}`;
  };


  /* ---------- Profildə reputasiya kartı ---------- */

  const repCard = u => {
    const r = repOf(u);
    const own = u.name === me.name;
    const has = k => CMD().some(c => c.by === me.name && c.on === u.name && c.k === k);   // bu rəyi artıq vermişəm?
    const mineRep = REP().filter(x => x.by === me.name).length;

    return `
    <div class="card">
      <h3>Gaming reputation</h3>

      <div class="row">
        <div class="repn ${r.cls === 'warn' ? 'warn' : r.cls === '' ? 'mid' : ''}">${r.sc}</div>
        <div style="flex:1">
          <b>${r.tier}</b>${r.flag ? ' <span class="tag warn">Under review</span>' : ''}<br>
          <small>Based on teammate feedback, reports and activity.</small>
        </div>
      </div>

      <div style="margin-top:10px">
        ${r.subs.map(([n, v]) => `<div class="sqr"><small>${n}</small><div class="gbar"><i style="width:${v}%"></i></div></div>`).join('')}
      </div>

      <div style="margin-top:8px">
        ${RC.map(([k, n]) => `<span class="tag">${n}: ${r.by[k]}</span>`).join('')}
      </div>

      ${own
        ? `<small style="display:block;margin-top:8px">Reports against you: ${r.rp} (anonymous). Reports you filed: ${mineRep}.</small>
           ${(me.blk || []).length
             ? `<div style="margin-top:8px"><small>Hidden from your matches:</small> ${me.blk.map(n => `<a class="tag" data-a="unblk" data-v="${n}">${n} ✕</a>`).join('')}</div>`
             : ''}`
        : `<div class="row" style="margin-top:12px">
             ${RC.map(([k, n]) => `<button class="btn ${has(k) ? '' : 'ghost'}" data-a="cmd" data-v="${u.name}|${k}">${has(k) ? '✓ ' : '+ '}${n}</button>`).join('')}
             <button class="btn ghost" data-a="report" data-v="${u.name}" style="margin-left:auto">Report player</button>
           </div>`}
    </div>`;
  };


  /* ---------- Mövcud səhifələrə əlavələr (köhnə funksiyaları sarıyırıq) ---------- */

  // Profil: "Badges" kartından əvvəl reputasiya kartını əlavə et
  const _prof = V.prof;
  V.prof = () => {
    const h = _prof();
    const u = U(arg || me.name);
    const mt = h.match(/<div class="card">\s*<h3>Badges<\/h3>/);   // boşluqlara dözümlü
    const i = mt ? mt.index : -1;

    return i < 0 || !u ? h : h.slice(0, i) + repCard(u) + h.slice(i);
  };

  // Mesajlar: söhbət başlığına "Report" düyməsi əlavə et
  const _msg = V.msg;
  V.msg = () => {
    const h = _msg();

    return arg
      ? h.replace(
          new RegExp('<h3>' + arg + '</h3>\\s*<div class="th">'),
          `<div class="row" style="justify-content:space-between;margin-bottom:8px">
             <h3 style="margin:0">${arg}</h3>
             <button class="btn ghost" data-a="report" data-v="${arg}">Report</button>
           </div><div class="th">`
        )
      : h;
  };

  // Oyunçu tap: hər oyunçunun yanında reputasiya etiketi
  const _find = V.find;
  V.find = () => _find().replace(
    /(<a data-a="prof" data-v="([A-Za-z0-9_]+)">[^<]*<\/a>\s*)(<small>(?:Online|Offline)<\/small>)/g,
    (m, a, n, s) => a + s + (U(n) ? repTag(U(n)) : '')
  );


  /* ---------- Matçmeykinq hərəkətləri ---------- */

  Object.assign(A, {

    // Tab dəyiş
    sqt: v => { flt.sq = v; R(); },

    // Öz bacarıq səviyyəni təyin et
    mysk: v => {
      const [g, i] = v.split('|');
      me.skill = me.skill || {};
      me.skill[g] = +i;
      save();
      R();
    },

    // Oynamağa dəvət et (mesaj göndərir)
    invite: v => {
      const [n, g, p] = v.split('|');
      dm(n, 'Hey! Our match is ' + p + '%. Want to play ' + gm(g).n + ' together?');
      toast('Invite sent to ' + n);
      view = 'msg';
      arg = n;
      R();
    },

    // Cədvəldə vaxtı seç / sil
    slot: v => {
      me.sched = me.sched || [];
      const i = me.sched.indexOf(v);
      i < 0 ? me.sched.push(v) : me.sched.splice(i, 1);

      if (!me.sx) {                     // ilk dəfə: +5 XP
        me.sx = 1;
        xp(5);
        toast('Schedule started: +5 XP');
      }

      save();
      R();
    },

    // Cədvəli təmizlə
    slotclr: () => { me.sched = []; save(); R(); },

    // Hazır: həftə içi axşamlar + həftə sonu
    slotpre: () => {
      me.sched = [
        ...['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(d => d + '|e'),
        ...['Sat', 'Sun'].flatMap(d => ['a', 'e', 'n'].map(s => d + '|' + s))
      ];
      save();
      R();
    },

    // Sürətli matç: 1.3 saniyə "axtarır", sonra nəticə göstərir
    qm: () => {
      flt.qs = 1;
      R();

      setTimeout(() => {
        flt.qs = 0;
        if (!me) return;

        const g = sg();
        const n = +(flt.qsz || 3) - 1;     // özümüzdən başqa neçə nəfər lazımdır
        const nk = nowKey();

        const L = pool()
          .map(u => {
            const m = mm(u, g);
            const gap = Math.abs(skl(me, g) - skl(u, g));
            const now = sched(u).has(nk);

            return {
              u, m, gap, now,
              s: m.pct + (on(u) ? 8 : -10) + (now ? 10 : 0) - gap * 6 + Math.random() * 6
            };
          })
          .filter(x => x.m.r.sc >= 50 && x.gap <= 2)     // reputasiya ≥ 50, bacarıq fərqi ≤ 2
          .sort((a, b) => b.s - a.s);

        flt.qr = {
          g,
          list: L.slice(0, n).map(x => ({ n: x.u.name, pct: x.m.pct, now: x.now }))
        };

        if (view === 'matchmaking') R();
      }, 1300);
    },

    // Bütün komandaya dəvət göndər
    qinv: () => {
      const r = flt.qr;
      if (!r || !r.list.length) return;

      r.list.forEach(x => dm(x.n, 'Hey! Quick match for ' + gm(r.g).n + '. Want to squad up now?'));

      xp(5);
      toast('Invites sent to ' + r.list.length + ' players');
      view = 'msg';
      arg = r.list[0].n;
      R();
    },

    // Balans üçün oyunçu əlavə et / çıxar (max 10)
    balt: v => {
      const s = (flt.bal && flt.bal.length ? flt.bal : [me.name]).slice();
      const i = s.indexOf(v);

      if (i < 0) {
        if (s.length >= 10) return toast('Up to 10 players');
        s.push(v);
      } else {
        s.splice(i, 1);
      }

      flt.bal = s;
      R();
    },

    // Komanda yoldaşı rəyi ver / geri götür
    cmd: v => {
      const [n, k] = v.split('|');
      if (n === me.name || !U(n)) return;

      const L = CMD();
      const i = L.findIndex(c => c.by === me.name && c.on === n && c.k === k);

      if (i < 0) {
        L.push({ by: me.name, on: n, k, t: Date.now() });
        toast('Feedback sent to ' + n);
      } else {
        L.splice(i, 1);
      }

      save();
      R();
    },

    // Şikayət pəncərəsini aç
    report: v => {
      if (!U(v) || v === me.name) return;

      modal(`
        <h3>Report ${E(v)}</h3>
        <p class="mu" style="margin:6px 0 10px">Tell us what happened. Reports are anonymous and help keep Gameverse friendly.</p>

        <select id="rr" style="width:100%">${RR.map(x => `<option>${x}</option>`).join('')}</select>
        <textarea id="rn" rows="3" maxlength="300" placeholder="Describe what happened (optional)" style="margin-top:8px"></textarea>

        <label class="setting-toggle">
          <span>Hide this player from my matches</span>
          <input type="checkbox" id="rh" checked>
        </label>

        <div class="row" style="justify-content:flex-end;margin-top:12px">
          <button class="btn ghost" data-x>Cancel</button>
          <button class="btn" data-a="rsend" data-v="${E(v)}">Submit report</button>
        </div>`);
    },

    // Şikayəti göndər
    rsend: v => {
      const k    = $('#rr') ? $('#rr').value : RR[0];
      const note = ($('#rn') ? $('#rn').value : '').trim().slice(0, 300);
      const hide = $('#rh') && $('#rh').checked;
      const o    = document.querySelector('.ov');

      if (o) o.remove();
      if (!U(v) || v === me.name) return;

      // Eyni oyunçunu gündə bir dəfə şikayət etmək olar
      if (REP().some(r => r.by === me.name && r.on === v && Date.now() - r.t < 864e5)) {
        return toast('You already reported this player today.');
      }

      REP().push({ id: Date.now(), by: me.name, on: v, k, n: note, t: Date.now() });

      // Oyunçunu gizlət və izləməkdən çıx
      if (hide) {
        me.blk = me.blk || [];
        if (!me.blk.includes(v)) me.blk.push(v);

        const i = me.fol.indexOf(v);
        if (i >= 0) me.fol.splice(i, 1);
      }

      save();
      toast('Report sent. Thanks for keeping Gameverse safe.');
      R();
    },

    // Bloku aç
    unblk: v => {
      me.blk = (me.blk || []).filter(n => n !== v);
      save();
      R();
    }
  });


  /* ---------- Naviqasiyaya "Matchmaking" əlavə et (4-cü yerə) ---------- */

  NAV.splice(4, 0, ['matchmaking', 'Matchmaking']);
  NI.matchmaking = 'pad';


  /* ---------- Əlavə tərcümələr (az, ru, tr) ---------- */

  Object.assign(I18N, {
    "Matchmaking": ["Matç axtarışı", "Подбор игроков", "Eşleştirme"],
    "Find teammates who fit your games, skill and schedule.": ["Oyunlarına, səviyyənə və cədvəlinə uyğun komanda yoldaşları tap.", "Найдите напарников по играм, уровню и расписанию.", "Oyunlarına, seviyene ve programına uyan takım arkadaşları bul."],
    "Smart matching": ["Ağıllı uyğunlaşdırma", "Умный подбор", "Akıllı eşleştirme"],
    "Quick match": ["Sürətli matç", "Быстрый матч", "Hızlı eşleşme"],
    "Play schedule": ["Oyun cədvəli", "Расписание игр", "Oyun programı"],
    "Skill balance": ["Səviyyə balansı", "Баланс навыков", "Beceri dengesi"],
    "Your skill": ["Sənin səviyyən", "Ваш уровень", "Seviyen"],
    "Match % combines game, skill level, shared play times, reputation and communities.": ["Uyğunluq faizi oyunu, səviyyəni, ortaq oyun vaxtlarını, reputasiyanı və icmaları nəzərə alır.", "Процент совпадения учитывает игру, уровень, общее время, репутацию и сообщества.", "Eşleşme yüzdesi oyunu, seviyeyi, ortak zamanları, itibarı ve toplulukları hesaba katar."],
    " Set your play schedule to improve results.": [" Nəticələri yaxşılaşdırmaq üçün oyun cədvəlini doldur.", " Укажите расписание, чтобы улучшить результаты.", " Sonuçları iyileştirmek için oyun programını doldur."],
    "% match": ["% uyğunluq", "% совпадение", "% eşleşme"],
    "shared play times": ["ortaq oyun vaxtı", "общих слотов", "ortak oyun zamanı"],
    "No shared play times yet": ["Hələ ortaq oyun vaxtı yoxdur", "Общего времени пока нет", "Henüz ortak zaman yok"],
    "Invite to play": ["Oynamağa dəvət et", "Пригласить играть", "Oynamaya davet et"],
    "No players available yet.": ["Hələ əlçatan oyunçu yoxdur.", "Пока нет доступных игроков.", "Henüz uygun oyuncu yok."],
    "Squad size": ["Komanda ölçüsü", "Размер отряда", "Takım boyutu"],
    "Find match now": ["İndi matç tap", "Найти матч", "Şimdi eşleşme bul"],
    "Picks online players with a similar skill level, good reputation and the best chance of playing right now.": ["Oxşar səviyyəli, yaxşı reputasiyalı və indi oynamaq şansı yüksək olan onlayn oyunçuları seçir.", "Выбирает онлайн-игроков с похожим уровнем и хорошей репутацией, готовых играть сейчас.", "Benzer seviyeli, iyi itibarlı ve şu an oynama ihtimali yüksek çevrimiçi oyuncuları seçer."],
    "Searching for teammates…": ["Komanda yoldaşları axtarılır…", "Ищем напарников…", "Takım arkadaşları aranıyor…"],
    "No match found": ["Matç tapılmadı", "Матч не найден", "Eşleşme bulunamadı"],
    "Nobody suitable is available right now. Try another game or a smaller squad.": ["Hazırda uyğun oyunçu yoxdur. Başqa oyun və ya daha kiçik komanda sına.", "Сейчас нет подходящих игроков. Попробуйте другую игру или меньший отряд.", "Şu an uygun oyuncu yok. Başka bir oyun veya daha küçük bir takım dene."],
    "Your squad for ": ["Sənin komandan: ", "Ваш отряд для ", "Takımın: "],
    "Free now": ["İndi boşdur", "Свободен сейчас", "Şu an müsait"],
    "Invite squad": ["Komandanı dəvət et", "Пригласить отряд", "Takımı davet et"],
    "Search again": ["Yenidən axtar", "Искать снова", "Tekrar ara"],
    "When do you play?": ["Nə vaxt oynayırsan?", "Когда вы играете?", "Ne zaman oynuyorsun?"],
    "Tap the times you are usually free. The number shows how many other players are free then.": ["Adətən boş olduğun vaxtları seç. Rəqəm həmin vaxt neçə oyunçunun boş olduğunu göstərir.", "Отметьте время, когда вы обычно свободны. Число показывает, сколько игроков свободно в это время.", "Genelde müsait olduğun zamanları seç. Sayı, o saatte kaç oyuncunun müsait olduğunu gösterir."],
    "Evenings and weekends": ["Axşamlar və həftə sonları", "Вечера и выходные", "Akşamlar ve hafta sonları"],
    "Clear all": ["Hamısını təmizlə", "Очистить всё", "Hepsini temizle"],
    "players are free right now.": ["oyunçu indi boşdur.", "игроков свободно сейчас.", "oyuncu şu an müsait."],
    "Busiest times": ["Ən məşğul vaxtlar", "Самое популярное время", "En yoğun zamanlar"],
    "Players who can play at the same time": ["Eyni vaxtda oynaya bilən oyunçular", "Игроки, которые могут играть в то же время", "Aynı zamanda oynayabilen oyuncular"],
    "Nobody shares your times yet. Try adding more slots.": ["Hələ vaxtların heç kimlə üst-üstə düşmür. Daha çox vaxt əlavə et.", "Ваше время пока ни с кем не совпадает. Добавьте больше слотов.", "Zamanların henüz kimseyle çakışmıyor. Daha fazla zaman ekle."],
    "Pick the times you usually play to see who is free at the same time.": ["Eyni vaxtda kimin boş olduğunu görmək üçün adətən oynadığın vaxtları seç.", "Выберите время, когда вы обычно играете, чтобы увидеть, кто свободен тогда же.", "Aynı anda kimin müsait olduğunu görmek için genelde oynadığın zamanları seç."],
    "Select the players in your team (up to 10). We check how even their skill levels are.": ["Komandandakı oyunçuları seç (10-a qədər). Səviyyələrinin nə qədər bərabər olduğunu yoxlayırıq.", "Выберите игроков команды (до 10). Мы проверим, насколько ровен их уровень.", "Takımındaki oyuncuları seç (en fazla 10). Seviyelerinin ne kadar dengeli olduğunu kontrol ederiz."],
    "Team balance: ": ["Komanda balansı: ", "Баланс команды: ", "Takım dengesi: "],
    "Well balanced": ["Yaxşı balanslaşdırılıb", "Хорошо сбалансирована", "İyi dengelenmiş"],
    "Playable, small skill gap": ["Oynanılandır, səviyyə fərqi azdır", "Играбельно, небольшой разрыв", "Oynanabilir, küçük seviye farkı"],
    "Unbalanced, big skill gap": ["Balanssızdır, səviyyə fərqi böyükdür", "Не сбалансирована, большой разрыв", "Dengesiz, büyük seviye farkı"],
    "Select at least two players to check the balance.": ["Balansı yoxlamaq üçün ən azı iki oyunçu seç.", "Выберите минимум двух игроков для проверки баланса.", "Dengeyi kontrol etmek için en az iki oyuncu seç."],
    "Fair two-team split": ["Ədalətli iki komandaya bölgü", "Честное деление на две команды", "Adil iki takım ayrımı"],
    "Suggested addition": ["Təklif olunan əlavə", "Рекомендуемое дополнение", "Önerilen ekleme"],
    "Add to team": ["Komandaya əlavə et", "Добавить в команду", "Takıma ekle"],
    "Gaming reputation": ["Oyun reputasiyası", "Игровая репутация", "Oyun itibarı"],
    "Based on teammate feedback, reports and activity.": ["Komanda yoldaşlarının rəyinə, şikayətlərə və fəaliyyətə əsaslanır.", "На основе отзывов напарников, жалоб и активности.", "Takım arkadaşı geri bildirimlerine, şikayetlere ve etkinliğe dayanır."],
    "Under review": ["Yoxlanılır", "На проверке", "İnceleniyor"],
    "Reliable": ["Etibarlı", "Надёжный", "Güvenilir"],
    "Team player": ["Komanda oyunçusu", "Командный игрок", "Takım oyuncusu"],
    "Friendly": ["Mehriban", "Дружелюбный", "Arkadaş canlısı"],
    "Trusted": ["Etibarlı oyunçu", "Проверенный", "Güvenilir oyuncu"],
    "Report player": ["Oyunçunu şikayət et", "Пожаловаться на игрока", "Oyuncuyu şikayet et"],
    "Submit report": ["Şikayəti göndər", "Отправить жалобу", "Şikayeti gönder"],
    "Tell us what happened. Reports are anonymous and help keep Gameverse friendly.": ["Nə baş verdiyini yaz. Şikayətlər anonimdir və Gameverse-i dostcanlı saxlamağa kömək edir.", "Расскажите, что произошло. Жалобы анонимны и помогают сохранять дружелюбную атмосферу.", "Ne olduğunu anlat. Şikayetler anonimdir ve Gameverse'ü dostane tutmaya yardım eder."],
    "Insults or harassment": ["Təhqir və ya təqib", "Оскорбления или травля", "Hakaret veya taciz"],
    "Hate speech": ["Nifrət ritorikası", "Язык вражды", "Nefret söylemi"],
    "Cheating or exploits": ["Fırıldaq və ya bug istifadəsi", "Читерство или эксплойты", "Hile veya açık kullanımı"],
    "Griefing or trolling": ["Qəsdən oyunu pozmaq və ya trollamaq", "Гриферство или троллинг", "Oyunu bozma veya trollük"],
    "Spam or scams": ["Spam və ya fırıldaqçılıq", "Спам или мошенничество", "Spam veya dolandırıcılık"],
    "Describe what happened (optional)": ["Nə baş verdiyini yaz (istəyə görə)", "Опишите, что произошло (необязательно)", "Ne olduğunu açıkla (isteğe bağlı)"],
    "Hide this player from my matches": ["Bu oyunçunu uyğunluqlarımdan gizlət", "Скрыть этого игрока из подбора", "Bu oyuncuyu eşleşmelerimden gizle"],
    "Report sent. Thanks for keeping Gameverse safe.": ["Şikayət göndərildi. Gameverse-i təhlükəsiz saxladığın üçün təşəkkürlər.", "Жалоба отправлена. Спасибо, что заботитесь о безопасности Gameverse.", "Şikayet gönderildi. Gameverse'ü güvenli tuttuğun için teşekkürler."],
    "You already reported this player today.": ["Bu oyunçunu bu gün artıq şikayət etmisən.", "Вы уже жаловались на этого игрока сегодня.", "Bu oyuncuyu bugün zaten şikayet ettin."],
    "Hidden from your matches:": ["Uyğunluqlarından gizlədilənlər:", "Скрыты из подбора:", "Eşleşmelerinden gizlenenler:"]
  });

})();
