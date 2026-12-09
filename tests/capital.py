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
    def shot_board(name):page.screenshot(path=str(OUT/(name+'.jpg')),quality=84)
    def settle():
        page.wait_for_function('observer.p&&!observer.busy',timeout=30000)
    def talk_through():
        # through dialogue, and through the staged cutscenes between its lines (the walks, the knock-outs, the fades)
        for _ in range(600):
            if page.evaluate('observer.cine.running'):page.keyboard.press('KeyE');page.wait_for_timeout(30)
            elif page.evaluate("observer.ui.screen==='forestTitle'||['stage','cart'].includes(observer.forest.ride?.kind)&&!observer.forest.ride.wardens&&!observer.ui.screen"):page.wait_for_timeout(100)
            else:break
    page.reload();page.locator('[data-act=continue]').click();settle()
    assert page.evaluate("observer.s.scene==='overlook'&&observer.s.complete")
    assert page.evaluate("document.getElementById('goal').textContent===''"),'a completed chapter shows no objective'
    # Walk to the east end: the Continue Journey arrow takes them into Chapter III.
    page.evaluate('observer.p.x=2070;observer.s.x=2070');page.wait_for_timeout(100)
    page.keyboard.press('KeyE');page.wait_for_timeout(200);settle()
    # Chapter III opens in Sendang: the title, then a black card for the weeks on the road, then they ask where they are.
    assert page.evaluate("observer.s.scene==='sendang'&&observer.s.chapter===3&&!observer.s.complete"),page.evaluate('[observer.s.scene,observer.s.chapter]')
    page.wait_for_timeout(300);shot('01-title')
    page.wait_for_function("document.querySelector('.forestTitleCard.line')",timeout=6000);page.wait_for_timeout(500);shot('01b-weeks-later')
    assert page.evaluate("document.querySelector('.forestTitleCard.line').textContent").startswith(('Some weeks','Beberapa minggu'))
    page.wait_for_function('observer.cine.running',timeout=8000)
    for n in range(12):
        if page.evaluate("observer.cine.who==='Pak Wiryo'"):break
        page.keyboard.press('KeyE');page.wait_for_timeout(60)
    page.wait_for_timeout(200);shot('02-sendang-ask');assert page.evaluate("observer.cine.who==='Pak Wiryo'&&!document.getElementById('portrait').hidden"),'Pak Wiryo answers, with his portrait'
    talk_through();assert page.evaluate('observer.s.flags.iii_open')
    # The way up to the spring is the stone stair in the middle of the village, marked with an up arrow; it opens only
    # once Mbok Sekar has asked them up (no map before the one before it is done).
    assert page.evaluate("(o=>o&&o.up&&!observer.eligible(o)&&o.x>300&&o.x<400)(observer.level.things.find(o=>o.id==='link_sendangSpring'))"),'the spring stair waits for Sekar'
    assert page.evaluate("observer.enemies.length")==0
    def rush_at(x,face=1,shoot=None):
        page.wait_for_function("observer.p.action===''&&(observer.p.rushCool||0)<=0",timeout=8000)
        page.evaluate(f"observer.p.x={x};observer.s.x={x};observer.p.face={face};observer.p.vx=0")
        page.keyboard.press('KeyK')
        if shoot:
            for at,tag in shoot:page.wait_for_function(f"observer.p.action!=='rush'||observer.p.actionTime>={at}",timeout=3000);shot(tag)
        page.wait_for_function("observer.p.action===''",timeout=3000)
    def play_lesson():
        # Daffa's Dawn Rush lesson, with no creature about: one sheaf, three in one rush, sheaves he raises left and
        # right that she turns to cut before they drop, then through Daffa's own charge, from both ends, on his flash.
        L='observer.forest.capital.lesson'
        page.wait_for_function(f'{L}&&{L}.stage===0',timeout=5000)
        page.evaluate('observer.config.reduced=false');X=page.evaluate(f'{L}.x');M=page.evaluate(f'{L}.mid')
        assert page.evaluate("!document.getElementById('rush').hidden"),'the Rush button shows during the lesson'
        assert page.evaluate('observer.enemies.length')==0,'no boars on the road during the lesson'
        page.keyboard.press('KeyJ');page.wait_for_timeout(400)
        def until(stage,first=None):
            for k in range(4):
                rush_at(X+20,1,first if k==0 else None);page.wait_for_timeout(300)
                if page.evaluate(f'{L}.stage>={stage}'):return
            raise AssertionError('lesson stuck before stage %d'%stage)
        until(1,[(.12,'02a-rush-windup'),(.35,'02b-rush-dash'),(.52,'02c-rush-ring')]);shot('02d-three-sheaves')
        until(2)
        for n in range(14):
            page.wait_for_function(f"(l=>!l||l.stage>2||l.up&&!l.up.top&&!l.up.sink&&l.up.rise<.05)({L})",timeout=8000)
            if page.evaluate(f'{L}.stage>2'):break
            if n==1:shot('02e-raised-sheaf')
            side=page.evaluate(f"Math.sign({L}.up.x-{L}.mid)");rush_at(M,side);page.wait_for_timeout(100)
        page.wait_for_function(f'{L}.stage===3',timeout=6000);assert page.evaluate(f'{L}.got')==4
        # standing still in his charge knocks her back
        for attempt in range(4):
            page.wait_for_function(f"{L}.charge.mode==='charge'",timeout=10000);page.evaluate('observer.p.invincible=0;observer.p.vx=0')
            try:page.wait_for_function(f'{L}.knocked',timeout=4000);break
            except Exception:
                if attempt==3:raise AssertionError('the charge never knocked her back')
        page.wait_for_timeout(60);shot('02f-knocked')
        for n in range(8):
            page.wait_for_function(f"(l=>!l||l.stage>3||l.flashing)({L})",timeout=10000)
            if page.evaluate(f'!{L}||{L}.stage>3'):break
            page.evaluate(f"observer.p.rushCool=0;observer.s.stamina=100;observer.p.vx=0;observer.p.face=Math.sign({L}.daffaX-observer.p.x)||1");page.keyboard.press('KeyK')
            if n==0:page.wait_for_function("observer.p.action!=='rush'||observer.p.actionTime>=.36",timeout=3000);shot('02g-through-daffa')
            page.wait_for_function("observer.p.action===''",timeout=3000)
        page.wait_for_function("observer.ui.screen==='forestTitle'",timeout=6000);page.wait_for_timeout(700);shot('02h-acquired')
        for _ in range(400):
            if page.evaluate("observer.ui.screen==='forestTitle'"):page.wait_for_timeout(100)
            elif page.evaluate("observer.cine.running&&!/Celengnya Mbok|Sekar’s boars/.test(JSON.stringify(observer.cine.lines))"):page.keyboard.press('KeyE');page.wait_for_timeout(30)
            else:break
        page.evaluate('observer.config.reduced=true')
        assert page.evaluate('observer.s.flags.iii_rush&&!observer.forest.capital.lesson')
    def play_boars():
        # The road's boars come out only after the lesson. They keep together as one herd; one Dawn Rush cuts them all.
        assert page.evaluate("observer.enemies.filter(e=>e.hp>0&&e.kind==='boar').length")==3,'three boars on the road'
        assert not page.evaluate('observer.s.flags.iii_boars'),'Daffa has not seen the boars yet'
        page.evaluate("observer.p.x=observer.s.x=480;observer.p.face=1");page.wait_for_function('observer.cine.running',timeout=4000)
        shot('02i-boars');talk_through();assert page.evaluate('observer.s.flags.iii_boars')
        page.evaluate('observer.p.invincible=6;observer.s.hp=100');page.wait_for_timeout(1500)
        spread=page.evaluate("(b=>Math.max(...b)-Math.min(...b))(observer.enemies.filter(e=>e.hp>0).map(e=>e.x))")
        assert spread<70,'the herd keeps together (%d px)'%spread
        page.wait_for_function("observer.p.action===''",timeout=3000)
        page.evaluate("(()=>{const b=observer.enemies.filter(e=>e.hp>0).sort((a,c)=>a.x-c.x);observer.p.rushCool=0;observer.s.stamina=100;observer.p.x=observer.s.x=526;observer.p.face=1;observer.p.vx=0;b.forEach((e,i)=>{e.x=568+i*18;e.state='recover';e.timer=.8})})()")
        before=page.evaluate("observer.enemies.map(e=>e.hp)")
        page.keyboard.press('KeyK');page.wait_for_function("observer.p.action!=='rush'||observer.p.actionTime>=.38",timeout=3000);shot('02j-rush-boars')
        page.wait_for_function("observer.p.action===''",timeout=3000)
        hit=sum(1 for a,b in zip(before,page.evaluate("observer.enemies.map(e=>e.hp)")) if b<a)
        assert hit==3,'one Dawn Rush cuts the whole herd (%d)'%hit
        fight('02k');assert page.evaluate("observer.enemies.every(e=>e.hp<=0)"),'the road is clear'
        # the herd down, Daffa has a word for her
        page.wait_for_function('observer.cine.running',timeout=4000);talk_through();assert page.evaluate('observer.s.flags.iii_goodgirl')
    def play_spring():
        # The Spring Pools board: pour along the shortest solution by tapping the pools on the canvas.
        page.wait_for_selector('.capitalBoard.spring canvas');page.wait_for_timeout(300)
        info=page.evaluate("async()=>{const m=await import('/capital-puzzles.js'),b=await import('/capital-boards.js');return {path:m.springSearch().path,pools:b.POOLS}}")
        box=page.locator('.capitalBoard.spring canvas').bounding_box();sx,sy=box['width']/320,box['height']/204
        def tap(i):p=info['pools'][i];page.mouse.click(box['x']+(p['x']+p['w']/2)*sx,box['y']+(p['top']+p['floor'])/2*sy);page.wait_for_timeout(60)
        tap(0);tap(1);page.wait_for_timeout(1300);shot('03a-spring-pour')
        tap(0);tap(1);page.wait_for_timeout(200)  # 3/5/0 → nothing: the middle pool is full
        page.locator('.capitalBoard footer button').first.click();page.wait_for_timeout(200)  # reset
        for n,(a,b) in enumerate(info['path']):
            tap(a);tap(b);page.wait_for_timeout(1500)
            if n==len(info['path'])-1:page.wait_for_timeout(500);page.screenshot(path=str(OUT/'03b-spring-solved.jpg'),quality=84)
        page.wait_for_function("observer.ui.screen!=='forestBoard'",timeout=8000)
    def play_yard():
        # The Grain Yard: drag each cart along the shortest solution, then ride the cart through the inner gate.
        page.wait_for_selector('.capitalBoard.yard canvas');page.wait_for_timeout(300)
        info=page.evaluate("async()=>{const m=await import('/capital-puzzles.js'),b=await import('/capital-boards.js');return {path:m.yardSearch().path,carts:m.YARD.carts,V:b.YARD_VIEW}}")
        box=page.locator('.capitalBoard.yard canvas').bounding_box();sx,sy=box['width']/320,box['height']/204;V=info['V']
        def drag(c,d):
            cx=V['x']+(c['c']+.5)*V['cell'];cy=V['y']+(c['r']+.5)*V['cell'];dx,dy=(d*V['cell'],0) if c['h'] else (0,d*V['cell'])
            page.mouse.move(box['x']+cx*sx,box['y']+cy*sy);page.mouse.down()
            for k in range(1,6):page.mouse.move(box['x']+(cx+dx*k/5)*sx,box['y']+(cy+dy*k/5)*sy)
            return lambda:(page.mouse.up(),page.wait_for_timeout(120))
        # Tarno's cart is boxed in at the start: a drag moves nothing.
        up=drag(info['carts'][0],2);up();assert page.evaluate("document.querySelector('.capitalBoard.yard .boardFeedback').textContent===''")
        for n,(i,d) in enumerate(info['path']):
            up=drag(state[i],d)
            if n==4:page.wait_for_timeout(60);page.screenshot(path=str(OUT/'05a-yard-drag.jpg'),quality=84)
            up();state[:]=page.evaluate("([cs,i,d])=>import('/capital-puzzles.js').then(m=>m.slide(cs,i,d))",[state,i,d])
        page.wait_for_timeout(600);page.screenshot(path=str(OUT/'05b-yard-solved.jpg'),quality=84)
        page.wait_for_function("observer.ui.screen!=='forestBoard'",timeout=8000)
    def advance_until(cond,timeout=20):
        # press through dialogue (and wait through what is staged between it) until cond holds
        for _ in range(int(timeout*1000/60)):
            if page.evaluate(cond):return
            if page.evaluate('observer.cine.running'):page.keyboard.press('KeyE')
            page.wait_for_timeout(60)
        raise AssertionError(cond+' '+page.evaluate("JSON.stringify({ride:observer.forest.ride&&{kind:observer.forest.ride.kind,phase:observer.forest.ride.phase,t:observer.forest.ride.t},p:observer.p.x,d:observer.d.x,cine:observer.cine.running,screen:observer.ui.screen,scene:observer.s.scene})"))
    def ride_cart():
        advance_until("observer.forest.ride?.kind==='cart'&&observer.forest.ride.phase==='roll'")
        page.wait_for_timeout(1500);shot('05c-cart-roll')
        advance_until("observer.forest.ride?.phase==='check'&&observer.cine.running||observer.s.scene==='capitalSquare'");shot('05d-cart-check')
        advance_until("observer.s.scene==='capitalSquare'&&!observer.busy&&observer.forest.ride?.square");page.wait_for_timeout(500);shot('06-capitalSquare-arrive')
        advance_until("observer.forest.ride?.phase==='turn'&&!observer.cine.running");page.wait_for_timeout(1200);shot('06a-square-turn');talk_through()
        assert page.evaluate('observer.s.flags.iii_square')
        seen.append('capitalSquare')
    def play_dial():
        page.wait_for_selector('.capitalBoard.dial canvas');page.wait_for_timeout(3600);page.screenshot(path=str(OUT/'06d-dial.jpg'),quality=84)
        page.locator('.capitalBoard.dial canvas').click();page.wait_for_function("observer.ui.screen!=='forestBoard'",timeout=6000)
    def board_tap(kind,x,y):
        box=page.locator(f'.capitalBoard.{kind} canvas').bounding_box();page.mouse.click(box['x']+x*box['width']/320,box['y']+y*box['height']/204);page.wait_for_timeout(50)
    def play_ink():
        # The sunbeam desk: the shutter to low sun (taps on the window), the sheet down until its name lies in the streak.
        page.wait_for_selector('.capitalBoard.ink canvas');page.wait_for_timeout(300)
        info=page.evaluate("import('/capital-puzzles.js').then(m=>({s:m.inkSearch().solutions[0],start:m.INK.start,n:m.INK.angles.length}))")
        a=info['start']['angle']
        while a!=info['s']['angle']:board_tap('ink',36,100);a=(a+1)%info['n'];page.wait_for_timeout(150)
        shot_board('06h-ink-low')
        k=info['start']['sheet']
        while k!=info['s']['sheet']:board_tap('ink',306,150 if info['s']['sheet']>k else 50);k+=1 if info['s']['sheet']>k else -1;page.wait_for_timeout(150)
        page.wait_for_timeout(1500);shot_board('06i-ink-read')
        page.wait_for_function("observer.ui.screen!=='forestBoard'",timeout=8000)
    def fight(tag):
        # Clear the map: a plain cut rings off a Lily Warden's shield, Crescent Break splits it, then cuts finish it.
        for n in range(200):
            live=page.evaluate("observer.enemies.filter(e=>e.hp>0).map(e=>({x:e.x,kind:e.kind,shield:!!e.shield,hp:e.hp}))")
            if not live:return
            e=min(live,key=lambda e:e['x']);x=e['x']-26
            page.evaluate(f"observer.s.hp=observer.s.maxHp||100;observer.s.stamina=100;observer.p.crescentCool=0;observer.p.x={x};observer.s.x={x};observer.p.face=1;observer.p.vx=0")
            page.wait_for_function("observer.p.action===''",timeout=3000)
            if e['shield'] and tag not in shots_taken:
                shots_taken.add(tag)
                # (a key pressed in the first moments after an arrival's words can be lost: the cut is tried up to three times)
                for attempt in range(3):
                    page.wait_for_function("observer.p.action===''",timeout=3000)
                    page.evaluate("(()=>{const e=observer.enemies.find(e=>e.hp>0&&e.shield);e.state='recover';e.timer=1.5;e.face=-1;observer.p.x=observer.s.x=e.x-24;observer.p.face=1;observer.forest.capital.guardHinted=0;document.getElementById('notice').textContent=''})()");page.keyboard.press('KeyJ');page.wait_for_timeout(160)
                    shot(tag+'-warden-clang')
                    assert page.evaluate(f"observer.enemies.find(e=>e.hp>0&&e.shield).hp")==e['hp'],'a plain cut does nothing to the shield'
                    try:page.wait_for_function("document.getElementById('notice').textContent.includes('Crescent')",timeout=1500);break
                    except Exception:
                        if attempt==2:raise AssertionError('Daffa calls for Crescent Break: %s / %s'%(tag,page.evaluate("document.getElementById('notice').textContent")))
                page.wait_for_function("observer.p.action===''",timeout=3000);page.wait_for_timeout(300)
                # Dawn Rush through the shield's edge: it reels with Najwa at its bare back, and a cut there lands
                for attempt in range(3):
                    page.wait_for_function("observer.p.action===''",timeout=3000)
                    page.evaluate("(()=>{const e=observer.enemies.find(e=>e.hp>0&&e.shield);observer.p.x=observer.s.x=e.x-30;observer.p.face=1;observer.p.rushCool=0;observer.p.invincible=2;observer.s.stamina=100;e.face=-1;e.state='recover';e.timer=1;e.dazed=0})()")
                    hp=page.evaluate("observer.enemies.find(e=>e.hp>0&&e.shield).hp");page.keyboard.press('KeyK')
                    try:page.wait_for_function("observer.p.action==='rush'",timeout=600)
                    except Exception:
                        if attempt==2:raise AssertionError('Dawn Rush did not start')
                        continue
                    page.wait_for_function("observer.p.action!=='rush'||observer.p.actionTime>=.47",timeout=3000);shot(tag+'-warden-through');break
                assert page.evaluate("(()=>{const e=observer.enemies.find(e=>e.hp>0&&e.shield);return e.dazed>0&&observer.p.x>e.x&&e.hp<%s})()"%hp),'Dawn Rush through the shield leaves it reeling: %s'%page.evaluate("(()=>{const e=observer.enemies.find(e=>e.hp>0&&e.shield);return JSON.stringify({d:e.dazed,ex:e.x,px:observer.p.x,hp:e.hp,a:observer.p.action,t:observer.p.actionTime})})()")
                page.wait_for_function("observer.p.action===''",timeout=3000);hp=page.evaluate("observer.enemies.find(e=>e.hp>0&&e.shield).hp")
                page.evaluate("(()=>{const e=observer.enemies.find(e=>e.hp>0&&e.shield);observer.p.x=observer.s.x=Math.min(observer.p.x,e.x+28);observer.p.face=-1})()");page.keyboard.press('KeyJ');page.wait_for_timeout(200)
                assert page.evaluate("observer.enemies.find(e=>e.hp>0&&e.shield).hp")<hp,'a cut on its bare back lands'
                page.wait_for_function("observer.p.action===''",timeout=3000);page.wait_for_timeout(300)
                for attempt in range(3):
                    page.evaluate("(()=>{const e=observer.enemies.find(e=>e.hp>0&&e.kind==='warden');observer.p.x=observer.s.x=e.x-58;observer.p.face=1;observer.p.crescentCool=0;e.state='idle';e.dazed=0;observer.s.stamina=100})()");page.keyboard.press('KeyL');page.wait_for_timeout(230);shot(tag+'-warden-break')
                    page.wait_for_function("observer.p.action===''",timeout=3000)
                    if page.evaluate("observer.enemies.some(e=>e.hp>0&&e.kind==='warden'&&!e.shield)"):break
                    page.wait_for_timeout(300)
                assert page.evaluate("observer.enemies.filter(e=>e.hp>0&&e.kind==='warden'&&!e.shield).length")>=1,'Crescent Break splits the shield'
                continue
            page.keyboard.press('KeyL' if e['shield'] else 'KeyJ');page.wait_for_timeout(120)
            if e['kind']=='shade' and tag+'s' not in shots_taken:shots_taken.add(tag+'s');shot(tag+'-shade')
            page.wait_for_timeout(260)
        raise AssertionError('the engine creatures were not cleared')
    shots_taken=set()
    def board_at(kind,x,y):
        box=page.locator(f'.capitalBoard.{kind} canvas').bounding_box();return box['x']+x*box['width']/320,box['y']+y*box['height']/204
    def play_seal():
        # The Second Seal's keeper (seal-keeper.js): woken as they walk up to the door, then fought. Its plate turns a
        # plain cut; it vents after a slam and the open chest takes every blow; at half strength its lamp burns red.
        K='observer.forest.capital.keeper'
        advance_until(f"{K}.fighting");page.wait_for_timeout(400);shot('07g-keeper-fight')
        def at_keeper():
            page.evaluate(f"(()=>{{const k={K},p=observer.p;observer.s.hp=100;observer.s.stamina=100;p.crescentCool=0;p.rushCool=0;p.x=observer.s.x=k.x-40;p.face=1;p.vx=0;p.invincible=3}})()")
            page.wait_for_function("observer.p.action===''",timeout=4000)
        at_keeper();page.evaluate(f"(()=>{{const k={K};k.mode='recover';k.timer=2;k.open=0}})()");hp=page.evaluate(f'{K}.hp');page.keyboard.press('KeyJ')
        page.wait_for_function(f"{K}.hp<{hp}",timeout=2000);lost=hp-page.evaluate(f'{K}.hp')
        assert lost<10,'the plate turns a plain cut (%s)'%lost
        page.wait_for_function("document.getElementById('notice').textContent.includes('Crescent')",timeout=2000)
        # a slam, then the vent: the open chest takes a full blow
        page.wait_for_function("observer.p.action===''",timeout=3000)
        page.evaluate(f"(()=>{{const k={K};k.move='slam';k.mode='warn';k.timer=k.warnTime=.3;k.anim=0;observer.p.invincible=4}})()")
        page.wait_for_function(f"{K}.mode==='vent'&&{K}.open>.9",timeout=4000);shot('07h-keeper-vent')
        at_keeper();page.evaluate(f"{K}.timer=2");hp=page.evaluate(f'{K}.hp');page.keyboard.press('KeyJ')
        page.wait_for_function(f"{K}.hp<{hp}",timeout=2000);assert hp-page.evaluate(f'{K}.hp')>=24,'the open chest takes a full blow'
        # half strength: the lamp burns red
        page.wait_for_function("observer.p.action===''",timeout=3000)
        page.evaluate(f"(()=>{{const k={K};k.hp=Math.round(k.max*.5)+4;k.mode='recover';k.timer=2}})()");at_keeper();page.keyboard.press('KeyL')
        page.wait_for_function('observer.cine.running',timeout=4000);talk_through();assert page.evaluate('observer.s.flags.iii_sealrage')
        page.evaluate(f"(()=>{{const k={K};k.move='gaze';k.mode='warn';k.timer=k.warnTime=.5;k.anim=0;observer.p.invincible=4}})()")
        page.wait_for_function(f"{K}.hazards.some(h=>h.kind==='beam'&&h.reach>120)",timeout=4000);shot('07i-keeper-sweep')
        # beaten: it kneels, speaks the smith's word, steps aside, and Najwa breaks the seal
        page.wait_for_function(f"{K}.mode!=='attack'",timeout=4000)
        page.evaluate(f"(()=>{{const k={K};k.hp=12;k.mode='recover';k.timer=2;k.hazards=[]}})()");at_keeper();page.keyboard.press('KeyL')
        advance_until(f"{K}.mode==='down'");page.wait_for_timeout(900);shot('07j-keeper-down')
        advance_until("observer.cine.running");page.wait_for_timeout(200);shot('07j-keeper-word')
        for ph in ('hand','truth','crack','fall'):
            advance_until(f"observer.forest.ride?.phase==='{ph}'||observer.s.flags.iii_seal");page.wait_for_timeout(500 if ph!='fall' else 250);shot('07j-seal-'+ph)
        page.wait_for_function("observer.s.flags.iii_seal",timeout=12000)
    def crown_wait(expr,timeout=15000):page.wait_for_function(expr,timeout=timeout)
    def at_crown(dx=-40,face=1):
        page.evaluate(f"(()=>{{const c=observer.forest.capital.crown,p=observer.p;observer.s.hp=100;observer.s.stamina=100;p.crescentCool=0;p.rushCool=0;p.x=observer.s.x=c.x+({dx});p.face={face};p.vx=0;p.invincible=1}})()")
        page.wait_for_function("observer.p.action===''",timeout=4000)
    def play_crown():
        # The Throne Hall: six guards first, while the Crown watches from his throne; no intro while one stands.
        crown_wait("observer.cine.running");page.wait_for_timeout(300);shot('08-throne-guards')
        assert page.evaluate("observer.enemies.filter(e=>e.hp>0&&e.kind==='soldier').length")==6,'six guards stand before the throne'
        talk_through();page.wait_for_timeout(400)
        assert not page.evaluate("observer.s.flags.iii_throne||!!observer.forest.ride"),'the Crown waits while his guards stand'
        fight('throne')
        # Then they walk up from where she stands, the Crown speaks from his steps, glides down and lifts the staff, then his title.
        crown_wait("observer.forest.ride?.phase==='walk'||observer.cine.running")
        page.wait_for_timeout(500);shot('08a-throne-walk')
        crown_wait("observer.cine.running")
        for n in range(30):
            if not page.evaluate('observer.cine.running'):break
            if n==4:shot('08b-crown-speaks')
            page.keyboard.press('KeyE');page.wait_for_timeout(50)
        crown_wait("observer.forest.ride?.phase==='descend'");page.wait_for_timeout(900);shot('08c-crown-descends')
        crown_wait("observer.forest.ride?.phase==='raise'");page.wait_for_timeout(1500);shot('08d-crown-threads')
        crown_wait("observer.ui.screen==='forestTitle'");page.wait_for_timeout(400);shot('08e-crown-title')
        crown_wait("observer.forest.capital.crown.mode==='approach'&&!observer.ui.screen")
        assert page.evaluate("!document.getElementById('bossHud').hidden"),'the Crown has a health bar'
        # Phase 1: every blow runs out of him to a conduit, "→ 7-C", and he is whole again.
        full=page.evaluate('observer.forest.capital.crown.max')
        for i in range(3):
            crown_wait("['approach','recover','chase','drain'].includes(observer.forest.capital.crown.mode)")
            at_crown();page.keyboard.press('KeyJ');page.wait_for_timeout(120)
            crown_wait("observer.forest.capital.crown.drained>=%d"%(i+1),4000)
            if i==0:
                assert page.evaluate('observer.forest.capital.crown.hp')<full,'the blow lands'
                page.wait_for_timeout(350);shot('08f-crown-wound-runs')
                page.wait_for_timeout(950);shot('08g-crown-to-7c')
                assert page.evaluate('observer.forest.capital.crown.hp')==full,'the wound runs to 7-C and he is whole again'
            page.wait_for_timeout(900)
        crown_wait("observer.cine.running")
        assert page.evaluate("observer.forest.capital.crown.mode==='turn'")
        shot('08h-daffa-stop');talk_through()
        assert page.evaluate("observer.forest.capital.crown.phase===2&&observer.s.flags.iii_drain")
        assert 'Crescent' in page.evaluate("document.getElementById('goal').textContent")
        # Phase 2: a plain cut rings off a conduit; then a death, the retry at the hall's door, the phase kept.
        k0=page.evaluate("observer.forest.capital.crown.conduits[0].x")
        page.evaluate(f"observer.s.hp=100;observer.p.x=observer.s.x={k0-30};observer.p.face=1;observer.p.invincible=1");page.keyboard.press('KeyJ');page.wait_for_timeout(200)
        assert page.evaluate("observer.forest.capital.crown.conduits[0].live"),'only Crescent Break cuts a conduit'
        crown_wait("observer.forest.capital.crown.hazards.some(h=>h.kind==='stamp'&&h.age<0)||observer.forest.capital.crown.hazards.some(h=>h.kind==='rise')",20000)
        page.evaluate("observer.p.invincible=2");page.wait_for_timeout(500);shot('08i-crown-seals')
        page.evaluate("observer.s.inventory['Field tonic']=1;observer.p.invincible=0;observer.damage(999,1)")
        crown_wait("observer.ui.screen==='defeat'");shot('08j-defeat')
        page.locator('[data-act=retry]').click()
        crown_wait("observer.s.scene==='palaceThrone'&&!observer.busy&&observer.forest.capital.crown")
        assert page.evaluate("observer.s.inventory['Field tonic']>=5"),'the tonics are guaranteed again on retry'
        assert page.evaluate("observer.forest.capital.crown.phase===2"),'the retry keeps the phase reached'
        talk_through();crown_wait("observer.forest.capital.crown.mode==='approach'&&!observer.cine.running")
        for i in range(3):
            crown_wait("observer.forest.capital.crown.conduits[%d].live"%i)
            kx=page.evaluate("observer.forest.capital.crown.conduits[%d].x"%i)
            for attempt in range(6):
                page.wait_for_function("observer.p.action===''&&!observer.cine.running",timeout=6000)
                page.evaluate(f"(()=>{{const p=observer.p;observer.s.hp=100;observer.s.stamina=100;p.crescentCool=0;p.x=observer.s.x={kx-48};p.face=1;p.vx=0;p.invincible=1}})()")
                page.keyboard.press('KeyL');page.wait_for_timeout(260)
                if i==0 and attempt==0:
                    shot('08k-conduit-crack')
                    assert page.evaluate("observer.forest.capital.crown.conduits[0].live&&observer.forest.capital.crown.conduits[0].hits===1"),'one Crescent Break only cracks a conduit'
                if i==0 and attempt==2:shot('08k-conduit-cut')
                if not page.evaluate("observer.forest.capital.crown.conduits[%d].live"%i):break
            assert not page.evaluate("observer.forest.capital.crown.conduits[%d].live"%i),'Crescent Break cuts conduit %d'%i
        crown_wait("observer.cine.running");shot('08l-wound-stays');talk_through()
        assert page.evaluate("observer.forest.capital.crown.phase===3&&observer.s.flags.iii_cut")
        # Phase 3: the wounds stay.
        crown_wait("['approach','recover','chase'].includes(observer.forest.capital.crown.mode)")
        hp=page.evaluate('observer.forest.capital.crown.hp');at_crown();page.keyboard.press('KeyJ');page.wait_for_timeout(1300)
        assert page.evaluate('observer.forest.capital.crown.hp')<hp,'a wound stays in the third phase'
        page.wait_for_timeout(200);shot('08m-crown-phase3')
        # The Royal Muster: at half strength ten wardens rise round her and the scene waits on K; one Dawn Rush cuts all ten.
        C='observer.forest.capital.crown'
        page.evaluate(f"{C}.hp=Math.round({C}.max*.5)+6")
        for attempt in range(10):
            if page.evaluate("observer.cine.running||!!observer.forest.ride"):break
            crown_wait(f"['approach','recover','chase','warn','stagger'].includes({C}.mode)||observer.cine.running")
            at_crown();page.keyboard.press('KeyJ');page.wait_for_timeout(450)
        crown_wait("observer.cine.running",6000);page.wait_for_timeout(300);shot('08m1-muster-call');talk_through()
        crown_wait("observer.forest.ride?.phase==='rise'",6000);page.wait_for_timeout(1300);shot('08m2-muster-rise')
        crown_wait("observer.forest.ride?.phase==='ready'",8000)
        assert page.evaluate("observer.forest.ride.wardens.length")==10,'ten wardens answer the muster'
        page.wait_for_timeout(1500);assert page.evaluate("observer.forest.ride.phase==='ready'"),'the scene waits on K'
        shot('08m3-muster-k');hp=page.evaluate(f'{C}.hp');page.keyboard.press('KeyK')
        page.wait_for_timeout(300);shot('08m4-muster-left')
        crown_wait("observer.forest.ride?.phase==='charge'",4000)
        assert page.evaluate("observer.forest.ride.first.every(w=>w.cut>=0)&&observer.forest.ride.second.every(w=>w.cut<0)"),'the first K cuts the five on the far side'
        page.wait_for_timeout(1200);shot('08m5-muster-charge')
        crown_wait("observer.forest.ride?.phase==='ready2'",8000);page.wait_for_timeout(1200)
        assert page.evaluate("observer.forest.ride.phase==='ready2'&&observer.forest.ride.slow<.1"),'slow motion waits on the second K'
        shot('08m6-muster-k2');page.keyboard.press('KeyK')
        page.wait_for_timeout(250);shot('08m7-muster-right')
        crown_wait("observer.forest.ride?.phase==='hold2'",4000);page.wait_for_timeout(500);shot('08m8-muster-hold')
        assert page.evaluate("observer.forest.ride.wardens.every(w=>w.cut>=0)"),'all ten are cut'
        crown_wait("observer.forest.ride?.phase==='shatter'",4000);page.wait_for_timeout(380);shot('08m9-muster-shatter')
        crown_wait("!observer.forest.ride",6000)
        assert page.evaluate(f"{C}.mode==='stagger'&&{C}.hp<{hp}&&observer.s.flags.iii_muster"),'the Crown reels from the muster broken'
        crown_wait("observer.cine.running",4000);shot('08m10-muster-after');talk_through()
        page.evaluate("observer.forest.capital.crown.hp=24")
        for attempt in range(12):
            if page.evaluate("observer.forest.capital.crown.mode==='yield'"):break
            crown_wait("['approach','recover','chase','warn','stagger','yield'].includes(observer.forest.capital.crown.mode)")
            at_crown();page.keyboard.press('KeyJ');page.wait_for_timeout(450)
        crown_wait("observer.forest.capital.crown.ready");shot('08n-crown-kneels')
        at_crown(-36);page.keyboard.press('KeyJ')
        crown_wait("observer.forest.capital.crown.mode==='fallen'",4000);page.wait_for_timeout(250);shot('08o-decisive-blow')
        crown_wait("observer.cine.running",8000);page.wait_for_timeout(200);shot('08p-crown-fallen');talk_through()
        crown_wait("observer.s.scene==='palacePrison'&&!observer.busy",20000)
    SHOTS={'iii_keeper':'03','iii_gendis':'03','iii_sekar':'03','iii_plate':'03','iii_crate':'03','iii_receiver':'03','iii_tarno':'05','iii_ratna':'06','iii_harsa':'06','iii_portraits':'06','iii_dial':'06','iii_shelf1':'06','iii_shelf3':'06','iii_ink':'06','iii_sluice':'07','iii_loom':'07','iii_seal':'07'}
    TALK=('iii_sluice','iii_loom','iii_keeper','iii_receiver','iii_tarno','iii_harsa','iii_portraits','iii_shelf3')
    # Visit every map in story order and finish each objective group.
    seen=[];state=[]
    info_carts=lambda:page.evaluate("import('/capital-puzzles.js').then(m=>m.YARD.carts)")
    for step in range(80):
        nxt=page.evaluate("""async()=>{const {pending,routeLink,targetMap}=await import('/forest-story.js');const s=observer.s
         const p=pending(s);if(p.length)return {act:'do',id:p[0].id,x:p[0].actor?p[0].x-22:p[0].board==='ink'?p[0].x+26:p[0].id==='iii_seal'?380:p[0].x}
         const l=routeLink(s);return l?{act:'go',to:l.to,x:l.x}:{act:'none',goal:targetMap(s)}}""")
        if nxt['act']=='none':break
        scene=page.evaluate('observer.s.scene')
        if scene.startswith('engine') and page.evaluate('observer.enemies.some(e=>e.hp>0)'):fight('07-'+scene)
        page.evaluate(f"observer.p.x={nxt['x']};observer.s.x={nxt['x']}");page.wait_for_timeout(80)
        if nxt['act']=='go':
            page.keyboard.press('KeyE');page.wait_for_timeout(150);settle();scene=page.evaluate('observer.s.scene')
            if scene not in seen:seen.append(scene);page.wait_for_timeout(200);shot(f'{len(seen)+2:02d}-{scene}')
            if scene=='capitalHealing' and page.evaluate('observer.forest.ride?.healing'):
                # Daffa downs the two guards, the uniforms go on, the healer points the way and is knocked out too
                advance_until("observer.forest.ride?.down?.g2>0.6");shot('06b-healing-knock')
                advance_until("observer.forest.ride?.afraid&&observer.cine.running");page.wait_for_timeout(300);shot('06c-healing-disguised')
                talk_through();assert page.evaluate('observer.s.flags.iii_healing&&observer.s.flags.iii_armour&&observer.forest.capital.disguised()')
            if scene=='palaceThrone':
                play_crown();scene='palacePrison';seen.append(scene);page.wait_for_timeout(200);crown_wait('observer.cine.running');shot('09a-prison');talk_through();assert page.evaluate('observer.s.flags.iii_prison')
                continue
            talk_through()
        else:
            if nxt['id'] in SHOTS:shot(SHOTS[nxt['id']]+'-'+nxt['id'][4:]+'-near')
            page.keyboard.press('KeyE');page.wait_for_timeout(150)
            if nxt['id'] in TALK:
                for _ in range(4):page.keyboard.press('KeyE');page.wait_for_timeout(40)
                shot(SHOTS[nxt['id']]+'-'+nxt['id'][4:]+'-talk')
            if nxt['id'] not in ('iii_lock','iii_end','iii_seal'):talk_through()
            if nxt['id']=='iii_rush':play_lesson();play_boars()
            if nxt['id']=='iii_pools':play_spring();talk_through()
            if nxt['id']=='iii_yard':state[:]=info_carts();play_yard();ride_cart()
            if nxt['id']=='iii_dial':play_dial();page.wait_for_timeout(200);shot('06e-dial-talk');talk_through()
            if nxt['id']=='iii_shelf1':
                # the wrong shelf, the suspicious guard, the fight, then Daffa hurries her on
                page.wait_for_function('observer.s.flags.iii_alarm',timeout=15000);shot('06f-archive-alarm');fight('06g-archive');talk_through()
            if nxt['id']=='iii_seal':play_seal();page.wait_for_timeout(300);shot('07k-seal-open');talk_through();assert page.evaluate('observer.s.secondSeal')
            if nxt['id']=='iii_lock':
                advance_until("observer.forest.ride?.phase==='slide'");page.wait_for_timeout(500);shot('09b-cell-door')
                page.wait_for_function('observer.cine.running',timeout=6000);talk_through();page.wait_for_function('!observer.forest.ride',timeout=6000);shot('09c-cell-locked')
            if nxt['id']=='iii_letter':shot('09d-letter-written')
            if nxt['id']=='iii_end':
                advance_until("observer.forest.ride?.map");page.wait_for_timeout(3300);shot('09e-living-map')
                for n in range(12):
                    if page.evaluate('observer.cine.running'):page.keyboard.press('KeyE');page.wait_for_timeout(60)
                    else:page.wait_for_timeout(200)
                    if page.evaluate("observer.forest.ride?.phase==='look'"):break
                page.wait_for_timeout(1400);shot('09f-ash-lands');page.wait_for_function('observer.cine.running',timeout=6000);talk_through()
            if nxt['id']=='iii_ink':play_ink();page.wait_for_timeout(200);shot('06l-ink-talk');talk_through()
            assert page.evaluate(f"observer.s.flags['{nxt['id']}']"),nxt
            if nxt['id']=='iii_plate':
                # the 7-C plate can be read again, its words alone
                page.wait_for_timeout(150);page.keyboard.press('KeyE');page.wait_for_timeout(200)
                assert page.evaluate("observer.cine.running&&observer.cine.lines.length===1&&observer.cine.text.includes('7-C')"),'the 7-C plate reads again'
                shot('03-plate-reread');talk_through()
        if page.evaluate('observer.s.complete'):break
    page.wait_for_timeout(400);talk_through();shot('99-complete')
    assert page.evaluate("observer.s.scene==='capitalNight'&&observer.s.complete&&observer.s.chapter3Complete&&observer.s.chapter===3")
    assert {'sendang','sendangSpring','capitalGate','capitalSquare','capitalHealing','capitalArchive','engineChannels','engineThreads','engineSeal','palaceThrone','palacePrison','capitalNight'}<=set(seen),seen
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
