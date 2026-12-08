"""The four Heartwood halls: one layout table, a brief per hall, and plan-<hall>.json via refkit.

  python3 rooms.py OUTDIR      writes OUTDIR/rooms.json and OUTDIR/brief-<hall>.json, then runs refkit plan on each.

Every hall is a 360 px tall strip drawn 1:1 by the game (foot line G). x values are world px of that hall, matched to
the objectives in dist/forest-story.js so the carved panels, the altar, the chains and the machinery stand behind the
things Najwa uses. The scene code (main.js) paints from rooms.json; the plan gives the palette, the planes and the light.
"""
import json, os, subprocess, sys

G = 300
ROOMS = {
 # The hollow they fall into: a root-choked antechamber, three carved riddle panels, the way on to the right.
 'hollow': dict(width=1080, pillars=[40, 380, 580, 760, 960], torches=[380, 760, 960], arches=[],
  panels=[470, 660, 850], roots=[[0, 80, 'wall'], [262, 80, 'curtain'], [600, 110, 'hang'], [900, 100, 'hang']],
  crystals=[[130, 297], [300, 297], [560, 297], [720, 297], [1000, 297]], rubble=[[60, 150], [940, 60]], feature='hollow'),
 # The Hall of Offerings: the six objects on the floor, the great relief of the giving tree, the altar and the first gate.
 'shrine': dict(width=1080, pillars=[60, 250, 720, 980], torches=[60, 250, 720, 980], arches=[],
  panels=[], roots=[[0, 60, 'wall'], [330, 90, 'hang'], [1010, 60, 'wall']],
  crystals=[[340, 297], [610, 297], [900, 297]], rubble=[[1040, 40]], feature='shrine', relief=[480, 640]),
 # The Hall of Scales: two great chains drop from the dark over the balance, a pit behind the floor, then the lockers.
 'scales': dict(width=1080, pillars=[40, 260, 580, 780, 1000], torches=[260, 580, 1000], arches=[],
  panels=[], roots=[[120, 100, 'hang'], [860, 100, 'hang'], [1040, 40, 'wall']],
  crystals=[[150, 297], [520, 297], [860, 297]], rubble=[[940, 70]], feature='scales', chains=[360, 480]),
 # The Gearworks: bronze wheels set in the walls, pipes, the mechanical gate, then a warm resting nook and the chamber door.
 'works': dict(width=1440, pillars=[40, 460, 840, 1100], torches=[460, 840, 1100], arches=[],
  panels=[], roots=[[0, 60, 'wall'], [520, 100, 'hang'], [1200, 90, 'hang']],
  crystals=[[160, 297], [560, 297], [760, 297], [1020, 297]], rubble=[[1180, 50]], feature='works',
  gears=[[180, 120, 44], [330, 150, 30], [940, 116, 52], [1040, 160, 24]], nook=1260),  # the door at 1392 was removed (user, 2026-12-08)
  # The Heartwood Chamber: the boss arena. The heart of the tree, a braid of colossal roots from vault to floor with a
  # glowing core, stands behind the fight; the First Seal is carved on the wall at the far end, the old road beyond it.
 'chamber': dict(width=1350, pillars=[40, 330, 1110, 1320], torches=[330, 1110], arches=[],
  panels=[], roots=[[0, 70, 'wall'], [440, 90, 'hang'], [930, 90, 'hang'], [1300, 50, 'wall']],
  crystals=[[250, 297], [520, 297], [880, 297], [1180, 297]], rubble=[[40, 120], [1200, 50]], feature='chamber', heart=690, seal=1050),
}
TONES = {'wall': '#5f6a66', 'walltop': '#7e8a83', 'floor': '#6c6a5e', 'deep': '#2a3a3a', 'void': '#0f1718', 'root': '#6b4a33',
 'moss': '#4f7a46', 'crystal': '#7fe8d0', 'flame': '#ffb45a', 'bronze': '#a07a3a', 'iron': '#4e5658', 'carve': '#8a8f80',
 'rubble': '#57584f', 'gold': '#c8a568', 'chain': '#5d6366'}


def brief(key, r):
    W, H = r['width'], 360
    fx = lambda x: round(x / W, 4)
    shapes = [
        {'id': 'void', 'plane': 'bg2', 'box': [0, 0, 1, 1], 'tone': TONES['void'], 'form': 'flat', 'pattern': 'none', 'role': 'mass'},
        {'id': 'deep', 'plane': 'bg1', 'box': [0, 0.15, 1, 0.7], 'tone': TONES['deep'], 'form': 'relief', 'pattern': 'courses', 'role': 'mass'},
        {'id': 'wall', 'plane': 'play', 'box': [0, 0.1, 1, 0.74], 'tone': TONES['wall'], 'form': 'relief', 'pattern': 'courses', 'role': 'mass'},
        {'id': 'walltop', 'plane': 'play', 'box': [0, 0, 1, 0.14], 'tone': TONES['walltop'], 'form': 'relief', 'pattern': 'none', 'role': 'mass'},
        {'id': 'floor', 'plane': 'play', 'box': [0, G / H, 1, 1 - G / H], 'tone': TONES['floor'], 'form': {'kind': 'plane', 'pitch': 60, 'yaw': 0, 'horizon': 0.5}, 'pattern': 'tiles', 'role': 'mass'},
        {'id': 'root', 'plane': 'play', 'box': [0, 0, 0.3, 0.5], 'tone': TONES['root'], 'form': 'relief', 'pattern': 'grain', 'role': 'mass'},
        {'id': 'moss', 'plane': 'play', 'box': [0.3, 0.75, 0.2, 0.08], 'tone': TONES['moss'], 'form': 'relief', 'pattern': 'clumps', 'role': 'mass'},
        {'id': 'carve', 'plane': 'play', 'box': [0.4, 0.3, 0.2, 0.3], 'tone': TONES['carve'], 'form': 'relief', 'pattern': 'marks', 'role': 'mass'},
        {'id': 'rubble', 'plane': 'play', 'box': [0, 0.78, 0.1, 0.06], 'tone': TONES['rubble'], 'form': 'relief', 'pattern': 'clumps', 'role': 'mass'},
        {'id': 'bronze', 'plane': 'play', 'box': [0.6, 0.3, 0.1, 0.2], 'tone': TONES['bronze'], 'form': 'relief', 'pattern': 'none', 'role': 'mass'},
        {'id': 'iron', 'plane': 'play', 'box': [0.7, 0.3, 0.05, 0.3], 'tone': TONES['iron'], 'form': 'relief', 'pattern': 'none', 'role': 'mass'},
        {'id': 'gold', 'plane': 'play', 'box': [0.5, 0.2, 0.05, 0.05], 'tone': TONES['gold'], 'form': 'relief', 'pattern': 'none', 'role': 'accent'},
    ]
    lamps = []
    for i, x in enumerate(r['torches']):
        shapes.append({'id': f'flame{i}', 'plane': 'play', 'box': [fx(x - 3), 0.44, fx(6) or 0.006, 0.03], 'tone': TONES['flame'], 'form': 'flat', 'pattern': 'none', 'role': 'light', 'emis': 115})
        lamps.append({'x': fx(x), 'y': 0.45, 'radius': 0.34, 'color': '#ff9a48', 'plane': 'play'})
    for i, (x, y) in enumerate(r['crystals']):
        shapes.append({'id': f'crystal{i}', 'plane': 'play', 'box': [fx(x - 5), round((y - 8) / H, 4), fx(10), 0.025], 'tone': TONES['crystal'], 'form': 'flat', 'pattern': 'none', 'role': 'light', 'emis': 100})
        lamps.append({'x': fx(x), 'y': round((y - 4) / H, 4), 'radius': 0.16, 'color': '#5fe0c4', 'plane': 'play'})
    if r.get('heart'):
        shapes.append({'id': 'core', 'plane': 'play', 'box': [fx(r['heart'] - 14), 0.38, fx(28), 0.08], 'tone': '#ffcf7a', 'form': 'flat', 'pattern': 'none', 'role': 'light', 'emis': 110})
        lamps.append({'x': fx(r['heart']), 'y': 0.42, 'radius': 0.42, 'color': '#ffc46a', 'plane': 'play'})
    return {'size': [480, 360], 'scene': [W, H], 'planes': ['bg1', 'bg2'], 'backdrop': False, 'shapes': shapes,
            'light': {'key': {'azimuth': 100, 'elevation': 72, 'behind': False, 'color': '#a9c4c8', 'intensity': 0.5},
                      'fill': {'near': 0.34, 'far': 0.26}, 'haze': {'color': '#13221f', 'from': 0.3, 'to': 0.7}, 'lamps': lamps, 'mirrors': []},
            'motion': [], 'regions': [{'name': 'wall', 'box': [0.3, 0.2, 0.3, 0.5], 'shape': 'wall'}, {'name': 'floor', 'box': [0.3, 0.84, 0.3, 0.16], 'shape': 'floor'}]}


if __name__ == '__main__':
    out = sys.argv[1]
    S = os.path.expanduser('~/.claude/skills/pixelcore')
    json.dump({'G': G, 'rooms': ROOMS}, open(os.path.join(out, 'rooms.json'), 'w'), indent=1)
    for key, r in ROOMS.items():
        b = os.path.join(out, f'brief-{key}.json')
        json.dump(brief(key, r), open(b, 'w'), indent=1)
        subprocess.run(['node', f'{S}/scripts/refkit.mjs', 'plan', '--brief', b, '--out', os.path.join(out, f'plan-{key}.json')], check=True)
