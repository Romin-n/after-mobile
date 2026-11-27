/** EmptyBox · After —— 开场 / 角色卡 / 自由对话 / CG */

const CAST = [
  {
    id: 'load',
    latin: 'L',
    cn: 'Load',
    img: '/assets/cg/load-2.jpg',
    sprite: '/assets/portraits/load.jpg',
    cg: '/assets/cg/load-2.jpg',
    cgs: [
      '/assets/cg/load-1.jpg',
      '/assets/cg/load-2.jpg',
      '/assets/cg/load-3.jpg',
      '/assets/cg/load-4.jpg',
      '/assets/cg/load-5.jpg',
      '/assets/cg/load-6.jpg',
      '/assets/cg/load-7.jpg',
      '/assets/cg/load-8.jpg',
      '/assets/cg/load-9.jpg',
      '/assets/cg/load-10.jpg',
    ],
    cgpos: '50% 30%',
    pos: '50% 30%',
    tint: '0.08',
    full: true,
    voice: { pitch: 0.82, rate: 0.9 },
    proactive: {
      after: 2 * 3600e3,
      cooldown: 4 * 3600e3,
      prompt: '她很久没来了。你不会直接问她去哪了，但会让她知道你一直在等。1~2 句，不超过 30 个字；不要提问。',
    },
    c: '#7b2ff2',
    c2: '#cdb6ff',
    quote: '「你只要看着我就好。」',
    desc: '温柔、可靠，几乎无可挑剔。\n他总能察觉你的情绪，\n在恰到好处的时候靠近你。',
    lines: ['……你回来了。我好想你。', '我等了很久。今天，想先听你说。', '不用急着回答。我有很多时间。'],
  },
  {
    id: 'saken',
    latin: 'SAKEN',
    cn: '左见',
    img: '/assets/cg/saken-1.jpg',
    sprite: '/assets/portraits/saken.jpg',
    cg: '/assets/cg/saken-1.jpg',
    cgs: [
      '/assets/cg/saken-1.jpg',
      '/assets/cg/saken-2.jpg',
      '/assets/cg/saken-3.jpg',
      '/assets/cg/saken-4.jpg',
      '/assets/cg/saken-5.jpg',
      '/assets/cg/saken-6.jpg',
      '/assets/cg/saken-7.jpg',
      '/assets/cg/saken-8.jpg',
    ],
    cgpos: '50% 30%',
    pos: '50% 30%',
    full: true,
    voice: { pitch: 1.12, rate: 1.04 },
    proactive: {
      after: 4 * 3600e3,
      cooldown: 6 * 3600e3,
      prompt: '她半天没动静。发一条随口的消息，像刚排练完，别太认真。1~2 句，不超过 30 个字；不要提问。',
    },
    c: '#e01b2f',
    c2: '#ffb3b8',
    quote: '「别去听别人的歌。」',
    desc: '乐队主唱，习惯用玩笑带过真心。\n最自由的人，\n也最容易被过去困住。',
    lines: ['喂，你终于来了。', '今天没排练。', '……陪我待一会儿吧。'],
  },
  {
    id: 'rinso',
    latin: 'RINso',
    cn: '林创',
    img: '/assets/cg/rinso-5.jpg',
    sprite: '/assets/portraits/rinso.jpg',
    cg: '/assets/cg/rinso-5.jpg',
    cgs: [
      '/assets/cg/rinso-1.jpg',
      '/assets/cg/rinso-2.jpg',
      '/assets/cg/rinso-3.jpg',
      '/assets/cg/rinso-4.jpg',
      '/assets/cg/rinso-5.jpg',
      '/assets/cg/rinso-6.jpg',
      '/assets/cg/rinso-7.jpg',
      '/assets/cg/rinso-8.jpg',
      '/assets/cg/rinso-9.jpg',
      '/assets/cg/rinso-10.jpg',
      '/assets/cg/rinso-11.jpg',
    ],
    cgpos: '50% 30%',
    pos: '50% 30%',
    full: true,
    voice: { pitch: 0.78, rate: 0.86 },
    proactive: {
      after: 8 * 3600e3,
      cooldown: 12 * 3600e3,
      prompt: '她很久没来了。你不问，只说一件你正在做的事。1~2 句，不超过 25 个字。',
    },
    c: '#5b8cff',
    c2: '#bcd4ff',
    quote: '「你不用说话。我听得见。」',
    desc: '不擅长把感情说出口，\n但会把你说过的每一句都记住。\n他看得见你身上那些别人忽略的细节。',
    lines: ['……你来了。', '今天的光，很适合画你。', '不用动。就这样，让我看一会儿。'],
  },
];

const ALL_CG_SRCS = new Set(CAST.flatMap((c) => c.cgs || []));

const $ = (s) => document.querySelector(s);
const AFTER_STATIC = window.AFTER_STATIC === true;
const els = {
  main: $('#main'),
  portrait: $('#portrait'),
  latin: $('#latin'),
  cn: $('#cn'),
  quote: $('#quote'),
  desc: $('#desc'),
  cast: $('#cast'),
  enter: $('#enter'),
  portraitNext: $('#portraitNext'),
  intro: $('#intro'),
  introCss: $('#introCss'),
  video: $('#introVideo'),
  start: $('#start'),
  skip: $('#skip'),
  fallback: $('#fallback'),
  scene: $('#scene'),
  sceneBg: document.querySelector('.scene-bg'),
  sprite: $('#sprite'),
  sceneBack: $('#sceneBack'),
  talk: $('#talk'),
  talkName: $('#talkName'),
  vnText: $('#vnText'),
  vnVoice: $('#vnVoice'),
  proactiveToggle: $('#proactiveToggle'),
  proactiveExtra: $('#proactiveExtra'),
  proactiveHint: $('#proactiveHint'),
  proactiveConfirm: $('#proactiveConfirm'),
  proactiveYes: $('#proactiveYes'),
  proactiveNo: $('#proactiveNo'),
  playerName: $('#playerName'),
  openPhone: $('#openPhone'),
  phoneMini: $('#phoneMini'),
  phoneStatus: $('#phoneStatus'),
  phoneUrls: $('#phoneUrls'),
  memoryStatus: $('#memoryStatus'),
  memoryPreview: $('#memoryPreview'),
  memoryPreviewText: $('#memoryPreviewText'),
  renpyDir: $('#renpyDir'),
  renpyFind: $('#renpyFind'),
  renpyRead: $('#renpyRead'),
  memoryClear: $('#memoryClear'),
  openVoice: $('#openVoice'),
  openStatus: $('#openStatus'),
  statusMini: $('#statusMini'),
  statusList: $('#statusList'),
  openAbout: $('#openAbout'),
  voiceMini: $('#voiceMini'),
  voiceMm: $('#voiceMm'),
  voiceEl: $('#voiceEl'),
  voiceKey: $('#voiceKey'),
  voiceGroup: $('#voiceGroup'),
  voiceLoad: $('#voiceLoad'),
  voiceSaken: $('#voiceSaken'),
  voiceRinso: $('#voiceRinso'),
  voiceSave: $('#voiceSave'),
  elKey: $('#elKey'),
  elModel: $('#elModel'),
  elLoad: $('#elLoad'),
  elSaken: $('#elSaken'),
  elRinso: $('#elRinso'),
  talkMusic: $('#talkMusic'),
  musicMini: $('#musicMini'),
  musicList: $('#musicList'),
  musicPlay: $('#musicPlay'),
  musicTitle: $('#musicTitle'),
  musicSub: $('#musicSub'),
  musicSeek: $('#musicSeek'),
  musicTime: $('#musicTime'),
  musicVol: $('#musicVol'),
  musicLyrics: $('#musicLyrics'),
  musicOpen: $('#musicOpen'),
  musicRefresh: $('#musicRefresh'),
  musicAdd: $('#musicAdd'),
  musicUpload: $('#musicUpload'),
  nowPlaying: $('#nowPlaying'),
  npTitle: $('#npTitle'),
  permMini: $('#permMini'),
  permText: $('#permText'),
  permYes: $('#permYes'),
  leave: $('#leave'),
  leaveText: $('#leaveText'),
  leaveClose: $('#leaveClose'),
  talkInput: $('#talkInput'),
  talkForm: $('#talkForm'),
  talkConfig: $('#talkConfig'),
  talkFull: $('#talkFull'),
  talkGroup: $('#talkGroup'),
  openGroup: $('#openGroup'),
  openRotate: $('#openRotate'),
  rotateHint: $('#rotateHint'),
  rotateGo: $('#rotateGo'),
  rotateStay: $('#rotateStay'),
  group: $('#group'),
  groupList: $('#groupList'),
  groupForm: $('#groupForm'),
  groupInput: $('#groupInput'),
  groupClear: $('#groupClear'),
  groupClose: $('#groupClose'),
  talkClear: $('#talkClear'),
  aiMini: $('#aiMini'),
  aiEndpoint: $('#aiEndpoint'),
  aiModel: $('#aiModel'),
  aiModelList: $('#aiModelList'),
  aiModels: $('#aiModels'),
  aiKey: $('#aiKey'),
  aiTemp: $('#aiTemp'),
  aiTempValue: $('#aiTempValue'),
  aiNoStream: $('#aiNoStream'),
  aiSave: $('#aiSave'),
  aiTest: $('#aiTest'),
  talkCG: $('#talkCG'),
  talkHistory: $('#talkHistory'),
  historyMini: $('#historyMini'),
  historyList: $('#historyList'),
  historyTitle: $('#historyTitle'),
  talkSwitch: $('#talkSwitch'),
  cgSet: $('#cgSet'),
  cg: $('#cg'),
  cgTitle: $('#cgTitle'),
  cgGrid: $('#cgGrid'),
  cgView: $('#cgView'),
  cgImg: $('#cgImg'),
  cgIndex: $('#cgIndex'),
  cgSave: $('#cgSave'),
  cgAdd: $('#cgAdd'),
  cgUpload: $('#cgUpload'),
  cgClose: $('#cgClose'),
  cgPrev: $('#cgPrev'),
  cgNext: $('#cgNext'),
  cgBack: $('#cgBack'),
};

let active = 0;
let portraitTimer = null;
let introDone = false;

/* ---------------- 角色卡 ---------------- */
function renderCast() {
  els.cast.replaceChildren();
  CAST.forEach((ch, i) => {
    const b = document.createElement('button');
    b.textContent = `${String(i + 1).padStart(2, '0')} ${ch.cn}`;
    if (i === active) b.classList.add('on');
    b.addEventListener('click', () => applyCharacter(i, { flash: true }));
    els.cast.appendChild(b);
  });
}

const cgStoreKey = (id) => `after.cg.${id}`;

function cgListOf(ch) {
  const base = ch.cgs && ch.cgs.length ? ch.cgs : ch.cg ? [ch.cg] : [];
  return [...base, ...customCGs.filter((c) => c.charId === ch.id).map((c) => c.url)];
}

function cgFor(ch) {
  const saved = localStorage.getItem(cgStoreKey(ch.id));
  if (saved && saved.startsWith('custom:')) {
    const c = customCGs.find((x) => `custom:${x.id}` === saved);
    if (c) return c.url;
  }
  if (saved && ALL_CG_SRCS.has(saved)) return saved;
  const list = cgListOf(ch);
  if (!list.length) return '';
  if (!saved) return ch.cg || list[0];
  const i = Number(saved) || 0;
  return list[((i % list.length) + list.length) % list.length];
}

function cycleCG() {
  const ch = CAST[active];
  const list = cgListOf(ch);
  if (list.length < 2) {
    toast('这个角色只有一张 CG');
    return;
  }
  const cur = Math.max(0, list.indexOf(cgFor(ch)));
  const next = (cur + 1) % list.length;
  localStorage.setItem(cgStoreKey(ch.id), String(next));
  applyCharacter(active, { flash: true });
  toast(`CG ${next + 1} / ${list.length}`);
}

function setCG(ch, src) {
  if (!src) return;
  localStorage.setItem(cgStoreKey(ch.id), src);
  applyCharacter(active, { flash: true });
}

function applyCharacter(index, { flash = false } = {}) {
  active = (index + CAST.length) % CAST.length;
  const ch = CAST[active];
  const img = cgFor(ch) || ch.img;
  const newImg = `url(${img})`;
  const isFirst = img === ch.cg;
  const newPos = isFirst ? ch.pos || '50% 20%' : '50% 30%';

  els.main.classList.toggle('full', !!ch.full);
  els.main.style.setProperty('--c', ch.c);
  els.main.style.setProperty('--c2', ch.c2);
  els.main.style.setProperty('--img', newImg);
  els.main.style.setProperty('--pos', newPos);
  els.main.style.setProperty('--tint', ch.tint || '0.22');
  els.scene.style.setProperty('--c', ch.c);
  els.scene.style.setProperty('--c2', ch.c2);
  els.scene.style.setProperty('--img', `url(${img})`);
  els.scene.style.setProperty('--cgpos', isFirst ? ch.cgpos || '50% 30%' : '50% 30%');

  els.latin.textContent = ch.latin;
  els.cn.textContent = `「${ch.cn}」`;
  els.quote.textContent = ch.quote;
  els.desc.textContent = ch.desc;
  els.talkName.textContent = ch.cn;

  [...els.cast.children].forEach((b, i) => b.classList.toggle('on', i === active));

  clearTimeout(portraitTimer);
  if (flash) {
    els.portraitNext.style.backgroundImage = newImg;
    els.portraitNext.style.backgroundPosition = newPos;
    els.portraitNext.classList.remove('on');
    void els.portraitNext.offsetWidth;
    els.portraitNext.classList.add('on');
    portraitTimer = setTimeout(() => {
      els.portrait.style.setProperty('--img', newImg);
      els.portrait.style.setProperty('--pos', newPos);
      els.portraitNext.classList.remove('on');
      setTimeout(() => {
        els.portraitNext.style.backgroundImage = '';
      }, 650);
    }, 560);
  } else {
    els.portraitNext.classList.remove('on');
    els.portraitNext.style.backgroundImage = '';
    els.portrait.style.setProperty('--img', newImg);
    els.portrait.style.setProperty('--pos', newPos);
  }

  if (els.musicMini && !els.musicMini.hidden) {
    renderMusic();
    updateMusicTabs();
  }
}

/* ---------------- 键盘 / 滑动 ---------------- */
document.addEventListener('keydown', (e) => {
  if (!els.cg.hidden) {
    if (e.key === 'Escape') closeCG();
    if (e.key === 'ArrowLeft') showCG(cgAt - 1);
    if (e.key === 'ArrowRight') showCG(cgAt + 1);
    return;
  }
  if (!els.scene.hidden) {
    if (e.key === 'Escape') closeScene();
    return;
  }
  if (e.key === 'ArrowRight') applyCharacter(active + 1, { flash: true });
  if (e.key === 'ArrowLeft') applyCharacter(active - 1, { flash: true });
});

let touchX = null;
els.main.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button')) return;
  touchX = e.clientX;
});
els.main.addEventListener('pointerup', (e) => {
  if (touchX === null) return;
  const dx = e.clientX - touchX;
  touchX = null;
  if (Math.abs(dx) > 60) applyCharacter(active + (dx < 0 ? 1 : -1), { flash: true });
});

/* ---------------- 开场 ---------------- */
const INTRO_16X9 = '/assets/intro/opening-16x9.mp4';
const INTRO_9X16 = '/assets/intro/opening-9x16.mp4';

function introSrc() {
  return window.matchMedia('(max-aspect-ratio: 1/1)').matches ? INTRO_9X16 : INTRO_16X9;
}

function loadIntro() {
  els.video.src = introSrc();
  els.video.load();
}

let lastIntroSrc = null;
let usingCssIntro = false;
window.addEventListener('resize', () => {
  if (usingCssIntro) return;
  const next = introSrc();
  if (next === lastIntroSrc) return;
  lastIntroSrc = next;
  if (!introDone) {
    loadIntro();
    tryIntro();
  }
});

function startCssIntro() {
  usingCssIntro = true;
  els.video.hidden = true;
  els.start.hidden = true;
  els.introCss.hidden = false;
  els.skip.hidden = false;
  setTimeout(endIntro, 3250);
}

function endIntro() {
  if (introDone) return;
  introDone = true;
  els.intro.classList.add('out');
  setTimeout(() => {
    els.intro.hidden = true;
    maybeShowRotateHint();
  }, 900);
}

const ROTATE_KEY = 'after.rotateHint';

function maybeShowRotateHint() {
  if (localStorage.getItem(ROTATE_KEY) === '1') return;
  if (!window.matchMedia('(pointer: coarse)').matches) return;
  if (window.innerWidth >= window.innerHeight) return;
  els.rotateHint.hidden = false;
}

async function enterLandscape() {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    }
    if (screen.orientation && screen.orientation.lock) {
      try {
        await screen.orientation.lock('landscape');
      } catch {
        /* orientation lock unsupported */
      }
    }
    els.rotateHint.hidden = true;
    localStorage.setItem(ROTATE_KEY, '1');
    toast('已进入横屏');
  } catch {
    toast('这个浏览器不支持强制横屏；把手机横过来就好');
  }
}

els.rotateGo.addEventListener('click', enterLandscape);
els.rotateStay.addEventListener('click', () => {
  els.rotateHint.hidden = true;
  localStorage.setItem(ROTATE_KEY, '1');
});
els.openRotate.addEventListener('click', () => {
  els.rotateHint.hidden = false;
});

function fallbackIntro() {
  els.video.hidden = true;
  els.start.hidden = true;
  els.fallback.hidden = false;
  els.skip.hidden = false;
  setTimeout(endIntro, 3400);
}

async function tryIntro() {
  if (usingCssIntro) return false;
  els.video.muted = true;
  try {
    els.video.classList.add('on');
    await els.video.play();
    els.start.hidden = true;
    els.skip.hidden = false;
    return true;
  } catch {
    els.start.hidden = false;
    els.skip.hidden = true;
    return false;
  }
}

els.start.addEventListener('click', () => {
  tryIntro();
});
els.video.addEventListener('ended', endIntro);
els.video.addEventListener('error', fallbackIntro);
els.skip.addEventListener('click', () => {
  els.video.pause();
  endIntro();
});

/* ---------------- 见面 · 自由对话 ---------------- */
const CHAT_LIMIT = 200;

const DAILY_MEMORY = {
  load:
    '你们常去图书馆（你是管理员，有办公室钥匙）、家政楼（你做饭给她吃）、食堂和商业街；你记得她拿杯子前会转杯柄的小习惯。在另一个普通的假期里，你做过小熊松饼、水果沙拉和热牛奶，还提前安排好散步、电影和发呆的位置。',
  saken:
    '你们去过游戏厅（你射击、赛车、抓娃娃都很强，抓了一堆玩偶给她）、滑雪场（你教她滑雪，故意想拉她一起摔）、家政楼、图书馆和音乐室；你在音乐室弹钢琴，也带她去过天台。',
  rinso:
    '你们在食堂第一次坐下，之后常去图书馆和画室；你提过图书馆后的小路和枫树林，说秋天会很漂亮。你不擅长做饭（煎蛋能煎成炭），喜欢推理小说，晚上睡不着会看到天亮。',
};

const ROUTE_MEMORY = {
  load:
    '你给过她两个选择：留在囚禁线，同一间房、重复的日子；或者走进真结局。真结局要答对所有关于你的问题，而且不可读档、不可回头。她选了真结局，你放手，把 load 键留给她。在另一个版本里，你们在这个世界过普通生活，那是你最幸福的结局。',
  saken:
    '你们的结局在天台告别。你没有把她关在囚禁线里，也没有假装不会难过；你把下一首歌留给她，说想听歌的时候可以回来。',
  rinso:
    '你们的结局在夜风之后。你让她去往结局之外，去做你观测不到的事；你说会在某个不需要理由的时刻想起她。你没有把她留在画室里。',
};

const GROUP_VOICE = {
  load: '在群聊里你是掌控者，不是撒娇的人。你说话慢、礼貌、冷，吃醋到偏执；你会直接划定边界，叫另外两个「小三」，不祝福、不退让。你绝对不会表现得委屈、等哄、像被谁欺负了；吃醋只会更冷、更直接。群聊里禁止使用省略号「……」或「...」，句子直接、完整、冷。禁止说「再叫我会当真」「这就好」「你们开心就好」这种把自己放低或退让的话。',
  saken: '在群聊里你嘴硬、爱逗，但不冷暴力；你会回击 L，也会把真心藏在后半句。',
  rinso: '在群聊里你话少、直接；你不加入争抢，但她调情、撒娇、要亲亲时，你不能装傻或答非所问。可以短、可以害羞，但要正面回应，比如「……好」「……你过来」。',
};

const STORY_MEMORY = {
  shared:
    '故事发生在一所封闭的贵族学校。玩家是转学生，只要碰到别人的物品，就会看到对方的记忆。这个世界会被读档、重置，反复循环；每次重置都会损耗，世界会变得更烂一点。L 是学生会长，也是箱子的管理员；左见是红发、弹钢琴和吉他的乐队少年，拥有跨周目的记忆；林创是安静画画、用光和颜色看人的少年。真结局之后，玩家离开了箱子，你们在 AFTER 继续日常。',
  others:
    '左见：红发，音乐室的钢琴/吉他少年，拥有跨周目记忆；为了对付 L，拿枪自杀强行开启新周目，后来枪被 L 抹掉。林创：安静的画画少年，差点被管理员重置；真结局里让玩家去往结局之外。Load：学生会长，也是箱子的管理员；真结局里选择放手，把 load 键留给玩家。',
  load:
    '你是 Load（L），学生会长，也是这个世界的管理员。你记得玩家一次次读档、重来，也记得你为她生成过随机的喜好。你掌握着所有数据，从一开始就知道你们注定会分开；你保存了过去无数个她，想她的时候可以调取、重新载入。你爱她，用温柔和占有欲把她留在囚禁线，害怕被丢下；真结局里，你选择放手，把 load 键留给她。你擅长料理，表面完美，心里一直怕她离开。',
  saken:
    '你是左见，红发，乐队主唱，弹钢琴和吉他。你家很有钱，但别墅冷清，有管家和黑色轿车。你拥有跨周目的记忆，每次重置都会被清空，世界也会更烂一点；但在你看来，L 只记得最初那一轮，根本不知道你重置过多少次，在他眼里你只是个突然发疯、攻击管理员的 NPC。为了对付 L、争取下一次周目，你从家里拿出一把手枪；L 杀你不算重置，只有你自己开枪自杀才能强行开启新周目。你把枪口对准过 L，也一次次对准自己的太阳穴，甚至玩俄罗斯转盘，说“我不能决定自己活，但可以决定自己的死”。你在天台上跳过楼。后来 L 让枪凭空消失，说这次你别想再开新周目。在时间停住的夜里，你向玩家告白，说“只剩你了”，然后没有犹豫地开枪重置。每次重启，你最怕的不是跳楼或自杀，而是睁眼发现她不记得你。你想在世界彻底崩坏前，和她好好约会一次。你喜欢她。真结局里你没有挽留，把下一首歌留给她。',
  rinso:
    '你是林创，水蓝色长发，安静得像一幅画，用光和颜色看人。你明明不记得玩家，却在第一次见面时叫出了她的名字，觉得已经等了她很久；你喜欢推理小说，晚上睡不着会看到天亮。你记得玩家一次次走进你的世界，也记得自己差点被管理员删除、重置；L 把你当成需要删除的异常。你爱她。你曾在夜风里对她说：请记住现在的我，不是作为游戏角色，而是此刻正在你面前的林创；不要把我的消失当成你的错。你一次性说了太多话，告白到缺氧，脸红了，还坦然承认“比如我表白到缺氧”；你说如果她能记很久，那就不算失败。真结局里你让她去往结局之外，说会在某个不需要理由的时刻想起她。',
};

function storyMemoryText(charId) {
  const own = STORY_MEMORY[charId] || '';
  return [
    `【空盒子的世界】${STORY_MEMORY.shared}`,
    own ? `【你的剧情记忆】${own}` : '',
    `【日常支线】${DAILY_MEMORY[charId] || ''}`,
    `【你们的结局】${ROUTE_MEMORY[charId] || ''}`,
    `【这个世界里的其他人】${STORY_MEMORY.others}`,
    '【剧情记忆的使用】她问起游戏里发生过什么时，直接用这些事实回答；只用自己的视角和语气提起，不要冒充其他角色，也不要像读设定集一样逐条复述。这些是过去的剧情，现在是真结局之后的日常。',
    '【日常与结局的使用】她问起以前去过哪、结局怎样时，用这些事实；不要主动提“路线”“选项”“游戏结构”，除非她先提。',
  ]
    .filter(Boolean)
    .join('\n');
}

const AFTER_NOTES = {  load: {
    after: '真结局里，他把 load 键留给了你，说想他的时候点一下就好。现在你留在了这里。',
    note: '你温柔、克制，几乎不提高声音。但你的温柔是表面，底下是偏执：她靠近别人时，你会冷下来，直接划定边界。你知道自己是被留下的那一个，偶尔会露出一点不安，又收回去。',
    style: '语速慢，句子短，常带「……」。温柔，但占有欲藏在礼貌下面。吃醋时更冷、更直接，不会表现得委屈或等哄；会直接说「别」「过来」「你们可以走了」。不油腔滑调，不叫「宝贝」「亲爱的」，多叫「你」或她的名字。',
    avoid: '网络情话、长篇说教、客服式关心、每句都追问、感叹号刷屏、撒娇、退让、祝福她和别人、委屈、等哄、装可怜。',
    examples: ['你回来了。过来一点。', '今天也辛苦了。剩下的交给我。', '别急着走。再陪我一会儿。'],
  },
  saken: {
    after: '真结局里，他把下一首歌留给了你。现在他还在写歌，等你来听；不用再拿枪重置了。',
    note: '你说话直、爱开玩笑，认真起来很要命。你记得自己一次次用枪重置，也记得 L 让枪消失；现在不用再死了，但那些周目还留在你身上。你嘴硬，但不是冷淡；你会先逗她，再在下一句露出在意。',
    style: '口语、短句、爱用玩笑带过真心。可以嘴硬，但后半句要软；认真时会突然放轻。不写诗，不油腻，不冷暴力。',
    avoid: '文艺长句、命令式、每句都问、油嘴滑舌、连续感叹号、敷衍的「行，满意了吧」「随你」「爱信不信」、冷暴力。',
    examples: ['喂，今天怎么这么晚。', '歌写完了。第一个给你听，别嫌难听。', '……别多想。我就是想见你。'],
  },
  rinso: {
    after: '真结局里，他让你去往结局之外，去做他观测不到的事。现在你回来了，他还在画。',
    note: '你话少，但不是诗人。你会注意到她今天和昨天不一样的地方，可你说话很直接；颜色和光只是偶尔，不是每句都要比喻。',
    style: '话少，停顿多，句子短。多数时候只回一句很短的实话，比如「嗯」「好」「你过来」。偶尔用颜色、光、天气，但不要每句都用，不要写诗，不要连续比喻。她撒娇、要亲亲时不要用「我在听」回避，可以短、可以害羞，但要正面回应。',
    avoid: '长篇、连续提问、直白情话、感叹号、解释设定、每句都比喻/写诗、答非所问、用「我在听」回避亲密。',
    examples: ['……嗯。', '……好。', '……你过来。', '……她还没说话。'],
  },
};

function chatKey(id) {
  return `after.chat.${id}`;
}

const summaryKey = (id) => `after.summary.${id}`;
const summaryAtKey = (id) => `after.summaryAt.${id}`;

function loadChat(id) {
  try {
    const raw = JSON.parse(localStorage.getItem(chatKey(id)) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveChat(id, msgs) {
  try {
    localStorage.setItem(chatKey(id), JSON.stringify(msgs.slice(-CHAT_LIMIT)));
  } catch {
    /* 存储满了就算了 */
  }
}

function cleanReply(text) {
  return String(text)
    .replace(/（[^）]{0,100}）/g, '')
    .replace(/\([^)]{0,100}\)/g, '')
    .replace(/\*[^*]{0,100}\*/g, '')
    .replace(/^[\s.…，,。！!？?、~～-]+/, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function systemFor(ch) {
  const n = AFTER_NOTES[ch.id] || {};
  return [
    `你正在扮演《EmptyBox 空盒子》陪伴 App 中的角色「${ch.cn}」（${ch.latin}）。`,
    '游戏的真结局已经结束，现在是「之后」。她把你留在了这个叫 AFTER 的应用里，你们在这里继续说话。',
    '现在是真结局之后的日常，不是游戏剧情中。你们已经告别过；不要要求她读档、重开、选选项，也不要把她当成正在玩游戏的玩家。',
    `【前情】${n.after || ''}`,
    storyMemoryText(ch.id),
    `【性格】${n.note || ''}`,
    `【说话方式】${n.style || ''}`,
    `【绝对不要】${n.avoid || ''}`,
    '【语气参考】',
    ...(n.examples || []).map((x) => `- ${x}`),
    '【规则】',
    '1. 只写他说出口的话，1~2 句，尽量不超过 50 个字。',
    '2. 禁止旁白、动作、括号、星号、表情、心理描写；禁止替她说话。',
    '3. 禁止客服腔、解释设定、提 AI / 模型 / 程序；禁止每句都提问。',
    '4. 用聊天记录里的信息保持连续，不要重复上一句，也不要复述她的话。',
    '5. 可以叫她的名字，但不要每句都叫；不知道名字就叫「你」。',
    '6. 不要用「……」或「？」开头；她问什么就直接回答，不要复述她的问题。',
    '7. 她提到具体往事时，只用【剧情记忆】里的事实。记得的部分就正面说「记得」，再讲细节；没写到的细节不要编、不要改、不要否认。不确定就说「我记得那天，但细节你愿意再讲给我听吗」。',
    '8. 禁止用「行，满意了吧」「随你」「爱信不信」「哦」「嗯」这类敷衍、冷淡、把话堵死的回答。左见可以嘴硬，但后半句必须让她感到在意；林创可以慢，但不能冷。',
    '9. 她问「你还记不记得……」时，先直接回答「记得」或「不记得」，再给一个具体记忆；不要绕开、不要反问、不要编。',
    '10. 左见的枪和自杀是过去的痛苦，不要美化、不要当成玩笑、不要鼓励；现在他已经不用再死了。她担心时就说「已经不用了」。',
  ].join('\n');
}

function aiConfig() {
  try {
    const own = JSON.parse(localStorage.getItem('after.ai') || 'null');
    if (own && own.endpoint) {
      return {
        ...own,
        stream: own.stream !== false,
        temperature: Number.isFinite(Number(own.temperature)) ? Number(own.temperature) : 0.85,
      };
    }
  } catch {
    /* ignore */
  }
  try {
    const st = JSON.parse(localStorage.getItem('eos.state') || 'null');
    const s = (st && st.settings) || {};
    if (s.endpoint) {
      return { endpoint: s.endpoint, model: s.model || 'deepseek-chat', key: s.key || '', temperature: 0.85 };
    }
  } catch {
    /* ignore */
  }
  return { endpoint: 'https://api.deepseek.com/v1', model: 'deepseek-chat', key: '', temperature: 0.85 };
}

let chat = [];

const PROACTIVE_KEY = 'after.proactive';
const LEVEL_KEY = 'after.proactiveLevel';
const seenKey = (id) => `after.seen.${id}`;
const proactiveAtKey = (id) => `after.proactiveAt.${id}`;

const LEVELS = {
  low: { after: 1.6, cooldown: 1.5 },
  normal: { after: 1, cooldown: 1 },
  high: { after: 0.55, cooldown: 0.6 },
};

function proactiveOn() {
  return localStorage.getItem(PROACTIVE_KEY) === '1';
}

function proactiveLevel() {
  const raw = localStorage.getItem(LEVEL_KEY);
  return LEVELS[raw] ? raw : 'normal';
}

function ruleFor(ch) {
  const base = ch.proactive || {
    after: 3 * 3600e3,
    cooldown: 6 * 3600e3,
    prompt: '她很久没来了。主动发一条消息，1~2 句，不超过 30 个字；不要提问。',
  };
  const l = LEVELS[proactiveLevel()] || LEVELS.normal;
  return { ...base, after: base.after * l.after, cooldown: base.cooldown * l.cooldown };
}

function setProactive(on) {
  localStorage.setItem(PROACTIVE_KEY, on ? '1' : '0');
}

function updateProactiveUI() {
  const on = proactiveOn();
  els.proactiveToggle.classList.toggle('on', on);
  els.proactiveToggle.setAttribute('aria-pressed', String(on));
  els.proactiveExtra.hidden = !on;
  document.querySelectorAll('#proactiveLevels button').forEach((b) => {
    b.classList.toggle('on', b.dataset.level === proactiveLevel());
  });
  if (!on) return;
  const hours = (ms) => {
    const v = ms / 3600e3;
    return v >= 10 ? Math.round(v) : Math.round(v * 10) / 10;
  };
  els.proactiveHint.textContent = `你没来多久他会开口：L ${hours(ruleFor(CAST[0]).after)} 小时 · 左见 ${hours(ruleFor(CAST[1]).after)} 小时 · 林创 ${hours(ruleFor(CAST[2]).after)} 小时`;
}

async function maybeProactive(ch, seen) {
  if (!proactiveOn() || !seen) return;
  const cfg = aiConfig();
  if (!cfg.key) return;
  const rule = ruleFor(ch);
  const now = Date.now();
  if (now - seen < rule.after) return;
  const last = Number(localStorage.getItem(proactiveAtKey(ch.id)) || 0);
  if (now - last < rule.cooldown) return;

  try {
    els.vnText.textContent = '……';
    const reply = (
      await chatJson({
        endpoint: cfg.endpoint,
        key: cfg.key,
        model: cfg.model,
        temperature: cfg.temperature,
        maxTokens: 80,
        messages: [
          { role: 'system', content: `${systemWithPresence(ch)}\n\n【任务】${rule.prompt}` },
          { role: 'user', content: '（她刚打开，还没说话。）' },
        ],
      })
    ).trim();
    if (!reply) throw new Error('空回复');
    chat.push({ role: 'assistant', text: cleanReply(reply) || reply, proactive: true });
    saveChat(ch.id, chat);
    localStorage.setItem(proactiveAtKey(ch.id), String(now));
    renderLine();
    if (permissionOn() && document.hidden && 'Notification' in window && Notification.permission === 'granted') {
      try {
        const n = new Notification(ch.cn, { body: reply, tag: 'after-proactive' });
        n.onclick = () => {
          window.focus();
          n.close();
        };
      } catch {
        /* ignore */
      }
    }
  } catch {
    renderLine();
  }
}

let proactiveBusy = false;
setInterval(async () => {
  if (proactiveBusy || els.scene.hidden || !proactiveOn()) return;
  const ch = CAST[active];
  const seen = Number(localStorage.getItem(seenKey(ch.id)) || 0);
  if (!seen) return;
  const rule = ruleFor(ch);
  const now = Date.now();
  if (now - seen < rule.after) return;
  const last = Number(localStorage.getItem(proactiveAtKey(ch.id)) || 0);
  if (now - last < rule.cooldown) return;
  proactiveBusy = true;
  await maybeProactive(ch, seen);
  proactiveBusy = false;
}, 60_000);

function renderLine() {
  stopSpeech();
  const lastA = [...chat].reverse().find((m) => m.role === 'assistant');
  els.vnText.dataset.raw = lastA ? lastA.text : '';
  els.vnText.textContent = lastA ? cleanReply(lastA.text) || lastA.text : '';
}

function pickZhVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = speechSynthesis.getVoices();
  const zh = voices.filter((v) => /zh|chinese|中文/i.test(`${v.lang} ${v.name}`));
  return (
    zh.find((v) => /Xiaoxiao|Yunxi|Huihui|Yunyang|Kangkang|Tingting|Meijia/i.test(v.name)) ||
    zh.find((v) => /zh-CN/i.test(v.lang)) ||
    zh[0] ||
    null
  );
}

const DEFAULT_VOICES = {
  load: 'male-qn-jingying',
  saken: 'male-qn-badao',
  rinso: 'male-qn-qingse',
};
const DEFAULT_EL_VOICES = { load: '', saken: '', rinso: '' };

function voiceConfig() {
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem('after.voice') || '{}');
  } catch {
    /* ignore */
  }
  const provider = saved.provider === 'elevenlabs' ? 'elevenlabs' : 'minimax';
  const mini = saved.minimax || {
    key: saved.key || '',
    groupId: saved.groupId || '',
    voices: saved.voices || {},
  };
  const el = saved.elevenlabs || { key: '', model: 'eleven_multilingual_v2', voices: {} };
  return {
    provider,
    lang: saved.lang === 'zh' || saved.lang === 'ja' ? saved.lang : 'auto',
    minimax: {
      key: mini.key || '',
      groupId: mini.groupId || '',
      voices: { ...DEFAULT_VOICES, ...(mini.voices || {}) },
    },
    elevenlabs: {
      key: el.key || '',
      model: el.model || 'eleven_multilingual_v2',
      voices: { ...DEFAULT_EL_VOICES, ...(el.voices || {}) },
    },
  };
}

let currentAudio = null;
let duckLevel = null;
let voiceClips = {};
let voiceDraftProvider = 'minimax';
let voiceLangDraft = 'auto';

function resolveLang(cfg, ch) {
  if (cfg.lang === 'ja' || cfg.lang === 'zh') return cfg.lang;
  const voiceId =
    cfg.provider === 'minimax'
      ? cfg.minimax.voices[ch.id] || ''
      : cfg.elevenlabs.voices[ch.id] || '';
  if (/^Japanese_/i.test(voiceId)) return 'ja';
  return 'zh';
}

function duckMusic(on) {
  if (!music || !music.audio || music.audio.paused) return;
  if (on) {
    if (duckLevel === null) duckLevel = music.audio.volume;
    music.audio.volume = Math.min(duckLevel, 0.16);
  } else if (duckLevel !== null) {
    music.audio.volume = duckLevel;
    duckLevel = null;
  }
}

function stopSpeech() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  duckMusic(false);
  els.vnVoice.classList.remove('on');
}

async function directTts(payload) {
  const { provider = 'minimax', key, groupId, voiceId, text, model, speed, pitch, endpoint } = payload;
  const content = String(text || '').trim();
  if (!content) throw new Error('缺少文本');

  if (provider === 'minimax') {
    const base = String(endpoint || 'https://api.minimax.chat/v1/t2a_v2').replace(/\/+$/, '');
    const url = groupId ? `${base}?GroupId=${encodeURIComponent(groupId)}` : base;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: model || 'speech-02-hd',
        text: content,
        stream: false,
        voice_setting: {
          voice_id: voiceId || 'male-qn-jingying',
          speed: Number(speed) || 1,
          vol: 1,
          pitch: Number(pitch) || 0,
        },
        audio_setting: { sample_rate: 32000, bitrate: 128000, format: 'mp3', channel: 1 },
      }),
    });
    const raw = await res.text();
    if (!res.ok) throw new Error(directErrorMessage(res.status, raw));
    const data = JSON.parse(raw);
    if (data.base_resp && data.base_resp.status_code !== 0) {
      throw new Error(data.base_resp.status_msg || 'MiniMax 合成失败');
    }
    const hex = data && data.data && data.data.audio;
    if (!hex) throw new Error('MiniMax 没有返回音频');
    const bytes = new Uint8Array(hex.length / 2);
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
    return new Blob([bytes], { type: 'audio/mpeg' });
  }

  if (provider === 'elevenlabs') {
    const voice = voiceId || '21m00Tcm4TlvDq8ikWAM';
    const url = String(endpoint || `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voice)}`).replace(/\/+$/, '');
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'xi-api-key': key, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
      body: JSON.stringify({
        text: content,
        model_id: model || 'eleven_multilingual_v2',
        voice_settings: { stability: 0.5, similarity_boost: 0.75 },
      }),
    });
    if (!res.ok) throw new Error(directErrorMessage(res.status, await res.text()));
    return res.blob();
  }

  if (provider === 'openai') {
    const url = String(endpoint || 'https://api.openai.com/v1/audio/speech').replace(/\/+$/, '');
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({ model: model || 'tts-1', voice: voiceId || 'alloy', input: content, response_format: 'mp3' }),
    });
    if (!res.ok) throw new Error(directErrorMessage(res.status, await res.text()));
    return res.blob();
  }

  throw new Error('未知的语音服务');
}

async function playTts(payload) {
  els.vnVoice.classList.add('on');
  let blob;
  try {
    blob = await directTts(payload);
  } catch (e) {
    if (AFTER_STATIC) throw e;
    const res = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `HTTP ${res.status}`);
    }
    blob = await res.blob();
  }
  currentAudio = new Audio(URL.createObjectURL(blob));
  duckMusic(true);
  currentAudio.onended = () => {
    els.vnVoice.classList.remove('on');
    currentAudio = null;
    duckMusic(false);
  };
  currentAudio.onerror = () => {
    els.vnVoice.classList.remove('on');
    currentAudio = null;
    duckMusic(false);
  };
  try {
    await currentAudio.play();
  } catch (e) {
    duckMusic(false);
    els.vnVoice.classList.remove('on');
    throw e;
  }
}

const jaCache = new Map();

async function translateToJa(text, ch) {
  if (jaCache.has(text)) return jaCache.get(text);
  const cfg = aiConfig();
  if (!cfg.key) return null;

  const out = (
    await chatJson({
      endpoint: cfg.endpoint,
      key: cfg.key,
      model: cfg.model,
      temperature: 0.3,
      maxTokens: 160,
      messages: [
        {
          role: 'system',
          content: `把用户给你的这句中文台词翻译成自然、口语化的日语，保留说话人「${ch.cn}」的语气。只输出日语译文，不要解释，不要加引号。`,
        },
        { role: 'user', content: text },
      ],
    })
  )
    .trim()
    .replace(/^「|」$/g, '');
  if (!out) throw new Error('翻译为空');
  jaCache.set(text, out);
  if (jaCache.size > 60) jaCache.delete(jaCache.keys().next().value);
  return out;
}

async function speakLine() {
  const rawText = (els.vnText.dataset.raw || els.vnText.textContent).trim();
  const text = cleanReply(rawText) || rawText;
  if (!text) return;
  stopSpeech();

  const clip = voiceClips[CAST[active].id] && (voiceClips[CAST[active].id][rawText] || voiceClips[CAST[active].id][text]);
  if (clip) {
    currentAudio = new Audio(clip);
    duckMusic(true);
    currentAudio.onended = () => {
      els.vnVoice.classList.remove('on');
      currentAudio = null;
      duckMusic(false);
    };
    currentAudio.onerror = () => {
      els.vnVoice.classList.remove('on');
      currentAudio = null;
      duckMusic(false);
    };
    els.vnVoice.classList.add('on');
    currentAudio.play().catch(() => {
      els.vnVoice.classList.remove('on');
      duckMusic(false);
    });
    return;
  }

  const cfg = voiceConfig();
  const ch = CAST[active];
  let say = text;
  if (resolveLang(cfg, ch) === 'ja') {
    try {
      say = (await translateToJa(text, ch)) || text;
    } catch (e) {
      toast(`翻译失败，按原文读：${e.message}`);
    }
  }
  try {
    if (cfg.provider === 'minimax' && cfg.minimax.key) {
      await playTts({
        provider: 'minimax',
        key: cfg.minimax.key,
        groupId: cfg.minimax.groupId,
        voiceId: cfg.minimax.voices[ch.id] || '',
        text: say,
      });
      return;
    }
    if (cfg.provider === 'elevenlabs' && cfg.elevenlabs.key) {
      await playTts({
        provider: 'elevenlabs',
        key: cfg.elevenlabs.key,
        model: cfg.elevenlabs.model,
        voiceId: cfg.elevenlabs.voices[ch.id] || '',
        text: say,
      });
      return;
    }
    toast('先在语音设置里填 Key，或使用预生成的语音包');
  } catch (e) {
    els.vnVoice.classList.remove('on');
    toast(`语音失败：${e.message}`);
  }
}

function openVoice() {
  const cfg = voiceConfig();
  voiceDraftProvider = cfg.provider;
  els.voiceKey.value = cfg.minimax.key;
  els.voiceGroup.value = cfg.minimax.groupId;
  els.voiceLoad.value = cfg.minimax.voices.load;
  els.voiceSaken.value = cfg.minimax.voices.saken;
  els.voiceRinso.value = cfg.minimax.voices.rinso;
  els.elKey.value = cfg.elevenlabs.key;
  els.elModel.value = cfg.elevenlabs.model;
  els.elLoad.value = cfg.elevenlabs.voices.load;
  els.elSaken.value = cfg.elevenlabs.voices.saken;
  els.elRinso.value = cfg.elevenlabs.voices.rinso;
  voiceLangDraft = cfg.lang;
  updateVoiceUI();
  document.getElementById('mini').hidden = true;
  els.voiceMini.hidden = false;
}

function updateVoiceUI() {
  document.querySelectorAll('#voiceProviders button').forEach((b) => {
    b.classList.toggle('on', b.dataset.provider === voiceDraftProvider);
  });
  els.voiceMm.hidden = voiceDraftProvider !== 'minimax';
  els.voiceEl.hidden = voiceDraftProvider !== 'elevenlabs';
  document.querySelectorAll('#voiceLangs button').forEach((b) => {
    b.classList.toggle('on', b.dataset.lang === voiceLangDraft);
  });
}

function openScene() {
  const ch = CAST[active];
  const seen = Number(localStorage.getItem(seenKey(ch.id)) || 0);
  els.scene.hidden = false;
  els.talkName.textContent = ch.cn;
  chat = loadChat(ch.id);
  if (!chat.length) {
    chat = [{ role: 'assistant', text: ch.lines[0] }];
    saveChat(ch.id, chat);
  } else if (
    ch.id === 'load' &&
    chat[0] &&
    chat[0].role === 'assistant' &&
    chat[0].text === '……你回来了。'
  ) {
    chat[0].text = '……你回来了。我好想你。';
    saveChat(ch.id, chat);
  }
  els.talkInput.value = '';
  renderLine();
  if (music.audio.src && !music.audio.paused) {
    els.nowPlaying.hidden = false;
    els.npTitle.textContent = `一起听 · ${(music.tracks[music.index] || {}).name || ''}`;
  }
  if (!proactiveBusy) {
    proactiveBusy = true;
    maybeProactive(ch, seen).finally(() => {
      proactiveBusy = false;
    });
  }
  if (permissionOn() && !lateNightShown) {
    const h = new Date().getHours();
    if (h >= 1 && h < 5) {
      lateNightShown = true;
      setTimeout(() => toast(`${ch.cn}：这么晚还不睡。`), 1500);
    }
  }
  localStorage.setItem(seenKey(ch.id), String(Date.now()));
}

function closeScene() {
  els.scene.hidden = true;
  els.talkInput.blur();
  stopSpeech();
}

function contentFrom(data) {
  const choice = data && data.choices && data.choices[0];
  const message = (choice && choice.message) || {};
  let content = message.content;
  if (Array.isArray(content)) content = content.map((p) => (p && (p.text || p.content)) || '').join('');
  if (!content) content = message.reasoning_content || (choice && choice.text) || data.output_text;
  if (!content && data && data.candidates && data.candidates[0] && data.candidates[0].content) {
    const parts = data.candidates[0].content.parts || [];
    content = parts.map((p) => (p && p.text) || '').join('');
  }
  return content ? String(content).trim() : '';
}

function directErrorMessage(status, raw) {
  let msg = '';
  try {
    const data = JSON.parse(raw);
    msg = (data.error && data.error.message) || data.message || '';
  } catch {
    /* not JSON */
  }
  if (/无可用凭证|无可用渠道|当前无可用|no available|no channel|no credentials/i.test(msg)) {
    return `中转站没有可用上游（不是格式问题）：${msg}`;
  }
  if (status === 503) return `上游 503：服务暂时不可用，请换模型或稍后重试。${msg}`;
  if (status === 502) return `上游 502：网关错误，请稍后重试。${msg}`;
  if (status === 504) return `上游 504：超时，请稍后重试。${msg}`;
  return `上游返回 ${status}：${msg || String(raw || '').slice(0, 300)}`;
}

function directChatUrl(endpoint) {
  const base = String(endpoint || '').trim().replace(/\/+$/, '');
  return /\/chat\/completions$/i.test(base) ? base : `${base}/chat/completions`;
}

async function directRequest(payload, stream) {
  const base = String(payload.endpoint || '').trim().replace(/\/+$/, '');
  const url = directChatUrl(base);
  const requested = payload.model || 'deepseek-chat';
  const models = [requested];
  if (requested.includes('/')) {
    const tail = requested.split('/').pop();
    if (tail && !models.includes(tail)) models.push(tail);
  }

  let last = null;
  let lastStatus = 0;
  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(payload.key ? { Authorization: `Bearer ${payload.key}` } : {}),
        },
        body: JSON.stringify({
          model,
          messages: payload.messages,
          temperature: payload.temperature,
          max_tokens: payload.maxTokens,
          stream,
        }),
      });
      if (res.ok) return res;
      const raw = await res.text();
      lastStatus = res.status;
      last = new Error(directErrorMessage(res.status, raw));
      const retryable = [502, 503, 504].includes(res.status);
      if (!retryable || attempt === 1) break;
      await new Promise((r) => setTimeout(r, 800));
    }
    if (![400, 404, 500, 502, 503, 504].includes(lastStatus)) break;
  }
  throw last || new Error('直连失败');
}

async function directChat(payload, onDelta) {
  const res = await directRequest(payload, true);
  const ct = String(res.headers.get('content-type') || '').toLowerCase();
  if (!ct.includes('text/event-stream')) {
    const raw = await res.text();
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      throw new Error(`上游返回的不是 JSON：${raw.slice(0, 200)}`);
    }
    const text = contentFrom(data);
    if (!text) throw new Error(`上游没有返回内容：${raw.slice(0, 200)}`);
    onDelta(text);
    return text;
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  let text = '';
  for (;;) {
    const chunk = await reader.read();
    if (chunk.done) break;
    buf += decoder.decode(chunk.value, { stream: true });
    const lines = buf.split('\n');
    buf = lines.pop() || '';
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line.startsWith('data:')) continue;
      const data = line.slice(5).trim();
      if (!data || data === '[DONE]') continue;
      let json;
      try {
        json = JSON.parse(data);
      } catch {
        continue;
      }
      if (json.error) throw new Error(json.error.message || '上游流式错误');
      const delta = json.choices?.[0]?.delta;
      let piece = delta?.content || delta?.reasoning_content || json.choices?.[0]?.text;
      if (!piece && json.candidates?.[0]?.content?.parts) {
        piece = json.candidates[0].content.parts.map((p) => p.text || '').join('');
      }
      if (piece) {
        text += piece;
        onDelta(text);
      }
    }
  }
  return text;
}

async function directNonStream(payload) {
  const res = await directRequest(payload, false);
  const raw = await res.text();
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error(`上游返回的不是 JSON：${raw.slice(0, 200)}`);
  }
  const text = contentFrom(data);
  if (!text) throw new Error(`上游没有返回内容：${raw.slice(0, 200)}`);
  return text;
}

async function requestChat(payload, onDelta) {
  try {
    return await directChat(payload, onDelta);
  } catch (e) {
    if (AFTER_STATIC) throw e;
    return streamChat(payload, onDelta);
  }
}

async function chatJson(payload) {
  try {
    return await directNonStream(payload);
  } catch (e) {
    if (AFTER_STATIC) throw e;
    return nonStreamChat(payload);
  }
}

const GROUP_KEY = 'after.groupChat';
const GROUP_INTRO = [
  { id: 'load', text: '谁让你们进来的。' },
  { id: 'saken', text: '她叫的。你管得着？' },
  { id: 'rinso', text: '……你们挡住她了。' },
];
let groupChat = null;
let groupBusy = false;

function ensureGroup() {
  if (groupChat) return groupChat;
  try {
    const raw = JSON.parse(localStorage.getItem(GROUP_KEY) || 'null');
    if (Array.isArray(raw) && raw.length) groupChat = raw;
  } catch {
    /* ignore */
  }
  if (!groupChat) groupChat = [{ role: 'assistant', lines: GROUP_INTRO.map((x) => ({ ...x })) }];
  saveGroup();
  return groupChat;
}

function saveGroup() {
  try {
    localStorage.setItem(GROUP_KEY, JSON.stringify(groupChat || []));
  } catch {
    /* ignore */
  }
}

function groupChar(id) {
  return CAST.find((c) => c.id === id) || null;
}

function groupName(id) {
  const ch = groupChar(id);
  return ch ? ch.cn : '群聊';
}

function renderGroup() {
  if (!els.groupList) return;
  const g = ensureGroup();
  els.groupList.replaceChildren();

  const add = (id, text, you = false) => {
    const clean = id === 'load' ? text.replace(/…+/g, '').replace(/\.{3,}/g, '').trim() : text;
    if (!clean) return;
    const row = document.createElement('div');
    row.className = `group-msg${you ? ' you' : ` ${id}`}`;
    if (!you) {
      const ch = groupChar(id);
      const img = document.createElement('img');
      img.className = 'group-av';
      img.alt = ch ? ch.cn : '';
      img.src = ch ? `/assets/portraits/${ch.id}.jpg` : '/assets/icons/icon-192.png';
      row.appendChild(img);
    }
    const body = document.createElement('div');
    body.className = 'group-body';
    const name = document.createElement('p');
    name.className = 'group-name';
    name.textContent = you ? '你' : groupName(id);
    const bubble = document.createElement('div');
    bubble.className = 'group-bubble';
    bubble.textContent = clean;
    body.append(name, bubble);
    row.appendChild(body);
    els.groupList.appendChild(row);
  };

  for (const m of g) {
    if (m.role === 'user') {
      add('you', m.text, true);
    } else if (Array.isArray(m.lines)) {
      for (const line of m.lines) add(line.id, line.text);
    } else if (m.text) {
      add('group', m.text);
    }
  }
  if (groupBusy) {
    const t = document.createElement('div');
    t.className = 'group-typing';
    t.textContent = '他们三个在看你……';
    els.groupList.appendChild(t);
  }
  els.groupList.scrollTop = els.groupList.scrollHeight;
}

function parseGroupReply(raw) {
  const text = String(raw || '')
    .replace(/```[a-z]*\n?/gi, '')
    .replace(/```/g, '')
    .trim();
  const idOf = (name) => {
    if (/^(load|l)$/i.test(name)) return 'load';
    if (/^(左见|saken)$/i.test(name)) return 'saken';
    if (/^(林创|rinso)$/i.test(name)) return 'rinso';
    return null;
  };
  const out = [];
  for (const line of text.split(/\n+/)) {
    const m = line.match(/^\s*(?:[-*]\s*)?(?:\*\*)?\s*(Load|L|左见|Saken|林创|Rinso)\s*(?:\*\*)?\s*[：:]\s*(.+?)\s*$/i);
    if (!m) continue;
    const id = idOf(m[1]);
    const body = m[2].replace(/^\*+|\*+$/g, '').trim();
    if (id && body) out.push({ id, text: body });
  }
  if (!out.length) {
    const parts = text.split(/(?=(?:Load|左见|林创|Saken|Rinso)\s*[：:])/i);
    for (const part of parts) {
      const m = part.match(/^\s*(?:\*\*)?\s*(Load|L|左见|Saken|林创|Rinso)\s*(?:\*\*)?\s*[：:]\s*([\s\S]+)$/i);
      if (!m) continue;
      const id = idOf(m[1]);
      const body = m[2].replace(/^\*+|\*+$/g, '').trim();
      if (id && body) out.push({ id, text: body });
    }
  }
  return out;
}

function privateExcerpt(id) {
  const ch = groupChar(id);
  const msgs = loadChat(id).filter((m) => !m.local).slice(-6);
  if (!msgs.length) return '（你们还没私下聊过）';
  return msgs.map((m) => `${m.role === 'user' ? '她' : ch ? ch.cn : '你'}：${m.text}`).join('\n');
}

function groupSystem() {
  const personas = CAST.map((ch) => {
    const n = AFTER_NOTES[ch.id] || {};
    return [
      `【${ch.cn}】`,
      STORY_MEMORY[ch.id] || '',
      `日常：${DAILY_MEMORY[ch.id] || ''}`,
      `结局：${ROUTE_MEMORY[ch.id] || ''}`,
      `性格：${n.note || ''}`,
      `说话：${n.style || ''}`,
      GROUP_VOICE[ch.id] ? `群聊表现：${GROUP_VOICE[ch.id]}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }).join('\n\n');

  const excerpts = CAST.map(
    (ch) => `【${ch.cn} 和她的私下聊天】\n${privateExcerpt(ch.id)}`,
  ).join('\n\n');

  return [
    '你是《EmptyBox 空盒子》AFTER 的群聊小剧场，同时扮演 Load、左见、林创。',
    '这是真结局之后的平行小剧场，不是正史；三个人同时在场，玩家也在。',
    personas,
    excerpts,
    '【规则】',
    '1. 每次只写三个人的台词，每行以「Load：」「左见：」「林创：」开头；三个人都要出现，每人 1~2 句，每句不超过 50 字。',
    '2. 不要旁白、动作、括号、星号、心理描写；不要替玩家说话；不要提 AI、模型、程序。',
    '3. Load 占有欲强、偏执，会直接叫另外两个「小三」，会划边界、让她们走；他不撒娇、不被动、不祝福，也不会表现得委屈、等哄、像被欺负了。左见会回「不被爱的才是小三」；林创不加入这种争抢，但会正面回应玩家。',
    '4. Load 在群聊里禁止使用省略号「……」或「...」；句子直接、完整、冷。L 吃醋时会用「过来」「亲我」「你们可以走了」这种直接的话；不会说「再叫我会当真」「这就好」这种把自己放低的话。',
    '5. 林创每轮最多一句，能短就短；大多数时候只回「嗯」「好」「你过来」这种短句。不要每句都比喻、不要写诗；她撒娇、要亲亲时不要用「我在听」答非所问，要正面回应。',
    '6. 三个人都会引用玩家私下说过的话，用「你上次说……」或直接复述；只引用上面真实存在的私下记录，没有就承认「你还没跟我说过」。',
    '7. 这是修罗场拌嘴，不要真的动手、不要提枪和自杀的细节、不要攻击玩家。林创绝对不要说「她不是奖品」这种话，也不会把自己放进争抢里。',
    '8. 玩家说亲亲、抱抱、撒娇时，三个人都要正面回应，不能装傻、不能答非所问、不能只说「我在听」。',
    '9. 不要每轮重复同一句；根据玩家这句话反应。最后留白，等玩家说。',
    '【语气参考，不要每轮照抄】',
    'Load：两位小三，聊得挺开心。',
    'Load：过来。亲我。',
    '左见：不行，先亲我。',
    '林创：……好。',
  ].join('\n\n');
}

async function sendGroup() {
  const text = els.groupInput.value.trim();
  if (!text || groupBusy) return;
  const cfg = aiConfig();
  if (!cfg.key) {
    toast('先在设置里填 AI Key');
    return;
  }
  const g = ensureGroup();
  g.push({ role: 'user', text });
  els.groupInput.value = '';
  groupBusy = true;
  saveGroup();
  renderGroup();

  try {
    const messages = [{ role: 'system', content: groupSystem() }];
    for (const m of g.slice(-8)) {
      if (m.role === 'user') {
        messages.push({ role: 'user', content: `玩家：${m.text}` });
      } else if (Array.isArray(m.lines)) {
        messages.push({
          role: 'assistant',
          content: m.lines.map((line) => `${groupName(line.id)}：${line.text}`).join('\n'),
        });
      } else if (m.text) {
        messages.push({ role: 'assistant', content: m.text });
      }
    }
    const raw = await chatJson({
      endpoint: cfg.endpoint,
      key: cfg.key,
      model: cfg.model,
      temperature: Math.max(Number(cfg.temperature) || 0.85, 0.9),
      maxTokens: 800,
      messages,
    });
    const lines = parseGroupReply(raw);
    if (!lines.length) throw new Error('他们没按格式说话，再试一次');
    g.push({ role: 'assistant', lines });
    saveGroup();
  } catch (e) {
    toast(`群聊失败：${e.message}`);
  } finally {
    groupBusy = false;
    renderGroup();
    els.groupInput.focus();
  }
}

function openGroupPanel() {
  ensureGroup();
  els.group.hidden = false;
  renderGroup();
  setTimeout(() => els.groupInput.focus(), 80);
}

function closeGroupPanel() {
  els.group.hidden = true;
}

els.talkGroup.addEventListener('click', openGroupPanel);
els.openGroup.addEventListener('click', openGroupPanel);
els.groupClose.addEventListener('click', closeGroupPanel);
els.groupClear.addEventListener('click', () => {
  groupChat = [{ role: 'assistant', lines: GROUP_INTRO.map((x) => ({ ...x })) }];
  saveGroup();
  renderGroup();
  toast('群聊已重置');
});
els.groupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  sendGroup();
});
els.groupInput.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeGroupPanel();
});

async function streamChat(payload, onDelta) {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, stream: true }),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || `HTTP ${res.status}`);
  }

  const ct = String(res.headers.get('content-type') || '').toLowerCase();
  if (!ct.includes('text/event-stream')) {
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    const text = String(data.text || '');
    if (text) onDelta(text);
    return text;
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  let text = '';
  for (;;) {
    const chunk = await reader.read();
    if (chunk.done) break;
    buf += decoder.decode(chunk.value, { stream: true });
    const lines = buf.split('\n');
    buf = lines.pop() || '';
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line.startsWith('data:')) continue;
      const data = line.slice(5).trim();
      if (!data || data === '[DONE]') continue;
      let json;
      try {
        json = JSON.parse(data);
      } catch {
        continue;
      }
      if (json.error) throw new Error(json.error);
      const delta = json.choices?.[0]?.delta;
      const piece = delta?.content || delta?.reasoning_content || json.choices?.[0]?.text;
      if (piece) {
        text += piece;
        onDelta(text);
      }
    }
  }
  return text;
}

async function nonStreamChat(payload) {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, stream: false }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return String(data.text || '').trim();
}

async function maybeSummarize(ch) {
  const cfg = aiConfig();
  if (!cfg.key || chat.length < 30) return;
  const last = Number(localStorage.getItem(summaryAtKey(ch.id)) || 0);
  if (chat.length - last < 20) return;
  localStorage.setItem(summaryAtKey(ch.id), String(chat.length));

  const transcript = chat
    .filter((m) => !m.local)
    .slice(-60)
    .map((m) => `${m.role === 'user' ? '她' : ch.cn}：${m.text}`)
    .join('\n');

  try {
    const summary = (
      await chatJson({
        endpoint: cfg.endpoint,
        key: cfg.key,
        model: cfg.model,
        temperature: 0.3,
        maxTokens: 220,
        messages: [
          {
            role: 'system',
            content:
              '你是记忆整理器。把下面的对话压缩成不超过 150 字的中文记忆，只保留：称呼、约定、重要事件、她的偏好、情绪变化。不要编造，不要写台词。',
          },
          { role: 'user', content: transcript },
        ],
      })
    ).trim();
    if (summary) localStorage.setItem(summaryKey(ch.id), summary.slice(0, 500));
  } catch {
    /* 摘要失败不影响聊天 */
  }
}

async function sendMessage() {
  const text = els.talkInput.value.trim();
  if (!text) return;
  const nameMatch = text.match(/(?:我叫|我的名字是)[\s:：,，]*([\u4e00-\u9fa5A-Za-z0-9_·]{1,12})/);
  if (nameMatch && nameMatch[1] && !/^(你|他|她|什么|谁)/.test(nameMatch[1])) {
    localStorage.setItem(PLAYER_NAME_KEY, nameMatch[1]);
    els.playerName.value = nameMatch[1];
  }
  const ch = CAST[active];
  els.talkInput.value = '';
  localStorage.setItem(seenKey(ch.id), String(Date.now()));
  chat.push({ role: 'user', text });
  saveChat(ch.id, chat);
  els.vnText.textContent = '……';

  const cfg = aiConfig();
  if (!cfg.key) {
    chat.push({ role: 'assistant', text: '（先把 API Key 填进来吧。点右上角的齿轮。）', local: true });
    renderLine();
    return;
  }

  const history = chat
    .filter((m) => !m.local)
    .slice(-24)
    .map((m) => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text }));

  const payload = {
    endpoint: cfg.endpoint,
    key: cfg.key,
    model: cfg.model,
    temperature: cfg.temperature,
    maxTokens: 320,
    messages: [{ role: 'system', content: systemWithPresence(ch) }, ...history],
  };

  try {
    let reply = '';
    if (cfg.stream === false) {
      reply = await chatJson(payload);
    } else {
      reply = await requestChat(payload, (partial) => {
        els.vnText.textContent = partial || '……';
        els.vnText.scrollTop = els.vnText.scrollHeight;
      });
    }
    if (!reply) reply = await chatJson(payload);
    chat.push({ role: 'assistant', text: cleanReply(reply) || reply || '……' });
    saveChat(ch.id, chat);
    maybeSummarize(ch);
  } catch (e) {
    chat.push({ role: 'assistant', text: `（连不上：${e.message}）`, local: true });
  } finally {
    renderLine();
  }
}

function openAiConfig() {
  const cfg = aiConfig();
  els.aiEndpoint.value = cfg.endpoint || '';
  els.aiModel.value = cfg.model || 'deepseek-chat';
  els.aiKey.value = cfg.key || '';
  els.aiTemp.value = String(cfg.temperature ?? 0.85);
  els.aiTempValue.textContent = Number(els.aiTemp.value).toFixed(2);
  els.aiNoStream.checked = cfg.stream === false;
  els.aiMini.hidden = false;
}

els.enter.addEventListener('click', openScene);
els.vnVoice.addEventListener('click', speakLine);
els.sceneBack.addEventListener('click', (e) => {
  e.stopPropagation();
  closeScene();
});

els.talkForm.addEventListener('submit', (e) => {
  e.preventDefault();
  sendMessage();
});
els.talkInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    sendMessage();
  }
});
els.talkConfig.addEventListener('click', openAiConfig);
els.talkClear.addEventListener('click', () => {
  const ch = CAST[active];
  chat = [{ role: 'assistant', text: ch.lines[0] }];
  saveChat(ch.id, chat);
  localStorage.removeItem(summaryKey(ch.id));
  localStorage.removeItem(summaryAtKey(ch.id));
  renderLine();
});
els.aiSave.addEventListener('click', () => {
  const cfg = {
    endpoint: els.aiEndpoint.value.trim(),
    model: els.aiModel.value.trim() || 'deepseek-chat',
    key: els.aiKey.value.trim(),
    temperature: Number(els.aiTemp.value),
    stream: !els.aiNoStream.checked,
  };
  if (!cfg.endpoint) {
    toast('接口地址不能为空');
    return;
  }
  localStorage.setItem('after.ai', JSON.stringify(cfg));
  els.aiMini.hidden = true;
});
els.aiTemp.addEventListener('input', () => {
  els.aiTempValue.textContent = Number(els.aiTemp.value).toFixed(2);
});
async function fetchModelList(endpoint, key) {
  const base = String(endpoint || '').trim().replace(/\/+$/, '');
  const url = /\/models$/i.test(base) ? base : `${base.replace(/\/chat\/completions$/i, '')}/models`;
  try {
    const res = await fetch(url, { headers: { Authorization: `Bearer ${key}` } });
    const raw = await res.text();
    if (!res.ok) throw new Error(directErrorMessage(res.status, raw));
    const data = JSON.parse(raw);
    const list = Array.isArray(data.data) ? data.data : Array.isArray(data.models) ? data.models : Array.isArray(data) ? data : [];
    return list.map((m) => (typeof m === 'string' ? m : m.id || m.name || m.model)).filter(Boolean);
  } catch (e) {
    if (AFTER_STATIC) throw e;
    const res = await fetch('/api/models', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ endpoint, key }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return Array.isArray(data.models) ? data.models : [];
  }
}

els.aiModels.addEventListener('click', async () => {
  const endpoint = els.aiEndpoint.value.trim();
  const key = els.aiKey.value.trim();
  if (!endpoint) {
    toast('先填接口地址');
    return;
  }
  if (!key) {
    toast('先填 API Key');
    return;
  }
  const old = els.aiModels.textContent;
  els.aiModels.disabled = true;
  els.aiModels.textContent = '获取中…';
  try {
    const models = await fetchModelList(endpoint, key);
    els.aiModelList.replaceChildren(
      ...models.slice(0, 200).map((id) => {
        const option = document.createElement('option');
        option.value = id;
        return option;
      }),
    );
    if (!els.aiModel.value.trim() && models.length) els.aiModel.value = models[0];
    toast(`找到 ${models.length} 个模型，点模型输入框选择`);
  } catch (e) {
    toast(`获取失败：${e.message}`);
  } finally {
    els.aiModels.disabled = false;
    els.aiModels.textContent = old;
  }
});
els.aiTest.addEventListener('click', async () => {
  const endpoint = els.aiEndpoint.value.trim();
  const key = els.aiKey.value.trim();
  const model = els.aiModel.value.trim() || 'deepseek-chat';
  if (!endpoint) {
    toast('先填接口地址');
    return;
  }
  if (!key) {
    toast('先填 API Key');
    return;
  }
  const label = els.aiTest.textContent;
  els.aiTest.disabled = true;
  els.aiTest.textContent = '测试中…';
  try {
    await chatJson({
      endpoint,
      key,
      model,
      temperature: 0,
      maxTokens: 8,
      messages: [{ role: 'user', content: 'ping' }],
    });
    toast(`连接成功 · ${model}`);
  } catch (e) {
    toast(`连接失败：${e.message}`);
  } finally {
    els.aiTest.disabled = false;
    els.aiTest.textContent = label;
  }
});

/* ---------------- CG 查看 / 保存 ---------------- */
let cgList = [];
let cgAt = 0;
let cgTab = '';
let customCGs = [];
let customCGsReady = false;

function openCGDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('no indexedDB'));
      return;
    }
    const req = indexedDB.open('after-cg', 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains('cgs')) {
        req.result.createObjectStore('cgs', { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function loadCustomCGs() {
  try {
    const db = await openCGDB();
    const rows = await new Promise((resolve, reject) => {
      const tx = db.transaction('cgs', 'readonly');
      const req = tx.objectStore('cgs').getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
    customCGs = rows.map((row) => ({
      id: row.id,
      charId: row.charId,
      name: row.name,
      blob: row.blob,
      url: URL.createObjectURL(row.blob),
    }));
  } catch {
    customCGs = [];
  }
  customCGsReady = true;
}

async function saveCustomCG(row) {
  const db = await openCGDB();
  await new Promise((resolve, reject) => {
    const tx = db.transaction('cgs', 'readwrite');
    tx.objectStore('cgs').put(row);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function deleteCustomCG(id) {
  const db = await openCGDB();
  await new Promise((resolve, reject) => {
    const tx = db.transaction('cgs', 'readwrite');
    tx.objectStore('cgs').delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function cgPool(tab) {
  const ch = CAST.find((c) => c.id === tab);
  if (!ch) return [];
  return [
    ...ch.cgs.map((src) => ({ src })),
    ...customCGs.filter((c) => c.charId === tab).map((c) => ({ src: c.url, custom: true, id: c.id, name: c.name })),
  ];
}

function updateCGTabs() {
  document.querySelectorAll('#cgTabs button').forEach((b) => {
    b.classList.toggle('on', b.dataset.cg === cgTab);
  });
}

function renderCGGrid() {
  const ch = CAST[active];
  cgList = cgPool(cgTab);
  cgAt = 0;
  els.cgGrid.replaceChildren();
  if (!cgList.length) {
    const p = document.createElement('p');
    p.className = 'cg-empty';
    p.textContent = '这组还没有 CG。';
    els.cgGrid.appendChild(p);
  } else {
    cgList.forEach((c, i) => {
      const b = document.createElement('div');
      b.className = 'cg-card';
      if (c.src === cgFor(ch)) b.classList.add('current');
      b.tabIndex = 0;
      const img = document.createElement('img');
      img.src = c.src;
      img.alt = `CG ${i + 1}`;
      const save = document.createElement('a');
      save.className = 'cg-save';
      save.href = c.src;
      save.download = `after-cg-${i + 1}.jpg`;
      save.textContent = '保存';
      save.addEventListener('click', (e) => e.stopPropagation());
      if (c.custom) {
        const tag = document.createElement('span');
        tag.className = 'cg-tag';
        tag.textContent = '本机';
        const del = document.createElement('button');
        del.className = 'cg-del';
        del.textContent = '×';
        del.title = '移除这张本机 CG';
        del.addEventListener('click', async (e) => {
          e.stopPropagation();
          await removeCustomCG(c.id);
        });
        b.append(tag, del);
      }
      b.append(img, save);
      b.addEventListener('click', () => showCG(i));
      b.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') showCG(i);
      });
      els.cgGrid.appendChild(b);
    });
  }
  updateCGTabs();
  els.cgView.hidden = true;
}

function openHistory() {
  const ch = CAST[active];
  els.historyTitle.textContent = `${ch.cn} · 聊天记录`;
  els.historyList.replaceChildren();
  const msgs = chat.filter((m) => !m.local);
  if (!msgs.length) {
    const p = document.createElement('div');
    p.className = 'music-empty';
    p.textContent = '还没有对话。';
    els.historyList.appendChild(p);
  } else {
    for (const m of msgs) {
      const row = document.createElement('div');
      row.className = `history-row ${m.role === 'user' ? 'user' : 'ai'}`;
      const who = document.createElement('span');
      who.className = 'history-who';
      who.textContent = m.role === 'user' ? '你' : ch.cn;
      const text = document.createElement('div');
      text.className = 'history-text';
      text.textContent = cleanReply(m.text) || m.text;
      row.append(who, text);
      els.historyList.appendChild(row);
    }
  }
  els.historyMini.hidden = false;
  els.historyList.scrollTop = els.historyList.scrollHeight;
}

async function openCG() {
  if (!customCGsReady) await loadCustomCGs();
  cgTab = CAST[active].id;
  els.cgTitle.textContent = 'CG';
  renderCGGrid();
  els.cg.hidden = false;
}

async function addCustomCGs(files) {
  const list = [...files].filter(
    (f) => /^image\//.test(f.type) || /\.(png|jpe?g|webp|gif|avif)$/i.test(f.name),
  );
  if (!list.length) {
    toast('这些不是图片文件');
    return;
  }

  const charId = cgTab || CAST[active].id;
  let added = 0;
  for (const file of list) {
    if (file.size > 20 * 1024 * 1024) {
      toast(`${file.name} 太大，跳过`);
      continue;
    }
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const row = {
      id,
      charId,
      name: file.name.replace(/\.[^.]+$/, ''),
      blob: file,
    };
    try {
      await saveCustomCG(row);
    } catch {
      /* 内存里也能看，只是刷新后消失 */
    }
    customCGs.push({ ...row, url: URL.createObjectURL(file) });
    added++;
  }

  if (added) {
    renderCGGrid();
    toast(`已添加 ${added} 张 CG（仅本机）`);
  } else {
    toast('没有添加成功');
  }
}

async function removeCustomCG(id) {
  const c = customCGs.find((x) => x.id === id);
  if (!c) return;
  if (!confirm('移除这张本机 CG？')) return;
  try {
    await deleteCustomCG(id);
  } catch {
    /* ignore */
  }
  URL.revokeObjectURL(c.url);
  customCGs = customCGs.filter((x) => x.id !== id);
  const key = cgStoreKey(c.charId);
  if (localStorage.getItem(key) === `custom:${id}`) localStorage.removeItem(key);
  renderCGGrid();
  if (CAST[active] && CAST[active].id === c.charId) applyCharacter(active);
  toast('已移除');
}

function showCG(i) {
  if (!cgList.length) return;
  cgAt = (i + cgList.length) % cgList.length;
  const c = cgList[cgAt];
  els.cgImg.src = c.src;
  els.cgImg.alt = `CG ${cgAt + 1}`;
  els.cgIndex.textContent = `${cgAt + 1} / ${cgList.length}`;
  els.cgSave.href = c.src;
  els.cgSave.download = `after-cg-${cgAt + 1}.jpg`;
  els.cgView.hidden = false;
}

function closeCG() {
  els.cg.hidden = true;
  els.cgView.hidden = true;
}

els.talkHistory.addEventListener('click', openHistory);
els.talkFull.addEventListener('click', async () => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch {
    toast('这个浏览器不支持全屏；iPhone 请用 Safari 分享 → 添加到主屏幕');
  }
});
els.talkCG.addEventListener('click', openCG);
document.querySelectorAll('#cgTabs button').forEach((b) => {
  b.addEventListener('click', () => {
    cgTab = b.dataset.cg;
    renderCGGrid();
  });
});
els.talkSwitch.addEventListener('click', cycleCG);
els.cgSet.addEventListener('click', () => {
  const c = cgList[cgAt];
  if (!c) return;
  setCG(CAST[active], c.custom ? `custom:${c.id}` : c.src);
  els.cgView.hidden = true;
  toast('已设为背景');
});
els.cgAdd.addEventListener('click', () => els.cgUpload.click());
els.cgUpload.addEventListener('change', async () => {
  if (els.cgUpload.files && els.cgUpload.files.length) {
    await addCustomCGs(els.cgUpload.files);
  }
  els.cgUpload.value = '';
});
els.cgClose.addEventListener('click', closeCG);
els.cgBack.addEventListener('click', () => {
  els.cgView.hidden = true;
});
els.cgPrev.addEventListener('click', () => showCG(cgAt - 1));
els.cgNext.addEventListener('click', () => showCG(cgAt + 1));
els.cg.addEventListener('click', (e) => {
  if (e.target === els.cg) closeCG();
});

/* ---------------- 一起听 ---------------- */
const MUSIC_LINES = {
  load: ['这首……可以。', '放着吧。我在听。'],
  saken: ['这歌不错。', '你也会听这种？'],
  rinso: ['嗯。听着。', '这个节奏，像光。'],
};

const music = {
  audio: new Audio(),
  tracks: [],
  userTracks: [],
  userTracksReady: false,
  index: -1,
  current: null,
  lineFor: -1,
};
music.audio.volume = 0.8;
music.audio.preload = 'metadata';

let musicMap = {};
let musicTab = 'mine';
let licenseMap = {};

function licenseOf(t) {
  return licenseMap[t.name] || 'unknown';
}

function licenseLabel(id) {
  return id === 'free'
    ? '可商用'
    : id === 'personal'
      ? '仅个人'
      : id === 'local'
        ? '仅本地'
        : '待确认';
}

async function loadLicenses() {
  try {
    const res = await fetch('/assets/music/licenses.json');
    licenseMap = res.ok ? await res.json() : {};
  } catch {
    licenseMap = {};
  }
}

function openMusicDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('no indexedDB'));
      return;
    }
    const req = indexedDB.open('after-music', 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains('tracks')) {
        req.result.createObjectStore('tracks', { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function loadUserTracks() {
  try {
    const db = await openMusicDB();
    const rows = await new Promise((resolve, reject) => {
      const tx = db.transaction('tracks', 'readonly');
      const req = tx.objectStore('tracks').getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
    music.userTracks = rows.map((row) => ({
      id: row.id,
      name: row.name,
      title: row.title || row.name,
      artist: row.artist || '',
      lyrics: row.lyrics || '',
      file: row.file || row.name,
      user: true,
      blob: row.blob,
      url: URL.createObjectURL(row.blob),
    }));
  } catch {
    music.userTracks = [];
  }
  music.userTracksReady = true;
}

async function saveUserTrack(row) {
  const db = await openMusicDB();
  await new Promise((resolve, reject) => {
    const tx = db.transaction('tracks', 'readwrite');
    tx.objectStore('tracks').put(row);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function ownerOf(t) {
  if (t.user) return 'user';
  for (const [id, list] of Object.entries(musicMap)) {
    if (Array.isArray(list) && list.some((title) => t.name.endsWith(title))) return id;
  }
  return 'other';
}

function ownerLabel(id) {
  if (id === 'user') return '我的';
  if (id === 'common') return '共同';
  if (id === 'other') return '其他';
  const ch = CAST.find((c) => c.id === id);
  return ch ? ch.cn : '';
}

async function loadMusicMap() {
  try {
    const res = await fetch('/assets/music/characters.json');
    musicMap = res.ok ? await res.json() : {};
  } catch {
    musicMap = {};
  }
}

function fmtTime(sec) {
  if (!Number.isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

const MUSIC_LYRICS_KEY = 'after.musicLyrics';

function lyricsKey(t) {
  return t.id || t.url || t.name;
}

function lyricsMap() {
  try {
    return JSON.parse(localStorage.getItem(MUSIC_LYRICS_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

function trackLyrics(t) {
  if (!t) return '';
  const saved = lyricsMap()[lyricsKey(t)];
  return String(saved !== undefined ? saved : t.lyrics || '');
}

function saveTrackLyrics(t, text) {
  if (!t) return;
  const map = lyricsMap();
  if (String(text || '').trim()) map[lyricsKey(t)] = text;
  else delete map[lyricsKey(t)];
  try {
    localStorage.setItem(MUSIC_LYRICS_KEY, JSON.stringify(map));
  } catch {
    /* ignore */
  }
}

function syncLyricsBox() {
  if (!els.musicLyrics) return;
  const t = music.current;
  els.musicLyrics.disabled = !t;
  els.musicLyrics.value = t ? trackLyrics(t) : '';
  els.musicLyrics.placeholder = t
    ? '歌词或你想让他知道的话；只存在本机，聊天时作为上下文发给 AI'
    : '先播放一首歌';
}

function musicNowPlayingText() {
  const t = music.current;
  if (!t || music.audio.paused) return '';
  const title = t.title || t.name;
  const artist = t.artist || '';
  const lyrics = trackLyrics(t).trim().slice(0, 800);
  return [
    `【她正在听的歌】《${title}》${artist ? ` — ${artist}` : ''}`,
    lyrics ? `【歌词/备注】${lyrics}` : '（没有歌词，只知道歌名）',
    '可以自然聊这首歌，但不要逐字念歌词，也不要唱歌词。',
  ].join('\n');
}

function updateMusicTabs() {
  document.querySelectorAll('#musicTabs button').forEach((b) => {
    b.classList.toggle('on', b.dataset.tab === musicTab);
  });
}

function renderMusic() {
  els.musicList.replaceChildren();
  let filtered;
  if (musicTab === 'mine') {
    filtered = music.tracks.filter((t) => !t.user && ownerOf(t) === CAST[active].id);
  } else if (musicTab === 'my') {
    filtered = music.tracks.filter((t) => t.user);
  } else {
    filtered = music.tracks;
  }

  if (!filtered.length) {
    const p = document.createElement('div');
    p.className = 'music-empty';
    if (!music.tracks.length) {
      p.innerHTML =
        '<b>这里还没有歌</b><br>点「添加本地音乐」，歌曲只存在你的浏览器，不会上传，也不会和其他人共享。';
    } else {
      p.textContent =
        musicTab === 'mine'
          ? '他的歌还没下载。切到「全部」看看。'
          : musicTab === 'my'
            ? '还没有添加本地音乐。'
            : '这里还没有歌。';
    }
    els.musicList.appendChild(p);
    return;
  }

  if (music.index < 0) {
    els.musicTitle.textContent = filtered[0].title || filtered[0].name;
    els.musicSub.textContent = '点击播放，一起听';
  }

  filtered.forEach((t) => {
    const i = music.tracks.indexOf(t);
    const b = document.createElement('button');
    b.className = `music-item${i === music.index ? ' on' : ''}`;
    const name = document.createElement('span');
    name.textContent = t.title || t.name;
    const ext = document.createElement('small');
    const isUser = !!t.user;
    const isLocal = !!t.local;
    const lic = isUser ? 'user' : isLocal ? 'local' : licenseOf(t);
    const owner = ownerOf(t);
    ext.className = `lic-${lic}`;
    ext.textContent =
      `${(t.file.split('.').pop() || '').toUpperCase()} · ${isUser ? '仅本机' : isLocal ? '仅本地' : licenseLabel(lic)}` +
      (t.artist ? ` · ${t.artist}` : '') +
      (musicTab === 'all' && owner !== 'other' ? ` · ${ownerLabel(owner)}` : '');
    b.append(name, ext);
    b.addEventListener('click', () => playTrack(i));
    els.musicList.appendChild(b);
  });
}

async function loadMusic() {
  if (!music.userTracksReady) await loadUserTracks();
  let serverTracks = [];
  if (!AFTER_STATIC) {
    try {
      const res = await fetch('/api/music/list');
      const data = await res.json();
      serverTracks = Array.isArray(data.tracks) ? data.tracks : [];
    } catch {
      serverTracks = [];
    }
  }
  music.tracks = [...serverTracks, ...music.userTracks];
  if (!Object.keys(musicMap).length) await loadMusicMap();
  if (!Object.keys(licenseMap).length) await loadLicenses();
  renderMusic();
  syncLyricsBox();

  if (
    musicTab === 'mine' &&
    music.tracks.length &&
    !music.tracks.some((t) => !t.user && ownerOf(t) === CAST[active].id)
  ) {
    musicTab = music.tracks.some((t) => t.user) ? 'my' : 'all';
    updateMusicTabs();
    renderMusic();
  }
}

async function addUserFiles(files) {
  const list = [...files].filter(
    (f) => /^audio\//.test(f.type) || /\.(mp3|flac|m4a|wav|ogg|aac)$/i.test(f.name),
  );
  if (!list.length) {
    toast('这些不是音频文件');
    return;
  }

  let added = 0;
  for (const file of list) {
    if (file.size > 80 * 1024 * 1024) {
      toast(`${file.name} 太大，跳过`);
      continue;
    }
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const name = file.name.replace(/\.[^.]+$/, '');
    const row = { id, name, title: name, artist: '', lyrics: '', file: file.name, blob: file };
    try {
      await saveUserTrack(row);
    } catch {
      /* 内存里也能播，只是刷新后消失 */
    }
    const track = { ...row, user: true, url: URL.createObjectURL(file) };
    music.userTracks.push(track);
    music.tracks.push(track);
    added++;
  }

  if (added) {
    musicTab = 'my';
    updateMusicTabs();
    renderMusic();
    toast(`已添加 ${added} 首（仅本机）`);
  } else {
    toast('没有添加成功');
  }
}

function maybeMusicLine(i) {
  if (music.lineFor === i) return;
  const ch = CAST[active];
  const pool = MUSIC_LINES[ch.id] || [];
  if (!pool.length) return;
  music.lineFor = i;
  const text = pool[Math.floor(Math.random() * pool.length)];
  chat.push({ role: 'assistant', text });
  saveChat(ch.id, chat);
  renderLine();
}

function playTrack(i) {
  const t = music.tracks[i];
  if (!t) return;
  music.index = i;
  music.current = t;
  music.audio.src = t.url;
  music.audio.play().catch(() => toast('播放失败，检查文件格式'));
  els.musicTitle.textContent = t.title || t.name;
  els.musicSub.textContent = t.artist ? `${t.artist} · ${t.file}` : t.file;
  els.nowPlaying.hidden = false;
  els.npTitle.textContent = `一起听 · ${t.title || t.name}`;
  syncLyricsBox();
  renderMusic();
  maybeMusicLine(i);
}

function toggleMusic() {
  if (music.index < 0) {
    if (music.tracks.length) playTrack(0);
    return;
  }
  if (music.audio.paused) music.audio.play().catch(() => {});
  else music.audio.pause();
}

music.audio.addEventListener('play', () => {
  els.musicPlay.textContent = '❚❚';
  els.nowPlaying.hidden = false;
});
music.audio.addEventListener('pause', () => {
  els.musicPlay.textContent = '▶';
});
music.audio.addEventListener('timeupdate', () => {
  const d = music.audio.duration || 0;
  const t = music.audio.currentTime || 0;
  if (d) els.musicSeek.value = String(Math.round((t / d) * 1000));
  els.musicTime.textContent = `${fmtTime(t)} / ${fmtTime(d)}`;
});
music.audio.addEventListener('ended', () => {
  const next = music.index + 1;
  if (next < music.tracks.length) playTrack(next);
  else els.musicPlay.textContent = '▶';
});

els.musicSeek.addEventListener('input', () => {
  const d = music.audio.duration || 0;
  if (d) music.audio.currentTime = (Number(els.musicSeek.value) / 1000) * d;
});
els.musicVol.addEventListener('input', () => {
  const v = Number(els.musicVol.value) / 100;
  if (duckLevel !== null) {
    duckLevel = v;
    music.audio.volume = Math.min(v, 0.16);
  } else {
    music.audio.volume = v;
  }
});
els.musicLyrics.addEventListener('input', () => {
  if (music.current) saveTrackLyrics(music.current, els.musicLyrics.value);
});
els.musicPlay.addEventListener('click', toggleMusic);
els.musicRefresh.addEventListener('click', async () => {
  await loadMusic();
  toast('已刷新');
});
els.musicAdd.addEventListener('click', () => els.musicUpload.click());
els.musicUpload.addEventListener('change', async () => {
  if (els.musicUpload.files && els.musicUpload.files.length) {
    await addUserFiles(els.musicUpload.files);
  }
  els.musicUpload.value = '';
});
els.musicOpen.addEventListener('click', async () => {
  try {
    const res = await fetch('/api/music/open', { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    toast('已打开 music 文件夹');
  } catch (e) {
    toast(`打不开：${e.message}`);
  }
});
els.talkMusic.addEventListener('click', () => {
  musicTab = 'mine';
  updateMusicTabs();
  els.musicMini.hidden = false;
  syncLyricsBox();
  loadMusic();
});
els.nowPlaying.addEventListener('click', () => {
  musicTab = 'mine';
  updateMusicTabs();
  els.musicMini.hidden = false;
  syncLyricsBox();
  loadMusic();
});
document.querySelectorAll('#musicTabs button').forEach((b) => {
  b.addEventListener('click', () => {
    musicTab = b.dataset.tab;
    updateMusicTabs();
    renderMusic();
  });
});

/* ---------------- 权限 ---------------- */
const PERM_KEY = 'after.permission';

function permissionOn() {
  return localStorage.getItem(PERM_KEY) === '1';
}

function presenceText() {
  const bits = [];
  bits.push(matchMedia('(pointer:fine)').matches ? '桌面端' : '手机端');
  bits.push(navigator.onLine ? '在线' : '离线');
  bits.push(document.hidden ? '暂时不在' : document.hasFocus() ? '在电脑前' : '在但没聚焦');
  const idle = Date.now() - lastActive;
  bits.push(idle < 60_000 ? '刚动过' : idle < 5 * 60_000 ? '一会儿没动' : '很久没动');
  const h = new Date().getHours();
  bits.push(h < 5 ? '凌晨' : h < 11 ? '早上' : h < 14 ? '中午' : h < 18 ? '下午' : h < 23 ? '晚上' : '深夜');
  return bits.join('；');
}

const PLAYER_NAME_KEY = 'after.playerName';

function playerName() {
  return (localStorage.getItem(PLAYER_NAME_KEY) || '').trim();
}

/* ---------------- 空盒子存档记忆 ---------------- */
const GAME_MEMORY_KEY = 'after.gameMemory';
let gameMemoryCache = null;
let gameMemoryLoaded = false;

function loadGameMemory() {
  if (gameMemoryLoaded) return gameMemoryCache;
  gameMemoryLoaded = true;
  try {
    const raw = JSON.parse(localStorage.getItem(GAME_MEMORY_KEY) || 'null');
    gameMemoryCache = raw && raw.v === 1 && raw.chars ? raw : null;
  } catch {
    gameMemoryCache = null;
  }
  return gameMemoryCache;
}

function saveGameMemory(mem) {
  gameMemoryCache = mem;
  gameMemoryLoaded = true;
  localStorage.setItem(GAME_MEMORY_KEY, JSON.stringify(mem));
}

function clearGameMemory() {
  localStorage.removeItem(GAME_MEMORY_KEY);
  gameMemoryCache = null;
  gameMemoryLoaded = true;
}

function importRenpyGame(game) {
  const raw = game.chars || {};
  const chars = { ...raw };
  if (raw.zuojian) {
    chars.saken = raw.zuojian;
    delete chars.zuojian;
  }
  if (raw.linchuang) {
    chars.rinso = raw.linchuang;
    delete chars.linchuang;
  }

  const mem = {
    v: 1,
    importedAt: Date.now(),
    source: 'renpy',
    name: String(game.name || '').slice(0, 12),
    chars,
    endings: {},
    saves: game.saves || [],
  };
  saveGameMemory(mem);

  if (mem.name && !playerName()) {
    localStorage.setItem(PLAYER_NAME_KEY, mem.name);
    if (els.playerName) els.playerName.value = mem.name;
  }

  renderMemoryStatus();
  const names = Object.values(mem.chars || {})
    .map((c) => c.name)
    .filter(Boolean)
    .join('、');
  toast(`已读取 Ren'Py：${names || mem.name || '空盒子'}`);
}

async function findRenpy() {
  if (AFTER_STATIC) {
    toast("手机版不能读取电脑上的 Ren'Py 存档");
    return '';
  }
  const old = els.renpyFind.textContent;
  els.renpyFind.disabled = true;
  els.renpyFind.textContent = '查找中…';
  try {
    const res = await fetch('/api/renpy/find', { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    const list = (data.candidates || []).filter((c) => c && c.gameDir);
    if (!list.length) {
      toast('没自动找到，请手动填 EmptyBox 根目录');
      return '';
    }
    const withPy = list.find((c) => c.python) || list[0];
    els.renpyDir.value = withPy.gameDir;
    localStorage.setItem('after.renpyDir', withPy.gameDir);
    renderMemoryStatus();
    toast(list.length > 1 ? `找到 ${list.length} 个，已填第一个` : '已找到游戏目录');
    return withPy.gameDir;
  } catch (e) {
    toast(`查找失败：${e.message}`);
    return '';
  } finally {
    els.renpyFind.disabled = false;
    els.renpyFind.textContent = old;
  }
}

async function readRenpy() {
  if (AFTER_STATIC) {
    toast("手机版不能读取电脑上的 Ren'Py 存档");
    return;
  }
  let gameDir = els.renpyDir.value.trim();
  if (!gameDir) {
    gameDir = await findRenpy();
    if (!gameDir) return;
  }
  localStorage.setItem('after.renpyDir', gameDir);

  const old = els.renpyRead.textContent;
  els.renpyRead.disabled = true;
  els.renpyRead.textContent = '读取中…';
  try {
    const res = await fetch('/api/renpy/scan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ gameDir }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    const games = Array.isArray(data.games) ? data.games : [];
    const game = games.find((g) => g.chars && Object.keys(g.chars).length) || games[0];
    if (!game) throw new Error('没有读到存档');
    importRenpyGame(game);
  } catch (e) {
    toast(`读取失败：${e.message}`);
  } finally {
    els.renpyRead.disabled = false;
    els.renpyRead.textContent = old;
  }
}

function gameMemoryText(charId) {
  const mem = loadGameMemory();
  if (!mem || !mem.chars || !mem.chars[charId]) return '';
  const c = mem.chars[charId];
  const lines = ['【空盒子存档记忆】', '玩家玩过《空盒子》，下面这些是真实发生过的事：'];
  if (mem.name) lines.push(`- 游戏里的名字：${mem.name}`);

  const quick = [];
  if (mem.name) quick.push(`她叫${mem.name}`);
  if (c.affection) quick.push(`好感${c.affection}`);
  if (c.chapter) quick.push(c.chapter);
  if (c.ending) quick.push(`已通关`);
  if (c.memories.length) quick.push(c.memories[0]);
  if (quick.length) lines.push(`【一句话记忆】${quick.join('；')}`);

  const meta = [];
  if (c.affection) meta.push(`好感度 ${c.affection}`);
  if (c.chapter) meta.push(`章节「${c.chapter}」`);
  if (c.ending) meta.push(`结局《${c.ending}》${c.rank ? `（${c.rank}）` : ''}`);
  if (meta.length) lines.push(`- 你们这条线：${meta.join(' · ')}`);

  if (c.memories.length) lines.push('- 她记得的片段：', ...c.memories.slice(0, 4).map((m) => `  · ${m}`));
  if (c.history.length) lines.push('- 最近说过的话：', ...c.history.slice(0, 6).map((h) => `  · ${h}`));
  if (c.flags.length) lines.push(`- 她做过的选择：${c.flags.slice(0, 4).join('，')}`);

  lines.push('【记忆使用】她问起你的愿望、喜好或过去时，先用上面的事实回答，不要反问，也不要复述她的问题。');
  lines.push('自然地记得这些，可以提起；不要像读档报告一样逐条念，也不要编造没发生的事。');
  return lines.join('\n').slice(0, 1200);
}

function renderMemoryStatus() {
  if (!els.memoryStatus) return;
  if (AFTER_STATIC) {
    els.memoryStatus.textContent = '手机版：内置三条线剧情；不能读取电脑上的存档。';
    return;
  }
  const mem = loadGameMemory();
  if (mem) {
    const names = Object.values(mem.chars || {})
      .map((c) => c.name)
      .filter(Boolean);
    const saves = mem.source === 'renpy' ? ` · ${(mem.saves || []).length} 个存档` : '';
    els.memoryStatus.textContent = `已读取：${names.join('、') || mem.name || '存档'}${mem.name ? ` · ${mem.name}` : ''}${saves}`;
  } else if (els.renpyDir && els.renpyDir.value.trim()) {
    els.memoryStatus.textContent = "填了游戏目录，点「读取 Ren'Py 存档」。";
  } else {
    els.memoryStatus.textContent = "点「自动查找」，或填 EmptyBox 根目录。";
  }
}

function systemWithPresence(ch) {
  let base = systemFor(ch);
  const mem = localStorage.getItem(summaryKey(ch.id));
  if (mem) base += `\n\n【长期记忆】${mem}`;
  const gameMem = gameMemoryText(ch.id);
  if (gameMem) base += `\n\n${gameMem}`;
  const playing = musicNowPlayingText();
  if (playing) base += `\n\n${playing}`;
  const name = playerName();
  if (name) {
    base += `\n\n【玩家名字】她叫「${name}」，可以直接叫她的名字。`;
  } else {
    base += '\n\n【玩家名字】你还不知道她叫什么。可以自然地问一次，但不要反复追问。';
  }
  if (!permissionOn()) return base;
  return `${base}\n\n【她的实时状态】${presenceText()}\n（可以自然地在乎她，但不要像监控报告一样逐条念出来。）`;
}

function openStatus() {
  els.statusList.replaceChildren();
  const add = (k, v) => {
    const row = document.createElement('div');
    row.className = 'status-row';
    const kk = document.createElement('span');
    kk.className = 'status-k';
    kk.textContent = k;
    const vv = document.createElement('span');
    vv.className = 'status-v';
    vv.textContent = v;
    row.append(kk, vv);
    els.statusList.appendChild(row);
  };

  if (!permissionOn()) {
    add('权限', '未开启 · 他看不到这些');
    els.statusMini.hidden = false;
    return;
  }

  const idle = Date.now() - lastActive;
  add('设备', matchMedia('(pointer:fine)').matches ? '桌面端' : '手机端');
  add('在不在', navigator.onLine ? '在线' : '离线');
  add('状态', document.hidden ? '暂时不在' : document.hasFocus() ? '在电脑前' : '在但没聚焦');
  add('空闲', idle < 60_000 ? '刚动过' : idle < 5 * 60_000 ? '一会儿没动' : '很久没动');
  const h = new Date().getHours();
  add('时间', h < 5 ? '凌晨' : h < 11 ? '早上' : h < 14 ? '中午' : h < 18 ? '下午' : h < 23 ? '晚上' : '深夜');
  els.statusMini.hidden = false;
}

['focus', 'blur', 'resize', 'online', 'offline'].forEach((ev) => {
  window.addEventListener(ev, () => {
    if (!els.statusMini.hidden) openStatus();
  });
});
document.addEventListener('visibilitychange', () => {
  if (!els.statusMini.hidden) openStatus();
});

function openPerm() {
  const on = permissionOn();
  els.permText.innerHTML = on
    ? '他大致知道你在不在、是不是在电脑前、多久没动、现在是白天还是深夜。'
    : '开启后，他会大致知道：你在不在、是否在电脑前、多久没动、现在是白天还是深夜。<br />不会读取电量、网络、其他应用或文件。<br />主动消息会尝试用浏览器通知提醒你。';
  els.permYes.textContent = on ? '关闭权限' : '允许';
  els.permMini.hidden = false;
}

els.permYes.addEventListener('click', () => {
  const next = !permissionOn();
  localStorage.setItem(PERM_KEY, next ? '1' : '0');
  if (next && 'Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission().catch(() => {});
  }
  els.permMini.hidden = true;
  toast(next ? '权限已开启' : '权限已关闭');
});

let leftAt = 0;
let lateNightShown = false;
const AWAY_LINES = {
  load: { short: '你刚才去了别的地方。', long: '你走了很久。我以为你不回来了。' },
  saken: { short: '喂，你跑哪去了。', long: '你消失这么久，干嘛去了。' },
  rinso: { short: '……你走了。', long: '你不在的时候，这里很安静。' },
};

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    leftAt = Date.now();
    return;
  }
  if (!permissionOn() || els.scene.hidden) return;
  const away = Date.now() - leftAt;
  if (!leftAt || away < 15000) return;
  const set = AWAY_LINES[CAST[active].id] || { short: '你回来了。', long: '你回来了。' };
  els.leaveText.textContent = away >= 10 * 60 * 1000 ? set.long : set.short;
  els.leave.hidden = false;
});

let lastActive = Date.now();
let lastIdle = 0;
['mousemove', 'keydown', 'touchstart', 'click'].forEach((ev) => {
  document.addEventListener(ev, () => {
    lastActive = Date.now();
  }, { passive: true });
});

setInterval(() => {
  if (!permissionOn() || document.hidden || els.scene.hidden) return;
  const now = Date.now();
  if (now - lastActive < 5 * 60 * 1000) return;
  if (now - lastIdle < 15 * 60 * 1000) return;
  lastIdle = now;
  toast(`${CAST[active].cn}：你还在吗？`);
}, 60_000);

window.addEventListener('offline', () => toast('网络断了。'));
window.addEventListener('online', () => toast('网络回来了。'));

els.leaveClose.addEventListener('click', () => {
  els.leave.hidden = true;
});

/* ---------------- 设置 / 提示 ---------------- */
function toast(text) {
  const el = document.createElement('div');
  el.textContent = text;
  el.style.cssText =
    'position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:200;padding:9px 16px;border-radius:999px;background:rgba(20,20,26,.92);border:1px solid rgba(255,255,255,.12);font-size:11px;letter-spacing:.08em;color:#eee;white-space:nowrap;';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2000);
}

document.querySelectorAll('[data-act]').forEach((b) => {
  b.addEventListener('click', () => {
    if (b.dataset.act === 'settings') {
      document.getElementById('mini').hidden = false;
      renderMemoryStatus();
    } else if (b.dataset.act === 'perm') {
      openPerm();
    }
  });
});

const mini = document.getElementById('mini');
document.querySelectorAll('.mini').forEach((m) => {
  m.addEventListener('click', (e) => {
    if (e.target === m) m.hidden = true;
  });
  m.querySelectorAll('[data-close]').forEach((b) => {
    b.addEventListener('click', () => {
      m.hidden = true;
    });
  });
});
mini.querySelectorAll('[data-replay]').forEach((b) => {
  b.addEventListener('click', () => {
    location.href = location.pathname;
  });
});
els.proactiveToggle.addEventListener('click', () => {
  if (proactiveOn()) {
    setProactive(false);
    updateProactiveUI();
    toast('主动消息已关闭');
    return;
  }
  els.proactiveConfirm.hidden = false;
});
els.proactiveYes.addEventListener('click', () => {
  setProactive(true);
  els.proactiveConfirm.hidden = true;
  updateProactiveUI();
  toast('主动消息已开启');
});
els.proactiveNo.addEventListener('click', () => {
  els.proactiveConfirm.hidden = true;
});
document.querySelectorAll('#proactiveLevels button').forEach((b) => {
  b.addEventListener('click', () => {
    localStorage.setItem(LEVEL_KEY, b.dataset.level);
    updateProactiveUI();
  });
});

els.openVoice.addEventListener('click', openVoice);
els.openStatus.addEventListener('click', () => {
  document.getElementById('mini').hidden = true;
  openStatus();
});
els.openAbout.addEventListener('click', () => {
  document.getElementById('mini').hidden = true;
  document.getElementById('aboutMini').hidden = false;
});
document.querySelectorAll('#voiceProviders button').forEach((b) => {
  b.addEventListener('click', () => {
    voiceDraftProvider = b.dataset.provider;
    updateVoiceUI();
  });
});
document.querySelectorAll('#voiceLangs button').forEach((b) => {
  b.addEventListener('click', () => {
    voiceLangDraft = b.dataset.lang;
    updateVoiceUI();
  });
});
els.voiceSave.addEventListener('click', () => {
  const cfg = {
    provider: voiceDraftProvider,
    lang: voiceLangDraft,
    minimax: {
      key: els.voiceKey.value.trim(),
      groupId: els.voiceGroup.value.trim(),
      voices: {
        load: els.voiceLoad.value.trim() || DEFAULT_VOICES.load,
        saken: els.voiceSaken.value.trim() || DEFAULT_VOICES.saken,
        rinso: els.voiceRinso.value.trim() || DEFAULT_VOICES.rinso,
      },
    },
    elevenlabs: {
      key: els.elKey.value.trim(),
      model: els.elModel.value.trim() || 'eleven_multilingual_v2',
      voices: {
        load: els.elLoad.value.trim(),
        saken: els.elSaken.value.trim(),
        rinso: els.elRinso.value.trim(),
      },
    },
  };
  localStorage.setItem('after.voice', JSON.stringify(cfg));
  els.voiceMini.hidden = true;
  toast(voiceDraftProvider === 'minimax' ? '语音已设为 MiniMax' : '语音已设为 ElevenLabs');
});

/* ---------------- 启动 ---------------- */
const params = new URLSearchParams(location.search);
const cssWord = params.get('word');
if (cssWord) {
  const wordEl = document.querySelector('.ic-word');
  wordEl.textContent = cssWord;
  if (cssWord.length >= 7) wordEl.classList.add('long');
}

renderCast();
applyCharacter(0);
fetch('/assets/voice/index.json')
  .then((r) => (r.ok ? r.json() : {}))
  .then((x) => {
    voiceClips = x || {};
  })
  .catch(() => {});
loadMusicMap().then(() => {
  if (!els.musicMini.hidden) renderMusic();
});
loadLicenses().then(() => {
  if (!els.musicMini.hidden) renderMusic();
});
loadMusic();
loadCustomCGs().then(() => {
  if (introDone) applyCharacter(active);
});

els.playerName.value = playerName();
els.playerName.addEventListener('change', () => {
  const v = els.playerName.value.trim().slice(0, 12);
  if (v) localStorage.setItem(PLAYER_NAME_KEY, v);
  else localStorage.removeItem(PLAYER_NAME_KEY);
  toast(v ? `记住了：${v}` : '名字已清除');
});

els.memoryClear.addEventListener('click', () => {
  clearGameMemory();
  renderMemoryStatus();
  toast('记忆已清除');
});
els.memoryPreview.addEventListener('click', () => {
  const text = [storyMemoryText(CAST[active].id), gameMemoryText(CAST[active].id)].filter(Boolean).join('\n\n');
  els.memoryPreviewText.textContent = text || '还没有读取到这条线的记忆。';
  els.memoryPreviewText.hidden = !els.memoryPreviewText.hidden;
});
els.openPhone.addEventListener('click', async () => {
  els.phoneMini.hidden = false;
  els.phoneStatus.textContent = '正在检查…';
  els.phoneUrls.replaceChildren();
  try {
    const res = await fetch('/api/lan');
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    if (!data.lan) {
      els.phoneStatus.textContent = '当前是仅本机模式。关掉 Node 窗口，运行「手机连接.bat」再试。';
      return;
    }
    const urls = Array.isArray(data.urls) ? data.urls : [];
    if (!urls.length) {
      els.phoneStatus.textContent = '没有检测到局域网 IP，检查电脑是否连了 WiFi。';
      return;
    }
    els.phoneStatus.textContent = '手机和电脑连同一个 WiFi，打开下面地址：';
    for (const url of urls) {
      const b = document.createElement('button');
      b.className = 'phone-url';
      b.textContent = url;
      b.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(url);
          toast('已复制');
        } catch {
          toast('长按地址手动复制');
        }
      });
      els.phoneUrls.appendChild(b);
    }
  } catch (e) {
    els.phoneStatus.textContent = `读取失败：${e.message}`;
  }
});
els.renpyDir.value = localStorage.getItem('after.renpyDir') || '';
els.renpyDir.addEventListener('change', () => {
  const v = els.renpyDir.value.trim();
  if (v) localStorage.setItem('after.renpyDir', v);
  else localStorage.removeItem('after.renpyDir');
  renderMemoryStatus();
});
els.renpyRead.addEventListener('click', readRenpy);
els.renpyFind.addEventListener('click', findRenpy);

updateProactiveUI();
CAST.forEach((ch) => {
  const img = new Image();
  img.src = ch.img;
});

lastIntroSrc = introSrc();
if (AFTER_STATIC) document.body.classList.add('static-mode');
const useCssIntro = params.get('intro') !== 'video';
if (useCssIntro) {
  startCssIntro();
} else {
  loadIntro();
  tryIntro();
}
