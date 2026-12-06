"""Play the release with real keyboard events in Chromium. No save-state injection.
The fixture serves the exact static release in memory and exposes a read-only-by-convention
observer of the Game instance. Simulation runs through the normal RAF event loop.
"""
from pathlib import Path
import json, mimetypes, os
from collections import deque
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'qa'
OUT.mkdir(exist_ok=True)

def run(browser):
    page=browser.new_page(viewport={'width':1280,'height':720})
    page.set_default_timeout(7000)
    errors=[]
    page.on('pageerror',lambda err: errors.append(str(err)))
    page.on('console',lambda msg: errors.append(msg.text) if msg.type=='error' else None)
    def serve(route):
        rel=route.request.url.split('zabuza.test/',1)[1].split('?')[0] or 'index.html'
        path=ROOT/'dist'/rel
        if not path.is_file():
            errors.append('missing '+rel)
            route.fulfill(status=404,body='missing')
            return
        data=path.read_bytes()
        if rel=='main.js': data=data.replace(b'new Game()\n',b'window.observer = new Game()\n')
        route.fulfill(body=data,content_type=mimetypes.guess_type(str(path))[0] or 'application/octet-stream')
    page.route('https://zabuza.test/**',serve)
    page.goto('https://zabuza.test/')
    page.evaluate('document.fonts.ready')
    page.wait_for_function("document.querySelector('#menuBackdrop') && window.observer")
    page.wait_for_timeout(300)
    def shot(name):
        page.wait_for_timeout(600)
        page.screenshot(path=str(OUT/(name+'.jpg')),quality=87)
    def see(js):return page.evaluate('()=>{const g=window.observer; return ('+js+')}')
    def press(key):page.keyboard.press(key)
    def tick(frames):
        # Fixed engine frames avoid timing drift in input recordings; timers and media
        # continue using their browser clocks. No game state or actor positions are set.
        page.evaluate('(n)=>{const g=observer;for(let i=0;i<n;i++){g.update(1/60);g.render.frame(1/60)}}',frames)
    def state():return see('({s:g.s?.scene,x:g.p?.x,y:g.p?.y,pose:g.p?.state,dialog:g.cine.who,waiting:g.cine.wait,busy:g.busy,ui:g.ui.screen,near:g.near?.id,goal:document.querySelector("#goal").textContent})')
    def chat():
        for _ in range(70):
            if not see('g.cine.running'):return
            if see('g.cine.wait>0'):tick(50)
            else:press('e')
        raise AssertionError(('dialogue',state()))
    def at(x):
        for _ in range(180):
            if see('g.cine.running'):chat()
            diff=x-see('g.p.x')
            if abs(diff)<3:break
            key='d' if diff>0 else 'a'
            page.keyboard.down(key);tick(max(1,min(15,round(abs(diff)/1.8))));page.keyboard.up(key);tick(2)
        else:raise AssertionError(('walk',x,state()))
    def interact(id,shotname=None):
        obj=see('g.level.things.find(o=>o.id==='+json.dumps(id)+')')
        at(obj['x'])
        assert see('g.near?.id')==id,(id,state())
        press('e')
        if shotname:tick(40);shot(shotname)
        chat()
    def study(id):
        interact('study_'+id)
        assert see('g.ui.screen')=='study'
        def choose(i):
            page.wait_for_function('!observer.ui.sliding');page.locator('[data-act="study-'+str(i)+'"]').click()
        if id=='loom':
            for n in [1,3,5,6,7,8,9,11,12,13,17,21,22,23]:choose(n)
        elif id=='tablet':
            start=tuple(see('g.s.studies.tablet.cells'));last=(1,2,3,4,5,6,7,8,0)
            q=deque([start]);path={start:[]}
            while q:
                a=q.popleft()
                if a==last:break
                h=a.index(0)
                for i in range(9):
                    if abs(i%3-h%3)+abs(i//3-h//3)!=1:continue
                    b=list(a);b[i],b[h]=b[h],b[i];b=tuple(b)
                    if b not in path:path[b]=path[a]+[i];q.append(b)
            assert last in path,'seal must be solvable'
            for i in path[last]:choose(i)
        else:
            for i,j in [(0,1),(1,2),(2,0),(1,2),(0,1),(1,2),(2,0)]:choose(i);choose(j)
        assert see('!!g.s.flags.study_'+id)
        choose('leave')
    def exit_to(scene):
        interact('exit')
        page.wait_for_function('(k)=>observer.s.scene===k&&!observer.busy',arg=scene)
        print('entered',scene,flush=True)
    def fight():
        retries=0
        for i in range(2200):
            if see('g.ui.screen')=='defeat':
                retries+=1
                assert retries<=3,('combat defeat',state())
                previous=see('[g.s.tonicsFound,g.s.inventory["Field tonic"]||0]')
                page.locator('[data-act=retry]').click();page.wait_for_function('!observer.busy')
                assert previous==see('[g.s.tonicsFound,g.s.inventory["Field tonic"]||0]')
            if see('g.cine.running'):chat()
            if see("g.s.hp<40&&g.s.inventory['Field tonic']>0"):press('q')
            foe=see('g.enemies.filter(e=>e.hp>0).sort((a,b)=>Math.abs(a.x-g.p.x)-Math.abs(b.x-g.p.x))[0]?.x')
            if foe is None:return
            diff=foe-see('g.p.x');key='d' if diff>=0 else 'a'
            page.keyboard.down(key)
            if abs(diff)>49:tick(5)
            else:
                tick(1)
                if see('g.p.onGround&&!g.p.action'):press('Space');tick(2)
                if see('!g.p.action&&g.p.attackCooldown<=0'):press('j')
                page.keyboard.up(key);tick(6)
            page.keyboard.up(key)
        raise AssertionError('combat timeout')
    shot('01-main-menu')
    assert page.locator('[data-act=continue]').is_disabled()
    page.locator('[data-act=settings]').click();page.locator('[data-setting=instant]').check()
    page.locator('[data-setting=dialogue]').fill('22');page.locator('[data-act=back]').click()
    page.locator('[data-act=credits]').click();page.get_by_role('button',name='Back',exact=True).click()
    page.locator('[data-act=new]').click();page.wait_for_function('observer.p&&!observer.busy')
    tick(93);shot('20-nightmare')
    assert see("g.s.scene==='bedroom' && g.cine.mode==='opening' && g.p.y<g.level.ground")
    tick(200)
    assert page.locator('#portrait').is_hidden() and page.locator('#caption').is_visible()
    chat();shot('02-bedroom')
    interact('books');interact('letter');exit_to('village');at(599);shot('03-village')
    interact('bridge');exit_to('tree');interact('tree','04-old-tree');exit_to('healer')
    interact('sick');interact('shellgift');interact('herb');interact('sick')
    assert see('g.s.flags.give&&!g.s.inventory.Silverleaf&&!g.s.inventory["River Shell"]')
    press('r');assert page.get_by_text('Quest Journal',exact=True).is_visible();press('Escape');press('Escape')
    press('Escape');page.locator('[data-act=menu]').click();page.reload()
    page.locator('[data-act=continue]').click();page.wait_for_function('observer.p&&!observer.busy')
    assert see('g.s.scene==="healer"&&g.s.flags.give&&g.s.flags.shellgift')
    exit_to('shop')
    for object_id in ['ledger','oldmap','bell']:
        obj=see('g.level.things.find(o=>o.id==='+json.dumps(object_id)+')')
        at(obj['x']);prompt=page.locator('#prompt');box=prompt.bounding_box()
        assert abs(box['x']+box['width']/2-obj['x']*2)<3
        assert abs(box['y']+box['height']-(306+obj['artY']-obj['promptHeight'])*2)<3
        assert obj['label'] in prompt.inner_text();prompt.click();chat()
    interact('shop','05-merchant');exit_to('meadow')
    at(230);shot('06-meadow');interact('hill');fight();interact('chest1');exit_to('ridge')
    fight()
    # Jump to the optional elevated satchel via the first stepping stone.
    at(842);press('Space');tick(45);at(870);press('Space');page.keyboard.down('d');tick(34);page.keyboard.up('d');tick(20)
    interact('cache');exit_to('trail');fight();interact('shelter');page.wait_for_function('!observer.busy');assert see('g.s.tonicsFound===5');exit_to('exterior');chat();at(310);shot('07-sanctuary-entrance')
    interact('inscription');exit_to('sequence');interact('seedclue');interact('rain');assert see('g.s.seedTrial.length===1&&!g.sanctuary.failure');interact('seed');assert see('g.s.seedTrial.length===2&&!g.sanctuary.failure');interact('sun');assert see('g.sanctuary.failure>0&&!g.s.flags.sequence');tick(58)
    for id in ('seed','rain','sun'):interact(id)
    exit_to('light');interact('lightclue')
    initial=see('g.s.mirrorStart')
    interact('mirror3');assert see('g.s.mirrors')!=initial
    interact('lightReset');assert see('g.s.mirrors')==initial
    moves=page.evaluate("""async()=>{
        const {linkedTurn,lightStops}=await import('/sanctuary.js')
        const initial=observer.s.mirrors,queue=[[initial,[]]],seen=new Set([initial.join('')])
        for(const [stops,moves] of queue){
            if(stops.every((stop,i)=>stop===lightStops[i]))return moves
            for(let i=0;i<4;i++){
                const next=linkedTurn(stops,i),key=next.join('')
                if(!seen.has(key)){seen.add(key);queue.push([next,[...moves,i]])}
            }
        }
    }""")
    assert len(moves)>=5
    for i in moves:interact(f'mirror{i}');tick(30)
    chat();assert see('g.s.flags.light&&g.sanctuary.gate===1')
    exit_to('passage');interact('muralclue');interact('leaf');assert not see('!!g.s.flags.passage')
    interact('hand');assert not see('g.eligible(g.level.things.find(o=>o.id==="hand"))');stock=see('(g.s.inventory["Field tonic"]||0)+3');exit_to('arena')
    assert see('g.cine.who==="Daffa"&&g.cine.text.includes("Three field tonics")');chat()
    assert stock==see('g.s.inventory["Field tonic"]')
    for _ in range(200):
        if see('g.s.hp<90'):break
        tick(12)
    press('q');assert see('g.s.inventory["Field tonic"]')==stock-1
    for _ in range(200):
        if see('g.ui.screen==="defeat"'):break
        tick(60)
    assert see('g.ui.screen==="defeat"'),state()
    page.locator('[data-act=retry]').click();page.wait_for_function('!observer.busy');chat()
    assert see('g.s.inventory["Field tonic"]')==(4 if stock-1<=3 else stock-1)
    # Advance on a visible target, using only direction, attack and potion inputs.
    page.add_script_tag(content=(ROOT/"tests/guardian-controls.js").read_text())
    block_seen=False
    for i in range(8000):
        if see('g.s.flags.guardian'):break
        stage=see('g.encounter.stage')
        if stage:
            if stage=='line':
                assert see('g.cine.who==="Daffa"&&g.cine.text==="Najwa! Finish it!"')
                block_seen=True;shot('11-broken-sword');chat()
            elif stage=='evade':press('Shift')
            elif stage=='core':
                before=see('g.encounter.hits');press('e');assert see('g.encounter.hits')==before
                shot('12-core-strike')
                
                positions=[]
                for point in range(10):
                    target=page.locator('#coreTarget');assert int(target.get_attribute('data-point'))==point
                    box=target.bounding_box()
                    assert 0<=box['x']<1280-box['width'] and 0<=box['y']<720-box['height']
                    positions.append((round(box['x']),round(box['y'])))
                    target.click();tick(16)
                assert len(set(positions))==10
            else:tick(15)
            continue
        assert see('g.ui.screen!=="defeat"'),('boss defeat',state(),see('[g.boss.hp,g.boss.state,g.boss.move]'))
        page.evaluate('driveGuardian(75)')
        if i==4:shot('08-boss')
    assert see('g.s.flags.guardian') and block_seen
    interact('reward');page.locator('[data-act=camp]').click()
    press('i');page.locator('[data-act^=equip-]').click()
    assert see('g.s.equipped==="Ancient Iron Sword"')
    press('Escape');exit_to('night');tick(170);shot('09-campfire')
    chat();page.wait_for_function('observer.ui.screen==="ending"');shot('10-completion')
    page.wait_for_function('!observer.busy&&!observer.ui.screen')
    assert not page.locator('.objective').is_visible()
    at(420)
    press('Escape');page.locator('[data-act=menu]').click();page.reload();page.locator('[data-act=continue]').click()
    page.wait_for_function('observer.s?.scene==="night"&&!observer.busy&&!observer.ui.screen')
    assert abs(see('g.p.x')-420)<5
    at(370)
    assert see('g.s.complete&&g.s.inventory["Ancient Map"]&&g.s.inventory["Three-Seal Inscription"]&&g.s.exp>=250')
    assert not errors,errors
    print('PASS all scenes, puzzles, dialogue, combat, defeat, rewards, continued saves and ending',flush=True)
    page.close()

if __name__=='__main__':
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
        run(browser)
        browser.close()
