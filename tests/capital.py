"""Play Chapter III in Chromium from a completed Chapter II save (CHAPTER_III.md). Writes qa/capital/."""
from pathlib import Path
import os, mimetypes
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'qa'/'capital'

def run(browser):
    OUT.mkdir(parents=True,exist_ok=True)
    page=browser.new_page(viewport={'width':1280,'height':720})
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on('console',lambda m: errors.append(m.text) if m.type=='error' else None)
    def serve(route):
        name=route.request.url.split('capital.test/')[1].split('?')[0] or 'index.html'
        path=ROOT/'dist'/name
        if not path.is_file():
            errors.append('missing '+name);route.fulfill(status=404);return
        data=path.read_bytes()
        if name=='main.js':data=data.replace(b'new Game()\n',b'window.observer=new Game()\n')
        route.fulfill(body=data,content_type=mimetypes.guess_type(name)[0] or 'application/octet-stream')
    page.route('https://capital.test/**',serve)
    page.goto('https://capital.test/')
    lang=os.environ.get('LANG_ID','en')
    # A save at the Overlook after "CHAPTER 2 COMPLETED": every Chapter II objective done.
    page.evaluate("""async(lang)=>{const {fresh,save}=await import('/progression.js');const {sequence}=await import('/forest-story.js');const s=fresh()
     Object.assign(s,{chapter:2,scene:'overlook',checkpoint:'overlook',x:1700,complete:true,chapter2Complete:true,firstSeal:true,exp:900,equipped:'Ancient Iron Sword',forestReserve:5})
     Object.assign(s.flags,{tree:true,reward:true,guardian:true,night:true,chapter1Complete:true})
     for(const o of sequence.flat())if(o.id.startsWith('ii_'))s.flags[o.id]=true
     Object.assign(s.inventory,{'Ancient Map':1,'Ancient Iron Sword':1,'Three-Seal Inscription':1,'Field tonic':5,'Royal Binding Device':1,'Grass bracelet':1})
     save(s);localStorage.setItem('zabuza.settings.v1',JSON.stringify({instant:true,reduced:true,mute:true,language:lang}))}""",lang)
    def shot(name):
        page.evaluate('observer.render.frame(.1)');page.screenshot(path=str(OUT/(name+'.jpg')),quality=84)
    def settle():
        page.wait_for_function('observer.p&&!observer.busy',timeout=30000)
    def talk_through():
        for _ in range(200):
            if page.evaluate('observer.cine.running'):page.keyboard.press('KeyE');page.wait_for_timeout(30)
            elif page.evaluate("observer.ui.screen==='forestTitle'"):page.wait_for_timeout(200)
            else:break
    page.reload();page.locator('[data-act=continue]').click();settle()
    assert page.evaluate("observer.s.scene==='overlook'&&observer.s.complete")
    assert page.evaluate("document.getElementById('goal').textContent===''"),'a completed chapter shows no objective'
    # Walk to the east end: the Continue Journey arrow takes them into Chapter III.
    page.evaluate('observer.p.x=2070;observer.s.x=2070');page.wait_for_timeout(100)
    page.keyboard.press('KeyE');page.wait_for_timeout(200);settle()
    assert page.evaluate("observer.s.scene==='royalroad'&&observer.s.chapter===3&&!observer.s.complete"),page.evaluate('[observer.s.scene,observer.s.chapter]')
    page.wait_for_timeout(300);shot('01-title')
    talk_through();assert page.evaluate('observer.s.flags.iii_open')
    shot('02-royalroad')
    # Visit every map in story order and finish each objective group.
    seen=[]
    for step in range(80):
        nxt=page.evaluate("""async()=>{const {pending,routeLink,targetMap}=await import('/forest-story.js');const s=observer.s
         const p=pending(s);if(p.length)return {act:'do',id:p[0].id,x:p[0].x}
         const l=routeLink(s);return l?{act:'go',to:l.to,x:l.x}:{act:'none',goal:targetMap(s)}}""")
        if nxt['act']=='none':break
        page.evaluate(f"observer.p.x={nxt['x']};observer.s.x={nxt['x']}");page.wait_for_timeout(80)
        if nxt['act']=='go':
            page.keyboard.press('KeyE');page.wait_for_timeout(150);settle();scene=page.evaluate('observer.s.scene')
            if scene not in seen:seen.append(scene);page.wait_for_timeout(200);shot(f'{len(seen)+2:02d}-{scene}')
        else:
            page.keyboard.press('KeyE');page.wait_for_timeout(150);talk_through()
            assert page.evaluate(f"observer.s.flags['{nxt['id']}']"),nxt
        if page.evaluate('observer.s.complete'):break
    page.wait_for_timeout(400);talk_through();shot('99-complete')
    assert page.evaluate("observer.s.scene==='capitalNight'&&observer.s.complete&&observer.s.chapter3Complete&&observer.s.chapter===3")
    assert {'sendang','capitalGate','capitalSquare','capitalArchive','engineChannels','engineThreads','engineSeal','palaceThrone','palacePrison','capitalNight'}<=set(seen),seen
    # Saved free roam: reload resumes outside the walls and still walks.
    page.wait_for_function("!observer.ui.screen&&!observer.busy");page.reload();page.locator('[data-act=continue]').click();settle()
    assert page.evaluate("observer.s.scene==='capitalNight'&&observer.s.complete")
    old=page.evaluate('observer.p.x');page.keyboard.down('ArrowRight');page.wait_for_timeout(450);page.keyboard.up('ArrowRight')
    assert page.evaluate('observer.p.x')>old+10
    assert not errors,errors
    print('PASS Chapter III from the Overlook arrow through',len(seen),'maps to CHAPTER 3 COMPLETED and saved free roam')

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'))
    try:run(browser)
    finally:browser.close()
