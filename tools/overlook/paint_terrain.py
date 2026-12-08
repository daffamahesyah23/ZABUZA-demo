#!/usr/bin/env python3
"""Kingdom Overlook terrain: the walkable cliff-top meadow in front of the user's background painting.

The ground layer (dist/assets/backgrounds/ch2/overlook-ground.png, 2122x360, RGBA, transparent above the grass)
scrolls 1:1 with the camera. The background (overlook-bg.png) is the user's painting, drawn at stage height behind
it at .25 of the camera's speed (scenery.js), so the great dome stands centred where the capital cutscene stops.

Dusk-lit olive-gold meadow (colours sampled from the background's cliff top and mauve rock) with tufted top edge and flower patches over a bank of packed stones in dark earth, a few grey stone
clusters on the grass. 1 art px = 1 stage px, ramps lit from the upper left, 2x2 ordered dithering. Deterministic.
Usage:
    python3 tools/overlook/paint_terrain.py [--out dist/assets/backgrounds/ch2] [--preview shot.png --cam 0,830,1480]
"""
import argparse, math
import numpy as np
from PIL import Image

H = 360; GROUND = 300; WORLD = 2120; W = 640; BG_RATE = .25  # as scenes.overlook in scenery.js

def hexes(*cs): return [tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)) for c in cs]
MEADOW = hexes('#33361f', '#4a4a28', '#6e6c3c', '#83783e', '#a98a3b', '#bb9a3a', '#dcb64c')
EARTH = hexes('#1f1a2a', '#2b2338', '#3a3048')
ROCK = hexes('#3a3048', '#4c3d5a', '#5e4760', '#75525f', '#8a6066', '#a37670')
FLOWER = hexes('#7a5aa0', '#a184c4', '#e8c8d8', '#fbe9d6', '#f2c95a')

B2 = (np.array([[0, 2], [3, 1]]) + .5) / 4  # ordered threshold, applied in 2x2 clusters
def bayer(h, w):
    y, x = np.mgrid[0:h, 0:w]
    return B2[(y // 2) % 2, (x // 2) % 2]

class Layer:
    def __init__(s, w): s.w = w; s.a = np.zeros((H, w, 4), np.uint8); s.B = bayer(H, w); s.Y, s.X = np.mgrid[0:H, 0:w]
    def put(s, mask, idx, ramp, alpha=255):
        r = np.array(ramp, np.uint8); idx = np.clip(np.broadcast_to(idx, mask.shape), 0, len(ramp) - 1)
        s.a[mask, :3] = r[idx[mask]]; s.a[mask, 3] = alpha
    def tone(s, mask, t, ramp, alpha=255):
        """t in 0..1 (shade..lit), quantised over the ramp with 2x2 ordered dither"""
        n = len(ramp); q = np.floor(np.clip(t, 0, 1) * (n - 1) + s.B).astype(int)
        s.put(mask, q, ramp, alpha)
    def rect(s, x0, y0, x1, y1, c):
        x0, x1, y0, y1 = max(0, int(x0)), min(s.w, int(x1)), max(0, int(y0)), min(H, int(y1))
        if x0 < x1 and y0 < y1: s.a[y0:y1, x0:x1, :3] = c; s.a[y0:y1, x0:x1, 3] = 255
    def save(s, path): Image.fromarray(s.a, 'RGBA').save(path, optimize=True)

def noise1(n, scale, octaves, seed, persist=.5):
    rng = np.random.default_rng(seed); out = np.zeros(n); amp = 1; tot = 0
    for o in range(octaves):
        step = max(2, scale / (2 ** o)); pts = rng.uniform(-1, 1, int(n / step) + 3)
        x = np.arange(n) / step; i = np.floor(x).astype(int); f = x - i; f = f * f * (3 - 2 * f)
        out += amp * (pts[i] * (1 - f) + pts[i + 1] * f); tot += amp; amp *= persist
    return out / tot

def noise2(h, w, cell, seed):
    rng = np.random.default_rng(seed)
    small = rng.uniform(0, 255, (h // cell + 3, w // cell + 3)).astype(np.uint8)
    big = Image.fromarray(small).resize(((w // cell + 3) * cell, (h // cell + 3) * cell), Image.BICUBIC)
    return np.asarray(big, np.float32)[:h, :w] / 255

def voronoi(h, w, cell, seed, squash=1.25):
    if squash != 1.25:  # flatter cells: work on a taller field and sample it
        hh = int(h * squash / 1.25) + 1; ids, d1, d2 = voronoi(hh, w, cell, seed); r = (np.arange(h) * squash / 1.25).astype(int)
        return ids[r], d1[r] * 1.25 / squash, d2[r] * 1.25 / squash
    """jittered-grid cells: (id, distance to the nearest seed, distance to the second): cracks where d2-d1 is small"""
    rng = np.random.default_rng(seed); gh, gw = h // cell + 3, w // cell + 3
    jx = rng.uniform(.1, .9, (gh, gw)); jy = rng.uniform(.1, .9, (gh, gw))
    Y, X = np.mgrid[0:h, 0:w]; cy, cx = Y // cell, X // cell
    d1 = np.full((h, w), 1e9); d2 = np.full((h, w), 1e9); ids = np.zeros((h, w), int)
    for oy in (-1, 0, 1):
        for ox in (-1, 0, 1):
            gy = np.clip(cy + oy, 0, gh - 1); gx = np.clip(cx + ox, 0, gw - 1)
            sx = (gx + jx[gy, gx]) * cell; sy = (gy + jy[gy, gx]) * cell
            d = np.hypot(X - sx, (Y - sy) * 1.25)
            closer = d < d1
            d2 = np.where(closer, d1, np.minimum(d2, d)); d1 = np.where(closer, d, d1); ids = np.where(closer, gy * gw + gx, ids)
    return ids, d1, d2

def rock(L, cx, base, w, h, seed, ramp=ROCK):
    """a stone: an angular silhouette from overlapping chamfered boxes, faceted planes lit from the upper left"""
    rng = np.random.default_rng(seed); m = np.zeros((H, L.w), bool)
    for i in range(5):
        bw = w * rng.uniform(.35, .65); bh = h * rng.uniform(.45, 1)
        x0 = cx - w / 2 + rng.uniform(0, w - bw); y0 = base - bh
        cut = rng.uniform(.15, .35) * bh
        box = (L.X >= x0) & (L.X < x0 + bw) & (L.Y >= y0) & (L.Y < base)
        corner = ((L.X - x0) + (L.Y - y0) < cut) | ((x0 + bw - L.X) + (L.Y - y0) < cut)
        m |= box & ~corner
    ids, d1, d2 = voronoi(H, L.w, max(5, int(min(w, h) * .45)), seed)
    face = np.random.default_rng(seed + 9).uniform(-.25, .25, ids.max() + 1)
    ux = (L.X - cx) / (w / 2); uy = (L.Y - (base - h)) / h
    top = m & ~np.roll(m, 2, axis=0)
    t = .78 - .28 * ux - .3 * uy + face[ids] - .35 * (d2 - d1 < 1.2) + .15 * top
    L.tone(m, t, ramp)
    return m

def meadow(L, top, foot, seed, lit=0.0, flowers=0.0):
    """golden cliff-top meadow: tufted top edge, light grass, scattered flower patches"""
    n = noise2(H, L.w, 6, seed); blades = noise2(H, L.w, 1, seed + 1)
    tuft = (noise1(L.w, 3, 1, seed + 3) > .1) * 2 + (noise1(L.w, 2, 1, seed + 4) > .5) * 1
    edge = top[None, :] - tuft[None, :]
    m = (L.Y >= edge) & (L.Y < foot)
    depth = np.clip((L.Y - top[None, :]) / 40, 0, 1)
    streak = ((L.X + (L.Y * 3) // 7) % 6 < 1) & (blades > .55)
    t = .8 + lit - .25 * depth + .35 * (n - .5) - .25 * streak - .15 * (L.Y < top[None, :] + 3)  # a shaded rim: no bright line along the top
    L.tone(m, t, MEADOW)
    rng = np.random.default_rng(seed + 2)
    for _ in range(int(L.w * flowers)):  # patches of 4-10 flowers of one colour
        x0 = int(rng.integers(4, L.w - 8))
        if top[x0] >= foot - 6: continue
        y0 = top[x0] + rng.uniform(3, max(4, (foot - top[x0]) * .85)); c = int(rng.choice([0, 1, 2, 3, 3, 4]))
        for _ in range(int(rng.integers(4, 11))):
            x = int(x0 + rng.normal(0, 5)); y = int(y0 + rng.normal(0, 2))
            if 0 <= x < L.w - 2 and top[min(x, L.w - 1)] + 2 < y < foot - 2:
                L.rect(x, y, x + 2, y + 1, FLOWER[c]); L.rect(x, y + 1, x + 1, y + 2, FLOWER[max(0, c - 1)] if c < 3 else FLOWER[2])
    return m

def paint_ground():
    L = Layer(WORLD + 2); rng = np.random.default_rng(100)
    top = GROUND - 5 + 2 * noise1(L.w, 30, 2, 101)
    meadow(L, top, 324, 102, lit=.06, flowers=.05)
    # tufts over the top edge, so the meadow grows up into the painting instead of ending on a line: clumps of
    # blades 2 px wide at the root and 1 px at the tip, dark olive at the root (the painting's valley green) and
    # lit toward the tip, leaning a little; taller and denser where the clump noise is high
    clump = noise1(L.w, 14, 2, 120)
    for x in range(0, L.w - 2):
        c = clump[x]
        if rng.random() > .3 + .45 * (c > 0): continue
        h = int(rng.integers(3, 6) + max(0, c) * 9); lean = int(rng.integers(-1, 2)); y = int(top[x]) + 2
        for k in range(h):
            xx = x + (lean * k) // 3; w = 2 if k < h * .6 else 1
            tone = 1 + (k * 4) // max(1, h) + (1 if rng.random() < .25 else 0)
            L.rect(xx, y - k - 1, xx + w, y - k, MEADOW[min(5, tone)])
    # the bank under the path: broad flat stones laid in dark earth, lit along their tops, moss on the upper course
    edge = 318 + 3 * noise1(L.w, 9, 2, 103)
    bank = L.Y >= edge[None, :]
    ids, d1, d2 = (a[:, 40:40 + L.w] for a in voronoi(H, L.w + 80, 22, 104, squash=1.8))  # padded: no seam at the map's ends
    face = np.random.default_rng(105).uniform(-.18, .22, ids.max() + 1)
    crack = (d2 - d1 < 1.8)
    stone = bank & ~crack
    lit_top = stone & (np.roll(ids, 2, axis=0) != ids)
    dark_foot = stone & (np.roll(ids, -2, axis=0) != ids)
    ty = np.clip((L.Y - 318) / 42, 0, 1); n = noise2(H, L.w, 3, 106); grain = noise2(H, L.w, 2, 107)
    L.tone(bank & crack, .7 - .8 * ty, EARTH)
    L.tone(stone, .62 + face[ids] - .5 * ty + .28 * lit_top - .22 * dark_foot + .14 * (grain - .5), ROCK)
    moss = stone & (L.Y < edge[None, :] + 10 + 8 * n) & (n > .48) & ~dark_foot
    L.tone(moss, .25 + .6 * n, MEADOW[:5])
    # the grass lip rolls over the bank, with roots and tufts hanging down
    lip = bank & (L.Y < edge[None, :] + 3); L.tone(lip, .2 + .3 * n, MEADOW)
    for x in range(0, L.w - 2, 2):
        if rng.random() < .3:
            k = int(rng.integers(2, 8)); y0 = int(edge[x]) + 2
            L.rect(x, y0, x + 1, y0 + k, MEADOW[int(rng.integers(1, 4))])
    # grey stone clusters resting on the meadow
    for i, (x, w, h) in enumerate([(130, 34, 18), (162, 20, 11), (420, 24, 12), (690, 40, 22), (725, 22, 12), (1010, 18, 9), (1290, 28, 15), (1560, 44, 24), (1598, 22, 11), (1905, 26, 13)]):
        rock(L, x, int(top[x]) + 4, w, h, 110 + i)
    return L

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default='dist/assets/backgrounds/ch2')
    ap.add_argument('--preview'); ap.add_argument('--cam', default='0', help='camera x, or several comma-separated')
    a = ap.parse_args()
    L = paint_ground(); L.save(f'{a.out}/overlook-ground.png')
    if a.preview:  # composite over the background as scenery.js does
        bg = Image.open(f'{a.out}/overlook-bg.png').convert('RGBA')
        shots = []
        for cam in [float(c) for c in a.cam.split(',')]:
            img = Image.new('RGBA', (W, H), (0, 0, 0, 255)); ox = round(cam * BG_RATE)
            img.alpha_composite(bg.crop((ox, 0, ox + W, H))); img.alpha_composite(Image.fromarray(L.a, 'RGBA').crop((int(cam), 0, int(cam) + W, H)))
            shots.append(img)
        sheet = Image.new('RGBA', (W, H * len(shots)))
        for i, s in enumerate(shots): sheet.paste(s, (0, i * H))
        sheet.convert('RGB').save(a.preview)

if __name__ == '__main__':
    main()
