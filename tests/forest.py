"""Play Chapter II in Chromium from an ordinary completed Chapter I save."""
from pathlib import Path
import os, json, mimetypes
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'qa'/'forest'
def run(browser):
    OUT.mkdir(parents=True,exist_ok=True)
    page=browser.new_page(viewport={'width':1280,'height':720})
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    def serve(route):
        name=route.request.url.split('forest.test/')[1].split('?')[0] or 'index.html'
        path=ROOT/'dist'/name
        if not path.is_file():
            errors.append('missing '+name);route.fulfill(status=404);return
        data=path.read_bytes()
        if name=='main.js':data=data.replace(b'new Game()\n',b'window.observer=new Game()\n')
        route.fulfill(body=data,content_type=mimetypes.guess_type(name)[0] or 'application/octet-stream')
    page.route('https://forest.test/**',serve)
    page.goto('https://forest.test/')
    page.evaluate("""async()=>{const {fresh,save}=await import('/progression.js');const s=fresh();Object.assign(s,{scene:'night',checkpoint:'night',x:400,complete:true,exp:310,equipped:'Ancient Iron Sword'});Object.assign(s.flags,{tree:true,reward:true,guardian:true,night:true});Object.assign(s.inventory,{'Ancient Map':1,'Ancient Iron Sword':1,'Three-Seal Inscription':1,'Field tonic':5});save(s);localStorage.setItem('zabuza.settings.v1',JSON.stringify({instant:true,reduced:true,mute:true,language:'id'}))}""")
    def capture(name):
        page.evaluate('observer.render.frame(.1)')
        page.screenshot(path=str(OUT/(name+'.jpg')),quality=86)

    def load():
        page.reload();page.locator('[data-act=continue]').click()
        page.wait_for_function('observer.p&&!observer.busy')
        page.evaluate('()=>{window.captureForest=name=>new Promise(resolve=>{window.captureRequest={name,resolve}})}')
        page.evaluate('async()=>{'+(ROOT/'tests/forest-inputs.js').read_text()+'}')
    load()
    seen=set()
    for step in range(240):
        page.evaluate("()=>{window.result=null;forestStep().then(x=>window.result=x).catch(e=>window.result='ERROR '+e.stack)}")
        while not page.evaluate("window.result"):
            page.wait_for_function('window.captureRequest || window.result',timeout=30000)
            name=page.evaluate('window.captureRequest?.name')
            if name:
                capture(name);page.evaluate('()=>{let r=window.captureRequest;window.captureRequest=null;r.resolve()}')
        label=page.evaluate('window.result')
        if label.startswith('ERROR') and page.evaluate("observer.ui.screen==='defeat'"):
            page.locator('[data-act=retry]').click();page.wait_for_function('!observer.busy && !observer.ui.screen')
            print('Retried encounter at',page.evaluate('observer.s.scene'),flush=True)
            continue
        assert not label.startswith('ERROR'),label
        stage=page.evaluate('()=>observer.s.scene')
        print(step,stage,label,flush=True)
        if (stage not in seen and stage!='night') or label in ['ii_lesson','ii_liberated','ii_seal','ii_write','ii_stock','complete']:
            page.wait_for_timeout(120);page.screenshot(path=str(OUT/(stage+'-'+label+'.jpg')),quality=84);seen.add(stage)
        if label=='ii_repaired':
            load();assert page.evaluate('observer.s.flags.ii_training && observer.s.flags.ii_repaired && observer.s.exp>=310')
        if label=='complete':break
    assert label=='complete'
    page.wait_for_function("!observer.ui.screen && !observer.busy")
    load()
    assert page.evaluate("observer.s.scene==='overlook' && observer.s.chapter2Complete && observer.s.firstSeal && observer.s.flags.ii_deliverLetter && observer.s.flags.ii_gather && observer.s.flags.ii_back && observer.s.inventory['Royal Binding Device'] && observer.s.inventory['Grass bracelet'] && !observer.s.inventory['Letter to Suri']")
    old=page.evaluate('observer.p.x');page.keyboard.down('ArrowLeft');page.wait_for_timeout(450);page.keyboard.up('ArrowLeft')
    assert page.evaluate('observer.p.x')<old-10
    assert not errors,errors
    print('PASS Chapter I carry-forward, all mandatory objectives, Chapter II ending, save reload and free roam',flush=True)
if __name__=='__main__':
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
        run(browser)
