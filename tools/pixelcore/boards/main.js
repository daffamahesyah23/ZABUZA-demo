// @ts-check
// ZABUZA Chapter II — the art of two Arunika puzzle boards, painted and lit in pixelcore.
//   ?part=water    the waterworks wall (0,0 320×204) and 30 pipe squares (x 324…, 28 px pitch): every opening mask
//                  1…15, dry then wet, each square its own stone back, so a turned pipe keeps the key on its upper left
//   ?part=offerings  the Heartwood altar (0,0 320×204): three niches with stone bowls, rune channels to a sealed
//                  circle, a ledge with a cloth; below it six offerings in 24 px cells (y 214): seed, water, flame, coin,
//                  feather, stone
//   ?part=balance  the Hall of Scales (0,0 320×204): wall, pivot housing, floor ledge, stops; below it the beam
//                  (4,214 232×10), a pan (240,214 68×12) and six weights (y 232, 30 px cells) carved 2 3 5 7 8 11
//   ?part=gears    the gearworks wall (0,0 320×204): a 5×5 field of axle sockets, a tray of loose gears' places, the
//                  output gate housing; below it six turning frames of a loose gear and of a fixed gear (32 px cells)
//   ?part=gate     the Heartwood hall gate: the stone arch with its dark passage (4,214 104×140) and the iron
//                  portcullis that rises out of it (120,218 68×116)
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
  CORK = r([0x3a2414, 0x6e4a2a, 0xa07448, 0xc89a68], 5), GLASS = r([0x2a3a3a, 0x6a8a84, 0xb8d4cc], 3),
  DUNGEON = r([0x101614, 0x26302c, 0x46524c, 0x6c7a72, 0x9aa89e], 8), TEAL = r([0x0c3a34, 0x1f7a6a, 0x4fc8ac, 0xa6f4e0], 5),
  BRONZE = r([0x2e1c08, 0x6a4418, 0xa87a34, 0xdcb066, 0xf8e2a8], 7), ROOT = r([0x24140a, 0x4e3220, 0x7a5236, 0xa47c58], 5),
  CLOTH = r([0x2a0e14, 0x5a1e28, 0x8a3440, 0xb85a5e], 5), FEATHER = r([0x7c7a72, 0xb8b6ac, 0xe6e4da, 0xfcfcf4], 4);
registerPalette('plan', buildPalette({ colors: [OAK, DARK, STONE, PALE, MOSS, IRON, PIPE, WATER, PAPER, RED, GOLD, INK, FLAME, CORK, GLASS, DUNGEON, TEAL, BRONZE, ROOT, CLOTH, FEATHER].flat() }));
const LAMP = { x: 286, y: 150 };
const ENV = withUrlEnv(B.stack.apply({ ...B.env, palette: 'plan', bloom: { halo: 0, threshold: 0.9, intensity: 1.1, radius: 5 }, lights: { dither: 0 },
  ...(['offerings', 'balance', 'gears', 'gate'].includes(PART) ? { ambient: { near: [0.5, 0.56, 0.54], far: [0.5, 0.56, 0.54] } } : {}),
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
// ── HEARTWOOD ──────────────────────────────────────────────────────
/** a carved dungeon wall: dark ashlar with a darker plinth and roots in the joints */
function dungeonWall(seed) {
  ashlar(0, 0, 320, 204, DUNGEON, 3, seed, 14);
  for (let i = 0; i < 5; i++) { const x0 = Math.floor(hash2(i, 1, seed) * 300); let x = x0, y = 0;
    for (let k = 0; k < 60 + hash2(i, 2, seed) * 60; k++) { x += hash2(k, i, seed) < 0.5 ? 1 : 0; y += 1; if (y > 200) break; put(x, y, rampAt(ROOT, 2 + (k % 7 === 0 ? 1 : 0)), -0.4, 0); put(x + 1, y, rampAt(ROOT, 1), 0.4, 0); } }
}
/** a round-arched niche, its back a step darker */
function niche(cx, top, w, h) {
  for (let y = top; y < top + h; y++) for (let x = cx - w / 2; x < cx + w / 2; x++) {
    const dx = (x + 0.5 - cx) / (w / 2), crown = top + w / 2 - Math.sqrt(Math.max(0, 1 - dx * dx)) * (w / 2); if (y < crown) continue;
    const rim = Math.abs(dx) > 0.86 || y < crown + 3, rune = !rim && (y - top) % 9 === 4 && Math.abs(dx) < 0.5 && hash2(x >> 1, y, 5) < 0.5; put(x, y, rune ? rampAt(TEAL, 1) : rampAt(DUNGEON, rim ? 4 : 2), rim ? (dx < 0 ? -0.6 : 0.6) : 0, rim && y < crown + 3 ? -0.7 : 0.2); }
}
function offeringsBack() {
  dungeonWall(3);
  // the frieze and the sealed circle the three channels run to
  slab(0, 0, 320, 10, DUNGEON, 5, { grain: 'h', pitch: 3 }); for (let x = 8; x < 320; x += 16) orb(x, 5, 2, 2, GOLD, 2);
  for (let y = 14; y < 46; y++) for (let x = 140; x < 180; x++) { const d = Math.hypot(x + 0.5 - 160, y + 0.5 - 30); if (d > 15) continue;
    put(x, y, rampAt(d > 12.5 ? GOLD : d > 10 ? DUNGEON : TEAL, d > 12.5 ? 2 : d > 10 ? 2 : 0), (x - 160) / 18, (y - 30) / 18); }
  for (const cx of [70, 160, 250]) {
    niche(cx, cx === 160 ? 48 : 22, 58, cx === 160 ? 78 : 104);
    // a carved numeral plate in each niche
    slab(cx - 9, cx === 160 ? 62 : 44, 18, 14, PALE, 2, { tex: 0.06 });
    // the pedestal and the bowl (its fill is drawn live): stone, a gold rim
    slab(cx - 12, 116, 24, 16, DUNGEON, 4, { grain: 'h', pitch: 4 }); slab(cx - 16, 130, 32, 6, DUNGEON, 5);
    for (let y = 100; y < 118; y++) for (let x = cx - 22; x <= cx + 22; x++) { const u = (x - cx) / 22, v = (y - 100) / 18, bowl = v > 0.12 && v < 1 && Math.abs(u) < Math.sqrt(Math.max(0, 1 - (v - 0.1) ** 2 * 0.8));
      if (y < 103 && Math.abs(u) <= 1) { put(x, y, rampAt(GOLD, y === 100 ? 3 : 2), u * 0.5, -0.8); continue; }
      if (bowl) put(x, y, rampAt(STONE, 3 - (v > 0.7 ? 1 : 0)), u * 0.7, v * 0.5); }
    for (let y = 103; y < 106; y++) for (let x = cx - 18; x <= cx + 18; x++) put(x, y, rampAt(DARK, 0), 0, 0.6);
  }
  // rune channels: from each bowl's rim up to the circle (lit live when they carry)
  for (const [ax, ay] of [[70, 100], [250, 100]]) for (let k = 0; k <= 60; k++) { const t = k / 60, x = Math.round(ax + (160 - ax) * t), y = Math.round(ay - 36 * Math.sin(t * Math.PI / 2) - (30 - 0) * t * 0.6);
    put(x, y, rampAt(TEAL, 0), 0, 0.4); put(x, y + 1, rampAt(DUNGEON, 1), 0, 0.5); }
  for (let y = 46; y < 100; y++) { put(160, y, rampAt(TEAL, 0)); put(161, y, rampAt(DUNGEON, 1)); }
  // the ledge and the offering cloth
  slab(0, 140, 320, 64, DUNGEON, 3, { grain: 'h', pitch: 8, tex: 0.08, seed: 6 }); slab(0, 140, 320, 3, DUNGEON, 5);
  slab(14, 150, 292, 44, CLOTH, 1, { tex: 0.06, seed: 7 }); for (let y = 154; y < 190; y++) for (let x = 18; x < 302; x++) { const u = Math.abs(((x - 18) % 24) - 12) + Math.abs(((y - 154) % 18) - 9) * 1.3; if (Math.abs(u - 8) < 0.7) put(x, y, rampAt(CLOTH, 3)); } for (let x = 14; x < 306; x++) { put(x, 151, rampAt(GOLD, 2)); put(x, 192, rampAt(GOLD, 1)); }
  for (let x = 16; x < 306; x += 6) put(x, 194, rampAt(GOLD, 2), 0, 0.5);
  // two torch brackets on the wall
  for (const tx of [22, 298]) { slab(tx - 2, 54, 5, 16, IRON, 2); orb(tx, 50, 3, 5, FLAME, 2, { emis: 150 }); put(tx, 45, rampAt(FLAME, 3), 0, 0, 200); }
}
function offering(ox, oy, k) {
  const cx = ox + 12, cy = oy + 12;
  if (k === 0) { orb(cx, cy + 3, 6, 7, OAK, 3, { tex: 0.1 }); orb(cx - 2, cy + 1, 2, 3, OAK, 4); for (let i = 0; i < 6; i++) put(cx + (i > 3 ? 1 : 0), cy - 4 - i, rampAt(MOSS, 3), 0, -0.5); orb(cx + 3, cy - 9, 3, 2, MOSS, 3); }
  if (k === 1) { orb(cx, cy + 4, 7, 7, OAK, 2, { tex: 0.05 }); slab(cx - 3, cy - 6, 7, 5, OAK, 2); slab(cx - 4, cy - 7, 9, 2, OAK, 4); orb(cx, cy - 6, 2.5, 1.2, WATER, 3); for (let i = 0; i < 3; i++) put(cx + 8, cy - 2 + i * 2, rampAt(WATER, 4)); }
  if (k === 2) { slab(cx - 7, cy + 4, 15, 4, BRONZE, 3); orb(cx, cy + 3, 5, 3, BRONZE, 2); orb(cx + 1, cy - 3, 2.5, 5, FLAME, 2); put(cx + 1, cy - 8, rampAt(FLAME, 3)); put(cx + 1, cy - 4, rampAt(FLAME, 3)); }
  if (k === 3) { orb(cx, cy + 1, 8, 8, BRONZE, 3); orb(cx, cy + 1, 5, 5, BRONZE, 2); slab(cx - 1, cy - 2, 3, 6, BRONZE, 4); }
  if (k === 4) { for (let i = 0; i < 18; i++) { const x = cx - 7 + i * 0.8, y = cy + 8 - i * 1.0; put(x, y, rampAt(FEATHER, 1)); for (let q = 1; q < 4 - Math.abs(i - 9) / 4; q++) { put(x - q, y - q * 0.4, rampAt(FEATHER, 3 - (q > 2 ? 1 : 0)), -0.4, -0.4); put(x + q, y + q * 0.2, rampAt(FEATHER, 2), 0.4, 0.2); } } }
  if (k === 5) { orb(cx, cy + 3, 9, 6, STONE, 3, { tex: 0.12 }); orb(cx - 3, cy + 1, 3, 2, STONE, 4); }
}
function balanceBack() {
  dungeonWall(11);
  slab(0, 0, 320, 10, DUNGEON, 5, { grain: 'h', pitch: 3 });
  // the pivot housing: a carved block on two corbels, a bronze bearing where the beam hangs (drawn live)
  slab(136, 10, 48, 26, DUNGEON, 4, { grain: 'h', pitch: 6, tex: 0.05 }); slab(130, 34, 60, 4, DUNGEON, 5);
  orb(160, 34, 7, 7, BRONZE, 3); orb(160, 34, 3, 3, IRON, 2);
  // the two stops the pans rest on, and the pit between them
  for (const sx of [56, 264]) { slab(sx - 22, 168, 44, 10, DUNGEON, 4, { grain: 'h', pitch: 5 }); slab(sx - 26, 166, 52, 3, IRON, 2); for (let x = sx - 24; x < sx + 24; x += 8) put(x, 167, rampAt(IRON, 4)); }
  slab(0, 178, 320, 26, DUNGEON, 3, { grain: 'h', pitch: 8, tex: 0.08, seed: 13 }); slab(0, 178, 320, 2, DUNGEON, 5);
  slab(110, 178, 100, 26, DARK, 0); for (let x = 110; x < 210; x++) put(x, 178, rampAt(DUNGEON, 4), 0, -0.8);
  // where the weights wait: a low shelf along the pit's edge
  slab(100, 150, 120, 6, DUNGEON, 5, { grain: 'v', pitch: 20 }); slab(102, 156, 116, 3, DARK, 1);
  // two plaques for the pans' totals and the reinforced mark on the left
  for (const px of [56, 264]) slab(px - 14, 186, 28, 12, PALE, 2, { tex: 0.05 });
  for (const tx of [16, 304]) { slab(tx - 2, 64, 5, 16, IRON, 2); orb(tx, 60, 3, 5, FLAME, 2, { emis: 150 }); put(tx, 55, rampAt(FLAME, 3), 0, 0, 200); }
}
function beam(ox, oy) { slab(ox, oy + 2, 232, 6, BRONZE, 3, { grain: 'v', pitch: 29 }); slab(ox, oy + 1, 232, 2, BRONZE, 5); for (let x = ox + 6; x < ox + 232; x += 22) orb(x, oy + 5, 1.5, 1.5, IRON, 3); orb(ox + 116, oy + 5, 5, 5, BRONZE, 4); orb(ox + 3, oy + 5, 3, 3, IRON, 2); orb(ox + 229, oy + 5, 3, 3, IRON, 2); }
function pan(ox, oy) { for (let y = 0; y < 12; y++) for (let x = 0; x < 68; x++) { const u = (x - 34) / 34, v = y / 12, w = 1 - v * 0.25; if (Math.abs(u) > w) continue; put(ox + x, oy + y, rampAt(y < 2 ? STONE : DUNGEON, y < 2 ? 4 : 4 - (v > 0.6 ? 1 : 0)), u * 0.6, y < 2 ? -0.8 : 0.4); } for (let x = 4; x < 64; x += 10) put(ox + x, oy + 6, rampAt(IRON, 3)); }
function weight(ox, oy, w) {
  const s = 6 + Math.round(w * 1.7), cx = ox + 15, base = oy + 28;
  for (let y = base - s; y < base; y++) for (let x = cx - s / 2 - 1; x < cx + s / 2 + 1; x++) { const top = y < base - s + 2, u = (x - cx) / (s / 2), chamfer = Math.abs(u) > 0.9 && (y < base - s + 3);
    if (chamfer) continue; put(x, y, rampAt(STONE, top ? 4 : 3 - (u > 0.6 ? 1 : 0) + (hash2(x, y, w) < 0.08 ? -1 : 0)), u * 0.6, top ? -0.8 : 0.1); }
  if (w === 11) for (const yy of [base - s + 4, base - 4]) for (let x = cx - s / 2 - 1; x < cx + s / 2 + 1; x++) put(x, yy, rampAt(IRON, 2 + (x % 3 === 0 ? 1 : 0)), 0, 0.3);
  orb(cx, base - s - 1, 2, 1.5, IRON, 2);
}
const GSTEP = 36, GX0 = 88, GY0 = 14;
function gearsBack() {
  dungeonWall(17);
  slab(0, 0, 320, 8, DUNGEON, 5, { grain: 'h', pitch: 3 });
  // the field: a bronze-framed panel of dark stone with 25 axle sockets
  slab(GX0 - 12, GY0 - 6, GSTEP * 5 + 6, GSTEP * 5 + 6, BRONZE, 3, { grain: 'h', pitch: 3 }); slab(GX0 - 8, GY0 - 2, GSTEP * 5 - 2, GSTEP * 5 - 2, DUNGEON, 1, { tex: 0.06 });
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const x = GX0 + 8 + c * GSTEP, y = GY0 + 14 + r * GSTEP; orb(x, y, 5, 5, DARK, 1); orb(x, y, 2.5, 2.5, IRON, 3); }
  // the tray of loose gears on the left
  slab(8, 30, 60, 150, OAK, 2, { grain: 'h', pitch: 5, tex: 0.05 }); slab(12, 34, 52, 142, DARK, 1);
  for (let k = 0; k < 6; k++) orb(38, 50 + k * 22, 4, 4, DARK, 0);
  // the output: a portcullis housing on the right (the gate is drawn live)
  slab(272, 20, 44, 170, DUNGEON, 4, { grain: 'h', pitch: 10 }); slab(278, 40, 32, 140, DARK, 0);
  for (let y = 24; y < 36; y++) for (let x = 276; x < 312; x++) put(x, y, rampAt(BRONZE, 3 + (x % 6 === 0 ? -1 : 0)), 0, -0.3);
  // the drive at S: a root-wrapped water channel; the drive shaft into the field
  slab(0, 182, 320, 22, DUNGEON, 3, { grain: 'h', pitch: 7, tex: 0.08, seed: 19 }); slab(0, 182, 320, 2, DUNGEON, 5);
  for (const tx of [76, 304]) { slab(tx - 2, 196 - 30, 5, 14, IRON, 2); }
}
/** a gear seen face-on, turned by `a` (radians); teeth 10, bronze or iron with a gold hub */
function gear(ox, oy, a, fixed) {
  const cx = ox + 16, cy = oy + 16, R = 12, ramp = fixed ? IRON : BRONZE;
  for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) {
    const dx = x + 0.5 - 16, dy = y + 0.5 - 16, d = Math.hypot(dx, dy), t = Math.atan2(dy, dx) - a, ph = (((t / (Math.PI * 2)) * 10) % 1 + 1) % 1;
    const tooth = d > R && d <= R + 3.5 && ph < 0.46, rim = d > R - 3 && d <= R, hub = d <= 3.6, spoke = d > 3.6 && d < R - 3 && Math.abs((((t / (Math.PI * 2)) * 5) % 1 + 1) % 1 - 0.5) * d * 1.26 < 1.7;
    if (!(tooth || rim || hub || spoke)) continue;
    const nx = dx / (d || 1), ny = dy / (d || 1);
    put(ox + x, oy + y, hub ? rampAt(fixed ? GOLD : IRON, d < 1.8 ? 3 : 2) : rampAt(ramp, tooth ? 3 : rim ? (d > R - 1 ? 4 : 3) : 2), nx * 0.7, ny * 0.7);
  }
}
// ── THE HALL GATE ──────────────────────────────────────────────────
/** a great arched gate of carved dungeon stone: two pillars with teal rune channels, voussoirs and a gold keystone,
 *  roots over the crown; the passage behind is dark */
function gateArch(ox, oy) {
  const GW = 104, GH = 140, cx = ox + GW / 2, R = 34, spring = oy + 40;
  // the passage: dark, a little lighter low down where its floor catches light
  for (let y = oy + 6; y < oy + GH; y++) for (let x = ox + 18; x < ox + GW - 18; x++) { const dx = x + 0.5 - cx; if (y < spring && Math.hypot(dx, y - spring) > R) continue;
    put(x, y, rampAt(DARK, y > oy + GH - 10 ? 1 : 0), 0, 0); }
  // the pillars: courses of block, a rune channel down each face, a plinth and a capital
  for (const [x0, side] of [[ox, -1], [ox + GW - 18, 1]]) {
    ashlar(x0, oy + 34, 18, GH - 34, DUNGEON, 4, x0 + 3, 11);
    for (let y = oy + 48; y < oy + GH - 16; y++) { const rx = x0 + 8; put(rx, y, rampAt(TEAL, (y - oy) % 9 < 5 ? 1 : 0), 0, 0); if ((y - oy) % 9 === 2) { put(rx - 1, y, rampAt(TEAL, 1)); put(rx + 1, y, rampAt(TEAL, 1)); } }
    slab(x0 - 3, oy + GH - 10, 24, 10, DUNGEON, 5, { grain: 'h', pitch: 5 }); slab(x0 - 3, oy + 30, 24, 6, DUNGEON, 6);
    for (let y = oy + 34; y < oy + GH - 10; y++) put(side < 0 ? x0 : x0 + 17, y, rampAt(DUNGEON, side < 0 ? 6 : 2), side < 0 ? -0.8 : 0.8, 0);
  }
  // the arch: wedge stones round the crown, a keystone with the tree in gold
  for (let y = oy; y < spring + 2; y++) for (let x = ox + 14; x < ox + GW - 14; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - spring, d = Math.hypot(dx, dy);
    if (d < R || d > R + 14 || dy > 1) continue; const a = Math.atan2(dy, dx), seg = Math.floor((a + Math.PI) / (Math.PI / 9)), edge = Math.abs(((a + Math.PI) / (Math.PI / 9)) % 1) < 0.08 || d > R + 13;
    put(x, y, rampAt(DUNGEON, edge ? 2 : 4 + (hash2(seg, 1, 7) < 0.4 ? 1 : 0) + (d < R + 2 ? -1 : 0)), dx / (R + 14) * 0.7, dy / (R + 14) * 0.7); }
  slab(cx - 8, oy - 2, 16, 18, DUNGEON, 6, { tex: 0.05 }); orb(cx, oy + 7, 5, 6, GOLD, 2); slab(cx - 1, oy + 7, 2, 6, GOLD, 3); for (const d of [-3, 3]) put(cx + d, oy + 4, rampAt(GOLD, 3));
  // moss on the capitals
  moss(ox - 2, ox + 20, oy + 30, 3, 3); moss(ox + GW - 20, ox + GW + 2, oy + 30, 5, 3);
}
/** the portcullis: round iron bars, riveted cross bands, spiked feet, a little rust */
function portcullis(ox, oy) {
  const PW = 68, PH = 116;
  for (let x = ox + 1; x < ox + PW - 1; x += 9) for (let y = oy; y < oy + PH; y++) { const tip = y > oy + PH - 7, w = tip ? Math.max(0, 3 - Math.floor((y - (oy + PH - 7)) / 2)) : 3;
    for (let q = 0; q < w; q++) put(x + q + (3 - w) / 2, y, rampAt(IRON, q === 0 ? 3 : q === 1 ? 2 : 1) , q === 0 ? -0.7 : q === 2 ? 0.7 : 0, 0); if (!tip && hash2(x, y, 11) < 0.05) put(x + 1, y, rampAt(BRONZE, 1)); }
  for (const by of [6, 40, 74, 100]) { slab(ox, oy + by, PW, 5, IRON, 2, { grain: 'v', pitch: 9 }); for (let x = ox + 2; x < ox + PW; x += 9) put(x, oy + by + 2, rampAt(IRON, 4)); }
}
const stages = [{ name: 'boards', paint(/** @type {any} */ ctx) {
  pb = ctx.layers[L.play]; pb.brush({ z: Z.PROP, occ: 0 });
  if (PART === 'water') { waterWall(); let i = 0; for (const wet of [0, 1]) for (let m = 1; m < 16; m++, i++) pipeTile(324 + (i % 5) * 31, 2 + Math.floor(i / 5) * 29, m, wet); }
  else if (PART === 'offerings') { offeringsBack(); for (let k = 0; k < 6; k++) offering(4 + k * 26, 214, k); }
  else if (PART === 'balance') { balanceBack(); beam(4, 214); pan(240, 214); [2, 3, 5, 7, 8, 11].forEach((w, k) => weight(4 + k * 30, 232, w)); }  // weights: cells 30 wide, foot at y 260
  else if (PART === 'gate') { gateArch(4, 214); portcullis(120, 218); }
  else if (PART === 'gears') { gearsBack(); for (let f = 0; f < 6; f++) { gear(4 + f * 34, 214, f * (Math.PI * 2 / 10) / 6, false); gear(4 + f * 34, 250, f * (Math.PI * 2 / 10) / 6, true); } }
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
