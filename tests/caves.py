"""Everwold caves in Chromium: saved pattern, wrong gates redraw the way, ambushes are fought in place, Daffa's one-time guide after ten mistakes in total."""
from pathlib import Path
import mimetypes,os,json
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
def run(page):
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    def serve(route):
        rel=route.request.url.split('caves.test/')[1].split('?')[0] or 'index.html'
        path=ROOT/'dist'/rel
        if not path.is_file():route.fulfill(status=404);errors.append(rel);return
        body=path.read_bytes()
        if rel=='main.js':body=body.replace(b'new Game()\n',b'window.observer=new Game()\n')
        route.fulfill(body=body,content_type=mimetypes.guess_type(rel)[0] or 'application/octet-stream')
    page.route('https://caves.test/**',serve);page.goto('https://caves.test/')
    page.evaluate("""async()=>{const {fresh,save}=await import('/progression.js'),{sequence}=await import('/forest-story.js'),{makeCave}=await import('/cave-rules.js')
     const s=fresh();Object.assign(s,{chapter:2,scene:'cave1',checkpoint:'cave1',x:80,equipped:'Ancient Iron Sword'});for(const o of sequence.flat()){if(o.id==='ii_caves')break;s.flags[o.id]=true}
     Object.assign(s.flags,{tree:true,chapter1Complete:true,ii_caveIn:true});s.cave=makeCave();s.cave.mistakes=8;save(s);localStorage.setItem('zabuza.settings.v1',JSON.stringify({reduced:true,instant:true,mute:true,language:'id'}))}""")
    def start():
        page.reload();page.locator('[data-act=continue]').click();page.wait_for_function('observer.p&&!observer.busy')
    def walk(x):
        page.evaluate("""x=>{let g=observer;for(let i=0;i<1500&&!g.cine.running&&Math.abs(x-g.p.x)>2;i++){g.keys.clear();g.keys.add(x>g.p.x?'KeyD':'KeyA');g.update(1/60)}g.keys.clear();g.update(1/60)}""",x)
    lines=[]
    def chat():
        lines.extend(page.evaluate("""()=>{let g=observer,seen=[];for(let n=0;n<200&&g.cine.running;n++){if(g.cine.wait)g.update(.05);else{seen.push(g.cine.text||'');document.getElementById('advance').click()}}return seen}"""))
    def settle():
        page.wait_for_function('!observer.busy',timeout=20000);page.evaluate('()=>{for(let i=0;i<5;i++)observer.update(1/60)}')
    def cave():return page.evaluate('observer.s.cave')
    def wrong():
        c=cave();at=['cave1','cave2','cave3'].index(page.evaluate('observer.s.scene'));gate=(c['pattern'][at]+1)%3
        x=page.evaluate(f"import('/cave-rules.js').then(m=>m.GATES[observer.s.scene][{gate}])")
        walk(x);page.keyboard.press('KeyE');page.evaluate('()=>{for(let i=0;i<80;i++)observer.update(1/60)}');settle()
    start();pattern=cave()['pattern']
    # Reload keeps the drawn pattern.
    start();assert cave()['pattern']==pattern
    for n in range(2):
        wrong();c=cave()
        if c['ambush']:
            assert page.evaluate("observer.s.scene===observer.s.cave.ambush.map && observer.enemies.some(e=>e.id.startsWith('ambush.')&&e.hp>0)")
            assert not page.evaluate("observer.level.things.filter(o=>o.gate!==undefined).some(o=>observer.eligible(o))")
            page.evaluate("()=>{for(const e of observer.enemies)if(e.id.startsWith('ambush.')){e.hp=0;observer.s.kills.push(e.id)}}")
            page.evaluate('()=>{for(let i=0;i<120;i++)observer.update(1/60)}')
            # Clearing an ambush keeps Najwa where she fought; the maze still needs a gate.
            assert page.evaluate("observer.s.scene==='cave1' && !observer.busy && !observer.s.cave.ambush")
            if n==0:assert page.evaluate("observer.level.things.filter(o=>o.gate!==undefined).some(o=>observer.eligible(o))")
        assert page.evaluate("observer.s.scene==='cave1'"),page.evaluate('observer.s.scene')
    assert cave()['mistakes']==10
    # The tenth mistake hands the way to Daffa, once, in Cave I.
    page.wait_for_function('observer.cine.running')
    chat()
    assert any('Kali ini mau coba keberuntunganku?' in l for l in lines),lines
    assert any('Emangnya kamu tahu jalan keluarnya?' in l for l in lines)
    assert any('Nggak. Tapi kayaknya kita udah cukup lama di sini.' in l for l in lines)
    # Reloading mid-guide resumes it instead of losing control.
    start();assert page.evaluate('observer.s.cave.guide && observer.forest.ride?.kind==="guide"')
    for step in range(3):
        page.evaluate('()=>{for(let i=0;i<1500&&observer.forest.ride;i++)observer.update(1/60)}');settle()
    assert page.evaluate("observer.s.scene==='supplies'"),page.evaluate('observer.s.scene')
    chat()
    assert any(l in ('This is my lucky day, I guess.','Hari ini aku lagi hoki, kayaknya.') for l in lines),lines
    assert any('Lain kali kamu saja yang jalan duluan dari awal.' in l for l in lines)
    assert page.evaluate("observer.s.flags.ii_caves && observer.s.cave.helped && !observer.s.cave.guide && observer.s.flags.ii_caveExit && !observer.forest.ride")
    old=page.evaluate('observer.p.x');walk(old+60);assert page.evaluate('observer.p.x')>old+40
    start();assert not page.evaluate('observer.cine.running')
    assert not errors,errors
    print('PASS saved cave pattern across reloads, wrong gates send back to Cave I with the way redrawn, ambushes cleared in place, ten cumulative mistakes, Daffa guide once with exact lines, resume after reload, control restored')
if __name__=='__main__':
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
        run(browser.new_page(viewport={'width':1280,'height':720}))
