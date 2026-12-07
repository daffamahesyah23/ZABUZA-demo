"""Generate the Chapter II parallax plates and object art.

  python3 tools/paint_chapter2.py            # every plate
  python3 tools/paint_chapter2.py dawn cave1 # selected plates

Plates are written to dist/assets/backgrounds/ch2/<map>-<layer>.png at the
native stage density: 360 px tall, one pixel per stage pixel. A layer with
parallax f is 640 + (world - 640) * f pixels wide, so it scrolls exactly from
its left edge to its right edge as the camera crosses the map.
The layer list for each map is mirrored in dist/scenery.js (`layered`).
"""
import sys, pathlib
import numpy as np
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from pixelkit import (Canvas, rgb, mix, hexof, ramp, bayer, noise1d, noise2d, below,
                      disc, poly, line_mask, canopy)

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / 'dist' / 'assets' / 'backgrounds' / 'ch2'
H = 360


def lw(world, f):
    return int(round(640 + (world - 640) * f))


# ---------------------------------------------------------------- shared parts
def sky(c, stops, horizon_y=230):
    """Banded sky. stops: list of colours from zenith to horizon."""
    ys = np.arange(H)[:, None] / horizon_y
    t = np.clip(ys, 0, 1) ** 1.15
    c.shaded(np.ones((H, c.w), bool), np.broadcast_to(1 - t, (H, c.w)), list(reversed(stops)), dither=.8)


def cloud_bank(c, x, y, w, h, seed, body, shade, light, rim=None):
    """A cumulus bank: bumps of varied size on a flat base, lit from the upper right."""
    rng = np.random.default_rng(seed)
    base = y + h
    ys, xs = np.mgrid[0:H, 0:c.w]
    m = np.zeros((H, c.w), bool)
    hl = np.zeros((H, c.w), bool)
    bumps = []
    cx = x
    while cx < x + w:
        edge = min(cx - x, x + w - cx) / (w / 2)
        r = h * (.35 + .65 * np.clip(edge * 1.6, .25, 1)) * rng.uniform(.6, 1)
        bumps.append((cx, base - r * .55, r))
        cx += r * rng.uniform(.7, 1.1)
    for bx, by, r in bumps:
        e = (xs - bx) ** 2 + (ys - by) ** 2 <= r * r
        m |= e
        hl |= ((xs - bx - r * .25) ** 2 + (ys - by + r * .3) ** 2 <= (r * .72) ** 2)
    m &= ys <= base
    c.paint(m, body)
    c.paint(m & hl, light)
    c.paint(m & (ys > base - max(2, h * .22)), shade)
    c.paint(m & ~np.roll(m, -1, axis=0), shade)
    if rim:
        c.paint(m & ~np.roll(m, 1, axis=0) & hl, rim)


def peaks(w, base, spec, seed, rough=6):
    """Mountain heights from (x, height, half_width) peaks plus a little roughness."""
    x = np.arange(w, dtype=np.float32)
    hgt = np.zeros(w, np.float32)
    for px_, ph, hw in spec:
        prof = np.clip(1 - np.abs(x - px_) / hw, 0, 1)
        prof = prof ** 1.25
        hgt = np.maximum(hgt, ph * prof)
    hgt += (noise1d(w, 11, seed=seed, octaves=3) - .5) * rough * (hgt > 2)
    return base - hgt


def mountains(c, heights, dark, light, snow=None, snow_depth=0, ridge_col=None, seed=0):
    """Crisp two-face mountains lit from the right."""
    m = below(heights, H)
    slope = np.gradient(noise1d(c.w, 3, seed=seed, octaves=1) * 0 + heights)
    sm = np.convolve(slope, np.ones(5) / 5, mode='same')
    lit = (sm > 0)[None, :] & m
    # Gullies: thin dark streaks that run down the lit faces.
    gul = (noise2d(c.w, H, 3, seed=seed) > .78) & lit
    c.paint(m, dark)
    c.paint(lit, light)
    ys = np.arange(H)[:, None]
    c.paint(gul & (ys > heights[None, :] + 6), dark)
    if snow:
        cap = m & (ys < heights[None, :] + snow_depth * (1 + (noise1d(c.w, 4, seed=seed + 1)[None, :] - .5)))
        top_peak = (heights < np.percentile(heights, 30))[None, :]
        c.paint(cap & top_peak & ~lit, snow[0])
        c.paint(cap & top_peak & lit, snow[1])
    if ridge_col:
        edge = m & ~np.roll(m, 1, axis=0)
        c.paint(edge, ridge_col)
    return m


def fade(c, y0, y1, color, a0, a1):
    """Atmospheric perspective: blend rows toward `color` from alpha a0 at y0 to a1 at y1."""
    col = rgb(color)
    for y in range(max(0, y0), min(H, y1)):
        t = a0 + (a1 - a0) * (y - y0) / max(1, (y1 - y0))
        row = c.a[y]
        on = row[:, 3] > 0
        row[on, :3] = row[on, :3] * (1 - t) + col * t


def forest_band(c, base, rmin, rmax, colors, seed, light=(.7, -.7), step=.8, outline=None, ry=.75):
    rng = np.random.default_rng(seed)
    blobs = []
    x = -rmax
    while x < c.w + rmax:
        r = rng.uniform(rmin, rmax)
        y = base[int(np.clip(x, 0, c.w - 1))] - r * rng.uniform(.2, .7)
        blobs.append((x, y, r, r * ry))
        x += r * step * rng.uniform(.7, 1.3)
    m = canopy(c, blobs, colors, light=light, outline=outline, seed=seed, clump=.5)
    fill = below(base, H)
    c.paint(fill & ~m, colors[0])
    return m | fill


def meadow(c, top, tones, seed, depth_scale=70, strokes=True):
    """Grass seen slightly from above: bands that darken toward the viewer."""
    ys = np.arange(H)[:, None]
    m = ys >= np.round(top)[None, :]
    d = (ys - top[None, :])
    wav = noise2d(c.w, H, 22, seed=seed, octaves=2)
    v = 1 - np.clip(d / depth_scale, 0, 1) - (wav - .5) * .35
    c.shaded(m, v, tones, dither=.5)
    c.paint(m & (d < 1.5), tones[-1])
    if strokes:
        rng = np.random.default_rng(seed)
        n = int(c.w * (H - top.min()) * .018)
        xs_ = rng.integers(0, c.w, n)
        ys_ = rng.integers(int(top.min()) + 3, H, n)
        for x, y in zip(xs_, ys_):
            if y < top[x] + 3:
                continue
            lv = 1 - min(1, (y - top[x]) / depth_scale)
            i = int(np.clip(lv * (len(tones) - 1), 0, len(tones) - 1))
            col = tones[min(len(tones) - 1, i + 1)]
            c.rect(x, y - 1, 1, 2, col)
    rng = np.random.default_rng(seed + 9)
    for x in range(c.w):
        if rng.random() < .3:
            y = int(round(top[x]))
            hh = rng.integers(1, 4)
            c.rect(x, y - hh, 1, hh, tones[-1] if hh < 3 else tones[-2])
    return m


def flowers(c, top, seed, rate, colours, depth=40):
    rng = np.random.default_rng(seed)
    for x in range(2, c.w - 2):
        if rng.random() < rate:
            y = int(top[x] + rng.uniform(4, depth) ** 1.0)
            col = colours[rng.integers(0, len(colours))]
            c.rect(x, y, 1, 1, col)
            if rng.random() < .4:
                c.rect(x + 1, y - 1, 1, 1, col)


def rock(w, h, seed, colors, moss=None):
    rng = np.random.default_rng(seed)
    c = Canvas(w, h)
    pts = []
    for i in range(9):
        a = np.pi + i * np.pi / 8
        r = rng.uniform(.78, 1)
        pts.append((w / 2 + np.cos(a) * w / 2 * r, h + np.sin(a) * h * r))
    pts += [(w, h), (0, h)]
    m = poly(w, h, pts)
    ys, xs = np.mgrid[0:h, 0:w]
    v = 1.05 - (xs / w) * .5 - (ys / h) * .6
    c.shaded(m, v, colors, dither=.15)
    if moss:
        top = m & ~np.roll(m, 2, axis=0)
        c.paint(top & (xs < w * .7), moss)
    c.outline(m, colors[0], sides=('left', 'right', 'top'))
    return c


def tuft(w, h, seed, colors):
    rng = np.random.default_rng(seed)
    c = Canvas(w, h)
    for i in range(int(w * 1.1)):
        x0 = rng.uniform(1, w - 1)
        hh = rng.uniform(h * .35, h)
        lean = rng.uniform(-3, 3)
        col = colors[min(len(colors) - 1, int(hh / h * len(colors)))]
        for k in range(int(hh)):
            t = k / hh
            c.px(x0 + lean * t * t, h - 1 - k, col)
    return c


def broadleaf(w, h, seed, leaves, bark, light=(.7, -.7), crown=1.0, lean=0, trunk_w=5):
    """A single broad-leaf tree on its own canvas (feet at bottom centre)."""
    rng = np.random.default_rng(seed)
    c = Canvas(w, h)
    fx = w // 2
    th = int(h * .45)
    tm = poly(w, h, [(fx - trunk_w, h), (fx - trunk_w * .55 + lean, h - th), (fx + trunk_w * .55 + lean, h - th), (fx + trunk_w, h)])
    xs = np.arange(w)
    c.shaded(tm, np.broadcast_to(np.clip((xs - fx + trunk_w) / (2 * trunk_w), 0, 1)[None, :], (h, w)), bark, dither=0)
    cx, cy = fx + lean, h - th - 4
    blobs = []
    for i in range(int(5 + 4 * crown)):
        a = rng.uniform(np.pi, 2 * np.pi) if i else -np.pi / 2
        d = rng.uniform(.2, 1) if i else 0
        blobs.append((cx + np.cos(a) * d * 20 * crown, cy - 8 * crown + np.sin(a) * d * 12 * crown + 6, rng.uniform(9, 14) * crown, rng.uniform(7, 11) * crown))
    blobs.sort(key=lambda b: -b[1])
    canopy(c, blobs, leaves, light=light, seed=seed)
    return c, fx


# ---------------------------------------------------------------- Campfire Hill
DAWN_W = 1920
DAWN_GROUND = 300
CAMP_X = 520


def paint_dawn():
    W = DAWN_W
    # Sky: cool upper blue warming to peach at the horizon, morning sun on the right.
    c = Canvas(640, H, '#000000')
    sky(c, ['#4a78b8', '#5f8cc6', '#7ea2cf', '#a3b8d6', '#cbc8d4', '#ead3c2', '#f6dcb4'], horizon_y=238)
    ys, xs = np.mgrid[0:H, 0:640]
    th = bayer(640, H)
    for r, col, lim in ((44, '#f8e2b8', .25), (30, '#fae7c2', .6), (20, '#fcefd2', 1.1)):
        c.paint((((xs - 486) ** 2 + (ys - 204) ** 2) <= r * r) & (th < lim), col)
    c.paint(((xs - 486) ** 2 + (ys - 204) ** 2) <= 11 * 11, '#fff6e2')
    for x, y, w, h, s in ((18, 44, 170, 26, 1), (250, 96, 110, 15, 2), (420, 38, 180, 30, 3), (60, 150, 100, 12, 4), (560, 128, 90, 13, 5), (330, 170, 70, 9, 6)):
        cloud_bank(c, x, y, w, h, s, '#f1d3c7', '#c7a6b5', '#fdebdc', rim='#fff6ea')
    c.save(OUT / 'dawn-sky.png', opaque=True)

    # Far mountains: a snowy massif on the left (as seen from the Chapter I camp), lower ranges east.
    w = lw(W, .08)
    c = Canvas(w, H)
    h1 = peaks(w, 214, [(90, 96, 120), (170, 78, 90), (240, 52, 80), (430, 40, 110), (560, 58, 120), (700, 34, 90)], seed=4)
    mountains(c, h1, '#8d93b8', '#b8b5cf', snow=['#d9dbea', '#f5f1f1'], snow_depth=16, seed=4)
    h2 = peaks(w, 226, [(40, 30, 90), (300, 26, 130), (480, 34, 140), (680, 30, 110)], seed=8, rough=4)
    mountains(c, h2, '#8f9fb4', '#b0bdc8', seed=8)
    fade(c, 150, 236, '#f1d9c0', .05, .55)
    c.save(OUT / 'dawn-far.png')

    # The valley: hazy hills, the lake of Teluknaga with stilt houses and a waterfall cliff.
    w = lw(W, .22)
    c = Canvas(w, H)
    hills = peaks(w, 244, [(60, 30, 150), (260, 18, 160), (470, 24, 150), (700, 20, 160), (880, 26, 140)], seed=21, rough=3)
    forest_band(c, hills, 5, 8, ['#5c7e74', '#6f8f80', '#8aa592'], seed=22)
    fade(c, 210, 250, '#ecd5b9', .45, .2)
    lake_top = 246
    xs_ = np.arange(w)
    shore = lake_top + 3 + (noise1d(w, 50, seed=5) - .5) * 6
    ys = np.arange(H)[:, None]
    lm = (ys >= shore[None, :]) & (ys < 274)
    v = np.clip((ys - lake_top) / 28, 0, 1)
    c.shaded(lm, np.broadcast_to(v, (H, w)), ['#f2dcc0', '#bdd0d2', '#8fb0bf', '#6e94ad'], dither=.6)
    rng = np.random.default_rng(31)
    for i in range(320):
        x, y = rng.integers(0, w), rng.integers(lake_top + 2, 272)
        if lm[y, x]:
            c.rect(x, y, rng.integers(2, 7), 1, '#fbecd0' if abs(x - w * .56) < 140 else '#d8e5e4')
    # Shores with stilt villages.
    for vx, n in ((int(w * .30), 7), (int(w * .62), 8)):
        sx = vx - 10
        c.rect(sx, 253, n * 12 + 20, 3, '#6d8a62')
        c.rect(sx, 256, n * 12 + 20, 1, '#a8a68a')
        for k in range(n):
            hx = vx + k * 12 + rng.integers(-1, 2)
            hy = 254 + rng.integers(-1, 2)
            c.rect(hx + 1, hy - 1, 1, 4, '#4d3a2e')
            c.rect(hx + 7, hy - 1, 1, 4, '#4d3a2e')
            c.rect(hx, hy - 6, 9, 5, '#8a6249')
            c.rect(hx + 3, hy - 4, 2, 2, '#e8c17c' if k % 3 == 0 else '#5b4335')
            c.rect(hx - 1, hy - 8, 11, 2, '#b07a4e')
            c.rect(hx + 1, hy - 10, 7, 2, '#c48a58')
            c.rect(hx + 3, hy - 11, 3, 1, '#d69f68')
            c.rect(hx + 1, hy + 3, 7, 1, '#9ab7c0')
        for k in range(4):
            px_ = vx + rng.integers(-8, n * 12 + 8)
            top_ = 236 + rng.integers(-2, 3)
            c.rect(px_, top_, 1, 252 - top_, '#5a4b3e')
            for dx, dy in ((-3, 1), (-2, 0), (-1, -1), (0, -1), (1, -1), (2, 0), (3, 1), (-4, 2), (4, 2)):
                c.px(px_ + dx, top_ + dy, '#56785a')
    # Waterfall cliff to the west of the lake.
    cl = Canvas(w, H)
    cliff = np.full(w, 999.0)
    cliff[:150] = 214 + np.linspace(0, 30, 150) + (noise1d(150, 8, seed=7) - .5) * 8
    cm = below(cliff, H) & (ys < 266)
    vv = np.broadcast_to(np.linspace(.9, .2, w)[None, :], (H, w)) + noise2d(w, H, 6, seed=8) * .3
    cl.shaded(cm, vv, ['#6f6b6c', '#8c8382', '#ab9e94', '#c8b8a6'], dither=.2)
    canopy(cl, [(x, cliff[x] - 2, 6, 5) for x in range(3, 148, 8)], ['#4b6b59', '#638466', '#86a37c'], seed=9, light=(.7, -.7))
    fall = (np.abs(xs_ - 96) < 3)[None, :] & cm
    cl.paint(fall, '#e2ecec')
    cl.paint(fall & (bayer(w, H) < .25), '#b7cbd0')
    mist = disc(w, H, 96, 266, 14, 4)
    cl.paint(mist & (bayer(w, H) < .55), '#e8eeea')
    c.stamp(cl, 0, 0)
    fade(c, 236, 276, '#ecd8be', .18, .05)
    c.save(OUT / 'dawn-valley.png')

    # Forest canopy on the slope below the hilltop, between the lake and the meadow.
    w = lw(W, .5)
    c = Canvas(w, H)
    base = 284 + (noise1d(w, 80, seed=40) - .5) * 10 - np.clip((np.arange(w) - w * .62) / (w * .38), 0, 1) * 22
    forest_band(c, base, 9, 15, ['#26422f', '#2f5136', '#3c633e', '#52794a', '#6e9259'], seed=41, light=(.7, -.7))
    fade(c, 250, 300, '#e3cfa8', .22, .05)
    c.save(OUT / 'dawn-hills.png')

    # The walkable hilltop.
    w = W
    c = Canvas(w, H)
    xs = np.arange(w)
    top = DAWN_GROUND - 5 + (noise1d(w, 40, seed=50) - .5) * 3
    meadow(c, top, ['#2f5130', '#3e6436', '#4f773c', '#668d45', '#7fa64f', '#a2c463'], seed=51, depth_scale=64)
    flowers(c, top, 52, .035, ['#f5edd2', '#eab9a7', '#e0d482', '#b9a7d8'])
    rng = np.random.default_rng(53)
    # A footpath begins east of the camp and runs down toward Everwold.
    ys = np.arange(H)[:, None]
    pw = 2.5 + noise1d(w, 30, seed=54) * 2
    path = (np.abs(ys - (DAWN_GROUND + 4)) < pw[None, :]) & (xs[None, :] > CAMP_X + 120)
    path &= (xs[None, :] > CAMP_X + 120 + noise2d(w, H, 3, seed=55) * 30)
    c.shaded(path, noise2d(w, H, 3, seed=56) * .5 + .3, ['#8b7652', '#a38c63', '#bba477'], dither=.2)
    # The great camp tree, east of the fire as in the Chapter I night camp.
    tw, tht = 380, 296
    tree = Canvas(tw, tht)
    T = tw // 2 + 10
    trunk = poly(tw, tht, [(T - 17, tht), (T - 11, tht - 70), (T - 9, tht - 150), (T + 9, tht - 150), (T + 11, tht - 70), (T + 19, tht)])
    roots = (poly(tw, tht, [(T - 40, tht), (T - 14, tht - 30), (T - 8, tht - 14), (T - 22, tht)]) |
             poly(tw, tht, [(T + 12, tht - 22), (T + 46, tht), (T + 18, tht)]))
    limbs = (line_mask(tw, tht, [(T - 2, tht - 140), (T - 30, tht - 188), (T - 84, tht - 214)], 7) |
             line_mask(tw, tht, [(T + 2, tht - 140), (T + 34, tht - 192), (T + 96, tht - 212)], 7) |
             line_mask(tw, tht, [(T, tht - 150), (T + 6, tht - 224)], 6))
    tm = trunk | roots | limbs
    xx = np.broadcast_to(np.arange(tw)[None, :], (tht, tw))
    tv = np.clip((xx - (T - 20)) / 40, 0, 1)
    tree.shaded(tm, tv, ['#3a2a24', '#523b2e', '#6c4f3a', '#8a6a4c'], dither=0)
    for gx in (T - 9, T - 2, T + 6):
        g = line_mask(tw, tht, [(gx, tht - 4), (gx + 1, tht - 60), (gx - 1, tht - 140)], 1) & trunk
        tree.paint(g, '#3f2e26')
    tree.outline(tm, '#2a1e1a', sides=('left',))
    blobs = []
    for cx, cy, rx, ry in ((T - 110, tht - 214, 44, 20), (T + 112, tht - 214, 48, 21), (T - 50, tht - 234, 56, 24),
                           (T + 50, tht - 236, 58, 24), (T, tht - 252, 62, 24), (T - 128, tht - 200, 30, 14),
                           (T + 138, tht - 202, 32, 14), (T - 70, tht - 210, 40, 16), (T + 70, tht - 212, 42, 16)):
        blobs.append((cx, cy, rx, ry))
    crown = canopy(tree, blobs, ['#264530', '#2f5637', '#3f6b40', '#56844a', '#77a25a', '#9ec06c'], light=(.75, -.65), seed=61, clump=.2)
    tree.outline(crown, '#1f3727', sides=('bottom',))
    for vx in range(T - 150, T + 170, 9):
        if rng.random() < .5:
            yb = int(np.argmax(crown[:, vx][::-1]))
            ybot = tht - 1 - yb if crown[:, vx].any() else None
            if ybot:
                ln = rng.integers(8, 34)
                for k in range(ln):
                    tree.px(vx + (k // 9) % 2, ybot + k, '#5e8a44' if k < ln - 2 else '#86ae58')
    c.stamp(tree, CAMP_X + 150 - T, DAWN_GROUND + 1 - tht)
    for x, s, sd in ((70, 24, 1), (240, 14, 2), (1030, 20, 3), (1290, 28, 4), (1520, 13, 5), (1740, 22, 6)):
        r = rock(s, int(s * .55), sd, ['#4a4847', '#6f6c66', '#938f83', '#b7b2a2'], moss='#7c9a52')
        c.stamp(r, x, int(top[x]) - r.h + 4)
    for x in range(20, w, 60):
        if rng.random() < .55 and abs(x - CAMP_X) > 60:
            t = tuft(16, 8, int(x), ['#46703a', '#66903f', '#8fb256', '#b5cf70'])
            c.stamp(t, x, int(top[x]) - 7)
    # Young trees where the hill turns down toward Everwold.
    for k, (x, sc) in enumerate(((1380, .8), (1505, 1.0), (1600, .85), (1735, 1.1), (1860, .95))):
        t, fx = broadleaf(120, 150, 70 + k, ['#28452f', '#33573a', '#457046', '#5e8b51', '#80a964'], ['#3a2b22', '#59402f', '#785a40'], crown=sc, trunk_w=4)
        c.stamp(t, x - fx, DAWN_GROUND + 1 - 150)
    c.save(OUT / 'dawn-ground.png')

    # Foreground grass that passes in front of the walkers.
    w = lw(W, 1.2)
    c = Canvas(w, H)
    for x in range(0, w, 1):
        if rng.random() < .022:
            t = tuft(rng.integers(12, 26), rng.integers(12, 26), x, ['#1d311f', '#26402a', '#335536'])
            c.stamp(t, x, H - t.h + 3)
    c.save(OUT / 'dawn-front.png')


PLATES = {'dawn': paint_dawn}

if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for key in (sys.argv[1:] or PLATES):
        PLATES[key]()
        print('painted', key)
