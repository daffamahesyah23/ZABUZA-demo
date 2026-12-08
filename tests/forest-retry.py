"""Exercise the real continue/retry screens, using a fixture saved beside the relic chest."""
from pathlib import Path
import mimetypes,os
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
def run(page):
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    def serve(route):
        rel=route.request.url.split('retry.test/')[1] or 'index.html'
        path=ROOT/'dist'/rel
        if not path.is_file():route.fulfill(status=404);errors.append(rel);return
        body=path.read_bytes()
        if rel=='main.js':body=body.replace(b'new Game()\n',b'window.observer=new Game()\n')
        route.fulfill(body=body,content_type=mimetypes.guess_type(rel)[0] or 'application/octet-stream')
    page.route('https://retry.test/**',serve);page.goto('https://retry.test/')
    page.evaluate("""async()=>{const {fresh,save}=await import('/progression.js'),{sequence,forestMaps}=await import('/forest-story.js');let s=fresh();Object.assign(s,{chapter:2,scene:'heartwoodWorks',checkpoint:'heartwoodWorks',x:1180});for(const o of sequence.flat()){if(o.id==='ii_stock')break;s.flags[o.id]=true}Object.assign(s.flags,{tree:true,ii_training:true,ii_repaired:true,chapter1Complete:true});s.kills=forestMaps.heartwoodWorks.enemies.map((_,i)=>'heartwoodWorks.'+i);save(s);localStorage.setItem('zabuza.settings.v1',JSON.stringify({reduced:true,instant:true,mute:true}))}""")
    def start():
        page.reload();page.locator('[data-act=continue]').tap();page.wait_for_function('observer.p&&!observer.busy')
    def walk(x):
        page.evaluate("""x=>{let g=observer;for(let i=0;i<900&&!g.cine.running&&Math.abs(x-g.p.x)>2;i++){g.keys.clear();g.keys.add(x>g.p.x?'KeyD':'KeyA');g.update(1/60)}g.keys.clear();g.update(1/60);g.render.frame(.1)}""",x)
    def touch():
        page.locator('#prompt').tap()
    def chat():
        page.evaluate("""()=>{let g=observer;for(let n=0;n<140&&g.cine.running;n++){if(g.cine.wait)g.update(.05);else document.getElementById('advance').click()}}""")
    start()
    assert page.evaluate("!observer.eligible(observer.level.things.at(-1))")
    walk(1180);touch();chat();assert page.evaluate("observer.s.inventory['Field tonic']===5")
    walk(1290);touch();chat();start()
    for attempt in range(3):
        walk(1410);touch();page.wait_for_function("observer.s.scene==='chamber'&&!observer.busy")
        chat();page.wait_for_function("!observer.cine.running&&!observer.ui.screen")
        assert page.evaluate("observer.s.inventory['Field tonic']===5 && observer.forest.king.phase===1 && observer.forest.king.bindings===3")
        assert page.locator('#crescent').is_visible()
        assert page.locator('#touch [data-key="KeyJ"]').is_visible() is False
        # Let actual attacks land. Spend every available tonic using the normal input.
        page.evaluate("""()=>{let g=observer;for(let n=0;n<70000&&!g.ui.screen;n++){g.update(1/60);if(g.s.hp<=65&&g.s.inventory['Field tonic'])window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyQ'}))}}""")
        assert page.evaluate("observer.ui.screen==='defeat'&&!observer.s.inventory['Field tonic']")
        if attempt==1:start()
        else:page.locator('[data-act=retry]').tap();page.wait_for_function("observer.s.scene==='heartwoodWorks'&&!observer.busy")
        assert page.evaluate("observer.s.hp===100 && observer.s.inventory['Field tonic']===5 && observer.s.flags.ii_stock && observer.s.flags.ii_gears && observer.s.flags.ii_training && observer.s.flags.ii_repaired")
        assert not page.evaluate("observer.eligible(observer.level.things.find(o=>o.id==='ii_stock'))")
    # Test both orientations with touch while an unsolved board is open.
    for width,height in [(390,844),(844,390)]:
        page.evaluate('observer.toMenu(false)')
        page.evaluate("""async()=>{const {fresh,save}=await import('/progression.js'),{sequence}=await import('/forest-story.js');const s=fresh();Object.assign(s,{chapter:2,scene:'arunikaWater',checkpoint:'arunikaWater',x:680,equipped:'Ancient Iron Sword'});for(const o of sequence.flat()){if(o.id==='ii_water')break;s.flags[o.id]=true}Object.assign(s.flags,{tree:true,chapter1Complete:true});save(s)}""")
        page.set_viewport_size({'width':width,'height':height});start();walk(722);touch()
        pane=page.locator('.mechanic');assert pane.is_visible()
        assert pane.evaluate('(el)=>el.scrollWidth<=el.clientWidth+1')
        cv=pane.locator('canvas');box=cv.bounding_box()
        cv.tap(position={'x':(56+13)*box['width']/320,'y':(24+13)*box['height']/204})
        turned=cv.get_attribute('data-turns');assert turned,turned
        page.get_by_role('button',name='Reset',exact=True).tap();assert cv.get_attribute('data-turns')!=turned
    assert not errors,errors
    print('PASS mobile continue, chest gate, zero carried tonics, three full boss deaths, retry/reload, five supplies on every entry, no repeat chest, skill and quest persistence')
if __name__=='__main__':
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
        page=browser.new_page(viewport={'width':844,'height':390},device_scale_factor=1,is_mobile=True,has_touch=True)
        run(page)
