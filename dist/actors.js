// Atlas rows are shared by each person or creature. Coordinates are the centre of the feet.
const HUMAN = {
  idle: [8, 1.8], walk: [8, 9], run: [8, 13], jump: [4, 13], fall: [4, 10],
  land: [4, 22], sit: [8, 1.7], talk: [8, 5], hurt: [4, 14], light: [8, 22],
  heavy: [10, 16], guard: [6, 2.3], dodge: [8, 23], defeat: [8, 9],
  // Only Fatih's atlas has this fifteenth row: cowering while creatures hold the road.
  cower: [4, 7],
};
const CREATURE = { idle: [8, 4], walk: [8, 9], attack: [8, 12], hurt: [4, 15], defeat: [8, 9] };
const PEOPLE = ['najwa', 'daffa', 'healer', 'edrin', 'girl', 'villager', 'mina', 'rani', 'suri', 'fatih', 'nada', 'bayu', 'abiyan', 'trader', 'harun', 'ilham', 'sari', 'danu', 'nisa', 'sekar', 'gendis', 'wiryo', 'guard', 'tarno', 'harsa', 'ratna', 'wisesa', 'pranata', 'karta', 'sumi', 'ayu', 'darto', 'lastri', 'jaka', 'sastro', 'ningrum', 'bagus', 'kinan'];
const MOTION = {
  idle: 'idle', breath: 'idle', waiting: 'idle', sitting: 'sit', resting: 'sit',
  walking: 'walk', running: 'run', jumping: 'jump', falling: 'fall', landing: 'land',
  talking: 'talk', speaking: 'talk', attack: 'light', attacking: 'light', slash: 'light',
  lightAttack: 'light', 'light-attack': 'light', heavyAttack: 'heavy', 'heavy-attack': 'heavy',
  block: 'guard', blocking: 'guard', defensive: 'guard', dodging: 'dodge', roll: 'dodge',
  hit: 'hurt', damage: 'hurt', dead: 'defeat', death: 'defeat', defeated: 'defeat',
};
const NAMES = { merchant: 'edrin', child: 'girl', moth: 'wisp', butterfly: 'wisp', creature: 'wisp' };
const sheets = {};
// A deployed page carries its revision (data-rev, stamped by the Pages workflow): it goes on every atlas URL so a
// browser holding an older portrait strip or atlas from an earlier visit fetches the current one.
const revised = url => { const rev = globalThis.document?.documentElement?.dataset.rev; return rev && !url.startsWith('data:') ? url + '?v=' + rev : url; };
function load(path) {
  const image = new Image();
  image.src = revised(new URL(path, import.meta.url).href);
  return image;
}
for (const kind of PEOPLE) sheets[kind] = load('./assets/characters/' + kind + '.png');
// Chapter I creatures, then the root-born monsters of Everwold (tools/paint_chapter2_creatures.py).
// Chapter III: the Engine's Lily Wardens (shielded and broken) and Ash Shades (tools/paint_chapter3_creatures.py).
for (const kind of ['slime', 'wolf', 'wisp', 'thornhound', 'sporemoth', 'rootling', 'lilywarden', 'lilywardenbare', 'ashshade', 'roadboar']) sheets[kind] = load('./assets/enemies/' + kind + '.png');
sheets.ancient = load('./assets/characters/najwa-ancient.png');
// Chapter III: the palace guard's uniform the two wear from the Hall of Healing on (tools/paint_armour.py); not in PEOPLE.
const disguise = { najwa: load('./assets/characters/najwa-guard.png'), ancient: load('./assets/characters/najwa-ancient-guard.png'), daffa: load('./assets/characters/daffa-guard.png') };
const portraits = load('./assets/characters/portraits.png');
export const actorsReady = Promise.all([...Object.values(sheets), ...Object.values(disguise), portraits].map(image => image.decode()));
// Keep a failed decode observable to clients that await actorsReady without an unhandled rejection.
actorsReady.catch(() => {});

const humanRows = Object.keys(HUMAN);
const creatureRows = Object.keys(CREATURE);
const heldStates = new Set(['jump','fall','land','hurt','light','heavy','attack','dodge','defeat']);
function actorName(name) {
  const key = String(name).toLowerCase();
  return NAMES[key] || key;
}

/**
 * Draw one pixel-art actor. time is seconds, face is +1 for right or -1 for left.
 * Supply progress in [0,1] to bind a one-shot pose directly to a combat timeline.
 * For one-shots stateTime is the elapsed seconds since entering the pose.
 */
export function drawActor(ctx, kind, x, y, options = {}) {
  kind = actorName(kind);
  const ancient = kind==='najwa' && options.weapon==='Ancient Iron Sword', image = options.armour && disguise[kind] ? (ancient ? disguise.ancient : disguise[kind]) : ancient ? sheets.ancient : sheets[kind];
  if (!image || !image.complete || !image.naturalWidth) return;
  const { state = 'idle', face = 1, time = 0, scale = 1, progress, stateTime } = options;
  const human = PEOPLE.includes(kind);
  const catalog = human ? HUMAN : CREATURE;
  let motion = MOTION[state] || state;
  if (!human && ['heavy', 'light'].includes(motion)) motion = 'attack';
  if (!human && motion === 'run') motion = 'walk';
  if (!(motion in catalog)) motion = 'idle';
  const [count, fps] = catalog[motion];
  const row = (human ? humanRows : creatureRows).indexOf(motion);
  let frame;
  if (Number.isFinite(progress)) frame = Math.min(count - 1, Math.floor(Math.max(0, progress) * count));
  else if (Number.isFinite(stateTime) && heldStates.has(motion)) frame = Math.min(count - 1, Math.floor(Math.max(0, stateTime) * fps));
  else frame = Math.floor(Math.max(0, time) * fps) % count;

  if (['idle', 'sit', 'talk'].includes(motion) && frame === 7 && (time * fps) % 1 > 0.13 * fps) frame = 0;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale((face < 0 || face === 'left' ? -1 : 1) * scale, scale);
  ctx.drawImage(image, frame * 80, row * 56, 80, 56, -39, -51, 80, 56);
  ctx.restore();
}

export function drawPortrait(ctx, kind, x, y, size = 50, time = 0) {
  kind = actorName(kind);
  const column = PEOPLE.indexOf(kind);
  if (column < 0 || !portraits.complete || !portraits.naturalWidth) return;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  const blink = Math.floor(time * 2.4) % 11 === 9;
  ctx.drawImage(portraits, column * 25, blink ? 25 : 0, 25, 25, Math.round(x), Math.round(y), size, size);
  ctx.restore();
}
