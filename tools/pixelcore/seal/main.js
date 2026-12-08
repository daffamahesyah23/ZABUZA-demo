// @ts-check
// ZABUZA Chapter II — the root seal on the Heartwood gate (Arunika Abandoned District).
// ?part=lit (default): the woven root lattice that fills the arch, with the carved lock stone at its heart (cell 132 × 168,
//   whose origin is world (816, 136) of the district painting), and Harun's key.
// ?part=fx: the lock's light, 30 cells of 64 × 64 on black (idle pulse 0–7, unlocking 8–19, burst 20–29), centre (32, 32).
// tools/pixelcore/seal/cut.py masks the lattice with the painting's own opening, so the hanging ivy stays in front.
import plan from './plan.json' with { type: 'json' };
import { createApp, setFrame, withUrlEnv, bakeScene, blockoutScene, buildPalette, registerPalette, rampFrom, rampAt, hash2, Z } from './engine/pixelcore.js';
const PART = new URLSearchParams(location.search).get('part') || 'lit';
const [W, H] = plan.size; setFrame(W, H);
const B = blockoutScene(plan, { view: [W, H] });
for (const l of B.stack.layers) l.parallax = 1;
const L = B.layerOf;
const r = (/** @type {number[]} */ a, n = 6) => rampFrom(a, n);
const BARK = r([0x1a120c, 0x36261a, 0x56402c, 0x7a5e40, 0x9c805c]), DEAD = r([0x1c1814, 0x342c24, 0x4e4436, 0x6c604c]),
  MOSS = r([0x16220f, 0x2a4020, 0x44622f, 0x688a44], 5), LEAF = r([0x1a2c14, 0x2c4c22, 0x4a7434, 0x76a050], 5),
  STONE = r([0x22262a, 0x3c4244, 0x5c6260, 0x80867e, 0xa8ac9c]), GOLD = r([0x2e200c, 0x6e5222, 0xa8843e, 0xd8b870, 0xf6e6b0], 6),
  GEM = r([0x0c2418, 0x1e5a3a, 0x48a06a, 0xa8e8b0], 4);
const GLOW = rampFrom([0x000000, 0x08140c, 0x163020, 0x2c5a34, 0x5a9446, 0xa8cc6a, 0xe4f0b0, 0xfffbe8], 30);
const AMBER = rampFrom([0x000000, 0x1e1206, 0x4a3010, 0x8a6020, 0xd8b060, 0xfff0c8], 18);
if (PART === 'fx') registerPalette('fx', buildPalette({ colors: [...AMBER, ...GLOW] }));
else registerPalette('plan', buildPalette({ colors: [BARK, DEAD, MOSS, LEAF, STONE, GOLD, GEM].flat() }));
const ENV = PART === 'fx' ? { palette: 'fx', sky: { top: [0, 0, 0], bottom: [0, 0, 0] }, ambient: { near: [0, 0, 0], far: [0, 0, 0] },
  sun: { intensity: 0 }, gi: { sky: [0, 0, 0], emissiveGain: 0 }, dark: 0, darkFar: 0, emissiveGain: 0.9, litClamp: 0.6,
  bloom: { threshold: 1, intensity: 0, radius: 1, halo: 0 }, toe: [0, 0, 0, 1] }
  : withUrlEnv(B.stack.apply({ ...B.env, palette: 'plan', bloom: { halo: 0 }, lights: { dither: 0 } }));

let pb = /** @type {any} */ (null), OX = 0, OY = 0;
const clampN = (/** @type {number} */ v) => Math.max(-0.95, Math.min(0.95, v));
/** one lit px in the current cell; z nearer (smaller) wins over whatever is already there */
function px(x, y, c, nx = 0, ny = 0, z = Z.PROP) { pb.brush({ z, nx: clampN(nx), ny: clampN(ny) }).put(OX + Math.round(x), OY + Math.round(y), c); }

// ---- the lattice -------------------------------------------------------------------------------------------
// A root is a curve through control points, drawn as a tube: the normal turns across its width, bark grain runs along
// it, and its depth swings a little along its length so two roots that cross pass over and under one another.
function curve(/** @type {number[][]} */ pts, step = 0.5) {
  const out = []; const P = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2), len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(2, Math.ceil(len / step));
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); }
  }
  out.push(pts[pts.length - 1]); let u = 0;
  return out.map((p, i) => { if (i) u += Math.hypot(p[0] - out[i - 1][0], p[1] - out[i - 1][1]); return [p[0], p[1], u]; });
}
/** w0 → w1 is the width from start to end; o.weave sets the over/under period; o.ramp, o.body the bark */
function root(/** @type {number[][]} */ pts, w0, w1, o = {}) {
  const S = curve(pts), total = S[S.length - 1][2], ramp = o.ramp || BARK, body = o.body ?? 2, seed = o.seed || 1;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of S) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const pad = Math.ceil(Math.max(w0, w1) / 2) + 1;
  for (let y = Math.floor(y0 - pad); y <= Math.ceil(y1 + pad); y++) for (let x = Math.floor(x0 - pad); x <= Math.ceil(x1 + pad); x++) {
    let best = 1e9, bi = 0; for (let i = 0; i < S.length; i += 1) { const d = (S[i][0] - x - 0.5) ** 2 + (S[i][1] - y - 0.5) ** 2; if (d < best) { best = d; bi = i; } }
    const s = S[bi], u = s[2], k = u / total, half = (w0 + (w1 - w0) * k) / 2; if (half < 0.5) continue;
    const d = Math.sqrt(best); if (d > half) continue;
    const a = S[Math.min(S.length - 1, bi + 1)], b = S[Math.max(0, bi - 1)], tx = a[0] - b[0], ty = a[1] - b[1], tl = Math.hypot(tx, ty) || 1;
    const nxp = -ty / tl, nyp = tx / tl, side = ((x + 0.5 - s[0]) * nxp + (y + 0.5 - s[1]) * nyp) / half;
    // bark: long grain cells along the root, a few deep furrows, the rim one step down
    const grain = hash2(Math.floor(u / 4) + seed * 31, Math.floor((side + 1) * 2.2), 5), furrow = hash2(Math.floor(u / 2), Math.round(side * 3) + seed, 9) < 0.12;
    let tone = body + (grain < 0.25 ? -1 : grain > 0.85 ? 1 : 0) - (furrow ? 1 : 0) - (Math.abs(side) > 0.78 ? 1 : 0);
    const z = (o.z ?? 0.46) + (o.weave ? 0.012 * Math.sin(u / o.weave * Math.PI + (o.phase || 0)) : 0) - 0.004 * (1 - Math.abs(side));
    px(x, y, rampAt(ramp, Math.max(0, tone)), nxp * side * 0.95, nyp * side * 0.95 - 0.12, z);
    // moss rides the top of the root, in patches that follow its length
    if (o.moss !== false && side * Math.sign(nyp || 1) < -0.25 && hash2(Math.floor(u / 7) + seed, 3, 4) < 0.45 && hash2(x, y, 6) < 0.8)
      px(x, y, rampAt(MOSS, 2 + (hash2(x, y, 2) < 0.3 ? 1 : 0)), nxp * side * 0.7, -0.6, z - 0.002);
    // thorns on the outer side every few px
    if (o.thorns && Math.abs(side) > 0.9 && Math.floor(u) % 9 === 0) {
      const dir = Math.sign(side), tx2 = Math.round(nxp * dir), ty2 = Math.round(nyp * dir);
      px(x + tx2, y + ty2, rampAt(ramp, 1), nxp * dir, nyp * dir, z); px(x + 2 * tx2, y + 2 * ty2, rampAt(ramp, 3), nxp * dir, nyp * dir, z);
    }
  }
}
function leaf(x, y, flip, z = 0.44) { const pts = flip ? [[0, 0], [-1, 0], [-1, -1], [-2, -1]] : [[0, 0], [1, 0], [1, -1], [2, -1]];
  pts.forEach(([dx, dy], i) => px(x + dx, y + dy, rampAt(LEAF, i < 2 ? 2 : 3), flip ? -0.4 : 0.4, -0.5, z)); }

/** the carved lock stone: a rune band, an inner ring and a bronze plate with the keyhole */
function lockStone(cx, cy) {
  const R = 22;
  for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
    const d = Math.hypot(x + 0.5, y + 0.5); if (d > R) continue;
    const nx = (x + 0.5) / R, ny = (y + 0.5) / R, dome = d > R - 2.5 ? 0.85 : 0.35;
    let tone = 2 + (hash2(x + 40, y, 3) < 0.18 ? -1 : 0) + (hash2(x >> 1, y >> 1, 7) > 0.9 ? 1 : 0), fx = nx * dome, fy = ny * dome - 0.1;
    if (d > R - 1.2) tone = 1;
    // the rune band between two carved rings, its grooves facing in
    if (Math.abs(d - 18) < 0.8 || Math.abs(d - 10.5) < 0.7) { tone = 0; fx = -nx * 0.6; fy = -ny * 0.6; }
    const a = Math.atan2(y + 0.5, x + 0.5), q = Math.round(a / (Math.PI / 6)), m = (q + 12) % 12, off = a - q * Math.PI / 6;
    if (d > 11.8 && d < 17) { const t = (d - 11.8) / 5.2, mark = [[0.2, 0.8], [0.5, 0.5], [0.15, 0.35]][m % 3];
      if (Math.abs(off) * 12.5 < (t > mark[0] && t < mark[1] ? 1.3 : 0.45) && hash2(m, Math.round(t * 4), 2) < 0.92) { tone = 0; fx = -nx * 0.4; fy = -ny * 0.4; } }
    px(cx + x, cy + y, rampAt(STONE, Math.max(0, tone)), fx, fy, 0.43);
  }
  // bronze lock plate: a small boss with four rivets, the keyhole cut through it
  for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > 6.2) continue;
    let tone = d > 5.2 ? 1 : 3 - (hash2(x, y, 4) < 0.2 ? 1 : 0); px(cx + x, cy + y, rampAt(GOLD, tone), (x + 0.5) / 7, (y + 0.5) / 7 - 0.1, 0.42); }
  for (const [x, y] of [[-4, -4], [3, -4], [-4, 3], [3, 3]]) px(cx + x, cy + y, rampAt(GOLD, 4), -0.3, -0.5, 0.415);
  for (let y = -3; y <= 3; y++) for (let x = -2; x <= 1; x++) { const hole = (Math.hypot(x + 0.5, y + 1.5) < 1.7) || (y >= 0 && y <= 3 && x >= -1 && x <= 0); if (hole) px(cx + x, cy + y, rampAt(STONE, 0), 0, 0, 0.41); }
}

function lattice() {
  OX = 0; OY = 0; const cx = 64, cy = 84;
  // two old trunks climb the jambs and lean in over the crown
  root([[10, 168], [8, 130], [12, 92], [20, 52], [40, 22], [62, 10]], 15, 7, { seed: 1, z: 0.47, thorns: true });
  root([[122, 168], [124, 128], [118, 86], [108, 46], [86, 18], [66, 8]], 15, 7, { seed: 2, z: 0.47, thorns: true });
  // the woven diamond: three roots each way, swinging over and under one another
  const A = [[[0, 150], [30, 118], [62, 80], [96, 40], [130, 6]], [[2, 108], [26, 86], [50, 60], [76, 30], [100, 2]], [[30, 168], [60, 134], [88, 104], [112, 76], [132, 54]]];
  const Bb = [[[132, 150], [100, 118], [66, 82], [34, 44], [4, 8]], [[130, 108], [104, 84], [80, 58], [52, 28], [28, 0]], [[100, 168], [72, 136], [44, 104], [20, 78], [0, 56]]];
  A.forEach((p, i) => root(p, 10 - i, 7 - i, { seed: 10 + i, weave: 13, phase: i * 1.3, thorns: i !== 1 }));
  Bb.forEach((p, i) => root(p, 10 - i, 7 - i, { seed: 20 + i, weave: 13, phase: Math.PI + i * 1.3, thorns: i === 1 }));
  // a finer second weave between the big roots, so nothing larger than a hand could pass
  const A2 = [[[0, 128], [34, 100], [64, 64], [96, 22], [116, 0]], [[50, 168], [80, 130], [108, 98], [132, 76]]];
  const B2 = [[[132, 128], [98, 100], [64, 66], [34, 26], [14, 0]], [[82, 168], [52, 130], [24, 98], [0, 78]]];
  A2.forEach((p, i) => root(p, 4, 3, { seed: 70 + i, weave: 9, phase: 0.6 + i, z: 0.465 }));
  B2.forEach((p, i) => root(p, 4, 3, { seed: 80 + i, weave: 9, phase: 2.2 + i, z: 0.465 }));
  // a low bar of roots across the threshold, and tendrils that curl off the weave
  root([[0, 158], [36, 150], [70, 156], [100, 148], [132, 156]], 8, 8, { seed: 30, z: 0.45, weave: 18 });
  const T = [[[30, 40], [22, 34], [20, 26], [26, 22]], [[98, 36], [108, 30], [110, 22], [104, 18]], [[16, 120], [8, 112], [10, 104]], [[114, 116], [122, 110], [118, 102]],
    [[50, 120], [44, 128], [46, 136], [52, 136]], [[84, 60], [92, 54], [96, 58]]];
  T.forEach((p, i) => root(p, 3, 1, { seed: 40 + i, z: 0.44, moss: false }));
  for (const [x, y, f] of [[25, 22, 0], [104, 18, 1], [10, 104, 0], [118, 102, 1], [52, 136, 1], [96, 58, 0], [40, 70, 1], [90, 112, 0], [60, 30, 0], [70, 140, 1]]) leaf(x, y, f);
  // roots grip the stone: it sits nearest, bound by two short straps
  lockStone(cx, cy);
  root([[cx - 30, cy - 10], [cx - 20, cy - 20], [cx - 6, cy - 24], [cx + 6, cy - 24]], 6, 3, { seed: 50, z: 0.425, moss: false });
  root([[cx + 30, cy + 12], [cx + 20, cy + 20], [cx + 6, cy + 24], [cx - 6, cy + 24]], 6, 3, { seed: 51, z: 0.425, moss: false });
}
/** Harun's key, pointing right: an open bow with a green stone, a long shaft, two teeth */
function key() {
  OX = 300; OY = 12;
  for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.hypot(x, y); if (d > 4.3 || d < 2.2) continue; px(x, y, rampAt(GOLD, d > 3.6 ? 2 : 3), x / 5, y / 5 - 0.1, 0.42); }
  px(0, 0, rampAt(GEM, 3), -0.3, -0.4, 0.41); px(1, 0, rampAt(GEM, 2), 0.3, -0.2, 0.41); px(0, 1, rampAt(GEM, 1), 0, 0.4, 0.41); px(1, 1, rampAt(GEM, 1), 0.3, 0.4, 0.41);
  for (let x = 5; x <= 17; x++) { px(x, -1, rampAt(GOLD, 3), 0, -0.6, 0.42); px(x, 0, rampAt(GOLD, 2), 0, 0.5, 0.42); }
  for (const [x, y] of [[13, 1], [13, 2], [14, 2], [16, 1], [16, 2], [16, 3], [17, 1]]) px(x, y, rampAt(GOLD, 2), 0.3, 0.4, 0.42);
  px(5, -2, rampAt(GOLD, 4), 0, -0.8, 0.41); px(5, 1, rampAt(GOLD, 1), 0, 0.8, 0.42);
}

// ---- the lock's light (part=fx) ----------------------------------------------------------------------------
/** one glowing px; s the tone 0 … 1 (deep green → white), e its strength 0 … 1, amber for the bronze and the burst */
function glow(x, y, s, e, amber = false) { if (e <= 0.03) return; const ramp = amber ? AMBER : GLOW, n = ramp.length - 1;
  pb.brush({ z: Z.PROP, occ: 0, nx: 0, ny: 0, emis: Math.round(40 + 200 * Math.min(1, e)) }).put(OX + Math.round(x), OY + Math.round(y), rampAt(ramp, Math.round(n * 0.35 + n * 0.62 * Math.max(0, Math.min(1, s))))); }
const RUNES = [[0.2, 0.8], [0.5, 0.5], [0.15, 0.35]];
/** the twelve rune marks of the band, each lit to its own strength e(m) */
function runes(e, s = 0.6) {
  for (let y = -19; y <= 19; y++) for (let x = -19; x <= 19; x++) {
    const d = Math.hypot(x + 0.5, y + 0.5), a = Math.atan2(y + 0.5, x + 0.5), q = Math.round(a / (Math.PI / 6)), m = (q + 12) % 12, off = a - q * Math.PI / 6;
    const ring = Math.abs(d - 18) < 0.8 || Math.abs(d - 10.5) < 0.7;
    if (ring) glow(32 + x, 32 + y, s * 0.8, e(-1) * 0.7);
    if (d > 11.8 && d < 17) { const t = (d - 11.8) / 5.2, mk = RUNES[m % 3]; if (Math.abs(off) * 12.5 < (t > mk[0] && t < mk[1] ? 1.3 : 0.45)) glow(32 + x, 32 + y, s, e(m)); }
  }
}
function keyhole(e) { for (let y = -3; y <= 3; y++) for (let x = -2; x <= 1; x++) { const hole = (Math.hypot(x + 0.5, y + 1.5) < 1.7) || (y >= 0 && y <= 3 && x >= -1 && x <= 0); if (hole) glow(32 + x, 32 + y, 0.95, e); } }
function fxCell(i) {
  OX = (i % 7) * 64; OY = Math.floor(i / 7) * 64;
  if (i < 8) { // idle: the runes breathe and a brighter wave walks round the band once per loop
    const ph = i / 8; runes((m) => m < 0 ? 0.32 : 0.28 + 0.55 * Math.max(0, Math.cos(((m / 12 - ph) * Math.PI * 2))) ** 3, 0.5); keyhole(0.25 + 0.15 * Math.sin(ph * Math.PI * 2)); return; }
  if (i < 20) { const k = (i - 8) / 11; // unlocking: the key turns, the runes kindle clockwise from the top, the ring closes, cracks run out
    keyhole(0.5 + 0.5 * k);
    runes((m) => { if (m < 0) return Math.min(1, k * 1.5); const order = (m + 3) % 12 / 12; return order < k * 1.25 ? 0.95 : 0.3; }, 0.55 + 0.45 * k);
    if (k > 0.6) { const c = (k - 0.6) / 0.4;
      for (let n = 0; n < 7; n++) { let x = 0, y = 0, a = n / 7 * Math.PI * 2 + 0.4; const len = 6 + c * 14;
        for (let s = 0; s < len; s++) { a += (hash2(n, s, 3) - 0.5) * 0.9; x += Math.cos(a); y += Math.sin(a); if (Math.hypot(x, y) > 21.5) break; glow(32 + x, 32 + y, 0.9, 0.6 + 0.4 * c); } } }
    return; }
  const k = (i - 20) / 9; // burst: a ring leaves the stone, shards fly and fall, motes drift up
  const R = 21 + k * 10, th = Math.max(1, 3 - k * 2.5);
  for (let y = -31; y <= 31; y++) for (let x = -31; x <= 31; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (Math.abs(d - R) < th && hash2(x, y + i, 5) > k * 0.5) glow(32 + x, 32 + y, 1 - k * 0.6, (1 - k) * 0.9); }
  if (k < 0.25) for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) { const d = Math.hypot(x, y); if (d < 8 * (1 - k * 4) && hash2(x, y, i) < 0.85) glow(32 + x, 32 + y, 1, (1 - k * 4) * (1 - d / 9)); }
  for (let n = 0; n < 16; n++) { const a = n / 16 * Math.PI * 2 + hash2(n, 1, 1), v = 10 + hash2(n, 2, 1) * 16, t = k * 1.2;
    const x = Math.cos(a) * v * t, y = Math.sin(a) * v * t + 14 * t * t; if (Math.abs(x) > 30 || Math.abs(y) > 30) continue;
    glow(32 + x, 32 + y, 0.85, (1 - k) * 0.9, n % 3 === 0 && k < 0.5); if (n % 2) glow(33 + x, 32 + y, 0.5, (1 - k) * 0.6); }
  for (let n = 0; n < 10; n++) { const x = (hash2(n, 7, 3) - 0.5) * 40, y = 10 - k * (18 + hash2(n, 8, 3) * 14); if (hash2(n, 9, 2) < k * 0.6) continue; glow(32 + x, 32 + y, 0.8, (1 - k) * 0.7); }
}

const stages = [{ name: 'seal', paint(/** @type {any} */ ctx) {
  pb = ctx.layers[L.play];
  if (PART === 'fx') for (let i = 0; i < 30; i++) fxCell(i);
  else { pb.brush({ z: Z.PROP, occ: 0 }); lattice(); key(); }
  pb.brush({ nx: 0, ny: 0, emis: 0 });
} }];
const scene = (/** @type {any} */ app) => ({ camera: { x: 0, y: 0 }, enter() {
  const baked = bakeScene({ layers: B.stack.layers, stages, view: [W, H], size: [W, H], seed: 7 });
  app.renderer.setEnvironment(ENV); app.renderer.preloadPalette(PART === 'fx' ? 'fx' : 'plan'); app.setLayers(baked); }, render() {},
  boxes: () => [{ name: 'lattice', x: 0, y: 0, w: 132, h: 168 }, { name: 'key', x: 294, y: 6, w: 26, h: 12 }] });
const app = await createApp({ canvas: /** @type {HTMLCanvasElement} */ (document.getElementById('view')), width: W, height: H, seed: 7, rendererOptions: { depth: B.stack.depth }, scenes: { main: scene }, initial: 'main' });
app.start();
