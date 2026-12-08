// @ts-check
// ZABUZA Chapter II — the portal on the path beyond the Heartwood gate. 22 cells of 96 × 96 on black, five a row,
// the rift's centre at (48, 50): opening 0–7 (a crack of light that tears wide), swirling 8–15 (a seamless loop: six
// strands turn one sixth of a turn), closing 16–21 (it pinches to a line, flashes, sheds sparks). The game draws the
// dark core itself (portal.js) and lays these cells over it with straight alpha (tools/pixelcore/portal/alpha.py).
import plan from './plan.json' with { type: 'json' };
import { createApp, setFrame, bakeScene, blockoutScene, buildPalette, registerPalette, rampFrom, rampAt, hash2, Z } from './engine/pixelcore.js';
const [W, H] = plan.size; setFrame(W, H);
const B = blockoutScene(plan, { view: [W, H] });
for (const l of B.stack.layers) l.parallax = 1;
const L = B.layerOf;
const GLOW = rampFrom([0x000000, 0x08140c, 0x163020, 0x2c5a34, 0x5a9446, 0xa8cc6a, 0xe4f0b0, 0xfffbe8], 30);
const TEAL = rampFrom([0x000000, 0x061818, 0x0e3434, 0x1e5a56, 0x3c8a80, 0x7ec4b4], 16);
registerPalette('fx', buildPalette({ colors: [...TEAL, ...GLOW] }));
const ENV = { palette: 'fx', sky: { top: [0, 0, 0], bottom: [0, 0, 0] }, ambient: { near: [0, 0, 0], far: [0, 0, 0] },
  sun: { intensity: 0 }, gi: { sky: [0, 0, 0], emissiveGain: 0 }, dark: 0, darkFar: 0, emissiveGain: 0.9, litClamp: 0.6,
  bloom: { threshold: 1, intensity: 0, radius: 1, halo: 0 }, toe: [0, 0, 0, 1] };
let pb = /** @type {any} */ (null), OX = 0, OY = 0;
const CX = 48, CY = 50, RX = 21, RY = 38;
/** one glowing px; s the tone 0 … 1, e the strength 0 … 1; teal for the deep swirl inside */
function glow(x, y, s, e, teal = false) { if (e <= 0.04) return; x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x > 95 || y > 95) return;
  const ramp = teal ? TEAL : GLOW, n = ramp.length - 1;
  pb.brush({ z: Z.PROP, occ: 0, nx: 0, ny: 0, emis: Math.round(40 + 200 * Math.min(1, e)) }).put(OX + x, OY + y, rampAt(ramp, Math.round(n * 0.3 + n * 0.68 * Math.max(0, Math.min(1, s))))); }
/** the rift at scale sx (width) × sy (height); phase turns the rim's six strands, psi the inner arms (radians) */
function rift(sx, sy, phase, psi, power = 1) {
  const rx = RX * sx, ry = RY * sy; if (rx < 0.6 || ry < 1) return;
  for (let y = Math.floor(-ry * 1.15); y <= Math.ceil(ry * 1.15); y++) for (let x = Math.floor(-rx * 1.2); x <= Math.ceil(rx * 1.2); x++) {
    const ρ = Math.hypot((x + 0.5) / rx, (y + 0.5) / ry), θ = Math.atan2((y + 0.5) / ry, (x + 0.5) / rx);
    if (ρ > 1.12) continue;
    if (ρ > 0.8) { // the rim: a band peaked just inside the edge; six strands run round it, bright heads, long tails
      const band = Math.max(0, 1 - Math.abs(ρ - 0.97) / 0.15), f = ((((θ - phase) / (Math.PI / 3)) % 1) + 1) % 1, head = Math.exp(-f * 3.2);
      const e = band * (0.35 + 0.65 * head) * power; glow(CX + x, CY + y, 0.35 + 0.65 * head * band, e); continue; }
    // inside: two arms of teal wind toward a bright eye; between them the dark shows through
    const arm = 0.5 + 0.5 * Math.sin(2 * θ + 7 * ρ - psi), e = (0.18 + 0.5 * arm ** 3) * (0.55 + 0.45 * ρ) * power;
    glow(CX + x, CY + y, 0.25 + 0.6 * arm, e, true);
    if (ρ < 0.16) glow(CX + x, CY + y, 0.9, power * (1 - ρ / 0.16), true);
  }
}
/** motes pulled in from outside the rim, n of them at loop time τ in 0 … 1 */
function motes(τ, power = 1, n = 14) {
  for (let m = 0; m < n; m++) { const a0 = hash2(m, 1, 9) * Math.PI * 2, k = (τ + hash2(m, 2, 9)) % 1, r = 1.9 - k * 1.0, a = a0 + k * 1.4;
    const x = CX + Math.cos(a) * RX * r, y = CY + Math.sin(a) * RY * r * 0.8, e = power * Math.sin(k * Math.PI) * 0.9;
    glow(x, y, 0.6 + 0.4 * k, e); glow(x + 1, y, 0.5 + 0.4 * k, e * 0.8); glow(x, y + 1, 0.4, e * 0.6); }
}
function cell(i) {
  OX = (i % 5) * 96; OY = Math.floor(i / 5) * 96;
  if (i < 8) { const k = i / 7, e = k < 0.25 ? 0 : (k - 0.25) / 0.75, ease = 1 - (1 - e) ** 3;
    // a crack of light first, then it tears open
    const crack = Math.min(1, k / 0.3);
    if (ease < 0.6) for (let y = -RY; y <= RY; y++) { const t = Math.abs(y) / RY; if (t > crack) continue; const x = Math.round(Math.sin(y * 0.7 + i) * 1.5);
      glow(CX + x, CY + y, 1 - t * 0.5, (1 - t) * (1 - ease / 0.6)); glow(CX + x + 1, CY + y, 0.6, (1 - t) * 0.6 * (1 - ease / 0.6)); }
    if (ease > 0) { rift(ease, 0.35 + 0.65 * Math.min(1, ease * 1.4), i * 0.18, i * 0.5, 0.5 + 0.5 * ease); motes(k, ease, 8); }
    return; }
  if (i < 16) { const τ = (i - 8) / 8; rift(1, 1, τ * Math.PI / 3, τ * Math.PI * 2, 1); motes(τ, 1); return; }
  const k = (i - 16) / 5;
  if (k < 0.6) { const s = 1 - k / 0.6; rift(s * s, 0.5 + 0.5 * s, k * 3, k * 6, 1); }
  if (k >= 0.4 && k < 0.8) { const f = 1 - Math.abs(k - 0.6) / 0.2; for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) { const d = Math.hypot(x * 1.6, y * 0.7); if (d < 7 * f) glow(CX + x, CY + y, 1, f * (1 - d / 8)); } }
  if (k >= 0.6) { const q = (k - 0.6) / 0.4; for (let m = 0; m < 14; m++) { const a = m / 14 * Math.PI * 2, v = 10 + hash2(m, 5, 1) * 20; glow(CX + Math.cos(a) * v * q, CY + Math.sin(a) * v * q * 0.8 + 6 * q * q, 0.8, 1 - q); } }
}
const stages = [{ name: 'portal', paint(/** @type {any} */ ctx) { pb = ctx.layers[L.play]; for (let i = 0; i < 22; i++) cell(i); pb.brush({ emis: 0 }); } }];
const scene = (/** @type {any} */ app) => ({ camera: { x: 0, y: 0 }, enter() {
  const baked = bakeScene({ layers: B.stack.layers, stages, view: [W, H], size: [W, H], seed: 11 });
  app.renderer.setEnvironment(ENV); app.renderer.preloadPalette('fx'); app.setLayers(baked); }, render() {},
  boxes: () => Array.from({ length: 22 }, (_, i) => ({ name: 'cell' + i, x: (i % 5) * 96, y: Math.floor(i / 5) * 96, w: 96, h: 96 })) });
const app = await createApp({ canvas: /** @type {HTMLCanvasElement} */ (document.getElementById('view')), width: W, height: H, seed: 11, rendererOptions: { depth: B.stack.depth }, scenes: { main: scene }, initial: 'main' });
app.start();
