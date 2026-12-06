/* =====================================================
   06-views.js
   Səhifələr (views): post kartı, oyun kartı, Home,
   Explore, Find, Messages, Leaderboard, Profile,
   Settings, Game, Search, Communities + R() render
   ===================================================== */

/* ---------- Postlar üçün avtomatik etiketləmə ---------- */

// Oyun janrından icma id-sini təyin edir
const GCM = g =>
    /shoot|battle/i.test(g)           ? 'fps'
  : /mmo|open|adventure/i.test(g)     ? 'rpg'
  : /moba|sport/i.test(g)             ? 'esp'
  : /racing/i.test(g)                 ? 'race'
  : /strateg/i.test(g)                ? 'strat'
  : /platform|metroid/i.test(g)       ? 'indie'
  :                                     'newb';

// Postun mətninə baxıb oyun və icma etiketini təyin edir
function inferTag(p) {
  const t = (p.x || '').toLowerCase();

  // Oyun adı mətndə keçirsə — oyunu təyin et
  if (!p.g) {
    const g = G.find(x => t.includes(x.n.toLowerCase()));
    if (g) p.g = g.id;
  }

  // İcmanı dilə görə təyin et
  if (!p.cm) {
    if (/[əğış]/.test(t) && /[ə]/.test(t)) p.cm = 'az';
    else if (/[а-яё]/.test(t))             p.cm = 'ru';
    else if (p.g && gm(p.g))               p.cm = GCM(gm(p.g).g);
  }
}


/* ---------- Post kartı ---------- */

const pc = p => `
<article class="card">
  <div class="row">
    ${av(p.u)}
    <div>
      <a data-a="prof" data-v="${p.u}">${p.u}</a>
      <small>${ago(p.t)}</small>
    </div>

    <span class="row" style="margin-left:auto;gap:6px">
      ${p.g
        ? `<span class="gt" data-a="game" data-v="${p.g}" style="cursor:pointer;--g:${GI[p.g][1]}">${gi(p.g, 's')}${gm(p.g).n}</span>`
        : '<span class="tag">General</span>'}
      ${p.cm
        ? `<a class="tag" data-a="com" data-v="${p.cm}">${cm(p.cm).n}</a>`
        : '<span class="tag">General</span>'}
    </span>
  </div>

  <p>${E(p.x)}</p>
  ${p.img ? `<img class="pi" src="${p.img}" alt="Post photo">` : ''}

  <div class="row">
    <button class="act ${p.l.includes(me.name) ? 'on' : ''}" data-a="like" data-v="${p.id}" data-tip="Like" aria-label="Like">${ic('heart', 16)}${p.l.length}</button>
    <span class="act">${ic('msg', 16)}${p.c.length}</span>
  </div>

  ${p.c.map(c => `<div class="cm"><b>${c.u}</b> ${E(c.x)}</div>`).join('')}

  <input class="ci" data-p="${p.id}" placeholder="Write a comment and press Enter">
</article>`;


/* ---------- Oyun kartı ---------- */

function gc(x) {
  const my = (db.r[x.id] || {})[me.name];                                   // mənim rəyim
  const rv = Object.entries(db.r[x.id] || {}).filter(e => e[1].t).slice(-2); // son 2 rəy

  return `
  <div class="card gc" style="--g:${GI[x.id][1]}">
    <img class="cv" data-a="game" data-v="${x.id}" src="${cover(x.id)}" alt="${x.n} cover">

    <div class="row">
      ${gi(x.id)}
      <h3 style="margin:0;flex:1"><a data-a="game" data-v="${x.id}">${x.n}</a></h3>
      <button class="act gold ${me.fav.includes(x.id) ? 'on' : ''}" data-a="fav" data-v="${x.id}" data-tip="Favorite" aria-label="Favorite">${ic('star', 18)}</button>
    </div>

    <small>${x.g}, ${x.p}</small>
    <p>${x.d}</p>

    <div class="tag">★ ${avg(x.id)} (${cnt(x.id)})</div>
    <div>
      <span class="tag">+ ${x.pro}</span>
      <span class="tag">− ${x.con}</span>
    </div>

    <!-- Kitabxanaya əlavə et -->
    <div class="row" style="margin:8px 0">
      <select data-c="st" data-v="${x.id}">
        <option value="">Add to library</option>
        ${[['play', 'Playing'], ['done', 'Completed'], ['want', 'Want to play']]
          .map(([k, t]) => `<option value="${k}" ${me.st[x.id] === k ? 'selected' : ''}>${t}</option>`).join('')}
      </select>
    </div>

    <!-- Bal və qısa rəy -->
    <div class="row">
      <select id="s_${x.id}" aria-label="Score">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<option ${my && my.s === n ? 'selected' : ''}>${n}</option>`).join('')}
      </select>
      <input id="t_${x.id}" value="${my ? E(my.t || '') : ''}" placeholder="Short review" style="flex:1;min-width:100px">
      <button class="btn" data-a="rate" data-v="${x.id}">Rate</button>
    </div>

    ${rv.map(([u, r]) => `<div class="cm"><b>${u}</b> ${r.s}/10, ${E(r.t)}</div>`).join('')}
  </div>`;
}


/* =====================================================
   SƏHİFƏLƏR: V.home, V.explore, V.find, V.msg, V.lb, V.prof, V.settings
   ===================================================== */

const V = {

  /* ---------- Ana səhifə (feed) ---------- */
  home() {
    const f = flt.f || 'new';                       // filtr: new / top / fol
    const sc = p => p.l.length + p.c.length;        // populyarlıq balı
    let ps = [...db.p];

    if (f === 'fol') ps = ps.filter(p => me.fol.includes(p.u) || p.u === me.name);
    ps.sort(f === 'top' ? (a, b) => sc(b) - sc(a) : (a, b) => b.t - a.t);

    // Gündəlik tapşırıqlar
    const d = D();
    const ch = [
      ['Post once',                                  d.p >= 1],
      ['Like 3 posts (' + Math.min(d.l, 3) + '/3)',  d.l >= 3],
      ['Rate a game',                                d.r >= 1]
    ];

    return `
    <div class="cols">
      <div>
        <!-- Yeni post yazmaq -->
        <div class="card">
          <textarea id="px" rows="2" placeholder="What are you playing, ${me.name}?"></textarea>

          <div class="row" style="margin-top:8px">
            <select id="pg">
              <option value="">Game (optional)</option>
              ${gopt()}
            </select>

            <select id="pc" data-c="community">
              <option value="">Community (optional)</option>
              ${COM.map(c => `<option value="${c.id}">${c.n}</option>`).join('')}
            </select>

            <label class="btn ghost">Photo<input type="file" accept="image/*" data-c="pi" hidden></label>
            <button class="btn" data-a="post">Post</button>

            <select data-c="flt" data-k="f">
              <option value="new" ${f === 'new' ? 'selected' : ''}>Latest</option>
              <option value="top" ${f === 'top' ? 'selected' : ''}>Trending</option>
              <option value="fol" ${f === 'fol' ? 'selected' : ''}>Following</option>
            </select>
          </div>
        </div>

        ${ps.map(pc).join('') || '<p class="mu">Nothing here yet. Follow players to fill this feed.</p>'}
      </div>

      <!-- Sağ panel -->
      <aside>
        <div class="card">
          <h3>Level ${LV(me.xp)}</h3>
          <div class="bar"><i style="width:${me.xp % 100}%"></i></div>
          <small>${me.xp} XP, ${me.streak}-day streak</small>
        </div>

        <div class="card">
          <h3>Daily challenges</h3>
          ${ch.map(([t, k]) => `<div>${k ? '✓' : '○'} ${t}</div>`).join('')}
          <small>Finish all three for +20 XP</small>
        </div>

        <div class="card">
          <h3>Communities</h3>
          ${COM.slice(0, 5).map(c => `
            <a class="row" data-a="com" data-v="${c.id}" style="margin:6px 0">
              <span class="gi s" style="--g:${c.c}">${ic(c.i, 15)}</span>${c.n}
            </a>`).join('')}
        </div>
      </aside>
    </div>`;
  },


  /* ---------- Explore (oyunları kəşf et) ---------- */
  explore() {
    const gn  = [...new Set(G.map(x => x.g))];     // bütün janrlar
    const fg  = flt.g || '';                        // seçilmiş janr
    const fg2 = me.fav.map(i => gm(i).g);           // sevimli oyunların janrları

    // Tövsiyələr: sevimli janrlara uyğun və yüksək reytinqli 3 oyun
    const rec = G
      .filter(x => !me.fav.includes(x.id))
      .sort((a, b) => (fg2.includes(b.g) - fg2.includes(a.g)) || (avg(b.id) - avg(a.id)))
      .slice(0, 3);

    // Müqayisə üçün seçilmiş iki oyun
    const a  = gm(flt.c1);
    const b  = gm(flt.c2);
    const co = ['<option value="">Choose a game</option>'];

    return `
    <h2>Explore games</h2>

    <h3>Recommended for you</h3>
    <div class="grid" style="margin-bottom:16px">${rec.map(gc).join('')}</div>

    <!-- İki oyunu müqayisə et -->
    <div class="card">
      <h3>Compare two games</h3>
      <div class="row">
        <select data-c="cmp" data-k="c1">${co}${gopt(flt.c1)}</select>
        <select data-c="cmp" data-k="c2">${co}${gopt(flt.c2)}</select>
      </div>

      ${a && b ? `
        <div class="wide">
          <table>
            <tr><th></th><th>${a.n}</th><th>${b.n}</th></tr>
            ${[
              ['Genre',     x => x.g],
              ['Platforms', x => x.p],
              ['Rating',    x => avg(x.id)],
              ['Pro',       x => x.pro],
              ['Con',       x => x.con]
            ].map(([l, f]) => `<tr><td>${l}</td><td>${f(a)}</td><td>${f(b)}</td></tr>`).join('')}
          </table>
        </div>` : ''}
    </div>

    <!-- Bütün oyunlar -->
    <div class="row" style="margin-bottom:10px">
      <h3 style="margin:0">All games</h3>
      <select data-c="flt" data-k="g">
        <option value="">All genres</option>
        ${opt(gn, fg)}
      </select>
    </div>

    <div class="grid">${G.filter(x => !fg || x.g === fg).map(gc).join('')}</div>`;
  },


  /* ---------- Oyunçu tap ---------- */
  find() {
    const f = flt;

    // Filtrlənmiş sessiyalar (yeni olanlar əvvəldə)
    const qs = db.q
      .filter(q => (!f.fg || q.g === f.fg) && (!f.fs || q.s === f.fs) && (!f.fl || q.l === f.fl))
      .reverse();

    // Oyunçular
    const pl = db.u.filter(u => u.name !== me.name && (!f.fg || u.fav.includes(f.fg)));

    return `
    <h2>Find players</h2>

    <!-- Sessiya yarat -->
    <div class="card">
      <h3>Create a session</h3>
      <div class="row">
        <select id="qg">${gopt()}</select>
        <select id="qs">${opt(SK)}</select>
        <select id="ql">${opt(LG)}</select>
        <input id="qw" placeholder="When (e.g. Fri 20:00)">
      </div>
      <div class="row" style="margin-top:8px">
        <input id="qn" placeholder="Note for teammates" style="flex:1;min-width:160px">
        <button class="btn" data-a="lfg">Post session</button>
      </div>
    </div>

    <!-- Filtr -->
    <div class="row" style="margin-bottom:10px">
      <b>Filter</b>
      <select data-c="flt" data-k="fg"><option value="">Any game</option>${gopt(f.fg)}</select>
      <select data-c="flt" data-k="fs"><option value="">Any skill</option>${opt(SK, f.fs)}</select>
      <select data-c="flt" data-k="fl"><option value="">Any language</option>${opt(LG, f.fl)}</select>
    </div>

    <!-- Sessiya kartları -->
    <div class="grid">
      ${qs.map(q => `
        <div class="card">
          <div class="row">
            ${av(q.u, 's')}
            <a data-a="prof" data-v="${q.u}">${q.u}</a>
            <i class="dot ${on(U(q.u)) ? 'up' : ''}"></i>
          </div>

          <h3 style="margin-top:8px;display:flex;align-items:center;gap:8px">${gi(q.g, 's')}${gm(q.g).n}</h3>

          <span class="tag">${q.s}</span>
          <span class="tag">${q.l}</span>
          <span class="tag">${E(q.w || 'Anytime')}</span>
          <p>${E(q.n || '')}</p>

          ${q.u !== me.name ? `<button class="btn" data-a="join" data-v="${q.id}">Ask to join</button>` : ''}
        </div>`).join('') || '<p class="mu">No sessions match. Post one above.</p>'}
    </div>

    <!-- Oyunçular -->
    <h3 style="margin-top:18px">Players</h3>
    <div class="grid">
      ${pl.map(u => `
        <div class="card">
          <div class="row">
            ${av(u.name, 's')}
            <a data-a="prof" data-v="${u.name}">${u.name}</a>
            <small>${on(u) ? 'Online' : 'Offline'}</small>
          </div>

          <small>Level ${LV(u.xp)}, ${u.fav.map(i => gm(i).n).join(', ') || 'No favorites yet'}</small>

          <div class="row" style="margin-top:8px">
            <button class="btn ghost" data-a="fol" data-v="${u.name}">${me.fol.includes(u.name) ? 'Unfollow' : 'Follow'}</button>
            <button class="btn" data-a="chat" data-v="${u.name}">Message</button>
          </div>
        </div>`).join('')}
    </div>`;
  },


  /* ---------- Mesajlar ---------- */
  msg() {
    // Bu istifadəçi ilə yazışma olub?
    const talked = n => db.m.some(m => (m.f === me.name && m.t === n) || (m.t === me.name && m.f === n));

    // Söhbət siyahısı: izlədiklərim, məni izləyənlər, yazışdıqlarım
    const o = db.u.filter(u =>
      u.name !== me.name &&
      (me.fol.includes(u.name) || (u.fol || []).includes(me.name) || talked(u.name) || u.name === arg)
    );

    // Açıq söhbətin mesajları
    const th = db.m.filter(m => (m.f === me.name && m.t === arg) || (m.t === me.name && m.f === arg));

    return `
    <h2>Messages</h2>
    <div class="msg">
      <div class="card list">
        ${o.map(u => `
          <a class="pr ${arg === u.name ? 'on' : ''}" data-a="chat" data-v="${u.name}">
            ${av(u.name, 's')}${u.name}<i class="dot ${on(u) ? 'up' : ''}"></i>
          </a>`).join('') ||
          '<small>Follow players to chat with them. Only friends and past chats appear here.</small>'}
      </div>

      <div class="card">
        ${arg ? `
          <h3>${arg}</h3>
          <div class="th">
            ${th.map(m => `<div class="b ${m.f === me.name ? 'me' : ''}">${E(m.x)}</div>`).join('') || '<small>No messages yet. Say hi.</small>'}
          </div>
          <div class="row">
            <input id="mx" placeholder="Message" style="flex:1">
            <button class="btn" data-a="send">Send</button>
          </div>`
        : '<small>Pick a player to start chatting.</small>'}
      </div>
    </div>`;
  },


  /* ---------- Liderlər cədvəli ---------- */
  lb() {
    const tab = flt.lb || 'xp';
    const T = [['xp', 'Top XP'], ['posts', 'Most active'], ['rate', 'Top critics'], ['streak', 'Longest streak']];
    const unit = { xp: 'XP', posts: 'posts', rate: 'ratings', streak: 'days' }[tab];

    // Hər oyunçu üçün statistika
    const rows = db.u.map(u => ({
      u,
      xp:     u.xp,
      posts:  db.p.filter(p => p.u === u.name).length,
      rate:   Object.values(db.r).filter(o => o[u.name]).length,
      fol:    db.u.filter(x => x.fol.includes(u.name)).length,
      streak: u.streak || 0,
      b:      badges(u).filter(x => x[1]).length
    }));

    rows.sort((a, b) => b[tab] - a[tab] || b.xp - a.xp);

    const idx = rows.findIndex(r => r.u.name === me.name);
    const mr  = rows[idx];        // mənim sətrim
    const ab  = rows[idx - 1];    // məndən bir yuxarıdakı

    // Podium (1, 2, 3-cü yer)
    const pod = (r, k) => {
      if (!r) return '';
      const first = k === 1;

      return `
      <div class="pod p${k}">
        ${first ? `<span class="crown">${ic('crown', 28)}</span><span class="tagc">Champion</span>` : ''}
        ${medal(k, first ? 46 : 36)}
        ${av(r.u.name, 'l')}
        <b class="nm ${first ? 'champ' : ''}"><a data-a="prof" data-v="${r.u.name}">${r.u.name}</a></b>
        <div class="val">${r[tab]} <small>${unit}</small></div>
        <div class="sub">Level ${LV(r.u.xp)} · ${r.u.xp} XP · ${r.streak}-day streak</div>
      </div>`;
    };

    return `
    <h2>Leaderboard</h2>
    <p class="mu" style="border:0;padding:0;text-align:left;margin:-8px 0 12px">Climb the ranks by earning XP, posting, reviewing games and keeping your streak alive.</p>

    <div class="lbt">
      ${T.map(([k, t]) => `<button class="btn ${tab === k ? '' : 'ghost'}" data-a="lbs" data-v="${k}">${t}</button>`).join('')}
    </div>

    <div class="podium">${pod(rows[1], 2)}${pod(rows[0], 1)}${pod(rows[2], 3)}</div>

    <!-- Mənim yerim -->
    <div class="card">
      <div class="row">
        <span class="gi">${ic('trophy')}</span>
        <div style="flex:1">
          <h3 style="margin:0">Your rank: #${idx + 1} of ${rows.length}</h3>
          <small>
            ${idx === 0
              ? 'You are leading. Keep it up!'
              : `${Math.max(1, ab[tab] - mr[tab] + 1)} ${unit} to pass ${ab.u.name}`}
            · ${100 - me.xp % 100} XP to level ${LV(me.xp) + 1}
          </small>
        </div>
      </div>
    </div>

    <!-- Tam cədvəl -->
    <div class="card wide">
      <table>
        <tr>
          <th>#</th><th>Player</th><th>Level</th><th>XP</th><th>Posts</th>
          <th>Ratings</th><th>Followers</th><th>Streak</th><th>Badges</th>
        </tr>
        ${rows.map((r, i) => `
          <tr class="${r.u.name === me.name ? 'meR' : ''}">
            <td><span class="rk">${i < 3 ? medal(i + 1, 22) : i + 1}</span></td>
            <td>
              ${av(r.u.name, 's')}
              <a data-a="prof" data-v="${r.u.name}" ${i === 0 ? 'class="champ" style="font-size:15px!important"' : ''}>${r.u.name}</a>
              ${r.u.name === me.name ? ' <span class="tag got">You</span>' : ''}
            </td>
            <td>${LV(r.u.xp)}<span class="bar lvb"><i style="width:${r.u.xp % 100}%"></i></span></td>
            <td>${r.xp}</td>
            <td>${r.posts}</td>
            <td>${r.rate}</td>
            <td>${r.fol}</td>
            <td>${r.streak} days</td>
            <td>${r.b}/6</td>
          </tr>`).join('')}
      </table>
    </div>`;
  },


  /* ---------- Profil ---------- */
  prof() {
    const u   = U(arg || me.name);
    const own = u.name === me.name;                                   // öz profilimdir?
    const ps  = db.p.filter(p => p.u === u.name);
    const fo  = db.u.filter(x => x.fol.includes(u.name)).length;      // izləyici sayı
    const T   = Object.values(db.r).filter(o => o[u.name]).length;    // rəy sayı

    // Üç oyun siyahısı: sevimli, oynadığı, bitirdiyi
    const lists = [
      ['Favorite games',    'fav', 'Pick up to 5 favorites.',          x => u.fav.includes(x.id),               x => x.id],
      ['Currently playing', 'pst', 'Games you are playing right now.', x => (u.st || {})[x.id] === 'play',      x => 'play|' + x.id],
      ['Completed games',   'pst', 'Games you have finished.',        x => (u.st || {})[x.id] === 'done',      x => 'done|' + x.id]
    ];

    return `
    <div class="card">
      <div class="row">
        ${av(u.name, 'l')}
        <div style="flex:1">
          <h2 style="margin:0">${u.name}<i class="dot ${on(u) ? 'up' : ''}"></i></h2>
          <small>Level ${LV(u.xp)}, ${u.xp} XP</small>
          <div class="bar"><i style="width:${u.xp % 100}%"></i></div>
        </div>

        ${own ? '' : `
          <button class="btn ghost" data-a="fol" data-v="${u.name}">${me.fol.includes(u.name) ? 'Unfollow' : 'Follow'}</button>
          <button class="btn" data-a="chat" data-v="${u.name}">Message</button>`}
      </div>

      ${own ? `
        <textarea id="bio" rows="2" style="margin-top:10px">${E(u.bio)}</textarea>
        <button class="btn" style="margin-top:6px" data-a="bio">Save bio</button>
        <label class="btn ghost" style="display:inline-block;margin-top:6px">Upload photo<input type="file" accept="image/*" data-c="ph" hidden></label>`
      : `<p>${E(u.bio)}</p>`}
    </div>

    <div class="card">
      <h3>Stats</h3>
      <span class="tag">${ps.length} posts</span>
      <span class="tag">${fo} followers</span>
      <span class="tag">${u.fol.length} following</span>
      <span class="tag">${T} ratings</span>
      <span class="tag">${u.streak}-day streak</span>
    </div>

    <div class="card">
      <h3>Badges</h3>
      ${badges(u).map(([n, g]) => `<span class="tag ${g ? 'got' : ''}">${g ? '✓ ' : ''}${n}</span>`).join('')}
    </div>

    ${lists.map(([t, ac, h, f, v]) => `
      <div class="card">
        <h3>${t}</h3>
        ${own ? `
          <small>${h}</small>
          <div class="pick" style="margin-top:8px">
            ${G.map(x => {
              const o = f(x);
              return `<button class="pk ${o ? 'on' : ''}" data-a="${ac}" data-v="${v(x)}">${gi(x.id, 's')}${x.n}${o ? ic('chk', 14) : ''}</button>`;
            }).join('')}
          </div>`
        : (G.filter(f).map(x => `<a class="tag" data-a="game" data-v="${x.id}">${x.n}</a>`).join('') || '<small>None yet.</small>')}
      </div>`).join('')}

    ${ps.reverse().map(pc).join('')}`;
  },


  /* ---------- Parametrlər ---------- */
  settings() {
    const s = me.settings || (me.settings = {
      language: 'English',
      privacy: 'public',
      showOnline: true,
      notifications: true,
      showActivity: true
    });

    return `
    <h2>Settings</h2>
    <p class="mu">Manage your Gameverse account and experience.</p>

    <div class="settings-grid">

      <!-- Hesab və profil -->
      <section class="card">
        <div class="row">
          <span class="gi">${ic('user')}</span>
          <div><h3>Account & profile</h3><small>Personalize how other players see you.</small></div>
        </div>

        <div style="margin-top:16px">
          <label>Username</label>
          <input value="${E(me.name)}" disabled style="display:block;width:100%;margin-top:6px">
          <small>Username changes are unavailable in this demo.</small>
        </div>

        <div style="margin-top:14px">
          <label>Email (for password reset)</label>
          <input id="setemail" type="email" value="${E(me.email || '')}" placeholder="you@gmail.com" style="display:block;width:100%;margin-top:6px">
        </div>

        <div style="margin-top:14px">
          <label>Bio</label>
          <textarea id="setbio" rows="3">${E(me.bio || '')}</textarea>
        </div>

        <div style="margin-top:14px">
          <label>Profile photo</label>
          <div class="row" style="margin-top:8px">
            ${av(me.name, 'l')}
            <label class="btn ghost">Upload photo<input type="file" accept="image/*" data-c="ph" hidden></label>
          </div>
        </div>

        <div style="margin-top:14px">
          <label>Language</label>
          <select data-c="setting" data-k="language" style="display:block;width:100%;margin-top:6px">${opt(LG, s.language)}</select>
        </div>

        <button class="btn" data-a="saveSettings" style="margin-top:16px">Save profile changes</button>
      </section>

      <!-- Görünüş, məxfilik, bildirişlər -->
      <section class="card">
        <div class="row">
          <span class="gi">${ic('sun')}</span>
          <div><h3>Appearance</h3><small>Choose how Gameverse looks.</small></div>
        </div>

        <div style="margin-top:16px">
          <label>Theme</label>
          <select id="settheme" data-c="setting" data-k="theme" style="display:block;width:100%;margin-top:6px">
            <option value="dark"  ${document.documentElement.dataset.theme === 'dark'  ? 'selected' : ''}>Dark</option>
            <option value="light" ${document.documentElement.dataset.theme === 'light' ? 'selected' : ''}>Light</option>
          </select>
        </div>

        <hr style="border:0;border-top:1px solid var(--bd);margin:20px 0">

        <div class="row">
          <span class="gi">${ic('users')}</span>
          <div><h3>Privacy</h3><small>Control what other players can see.</small></div>
        </div>

        ${[['showOnline', 'Show my online status'], ['showActivity', 'Show my gaming activity']].map(([k, t]) => `
          <label class="setting-toggle">
            <span>${t}</span>
            <input type="checkbox" data-c="setting" data-k="${k}" ${s[k] !== false ? 'checked' : ''}>
          </label>`).join('')}

        <hr style="border:0;border-top:1px solid var(--bd);margin:20px 0">

        <div class="row">
          <span class="gi">${ic('msg')}</span>
          <div><h3>Notifications</h3><small>Choose whether to receive in-app updates.</small></div>
        </div>

        <label class="setting-toggle">
          <span>Enable notifications</span>
          <input type="checkbox" data-c="setting" data-k="notifications" ${s.notifications !== false ? 'checked' : ''}>
        </label>
      </section>

    </div>`;
  }
};


/* =====================================================
   Əlavə səhifələr: Game, Search, Communities, Community
   ===================================================== */

/* ---------- Oyun səhifəsi ---------- */
V.game = () => {
  const x   = gm(arg);
  const c   = GI[x.id][1];
  const my  = (db.r[x.id] || {})[me.name];
  const rv  = Object.entries(db.r[x.id] || {}).reverse();               // rəylər (yenilər əvvəldə)
  const ps  = db.p.filter(p => p.g === x.id).sort((a, b) => b.t - a.t);  // oyun haqqında postlar
  const fans = db.u.filter(u => u.fav.includes(x.id));                   // bu oyunu sevənlər
  const qs  = db.q.filter(q => q.g === x.id);                            // açıq sessiyalar
  const sim = G.filter(y => y.id !== x.id).sort((a, b) => (b.g === x.g) - (a.g === x.g)).slice(0, 4);  // oxşar oyunlar
  const st  = me.st[x.id] || '';

  return `
  <a data-a="go" data-v="explore">\u2190 Back to Explore</a>

  <!-- Banner -->
  <div class="card gc ban" style="--g:${c};padding:0;margin-top:10px;overflow:hidden">
    <img class="cv big" src="${cover(x.id)}" alt="${x.n} cover">
    <div style="padding:16px">
      <div class="row">
        ${gi(x.id, 'l')}
        <div style="flex:1">
          <h2 style="margin:0">${x.n}</h2>
          <small>${x.g}, ${x.p}</small>
        </div>
        <button class="act gold ${me.fav.includes(x.id) ? 'on' : ''}" data-a="fav" data-v="${x.id}" data-tip="Favorite" aria-label="Favorite">${ic('star', 20)}</button>
      </div>
      <p>${x.d}</p>
      <span class="tag got">\u2605 ${avg(x.id)} (${cnt(x.id)} ratings)</span>
      <span class="tag">+ ${x.pro}</span>
      <span class="tag">\u2212 ${x.con}</span>
    </div>
  </div>

  <div class="cols" style="margin-top:14px">
    <div>
      <!-- Rəy yaz -->
      <div class="card">
        <h3>${my ? 'Update your review' : 'Write a review'}</h3>

        <div class="row">
          <select id="s_${x.id}" aria-label="Score">
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<option ${(my ? my.s : 8) === n ? 'selected' : ''}>${n}</option>`).join('')}
          </select>
          <input id="t_${x.id}" value="${my ? E(my.t || '') : ''}" placeholder="What did you think?" style="flex:1;min-width:140px">
          <button class="btn" data-a="rate" data-v="${x.id}">${my ? 'Update' : 'Post review'}</button>
        </div>

        <div class="row" style="margin-top:10px">
          <select data-c="st" data-v="${x.id}">
            <option value="">Add to library</option>
            ${[['play', 'Playing'], ['done', 'Completed'], ['want', 'Want to play']]
              .map(([k, t]) => `<option value="${k}" ${st === k ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
        </div>
      </div>

      <!-- Rəylər -->
      <h3 style="margin:18px 0 10px">Reviews <small>${rv.length}</small></h3>
      ${rv.map(([u, r]) => `
        <div class="card">
          <div class="row">
            ${av(u, 's')}
            <a data-a="prof" data-v="${u}">${u}</a>
            <span class="tag got" style="margin-left:auto">${r.s}/10</span>
          </div>
          <p style="margin:8px 0 0">${r.t ? E(r.t) : '<small>Rated without a written review.</small>'}</p>
        </div>`).join('') || '<p class="mu">No reviews yet. Be the first to rate this game.</p>'}

      <!-- Postlar -->
      <h3 style="margin:18px 0 10px">Posts about ${x.n}</h3>
      ${ps.map(pc).join('') || '<p class="mu">No posts about this game yet. Share one from Home.</p>'}
    </div>

    <aside>
      <div class="card">
        <h3>Players who love it</h3>
        ${fans.slice(0, 8).map(u => `
          <a class="row" data-a="prof" data-v="${u.name}" style="margin:6px 0">${av(u.name, 's')}${u.name}</a>`).join('') || '<small>None yet.</small>'}
      </div>

      <div class="card">
        <h3>Open sessions</h3>
        ${qs.map(q => `
          <div class="row" style="margin:6px 0">
            ${av(q.u, 's')}
            <span style="flex:1"><b>${q.u}</b><br><small>${q.s}, ${E(q.w || 'Anytime')}</small></span>
            ${q.u !== me.name ? `<button class="btn ghost" data-a="join" data-v="${q.id}">Join</button>` : ''}
          </div>`).join('') || '<small>No sessions yet.</small>'}
      </div>

      <div class="card">
        <h3>Similar games</h3>
        ${sim.map(y => `<a class="row" data-a="game" data-v="${y.id}" style="margin:6px 0">${gi(y.id, 's')}${y.n}</a>`).join('')}
      </div>
    </aside>
  </div>`;
};


/* ---------- Axtarış nəticələri ---------- */
V.srch = () => {
  const q = (flt.q || '').toLowerCase().trim();
  const m = s => s.toLowerCase().includes(q);      // uyğunluq yoxlaması

  const g = G.filter(x => m(x.n + ' ' + x.g));
  const c = COM.filter(x => m(x.n + ' ' + x.d));
  const u = db.u.filter(x => m(x.name));
  const p = db.p.filter(x => m(x.x));

  // Hər bölmə üçün başlıq + məzmun
  const sec = (t, n, h) => n ? `<h3 style="margin:18px 0 10px">${t} <small>${n}</small></h3>${h}` : '';

  return `<h2>${q ? 'Results for “' + E(flt.q) + '”' : 'Search'}</h2>` + (
    !q
      ? '<p class="mu">Type a game, player or community and press Enter.</p>'
      : (
          sec('Games', g.length, `<div class="grid">${g.map(gc).join('')}</div>`) +
          sec('Communities', c.length, `<div class="grid">${c.map(x => `<a class="card row" data-a="com" data-v="${x.id}"><span class="gi" style="--g:${x.c}">${ic(x.i)}</span>${x.n}</a>`).join('')}</div>`) +
          sec('Players', u.length, `<div class="grid">${u.map(x => `<a class="card row" data-a="prof" data-v="${x.name}">${av(x.name)}${x.name}</a>`).join('')}</div>`) +
          sec('Posts', p.length, p.slice(0, 10).map(pc).join(''))
        ) || '<p class="mu">No results. Try a different keyword.</p>'
  );
};


/* ---------- İcmalar siyahısı ---------- */
V.coms = () => `
  <h2>Communities</h2>
  <div class="grid">
    ${COM.map(c => {
      const j = me.cm.includes(c.id);   // qoşulmuşam?

      return `
      <div class="card gc" style="--g:${c.c}">
        <div class="row">
          <span class="gi" style="--g:${c.c}">${ic(c.i)}</span>
          <h3 style="margin:0;flex:1">${c.n}</h3>
        </div>

        <p>${c.d}</p>

        <div class="row">
          <span class="tag">${communityLanguageLabel(c.language)}</span>
          <small>${mc(c)} members</small>
        </div>

        <div class="row" style="margin-top:8px">
          <button class="btn ${j ? 'ghost' : ''}" data-a="${j ? 'join2' : 'joinGo'}" data-v="${c.id}">${j ? 'Leave' : 'Join'}</button>
          <button class="btn ghost" data-a="com" data-v="${c.id}">Open</button>
        </div>
      </div>`;
    }).join('')}
  </div>`;


/* ---------- Bir icmanın səhifəsi ---------- */
V.com = () => {
  const c  = cm(arg);
  const j  = me.cm.includes(c.id);                                     // qoşulmuşam?
  const ps = db.p.filter(p => p.cm === c.id).sort((a, b) => b.t - a.t); // icma postları
  const mb = db.u.filter(u => (u.cm || []).includes(c.id));            // üzvlər

  // "Ən çox oynanan oyunlar" hesablaması
  const sc  = {};
  const add = (id, k) => {
    if (gm(id)) (sc[id] = sc[id] || { p: 0, k: 0, s: 0 })[k]++;
  };

  // p = neçə üzv oynayır, k = neçə post, s = janr uyğunluğu
  mb.forEach(u => {
    new Set([...(u.fav || []), ...Object.keys(u.st || {})]).forEach(i => add(i, 'p'));
  });
  ps.forEach(p => p.g && add(p.g, 'k'));
  G.forEach(x => {
    if (GCM(x.g) === c.id) add(x.id, 's');
  });

  const top = Object.entries(sc)
    .map(([id, o]) => [id, o.p * 3 + o.k * 2 + o.s, o])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const mx = top.length ? top[0][1] : 1;

  return `
  <div class="row" style="margin-bottom:10px">
    <button class="btn ghost" data-a="go" data-v="coms">← All communities</button>
  </div>

  <!-- Banner -->
  <div class="card gc ban" style="--g:${c.c}">
    <div class="row">
      <span class="gi l" style="--g:${c.c}">${ic(c.i, 30)}</span>
      <div style="flex:1">
        <h2 style="margin:0">${c.n}</h2>
        <small>${mc(c)} members · ${communityLanguageLabel(c.language)}</small>
      </div>
      <button class="btn ${j ? 'ghost' : ''}" data-a="join2" data-v="${c.id}">${j ? 'Leave' : 'Join'}</button>
    </div>

    <p>${c.d}</p>
    <div class="row">${mb.slice(0, 12).map(u => av(u.name, 's')).join('')}</div>
  </div>

  <div class="cols">
    <div>
      ${j ? `
        <div class="card">
          <textarea id="cpx" rows="2" placeholder="${communityPlaceholder(c.language)}"></textarea>
          <div class="row" style="margin-top:8px;justify-content:flex-end">
            <button class="btn" data-a="cpost">Post</button>
          </div>
        </div>`
      : `<div class="card"><small>Join this community to post here.</small></div>`}

      ${ps.map(pc).join('') || '<p class="mu">No posts yet. Share the first one from Home.</p>'}
    </div>

    <aside>
      <div class="card">
        <h3>Most played games here</h3>
        ${top.map(([id, v, o], i) => `
          <a class="row" data-a="game" data-v="${id}" style="margin:8px 0;display:block">
            <span class="row" style="gap:8px">
              <b style="width:16px">${i + 1}</b>${gi(id, 's')}<span style="flex:1">${gm(id).n}</span>
            </span>
            <div class="gbar"><i style="width:${Math.max(8, Math.round(v / mx * 100))}%"></i></div>
            <small>${o.p} players · ${o.k} posts</small>
          </a>`).join('') || '<small>No data yet.</small>'}
      </div>

      <div class="card">
        <h3>Other communities</h3>
        ${COM.filter(x => x.id !== c.id).map(x => `
          <a class="row" data-a="com" data-v="${x.id}" style="margin:6px 0">
            <span class="gi s" style="--g:${x.c}">${ic(x.i, 15)}</span>
            <span style="flex:1">${x.n}</span>
            ${me.cm.includes(x.id) ? '<span class="tag got">Joined</span>' : ''}
          </a>`).join('')}
      </div>
    </aside>
  </div>`;
};


/* =====================================================
   Naviqasiya və əsas render funksiyası R()
   ===================================================== */

// Naviqasiya düymələri: [səhifə açarı, ad]
const NAV = [
  ['home',     'Home'],
  ['explore',  'Explore'],
  ['coms',     'Communities'],
  ['find',     'Find players'],
  ['msg',      'Messages'],
  ['lb',       'Leaderboard'],
  ['prof',     'Profile'],
  ['settings', 'Settings']
];

// Naviqasiya ikonları
const NI = {
  home:     'home',
  explore:  'compass',
  coms:     'users',
  find:     'search',
  msg:      'msg',
  lb:       'trophy',
  prof:     'user',
  settings: 'settings'
};

// Yüklənmə skeleti (səhifə keçidində qısa göstərilir)
let sk = 0;
const skel = () => '<div class="card sk"><i></i><i></i><i style="width:60%"></i></div>'.repeat(3);

// Bütün tətbiqi yenidən çəkir (render)
function R() {
  const a = $('#app');

  // Köhnə animasiyaları təmizlə
  if (authCtx) {
    authCtx.revert();
    authCtx = null;
  }

  // Bütün postlara etiket təyin et
  if (me && db) db.p.forEach(inferTag);

  if (landCtx && (me || !landing)) {
    landCtx.revert();
    landCtx = null;
  }

  // Giriş etməyibsə: landing və ya auth səhifəsi
  if (!me) {
    a.innerHTML = landing ? landV() : authV();
    translatePage(a);

    if (landing) initLand();
    else initAuth();

    return;
  }

  // Giriş edib: header + naviqasiya + səhifə
  a.innerHTML = `
  <header>
    <span class="logo"><span class="lg">${ic('bolt', 16)}</span>Gameverse</span>

    <nav>
      ${NAV.map(([k, t]) => `
        <button data-a="go" data-v="${k}" class="${view === k || (k === 'coms' && view === 'com') || (k === 'explore' && view === 'game') ? 'on' : ''}">
          ${ic(NI[k], 18)}<span>${t}</span>
        </button>`).join('')}
    </nav>

    <a class="chip" data-a="go" data-v="prof">
      ${av(me.name)}
      <span>
        <b>${me.name}</b>
        <small>Level ${LV(me.xp)}, ${me.xp} XP</small>
        <span class="bar"><i style="width:${me.xp % 100}%"></i></span>
      </span>
    </a>
  </header>

  <main>
    <div class="top">
      <label class="srch">
        ${ic('search', 16)}
        <input id="gq" placeholder="Search games, players, communities" value="${E(flt.q || '')}" autocomplete="off" aria-label="Search">
      </label>
      <button class="btn ghost ib" data-a="th"  data-tip="Switch theme" aria-label="Switch theme">${ic('sun', 16)}</button>
      <button class="btn ghost ib" data-a="out" data-tip="Log out"      aria-label="Log out">${ic('out', 16)}</button>
    </div>

    <div class="pg">${sk ? skel() : view === 'srch' ? V.srch() : V[view]()}</div>
  </main>`;

  translatePage(a);
}
