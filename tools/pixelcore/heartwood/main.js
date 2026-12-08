// @ts-check
// Heartwood — the halls under the great tree, for ZABUZA Chapter II. One scene, four halls (?room=hollow|shrine|scales|
// works), each a strip as wide as its map and 360 tall, drawn 1:1 by the game (foot line G). The layout comes from
// rooms.json (rooms.py: x values matched to the objectives), the palette, planes and lamps from plan-<room>.json.
// The frame is 480 × 360 (software WebGL cannot light a whole strip at once); ../stitch.sh captures tiles across it.
// Every layer has parallax 1 so the tiles meet.
//
// A dungeon: dressed stone in courses, a carved frieze, square pillars with torches, arches into a darker hall behind,
// the tree's roots breaking through ceiling and walls, teal crystals at the wall foot, worn flags on the floor.
import layout from './rooms.json' with { type: 'json' };
import hollow from './plan-hollow.json' with { type: 'json' };
import shrine from './plan-shrine.json' with { type: 'json' };
import scales from './plan-scales.json' with { type: 'json' };
import works from './plan-works.json' with { type: 'json' };
import chamber from './plan-chamber.json' with { type: 'json' };
import { createApp, setFrame, withUrlEnv, bakeScene, blockoutScene, buildPalette, registerPalette, hexToLinear,
  rampAt, hash2, Z } from './engine/pixelcore.js';

const ROOM = new URLSearchParams(globalThis.location?.search ?? '').get('room') || 'hollow';
const plan = /** @type {any} */ ({ hollow, shrine, scales, works, chamber })[ROOM];
const R0 = layout.rooms[ROOM], G = layout.G, H = 360, W = R0.width, [VW] = plan.size;
setFrame(VW, H);
const B = blockoutScene(plan, { view: [VW, H] });
for (const l of B.stack.layers) l.parallax = 1;
registerPalette('plan', buildPalette({ colors: B.colors }));
const ENV = withUrlEnv(B.stack.apply({ ...B.env, palette: 'plan', bloom: { halo: 0, threshold: 0.86, intensity: 0.8, radius: 4 }, lights: { dither: 0.02, falloff: 0.7, cutoff: 3, fade: 0.9, wobble: 0.5, pool: { dither: 0.02, wobble: 0.5, levels: 0 } } }));
const LAMPS = Number(new URLSearchParams(globalThis.location?.search ?? '').get('lamps') ?? 99);
const KIND = new URLSearchParams(globalThis.location?.search ?? '').get('kind') || 'plain';   // 'plain' pools: point lights march occluders, too slow for software WebGL
const LIGHTS = B.lamps.slice(0, LAMPS).map((l, i) => ({ name: `lamp${i + 1}`, ...l, color: hexToLinear(l.color), kind: KIND, intensity: l.radius > 80 ? 1.35 : 0.6 }));
const R = (/** @type {string} */ id) => /** @type {number[]} */ (plan.palette.ramps[plan.shapes.find((/** @type {any} */ s) => s.id === id).material.ramp]);
const VOID = R('void'), DEEP = R('deep'), WALL = R('wall'), TOP = R('walltop'), FLOOR = R('floor'), ROOT = R('root'), MOSS = R('moss'),
  CARVE = R('carve'), RUBBLE = R('rubble'), BRONZE = R('bronze'), IRON = R('iron'), GOLD = R('gold'), FLAME = R('flame0'), CRYS = R('crystal0'), CORE = plan.shapes.some((/** @type {any} */ s) => s.id === 'core') ? R('core') : FLAME;
const L = B.layerOf, SEED = 23;
const h = (/** @type {number} */ a, /** @type {number} */ b, s = 0) => hash2(a | 0, b | 0, SEED + s);
const clampN = (/** @type {number} */ v) => Math.max(-1, Math.min(1, v));

/** one px with a normal; out of the layer is dropped */
function put(/** @type {any} */ pb, /** @type {number} */ x, /** @type {number} */ y, /** @type {number[]} */ ramp, /** @type {number} */ step, nx = 0, ny = 0) {
  x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= pb.w || y >= pb.h) return;
  pb.brush({ nx: clampN(nx), ny: clampN(ny) }).put(x, y, rampAt(ramp, Math.max(0, Math.min(ramp.length - 1, Math.round(step)))));
}
/** is this px inside one of the hall's arches (a void into the deeper hall)? */
const ARCH_TOP = 120;
function inArch(/** @type {number} */ x, /** @type {number} */ y) {
  for (const [ax, aw] of R0.arches) { const dx = (x - ax) / (aw / 2); if (Math.abs(dx) >= 1 || y >= G) continue; const crown = ARCH_TOP + 26 - 26 * Math.sqrt(1 - dx * dx); if (y > crown) return true; }
  return false;
}
/** a tube along a path of [x, y, r] points: a root, a chain link, a pipe. The normal turns across it; grain runs along it */
function tube(/** @type {any} */ pb, /** @type {number[][]} */ pts, /** @type {number[]} */ ramp, o = {}) {
  const body = o.body ?? 2, grain = o.grain ?? true, ts = (o.seed ?? 0) * 13 + 100;
  let len = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0, r0] = pts[i], [x1, y1, r1] = pts[i + 1], seg = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(seg * 2));
    for (let k = 0; k < n; k++) {
      const t = k / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, r = r0 + (r1 - r0) * t, tx = (x1 - x0) / seg, ty = (y1 - y0) / seg, px = -ty, py = tx;
      len += seg / n;
      for (let q = -r; q <= r; q += 0.5) {
        const u = q / Math.max(0.5, r), nx = px * u, ny = py * u, ridge = grain && h(Math.floor((len + ts) / 5), Math.round(q * 1.5) + 40, ts) < 0.22;
        const step = body + (u < -0.55 ? 1 : 0) - (u > 0.6 ? 1 : 0) - (ridge ? 1 : 0) + (grain && h(Math.floor((len + ts * 3) / 11), 3, ts + 1) < 0.12 ? 1 : 0);
        put(pb, x + px * q, y + py * q, ramp, step, nx * 0.9, ny * 0.9 - 0.15);
      }
    }
  }
}
/** a living root along a path of [x, y, r] points: the girth swells and pinches, bark plates split by long fissures
 *  that spiral slowly round it, knots where a rootlet died, moss on the upper side, a rough silhouette. The normal
 *  turns across it (round in section), so the torches model it; albedo holds only the bark's own pattern. */
function root(/** @type {any} */ pb, /** @type {number[][]} */ pts, s = 0, o = {}) {
  const twist = o.twist ?? 0.05, mossy = o.moss ?? 0.5, dim = o.dim ?? 0, knots = [];
  let total = 0; for (let i = 0; i < pts.length - 1; i++) total += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  for (let at = 60 + h(s, 90, 80) * 80; at < total - 30; at += 140 + h(s, at, 81) * 160) knots.push(at);
  const noise = (/** @type {number} */ v, /** @type {number} */ k) => { const i = Math.floor(v), f = v - i, a = h(i, k, 82 + s), b = h(i + 1, k, 82 + s); return a + (b - a) * f * f * (3 - 2 * f); };
  let len = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0, r0] = pts[i], [x1, y1, r1] = pts[i + 1], seg = Math.hypot(x1 - x0, y1 - y0) || 1, n = Math.max(1, Math.ceil(seg * 2));
    const tx = (x1 - x0) / seg, ty = (y1 - y0) / seg; let px = -ty, py = tx; if (py > 0 || (py === 0 && px > 0)) { px = -px; py = -py; }  // u < 0: the upper side
    for (let k = 0; k < n; k++) {
      const t = k / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; len += seg / n;
      const knot = knots.find((a) => Math.abs(len - a) < 7), base = r0 + (r1 - r0) * t;
      const r = Math.max(0.6, base * (0.86 + 0.26 * noise(len / 26, 1) + 0.08 * noise(len / 6, 2)) + (knot !== undefined ? 2.2 * Math.cos((len - knot) / 7 * Math.PI / 2) : 0));
      for (let q = -r - 0.5; q <= r + 0.5; q += 0.5) {
        const side = q < 0 ? 0 : 1, rough = h(Math.floor(len / 2), side, 83 + s) < 0.25 ? 0.6 : 0;
        if (Math.abs(q) > r - 0.5 + rough) continue;
        const u = q / r, wrap = Math.asin(Math.max(-1, Math.min(1, u))) / Math.PI * r * 3.1 + len * twist;  // around-the-girth coordinate
        const wl = wrap + Math.sin(len / 23 + h(s, 7, 95) * 6) * 1.6, lane = Math.floor(wl / 2.2), lf = wl / 2.2 - lane, plate = Math.floor((len + h(lane, 3, 84 + s) * 90) / (26 + h(lane, 4, 85 + s) * 56));
        const fissure = r > 2.2 && h(lane, plate, 86 + s) < 0.5 && lf < 0.26, lip = r > 2.2 && !fissure && lf > 0.78 && h(lane + 1, Math.floor((len + h(lane + 1, 3, 84 + s) * 90) / (26 + h(lane + 1, 4, 85 + s) * 56)), 86 + s) < 0.5;
        const strand = h(lane, Math.floor((len + lane * 31) / 70), 96 + s), tone = (o.tone ?? 0) + (strand < 0.25 ? -1 : strand > 0.8 ? 1 : 0);  // long light and dark fibres, as in old wood
        let step = (u < -0.55 ? 3 : u < 0.25 ? 2 : u < 0.75 ? 1 : 0) + (fissure ? 0 : tone) - (fissure ? (u > 0.25 ? 1 : 2) : 0) + (lip && u < 0.75 ? 1 : 0);
        let ramp = ROOT;
        if (knot !== undefined && r > 3) { const d = Math.hypot((len - knot) / 1.2, q); if (d < r * 0.6) { const ring = Math.abs(d - r * 0.38) < 0.8; step = ring ? 1 : 2 + (u < 0 ? 1 : 0); } }
        if (mossy > 0 && u < -0.62 && noise(len / 9, 5) < 0.3 * mossy + 0.1 && h(Math.floor(len), Math.round(q * 2), 87 + s) < 0.7) { ramp = MOSS; step = 2 + (u < -0.85 ? 1 : 0); }
        const ny = Math.sqrt(Math.max(0, 1 - u * u));
        put(pb, x + px * q, y + py * q, ramp, step - dim, px * u * 0.9, py * u * 0.9 - 0.12 * ny);
      }
    }
  }
}
/** a root that forks: the trunk path, then children from it that taper toward the floor, and hair rootlets below */
function rootTree(/** @type {any} */ pb, /** @type {number[][]} */ pts, s, o = {}) {
  const kids = o.kids ?? 2, hair = o.hair ?? 6;
  for (let k = 0; k < kids; k++) {
    const at = Math.min(pts.length - 2, 1 + Math.floor(h(s, 60 + k, 88) * (pts.length - 2))), [x, y, r] = pts[at];
    if (r < 3) continue;
    const dir = h(s, 70 + k, 89) < 0.5 ? -1 : 1, len = 30 + h(s, 75 + k, 90) * 70;
    root(pb, wander(x, y + r * 0.3, x + dir * (14 + h(s, 77 + k, 91) * 30), y + len, r * 0.55, 1, s * 7 + k, 6), s * 7 + k + 300, { moss: 0.2, twist: 0.08 });
  }
  for (let k = 0; k < hair; k++) {
    const at = 1 + Math.floor(h(s, 100 + k, 92) * (pts.length - 2)), [x, y, r] = pts[at], len = 6 + h(s, 110 + k, 93) * 22, sx = x + (h(s, 120 + k, 94) - 0.5) * 10;
    for (let i = 0; i < len; i++) { const xx = sx + Math.sin(i * 0.35 + k) * 1.2 * (i / len); put(pb, xx, y + r * 0.6 + i, ROOT, i < 2 ? 1 : 2 - (i > len * 0.6 ? 1 : 0), 0.3, 0.2); }
  }
  root(pb, pts, s, o);
}
/** a wandering path: from (x0, y0) toward (x1, y1) with a lazy sway, radius r0 → r1 */
function wander(/** @type {number} */ x0, /** @type {number} */ y0, /** @type {number} */ x1, /** @type {number} */ y1, /** @type {number} */ r0, /** @type {number} */ r1, /** @type {number} */ s, sway = 12) {
  const pts = [], n = Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0) / 14));
  for (let i = 0; i <= n; i++) { const t = i / n, w = Math.sin(t * Math.PI * (1.3 + h(s, 1) * 1.4) + h(s, 2) * 6) * sway * Math.sin(t * Math.PI);
    const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy) || 1; pts.push([x0 + dx * t - dy / d * w, y0 + dy * t + dx / d * w, r0 + (r1 - r0) * t]); }
  return pts;
}

const stages = [
  // ---- the dark behind everything: raw rock in long strata, almost black.
  { name: 'void', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.bg2]; pb.brush({ z: B.stack.planes[1].z, occ: 0 });
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) put(pb, x, y, VOID, 2 + (h(x >> 4, y >> 2, 1) < 0.2 ? 1 : 0) - (h(x >> 3, y >> 3, 2) < 0.15 ? 1 : 0), 0, -0.2);
  } },
  // ---- the deeper hall seen through the arches: a row of far pillars, a lower vault, a lit floor line.
  { name: 'deep', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.bg1]; pb.brush({ z: B.stack.planes[0].z, occ: 0 });
    for (let x = 0; x < W; x++) {
      const bay = ((x % 64) + 64) % 64, pillar = bay < 12, vault = 150 + Math.round(14 * Math.sqrt(Math.max(0, 1 - ((bay - 38) / 26) ** 2)));
      for (let y = 120; y < G + 2; y++) {
        if (pillar && y > 136) { put(pb, x, y, DEEP, bay < 3 ? 3 : bay > 9 ? 1 : 2, bay < 3 ? -0.6 : bay > 9 ? 0.6 : 0, 0); continue; }
        if (y < vault) { put(pb, x, y, DEEP, 1 + (y > vault - 3 ? 1 : 0), 0, 0.5); continue; }
        if (y > G - 10) { put(pb, x, y, DEEP, y < G - 8 ? 3 : 2, 0, -0.9); continue; }
        const course = Math.floor((y - 150) / 10), off = (course % 2) * 9, joint = (y - 150) % 10 === 9 || ((x + off) % 18) === 0;
        put(pb, x, y, DEEP, joint ? 0 : 1 + (h((x + off) / 18, course, 3) < 0.25 ? 1 : 0), 0, -0.1);
      }
    }
  } },
  // ---- the wall: dressed blocks in courses, chiselled edges, a frieze, a plinth; arches cut through to the deep hall.
  { name: 'wall', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.play]; pb.brush({ z: Z.WALL, occ: 0 });
    // long cracks that wander down across several courses
    const CR = new Set(); for (let i = 0; i < W / 110; i++) { let cx = h(i, 1, 37) * W, cy = 84 + h(i, 2, 38) * 150; for (let k = 0, n = 30 + h(i, 3, 39) * 70; k < n; k++) { cx += (h(k, i, 40) - 0.5) * 2.6; cy += 1; CR.add(Math.round(cx) + ',' + Math.round(cy)); if (h(k, i, 41) < 0.06) CR.add(Math.round(cx) + 1 + ',' + Math.round(cy)); } }
    for (let y = 40; y < G; y++) for (let x = 0; x < W; x++) {
      if (inArch(x, y)) continue;
      const frieze = y >= 62 && y < 80, plinth = y >= G - 20;
      if (frieze) {
        // a carved band of interlaced roots and leaves, cut proud of the wall
        const u = x % 24, v = y - 62, wave = 8 + Math.round(5 * Math.sin((x / 24) * Math.PI * 2)), leaf = Math.abs(v - wave) < 2 || (u > 9 && u < 15 && Math.abs(v - 9) < 3 && h(x / 24, 1, 4) < 0.7);
        const edge = v === 0 || v === 17;
        put(pb, x, y, CARVE, edge ? 3 : leaf ? 3 : 0, 0, edge ? (v === 0 ? -0.8 : 0.7) : leaf ? (v < wave ? -0.6 : 0.6) : 0.1);
        continue;
      }
      const base = plinth ? G - 20 : 80, ch = plinth ? 20 : 15 + (Math.floor((y - 80) / 15) % 3 === 2 ? 3 : 0);
      let course = 0, cy = base, chh = ch;
      if (!plinth) { let yy = 80; course = 0; for (;;) { const hh = 14 + Math.round(h(course, 5, 1) * 6); if (y < yy + hh) { cy = yy; chh = hh; break; } yy += hh; course++; } if (y < 80) { cy = 40; chh = 22; course = -1; } }
      const bw = plinth ? 46 : 26 + Math.round(h(course, 6, 2) * 22), off = Math.round(h(course, 7, 3) * bw), bx = x + off, block = Math.floor(bx / bw), u = bx - block * bw, v = y - cy;
      const seam = u === 0 || v === chh - 1, top = v === 0, left = u === 1, right = u === bw - 1, chip = h(block, course, 11) < 0.08 && u < 6 && v < 5 && u + v < 6;
      if (chip) { put(pb, x, y, WALL, 0, 0.4, 0.4); continue; }
      const crack = h(block, course, 12) < 0.12 && Math.abs(u - (bw * 0.4 + v * 0.6 * (h(block, course, 13) - 0.5) * 2)) < 0.6;
      let step = 2 + (h(block, course, 14) < 0.22 ? 1 : 0) - (h(block, course, 15) < 0.18 ? 1 : 0) - (seam || crack ? 2 : 0) + (top ? 1 : 0) + (plinth && v < 2 ? 1 : 0);
      step -= h(x >> 1, y >> 1, 16) < 0.015 ? 1 : 0;
      const nx = left ? -0.55 : right ? 0.55 : (h(block, course, 17) - 0.5) * 0.3, ny = top ? -0.75 : seam ? 0.7 : v === chh - 2 ? 0.45 : plinth ? 0.05 : -0.05;
      // weathering: shade toward the vault and the floor, stains run down from the frieze and dry to salts, shadow
      // either side of each pillar, worn block corners, long cracks, grit
      const ao = y < 112 ? (112 - y) / 72 : y > G - 44 ? (y - (G - 44)) / 56 : 0;
      if (h(x, y, 31) < ao) step--;
      const sc = Math.floor((x + Math.sin(y * 0.07 + x * 0.013) * 2) / 3), sy0 = 80 + h(sc, 2, 33) * 30, sl = 30 + h(sc, 3, 34) * 170;
      if (!plinth && h(sc, 1, 32) < 0.14 && y > sy0 && y < sy0 + sl && h(x, y, 42) < 0.85) step += y > sy0 + sl - 5 ? 1 : -1;
      for (const px of R0.pillars) { const d = Math.abs(x - px); if (d >= 9 && d < 20 && h(x, y, 35) < (20 - d) / 14) step--; }
      if ((u <= 1 || u >= bw - 2) && (v === 0 || v >= chh - 2)) step--;
      if (CR.has(x + ',' + y)) step = 0; else if (CR.has(x + ',' + (y - 1))) step++;
      const grit = h(x >> 1, y >> 1, 36); if (grit < 0.02) step--; else if (grit > 0.975) step++;
      if (top && y > G - 120 && h(block, course, 43) < 0.3 && h(x >> 1, 1, 44) < 0.75) { put(pb, x, y, MOSS, 2 + (h(x, y, 45) < 0.3 ? 1 : 0), nx, -0.7); continue; }
      if (y >= 80 && y < 80 + 2 + 14 * h(x, 3, 46) && h(x >> 1, 4, 47) < 0.08) { put(pb, x, y, MOSS, 1 + (y < 83 ? 1 : 0), 0, 0.2); continue; }
      // damp low on the wall: moss in the bottom joints and climbing a little from the plinth
      const damp = (seam && y > G - 60 && h(x >> 2, y, 18) < 0.5) || (y > G - 26 && h(x >> 2, y >> 2, 19) < 0.18 && y - (G - 26) > 8 * h(x >> 3, 1, 20));
      if (damp) put(pb, x, y, MOSS, 1 + (h(x, y, 21) < 0.3 ? 1 : 0), nx, -0.3); else put(pb, x, y, WALL, step, nx, ny);
    }
    // the arch rings: voussoirs round each opening, a keystone, a sill of light from the deep hall's floor
    for (const [ax, aw] of R0.arches) for (let y = ARCH_TOP - 12; y < G; y++) for (let x = ax - aw / 2 - 10; x <= ax + aw / 2 + 10; x++) {
      if (inArch(x, y)) continue;
      const dx = (x - ax) / (aw / 2 + 9), inner = (x - ax) / (aw / 2), ringTop = ARCH_TOP + 26 - 35 * Math.sqrt(Math.max(0, 1 - dx * dx));
      if (Math.abs(dx) >= 1 || y < ringTop) continue;
      if (y > ARCH_TOP + 26 && Math.abs(inner) < 1) continue;
      const jamb = y > ARCH_TOP + 26, a = Math.atan2(y - (ARCH_TOP + 26), x - ax), seg = Math.floor((a + Math.PI) / (Math.PI / 9)), key = Math.abs(x - ax) < 6 && y < ARCH_TOP + 6;
      const joint = jamb ? (y - ARCH_TOP) % 16 === 0 : Math.abs(((a + Math.PI) / (Math.PI / 9)) % 1 - 0.5) > 0.44;
      const out = Math.hypot((x - ax) / (aw / 2 + 9), (y - (ARCH_TOP + 26)) / 35);
      put(pb, x, y, key ? CARVE : TOP, key ? 3 : joint ? 1 : 2 + (out > 0.9 ? 1 : 0) - (out < 0.8 && !jamb ? 1 : 0) + (h(seg, 1, 22) < 0.2 ? 1 : 0), jamb ? (x < ax ? -0.5 : 0.5) : Math.cos(a) * 0.6, jamb ? 0 : Math.sin(a) * 0.6);
    }
  } },
  // ---- the ceiling: raw rock and the tree's great roots running along it, lit from below by the torches.
  { name: 'ceiling', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.play]; pb.brush({ z: Z.WALL - 0.01, occ: 0 });
    for (let x = 0; x < W; x++) {
      const edge = 30 + Math.round(8 * Math.sin(x * 0.021) + 5 * Math.sin(x * 0.057 + 1) + 4 * h(x >> 3, 1, 30));
      for (let y = 0; y < edge + 12; y++) {
        const lip = y >= edge, under = y > edge - 4;
        if (lip) { if (y - edge > 2 + 9 * h(x >> 2, 2, 31) * (h(x >> 4, 3, 32) < 0.35 ? 1 : 0)) continue; }
        put(pb, x, y, TOP, lip ? 0 : under ? 1 : 1 + (h(x >> 3, y >> 2, 33) < 0.3 ? 1 : 0) - (h(x >> 2, y >> 3, 34) < 0.15 ? 1 : 0), 0, lip || under ? 0.85 : 0.2);
      }
    }
    pb.brush({ z: Z.WALL - 0.02, occ: 0 });
    // one great root along the whole vault, entering and leaving off the frame, and loops that dive out of the rock
    // and back into it: every end is hidden in stone or off the edge, so nothing reads as sawn off
    const main = []; for (let i = 0, n = Math.ceil((W + 160) / 240); i < n; i++) { const x0 = -80 + i * 240, seg = wander(x0, 24 + h(i, 5, 36) * 10, x0 + 240, 24 + h(i + 1, 5, 36) * 10, 13, 13, i * 3 + 1, 9); main.push(...(i ? seg.slice(1) : seg)); }
    rootTree(pb, main.map(([x, y, r], k) => [x, y, r - 2 + 3 * h(k >> 2, 9, 41)]), 900, { kids: 0, hair: Math.round(W / 40) });
    for (let i = 0, n = Math.ceil(W / 300); i < n; i++) {
      const x0 = i * 300 + h(i, 4, 35) * 120 - 40, w = 140 + h(i, 6, 37) * 120, sag = 30 + h(i, 7, 38) * 22, pts = [];
      for (let k = 0; k <= 14; k++) { const t = k / 14; pts.push([x0 + w * t, -12 + Math.sin(t * Math.PI) * sag + Math.sin(t * 9 + i) * 2, 7 + h(i, 8, 39) * 3]); }
      rootTree(pb, pts, 950 + i, { kids: 1, hair: 4, moss: 0.3 });
    }
  } },
  // ---- pillars: square shafts with a capital and a base, an iron bracket and a burning torch on the lit ones.
  { name: 'pillars', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.play];
    for (const px of R0.pillars) {
      pb.brush({ z: Z.WALL - 0.03, occ: 0 });
      const w = 30, x0 = px - w / 2;
      for (let y = 36; y < G; y++) for (let x = x0 - 6; x < x0 + w + 6; x++) {
        const cap = y < 52, base = y > G - 16, wid = cap ? (y < 42 ? w + 12 : w + 8) : base ? (y > G - 8 ? w + 12 : w + 6) : w, l = px - wid / 2, u = x - l;
        if (u < 0 || u >= wid) continue;
        const rows = cap || base, flute = !rows && (u % 6 === 0), course = Math.floor((y - 52) / 22), joint = !rows && (y - 52) % 22 === 21;
        const nx = u < 3 ? -0.7 : u > wid - 4 ? 0.7 : flute ? 0.35 : (u / wid - 0.5) * 0.5, ny = rows && (y === 36 || y === 42 || y === G - 16 || y === G - 8) ? -0.8 : joint ? 0.6 : 0;
        put(pb, x, y, TOP, (u < 3 ? 1 : u > wid - 4 ? 1 : 2) + (rows ? 1 : 0) - (flute || joint ? 1 : 0) + (h(course, px, 40) < 0.3 ? 0 : 0), nx, ny);
      }
      if (!R0.torches.includes(px)) continue;
      // bracket and torch: iron arm, a wooden haft, a flame of five rows that glows
      pb.brush({ z: Z.WALL - 0.04, occ: 0 });
      const ty = 162;
      for (let x = px - 3; x <= px + 3; x++) for (let y = ty + 10; y < ty + 22; y++) if (Math.abs(x - px) <= 1 || y === ty + 21 || y === ty + 10) put(pb, x, y, IRON, y === ty + 10 ? 3 : 2, x < px ? -0.5 : 0.5, 0);
      for (let y = ty; y < ty + 12; y++) for (let x = px - 2; x <= px + 2; x++) put(pb, x, y, ROOT, 2 + (x === px - 2 ? 1 : 0) - (x === px + 2 ? 1 : 0), (x - px) * 0.3, 0);
      for (let y = ty - 2; y < ty + 1; y++) for (let x = px - 3; x <= px + 3; x++) put(pb, x, y, IRON, 2, (x - px) * 0.25, -0.4);
      pb.brush({ z: Z.WALL - 0.05, occ: 0, emis: 115 });
      const flame = [[0, 1], [-1, 2], [-2, 3], [-2, 3], [-3, 3], [-3, 3], [-2, 2], [-2, 2]];
      flame.forEach(([a, b], i) => { const y = ty - 3 - (flame.length - 1 - i); for (let x = px + a; x <= px + b; x++) pb.put(x, y, rampAt(FLAME, i < 2 ? 3 : Math.abs(x - px - 0.3) < 1.5 && i > 3 ? 4 : 2)); });
      pb.brush({ emis: 0 });
    }
  } },
  // ---- the hall's own furniture.
  { name: 'features', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.play]; pb.brush({ z: Z.WALL - 0.025, occ: 0 });
    // carved riddle panels: a recessed tablet with a raised border and rows of glyphs
    for (const cx of R0.panels || []) {
      const w = 64, hh = 74, x0 = cx - w / 2, y0 = 118;
      for (let y = y0; y < y0 + hh; y++) for (let x = x0; x < x0 + w; x++) {
        const u = x - x0, v = y - y0, border = u < 5 || u >= w - 5 || v < 5 || v >= hh - 5, inner = u === 5 || v === 5, row = Math.floor((v - 12) / 12), gu = Math.floor((u - 10) / 9);
        const glyph = !border && v > 11 && v < hh - 10 && u > 9 && u < w - 9 && (v - 12) % 12 < 8 && (u - 10) % 9 < 6 && ((h(gu, row * 7 + cx, 41) < 0.5 ? (u - 10) % 9 === 1 || (v - 12) % 12 === 3 : (u - 10) % 9 === 4 || (v - 12) % 12 === 6) || ((u + v) % 7 === 0 && h(gu, row, 42) < 0.5));
        if (border) put(pb, x, y, CARVE, (u < 2 || v < 2 ? 3 : 2) - (u >= w - 2 || v >= hh - 2 ? 1 : 0), u < 5 ? -0.6 : u >= w - 5 ? 0.6 : 0, v < 5 ? -0.7 : v >= hh - 5 ? 0.6 : 0);
        else put(pb, x, y, CARVE, glyph ? 0 : inner ? 0 : 1, inner ? 0.4 : 0, inner ? 0.5 : -0.1);
      }
    }
    // the Heartwood Chamber: the heart of the tree, seven colossal roots braided from the vault to the floor, pinched
    // at a waist where they part round a hollow; in the hollow the core glows, its light running out along cracks
    if (R0.heart) {
      const cx = R0.heart, hy = 150, base = G - 84;
      pb.brush({ z: Z.WALL - 0.03, occ: 0 });
      // the trunk as ONE mass (after the user's banyan reference): broad where it meets the vault, a twisted waist,
      // then a skirt of buttress roots flaring wide to the floor, dark hollows between them, the outer roots running
      // out along the floor to points. The bark's fibres follow the flare, so they fan out with it.
      const top = -12, waist = 118, half = (y) => y < waist ? 44 + 72 * ((waist - y) / (waist - top)) ** 2.2 : 44 + 8 * ((y - waist) / (G - waist)) + 150 * ((y - waist) / (G - waist)) ** 3;
      const RU = [-0.93, -0.72, -0.5, -0.27, -0.06, 0.16, 0.38, 0.6, 0.8, 0.95], RS = RU.map((_, k) => 0.075 + h(k, 2, 131) * 0.04);
      let narrow = 1; const ridge = (u) => { let m = 0; for (let k = 0; k < RU.length; k++) m = Math.max(m, Math.exp(-(((u - RU[k]) / (RS[k] * narrow)) ** 2))); return m; };
      const sm = (v, k) => { const i = Math.floor(v), f = v - i, a0 = h(i, k, 132), b0 = h(i + 1, k, 132); return a0 + (b0 - a0) * f * f * (3 - 2 * f); };
      // the outer roots run on along the floor past the flare, tapering to a point (drawn first; the flare covers their start)
      for (const [k, u0] of RU.entries()) { if (Math.abs(u0) < 0.55) continue; const d = Math.sign(u0), x0 = cx + u0 * half(G - 14) * 0.92, run = 34 + h(k, 3, 133) * 40, pts = [];
        for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push([x0 + d * run * t, G - 9 + 6 * t ** 0.7 + Math.sin(t * 5 + k) * 1.2, Math.max(1.1, 7.5 * (1 - t * 0.85))]); }
        root(pb, pts, 1400 + k, { moss: 0.3, twist: 0.02 }); }
      for (let y = Math.max(0, top); y < G; y++) {
        const split = Math.max(0, Math.min(1, (y - waist - 26) / (G - waist - 26))), w = half(y) * (1 + 0.05 * split * Math.sin(y * 0.09)), turn = (1 - split) * 0.07 * Math.sin(y * 0.026 + 1.3);
        for (let x = Math.floor(cx - w - 1); x <= Math.ceil(cx + w + 1); x++) {
          const u = (x - cx) / w, uu = u + turn * (1 - u * u);
          if (Math.abs(u) > 1 - 0.035 * sm(y / 5, 1 + (u > 0 ? 1 : 0))) continue;
          narrow = 1 - 0.38 * split; const r = ridge(uu), gap = split ** 0.75 * (0.7 + 0.24 * sm(uu * 9, 3)) + (Math.abs(uu) < 0.16 ? split ** 1.5 * 0.5 : 0);
          // between the roots, low down: a hollow. Near the outer edge it is open to the wall; inside it is deep dark
          if (split > 0 && r < gap) { if (Math.abs(u) > 0.74 && r < gap * 0.75) continue; put(pb, x, y, DEEP, r < gap * 0.55 ? 0 : 1, -Math.sign(u) * 0.2, -0.3); continue; }
          const slope = (ridge(uu + 0.02) - ridge(uu - 0.02)) / 0.04, nx = Math.max(-1, Math.min(1, u * 0.75 - slope * 0.06 * split)), ny = -0.25 - 0.35 * split;
          // fibres along the flow: lanes of constant u, long light and dark strands, fissures where lanes meet
          const lanes = 26 + 18 * split, lw = (uu + 1) * lanes, lane = Math.floor(lw), lf = lw - lane, strand = sm(y / (40 + h(lane, 1, 134) * 50) + lane * 3.1, 4 + lane % 7);
          const fissure = lf < 0.18 && h(lane, Math.floor(y / 34), 135) < 0.55, tone = strand < 0.3 ? -1 : strand > 0.72 ? 1 : 0;
          let step = 2 + tone + (u < -0.45 ? 1 : 0) - (u > 0.55 ? 1 : 0) + (split > 0 && r > 0.8 ? 1 : 0) - (split > 0 && r < gap + 0.12 ? 1 : 0) - (fissure ? 1 : 0);
          let ramp = ROOT;
          if (split > 0.15 && r > 0.75 && sm(x / 7, 6) * sm(y / 6, 7) > 0.42 && h(x, y, 136) < 0.75) { ramp = MOSS; step = 2 + (h(x, y, 137) < 0.3 ? 1 : 0); }
          put(pb, x, y, ramp, step, nx, ny);
        }
      }
      // the socket in the trunk where the core sits (the core itself is drawn and animated by the game), and the veins
      // of light it sends into the wood round it
      for (let y = hy - 33; y <= hy + 33; y++) for (let x = cx - 33; x <= cx + 33; x++) {
        const d = Math.hypot(x - cx, y - hy); if (d > 31) continue;
        if (d > 27) { put(pb, x, y, ROOT, y < hy ? 3 : 1, (x - cx) / 31, (y - hy) / 31); continue; }
        put(pb, x, y, DEEP, 0, -(x - cx) / 40, -(y - hy) / 40);
      }
      // (the veins of light round the socket are drawn and animated by the game: dist/heart-core.js)
      pb.brush({ emis: 0, nx: 0, ny: 0, z: Z.WALL - 0.025 });
    }
    // the First Seal, carved on the far wall: a stone disc, a gold ring, three sockets; the first faintly alive
    if (R0.seal) {
      const cx = R0.seal, cy = 168, rr = 40;
      for (let y = cy - rr - 4; y <= cy + rr + 4; y++) for (let x = cx - rr - 4; x <= cx + rr + 4; x++) {
        const d = Math.hypot(x - cx, y - cy); if (d > rr + 3) continue;
        const ring = d > rr - 4 && d <= rr, outer = d > rr, a = Math.atan2(y - cy, x - cx), spoke = d < rr - 8 && d > 10 && Math.abs(((a / (Math.PI * 2 / 3)) % 1 + 1) % 1 - 0.25) * d < 1.2;
        put(pb, x, y, ring ? GOLD : CARVE, ring ? (d > rr - 2 ? 3 : 2) : outer ? 1 : spoke ? 0 : 2 + (h(x >> 2, y >> 2, 125) < 0.12 ? -1 : 0), (x - cx) / (rr + 4) * (ring || outer ? 0.8 : 0.2), (y - cy) / (rr + 4) * (ring || outer ? 0.8 : 0.2));
      }
      for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + k * Math.PI * 2 / 3, sx = cx + Math.cos(a) * 24, sy = cy + Math.sin(a) * 24;
        for (let y = sy - 7; y <= sy + 7; y++) for (let x = sx - 6; x <= sx + 6; x++) { const d = Math.hypot((x - sx) / 6, (y - sy) / 7); if (d > 1) continue;
          if (k === 0 && d < 0.6) { pb.brush({ emis: 90 }); put(pb, x, y, CRYS, d < 0.3 ? 3 : 2, 0, 0); pb.brush({ emis: 0 }); }
          else put(pb, x, y, d > 0.75 ? GOLD : DEEP, d > 0.75 ? 2 : 0, (x - sx) / 8, (y - sy) / 8); } }
    }
    // the Hall of Offerings: the giving tree in relief, its roots cupping three hollows (seed, water, flame), and the
    // altar apse behind where the bowls stand, trimmed in old gold
    if (R0.relief) {
      const [a, b] = R0.relief, cx = (a + b) / 2;
      for (let y = 92; y < 250; y++) for (let x = a; x < b; x++) {
        // the crown: five overlapping lobes, each a carved dome (lit rim up-left, shade low-right), with branch grooves
        const dx = x - cx, lobes = [[0, 120, 40, 26], [-38, 134, 32, 22], [38, 134, 32, 22], [-20, 112, 26, 18], [20, 112, 26, 18]];
        let best = null; for (const [lx, ly, rx, ry] of lobes) { const d = Math.hypot((dx - lx) / rx, (y - ly) / ry); if (d < 1 && (!best || ly + ry * 0.2 > best[1])) best = [d, ly + ry * 0.2, lx, ly, rx, ry]; }
        const trunk = Math.abs(dx) < 8 + Math.max(0, y - 205) * 0.55 && y > 140 && y < 236;
        const rootArm = y > 214 && y < 238 && Math.abs(Math.abs(dx) - (y - 214) * 2.2) < 3;
        const branch = !!best && y > 118 && y < 152 && (Math.abs(Math.abs(dx) - (152 - y) * 1.1) < 1.2 || Math.abs(Math.abs(dx) - (152 - y) * 0.45) < 1);
        if (!(best || trunk || rootArm)) continue;
        if (best) { const [d, , lx, ly, rx, ry] = best, nx = (dx - lx) / rx, ny = (y - ly) / ry, rim = d > 0.86;
          put(pb, x, y, CARVE, branch ? 0 : rim ? (nx + ny < 0 ? 3 : 1) : d < 0.45 ? 3 : 2, nx * 0.7, ny * 0.7); continue; }
        put(pb, x, y, CARVE, Math.abs(dx) < 2 && y < 220 ? 1 : 2, dx < 0 ? -0.5 : 0.5, 0);
      }
      [[cx - 44, '#'], [cx, '#'], [cx + 44, '#']].forEach(([hx], i) => { for (let y = 236; y < 254; y++) for (let x = hx - 9; x <= hx + 9; x++) { const d = Math.hypot((x - hx) / 9, (y - 245) / 9); if (d > 1) continue;
        put(pb, x, y, d > 0.75 ? GOLD : CARVE, d > 0.75 ? 2 : (i === 0 ? 1 : i === 1 ? 1 : 1), (x - hx) / 12, (y - 245) / 12); } });
    }
    if (R0.altar) {
      const cx = R0.altar;
      for (let y = 120; y < G; y++) for (let x = cx - 52; x <= cx + 52; x++) {
        const dx = (x - cx) / 52, top = 150 - 30 * Math.sqrt(Math.max(0, 1 - dx * dx));
        if (y < top - 4) continue;
        const rim = y < top || Math.abs(dx) > 0.9;
        put(pb, x, y, rim ? GOLD : DEEP, rim ? 2 - (y > top - 2 && Math.abs(dx) < 0.9 ? 1 : 0) : 2 + (y > G - 40 ? 1 : 0), rim ? (x - cx) / 60 : 0, rim ? -0.4 : -0.2);
      }
    }
    // the Hall of Scales: two great chains out of the dark, a carved beam between them
    for (const cx of R0.chains || []) {
      for (let i = 0; i < 15; i++) { const y = 30 + i * 12, side = i % 2;
        if (side) tube(pb, [[cx, y, 2], [cx, y + 12, 2]], IRON, { grain: false, body: 2 });
        else for (let a = 0; a < Math.PI * 2; a += 0.05) for (const r of [6, 5]) put(pb, cx + Math.cos(a) * 4, y + 6 + Math.sin(a) * r, IRON, 2 + (Math.sin(a) < -0.3 ? 1 : 0) - (Math.sin(a) > 0.4 ? 1 : 0), Math.cos(a) * 0.7, Math.sin(a) * 0.7); }
      for (let y = 210; y < 222; y++) for (let x = cx - 8; x <= cx + 8; x++) if (Math.abs(Math.hypot(x - cx, y - 210) - 7) < 1.5 && y > 210) put(pb, x, y, IRON, 2, (x - cx) / 8, (y - 210) / 8);
    }
    if (R0.chains) { const [a, b] = R0.chains; for (let y = 96; y < 104; y++) for (let x = a - 30; x <= b + 30; x++) put(pb, x, y, CARVE, y === 96 ? 3 : y === 103 ? 1 : 2 - ((x - a) % 16 === 0 ? 1 : 0), 0, y === 96 ? -0.8 : y === 103 ? 0.7 : 0);
      for (let x = (a + b) / 2 - 6; x <= (a + b) / 2 + 6; x++) for (let y = 80; y < 96; y++) if (Math.abs(x - (a + b) / 2) < (y - 80) * 0.4 + 1) put(pb, x, y, GOLD, 2, (x - (a + b) / 2) * 0.1, -0.3); }
    // the Gearworks: bronze wheels set into the wall, an axle each, pipes running between them
    for (const [gx, gy, gr] of R0.gears || []) for (let y = gy - gr - 6; y <= gy + gr + 6; y++) for (let x = gx - gr - 6; x <= gx + gr + 6; x++) {
      const dx = x - gx, dy = y - gy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), teeth = Math.max(10, Math.round(gr / 3));
      const tooth = d > gr && d <= gr + 5 && (((a / (Math.PI * 2) * teeth) % 1 + 1) % 1) < 0.45, rim = d > gr - 6 && d <= gr, hub = d < 7;
      const spoke = d < gr - 6 && d > 6 && Math.abs(((a / (Math.PI * 2) * 6) % 1 + 1) % 1 - 0.5) * d * Math.PI / 3 > d * Math.PI / 6 - 3;
      const recess = d <= gr + 8 && !(tooth || rim || hub || spoke);
      if (recess) { put(pb, x, y, DEEP, 1, -dx / (gr + 8) * 0.5, -dy / (gr + 8) * 0.5); continue; }
      if (d > gr + 5) continue;
      put(pb, x, y, hub ? IRON : BRONZE, hub ? (d < 3 ? 3 : 1) : rim || tooth ? (d > gr + 3 ? 1 : 2) + (h(Math.round(a * 8), 1, 44) < 0.12 ? -1 : 0) : 2, dx / (d || 1) * (rim || tooth ? 0.7 : 0.25), dy / (d || 1) * (rim || tooth ? 0.7 : 0.25));
    }
    if (R0.gears) for (const py of [96, 236]) { const g0 = R0.gears[0][0], g1 = R0.gears.at(-1)[0];
      for (let x = g0 - 120; x < g1 + 120; x++) for (let y = py - 4; y <= py + 4; y++) { const u = (y - py) / 4, band = (x % 60) < 4; put(pb, x, y, band ? IRON : BRONZE, (band ? 3 : 2) + (u < -0.5 ? 1 : 0) - (u > 0.5 ? 1 : 0), 0, u * 0.8); } }
    if (R0.door) { const cx = R0.door - 6;
      for (let y = 160; y < G; y++) for (let x = cx - 40; x <= cx + 40; x++) { const dx = (x - cx) / 40, top = 210 - 50 * Math.sqrt(Math.max(0, 1 - dx * dx)); if (y < top) continue;
        const frame = y < top + 6 || Math.abs(dx) > 0.86, seam = Math.abs(x - cx) < 1, ring = Math.abs(Math.hypot(x - cx, y - 236) - 18) < 2.5, vein = Math.abs((x - cx) - 10 * Math.sin((y - 160) * 0.12)) < 1.5 && !frame;
        put(pb, x, y, frame ? CARVE : ring ? GOLD : vein ? ROOT : IRON, frame ? 2 + (y < top + 2 ? 1 : 0) : ring ? 2 : vein ? 2 : seam ? 0 : 1 + (h(x >> 3, y >> 3, 45) < 0.2 ? 1 : 0), frame ? dx * 0.6 : (x - cx) / 80, frame && y < top + 6 ? -0.6 : 0); } }
    if (R0.nook) { const cx = R0.nook;
      // a resting nook: a low vaulted recess with a stone bench and a brazier of embers
      for (let y = 176; y < G; y++) for (let x = cx - 60; x <= cx + 60; x++) { const dx = (x - cx) / 60, top = 206 - 30 * Math.sqrt(Math.max(0, 1 - dx * dx)); if (y < top) continue; const rim = y < top + 4;
        put(pb, x, y, rim ? TOP : DEEP, rim ? 3 : 2 + (y > G - 30 ? 1 : 0), dx * 0.4, rim ? -0.6 : 0); }
      for (let y = G - 18; y < G; y++) for (let x = cx - 44; x <= cx + 10; x++) put(pb, x, y, TOP, y === G - 18 ? 3 : 2, 0, y === G - 18 ? -0.8 : 0.1);
      for (let y = G - 26; y < G; y++) for (let x = cx + 22; x <= cx + 38; x++) { const v = y - (G - 26), bowl = v < 8 && Math.abs(x - cx - 30) <= 8 - v * 0.3, leg = v >= 8 && Math.abs(x - cx - 30) < 2;
        if (bowl) put(pb, x, y, IRON, v < 2 ? 3 : 2, (x - cx - 30) / 10, v < 2 ? -0.8 : 0.3); else if (leg) put(pb, x, y, IRON, 2, 0, 0); }
      pb.brush({ emis: 105 }); for (let x = cx + 24; x <= cx + 36; x++) for (let y = G - 29; y < G - 25; y++) if (h(x, y, 46) < 0.8) pb.put(x, y, rampAt(FLAME, y < G - 27 ? 3 : 1 + (h(x, y, 47) < 0.4 ? 1 : 0))); pb.brush({ emis: 0 }); }
  } },
  // ---- the tree's roots breaking in: curtains down the walls, single roots hanging, a dense mesh in the hollow.
  { name: 'roots', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.play]; pb.brush({ z: Z.WALL - 0.035, occ: 0 });
    R0.roots.forEach(([x, w, kind], i) => {
      const n = kind === 'wall' ? Math.round(w / 24) : kind === 'curtain' ? Math.round(w / 18) : Math.max(2, Math.round(w / 50));
      for (let k = 0; k < n; k++) {
        const s = i * 31 + k, rx = x + (k + 0.5) / n * w + (h(s, 1, 50) - 0.5) * 14;
        if (kind === 'hang') { const len = 70 + h(s, 2, 51) * 90; rootTree(pb, wander(rx, 20, rx + (h(s, 3, 52) - 0.5) * 30, 20 + len, 5 + h(s, 4, 53) * 3, 0.8, s, 7), s, { kids: 1, hair: 2, moss: 0.2 }); }
        else { const end = kind === 'wall' ? G - 2 : G - 30 - h(s, 5, 54) * 60; rootTree(pb, wander(rx, 18, rx + (h(s, 6, 55) - 0.5) * 50, end, 6 + h(s, 7, 56) * 5, kind === 'wall' ? 5 : 1.5, s, kind === 'curtain' ? 16 : 10), s, { kids: kind === 'wall' ? 2 : 1, hair: 3, moss: 0.35 }); }
        // fine rootlets off each root
        for (let q = 0; q < 3; q++) { const sy = 60 + h(s, 10 + q, 57) * 170, sx = rx + (h(s, 20 + q, 58) - 0.5) * 30; root(pb, wander(sx, sy, sx + (h(s, 30 + q, 59) - 0.5) * 40, sy + 20 + h(s, 40 + q, 60) * 30, 1.5, 0.6, s + q * 7, 5), s + q + 500, { moss: 0 }); }
      }
    });
  } },
  // ---- the floor: worn flags seen from a little above, a lit front edge, the foundation course below.
  { name: 'floor', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.play];
    for (let y = G - 2; y < H; y++) for (let x = 0; x < W; x++) {
      if (y < G + 18) {
        const v = y - (G - 2), row = Math.floor(v / 5), r = v % 5, off = (row % 2) * 17 + Math.round(h(row, 1, 61) * 9), fw = 30 + row * 4, flag = Math.floor((x + off) / fw);
        const joint = r === 4 || (x + off) % fw === 0, worn = h(flag, row, 62) < 0.2;
        pb.brush({ z: Z.SURFACE, occ: 0 }); put(pb, x, y, FLOOR, joint ? 1 : 2 + (worn ? 1 : 0) - (h(x >> 2, y, 63) < 0.08 ? 1 : 0), 0, joint ? -0.3 : -0.85);
      } else {
        const v = y - (G + 18), lip = v < 3, course = Math.floor(v / 14), off = (course % 2) * 24, joint = (v % 14 === 13) || ((x + off) % 48 === 0);
        pb.brush({ z: Z.SURFACE, occ: 0 }); put(pb, x, y, FLOOR, lip ? 3 : joint ? 0 : 1 - (v > 30 ? 1 : 0) + (h((x + off) / 48, course, 64) < 0.2 ? 1 : 0), 0, lip ? -0.6 : 0.2);
      }
    }
  } },
  // ---- crystals at the wall foot and rubble.
  { name: 'crystals', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.play];
    for (const [x0, y0] of R0.rubble.map(([x, w]) => [x, w])) {
      pb.brush({ z: Z.PROP, occ: 0 });
      for (let i = 0; i < Math.round(y0 / 8); i++) { const bx = x0 + h(i, x0, 70) * y0, bw = 6 + h(i, 2, 71) * 10, bh = 4 + h(i, 3, 72) * 7, by = G + 2 - bh * (0.6 + h(i, 4, 73) * 0.4);
        for (let y = Math.round(by); y < by + bh; y++) for (let x = Math.round(bx); x < bx + bw; x++) put(pb, x, y, RUBBLE, (y < by + 1.5 ? 3 : 2) - (x > bx + bw - 2 ? 1 : 0), x < bx + 1.5 ? -0.6 : x > bx + bw - 2 ? 0.6 : 0, y < by + 1.5 ? -0.8 : 0); }
    }
    for (const [cx, cy] of R0.crystals) {
      const n = 3 + Math.round(h(cx, 1, 74) * 2);
      for (let k = 0; k < n; k++) {
        const bx = cx + (k - (n - 1) / 2) * 4 + (h(cx, k, 75) - 0.5) * 3, len = 6 + h(cx, k + 9, 76) * 10, lean = (k - (n - 1) / 2) * 0.35, w = 2 + (k === Math.floor(n / 2) ? 1 : 0);
        pb.brush({ z: Z.PROP - 0.01, occ: 0, emis: 96 });
        for (let s = 0; s < len; s++) for (let q = -w; q <= w; q++) { const t = s / len, ww = w * (1 - t * 0.8); if (Math.abs(q) > ww) continue;
          pb.brush({ nx: q > 0 ? 0.6 : -0.6, ny: -0.3 }).put(Math.round(bx + q + lean * s), Math.round(cy - s), rampAt(CRYS, q < 0 ? 3 : q > 0 ? 1 : 2 + (t > 0.7 ? 1 : 0))); }
      }
      pb.brush({ emis: 0 });
    }
    pb.brush({ nx: 0, ny: 0 });
  } },
];

/** @param {any} app */
const scene = (app) => ({
  camera: { x: 0, y: 0 },
  enter() {
    const baked = bakeScene({ layers: B.stack.layers, stages, view: [VW, H], size: [W, H], seed: SEED });
    app.renderer.setEnvironment(ENV);
    app.renderer.preloadPalette('plan');
    app.setLayers(baked);
  },
  /** @param {any} r */
  render(r) { for (const l of LIGHTS) r.addLight(l); },
  inspect: () => ({ warnings: B.warnings, lamps: LIGHTS.length }),
  boxes: () => [],
});

const app = await createApp({ canvas: /** @type {HTMLCanvasElement} */ (document.getElementById('view')), width: VW, height: H,
  seed: SEED, rendererOptions: { depth: B.stack.depth }, scenes: { main: scene }, initial: 'main' });
app.start();
