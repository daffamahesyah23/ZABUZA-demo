// @ts-check
// ZABUZA terrain: the ground the characters walk on, repainted over the user's painting of each map (?map=<key>).
// prep.py sorted every px of the painted terrain into a material (grass, dirt, stone, wood, moss) and left out water,
// bridges and every object painted on the ground; maps/<key>.png carries per px the material (R), its tone step in a
// ramp taken from the painting's own colours (G) and a height (B, the painting's blurred value); A marks terrain.
// This page paints those px as surfaces with a form (normals from the height and the material's own relief) and a
// material pattern (grass blades, pebbles in dirt, chipped stone, board grain, moss tufts); the key and fill come from
// plan-<key>.json and are computed, then the frame snaps to the map's ramps. The frame is 480 × 360 like the Heartwood
// halls; ../stitch.sh captures tiles across the map (?cam=x,0). The game draws the result 1:1 over the painting.
import { createApp, setFrame, withUrlEnv, bakeScene, blockoutScene, buildPalette, registerPalette, hexToLinear,
  hash2 } from './engine/pixelcore.js';

const Q = new URLSearchParams(globalThis.location?.search ?? '');
const KEY = Q.get('map') || 'village';
const map = await (await fetch(`./maps/${KEY}.json`)).json();
const plan = await (await fetch(`./maps/plan-${KEY}.json`)).json();
const W = map.width, H = 360, VW = 480;
setFrame(VW, H);
const B = blockoutScene(plan, { view: [VW, H] });
for (const l of B.stack.layers) l.parallax = 1;

// the encoded terrain
const pic = await new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = `./maps/${KEY}.png`; });
const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
const cx = /** @type {CanvasRenderingContext2D} */ (cv.getContext('2d', { willReadFrequently: true }));
cx.drawImage(/** @type {HTMLImageElement} */ (pic), 0, 0);
const D = cx.getImageData(0, 0, W, H).data;
const at = (/** @type {number} */ x, /** @type {number} */ y) => (Math.max(0, Math.min(H - 1, y)) * W + Math.max(0, Math.min(W - 1, x))) * 4;
const mat = (/** @type {number} */ x, /** @type {number} */ y) => (x < 0 || y < 0 || x >= W || y >= H || !D[at(x, y) + 3]) ? 0 : D[at(x, y)] >> 2;

const hex = (/** @type {string} */ s) => parseInt(s.slice(1), 16);
/** @type {Record<string, number[]>} */ const RAMP = {};
for (const [name, list] of Object.entries(map.ramps)) RAMP[name] = /** @type {string[]} */ (list).map(hex);
const NAMES = /** @type {string[]} */ (map.mats);
const sunCol = hexToLinear(hex(map.light.color));
// the snap keeps the painting's own colours: light moves a px along its material's ramp, never to a foreign hue
registerPalette('terrain', buildPalette({ ramps: Object.values(RAMP) }));
const ENV = withUrlEnv(B.stack.apply({ ...B.env, palette: 'terrain', bloom: { halo: 0, threshold: 0.95, intensity: 0.2, radius: 2 },
  lights: { dither: 0.02 }, ambient: { ...(B.env.ambient || {}), near: [0.5, 0.5, 0.5] }, sun: { ...(B.env.sun || {}), intensity: 0.75 },
  occlusion: { strength: 0 } }));

const SEED = 41, h = (/** @type {number} */ a, /** @type {number} */ b, s = 0) => hash2(a | 0, b | 0, SEED + s);
const clampN = (/** @type {number} */ v) => Math.max(-1, Math.min(1, v));
/** the material's px above (x, y) within n rows: 0 = this px is the top of its material */
const depthIn = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ m, n = 6) => { let d = 0; while (d < n && mat(x, y - d - 1) === m) d++; return d; };

/** one terrain px: the material's ramp at a step, with a normal */
function put(/** @type {any} */ pb, /** @type {number} */ x, /** @type {number} */ y, /** @type {number[]} */ ramp, /** @type {number} */ step, /** @type {number} */ nx, /** @type {number} */ ny) {
  pb.brush({ nx: clampN(nx), ny: clampN(ny) }).put(x, y, ramp[Math.max(0, Math.min(ramp.length - 1, Math.round(step)))]);
}

// Crisp value noise: bilinear over a hashed lattice, for patches with hard edges once thresholded.
const vnoise = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ sx, /** @type {number} */ sy, /** @type {number} */ s) => {
  const fx = x / sx, fy = y / sy, ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy;
  const a = h(ix, iy, s), b = h(ix + 1, iy, s), c = h(ix, iy + 1, s), d = h(ix + 1, iy + 1, s);
  return a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
};
const zoneAt = (/** @type {number} */ x, /** @type {number} */ y) => Math.floor(D[at(x, y) + 2] / 40);   // 1 shade … 4 lit
const fine = (/** @type {number} */ x, /** @type {number} */ y) => (D[at(x, y) + 2] % 40) / 40;
const isGrass = (/** @type {number} */ m) => NAMES[m] === 'grass' || NAMES[m] === 'moss';

// Pebbles: stones 3–4 px wide on open earth, two lit rows and a dark row of shade under them.
/** @type {Map<number, number[]>} */ const PEB = new Map();
for (let gy = 0; gy < H; gy += 5) for (let gx = 0; gx < W; gx += 11) {
  const ax = gx + Math.floor(h(gx, gy, 30) * 9), ay = gy + Math.floor(h(gx, gy, 31) * 4);
  if (h(gx, gy, 32) > 0.28) continue;
  let open = true; for (let dy = -2; dy <= 3 && open; dy++) for (let dx = -2; dx <= 6; dx++) if (NAMES[mat(ax + dx, ay + dy)] !== 'dirt') { open = false; break; }
  if (!open) continue;
  const w = 3 + (h(gx, gy, 33) < 0.5 ? 1 : 0);
  for (let i = 0; i < w; i++) {
    PEB.set(ay * W + ax + i, [2, -0.9, i === 0 ? -0.5 : i === w - 1 ? 0.5 : 0]);
    if (i > 0 && i < w - 1) PEB.set((ay - 1) * W + ax + i, [3, -0.9, 0]);
    PEB.set((ay + 1) * W + ax + i, [-2, 0.7, 0]);
  }
}

/** how the tone of a px moves from its zone, by material: crisp procedural surfaces over the painting's big zones */
function surface(/** @type {string} */ name, /** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ m, /** @type {number} */ painted) {
  const z = zoneAt(x, y), d = depthIn(x, y, m, 8), above = mat(x, y - d - 1);
  // grass and earth keep the painting's own tone, in crisp clusters (prep.py's mode filter): its light patches, the
  // shade under a tree and the darker crust stay where they were painted. The texture on top is what makes it sharp.
  let step = painted, ny = -0.3, nx = 0;
  if (name === 'grass' || name === 'moss') {
    // a blade field: 2 px wide strokes in staggered rows, a lit tip, a dark gap under it; lighter clumps in patches
    const c = x >> 1, o = Math.floor(h(c, (y + Math.floor(h(c, 7, 40) * 6)) / 6 | 0, 41) * 6), k = (y + o + Math.floor(h(c, 3, 42) * 6)) % 6;
    if (k === 0) { step += 1; ny = -0.8; } else if (k === 1) { step += 0.5; ny = -0.5; } else if (k === 5) { step -= 1; ny = 0.4; }
    // the lip of a grass mass: a lit rounded edge, its blades a step brighter
    if (d === 0) { step = Math.max(step, painted + 1.5); ny = -1; } else if (d === 1) step += 1;
    if (name === 'moss') step -= 0.5;
  } else if (name === 'dirt') {
    // packed earth: the painted crust, pebbles, a lit lip, and the dark
    // band where the grass hangs over the earth
    const p = PEB.get(y * W + x); if (p) { step += p[0]; ny = p[1]; nx = p[2]; }
    if (d === 0 && isGrass(above)) { step -= 2; ny = 0.5; } else if (d === 1 && isGrass(above)) step -= 1;
    else if (d === 0) { step += 1; ny = -0.9; }
  } else if (name === 'stone') {
    // stone keeps the painting's own blocks and joints, cut crisp: its tone steps from the painted value; the arris
    // on top of each block (a joint above it) catches the key
    step = painted; ny = -0.3;
    if (fine(x, y - 1) + 0.1 < fine(x, y)) { step += 1; ny = -0.8; }
    if (d === 0) { step += 1; ny = -0.9; }
  } else if (name === 'wood') {
    // boards seen from above at a low angle: rows grow taller toward the viewer, a dark seam between rows, staggered
    // butt joints, a lit nose on each board; the painting's value sets the light and shade zones of the floor
    const depth = depthIn(x, y, m, 90);
    let row = 0, y0 = 0, hgt = 3; for (;;) { if (depth < y0 + hgt) break; y0 += hgt; row++; hgt = Math.min(9, 3 + Math.floor(row * 0.8)); }
    const v = depth - y0, len = 38 + Math.floor(h(row, 1, 60) * 30), off = Math.floor(h(row, 2, 61) * len), u = (x + off) % len;
    step = 0.8 + (z - 1) * 1.1 + 0.5;
    if (v === hgt - 1) { step -= 2; ny = 0.5; }
    else if (v === 0) { step += 1; ny = -0.8; }
    else if (u < 2) step -= 2;
    else if (h(Math.floor((x + off) / len), row, 62) < 0.3) step -= 1;
    if (h((x >> 4) + row * 7, v, 63) < 0.08) step -= 1;
  }
  return [step, nx, ny];
}

const stages = [
  { name: 'terrain', paint(/** @type {any} */ ctx) {
    const pb = ctx.layers[B.layerOf.play]; pb.brush({ z: 0.5, occ: 0 });
    // A hole (an object, water, the sky beside a slope) is filled from the nearest terrain px in its row, so the bake's
    // finishing passes never see an edge there and never eat or darken the terrain px beside it; compose.py cuts the
    // holes out again with the mask.
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      let m = mat(x, y), sx = x;
      if (!m) { for (let r = 1; r <= 48; r++) { if (mat(x - r, y)) { sx = x - r; break; } if (mat(x + r, y)) { sx = x + r; break; } } m = mat(sx, y); if (!m) continue; }
      const name = NAMES[m], ramp = RAMP[name + (D[at(sx, y)] & 3)]; if (!ramp) continue;
      const [step, nx, ny] = surface(name, sx, y, m, D[at(sx, y) + 1]);
      put(pb, x, y, ramp, step, nx, ny);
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
    app.renderer.preloadPalette('terrain');
    app.setLayers(baked);
  },
  render() {},
  inspect: () => ({ warnings: B.warnings, map: KEY, pebbles: PEB.size }),
  boxes: () => [],
});

const app = await createApp({ canvas: /** @type {HTMLCanvasElement} */ (document.getElementById('view')), width: VW, height: H,
  seed: SEED, rendererOptions: { depth: B.stack.depth }, scenes: { main: scene }, initial: 'main' });
app.start();
