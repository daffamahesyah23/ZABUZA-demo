// @ts-check
// ZABUZA — Crescent Break, the effect frames. Sixteen 120 × 80 cells, one per 1/26 s of Najwa's `heavy` action, her feet
// at (30, 72) of each cell, facing right. Light gathers on the raised blade, a moon-shaped arc sweeps from behind her
// head to the ground in front, a thin crescent wave leaves it and carries the reach forward, the arc breaks into motes.
// Everything is emissive on black with bloom; the game draws the cells additively ('lighter'), so black is nothing.
import plan from './plan.json' with { type: 'json' };
import { createApp, setFrame, bakeScene, blockoutScene, buildPalette, registerPalette, rampFrom, rampAt, hash2, Z } from './engine/pixelcore.js';
const [W, H] = plan.size; setFrame(W, H);
const B = blockoutScene(plan, { view: [W, H] });
for (const l of B.stack.layers) l.parallax = 1;
const GLOW = rampFrom([0x000000, 0x120a04, 0x2c1a0a, 0x5a3a16, 0x9a7034, 0xd8b878, 0xf4e4b8, 0xfffaf0], 30);
const HALO = rampFrom([0x000000, 0x1e1206, 0x4a3010, 0x7a5420], 22);
registerPalette('fx', buildPalette({ colors: [...HALO, ...GLOW] }));
const ENV = { palette: 'fx', sky: { top: [0, 0, 0], bottom: [0, 0, 0] }, ambient: { near: [0, 0, 0], far: [0, 0, 0] },
  sun: { intensity: 0 }, gi: { sky: [0, 0, 0], emissiveGain: 0 }, dark: 0, darkFar: 0, emissiveGain: 0.9, litClamp: 0.6,
  bloom: { threshold: 0.7, intensity: 0.7, radius: 5, halo: 0 }, toe: [0, 0, 0, 1] };
const L = B.layerOf, N = 16, CW = 120, CH = 80, FX = 30, FY = 72;
const START = -2.05, END = 0.75, R = 27;
let pb = /** @type {any} */ (null), OX = 0, OY = 0;
/** one glowing px; s is the tone 0 … 1 (deep amber → white), e the emissive strength 0 … 1 */
function glow(x, y, s, e) { if (e <= 0.02) return; pb.brush({ z: Z.PROP, occ: 0, nx: 0, ny: 0, emis: Math.round(40 + 200 * Math.min(1, e)) }).put(OX + Math.round(x), OY + Math.round(y), rampAt(GLOW, 10 + Math.round(19 * Math.max(0, Math.min(1, s))))); }
const ease = (k) => 1 - (1 - k) * (1 - k);
function frame(i) {
  const τ = i * 0.59 / (N - 1), cx = FX + 3, cy = FY - 15, hx = FX - 5, hy = FY - 27;
  // gather: motes spiral in onto the blade and a four-point glint grows there
  if (τ < 0.22) { const k = τ / 0.22;
    for (let m = 0; m < 12; m++) { const a = m * 0.52 + k * 5.5, r = (1 - k) * (14 + (m % 4) * 6); if (r < 1) continue;
      glow(hx + Math.cos(a) * r, hy + Math.sin(a) * r * 0.7, m % 3 ? 0.55 : 0.85, 0.5 + 0.4 * k);
      glow(hx + Math.cos(a - 0.25) * (r + 2), hy + Math.sin(a - 0.25) * (r + 2) * 0.7, 0.35, 0.25 * k); }
    const g = Math.round(k * 5); for (let d = -g; d <= g; d++) { const e = 1 - Math.abs(d) / (g + 1); glow(hx + d, hy, 0.7 + 0.3 * e, e); glow(hx, hy + d, 0.7 + 0.3 * e, e); }
  }
  // the arc: between R and a thickness that swells mid-trail; the core is near white, the edge amber, the tail thins
  if (τ >= 0.18 && τ < 0.52) {
    const k = Math.min(1, (τ - 0.18) / 0.2), head = START + (END - START) * ease(k), fade = Math.max(0, (τ - 0.4) / 0.12);
    const tail = Math.max(START, head - 2.35 + fade * 2.35), span = head - tail;
    if (span > 0.03) for (let y = -R - 2; y <= R + 2; y++) for (let x = -R - 2; x <= R + 2; x++) {
      const r = Math.hypot(x, y); if (r > R + 0.5 || r < R - 10) continue;
      const a = Math.atan2(y, x); if (a < tail || a > head) continue;
      const u = (a - tail) / span, thick = 1 + 6 * Math.sin(Math.PI * Math.min(1, u * 1.06)) ** 1.3, depth = R - r;
      if (depth > thick) continue;
      if (fade > 0 && hash2(x + i, y, 7) < fade * (1.2 - u * 0.4)) continue;
      const q = depth / thick, lead = u > 0.9 ? 1 : 0;
      glow(cx + x, cy + y, 1 - q * 0.75 + lead * 0.2, (0.35 + 0.65 * u) * (1 - q * 0.5) * (1 - fade * 0.6));
    }
  }
  // the wave: a narrow standing crescent that slides forward from the arc and thins
  if (τ >= 0.27 && τ < 0.57) { const k = (τ - 0.27) / 0.3, wx = cx + 24 + k * 44, h = Math.round(16 - 5 * k), t = Math.max(1, Math.round(4 * (1 - k)));
    for (let j = -h; j <= h; j++) { const v = j / h, bow = Math.round((1 - v * v) * 8);
      for (let q = 0; q < t; q++) { if (hash2(j, q + i * 3, 2) < k * 0.6) continue; glow(wx + bow - q, cy + 2 + j, 1 - q * 0.25 - Math.abs(v) * 0.3, (1 - k) * (1 - q * 0.2) * (1 - Math.abs(v) * 0.4)); } } }
  // the arc breaks into motes that drift up and back
  if (τ >= 0.38) { const k = Math.min(1, (τ - 0.38) / 0.21);
    for (let m = 0; m < 22; m++) { const a = START + (END - START) * (m / 21), r = R - 3 + hash2(m, 3, 1) * 6; if (hash2(m, 9, 1) < k * 0.75) continue;
      glow(cx + Math.cos(a) * r - k * 7, cy + Math.sin(a) * r - k * (5 + (m % 4) * 4), m % 4 ? 0.6 : 0.95, (1 - k) * 0.9); } }
}
const stages = [{ name: 'fx', paint(/** @type {any} */ ctx) { pb = ctx.layers[L.play];
  for (let i = 0; i < N; i++) { OX = (i % 4) * CW; OY = Math.floor(i / 4) * CH; frame(i); }
  pb.brush({ emis: 0 }); } }];
const scene = (/** @type {any} */ app) => ({ camera: { x: 0, y: 0 }, enter() {
  const baked = bakeScene({ layers: B.stack.layers, stages, view: [W, H], size: [W, H], seed: 5 });
  app.renderer.setEnvironment(ENV); app.renderer.preloadPalette('fx'); app.setLayers(baked); }, render() {},
  inspect: () => ({ frames: N }), boxes: () => Array.from({ length: N }, (_, i) => ({ name: 'f' + i, x: (i % 4) * CW, y: Math.floor(i / 4) * CH, w: CW, h: CH })) });
const app = await createApp({ canvas: /** @type {HTMLCanvasElement} */ (document.getElementById('view')), width: W, height: H, seed: 5, rendererOptions: { depth: B.stack.depth }, scenes: { main: scene }, initial: 'main' });
app.start();
