// @ts-check
// ZABUZA Chapter II — the Arunika prop and training-dummy sheet. Every sprite is painted on the play plane in its own
// 48 × 48 cell, its feet on the cell's foot line, and lit by the plan's key. tools/pixelcore/arunika-props/slice.py cuts
// the cells out with the depth view as the mask and writes dist/assets/props/arunika.png plus its rects.
import plan from './plan.json' with { type: 'json' };
import { createApp, setFrame, withUrlEnv, bakeScene, blockoutScene, buildPalette, registerPalette, rampFrom, rampAt, hash2, Z } from './engine/pixelcore.js';
const [W, H] = plan.size; setFrame(W, H);
const B = blockoutScene(plan, { view: [W, H] });
for (const l of B.stack.layers) l.parallax = 1;
const r = (/** @type {number[]} */ a, n = 6) => rampFrom(a, n);
const OAK = r([0x2a1a12, 0x5e3e26, 0x9a6c42, 0xd2a46a]), DARK = r([0x1e1612, 0x43312a, 0x6e5440, 0x9a7c5c]),
  BURLAP = r([0x3e2e1e, 0x7a6040, 0xb8975e, 0xe8cf94]), STRAW = r([0x5a4418, 0xa8822e, 0xe0bc5a, 0xfbe9a0]),
  ROPE = r([0x3c2c1a, 0x8a6c44, 0xcfb07a]), CLAY = r([0x3a1a10, 0x7c3e24, 0xb8693e, 0xe8a070]),
  STONE = r([0x262a28, 0x4e5450, 0x7e8478, 0xb8bca8]), MOSS = r([0x1c2a14, 0x3c5a24, 0x6e8c3a, 0xa8c060], 5),
  IRON = r([0x16191c, 0x3a4048, 0x6c7680, 0xb4bec4]), PAPER = r([0x5a4c36, 0xa8946c, 0xdccaa0, 0xf6ecd0]),
  WATER = r([0x10303c, 0x24606e, 0x4c9aa4, 0xa0dcd8], 5), RED = r([0x2a0c0c, 0x6a1c1a, 0xa83a2a, 0xdc7050], 5),
  GOLD = r([0x3a2a10, 0x8a6a2a, 0xc8a568, 0xf4e0a0], 5), COAL = r([0x0c0c0e, 0x24242a, 0x4a4a50, 0x7a7a80], 5),
  INK = r([0x1a2a3a, 0x2c4c6c, 0x4a7aa4], 3);
registerPalette('plan', buildPalette({ colors: [OAK, DARK, BURLAP, STRAW, ROPE, CLAY, STONE, MOSS, IRON, PAPER, WATER, RED, GOLD, COAL, INK].flat() }));
const ENV = withUrlEnv(B.stack.apply({ ...B.env, palette: 'plan', bloom: { halo: 0 }, lights: { dither: 0 } }));
const L = B.layerOf;
let pb = /** @type {any} */ (null), OX = 0, OY = 0, LEAN = 0;
const clampN = (v) => Math.max(-0.95, Math.min(0.95, v));
/** one px at sprite coords (x right, y up from the feet: negative is up), leaning the upper rows */
function px(x, y, c, nx = 0, ny = 0) { const sh = Math.round(LEAN * Math.max(0, -y - 3) / 38); pb.brush({ nx: clampN(nx), ny: clampN(ny) }).put(OX + x + sh, OY + y, c); }
/** a rounded mass: normals follow the ellipse, texture steps the tone */
function orb(cx, cy, rx, ry, ramp, body, o = {}) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
    const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, d = dx * dx + dy * dy; if (d > 1) continue;
    if (o.clip && !o.clip(x, y)) continue;
    const t = o.tex ? (hash2(x + (o.seed || 0), y * 3, 7) < o.tex ? -1 : 0) : 0, rim = d > 0.8 ? -1 : 0;
    px(x, y, rampAt(ramp, body + t + (o.flat ? 0 : rim)), dx * 0.9, dy * 0.9 - 0.15);
  }
}
/** a flat board or block: a lit lip on top and the left, a shade on the right and under; grain runs 'h' or 'v' */
function slab(x0, y0, w, h, ramp, body, o = {}) {
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
    if (o.clip && !o.clip(x, y)) continue;
    const top = y === y0, left = x === x0, right = x === x0 + w - 1, bot = y === y0 + h - 1;
    let s = body;
    if (o.grain === 'h' && (y - y0) % (o.pitch || 4) === (o.pitch || 4) - 1 && !top) s--;
    if (o.grain === 'v' && (x - x0) % (o.pitch || 4) === (o.pitch || 4) - 1 && !left) s--;
    if (o.tex && hash2(x * 5 + (o.seed || 0), y, 3) < o.tex) s--;
    if (o.knots && hash2(x >> 1, y >> 1, o.seed || 9) < o.knots) s--;
    px(x, y, rampAt(ramp, s + (right || bot ? -1 : 0)), left ? -0.7 : right ? 0.6 : 0, top ? -0.85 : bot ? 0.5 : 0);
  }
}
const line = (x0, y0, x1, y1, c, nx = 0, ny = -0.4) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) px(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), c, nx, ny); };
const tufts = (x0, x1, y, dir, seed) => { for (let x = x0; x <= x1; x++) { const n = 1 + Math.floor(hash2(x, seed, 5) * 3); for (let k = 0; k < n; k++) px(x + (k && hash2(x, k, seed) < 0.4 ? (x < (x0 + x1) / 2 ? -1 : 1) : 0), y + dir * k, rampAt(STRAW, 2 + (k === n - 1 ? 1 : 0) - (hash2(x, y, seed) < 0.3 ? 1 : 0)), 0, -0.4); } };

// ── the practice dummy: a burlap sack on an oak post with a cross arm and a painted target ──
function post() { slab(-8, -3, 17, 3, DARK, 2, { grain: 'v', pitch: 5 }); slab(-3, -5, 7, 2, DARK, 2); slab(-1, -40, 3, 37, OAK, 2, { grain: 'v', pitch: 2, knots: 0.06, seed: 4 }); }
function sackLow(cut = 0) { orb(0, -18, 7.5, 9, BURLAP, 2, { tex: 0.12, seed: 2, clip: cut ? (x, y) => y >= cut : undefined }); for (let x = -6; x <= 6; x++) px(x, -12, rampAt(ROPE, 1), 0, 0.3); for (let x = -7; x <= 7; x++) px(x, -11, rampAt(ROPE, 2), 0, -0.5); tufts(-5, 5, -9, 1, 3); }
function sackHigh(cut = 0) { orb(0, -18, 7.5, 9, BURLAP, 2, { tex: 0.12, seed: 2, clip: cut ? (x, y) => y < cut : undefined });
  if (!cut || cut > -22) { for (let x = -7; x <= 7; x++) px(x, -24, rampAt(ROPE, 2), 0, -0.5); for (let x = -6; x <= 6; x++) px(x, -23, rampAt(ROPE, 1)); }
  // a red target painted on the chest
  if (!cut || cut > -15) for (let y = -21; y <= -15; y++) for (let x = -3; x <= 3; x++) { const d = Math.hypot(x, (y + 18) * 1.1); if (d < 3.4 && (d < 1.3 || d > 2.3)) px(x, y, rampAt(RED, d < 1.3 ? 3 : 2), x * 0.2, (y + 18) * 0.2); }
}
function arms() { slab(-12, -27, 25, 3, OAK, 2, { grain: 'h', pitch: 3 }); for (const s of [-1, 1]) { orb(s * 12, -26, 2.5, 3, BURLAP, 2, { tex: 0.2 }); px(s * 14, -26, rampAt(STRAW, 3)); px(s * 14, -28, rampAt(STRAW, 2)); } }
function head() { orb(0, -34, 5.5, 5.5, BURLAP, 3, { tex: 0.1, seed: 6 }); for (let x = -4; x <= 4; x++) px(x, -29, rampAt(ROPE, 1)); tufts(-2, 2, -40, -1, 8); px(-2, -35, rampAt(DARK, 0)); px(2, -35, rampAt(DARK, 0)); line(-2, -32, 2, -32, rampAt(BURLAP, 1)); }
function dummy(lean) { LEAN = lean; post(); sackLow(); sackHigh(); arms(); head(); LEAN = 0; }
function shield(cracked) { slab(-8, -28, 17, 17, OAK, 1, { grain: 'v', pitch: 4, knots: 0.05, seed: 11 }); for (const y of [-26, -14]) for (let x = -8; x <= 8; x++) px(x, y, rampAt(IRON, x === -8 ? 3 : 2), 0, -0.6);
  for (const [x, y] of [[-6, -26], [6, -26], [-6, -14], [6, -14], [0, -20]]) px(x, y, rampAt(IRON, 3), -0.5, -0.7);
  if (cracked) { line(-3, -28, 0, -22, rampAt(DARK, 0)); line(0, -22, -2, -18, rampAt(DARK, 0)); line(0, -22, 4, -16, rampAt(DARK, 0)); line(4, -16, 3, -11, rampAt(DARK, 0)); } }
function cutEdge(y) { for (let x = -7; x <= 7; x++) if (hash2(x, y, 4) < 0.7) px(x, y + (hash2(x, 2, y) < 0.5 ? 0 : 1), rampAt(STRAW, 2 + (x & 1)), 0, -0.6); }
// ── Arunika props ──
function jar(full) { orb(0, -9, 7.5, 8.5, CLAY, 2, { tex: 0.05 }); slab(-5, -19, 11, 3, CLAY, 2); slab(-6, -20, 13, 1, CLAY, 3);
  for (let x = -6; x <= 6; x++) px(x, -10 + (x & 1 ? 0 : 0), rampAt(CLAY, 1), 0, 0.2);
  for (let x = -4; x <= 4; x++) px(x, -20, full ? rampAt(WATER, x < -1 ? 3 : 2) : rampAt(CLAY, 0), 0, -0.9);
  if (full) { px(-2, -20, rampAt(WATER, 4), -0.4, -0.9); for (const [x, y] of [[5, -17], [6, -14], [-6, -6]]) px(x, y, rampAt(WATER, 3), 0.4, -0.2); }
  else { line(3, -16, 5, -11, rampAt(CLAY, 0)); line(5, -11, 4, -8, rampAt(CLAY, 0)); slab(8, -5, 7, 2, OAK, 2, { grain: 'v', pitch: 3 }); px(11, -6, rampAt(OAK, 3)); } }
function reservoir() { // a stone intake with an oak sluice gate and its crank
  slab(-19, -14, 39, 14, STONE, 2, { tex: 0.18, seed: 5 }); for (let x = -19; x <= 19; x += 6) for (let y = -13; y < 0; y++) if ((y + 13) % 5 === 4 || x % 12 === 5) px(x, y, rampAt(STONE, 1));
  for (let y = -13; y < -1; y++) for (let x = -19; x <= 19; x += 1) if ((y + 13) % 5 === 4) px(x, y, rampAt(STONE, 1));
  slab(-20, -16, 41, 2, STONE, 3); for (let x = -16; x <= 16; x++) px(x, -16, rampAt(WATER, x % 5 ? 2 : 3), 0, -0.9);
  slab(-5, -27, 2, 15, OAK, 2, { grain: 'v', pitch: 2 }); slab(4, -27, 2, 15, OAK, 2, { grain: 'v', pitch: 2 }); slab(-6, -29, 13, 2, OAK, 3);
  slab(-3, -22, 7, 10, DARK, 2, { grain: 'h', pitch: 3 }); line(0, -29, 0, -32, rampAt(IRON, 2)); orb(0, -34, 3.5, 2.5, IRON, 2, { flat: 1 }); px(3, -35, rampAt(RED, 3));
  for (let x = -18; x <= -9; x++) px(x, -15, rampAt(MOSS, 2 + (x & 1)), 0, -0.8); for (let x = 10; x <= 14; x++) px(x, -15, rampAt(MOSS, 2)); }
function easel() { // a notice board on two legs holding the irrigation plan
  slab(-10, -12, 2, 12, OAK, 2, { grain: 'v', pitch: 2 }); slab(9, -12, 2, 12, OAK, 2, { grain: 'v', pitch: 2 });
  slab(-12, -30, 25, 19, OAK, 1, { grain: 'h', pitch: 4 }); slab(-13, -32, 27, 2, DARK, 3);
  slab(-10, -28, 21, 15, PAPER, 2, { tex: 0.05 }); px(-10, -28, rampAt(PAPER, 3)); px(10, -14, rampAt(PAPER, 1));
  line(-8, -25, -2, -25, rampAt(INK, 1)); line(-2, -25, -2, -18, rampAt(INK, 1)); line(-2, -18, 7, -18, rampAt(INK, 1)); line(-2, -21, 7, -21, rampAt(INK, 1)); line(-5, -25, -5, -16, rampAt(INK, 1));
  line(4, -23, 7, -26, rampAt(RED, 2)); px(5, -25, rampAt(RED, 3)); orb(-8, -25, 1.4, 1.4, INK, 2, { flat: 1 });
  for (const [x, y] of [[-9, -27], [9, -27], [-9, -15], [9, -15]]) px(x, y, rampAt(IRON, 3), -0.5, -0.6); }
function manifold() { // a valve box beside the water wheel: three pipes in, a red handwheel
  slab(-12, -18, 25, 18, STONE, 2, { tex: 0.15, seed: 9 }); slab(-13, -20, 27, 2, STONE, 3);
  for (const y of [-15, -10, -5]) { slab(-17, y - 1, 6, 3, IRON, 2); slab(-18, y - 2, 2, 5, IRON, 1); }
  slab(12, -9, 6, 3, IRON, 2); slab(17, -10, 2, 5, IRON, 1);
  slab(-3, -27, 3, 7, IRON, 2); for (let y = -35; y <= -24; y++) for (let x = -7; x <= 5; x++) { const d = Math.hypot(x + 1, y + 29.5); if ((d > 4.2 && d < 5.6) || (d <= 4.2 && (x === -1 || y === -30))) px(x, y, rampAt(RED, d > 4.2 ? (y < -30 ? 3 : 2) : 1), (x + 1) * 0.15, (y + 29.5) * 0.15); } px(-1, -30, rampAt(IRON, 3));
  for (const x of [-8, 4]) { slab(x, -16, 5, 4, DARK, 2); px(x + 2, -14, rampAt(GOLD, 3)); }
  for (let x = -12; x <= -6; x++) px(x, -19, rampAt(MOSS, 2)); }
function buckets() { for (const c of [-6, 6]) { slab(c - 5, -10, 10, 10, OAK, 2, { grain: 'v', pitch: 3 }); for (const y of [-9, -3]) for (let x = c - 5; x < c + 5; x++) px(x, y, rampAt(IRON, 2), 0, -0.5);
  for (let x = c - 4; x < c + 4; x++) px(x, -10, rampAt(DARK, 0), 0, -0.9); line(c - 5, -11, c - 2, -15, rampAt(ROPE, 2)); line(c - 2, -15, c + 2, -15, rampAt(ROPE, 2)); line(c + 2, -15, c + 4, -11, rampAt(ROPE, 1)); } }
function iron() { slab(-11, -5, 3, 5, DARK, 2); slab(9, -5, 3, 5, DARK, 2); slab(-12, -7, 25, 2, OAK, 2, { grain: 'h' });
  for (let i = 0; i < 4; i++) slab(-11 + (i & 1), -9 - i * 2 + (i > 1 ? 2 : 0), 22, 2, IRON, 2 + (i & 1));
  for (const x of [-6, 5]) for (let y = -12; y <= -7; y++) px(x, y, rampAt(ROPE, 2), 0.2, 0); }
function sack() { orb(0, -7, 7, 7.5, BURLAP, 2, { tex: 0.12 }); slab(-5, -15, 11, 2, BURLAP, 1);
  for (const [x, y, rr] of [[-3, -15, 2.2], [1, -16, 2.4], [4, -15, 1.8], [-1, -17, 1.8]]) orb(x, y, rr, rr * 0.8, COAL, 2, { flat: 1 });
  for (const [x, y] of [[9, -1], [11, -1], [-10, -1]]) { px(x, y, rampAt(COAL, 2), -0.3, -0.6); px(x + 1, y, rampAt(COAL, 1)); } }
function docs(v) { // a bundle of letters under a stone, or loose sheets with a broken royal seal
  if (!v) { slab(-7, -4, 13, 4, PAPER, 2, { grain: 'h', pitch: 2 }); slab(-6, -5, 12, 1, PAPER, 3); line(-1, -5, -1, -1, rampAt(ROPE, 1)); orb(4, -6, 3, 2, STONE, 2); }
  else { slab(-8, -2, 9, 2, PAPER, 2); slab(-2, -3, 10, 2, PAPER, 3); px(5, -3, rampAt(RED, 3)); px(4, -3, rampAt(RED, 2)); line(-6, -2, -2, -2, rampAt(INK, 0)); line(0, -3, 3, -3, rampAt(INK, 0)); } }
function records() { // a broken archive lectern with an open ledger and a royal cloth
  slab(-2, -16, 5, 16, OAK, 2, { grain: 'v', pitch: 2 }); slab(-8, -2, 17, 2, DARK, 2);
  for (let i = 0; i < 6; i++) slab(-12 + i, -20 - i, 24 - i * 0, 1, OAK, 2 + (i === 5 ? 1 : 0));
  slab(-10, -27, 9, 6, PAPER, 3, { grain: 'h', pitch: 2 }); slab(1, -26, 9, 6, PAPER, 2, { grain: 'h', pitch: 2 }); line(0, -27, 0, -21, rampAt(PAPER, 0));
  slab(-12, -19, 4, 9, RED, 2); px(-11, -11, rampAt(GOLD, 3)); slab(6, -2, 8, 2, PAPER, 2); px(12, -3, rampAt(RED, 3)); }
function stele() { // the forbidden carving: a mossy stone slab with a figure raising a sword, its inlay worn
  slab(-11, -30, 22, 28, STONE, 2, { tex: 0.12, seed: 13, clip: (x, y) => !(y < -27 && Math.abs(x) > 8 + (y + 30)) && !(x > 7 && y < -24 && x - 7 > y + 28) });
  slab(-13, -3, 26, 3, STONE, 1, { tex: 0.2 });
  const g = (x, y) => px(x, y, rampAt(GOLD, 2), 0, 0.3);
  orb(0, -22, 1.6, 1.6, STONE, 1, { flat: 1 }); line(0, -20, 0, -13, rampAt(STONE, 1)); line(0, -13, -3, -8, rampAt(STONE, 1)); line(0, -13, 3, -8, rampAt(STONE, 1)); line(0, -18, 4, -21, rampAt(STONE, 1));
  for (let y = -28; y <= -21; y++) g(5, y); g(4, -22); g(6, -22); line(-6, -6, 6, -6, rampAt(GOLD, 1));
  for (const [x, y] of [[-6, -20], [-7, -16], [7, -12], [-5, -11]]) px(x, y, rampAt(GOLD, 3));
  line(8, -27, 5, -19, rampAt(STONE, 0)); for (let x = -11; x <= -3; x++) for (let y = -30; y <= -27; y++) if (hash2(x, y, 2) < 0.6) px(x, y + 3, rampAt(MOSS, 2 + (hash2(y, x, 1) < 0.4 ? 1 : 0)), 0, -0.7);
  for (let y = -12; y <= -3; y++) if (hash2(y, 3, 3) < 0.7) px(-11, y, rampAt(MOSS, 2), -0.7, 0); }
function armBeam() { slab(0, -2, 30, 4, OAK, 2, { grain: 'h', pitch: 2 }); orb(33, 0, 5, 4.5, BURLAP, 2, { tex: 0.15 }); for (let y = -3; y <= 3; y++) px(29, y, rampAt(ROPE, 2)); orb(0, 0, 2.5, 2.5, IRON, 2); }
function shard(i) { const s = [[7, 4], [5, 5], [6, 3], [4, 4]][i]; slab(-3, -s[1], s[0], s[1], OAK, 1 + (i & 1), { grain: 'v', pitch: 3, clip: (x, y) => !(x === -3 && y === -s[1]) && !(x === s[0] - 4 && y === -1) }); if (i < 2) px(0, -s[1], rampAt(IRON, 2)); }
const SPRITES = [
  ...[-3, -2, -1, 0, 1, 2, 3].map((l) => ['dummy' + (l < 0 ? 'L' + -l : 'R' + l), () => dummy(l)]),
  ['dummyShield', () => { dummy(0); shield(false); }], ['dummyCracked', () => { dummy(0); shield(true); }],
  ['dummyTop', () => { arms(); sackHigh(-19); head(); cutEdge(-19); }], ['dummyBottom', () => { post(); sackLow(-19); cutEdge(-20); }],
  ['arm', armBeam], ...[0, 1, 2, 3].map((i) => ['shard' + i, () => shard(i)]),
  ['jarDry', () => jar(false)], ['jarFull', () => jar(true)], ['reservoir', reservoir], ['diagram', easel], ['manifold', manifold],
  ['buckets', buckets], ['iron', iron], ['charcoal', sack], ['docs0', () => docs(0)], ['docs1', () => docs(1)], ['records', records], ['stele', stele],
];
export const CELLS = SPRITES.map(([name], i) => ({ name, x: (i % 10) * 48, y: Math.floor(i / 10) * 48, foot: [(i % 10) * 48 + 24, Math.floor(i / 10) * 48 + 44] }));
const stages = [{ name: 'sprites', paint(/** @type {any} */ ctx) {
  pb = ctx.layers[L.play]; pb.brush({ z: Z.PROP, occ: 0 });
  SPRITES.forEach(([, paint], i) => { OX = CELLS[i].foot[0]; OY = CELLS[i].foot[1]; /** @type {Function} */ (paint)(); });
  pb.brush({ nx: 0, ny: 0 });
} }];
const scene = (/** @type {any} */ app) => ({ camera: { x: 0, y: 0 }, enter() {
  const baked = bakeScene({ layers: B.stack.layers, stages, view: [W, H], size: [W, H], seed: 3 });
  app.renderer.setEnvironment(ENV); app.renderer.preloadPalette('plan'); app.setLayers(baked); }, render() {},
  inspect: () => ({ cells: CELLS }), boxes: () => CELLS.map((c) => ({ name: c.name, x: c.x, y: c.y, w: 48, h: 48 })) });
const app = await createApp({ canvas: /** @type {HTMLCanvasElement} */ (document.getElementById('view')), width: W, height: H, seed: 3, rendererOptions: { depth: B.stack.depth }, scenes: { main: scene }, initial: 'main' });
app.start();
