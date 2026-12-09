"""The Chapter III page (dist/bab3/): served from a real folder, a new journey begins on the royal road with the
Chapter III title, Chapters I-II behind it, and its saves stay apart from the full journey's."""
import os,subprocess,sys,time,socket
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'qa'/'capital';OUT.mkdir(parents=True,exist_ok=True)
assert subprocess.run([sys.executable,str(ROOT/'tools'/'make_chapter3_page.py'),'--check']).returncode==0,'bab3/index.html is out of date'
s=socket.socket();s.bind(('127.0.0.1',0));port=s.getsockname()[1];s.close()
server=subprocess.Popen([sys.executable,'-m','http.server',str(port),'--bind','127.0.0.1','--directory',str(ROOT/'dist')],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
    time.sleep(.8)
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'))
        page=b.new_page(viewport={'width':1280,'height':720});errors=[];bad=[]
        page.on('pageerror',lambda e:errors.append(str(e)));page.on('response',lambda r:bad.append(r.url) if r.status>=400 else None)
        base=f'http://127.0.0.1:{port}'
        # the full journey has a save of its own; the Chapter III page must not see it
        page.goto(base+'/');page.evaluate("localStorage.clear();localStorage.setItem('zabuza.chapter1.v1',JSON.stringify({version:3,chapter:1,scene:'bedroom',checkpoint:'bedroom',x:122,hp:100,stamina:100,exp:0,equipped:'Village Blade',inventory:{'Village Blade':1},tonicsFound:0,flags:{},kills:[],seedTrial:[],mirrors:[0,0,0,0],complete:false}));localStorage.setItem('zabuza.settings.v1',JSON.stringify({instant:true,mute:true,language:'en'}))")
        scripts=[];page.on('request',lambda r:scripts.append(r.url) if r.url.split('?')[0].endswith('.js') else None)
        page.goto(base+'/bab3/');page.wait_for_selector('#titleMenu [data-act=new]')
        assert page.locator('#titleMenu .chapter span').inner_text().strip()=='CHAPTER III'
        assert page.locator('[data-act=continue]').is_disabled(),'the full journey save does not show on the Chapter III page'
        page.wait_for_timeout(600);page.screenshot(path=str(OUT/'00-bab3-title.jpg'),quality=84)
        page.locator('[data-act=new]').click()
        page.wait_for_function("document.querySelector('#hud') && !document.querySelector('#loading:not([hidden])') && document.body.innerText.includes('CHAPTER III')",timeout=30000)
        page.wait_for_timeout(1200);page.screenshot(path=str(OUT/'00-bab3-start.jpg'),quality=84)
        saved=page.evaluate("JSON.parse(localStorage.getItem('zabuza.chapter3.v1')||'null')")
        assert saved and saved['chapter']==3 and saved['scene']=='royalroad','a new Chapter III journey starts on the royal road: %r'%(saved and saved.get('scene'))
        assert saved['flags'].get('ii_training') and saved['equipped']=='Ancient Iron Sword' and saved['inventory'].get('Field tonic')==5,'Chapters I-II stand behind it'
        stale=[u for u in scripts if '?v=' not in u]
        assert len(scripts)>20 and not stale,'every module of the Chapter III page carries its version, so no cached older one runs: %r'%stale[:5]
        full=page.evaluate("JSON.parse(localStorage.getItem('zabuza.chapter1.v1'))")
        assert full['scene']=='bedroom','the full journey save is untouched'
        # the full journey page still opens and loads its own save
        page.goto(base+'/');page.wait_for_selector('#titleMenu [data-act=continue]')
        assert not page.locator('[data-act=continue]').is_disabled()
        assert page.locator('#titleMenu .chapter span').inner_text().strip()=='CHAPTER I'
        b.close()
    assert not errors,errors
    assert not bad,bad
    print('PASS the Chapter III page starts on the royal road with its own saves; the full journey is untouched')
finally:server.terminate()
