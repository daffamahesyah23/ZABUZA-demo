// @ts-check
// Arunika Waterworks — a 1300 × 360 strip for ZABUZA Chapter II, drawn 1:1 by the game (foot line y 302).
// The frame is 480 × 360 (software WebGL cannot light the whole strip at once); tools/stitch.mjs captures it at
// cam x = 0, 400, 800, 820 and joins the tiles. Every layer has parallax 1 so the tiles meet.
import plan from './plan.json' with { type: 'json' };
import { createApp, setFrame, withUrlEnv, bakeScene, blockoutScene, buildPalette, registerPalette,
  Plate, ridgeline, scallopLine, plateTexture, skyGradient, cloudField, maskSurface, reliefNormals, shadeNormals,
  textureStep, rampAt, rampFrom, hash2, treeTrunk, crownMass, buildWall, buildRoof, buildDeck, Z } from './engine/pixelcore.js';

const [VW, H] = plan.size, W = 1300, G = 302;
setFrame(VW, H);
const B = blockoutScene(plan, { view: [VW, H] });
for (const l of B.stack.layers) l.parallax = 1;
const SKYT = rampFrom([0x74a4c4, 0xa2c6da, 0xd4e6e8], 8);
registerPalette('plan', buildPalette({ colors: [...B.colors, ...SKYT] }));
const ENV = withUrlEnv(B.stack.apply({ ...B.env, palette: 'plan', bloom: { halo: 0 }, lights: { dither: 0.02 } }));
const R = (/** @type {string} */ id) => /** @type {number[]} */ (plan.palette.ramps[plan.shapes.find((s) => s.id === id).material.ramp]);
const SKY = R('sky'), CLOUD = R('cloud'), HILL = R('hills'), TERR = R('terraces'), GROVE = R('grove0'), CLIFF = R('cliff'), MOSS = R('cliffmoss'),
  FALL = R('fall'), AQ = R('aqueduct'), PIER = R('pier0'), AQW = R('aqwater'), BARK = R('trunk0'), LEAF = R('canopy0'), WALL = R('wall'), CAP = R('wallcap'),
  WATER = R('channel'), WHEEL = R('wheel'), FLUME = R('flume'), WELL = R('wellbase'), POST = R('wellpost'), THATCH = R('wellroof'), SHED = R('shedwall'),
  FERN = R('fern0'), ROAD = R('road'), PALM = R('palm'), PADDY = R('paddy'), IRON = R('iron');
const L = B.layerOf;

/** fill a plate's solid px with a ramp step plus long strata, then model it as relief under the key */
function solid(/** @type {any} */ pb, /** @type {Plate} */ P, /** @type {number[]} */ ramp, /** @type {number} */ body, /** @type {number} */ seed, o = {}) {
  // calm far mass: a lit lip along its top edge that faces the key, a body that faces a little up, deeper rows a step down
  const w = pb.w, h = pb.h, top = new Int16Array(w).fill(-1);
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (P.d[y * w + x]) { top[x] = y; break; }
  for (let i = 0; i < w * h; i++) {
    const k = P.d[i]; if (!k) continue;
    const x = i % w, y = (i / w) | 0;
    let up = y - 1; while (up >= 0 && P.d[up * w + x] === k) up--;      // rows into this tone run
    const d = y - up - 1, lip = d < (o.lip ?? 2), slope = x > 0 && x < w - 1 ? (top[x + 1] - top[x - 1]) * 0.25 : 0;
    const nx = lip ? Math.max(-0.9, Math.min(0.9, slope - 0.3)) : 0, ny = lip ? -0.85 : -0.35 + Math.min(0.3, d / 120);
    const tex = o.texture === false ? 0 : textureStep(x, y, seed, { mid: 0, small: 0, course: 8, run: 70, grain: 3 });
    pb.brush({ nx, ny }).put(x, y, rampAt(ramp, body + (k - 2) + tex));
  }
  pb.brush({ nx: 0, ny: 0 });
}

const stages = [
  { name: 'sky', paint(/** @type {any} */ ctx) {
    const S = ctx.layers[L.sky], seed = ctx.seed;
    skyGradient(S, 0, 0, W, 260, SKYT, { seam: 5, warp: 7, curve: 1.2, glow: { x: 260, y: 230, r: 420, ry: 150, steps: 1.5 }, seed });
    const P = new Plate(S.w, S.h);
    cloudField(P, { top: 22, bottom: 92, cover: 0.42, cell: [150, 16], tones: { shade: 1, body: 2, lit: 3, rim: 4 }, light: [-1, -0.6], seed: seed + 3 });
    cloudField(P, { top: 104, bottom: 150, cover: 0.34, cell: [110, 20], tones: { shade: 1, body: 2, lit: 3, rim: 4 }, light: [-1, -0.6], seed: seed + 9 });
    P.flush(S, [CLOUD[1], CLOUD[2], CLOUD[3], CLOUD[4]]);
  } },
  { name: 'hills', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.bg3], seed = ctx.seed, P = new Plate(pb.w, pb.h);
    ridgeline(P, { base: 0.42, amp: 0.13, tone: 2, lit: 3, ridge: 0.5, freq: 0.0034, slope: 2.4, lightX: -1, seed });
    ridgeline(P, { base: 0.5, amp: 0.07, tone: 2, lit: 3, ridge: 0.3, freq: 0.008, slope: 2, lightX: -1, seed: seed + 1 });
    pb.brush({ z: B.stack.planes[2].z, occ: 0 });
    solid(pb, P, HILL, 1, seed, { texture: false });
  } },

  { name: 'terraces', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.bg2], seed = ctx.seed, z = B.stack.planes[1].z;
    pb.brush({ z, occ: 0 });
    // rice terraces: bands that step down the valley, each with a bright line of standing water along its lip
    for (let x = 0; x < W; x++) {
      const top = 196 + Math.round(8 * Math.sin(x * 0.004 + 0.7) + 5 * Math.sin(x * 0.011));
      for (let y = top; y < 274; y++) {
        const t = y - top, band = Math.floor((t + 3 * Math.sin(x * 0.02 + Math.floor(t / 10))) / 10), r = (t + 3 * Math.sin(x * 0.02 + band)) % 10;
        const lip = r < 1.2, wet = r >= 1.2 && r < 2.4 && hash2(x >> 3, band, seed) < 0.8;
        if (wet) pb.brush({ nx: 0, ny: -0.9 }).put(x, y, rampAt(PADDY, 3));
        else pb.brush({ nx: lip ? -0.3 : 0, ny: lip ? -0.85 : 0.15 }).put(x, y, rampAt(TERR, (lip ? 3 : 2) - (r > 7 ? 1 : 0) + (hash2(x >> 2, y >> 1, seed) < 0.06 ? 1 : 0)));
      }
    }
    // palms between the fields
    pb.brush({ z: z - 0.004 });
    for (let i = 0; i < 8; i++) {
      const x = 40 + i * 170 + Math.round(hash2(i, 1, seed) * 60), h = 60 + Math.round(hash2(i, 2, seed) * 40), lean = Math.round((hash2(i, 3, seed) - 0.5) * 22);
      const t = treeTrunk(pb, { x, y: 230, h, w: 3, top: 2, lean, bend: lean * 0.4, flare: 1, ramp: PALM, body: 1, seed: seed + i });
      const tx = t.top[0], ty = t.top[1];
      for (let f = 0; f < 7; f++) {
        const a = Math.PI * (1.05 + f * 0.15) + (hash2(i, f, seed) - 0.5) * 0.3, len = 15 + hash2(f, i, seed) * 8;
        for (let s = 0; s < len; s++) {
          const u = s / len, px = Math.round(tx + Math.cos(a) * s), py = Math.round(ty + Math.sin(a) * s * 0.55 + u * u * 9);
          pb.brush({ nx: Math.cos(a) * 0.5, ny: -0.6 }).put(px, py, rampAt(PALM, 2 + (f % 2)));
          if (u < 0.7) pb.put(px, py + 1, rampAt(PALM, 1));
        }
      }
    }
    pb.brush({ nx: 0, ny: 0 });
  } },
  { name: 'cliff', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.bg1], seed = ctx.seed, z = B.stack.planes[0].z;
    // the spring's rock face on the left: stacked blocky ledges, moss on the tops, a fall into a pool
    pb.brush({ z, occ: 0 });
    for (let x = 0; x < 290; x++) {
      const edge = Math.round(52 + x * 0.55 + Math.max(0, x - 160) * 0.9 + 10 * Math.sin(x * 0.05) + 6 * hash2(x >> 4, 1, seed));
      for (let y = Math.max(0, edge); y < 280; y++) {
        // ledges of uneven height whose lips wander; blocks of uneven width; only some joints open
        const wob = 5 * Math.sin(x * 0.035 + 1.3) + 3 * Math.sin(x * 0.11), ly = y + wob;
        const ledge = Math.floor(ly / 22), lh = 22, r = ly - ledge * lh;
        const bw = 22 + Math.round(hash2(ledge, 7, seed) * 26), bx = x + Math.round(hash2(ledge, 8, seed) * bw), block = Math.floor(bx / bw);
        const seam = bx % bw === 0 && hash2(block, ledge, seed + 4) < 0.6 && r > 3;
        const moss = y - edge < 3 + hash2(x >> 2, 3, seed) * 4 || (r < 2.5 && hash2(block, ledge, seed) < 0.6);
        const tiltX = -0.45 + hash2(block, ledge, seed + 1) * 0.5;
        const nx = r < 2 ? -0.2 : seam ? 0.6 : tiltX, ny = r < 2 ? -0.85 : r > lh - 3 ? 0.6 : -0.05 + (r / lh) * 0.2;
        const step = 2 + (r > lh - 2 || seam ? -1 : 0) + (hash2(block, ledge, seed + 2) < 0.2 ? 1 : 0) - (hash2(x >> 1, y >> 1, seed + 3) < 0.05 ? 1 : 0);
        pb.brush({ nx, ny }).put(x, y, moss ? rampAt(MOSS, 2 + (r < 1 ? 1 : 0) - (hash2(x >> 1, y, seed) < 0.15 ? 1 : 0)) : rampAt(CLIFF, step));
      }
    }
    // the fall: a ribbon of streaks from a notch, foam where it lands
    pb.brush({ z: z - 0.006 });
    for (let y = 118; y < 266; y++) {
      const w = 12 + Math.round((y - 118) * 0.03), x0 = 146 + Math.round(Math.sin(y * 0.05) * 1.5);
      for (let x = x0; x < x0 + w; x++) {
        const col = x - x0, streak = hash2(col, Math.floor((y + col * 7) / 9), seed) < 0.35;
        pb.brush({ nx: col < 3 ? -0.5 : col > w - 3 ? 0.5 : 0, ny: 0 }).put(x, y, rampAt(FALL, streak ? 3 : 2 - (col === 0 || col === w - 1 ? 1 : 0)));
      }
    }
    for (let y = 262; y < 280; y++) for (let x = 110; x < 230; x++) {
      const d = Math.abs(x - 152) / 60 + (y - 262) / 30; if (d > 1.1) continue;
      const foam = y < 268 && Math.abs(x - 152) < 18 + (y - 262) * 2 && hash2(x >> 1, y, seed) < 0.7;
      pb.brush({ nx: 0, ny: -0.8 }).put(x, y, rampAt(foam ? FALL : WATER, foam ? 4 : 2 + (hash2(x >> 2, y, seed) < 0.15 ? 1 : 0)));
    }
    pb.brush({ nx: 0, ny: 0 });
  } },
  { name: 'aqueduct', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.bg1], seed = ctx.seed, z = B.stack.planes[0].z - 0.01;
    const x0 = 214, x1 = 1170, top = 146, deck = 172, foot = 280, span = 106;
    pb.brush({ z, occ: 0 });
    for (let x = x0; x < x1; x++) for (let y = top; y < foot; y++) {
      const k = Math.floor((x - x0 + span / 2) / span), mid = x0 + k * span, half = span / 2 - 12;
      const dx = (x - mid) / half, crown = deck + 30;            // arch: semicircle-ish head over a void down to the foot
      const inArch = Math.abs(dx) < 1 && y > crown - 26 * Math.sqrt(Math.max(0, 1 - dx * dx)) && k > 0 && mid < x1 - 20;
      if (inArch) continue;
      const ring = Math.abs(dx) < 1.2 && k > 0 && y > crown - 30 * Math.sqrt(Math.max(0, 1 - Math.min(1, (dx / 1.2) ** 2))) - 3 && y < deck + 34 + 30;
      const course = Math.floor((y - top) / 6), r = (y - top) % 6, off = (course % 2) * 7, bw = 14;
      const seam = ((x - x0 + off) % bw) === 0 || r === 5;
      const capRow = y < top + 4, lipRow = y >= deck && y < deck + 3;
      const step = capRow || lipRow ? 3 : seam ? 1 : 2 + (hash2(Math.floor((x - x0 + off) / bw), course, seed) < 0.2 ? 1 : 0) - (hash2(Math.floor((x - x0 + off) / bw), course, seed + 1) < 0.15 ? 1 : 0);
      pb.brush({ nx: (x - x0) % span < 4 ? -0.4 : 0, ny: capRow ? -0.8 : lipRow ? 0.6 : r === 5 ? 0.5 : 0 }).put(x, y, rampAt(ring && !capRow ? PIER : AQ, step));
    }
    // water in the trough, a thin bright line on the deck
    for (let x = x0 + 2; x < x1 - 2; x++) pb.brush({ z: z - 0.002, nx: 0, ny: -0.9 }).put(x, top - 1, rampAt(AQW, 3 + (hash2(x >> 2, 9, seed) < 0.2 ? 1 : 0)));
    // ivy hanging from the deck
    for (let i = 0; i < 18; i++) {
      const x = x0 + 20 + Math.round(hash2(i, 4, seed) * (x1 - x0 - 40)), len = 6 + Math.round(hash2(i, 5, seed) * 18);
      for (let y = 0; y < len; y++) for (let d = 0; d < 2; d++) pb.brush({ z: z - 0.003, nx: -0.3, ny: 0 }).put(x + d + Math.round(Math.sin(y * 0.4 + i)), deck + 2 + y, rampAt(MOSS, 2 + ((y + d) % 3 === 0 ? 1 : 0)));
    }
    pb.brush({ nx: 0, ny: 0 });
    // two shade trees stand in front of the far fields, behind the works
    pb.brush({ z: B.stack.planes[0].z + 0.004, occ: 0 });
    [[700, 130, 1], [1250, 150, 1.05]].forEach(([x, w, k], i) => {
      const t = treeTrunk(pb, { x, y: 280, h: Math.round(210 * k), w: 10, lean: i ? -8 : 6, flare: 6, knees: 2, limbs: 4, reach: 0.3, ramp: BARK, body: 2, seed: seed + i * 7 });
      crownMass(pb, { x: t.top[0], y: t.top[1] + 8, rx: Math.round(w / 2), ry: 48, ramp: LEAF, body: 2, clumps: 5, gaps: 0.25, droop: 0.3, seed: seed + i * 13 });
      for (let q = 0; q < t.tips.length; q += 2) crownMass(pb, { x: t.tips[q], y: t.tips[q + 1], rx: Math.round(w * 0.26), ry: 26, ramp: LEAF, body: 2, clumps: 3, seed: seed + i * 13 + q });
    });
  } },
  { name: 'works', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.play], seed = ctx.seed;
    // a dressed-stone retaining wall with a lit coping behind the walk line, weep holes, moss in the joints
    pb.brush({ z: Z.WALL, occ: 0 });
    buildWall(pb, 236, 262, 1064, 30, { ramp: WALL, body: 2, courses: 'block', pitch: 6, vary: 0.35, shadow: 1, seed });
    buildDeck(pb, 232, 257, 1068, 5, { ramp: CAP, body: 2, top: 2, pitch: 22, seed: seed + 1 });
    for (let i = 0; i < 12; i++) { const x = 270 + i * 88; for (let y = 0; y < 3; y++) for (let d = 0; d < 4; d++) pb.brush({ z: Z.WALL - 0.004, nx: 0, ny: 0.5 }).put(x + d, 278 + y, rampAt(WALL, 0)); for (let y = 281; y < 291; y++) pb.put(x + 1 + (y % 2), y, rampAt(MOSS, 1)); }
    // the open channel at the wall's foot
    for (let x = 0; x < W; x++) for (let y = 291; y < 298; y++) {
      const hl = (y === 292 || y === 295) && hash2(Math.floor((x + y * 13) / 5), y, seed) < 0.3;
      pb.brush({ z: Z.WALL - 0.006, nx: 0, ny: -0.9 }).put(x, y, rampAt(WATER, y === 291 ? 1 : hl ? 4 : 2 + (y > 295 ? -1 : 0)));
    }
    // water wheel, fed by a flume from the aqueduct
    const wx = 842, wy = 236, R = 40;
    pb.brush({ z: Z.WALL - 0.02, occ: 0 });
    buildDeck(pb, 770, 196, 64, 6, { ramp: FLUME, body: 2, top: 1, pitch: 8, seed: seed + 3 });
    for (let x = 770; x < 834; x++) pb.brush({ nx: 0, ny: -0.9 }).put(x, 195, rampAt(WATER, 4));
    for (let y = 200; y < 214; y++) for (let x = 834; x < 840; x++) pb.brush({ nx: 0, ny: 0 }).put(x + Math.round((y - 200) * 0.2), y, rampAt(FALL, 3 + (hash2(x, y >> 1, seed) < 0.3 ? 1 : 0)));
    for (const sx of [774, 828]) buildWall(pb, sx, 202, 5, 56, { ramp: FLUME, body: 1, courses: 'none', side: 1, seed: seed + sx });
    for (let y = wy - R - 4; y <= wy + R + 4; y++) for (let x = wx - R - 4; x <= wx + R + 4; x++) {
      const dx = x - wx, dy = y - wy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
      const rim = d > R - 5 && d <= R, paddle = d > R && d <= R + 4 && (((a / (Math.PI * 2) * 16) % 1 + 1) % 1) < 0.22;
      const spoke = d < R - 4 && d > 4 && Math.abs(((a / (Math.PI * 2) * 8) % 1 + 1) % 1 - 0.5) * (d * Math.PI * 2 / 8) > (d * Math.PI * 2 / 8) / 2 - 1.6;
      const hub = d <= 5;
      if (!(rim || paddle || spoke || hub)) continue;
      const nx = rim || paddle ? dx / d * 0.7 : 0, ny = rim || paddle ? dy / d * 0.7 : 0;
      pb.brush({ z: Z.WALL - 0.03 - (hub ? 0.004 : 0), nx, ny }).put(x, y, hub ? rampAt(IRON, d < 2 ? 3 : 1) : rampAt(WHEEL, rim ? (d > R - 1.5 ? 3 : d < R - 4 ? 1 : 2) : paddle ? 2 : 2));
    }
    // the stone well (the buckets are drawn by the game in front of it) and a tool shed at the far end
    pb.brush({ z: Z.WALL - 0.01, occ: 0 });
    for (let y = 266; y < 296; y++) for (let x = 1134; x < 1188; x++) {
      const u = (x - 1161) / 27, course = Math.floor((y - 266) / 5), seam = (y - 266) % 5 === 4 || Math.round((x + course * 5) / 9) * 9 === x + course * 5;
      pb.brush({ nx: u * 0.8, ny: y < 268 ? -0.8 : 0 }).put(x, y, rampAt(WELL, y < 268 ? 3 : seam ? 1 : 2));
    }
    for (const px of [1138, 1180]) buildWall(pb, px, 220, 4, 46, { ramp: POST, body: 2, courses: 'none', side: 1, seed: seed + px });
    for (let x = 1136; x < 1188; x++) pb.brush({ nx: 0, ny: -0.5 }).put(x, 228, rampAt(POST, 3));
    for (let y = 229; y < 246; y++) pb.brush({ nx: 0, ny: 0 }).put(1161, y, rampAt(IRON, 2));
    buildRoof(pb, { x: 1126, y: 204, w: 70, h: 18, kind: 'pitched', ramp: THATCH, body: 2, rows: 'plank', pitch: 3, vary: 0.45, eave: 2, seed: seed + 5 });
    buildWall(pb, 1222, 230, 78, 62, { ramp: SHED, body: 2, courses: 'board', pitch: 4, side: 0, shadow: 1, eave: 2, openings: [{ x: 20, y: 30, w: 16, h: 32, kind: 'door', leaf: 0.4 }, { x: 50, y: 14, w: 14, h: 10, kind: 'shutter' }], seed: seed + 7 });
    buildRoof(pb, { x: 1210, y: 204, w: 100, h: 28, kind: 'slope', ramp: THATCH, body: 2, rows: 'plank', pitch: 3, vary: 0.45, eave: 2, seed: seed + 9 });
    // ferns and taro at the wall foot
    pb.brush({ z: Z.PROP, occ: 0 });
    [262, 420, 640, 968, 1098, 1206].forEach((x, i) => crownMass(pb, { x, y: 286, rx: 14 + (i % 3) * 3, ry: 8, ramp: FERN, body: 2, clumps: 3, flat: 0.3, seed: seed + i * 5 }));
    pb.brush({ nx: 0, ny: 0 });
  } },
  { name: 'ground', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.play], seed = ctx.seed;
    // a paved works yard: worn flags in staggered rows, packed earth beyond them
    for (let y = 298; y < H; y++) for (let x = 0; x < W; x++) {
      const row = Math.floor((y - 298) / 8), r = (y - 298) % 8, off = (row % 2) * 13 + Math.round(hash2(row, 3, seed) * 9), fw = 26 + (row % 3) * 6;
      const flag = Math.floor((x + off) / fw), joint = r === 7 || (x + off) % fw === 0;
      const paved = y < 330 + Math.round(4 * Math.sin(x * 0.02) + hash2(flag, row, seed) * 6);
      const tone = paved ? (joint ? 1 : 2 - (hash2(flag, row, seed + 1) < 0.2 ? 1 : 0) - (y > 318 && hash2(x >> 2, y >> 2, seed + 2) < 0.2 ? 1 : 0)) : 1 + (hash2(x >> 1, y >> 1, seed) < 0.12 ? 1 : 0) - (y > 346 ? 1 : 0);
      pb.brush({ z: Z.SURFACE, occ: 0, nx: 0, ny: joint && paved ? -0.3 : -0.75 }).put(x, y, rampAt(ROAD, tone));
    }
    pb.brush({ nx: 0, ny: 0, occ: 255 });
  } },
];

/** @param {any} app */
const scene = (app) => ({
  camera: { x: 0, y: 0 },
  enter() {
    const baked = bakeScene({ layers: B.stack.layers, stages, view: [VW, H], size: [W, H], seed: 11 });
    app.renderer.setEnvironment(ENV);
    app.renderer.preloadPalette('plan');
    app.setLayers(baked);
  },
  render() {},
  inspect: () => ({ warnings: B.warnings }),
  boxes: () => [],
});

const app = await createApp({ canvas: /** @type {HTMLCanvasElement} */ (document.getElementById('view')), width: VW, height: H,
  seed: 11, rendererOptions: { depth: B.stack.depth }, scenes: { main: scene }, initial: 'main' });
app.start();
