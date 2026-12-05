"""Compare real browser pixels where adjacent camera views overlap.

Run with python tests/scenery_registration.py. Set SCENERY_PROOFS to a directory
to keep left, center, and right view captures of each registered art plane.
"""
from pathlib import Path
import base64
import json
import mimetypes
import os
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'


def serve(route):
    pathname = urlsplit(route.request.url).path.lstrip('/')
    if not pathname:
        route.fulfill(content_type='text/html', body='<canvas width="640" height="360"></canvas>')
        return
    asset = DIST / pathname
    route.fulfill(body=asset.read_bytes(), content_type=mimetypes.guess_type(pathname)[0])


def check(page):
    page.route('https://scenery.test/**', serve)
    page.goto('https://scenery.test/')
    results = page.evaluate("""async () => {
        const {scenes} = await import('/story.js');
        const {preloadScenery,drawScenery} = await import('/scenery.js');
        if (!(await preloadScenery()).every(Boolean)) throw Error('Missing environment image');
        const c = document.querySelector('canvas').getContext('2d',{willReadFrequently:true});
        const frames = [], results = [];
        for (const [key,scene] of Object.entries(scenes)) {
            const capture = (cam) => {
                c.clearRect(0,0,640,360);
                drawScenery(c,scene.art,{width:scene.width,ground:scene.ground,camera:cam,reducedMotion:true});
                return c.getImageData(0,0,640,360).data;
            };
            const travel=scene.width-640, locations=[0,Math.floor(travel*.5),travel];
            let worstError=0, blank=0;
            for(const cam of locations) {
                const a=capture(cam);
                for(let i=3;i<a.length;i+=4) if(a[i]!==255) blank++;
                if(!travel) continue;
                const delta=cam===travel ? -Math.min(37,travel) : Math.min(37,travel-cam);
                const b=capture(cam+delta);
                let wrong=0, count=0;
                for(let x=Math.max(0,delta); x<Math.min(640,640+delta); x+=2){
                    for(let y=0;y<360;y+=2) {
                        const i=(y*640+x)*4, j=(y*640+x-delta)*4;
                        if(a[i]!==b[j] || a[i+1]!==b[j+1] || a[i+2]!==b[j+2])wrong++;
                        count++;
                    }
                }
                worstError=Math.max(worstError,wrong/count);
            }
            results.push({key,travel,worstError,blank});
        }
        return results;
    }""")
    for record in results:
        assert not record['blank'], record
        # Allow isolated image-sampler boundary rounding on different GPUs.
        assert record['worstError'] < .003, record
    print(json.dumps(results, indent=2))
    target=os.environ.get('SCENERY_PROOFS')
    if target:
        destination=Path(target)
        destination.mkdir(parents=True,exist_ok=True)
        for record in results:
            for label,ratio in [('left',0),('center',.5),('right',1)]:
                data=page.evaluate("""async ([key,ratio])=>{
                    const {scenes}=await import('/story.js');
                    const {drawScenery}=await import('/scenery.js');
                    const s=scenes[key],cv=document.querySelector('canvas');
                    drawScenery(cv.getContext('2d'),s.art,{width:s.width,ground:s.ground,
                      camera:Math.round((s.width-640)*ratio),time:4.3});
                    return cv.toDataURL('image/png').split(',')[1];
                }""",[record['key'],ratio])
                (destination/(record['key']+'-'+label+'.png')).write_bytes(base64.b64decode(data))


if __name__ == '__main__':
    with sync_playwright() as playwright:
        browser=playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),
                                           args=['--no-sandbox'])
        check(browser.new_page())
        browser.close()
