/* =====================================================
   02-seed.js
   Başlanğıc (demo) verilənlər: botlar, postlar, rəylər,
   avtomatik yeni postlar, load / save
   ===================================================== */

/* ---------- Əsas başlanğıc verilənlər ---------- */

function seed() {
  const t = Date.now();

  // Bot istifadəçi yaradır
  const b = (n, bio, fav, xp) => ({
    name: n, h: 'x', bio, fav, xp,
    fol: [], st: {}, bot: 1, ts: t, streak: 3, day: {}
  });

  return {
    // istifadəçilər
    u: [
      b('NovaStrike', 'Ranked grinder. Clutch or kick.',   ['val', 'apex'],     640),
      b('PixelWitch', 'Cozy games and boss fights.',       ['stardew', 'hades'],420),
      b('RogueByte',  'Speedruns, souls-likes, coffee.',   ['elden', 'hades'],  910)
    ],

    // postlar
    p: [
      { id: 1, u: 'RogueByte',  t: t - 36e5,  x: 'Finally beat Malenia after 212 tries. Ask me about the build.', l: ['NovaStrike', 'PixelWitch'], c: [{ u: 'PixelWitch', x: 'Legend. Teach me.' }] },
      { id: 2, u: 'PixelWitch', t: t - 72e5,  x: 'Rainy day, Stardew and tea. Perfect combo.',                    l: ['RogueByte'], c: [] },
      { id: 3, u: 'NovaStrike', t: t - 18e5,  x: 'Need a duo for Valorant tonight. Check the Find players tab.',  l: [], c: [] }
    ],

    // oyun axtarış sessiyaları (LFG)
    q: [
      { id: 1, u: 'NovaStrike', g: 'val',   s: 'Advanced', l: 'English', w: 'Tonight 21:00', n: 'Chill but competitive. Mic required.' },
      { id: 2, u: 'RogueByte',  g: 'elden', s: 'Expert',   l: 'English', w: 'Sat 18:00',     n: 'Co-op boss runs, happy to help.' }
    ],

    // mesajlar
    m: [],

    // rəylər: r[oyunId][istifadəçi] = { s: bal, t: mətn }
    r: {
      val:   { NovaStrike: { s: 9,  t: 'Tight gunplay.' } },
      elden: { RogueByte:  { s: 10, t: 'A masterpiece.' } },
      hades: { PixelWitch: { s: 9,  t: 'Never gets old.' } }
    }
  };
}


/* ---------- Əlavə botlar, postlar, sessiyalar ---------- */

function extra() {
  const t = Date.now();

  // Sıra: [ad, icma, sevimli oyunlar, xp]
  const N = [
    ['ShadowFox',    'fps',   ['cs', 'val'],      820],
    ['LunaPlays',    'cozy',  ['stardew', 'among'],530],
    ['TurboKing',    'race',  ['f1', 'rl'],       700],
    ['AzerGamer',    'az',    ['fifa', 'cs'],     980],
    ['MiaStream',    'esp',   ['lol', 'dota'],    610],
    ['ByteBandit',   'indie', ['cele', 'hk'],     450],
    ['KnightOwl',    'rpg',   ['wow', 'zelda'],   760],
    ['GlitchQueen',  'speed', ['mario', 'hades'], 880],
    ['TankMain',     'fps',   ['apex', 'cod'],    390],
    ['PixelPaws',    'newb',  ['pal', 'mc'],      210],
    ['DragonRider',  'souls', ['elden', 'rdr'],   670],
    ['CaptainCiv',   'strat', ['civ', 'dota'],    340]
  ];

  N.forEach(([n, c, f, x], i) => db.u.push({
    name: n, h: 'x',
    bio: 'Playing, posting and queueing up daily.',
    fav: f, xp: x,
    fol: [], st: {}, bot: 1, ts: t,
    streak: 2 + i % 6,
    day: {},
    cm: [c, 'az']
  }));

  // Sıra: [istifadəçi, oyun, icma, mətn]
  const T = [
    ['ShadowFox',   'cs',     'fps',   'Just hit 30 headshots in one match. Crosshair placement is everything.'],
    ['LunaPlays',   'stardew','cozy',  'Finally unlocked the greenhouse. My cabbage empire begins.'],
    ['TurboKing',   'f1',     'race',  'New personal best at Baku City Circuit. That castle section is brutal.'],
    ['AzerGamer',   'fifa',   'az',    'Bu cümə 2v2 FC oynamaq istəyən var? Azərbaycan serverində görüşək!'],
    ['MiaStream',   'lol',    'esp',   'Watch party tonight for the finals. Bring snacks.'],
    ['ByteBandit',  'cele',   'indie', 'Celeste chapter 8 done. Absolutely worth the pain.'],
    ['KnightOwl',   'wow',    'rpg',   'Our guild just cleared the new raid. Recruiting two healers.'],
    ['GlitchQueen', 'mario',  'speed', 'Odyssey any% down to 59:40. Sub-59 is next.'],
    ['TankMain',    'apex',   'fps',   'Gibraltar is underrated. Fight me.'],
    ['PixelPaws',   'pal',    'newb',  'First base built, 40 hours in. Any tips for the early game?'],
    ['DragonRider', 'rdr',    'souls', 'Not a souls game, but Arthur’s story hit harder than any boss.'],
    ['CaptainCiv',  'civ',    'strat', 'Won a culture victory on turn 312. Never again.'],
    ['NovaStrike',  'val',    'fps',   'Ascendant at last. Duo partners welcome.'],
    ['PixelWitch',  'hades',  'cozy',  'Hades II is the best game to play with tea.'],
    ['RogueByte',   'hk',     'indie', 'Replaying Hollow Knight for the third time. Still finding secrets.'],
    ['ShadowFox',   'cod',    'fps',   'Warzone drops are chaos tonight. Anyone want to squad up?'],
    ['LunaPlays',   'among',  'newb',  'Impostor streak: 4 games. I am sorry, friends.'],
    ['TurboKing',   'rl',     'race',  'Aerial goals are finally clicking. Training packs help a lot.'],
    ['AzerGamer',   'cs',     'az',    'Gələn ay Bakıda LAN party təşkil edirik. Qoşulmaq istəyənlər şərh yazsın!'],
    ['MiaStream',   'dota',   'esp',   'Draft analysis is half the fun of watching Dota.'],
    ['KnightOwl',   'zelda',  'rpg',   'Built a flying machine that barely flies. Peak Zelda.'],
    ['GlitchQueen', 'hades',  'speed', 'Hades II route optimized. Clip coming soon.'],
    ['DragonRider', 'elden',  'souls', 'Erdtree build guide pinned in the community.'],
    ['PixelPaws',   'mc',     'newb',  'My first redstone door finally works!'],
    ['CaptainCiv',  'dota',   'strat', 'Strategy lessons from Dota that apply to Civ.'],
    ['AzerGamer',   'gta',    'az',    'Onlayn soyğun komandamıza daha bir sürücü lazımdır! Qoşulmaq istəyən var?'],
    ['Aylin_GG',    'cs',     'tr',    'Bu hafta sonu CS2 oynayacak takım arkadaşları arıyorum. Akşam 20.00 uygun mu?'],
    ['Tural_FPS',   'val',    'tr',    'Yeni ajan için en iyi taktikleri paylaşalım. Siz hangi ajanı oynuyorsunuz?'],
    ['NarginPlays', 'dota',   'ru',    'Ищу команду для вечерних матчей в Dota 2. Кто хочет сыграть вместе?'],
    ['Orkhan_K',    'cs',     'ru',    'Какие карты вам больше всего нравятся в CS2? Давайте обсудим стратегии.']
  ];

  db.p.push(...T.map(([u, g, c, x], i) => ({
    id: 100 + i,
    u,
    t: t - (i + 1) * 2.1e6,
    x,
    g,
    cm: c,
    img: i % 3 === 1 ? art(g) : null,
    l: db.u.filter((_, k) => (k + i) % 4 === 0).slice(0, 5).map(v => v.name),
    c: i % 3 === 0
      ? [{ u: db.u[(i + 5) % db.u.length].name, x: ['Nice one!', 'Love this.', 'Same here!'][i % 3] }]
      : []
  })));

  // İcma postları (az / tr / ru dillərində)
  const COMMUNITY_POSTS = [
    ['AzerGamer',  'fifa', 'az', 'Bu həftəsonu FC turniri keçiririk! İştirak etmək istəyənlər oyun səviyyəsini və platformasını şərhlərdə yazsın.'],
    ['Aylin_GG',   'cs',   'az', 'Salam, axşam CS2 üçün komanda yığırıq. Mikrofonu olan və mehriban oyunçular qoşula bilər.'],
    ['Orkhan_K',   'mc',   'az', 'Azərbaycanlı Minecraft oyunçuları, birlikdə survival server açmaq istəyən var? Fikirlərinizi yazın!'],
    ['Aylin_GG',   'cs',   'tr', 'Selam! Bu akşam CS2 için takım arkadaşı arıyoruz. Rekabetçi ama sakin oynamak isteyenler yazabilir.'],
    ['Tural_FPS',  'val',  'tr', 'Yeni başlayanlar için nişan alma antrenmanı önerilerinizi paylaşır mısınız? En çok hangi haritada çalışıyorsunuz?'],
    ['NarginPlays','dota', 'ru', 'Ищем игроков для вечерней игры в Dota 2. Укажите свой рейтинг и удобное время в комментариях!'],
    ['Orkhan_K',   'cs',   'ru', 'Давайте обсудим любимые карты в CS2. На какой карте у вас получается играть лучше всего и почему?']
  ];

  db.p.push(...COMMUNITY_POSTS.map(([u, g, c, x], i) => ({
    id: 500 + i,
    u,
    t: t - (i + 1) * 1.35e6,
    x,
    g,
    cm: c,
    img: null,
    l: [],
    c: []
  })));

  // Oyun axtarış sessiyaları
  db.q.push(...[
    ['ShadowFox', 'cs',    'Advanced',     'English',     'Tonight 22:00', 'Need a 5th for premier.'],
    ['AzerGamer', 'fifa',  'Intermediate', 'Azerbaijani', 'Fri 20:00',     'Friendly 2v2, mic optional.'],
    ['LunaPlays', 'among', 'Beginner',     'English',     'Sat 19:00',     'Cozy lobby, all welcome.'],
    ['TurboKing', 'f1',    'Expert',       'Turkish',     'Sun 17:00',     'League race, clean racing only.']
  ].map(([u, g, s, l, w, n], i) => ({ id: 200 + i, u, g, s, l, w, n })));

  // Bəzi rəylər
  db.r.cs      = { ShadowFox: { s: 9,  t: 'Still the king.' }, AzerGamer: { s: 9, t: 'Premier mode is great.' } };
  db.r.stardew = { LunaPlays: { s: 10, t: 'Pure comfort.' } };
  db.r.f1      = { TurboKing: { s: 8,  t: 'Great handling model.' } };
  db.r.cele    = { ByteBandit: { s: 10, t: 'Perfect controls.' } };
  db.r.hk      = { RogueByte: { s: 9,  t: 'Dark and beautiful.' } };
}


/* ---------- Daha çox botlar, rəylər, məsləhətlər, postlar ---------- */

function more() {
  const t = Date.now();
  const pk = (a, i) => a[i % a.length];   // massivdən dövri element seçir

  // Sıra: [ad, bio, sevimli oyunlar, icma, xp]
  const B = [
    ['Aylin_GG',    'Cozy gamer and part-time streamer from Baku.',    ['stardew', 'pal'],      'cozy',  470],
    ['Orkhan_K',    'CS veteran. Warm-up first, rage later.',          ['cs', 'val'],           'fps',   850],
    ['NarginPlays', 'RPG lover, 200 hours into every save.',           ['zelda', 'wow'],        'rpg',   590],
    ['Tural_FPS',   'Aim trainer addict and Apex main.',               ['apex', 'cod'],         'fps',   720],
    ['LeylaStream', 'Streams indie games and speedruns on weekends.',  ['cele', 'hk'],          'indie', 640],
    ['Elvin77',     'Sim racing, football and strategy games.',        ['f1', 'fifa', 'civ'],   'race',  530]
  ];

  B.forEach(([n, b, f, c, x], i) => db.u.push({
    name: n, h: 'x', bio: b, fav: f, xp: x,
    fol: [], st: {}, bot: 1, ts: t,
    streak: 2 + i,
    day: {},
    cm: [c, 'az']
  }));

  // Bütün bot adları
  const bots = db.u.filter(u => u.bot).map(u => u.name);

  // Oyunlar üçün hazır rəylər (hər oyuna 2 ədəd)
  const RV = {
    val:     ['Tight gunplay and every round feels like chess.', 'Great team game, but ranked can be stressful.'],
    elden:   ['A world that rewards curiosity. Every boss teaches you something.', 'Brutal at first, deeply satisfying once it clicks.'],
    mc:      ['Endless creativity and perfect for playing with friends.', 'Slow at the start, but nothing beats a finished build.'],
    rl:      ['Easy to learn, impossible to master. Every match is intense.', 'The aerial mechanics keep surprising me after hundreds of hours.'],
    hades:   ['Combat feels incredible and the story pulls you back every run.', 'Each attempt teaches something new. Hard to put down.'],
    apex:    ['Movement is smooth and fights are fast. Best with a good squad.', 'Great gunplay, though solo queue can be rough.'],
    stardew: ['The coziest game I own. Perfect after a long day.', 'So much to do that one more day turns into three hours.'],
    lol:     ['Deep strategy and a huge scene, but matches can drag on.', 'Learning a champion properly takes time, and it is worth it.'],
    fn:      ['Building adds a skill layer that no other shooter has.', 'Constant updates keep it fresh, but newcomers face a steep curve.'],
    cs:      ['Pure competitive shooter. Every shot and smoke matters.', 'Premier mode is great, but low ranks have some cheaters.'],
    dota:    ['The strategic depth is unmatched, though the learning curve is huge.', 'Every match feels different. Watching pros helped me improve.'],
    gta:     ['The online world is huge and chaotic in the best way.', 'Heists with friends are unforgettable.'],
    mario:   ['Pure joy from start to finish with endless creativity in the levels.', 'Short but polished, and the captures are brilliant.'],
    zelda:   ['Total freedom to solve problems your own way.', 'Building vehicles and gadgets is addictive, even if weapons break fast.'],
    wow:     ['The community and raids are the main attraction.', 'Huge time commitment, but the world feels alive.'],
    among:   ['A perfect party game when you have a full lobby.', 'Every round creates a funny story to tell.'],
    fifa:    ['Online seasons are great fun with friends.', 'Gameplay feels smooth, but the monetization is annoying.'],
    f1:      ['Handling is realistic and rewarding once you tune the assists.', 'Wet races are thrilling. Casual players may find it steep.'],
    cod:     ['Fast gunplay and a huge map keep every match exciting.', 'Free to play and smooth, with occasional cheaters.'],
    pal:     ['Catching creatures and automating the base is very addictive.', 'Rough around the edges, but the core loop is brilliant.'],
    cele:    ['Perfect controls and a story that stays with you.', 'Tough levels, but assist mode keeps it welcoming.'],
    hk:      ['A beautiful, atmospheric world with brutal but fair bosses.', 'Exploration is the star. Buy the maps early!'],
    civ:     ['The classic one more turn feeling is real.', 'Late game gets slow, but building an empire is satisfying.'],
    rdr:     ['A stunning world and an unforgettable story.', 'Slow pace and heavy controls, but the details are incredible.']
  };

  // Rəyləri bazaya yazır
  Object.entries(RV).forEach(([g, a], i) => {
    db.r[g] = db.r[g] || {};

    a.forEach((x, j) => {
      const n = bots[(i * 3 + j * 5) % bots.length];
      if (!db.r[g][n]) db.r[g][n] = { s: 7 + (i + j * 2) % 4, t: x };
    });

    // Əlavə bir qısa rəy
    const n = bots[(i * 7 + 2) % bots.length];
    if (!db.r[g][n]) {
      db.r[g][n] = {
        s: 6 + (i * 3) % 5,
        t: pk([
          'Fun with friends, much less so alone.',
          'Worth the time, even with a few flaws.',
          'Easy to pick up, hard to put down.'
        ], i)
      };
    }
  });

  // Hər oyun üçün məsləhət (tip)
  const TP = {
    val:     'Play around your teammates utility instead of peeking alone. Trades win rounds.',
    elden:   'Level vigor before anything else. Surviving two extra hits changes every boss fight.',
    mc:      'Dig down to the deep layers for diamonds and always carry a water bucket.',
    rl:      'Boost management beats raw speed. Grab small pads and keep big ones for rotations.',
    hades:   'Pick one keepsake early and build around it. Consistency beats raw power.',
    apex:    'Third-party fights are your friend. Let two squads wear each other down first.',
    stardew: 'Plant crops on day one and save your gold for the greenhouse.',
    lol:     'Ward before every objective. Vision wins more games than mechanics do.',
    fn:      'Land near the edge of the map, loot fast and farm materials before the first storm.',
    cs:      'Learn three smoke lineups per map. They matter more than a perfect crosshair.',
    dota:    'Last hits first, kills second. Gold advantage decides the mid game.',
    gta:     'Do heists with a crew that uses voice chat. Communication raises the payout.',
    mario:   'Capture everything at least once. Half the secrets hide behind a creative capture.',
    zelda:   'Fuse materials to weapons before big fights. It boosts damage more than you expect.',
    wow:     'Join a guild early. Raids and dungeons are far easier with people you know.',
    among:   'Watch who walks with whom. Staying near the group is the safest alibi.',
    fifa:    'Practice skill moves in the arena before ranked. Timing beats flashy dribbling.',
    f1:      'Brake earlier than you think and be smooth on the throttle. Tyres decide the race.',
    cod:     'Pick a drop spot with a few buildings, grab a loadout fast and avoid the busy center.',
    pal:     'Assign tamed partners to workstations. Automation is the key to a strong base.',
    cele:    'Use assist mode if you need it. Finishing the story matters more than pride.',
    hk:      'Buy the map in each new area first. Exploring blind is painful.',
    civ:     'Settle your second city early and plan districts before placing buildings.',
    rdr:     'Take your time. Fishing, camp chat and slow rides make the story hit harder.'
  };

  // Oyun -> icma uyğunluğu
  const GC = {
    val: 'fps',   elden: 'souls', mc: 'newb',   rl: 'race',   hades: 'cozy',  apex: 'fps',
    stardew: 'cozy', lol: 'esp',  fn: 'fps',    cs: 'fps',    dota: 'esp',    gta: 'rpg',
    mario: 'speed', zelda: 'rpg', wow: 'rpg',    among: 'newb', fifa: 'esp',   f1: 'race',
    cod: 'fps',   pal: 'newb',    cele: 'indie', hk: 'indie',  civ: 'strat',   rdr: 'rpg'
  };

  // Müzakirə sualları: [istifadəçi, oyun, icma, mətn]
  const DQ = [
    ['Aylin_GG',   'stardew', 'cozy',  'Which season is your favorite on the farm? I am team fall, the colors are unreal.'],
    ['Orkhan_K',   'cs',      'fps',   'What is your warm-up routine before ranked? I do 10 minutes of deathmatch and a few spray transfers.'],
    ['NarginPlays','zelda',   'rpg',   'Anyone else spend more time building contraptions than doing the main quest?'],
    ['Tural_FPS',  'apex',    'fps',   'Which legend is best for solo queue right now? Looking for something forgiving.'],
    ['LeylaStream','cele',    'indie', 'Streaming Celeste B-sides this Saturday evening. Come hang out and cheer me on.'],
    ['Elvin77',    'f1',      'race',  'Wet races are the real test of skill. Anyone else enjoy the chaos?'],
    ['MiaStream',  'lol',     'esp',   'Who do you think takes the next big tournament? My pick is the underdog.'],
    ['PixelPaws',  'mc',      'newb',  'Starting a survival world this weekend. Beginners are welcome, I will share the coordinates.'],
    ['KnightOwl',  'wow',     'rpg',   'Looking for a relaxed guild for evening raids, ideally with Azerbaijani speakers.'],
    ['AzerGamer',  'fifa',    'az',    'Bu bazar günü həftəlik FC turnirimiz var. İştirak etmək istəyənlər şərhlərdə qeydiyyatdan keçsin! Qalib növbəti oyunu seçəcək.'],
    ['GlitchQueen','mario',   'speed', 'Learning frame-perfect tricks takes patience. Share your favorite shortcut below.'],
    ['CaptainCiv', 'civ',     'strat', 'Hot take: culture victories are more fun than domination. Prove me wrong.']
  ];

  // Cavab kommentləri və məsləhət giriş cümlələri
  const CP = [
    'Great point, thanks for sharing.',
    'I had the same experience.',
    'Interesting, I never tried that.',
    'Totally agree with this.',
    'Can you share more details?',
    'This helped me a lot.'
  ];
  const L = ['Pro tip:', 'Quick tip for beginners:', 'Something I learned the hard way:'];

  // Məsləhət postları + müzakirə postları
  const P2 = [
    ...Object.entries(TP).map(([g, x], i) => [bots[(i * 5 + 1) % bots.length], g, GC[g], pk(L, i) + ' ' + x]),
    ...DQ
  ];

  db.p.push(...P2.map(([u, g, c, x], i) => ({
    id: 300 + i,
    u,
    t: t - (i * 2.3 + 3) * 36e5,
    x,
    g,
    cm: c,
    img: i % 2 ? art(g) : null,
    l: bots.filter((_, k) => (k + i) % 3 === 0).slice(0, 2 + i % 6),
    c: [0, 1, 2].slice(0, 1 + i % 3)
      .map(j => ({ u: bots[(i * 3 + j * 4 + 2) % bots.length], x: pk(CP, i + j) }))
      .filter(c => c.u !== u)
  })));

  // Hər bot postunda ən azı 2 şərh olsun
  db.p.forEach((p, i) => {
    if (bots.includes(p.u) && p.c.length < 2) {
      const u = bots[(i * 3 + 1) % bots.length];
      if (u !== p.u) p.c.push({ u, x: pk(CP, i) });
    }
  });
}


/* ---------- Avtomatik yeni postlar (saatda bir dəfə) ---------- */

// Mətn şablonları dillərə görə ({g} = oyun adı)
const FP = {
  en: [
    'Just wrapped up a long {g} session. Anyone up for another round?',
    'New personal best in {g} today. Slow and steady wins.',
    'Looking for teammates for {g} tonight. Chill vibes only.',
    'Hot take: {g} is still one of the best games to play with friends.',
    'Finally figured out a strategy in {g} that works. Happy to share.',
    'What settings do you use for {g}? Mine feel off after the update.',
    'Rewatching old {g} clips and laughing way too hard.',
    'Anyone else still hooked on {g} this week?'
  ],
  az: [
    'Bu axşam {g} üçün komanda axtarıram. Kim var?',
    '{g} oyununda yeni rekord qırdım! Səbr hər şeydir.',
    'Bu gün {g} oynadım, çox əyləncəli keçdi. Sizdə necədir?',
    '{g} üçün ən yaxşı ayarlar nədir? Məsləhət verin.'
  ],
  tr: [
    'Bu akşam {g} için takım arıyorum. Katılmak isteyen var mı?',
    '{g} oyununda yeni rekor kırdım! Sabır her şey.',
    'Bugün {g} oynadım, çok eğlenceliydi. Sizde nasıl?',
    '{g} için en iyi ayarlar neler? Önerilerinizi bekliyorum.'
  ],
  ru: [
    'Ищу команду на {g} сегодня вечером. Кто со мной?',
    'Побил личный рекорд в {g}! Терпение решает всё.',
    'Сегодня играл в {g}, было очень весело. А у вас как?',
    'Какие настройки лучше для {g}? Посоветуйте.'
  ]
};

// Kommentlər
const FC = {
  en: ['Great point, thanks for sharing.', 'I had the same experience.', 'Count me in!', 'Totally agree with this.'],
  az: ['Əla fikirdir!', 'Mən də qoşula bilərəm.', 'Çox düzgün deyirsən.'],
  tr: ['Harika fikir!', 'Ben de katılabilirim.', 'Kesinlikle katılıyorum.'],
  ru: ['Отличная мысль!', 'Я тоже в деле.', 'Полностью согласен.']
};

// Botlar tərəfindən yeni postlar yaradır (ən çox saatda bir dəfə)
function freshPosts() {
  const bots = db.u.filter(u => u.bot);
  if (!bots.length) return;

  const now = Date.now();
  const last = db.fresh || 0;

  if (now - last < 36e5) return;   // 1 saatdan tez olmasın

  const span = last ? Math.min(now - last, 864e5) : 216e5;
  const n = last ? Math.min(8, 2 + Math.floor(span / 72e5)) : 8;
  const r = a => a[Math.floor(Math.random() * a.length)];   // təsadüfi seçim

  for (let i = 0; i < n; i++) {
    const x = Math.random();
    const L = x < .55 ? 'en' : x < .75 ? 'az' : x < .87 ? 'tr' : 'ru';   // dil ehtimalları
    const g = r(G);
    const u = r(bots);
    const cmId = L === 'en' ? GCM(g.g) : L;

    const likes = bots.filter(() => Math.random() < .3).map(b => b.name).slice(0, 6);
    const cms = Math.random() < .6 ? [{ u: r(bots).name, x: r(FC[L]) }] : [];

    db.p.push({
      id: now + i,
      u: u.name,
      t: now - Math.random() * span,
      x: r(FP[L]).replace('{g}', g.n),
      g: g.id,
      cm: cmId,
      img: Math.random() < .35 ? art(g.id) : null,
      l: likes,
      c: cms.filter(c => c.u !== u.name)
    });
  }

  // Avtomatik yaradılmış postlardan ən çox 160-ı saxla
  const gen = db.p
    .filter(p => p.id >= 1e12 && bots.some(b => b.name === p.u))
    .sort((a, b) => a.t - b.t);

  if (gen.length > 160) {
    const del = new Set(gen.slice(0, gen.length - 160).map(p => p.id));
    db.p = db.p.filter(p => !del.has(p.id));
  }

  db.fresh = now;
}

// Köhnə mesajları bir dəfə təmizləyir + yeni postlar
function migrate() {
  if (!db.mclr) {
    db.m = [];
    db.mclr = 1;
  }
  freshPosts();
  save();
}


/* ---------- localStorage: yüklə / saxla ---------- */

function load() {
  let o;

  try {
    o = JSON.parse(localStorage.getItem('gv_db'));
  } catch (e) {}

  // Eyni versiya varsa birbaşa istifadə et
  if (o && o.v === 3) {
    db = o;
    if (!db.x3) {
      more();
      db.x3 = 1;
      save();
    }
    return;
  }

  // Yeni baza yarat
  db = seed();
  extra();
  more();
  db.x3 = 1;

  // Köhnə bazadan real istifadəçiləri köçür
  if (o) {
    const k = o.u.filter(u => !u.bot);
    const n = new Set(k.map(u => u.name));

    db.u.push(...k);
    db.p.push(...o.p.filter(p => n.has(p.u)));
    db.q.push(...o.q.filter(q => n.has(q.u)));
    db.m.push(...o.m);

    Object.entries(o.r).forEach(([g, r]) =>
      Object.entries(r).forEach(([u, v]) => {
        if (n.has(u)) {
          db.r[g] = db.r[g] || {};
          db.r[g][u] = v;
        }
      })
    );
  }

  db.v = 3;
  save();
}

function save() {
  try {
    localStorage.setItem('gv_db', JSON.stringify(db));
  } catch (e) {}
}
