"""Dump each painted map's background exactly as the game draws it, world width x 360, for prep.py.

  CHROMIUM=/path/to/chrome python3 dump.py OUTDIR [key ...]

Writes OUTDIR/<key>.png and OUTDIR/meta.json. The terrain overlays themselves are blocked, so the dump is always the
user's painting. The Kingdom Overlook has no painted ground: prep.py and compose.py read its ground layer, so copy
dist/assets/backgrounds/ch2/overlook-ground.png (as tools/overlook/paint_terrain.py drew it) to OUTDIR/overlook.png.
"""
import base64, functools, http.server, json, os, sys, threading
from playwright.sync_api import sync_playwright

DIST = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../dist')
KEYS = ['bedroom', 'village', 'tree', 'healer', 'shop', 'meadow', 'ridge', 'trail', 'exterior', 'sequence', 'light',
        'passage', 'arena', 'night', 'dawn', 'ferrybank', 'everwold', 'cave1', 'cave2', 'cave3', 'supplies', 'arunika',
        'arunikaHomes', 'arunikaWater', 'arunikaForge', 'arunikaDistrict', 'heartwoodPath']
out_dir = sys.argv[1]; keys = sys.argv[2:] or KEYS
os.makedirs(out_dir, exist_ok=True)

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=DIST))
threading.Thread(target=srv.serve_forever, daemon=True).start()
root = f'http://127.0.0.1:{srv.server_address[1]}'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROMIUM')); pg = b.new_page()
    pg.route('**/backgrounds/terrain/**', lambda r: r.abort())
    pg.goto(root + '/__blank.html')
    got = pg.evaluate("""async keys=>{const {drawScenery,preloadScenery}=await import('/scenery.js');const {scenes}=await import('/story.js');const r={}
     for(const k of keys){const s=scenes[k];await preloadScenery([s.art]);const cv=document.createElement('canvas');cv.width=s.width;cv.height=360
      drawScenery(cv.getContext('2d'),s.art,{time:0,camera:0,width:s.width,ground:s.ground,reducedMotion:true});r[k]={w:s.width,ground:s.ground,url:cv.toDataURL()}}
     return r}""", keys)
    meta = {}
    for k, v in got.items():
        open(os.path.join(out_dir, k + '.png'), 'wb').write(base64.b64decode(v['url'].split(',')[1]))
        meta[k] = {'w': v['w'], 'ground': v['ground']}
    json.dump(meta, open(os.path.join(out_dir, 'meta.json'), 'w'), indent=1)
    b.close()
print('dumped', len(got))
