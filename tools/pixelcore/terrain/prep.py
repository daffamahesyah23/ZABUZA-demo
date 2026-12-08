"""Terrain maps for the pixelcore terrain page (main.js).

  python3 prep.py BASEDIR OUTDIR [key ...]

BASEDIR holds <key>.png: each map's background exactly as the game draws it, world width × 360 (tools/pixelcore/terrain
dump.py). For every map this finds the terrain the characters walk on (below `top`), sorts each of its px into a
material by colour (grass, dirt, stone, wood, moss) and leaves out everything that is not plain ground: water, the
bridge, rocks and plants painted on the ground, posts, stairs (`keep` boxes and any px far from its material's colours).
It writes OUTDIR/<key>.png (R material id, G the tone step in that material's ramp, B height, A 255 on terrain) and
OUTDIR/<key>.json (the ramps, taken from the painting's own colours, and the key light). The page repaints those px; the
game draws the result over the painting, so its shapes, objects and sky stay the user's.
"""
import json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageFilter

MATS = ['none', 'grass', 'dirt', 'stone', 'wood', 'moss']
# top: the first row of terrain (a number, or [[x, y], …] joined by straight lines). keep: [x0, y0, x1, y1] boxes left
# as painted. use: which materials the map has; others fall to the nearest allowed. key: azimuth, elevation (keyLight),
# colour. tol: how far (Oklab-ish) a px may sit from its material's colours before it counts as an object.
SPEC = {
 'bedroom': dict(top=292, use=['wood'], key=(60, 40, '#ffd9a0')),
 'village': dict(water=True, top=290, use=['grass', 'dirt'], keep=[[1100, 280, 1400, 360], [0, 330, 110, 360], [560, 340, 640, 360]], key=(60, 50, '#fff1d0')),
 'tree': dict(water=True, top=291, use=['grass', 'dirt'], keep=[[0, 318, 120, 360], [610, 318, 700, 360], [60, 330, 160, 360], [300, 340, 340, 360]], key=(60, 50, '#fff1d0')),
 'healer': dict(top=288, use=['grass', 'dirt'], key=(60, 50, '#fff1d0')),
 'shop': dict(top=289, use=['wood', 'stone'], force=[[289, 331, 'wood'], [331, 360, 'stone']], key=(60, 40, '#ffd9a0')),
 'meadow': dict(top=266, use=['grass', 'stone', 'dirt'], keep=[[30, 300, 140, 360], [740, 300, 830, 360], [840, 300, 920, 360], [1340, 300, 1450, 360]], key=(120, 50, '#fff1d0')),
 'ridge': dict(top=268, use=['grass', 'dirt'], hard=[[462, 316, 562, 360]], key=(120, 50, '#fff1d0')),
 'trail': dict(water=True, top=275, use=['grass', 'dirt', 'stone'], keep=[[750, 240, 1115, 360], [60, 290, 190, 360]], key=(120, 50, '#fff1d0')),
 'exterior': dict(greenTo=120, greenSat=0.3, top=284, use=['stone', 'moss'], keep=[[0, 330, 850, 360]], key=(90, 55, '#cfe6d8')),
 'sequence': dict(greenTo=120, greenSat=0.3, top=286, use=['stone', 'moss'], key=(90, 55, '#cfe6d8')),
 'light': dict(greenTo=120, greenSat=0.3, top=287, use=['stone', 'moss'], key=(90, 55, '#ffe2a0')),
 'passage': dict(greenTo=120, greenSat=0.3, top=252, use=['stone', 'moss'], key=(90, 55, '#cfe6d8')),
 'arena': dict(top=272, use=['stone'], keep=[[160, 270, 330, 290]], key=(120, 60, '#d8efe4')),
 'night': dict(top=266, use=['grass'], greenSat=0.05, greenTo=200, key=(60, 50, '#9fb8e8')),
 'dawn': dict(top=276, use=['grass', 'dirt'], keep=[[0, 276, 80, 360], [800, 276, 900, 360], [90, 345, 200, 360]], key=(30, 35, '#ffe2b0')),
 'ferrybank': dict(water=True, top=286, use=['grass', 'dirt'], keep=[[0, 286, 130, 300], [270, 300, 380, 360], [0, 320, 110, 360], [770, 300, 900, 345]], key=(60, 50, '#fff1d0')),
 'everwold': dict(top=280, use=['grass', 'dirt'], keep=[[0, 300, 130, 360], [960, 290, 1080, 360], [0, 270, 70, 300]], hard=[[755, 268, 912, 298]], key=(60, 55, '#fff0c8')),
 'cave1': dict(greenSat=0.25, top=286, use=['dirt', 'grass', 'stone'], keep=[[0, 270, 130, 360], [960, 270, 1080, 360]], key=(90, 60, '#b8d0d8')),
 'cave2': dict(greenSat=0.25, top=286, use=['dirt', 'grass', 'stone'], keep=[[0, 270, 130, 360], [960, 270, 1080, 360]], key=(90, 60, '#b8d0d8')),
 'cave3': dict(greenSat=0.25, top=286, use=['dirt', 'grass', 'stone'], keep=[[0, 270, 130, 360], [960, 270, 1080, 360]], key=(90, 60, '#b8d0d8')),
 'supplies': dict(top=282, use=['dirt', 'grass', 'stone'], keep=[[0, 270, 150, 300], [0, 320, 100, 360], [390, 300, 450, 320], [960, 260, 1080, 300], [990, 320, 1080, 360]], key=(60, 55, '#e8f0d8')),
 'arunika': dict(top=266, use=['dirt', 'grass'], keep=[[0, 255, 640, 276]], key=(70, 55, '#fff1d0')),
 'arunikaHomes': dict(top=303, use=['dirt', 'grass'], key=(70, 55, '#fff1d0')),
 'arunikaWater': dict(water=True, top=301, use=['dirt', 'grass'], key=(70, 55, '#fff1d0')),
 'arunikaForge': dict(top=296, use=['dirt', 'grass'], key=(70, 55, '#fff1d0')),
 'arunikaDistrict': dict(top=296, use=['dirt', 'grass'], keep=[[940, 280, 1080, 300]], key=(70, 55, '#d8e0d8')),
 'heartwoodPath': dict(top=281, use=['grass', 'dirt', 'stone'], key=(90, 60, '#cfe8c8')),
 'overlook': dict(top=0, use=['grass', 'stone', 'dirt'], key=(150, 50, '#ffc890'), alpha=True),
}

def rgb2hsv(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx, mn = a.max(-1), a.min(-1); d = mx - mn + 1e-6
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    s = np.where(mx > 0, d / (mx + 1e-6), 0)
    return h, s, mx

def top_rows(spec, w):
    t = spec['top']
    if isinstance(t, (int, float)): return np.full(w, int(t))
    xs, ys = zip(*t); return np.round(np.interp(np.arange(w), xs, ys)).astype(int)

def mode3(lab, n=2):
    for _ in range(n):
        h, w = lab.shape; p = np.pad(lab, 1, mode='edge'); best = lab.copy(); cnt = np.zeros_like(lab)
        for v in np.unique(lab):
            c = sum((p[dy:dy + h, dx:dx + w] == v).astype(int) for dy in range(3) for dx in range(3))
            m = c > cnt; best[m] = v; cnt[m] = c[m]
        lab = best
    return lab

def classify(a, use, spec):
    h, s, v = rgb2hsv(a / 255.0)
    out = np.zeros(a.shape[:2], int)
    green = (h > 55) & (h < spec.get('greenTo', 170)) & (s > spec.get('greenSat', 0.16)) & (v > 0.12)
    warm = (h >= 8) & (h <= 55) & (s > 0.18)
    grey = ~green & ~warm
    pick = lambda name, m: out.__setitem__(m & (out == 0), MATS.index(name))
    if 'grass' in use: pick('grass', green)
    if 'moss' in use: pick('moss', green)
    if 'dirt' in use: pick('dirt', warm)
    if 'wood' in use: pick('wood', warm)
    if 'stone' in use: pick('stone', grey | (warm & ('dirt' not in use) & ('wood' not in use)))
    # anything left fits none of the map's ground materials: it is an object (a rock on grass, a post), left as painted
    for y0, y1, name in spec.get('force', []): out[y0:y1] = MATS.index(name)
    water = (h > 175) & (h < 250) & (s > 0.28) & (v > 0.3) if spec.get('water') else np.zeros(out.shape, bool)
    return out, water

def ramp_of(px, steps=7):
    """steps colours from the painting's own px of one material, dark → light: equal slices of its value range (2nd to
    98th percentile), each the mean of the px in it, so neighbouring steps differ enough for a blade or a pebble to read."""
    L = px @ [0.3, 0.59, 0.11]; lo, hi = np.percentile(L, 2), np.percentile(L, 98); hi = max(hi, lo + steps * 3)
    edges = np.linspace(lo, hi, steps + 1); cols = []
    for i in range(steps):
        m = (L >= edges[i]) & (L <= edges[i + 1])
        cols.append(px[m].mean(0) if m.sum() > 3 else None)
    # empty slices: the nearest filled slice, scaled to that slice's value
    for i in range(steps):
        if cols[i] is None:
            j = min((k for k in range(steps) if cols[k] is not None), key=lambda k: abs(k - i))
            target = (edges[i] + edges[i + 1]) / 2; base = cols[j] @ [0.3, 0.59, 0.11]
            cols[i] = np.clip(cols[j] * target / max(1, base), 0, 255)
    return ['#%02x%02x%02x' % tuple(int(round(c)) for c in col) for col in cols], edges[1:]


def prep(key, base, out):
    spec = SPEC[key]
    img = Image.open(os.path.join(base, key + '.png')).convert('RGBA')
    a = np.asarray(img).astype(float); rgb = a[..., :3]; H, W = rgb.shape[:2]
    region = np.zeros((H, W), bool)
    if spec.get('alpha'): region = a[..., 3] > 0
    else:
        tops = top_rows(spec, W)
        region = np.arange(H)[:, None] >= tops[None, :]
    lab, water = classify(rgb, spec['use'], spec)
    lab[~region] = 0
    # px of no ground material (a grey stone on the road, a purple rock in the grass) are objects: the clean-up below
    # must not fold them into the ground around them; only specks under 3 × 3 px are dropped
    loose = np.asarray(Image.fromarray(((lab == 0) & region).astype(np.uint8) * 255).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))) > 0
    lab = mode3(np.where(region, lab, 0), 4); lab[~region] = 0; lab[loose] = 0
    keep = water.copy(); boxes = np.zeros((H, W), bool)
    for x0, y0, x1, y1 in spec.get('keep', []): boxes[y0:y1, x0:x1] = True
    # object px: far from every colour its material has (flowers, posts, painted props on the ground)
    L = rgb @ [0.3, 0.59, 0.11]
    ramps, bounds = {}, {}
    for m in set(lab[region & ~keep].ravel()) - {0}:
        sel = (lab == m) & region & ~keep
        # chroma only: a dark crevice or a lit edge of the same material is still terrain; a flower or a post is not
        # (as a share of the value, so a pale grey stone on brown earth stands out as clearly as a red flower on grass)
        chroma = (rgb - rgb.mean(-1, keepdims=True)) / (rgb.mean(-1, keepdims=True) + 40) * 100; cols = chroma[sel]
        mean, sd = cols.mean(0), cols.std(0) + 6
        z = np.abs((chroma - mean) / sd).max(-1)
        keep |= (lab == m) & region & (z > spec.get('tol', 2.6))
        # pale stones lying on earth: greyer and lighter than the earth round them, in blobs of 3 × 3 px or more
        if MATS[m] == 'dirt':
            sat = rgb2hsv(rgb / 255.0)[1]; ms, ss, mL, sL = sat[sel].mean(), sat[sel].std(), L[sel].mean(), L[sel].std()
            pale = (lab == m) & region & (sat < ms - 1.2 * ss) & (L > mL + 0.6 * sL)
            pale = np.asarray(Image.fromarray(pale.astype(np.uint8) * 255).filter(ImageFilter.MinFilter(3))) > 0
            # grow each stone over its own shaded side (still greyer than the earth), then one px round it
            grey = (lab == m) & region & (sat < ms - 0.5 * ss)
            for _ in range(5): pale = (np.asarray(Image.fromarray(pale.astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(3))) > 0) & (grey | pale)
            pale = np.asarray(Image.fromarray(pale.astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(3))) > 0
            keep |= pale & region
        # inside a box drawn round an object (a fern, a bridge) only the px unlike the open ground are the object's:
        # value counts there too, so the box leaves no seam
        lz = np.abs(L - L[sel].mean()) / (L[sel].std() + 4)
        keep |= boxes & (lab == m) & region & ((z > 1.0) | (lz > 1.0))
    keep |= boxes & (lab == 0)
    # an object in a box becomes one solid silhouette (a fern's leaves and the ground between them), never a box
    ob = Image.fromarray(((keep & boxes) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(3))
    keep |= (np.asarray(ob) > 0) & boxes
    keep = np.asarray(Image.fromarray((keep * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3))) > 0
    for x0, y0, x1, y1 in spec.get('hard', []): keep[y0:y1, x0:x1] = True     # a whole box left as painted
    keep |= water
    terr = region & ~keep & (lab > 0)
    # tiny islands of terrain inside an object, and pinholes: leave them to the object
    terr = np.asarray(Image.fromarray((terr * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))) > 0 & terr
    terr &= region & ~keep & (lab > 0)
    soft = np.asarray(Image.fromarray(L.astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.3))).astype(float)
    # each material splits into up to three hue families (a pink path and an olive verge are both dirt), each with its
    # own ramp from the painting's px, so the repaint keeps the painting's colour where it changes, not only its value
    step = np.zeros((H, W), int); sub = np.zeros((H, W), int); chroma = rgb - rgb.mean(-1, keepdims=True)
    for m in sorted(set(lab[terr].ravel())):
        sel = (lab == m) & terr; idx = np.flatnonzero(sel.ravel()); c = chroma.reshape(-1, 3)[idx]
        k = 3 if len(idx) > 3000 else 1
        cent = c[np.linspace(0, len(c) - 1, k).astype(int)] if k > 1 else c.mean(0, keepdims=True)
        if k > 1:
            o = np.argsort(c @ [1, -0.5, -0.5]); cent = np.array([c[o][int(len(c) * (i + .5) / k)] for i in range(k)])
            for _ in range(8):
                a = ((c[:, None, :] - cent[None]) ** 2).sum(-1).argmin(1)
                cent = np.array([c[a == i].mean(0) if (a == i).any() else cent[i] for i in range(k)])
        a = ((c[:, None, :] - cent[None]) ** 2).sum(-1).argmin(1)
        for i in range(k):
            ii = idx[a == i]
            if len(ii) < 40: a[a == i] = (i + 1) % k; continue
        for i in range(k):
            ii = idx[a == i]
            if not len(ii): continue
            r, b = ramp_of(rgb.reshape(-1, 3)[ii], 7); ramps[f'{MATS[m]}{i}'] = r
            src = soft if MATS[m] in ('grass', 'dirt') else L   # stone and boards keep their joints crisp
            st = np.searchsorted(b[:-1], src.ravel()[ii], side='left')
            step.ravel()[ii] = st; sub.ravel()[ii] = i
    # clean clusters: each tone patch is a solid mass with a crisp edge (no speckle, no gradient mush)
    soft_mat = terr & np.isin(lab, [MATS.index('grass'), MATS.index('dirt')])
    step = np.where(soft_mat, mode3(np.where(terr, step + 1, 0), 3) - 1, np.where(terr, mode3(np.where(terr, step + 1, 0), 1) - 1, 0)).clip(0, 6)
    sub = np.where(terr, mode3(np.where(terr, lab * 4 + sub + 1, 0), 2) - 1, 0)
    sub = np.where(terr & (sub // 4 == lab), sub % 4, 0)
    height = np.asarray(Image.fromarray(L.astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.2))).astype(int)
    # the big light and shade zones of the painting (a tree's shadow on the meadow, the sunlit middle of a path) as a
    # coarse step per material, for the page's crisp procedural surfaces to sit on
    broad = np.asarray(Image.fromarray(L.astype(np.uint8)).filter(ImageFilter.GaussianBlur(4))).astype(float)
    zone = np.zeros((H, W), int)
    for m in sorted(set(lab[terr].ravel())):
        sel = (lab == m) & terr; v = broad[sel]; q = np.percentile(v, [20, 50, 80])
        zone[sel] = 1 + np.searchsorted(q, v)            # 1 shade … 4 lit
    zone = np.where(terr, mode3(np.where(terr, zone, 0), 3), 0)
    height = np.where(terr, zone * 40 + height // 8, height)
    enc = np.zeros((H, W, 4), np.uint8)
    enc[..., 0] = np.where(terr, lab * 4 + sub, 0); enc[..., 1] = np.where(terr, step, 0); enc[..., 2] = height; enc[..., 3] = np.where(terr, 255, 0)
    Image.fromarray(enc, 'RGBA').save(os.path.join(out, key + '.png'))
    tops = np.where(terr.any(0), terr.argmax(0), H)
    az, el, col = spec['key']
    json.dump({'key': key, 'width': W, 'top': int(tops.min()), 'mats': MATS, 'ramps': ramps, 'light': {'azimuth': az, 'elevation': el, 'color': col}},
              open(os.path.join(out, key + '.json'), 'w'), indent=1)
    return terr.mean() / max(1e-6, region.mean())



def brief(key):
    """A one-plane brief for refkit (the env, the depth stack and the key the page lights with)."""
    j = json.load(open(os.path.join(OUT, key + '.json'))); W, top = j['width'], j['top']
    az, el, col = SPEC[key]['key']
    return {'size': [480, 360], 'scene': [W, 360], 'planes': ['bg1'], 'backdrop': False,
            'shapes': [{'id': 'ground', 'plane': 'play', 'box': [0, round(top / 360, 4), 1, round(1 - top / 360, 4)], 'tone': '#7a6a4a',
                        'form': {'kind': 'plane', 'pitch': 60, 'yaw': 0, 'horizon': 0.5}, 'pattern': 'none', 'role': 'mass'}],
            'light': {'key': {'azimuth': az, 'elevation': el, 'behind': False, 'color': col, 'intensity': 1},
                      'fill': {'near': 0.5, 'far': 0.4}, 'haze': {'color': '#808080', 'from': 0, 'to': 0.1}, 'lamps': [], 'mirrors': []},
            'motion': [], 'regions': [{'name': 'ground', 'box': [0, round(top / 360, 4), 1, round(1 - top / 360, 4)], 'shape': 'ground'}]}


def plans(keys):
    S = os.path.expanduser('~/.claude/skills/pixelcore')
    for key in keys:
        b = os.path.join(OUT, f'brief-{key}.json'); json.dump(brief(key), open(b, 'w'), indent=1)
        subprocess.run(['node', f'{S}/scripts/refkit.mjs', 'plan', '--brief', b, '--out', os.path.join(OUT, f'plan-{key}.json')], check=True, capture_output=True)


if __name__ == '__main__':
    base, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
    keys = sys.argv[3:] or list(SPEC)
    for key in keys: print(key, 'terrain share of region %.2f' % prep(key, base, OUT))
    plans(keys)
