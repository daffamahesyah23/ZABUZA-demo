// @ts-check
// ZABUZA Chapter II — the art of two Arunika puzzle boards, painted and lit in pixelcore.
//   ?part=water    the waterworks wall (0,0 320×204) and 30 pipe squares (x 324…, 28 px pitch): every opening mask
//                  1…15, dry then wet, each square its own stone back, so a turned pipe keeps the key on its upper left
//   ?part=records  the archive (0,0 320×204): a timeline board with five pinned slots and month tags over a desk lit
//                  by an oil lamp; below it the five document cards, a parchment strip and a wax seal
import plan from './plan.json' with { type: 'json' };
import { createApp, setFrame, withUrlEnv, bakeScene, blockoutScene, buildPalette, registerPalette, rampFrom, rampAt, hash2, hexToLinear, Z } from './engine/pixelcore.js';
const [W, H] = plan.size; setFrame(W, H);
const PART = new URLSearchParams(globalThis.location?.search ?? '').get('part') || 'water';
const B = blockoutScene(plan, { view: [W, H] });
for (const l of B.stack.layers) l.parallax = 1;
const r = (/** @type {number[]} */ a, n = 6) => rampFrom(a, n);
const OAK = r([0x24160e, 0x5e3e26, 0x9a6c42, 0xd2a46a], 7), DARK = r([0x140e0a, 0x2e2018, 0x4a3628, 0x6e5440], 6),
  STONE = r([0x22262a, 0x4e5450, 0x7e8478, 0xb8bca8, 0xe4e6dc], 8), PALE = r([0x8c9088, 0xb9bcb3, 0xd4d6ce, 0xf1f1ea], 6),
  MOSS = r([0x1c2a14, 0x3c5a24, 0x6e8c3a, 0xa8c060], 5), IRON = r([0x16191c, 0x3a4048, 0x6c7680, 0xb4bec4], 5),
  PIPE = r([0x1e3a10, 0x2f5418, 0x5c9a2a, 0x86c847, 0xb4e27a, 0xdaf5b0], 8), WATER = r([0x14305c, 0x2f78c4, 0x4d9be0, 0x7cc0f0, 0xd2ecfb], 6),
  PAPER = r([0x4a3c28, 0x8a7652, 0xc8b48a, 0xead9b0, 0xfaf0d8], 7), RED = r([0x2a0c0c, 0x6a1c1a, 0xa83a2a, 0xdc7050], 5),
  GOLD = r([0x3a2a10, 0x8a6a2a, 0xc8a568, 0xf4e0a0], 5), INK = r([0x14141c, 0x2c3040, 0x4a5068], 3), FLAME = r([0x6a2a08, 0xd8701c, 0xffc860, 0xfff4c8], 4),
  CORK = r([0x3a2414, 0x6e4a2a, 0xa07448, 0xc89a68], 5), GLASS = r([0x2a3a3a, 0x6a8a84, 0xb8d4cc], 3);
registerPalette('plan', buildPalette({ colors: [OAK, DARK, STONE, PALE, MOSS, IRON, PIPE, WATER, PAPER, RED, GOLD, INK, FLAME, CORK, GLASS].flat() }));
const LAMP = { x: 286, y: 150 };
const ENV = withUrlEnv(B.stack.apply({ ...B.env, palette: 'plan', bloom: { halo: 0, threshold: 0.9, intensity: 1.1, radius: 5 }, lights: { dither: 0 },
  ...(PART === 'records' ? { ambient: { near: [0.62, 0.58, 0.52], far: [0.62, 0.58, 0.52] } } : {}) }));
const L = B.layerOf;
let pb = /** @type {any} */ (null);
const cl = (v) => Math.max(-0.95, Math.min(0.95, v));
const put = (x, y, c, nx = 0, ny = 0, emis = 0) => pb.brush({ nx: cl(nx), ny: cl(ny), emis }).put(Math.round(x), Math.round(y), c);
function slab(x0, y0, w, h, ramp, body, o = {}) {
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
    if (o.clip && !o.clip(x, y)) continue;
    const top = y === y0, left = x === x0, right = x === x0 + w - 1, bot = y === y0 + h - 1;
    let s = body; const p = o.pitch || 4;
    if (o.grain === 'h' && (y - y0) % p === p - 1 && !top) s--;
    if (o.grain === 'v' && (x - x0) % p === p - 1 && !left) s--;
    if (o.tex && hash2(x * 5 + (o.seed || 0), y, 3) < o.tex) s--;
    if (o.fleck && hash2(x, y * 7 + (o.seed || 0), 9) < o.fleck) s++;
    put(x, y, rampAt(ramp, s + (right || bot ? -1 : 0)), left ? -0.7 : right ? 0.6 : 0, top ? -0.85 : bot ? 0.5 : 0);
  }
}
function orb(cx, cy, rx, ry, ramp, body, o = {}) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
    const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, d = dx * dx + dy * dy; if (d > 1) continue;
    put(x, y, rampAt(ramp, body + (d > 0.75 ? -1 : 0) + (o.tex && hash2(x, y, 4) < o.tex ? -1 : 0)), dx * 0.9, dy * 0.9 - 0.1, o.emis || 0);
  }
}
/** ashlar courses: blocks of varied length, mortar a step down, a lit top lip on every block */
function ashlar(x0, y0, w, h, ramp, body, seed, course = 12) {
  for (let y = y0; y < y0 + h; y++) { const row = Math.floor((y - y0) / course), ry = (y - y0) % course, off = (row * 17 + seed) % 23;
    for (let x = x0; x < x0 + w; x++) { const bx = (x - x0 + off) % 23 + (hash2(Math.floor((x - x0 + off) / 23), row, seed) < 0.4 ? 0 : 0), joint = ry === course - 1 || bx === 22;
      let s = body + (hash2(Math.floor((x - x0 + off) / 23), row, seed + 1) < 0.3 ? -1 : 0) + (hash2(x, y, seed) < 0.07 ? -1 : 0);
      put(x, y, rampAt(ramp, joint ? body - 2 : s + (ry === 0 ? 1 : 0)), bx === 0 ? -0.5 : 0, ry === 0 ? -0.8 : ry === course - 2 ? 0.4 : 0); } }
}
const moss = (x0, x1, y, seed, drop = 4) => { for (let x = x0; x < x1; x++) { if (hash2(x, 1, seed) < 0.3) continue; const n = 1 + Math.floor(hash2(x, 2, seed) * drop); for (let k = 0; k < n; k++) put(x, y + k, rampAt(MOSS, 3 - (k > 1 ? 1 : 0) - (hash2(x, k, seed) < 0.3 ? 1 : 0)), 0, k ? 0 : -0.8); } };
// ── WATER ──────────────────────────────────────────────────────────
const GX = 56, GY = 24, T = 26, COLS = 8, ROWS = 6;
function waterWall() {
  ashlar(0, 0, 320, 196, STONE, 3, 5);
  for (const [x0, x1, y] of [[0, 46, 24], [270, 320, 12], [130, 210, 0], [0, 30, 120]]) moss(x0, x1, y, x0 + 3, 6);
  // the floor: a worn stone sill with a wet channel and grass in the joints
  slab(0, 186, 320, 18, STONE, 2, { tex: 0.15, seed: 4 }); for (let x = 0; x < 320; x++) put(x, 186, rampAt(STONE, 4), 0, -0.9);
  for (let x = 46; x < 274; x++) { put(x, 194, rampAt(WATER, 2 + (x % 9 === 0 ? 1 : 0)), 0, -0.9); put(x, 195, rampAt(WATER, 1), 0, -0.6); }
  for (let i = 0; i < 26; i++) { const x = 4 + i * 12 + Math.floor(hash2(i, 3, 2) * 8); for (let k = 0; k < 3; k++) put(x + k - 1, 185 - (k === 1 ? 2 : 1), rampAt(MOSS, 3), 0, -0.7); }
  // the timber frame: oak beams with iron plates at the corners and rivets
  const fx = GX - 6, fy = GY - 6, fw = COLS * T + 12, fh = ROWS * T + 12;
  slab(fx, fy, fw, 6, OAK, 3, { grain: 'h', pitch: 2, seed: 2 }); slab(fx, fy + fh - 6, fw, 6, OAK, 3, { grain: 'h', pitch: 2, seed: 3 });
  slab(fx, fy, 6, fh, OAK, 3, { grain: 'v', pitch: 2, seed: 4 }); slab(fx + fw - 6, fy, 6, fh, OAK, 3, { grain: 'v', pitch: 2, seed: 5 });
  slab(GX, GY, COLS * T, ROWS * T, DARK, 1);
  for (const [x, y] of [[fx, fy], [fx + fw - 9, fy], [fx, fy + fh - 9], [fx + fw - 9, fy + fh - 9]]) { slab(x, y, 9, 9, IRON, 2); put(x + 2, y + 2, rampAt(IRON, 4), -0.6, -0.6); put(x + 6, y + 6, rampAt(IRON, 3)); }
  for (let x = fx + 16; x < fx + fw - 12; x += 26) { put(x, fy + 2, rampAt(IRON, 3), -0.5, -0.7); put(x, fy + fh - 3, rampAt(IRON, 3), -0.5, -0.7); }
  // the spring: a stone cistern on the left; its water is drawn live over the dark basin at (11…41, 50…58)
  const sy = GY + T + T / 2, sx = 8;
  slab(sx - 2, sy - 19, 40, 38, STONE, 3, { tex: 0.12, seed: 8 }); slab(sx - 3, sy - 20, 42, 3, PALE, 3);
  for (const yy of [sy - 6, sy + 5]) for (let x = sx - 2; x < sx + 38; x++) put(x, yy, rampAt(STONE, 1));
  slab(sx + 3, sy - 13, 30, 8, WATER, 1); moss(sx - 3, sx + 10, sy - 20, 11, 3); moss(sx + 26, sx + 37, sy - 20, 12, 2);
  // a carved lion-ish spout block where the pipe leaves the cistern
  slab(sx + 36, sy - 8, 6, 16, STONE, 4);
  // the village tank on the right: oak staves and iron hoops; its level is drawn live inside (273…311, 121…159)
  const ty = GY + 4 * T + T / 2, tx = GX + COLS * T + 6, tw = 320 - tx - 6;
  slab(tx - 1, ty - 24, tw + 2, 46, OAK, 2, { grain: 'v', pitch: 6, seed: 6 }); slab(tx + 3, ty - 21, tw - 6, 38, DARK, 1);
  for (const yy of [ty - 17, ty + 14]) { slab(tx - 2, yy, tw + 4, 3, IRON, 2); for (let x = tx; x < tx + tw; x += 8) put(x, yy + 1, rampAt(IRON, 4)); }
  slab(tx - 3, ty - 26, tw + 6, 3, OAK, 4, { grain: 'h' });
}
function pipeTile(ox, oy, mask, wet) {
  // the pale bevelled stone square
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const e = Math.min(x, y, T - 1 - x, T - 1 - y);
    const s = e === 0 ? 0 : e === 1 ? (x === 1 || y === 1 ? 5 : 1) : e < 4 ? (x < y ? 3 : 2) + (x + y < T ? 1 : 0) - 1 : 3;
    put(ox + x, oy + y, rampAt(PALE, Math.max(0, Math.min(5, s))), e < 4 ? (x < T / 2 ? -0.5 : 0.5) * (x === e ? 1 : 0) : 0, e < 4 ? (y < T / 2 ? -0.6 : 0.5) * (y === e ? 1 : 0) : 0); }
  const c = T / 2 - 0.5, HALF = 5.5, ARM = 13;
  const arms = [0, 1, 2, 3].filter((d) => mask & (1 << d));
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const u = x - c, v = y - c; let best = null;
    // every arm runs from just behind the centre (so the joint is filled) to the edge; a collar ring near the edge
    for (const d of arms) { const along = d === 0 ? -v : d === 2 ? v : d === 1 ? u : -u, perp = d % 2 ? v : u;
      const collar = along >= ARM - 4.5 && along <= ARM - 1, R = HALF + (collar ? 1 : 0);
      if (along < -HALF || along > ARM || Math.abs(perp) > R) continue;
      if (!best || Math.abs(perp) / R < Math.abs(best.perp) / best.R) best = { d, perp, R, collar }; }
    if (!best) continue;
    // the joint: one cast block where the arms meet, lit on its upper left
    if (arms.length > 1 && mask !== 5 && mask !== 10 && Math.abs(u) <= HALF && Math.abs(v) <= HALF) {
      if (wet && Math.abs(u) <= 3.2 && Math.abs(v) <= 3.2) { put(ox + x, oy + y, rampAt(WATER, u + v < -2 ? 4 : 3), 0, 0); continue; }
      const g = u + v, rim = Math.max(Math.abs(u), Math.abs(v)) > HALF - 1.2;
      put(ox + x, oy + y, rampAt(PIPE, rim ? (g < 0 ? 5 : 3) : 4), 0, rim && g < 0 ? -0.5 : 0); continue; }
    const k = best.perp / best.R, edge = Math.abs(best.perp) > best.R - 1;
    let s = 5 - Math.round(Math.abs(k) * 2.6) + (k < -0.3 ? 1 : 0) + (best.collar ? 1 : 0); if (edge) s = 1;
    const nx = best.d % 2 ? 0 : k * 0.9, ny = best.d % 2 ? k * 0.9 : 0;
    if (wet && !best.collar && Math.abs(best.perp) <= 3.2) { const ws = Math.abs(best.perp) <= 1.2 ? (best.perp < 0 ? 4 : 3) : 2; put(ox + x, oy + y, rampAt(WATER, ws), nx * 0.4, ny * 0.4); continue; }
    put(ox + x, oy + y, rampAt(PIPE, Math.max(1, Math.min(7, s))), nx, ny);
  }
}
// ── RECORDS ────────────────────────────────────────────────────────
function recordsBack() {
  // the wall: dark planks
  slab(0, 0, 320, 204, DARK, 2, { grain: 'v', pitch: 16, tex: 0.04, seed: 3 });
  // the timeline board: an oak frame around cork, with five slots and month tags
  slab(8, 8, 304, 112, OAK, 3, { grain: 'h', pitch: 3, seed: 7 }); slab(14, 14, 292, 100, CORK, 2, { tex: 0.25, fleck: 0.08, seed: 9 });
  for (let k = 0; k < 5; k++) { const x = 22 + k * 58, y = 36;
    // a slot: a pale chalk outline where a document belongs, and a month tag pinned under it
    for (let i = 0; i < 46; i++) { if (i % 3 !== 2) { put(x + i, y, rampAt(PAPER, 3)); put(x + i, y + 33, rampAt(PAPER, 3)); } }
    for (let j = 0; j < 34; j++) { if (j % 3 !== 2) { put(x, y + j, rampAt(PAPER, 3)); put(x + 45, y + j, rampAt(PAPER, 3)); } }
    slab(x + 9, y + 40, 28, 16, PAPER, 4, { tex: 0.05 }); slab(x + 9, y + 40, 28, 2, RED, 2);
    orb(x + 23, y - 3, 2, 2, GOLD, 3); }
  // the red thread from pin to pin, sagging between them
  for (let k = 0; k < 4; k++) { const a = 22 + k * 58 + 23, b = a + 58; for (let x = a; x <= b; x++) { const t = (x - a) / 58, y = 33 + Math.round(Math.sin(t * Math.PI) * 6); put(x, y, rampAt(RED, 3), 0, -0.6); } }
  // a carved header rail
  slab(8, 4, 304, 6, OAK, 4, { grain: 'h', pitch: 2 }); for (let x = 20; x < 300; x += 40) orb(x, 7, 1.5, 1.5, GOLD, 2);
  // the desk top
  slab(0, 128, 320, 76, OAK, 2, { grain: 'h', pitch: 5, tex: 0.05, seed: 12 }); slab(0, 126, 320, 3, OAK, 4);
  for (let x = 0; x < 320; x++) put(x, 129, rampAt(DARK, 1), 0, 0.5);
  // ink pot, quill and a stack of old ledgers on the left; the oil lamp on the right
  orb(20, 180, 7, 6, INK, 2); slab(16, 171, 8, 3, INK, 1); for (let i = 0; i < 16; i++) put(24 + i, 170 - i, rampAt(PAPER, 5 - (i > 10 ? 1 : 0)), -0.3, -0.5);
  for (let i = 0; i < 3; i++) slab(4, 196 - i * 5, 30, 5, i === 1 ? RED : OAK, 2, { grain: 'h', pitch: 2 });
  for (let y = 130; y < 204; y++) for (let x = 230; x < 320; x++) { const d = Math.hypot(x - LAMP.x, (y - 182) * 1.6); if (d < 34 && hash2(x, y, 41) < 1 - d / 34) put(x, y, rampAt(OAK, (y - 129) % 5 === 4 ? 3 : 4)); }
  slab(LAMP.x - 8, 186, 17, 4, IRON, 2); slab(LAMP.x - 2, 178, 5, 8, IRON, 2); orb(LAMP.x, 170, 7, 9, GLASS, 1);
  orb(LAMP.x, 170, 2.4, 4, FLAME, 2, { emis: 140 }); put(LAMP.x, 165, rampAt(FLAME, 3), 0, 0, 200); slab(LAMP.x - 4, 159, 9, 2, IRON, 3);
}
function card(ox, oy, k) {
  // a document: aged paper with a fold, written lines, a coloured mark that tells it apart
  slab(ox, oy, 44, 30, PAPER, 4, { tex: 0.06, seed: 20 + k }); for (let y = oy + 1; y < oy + 29; y++) put(ox + 22, y, rampAt(PAPER, 3), 0.2, 0);
  for (let i = 0; i < 4; i++) for (let x = ox + 4; x < ox + 4 + (i === 3 ? 10 : 15); x++) if (hash2(x, i, k) < 0.8) put(x, oy + 13 + i * 4, rampAt(INK, 1));
  for (let i = 0; i < 4; i++) for (let x = ox + 26; x < ox + 26 + (i === 3 ? 8 : 14); x++) if (hash2(x, i + 9, k) < 0.8) put(x, oy + 13 + i * 4, rampAt(INK, 1));
  const ic = [GOLD, WATER, RED, PAPER, IRON][k], mx = ox + 6, my = oy + 3;
  // a little mark per document: gear (order), crate (shipment), cross (physician), hand (petition), bar (road closure)
  if (k === 0) { orb(mx + 3, my + 4, 3.5, 3.5, GOLD, 2); put(mx + 3, my + 4, rampAt(PAPER, 4)); for (const [a, b] of [[3, -1], [3, 9], [-2, 4], [8, 4]]) put(mx + a, my + b, rampAt(GOLD, 2)); }
  if (k === 1) { slab(mx, my + 1, 8, 7, OAK, 3, { grain: 'v', pitch: 3 }); put(mx + 4, my + 3, rampAt(RED, 3)); put(mx + 3, my + 4, rampAt(RED, 3)); put(mx + 5, my + 4, rampAt(RED, 3)); put(mx + 4, my + 5, rampAt(RED, 3)); }
  if (k === 2) { slab(mx + 3, my, 3, 9, RED, 3); slab(mx, my + 3, 9, 3, RED, 3); }
  if (k === 3) { slab(mx + 1, my + 3, 6, 6, PAPER, 2); for (let f = 0; f < 4; f++) slab(mx + 1 + f + (f > 1 ? 0 : 0), my, 1, 3, PAPER, 2); }
  if (k === 4) { slab(mx, my + 3, 10, 3, RED, 3); for (let x = mx; x < mx + 10; x += 3) put(x, my + 4, rampAt(PAPER, 4)); slab(mx, my + 6, 1, 3, IRON, 2); slab(mx + 9, my + 6, 1, 3, IRON, 2); }
  // the royal stamp on the right corner of every one
  orb(ox + 37, oy + 6, 3.5, 3.5, RED, 2); put(ox + 36, oy + 5, rampAt(RED, 4));
}
function strip(ox, oy) { slab(ox, oy, 150, 22, PAPER, 4, { tex: 0.05, seed: 31 }); for (let x = ox; x < ox + 150; x++) if (hash2(x, 3, 3) < 0.5) put(x, oy + 21, rampAt(PAPER, 2)); }
function seal(ox, oy) { orb(ox + 8, oy + 8, 8, 8, RED, 2, { tex: 0.08 }); orb(ox + 8, oy + 8, 4.5, 4.5, RED, 3); put(ox + 6, oy + 5, rampAt(RED, 4)); for (const [a, b] of [[8, 6], [7, 8], [9, 8], [8, 10]]) put(ox + a, oy + b, rampAt(GOLD, 2)); }
const stages = [{ name: 'boards', paint(/** @type {any} */ ctx) {
  pb = ctx.layers[L.play]; pb.brush({ z: Z.PROP, occ: 0 });
  if (PART === 'water') { waterWall(); let i = 0; for (const wet of [0, 1]) for (let m = 1; m < 16; m++, i++) pipeTile(324 + (i % 5) * 31, 2 + Math.floor(i / 5) * 29, m, wet); }
  else { recordsBack(); for (let k = 0; k < 5; k++) card(4 + k * 52, 214, k); strip(4, 256); seal(170, 256); }
  pb.brush({ nx: 0, ny: 0, emis: 0 });
} }];
const scene = (/** @type {any} */ app) => ({ camera: { x: 0, y: 0 }, enter() {
  const baked = bakeScene({ layers: B.stack.layers, stages, view: [W, H], size: [W, H], seed: 7 });
  app.renderer.setEnvironment(ENV); app.renderer.preloadPalette('plan'); app.setLayers(baked); },
  render() {},
  inspect: () => ({ part: PART }), boxes: () => [] });
const app = await createApp({ canvas: /** @type {HTMLCanvasElement} */ (document.getElementById('view')), width: W, height: H, seed: 7, rendererOptions: { depth: B.stack.depth }, scenes: { main: scene }, initial: 'main' });
app.start();
