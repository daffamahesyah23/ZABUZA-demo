// @ts-check
// Arunika Residential Area — a 1700 × 360 strip for ZABUZA Chapter II, drawn 1:1 by the game (foot line y 302).
// The frame is 480 × 360 (software WebGL cannot light the whole strip at once); tools/stitch.mjs captures it at
// cam x = 0, 405, 810, 1220 and joins the tiles. Every layer has parallax 1 so the tiles meet.
import plan from './plan.json' with { type: 'json' };
import { createApp, setFrame, withUrlEnv, bakeScene, blockoutScene, buildPalette, registerPalette,
  Plate, ridgeline, scallopLine, plateTexture, skyGradient, cloudField, maskSurface, reliefNormals, shadeNormals,
  textureStep, rampAt, rampFrom, hash2, treeTrunk, crownMass, buildWall, buildRoof, buildDeck, Z } from './engine/pixelcore.js';

const [VW, H] = plan.size, W = 1700, G = 302;
setFrame(VW, H);
const B = blockoutScene(plan, { view: [VW, H] });
for (const l of B.stack.layers) l.parallax = 1;
const SKYT = rampFrom([0x74a4c4, 0xa2c6da, 0xd4e6e8], 8);
registerPalette('plan', buildPalette({ colors: [...B.colors, ...SKYT] }));
const ENV = withUrlEnv(B.stack.apply({ ...B.env, palette: 'plan', bloom: { halo: 0 }, lights: { dither: 0.02 } }));
const R = (/** @type {string} */ id) => /** @type {number[]} */ (plan.palette.ramps[plan.shapes.find((s) => s.id === id).material.ramp]);
const SKY = R('sky'), CLOUD = R('cloud'), HILL = R('hills'), FOREST = R('forest'), PALM = R('palm'), BARK = R('trunk0'), LEAF = R('canopy0'),
  BUSH = R('bushes'), POST = R('stilts0'), WALL = R('wall0'), ROOF = R('roof0'), STEP = R('steps0'), FENCE = R('fence0'),
  BANANA = R('banana0'), GRASS = R('verge'), ROAD = R('road'), CLOTH = R('cloth'), STONE = R('stone');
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
  { name: 'forest', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.bg2], seed = ctx.seed, P = new Plate(pb.w, pb.h);
    scallopLine(P, { base: 0.6, tone: 3, lit: 4, rMin: 9, rMax: 20, amp: 0.05, lightX: -1, seed: seed + 1 });
    scallopLine(P, { base: 0.68, tone: 2, lit: 3, rMin: 7, rMax: 15, amp: 0.04, lightX: -1, seed: seed + 2 });
    plateTexture(P, 2, 3, seed, { amount: 0.3 });
    pb.brush({ z: B.stack.planes[1].z, occ: 0 });
    solid(pb, P, FOREST, 0, seed + 5, { texture: false });
    // far coconut palms above the tree line: thin bowed stems, a star of fronds
    for (let i = 0; i < (globalThis.location?.search.includes("nopalm") ? 0 : 14); i++) {
      const x = 60 + i * 121 + Math.round(hash2(i, 1, seed) * 60), h = 70 + Math.round(hash2(i, 2, seed) * 40), lean = Math.round((hash2(i, 3, seed) - 0.5) * 22);
      if (Math.abs(x - 470) < 60 || Math.abs(x - 1250) < 60) continue;
      const t = treeTrunk(pb, { x, y: 240, h, w: 3, top: 2, lean, bend: lean * 0.4, flare: 1, ramp: PALM, body: 1, seed: seed + i });
      const tx = t.top[0], ty = t.top[1];
      for (let f = 0; f < 7; f++) {
        const a = Math.PI * (1.05 + f * 0.15) + (hash2(i, f, seed) - 0.5) * 0.3, len = 16 + hash2(f, i, seed) * 8;
        for (let s = 0; s < len; s++) {
          const u = s / len, px = Math.round(tx + Math.cos(a) * s), py = Math.round(ty + Math.sin(a) * s * 0.55 + u * u * 9);
          pb.brush({ nx: Math.cos(a) * 0.5, ny: -0.6 }).put(px, py, rampAt(PALM, 2 + (f % 2)));
          if (u < 0.7) pb.put(px, py + 1, rampAt(PALM, 1));
        }
      }
      pb.brush({ nx: 0, ny: 0 });
    }
  } },
  { name: 'trees', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.bg1], seed = ctx.seed;
    pb.brush({ z: B.stack.planes[0].z, occ: 0 });
    // the hedge and garden line behind the houses
    const P = new Plate(pb.w, pb.h);
    scallopLine(P, { base: 0.77, tone: 2, lit: 3, rMin: 6, rMax: 13, amp: 0.03, lightX: -1, seed: seed + 4 });
    plateTexture(P, 2, 3, seed + 4, { amount: 0.25 });
    solid(pb, P, BUSH, 2, seed + 4, { round: 5, bulge: 3 });
    // big shade trees: a broad crown over a flared trunk, every one its own outline
    const trees = [[70, 150, 1.0], [470, 170, 1.15], [905, 140, 0.9], [1250, 160, 1.1], [1640, 150, 0.95]];
    trees.forEach(([x, w, k], i) => {
      const h = Math.round(190 * k), t = treeTrunk(pb, { x, y: 282, h, w: Math.round(10 * k), lean: Math.round((hash2(i, 7, seed) - 0.5) * 16), flare: 6, knees: 2, limbs: 4, reach: 0.32, ramp: BARK, body: 2, seed: seed + i * 7 });
      const top = t.top, rx = Math.round(w / 2), ry = Math.round(46 * k);
      crownMass(pb, { x: top[0], y: top[1] + 8, rx, ry, ramp: LEAF, body: 2, clumps: 5, gaps: 0.25, droop: 0.3, seed: seed + i * 13 });
      for (let q = 0; q < t.tips.length; q += 2) crownMass(pb, { x: t.tips[q], y: t.tips[q + 1], rx: Math.round(rx * 0.5), ry: Math.round(ry * 0.55), ramp: LEAF, body: 2, clumps: 3, seed: seed + i * 13 + q });
    });
  } },
  { name: 'houses', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.play], seed = ctx.seed;
    // fences of split bamboo between the yards
    pb.brush({ z: Z.WALL + 0.02, occ: 0 });
    for (const [a, b] of [[0, 150], [340, 690], [845, 955], [1130, 1405], [1595, 1700]]) {
      for (let x = a; x < b; x += 3) {
        const h = 14 + ((hash2(x, 3, seed) * 3) | 0);
        for (let y = 0; y < h; y++) pb.brush({ nx: (x % 3) === 0 ? -0.5 : 0.3, ny: y === 0 ? -0.8 : 0 }).put(x, 298 - y, rampAt(FENCE, 2 + ((x % 6) === 0 ? 1 : 0) - (y === 0 ? 0 : 0)));
        pb.put(x + 2, 298, rampAt(FENCE, 0));
      }
      for (const yy of [287, 293]) for (let x = a; x < b; x++) pb.brush({ nx: 0, ny: -0.5 }).put(x, yy, rampAt(FENCE, 3));
    }
    pb.brush({ nx: 0, ny: 0 });
    // rumah panggung: stilts, a raised floor, plank walls, a door at the top of the steps, a thatched hip roof
    const houses = [[250, 140, 'hip'], [760, 124, 'pitched'], [1040, 134, 'hip'], [1500, 148, 'pitched']];
    houses.forEach(([cx, w, kind], i) => {
      const x = Math.round(cx - w / 2), floor = 276, wall = 46, sd = seed + i * 31;
      pb.brush({ z: Z.WALL, occ: 0 });
      for (let k = 0; k < 5; k++) { const px = x + 6 + Math.round(k * (w - 16) / 4); buildWall(pb, px, floor + 4, 4, 296 - floor - 4, { ramp: POST, body: 2, courses: 'none', side: 1, seed: sd + k }); }
      buildDeck(pb, x - 4, floor, w + 8, 5, { ramp: POST, body: 2, top: 1, pitch: 9, seed: sd });
      const door = { x: Math.round(w * 0.26), y: wall - 30, w: 15, h: 30, kind: 'door', leaf: 0.35 };
      const win = { x: Math.round(w * 0.62), y: 12, w: 16, h: 11, kind: 'shutter' };
      const win2 = { x: Math.round(w * 0.82) - 6, y: 12, w: 12, h: 11, kind: 'window' };
      buildWall(pb, x, floor - wall, w, wall, { ramp: WALL, body: 2, courses: 'board', pitch: 4, side: 6, sideOn: 'right', shadow: 1, eave: 2, plinth: 2, trim: 1, openings: [door, win, win2], seed: sd });
      // steps up to the door
      for (let s = 0; s < 4; s++) buildDeck(pb, x + door.x - 3 - s * 4, floor + 4 + s * 4, 21, 4, { ramp: STEP, body: 2, top: 1, pitch: 7, seed: sd + s });
      pb.brush({ z: Z.WALL - 0.01, occ: 0 });
      const rh = 40 + (i % 2) * 6;
      buildRoof(pb, { x: x - 16, y: floor - wall - rh + 3, w: w + 32, h: rh, kind, ramp: ROOF, body: 2, rows: 'plank', pitch: 3, vary: 0.45, eave: 2, seed: sd });
      // a cloth hung from the eave on two of the houses
      if (i % 2 === 0) for (let y = 0; y < 9; y++) for (let q = 0; q < 12; q++) pb.brush({ nx: 0, ny: y === 8 ? 0.6 : 0 }).put(x + w - 26 + q, floor - wall + 2 + y + (q === 0 || q === 11 ? 0 : 0), rampAt(CLOTH, 2 + ((q >> 2) % 2)));
      pb.brush({ nx: 0, ny: 0 });
    });
    // banana clumps and garden plants in the yards, in front of the fences
    pb.brush({ z: Z.PROP, occ: 0 });
    [380, 615, 905, 1180, 1335, 1625, 40].forEach((x, i) => {
      const s = seed + i * 11, n = 5 + (i % 3);
      for (let f = 0; f < n; f++) {
        const a = Math.PI * (1.12 + f * (0.78 / n)) + (hash2(f, i, s) - 0.5) * 0.2, len = 18 + hash2(i, f, s) * 10;
        for (let t = 0; t < len; t++) {
          const u = t / len, px = Math.round(x + Math.cos(a) * t * 1.2), py = Math.round(278 + Math.sin(a) * t + u * u * 12);
          const wdt = Math.round(3 * Math.sin(Math.PI * Math.min(1, u * 1.1)) + 1);
          for (let d = -wdt; d <= wdt; d++) pb.brush({ nx: Math.cos(a) * 0.4, ny: d < 0 ? -0.8 : 0.1 }).put(px, py + d, rampAt(BANANA, 2 + (d < 0 ? 1 : 0) - (d === wdt ? 1 : 0)));
        }
      }
      for (let y = 278; y < 297; y++) for (let d = -1; d <= 1; d++) pb.brush({ nx: d * 0.5, ny: 0 }).put(x + d, y, rampAt(BANANA, 1 + (d < 0 ? 1 : 0)));
    });
    pb.brush({ nx: 0, ny: 0 });
  } },
  { name: 'ground', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[L.play], seed = ctx.seed;
    for (let y = 294; y < H; y++) for (let x = 0; x < W; x++) {
      const edge = 297 + Math.round(2 * Math.sin(x * 0.07) + hash2(x >> 2, 1, seed) * 2);
      if (y < edge) { pb.brush({ z: Z.SURFACE + 0.02, occ: 0, nx: 0, ny: -0.7 }).put(x, y, rampAt(GRASS, 2 + (hash2(x, y, seed) < 0.25 ? 1 : 0))); continue; }
      const verge = y < edge + 4 + (hash2(x >> 1, 2, seed) * 3 | 0);
      // a worn footpath runs along the strip, lighter, with ragged edges; the road verges stay a step darker
      const pTop = 305 + Math.round(2 * Math.sin(x * 0.013) + hash2(x >> 3, 4, seed) * 2), pBot = 328 + Math.round(3 * Math.sin(x * 0.009 + 1) + hash2(x >> 3, 5, seed) * 2);
      const path = y >= pTop && y < pBot, rut = path && (y === pBot - 4 || y === pTop + 4) && hash2(x >> 2, y, seed) < 0.6;
      const tex = textureStep(x, y, seed, { mid: 0, small: 0.035, course: 6, run: 90, grain: 4, big: 0 });
      const step = verge ? 2 : path ? (rut ? 2 : 3) + Math.min(0, tex) : 2 + Math.max(-1, Math.min(0, tex)) - (y > 344 ? 1 : 0);
      pb.brush({ z: Z.SURFACE, occ: 0, nx: 0, ny: -0.72 }).put(x, y, rampAt(verge ? GRASS : ROAD, step));
    }
    // a few flat stones set in the road edge
    for (let i = 0; i < 26; i++) {
      const x = 30 + i * 66 + Math.round(hash2(i, 9, seed) * 40), y = 340 + Math.round(hash2(i, 8, seed) * 14), w = 5 + Math.round(hash2(i, 7, seed) * 5);
      for (let dy = 0; dy < 3; dy++) for (let dx = 0; dx < w - dy; dx++) pb.brush({ z: Z.SURFACE - 0.01, nx: 0, ny: dy === 0 ? -0.9 : 0.3 }).put(x + dx, y + dy, rampAt(STONE, dy === 0 ? 3 : 2));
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
