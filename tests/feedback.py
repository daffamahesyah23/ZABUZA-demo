"""Exercise revised UI through an existing version-one checkpoint and real clicks."""
from pathlib import Path
from urllib.parse import urlsplit
import json,mimetypes,os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
legacy=dict(version=1,chapter=1,scene='healer',checkpoint='healer',x=460,hp=20,stamina=90,potions=2,inventory=['Village Blade','River Shell'],flags={'letter':True,'tree':True,'sick':True},sequence=0,mirrors=[0,0],kills=[],equipped='Village Blade',exp=0,complete=False)
def test(ctx,key,actions):
    page=ctx.new_page();page.set_default_timeout(6000)
    def serve(route):
        path=root/'dist'/(urlsplit(route.request.url).path.strip('/') or 'index.html')
        route.fulfill(body=path.read_bytes(),content_type=mimetypes.guess_type(path.name)[0])
    page.route('https://revision.test/**',serve);page.goto('https://revision.test/')
    data={**legacy,**key};page.evaluate('(s)=>localStorage.setItem("zabuza.chapter1.v1",JSON.stringify(s))',data)
    page.reload();page.locator('[data-act=continue]').click()
    page.wait_for_selector('#prompt');page.wait_for_timeout(500);actions(page);page.close()
def inventory(p):
    b=p.locator('#prompt');assert 'unanswered letters' in b.inner_text()
    r=b.bounding_box();assert abs(r['y']+r['height']-2*(302-70-33))<3,r
    for width,height in [(1280,720),(390,844)]:
        p.set_viewport_size({'width':width,'height':height});p.wait_for_timeout(120)
        r=b.bounding_box();assert r['x']>=0 and r['x']+r['width']<=width and r['y']>0
    p.set_viewport_size({'width':1280,'height':720});p.screenshot(path=str(root/'qa/13-unanswered-letters.jpg'),quality=86)
    p.locator('#pouch').click();panel=p.locator('.inventory .panel');r=panel.bounding_box()
    assert abs(r['x']+r['width']/2-640)<2 and r['y']+r['height']>660
    assert 'Field tonic × 2' in panel.inner_text();p.locator('[data-act=heal]').click()
    assert 'Field tonic × 1' in panel.inner_text();p.locator('[data-act=heal]').click();assert 'Field tonic' not in panel.inner_text()
    p.keyboard.press('i');p.reload();p.locator('[data-act=continue]').click();p.locator('#pouch').click()
    assert 'Field tonic' not in p.locator('.bagList').inner_text();assert 'Daffa’s Letter' in p.locator('.bagList').inner_text()
def seal(p):
    p.locator('#prompt').click();p.wait_for_selector('.sealBed')
    p.screenshot(path=str(root/'qa/14-cartographers-seal.jpg'),quality=86)
    tile=p.locator('[data-act=study-1]');tile.click();assert tile.evaluate('e=>e.getAnimations().length>0')
    p.wait_for_function('document.querySelector("[data-act=study-4]")?.dataset.number==="1"')
def door(p):
    p.screenshot(path=str(root/'qa/15-sun-door.jpg'),quality=86)
    assert p.locator('#goal').inner_text()=='Guide the light into the sun door'
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    for state,actions in [({},inventory),({'scene':'shop','x':341},seal),({'scene':'light','x':674},door)]:
        c=b.new_context(viewport={'width':1280,'height':720});test(c,state,actions);c.close()
    b.close()
print('PASS saved inventory migration and depletion, opening from the bottom, anchored desktop/portrait prompt, animated stone slide and locked sun door')
