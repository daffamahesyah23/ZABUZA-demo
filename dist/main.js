import {Language} from './language.js'
import {scenes,scripts,route,objective} from './story.js'
import {sound} from './audio.js'
import {Player,Companion,clamp,basicAttackCooldown,terrain} from './movement.js'
import {spawnEnemies,updateEnemies,spawnBoss,updateBoss} from './combat.js'
import {chapterThree} from './edition.js'
import {edition,settings,load,fresh,save,item,consume,count,tonic,receiveGuardianTonics,guardianRetryState} from './progression.js'
import {GuardianSequence} from './encounter.js'
import {Sanctuary} from './sanctuary.js'
import {Cinema} from './cinema.js'
import {UI,$} from './ui.js'
import {Renderer} from './render.js'
import {preloadScenery} from './scenery.js'
import {drawActor,actorsReady} from './actors.js'
import {Forest,guarantee} from './forest.js'
const gates={bedroom:'letter',tree:'tree',healer:'give',shop:'shop',exterior:'inscription',sequence:'sequence',light:'light',passage:'passage',arena:'reward'}
const timed=ms=>new Promise(resolve=>setTimeout(resolve,ms))
class Game{
 constructor(){
  this.config=settings();this.keys=new Set();this.mode='menu';this.time=0;this.shake=0;this.freeze=0;this.busy=false;this.doorTime=0;this.noticeTime=0;this.s=null;this.level=null
  this.forest=new Forest(this);this.language=new Language(this);this.cine=new Cinema(this);this.ui=new UI(this);this.render=new Renderer(this);this.ui.menu();this.fx=key=>sound.fx(key)
  this.mix();sound.scene('menu');this.input();this.last=performance.now();requestAnimationFrame(t=>this.frame(t))
 }
 unlock(){sound.unlock();this.mix()}
 mix(){
  const c=this.config,stage=this.encounter?.stage
  const musicLevel=stage==='fatal'?.58:['line','advance','core'].includes(stage)?.35:stage==='fracture'?.22:1
  sound.volumes(c.mute?{music:0,sfx:0,ambience:0,dialogue:0}:{...c,music:c.music*musicLevel})
 }
 notify(message){$('notice').textContent=message;$('notice').classList.add('show');this.noticeTime=3.2}
 persist(){if(this.mode==='play'&&this.s&&this.s.hp>0&&!save(this.s))this.notify('Browser storage is unavailable. Keep this tab open.')}
 async start(cont){
  if(this.busy)return;this.ui.close();const begin=edition==='chapter3'?chapterThree:fresh;this.s=cont?load():begin();if(!this.s)this.s=begin()
  this.mode='play';$('game').classList.add('play')
  await this.travel(this.s.complete&&this.s.chapter===1?'night':this.s.scene,cont)
 }
 async travel(key,restore=false,fromRight=false){
  if(this.busy)return;this.busy=true;this.loadingProgress=0;$('loading').hidden=false;this.keys.clear();this.cine.cancel();this.doorTime=.8;$('prompt').hidden=true;$('curtain').style.transitionDuration=this.config.reduced?'.08s':'.42s';$('curtain').style.opacity=1
  try{let [plates]=await Promise.all([preloadScenery([scenes[key].art]),actorsReady,timed(this.config.reduced?160:590)]);for(let i=0;i<2&&!plates.every(Boolean);i++){await timed(700);plates=await preloadScenery([scenes[key].art])}if(!plates.every(Boolean))throw new Error('Location art could not load');this.loadingProgress=1;await timed(260);this.enter(key,restore,fromRight);await timed(this.config.reduced?60:180)}
  catch(err){console.error(err);$('loading').hidden=true;this.busy=false;this.toMenu(false);this.notify('A game asset could not load. Reopen the journey to retry.');return}
  $('loading').hidden=true;$('curtain').style.opacity=0;this.busy=false;this.ui.showLocation();this.afterEnter(restore)
 }
 enter(key,restore=false,fromRight=false){
  const s=this.s,oldX=s.x;
  if(key==='dawn'&&s.chapter===1){s.flags.chapter1Complete=true;s.chapter=2;s.complete=false}
  // Chapter III begins in Sendang, some weeks after the Overlook's way on once Chapter II is complete.
  if(key==='sendang'&&s.chapter===2){s.chapter2Complete=true;s.chapter=3;s.complete=false}
  this.level=scenes[key];s.scene=key;s.checkpoint=key;const x=restore?oldX:this.arriveX??(fromRight?this.level.width-90:this.level.start||43);this.arriveX=undefined
  if(s.chapter>=2&&!restore)s.forestStepX=x
  this.p=new Player(clamp(x,18,this.level.width-17),this.level.ground);s.x=this.p.x;this.d=new Companion(Math.max(16,this.p.x-36),this.p.y);this.enemies=spawnEnemies(this.level,s);this.boss=key==='arena'?spawnBoss():null
  if(this.boss&&!s.flags.guardian)receiveGuardianTonics(s)
  if(this.boss&&s.flags.guardian){this.boss.hp=0;this.boss.state='dead'}
  this.forest.enter();$('bossHud').querySelector('span').textContent='The Hollow Guardian';this.sanctuary=new Sanctuary(this);this.encounter=new GuardianSequence(this);$('qte').hidden=true;this.near=null;this.freeze=0;this.shake=0;this.doorTime=0;this.render.cam=clamp(this.p.x-320,0,this.level.width-640);this.render.zoom=1;this.render.parts=[];this.stepSave=0
  this.backtrack=route.indexOf(key)>0&&!['arena','night'].includes(key)?{id:'back',x:15,label:'Return to '+scenes[route[route.indexOf(key)-1]].name}:null
  if(key==='night'){if(!s.complete)this.p.x=273;this.d.x=292;this.p.face=1;this.d.face=-1;this.p.state='sit';this.d.state='sit'}
  sound.scene(key==='arena'&&s.flags.guardian?'passage':key==='chamber'&&s.flags.ii_liberated?'sealed':this.level.art);$('hud').hidden=false;$('touch').hidden=!matchMedia('(pointer:coarse)').matches
  $('sceneNum').textContent='Scene '+this.level.n+'  ·  '+this.level.place;$('location').textContent=this.level.name;this.sync();this.persist()
 }
 afterEnter(restore){
  const s=this.s
  if(this.forest.active){this.forest.after();return}
  if(s.scene==='bedroom'&&!s.flags.wake)this.say('wake',()=>{this.flag('wake');this.notify('A / D or ← / →  Move   ·   E  Interact   ·   Esc  Pause')},{lead:4.56,mode:'opening',focus:110})
  if(s.scene==='exterior'&&!s.flags.exterior)this.say('exterior',()=>this.flag('exterior'),{focus:450,lead:.65})
  if(s.scene==='meadow'&&!restore)this.notify('J  Attack  ('+basicAttackCooldown+'s)   ·   Shift  Dodge   ·   Q  Potion')
  if(s.scene==='arena'&&!s.flags.guardian){
   const guide=()=>this.say('guardian',()=>{this.boss.state='approach';this.boss.timer=.8},{mode:'guardian',focus:500,lead:2.2})
   if(!s.flags.guardianGiftSeen)this.say('guardianGift',()=>{
    this.flag('guardianGiftSeen');this.fx('pickup');guide()
   },{focus:this.d.x})
   else if(s.respawnGift>0){
    const gift=s.respawnGift
    const dialogue='Here, take '+gift+' more '+(gift===1?'tonic':'tonics')+', Najwa. We go back in together.'
    this.cine.begin([['Daffa',dialogue]],()=>{s.inventory[tonic]=count(s,tonic)+gift;s.respawnGift=0;this.fx('pickup');this.persist();guide()},{focus:this.d.x})
   }else guide()
  }
  if(s.scene==='night'&&!s.complete)this.say('night',()=>this.finish(),{mode:'ending',lead:2.5,tail:4.5,focus:282})
 }
 flag(id){this.s.flags[id]=true;this.sync();this.persist()}
 say(name,done,options={}){this.cine.begin(scripts[name],done,{...options,script:name})}
 sync(){if(!this.s||!this.level)return
  const s=this.s;const stage=this.encounter?.stage;const goal=this.forest.active?this.forest.goal():this.language.text(['fatal','line','advance'].includes(stage)?'Reach the Guardian’s exposed core':stage==='evade'?'Dodge the Guardian’s sweep':stage==='core'?'Shatter the Guardian’s magic core':objective(s));if($('goal').textContent!==goal)$('goal').textContent=goal;const where=this.forest.active&&!stage?this.forest.goalPlace():'';if($('goalWhere').textContent!==where)$('goalWhere').textContent=where;$('goalWhere').hidden=!where;$('pouch').hidden=this.mode!=='play'||!!stage||this.cine.running||this.busy;$('hp').style.width=s.hp+'%';$('stam').style.width=s.stamina+'%';$('gear').textContent=s.equipped+'  ·  '+count(s,tonic)+' tonics';$('vitals').hidden=!this.level.combat||s.scene==='arena'&&s.flags.guardian;$('bossHud').hidden=!this.boss||this.boss.hp<=0||this.cine.running||!!stage||this.ui.screen!==''
  $('game').classList.toggle('chapter-complete',s.complete)
  this.forest.updateHud();if(this.boss)$('bossHud').querySelector('i').style.width=100*this.boss.hp/this.boss.max+'%'
 }
 eligible(o){
  const s=this.s,f=s.flags
  if(o.id==='onward')return s.complete&&s.chapter===(o.chapter||1)
  if(this.forest.active)return this.forest.eligible(o)
  if(f.passage&&['hand','river','leaf'].includes(o.id)||f.light&&(o.id.startsWith('mirror')||o.id==='lightReset'))return false
  if(o.id==='tree'&&f.tree||o.id==='herb'&&!f.sick||o.once&&f[o.id])return false
  if(o.id==='reward'&&(!f.guardian||f.reward))return false
  if(o.id==='shellgift'&&(!f.sick||!count(s,'River Shell')))return false
  return true
 }
 nearby(){
  let best=null,dist=55
  for(const o of [...this.level.things,...this.backtrack?[this.backtrack]:[]]){if(!this.eligible(o))continue
   const dx=Math.abs(this.p.x-(this.forest.active?this.forest.actorX(o):o.x)),dy=Math.abs(this.p.y-((this.level.profile?terrain(this.level,o.x):this.level.ground)+(o.dy||0)))
   if(dx<dist&&dy<(o.id==='cache'?19:54)&&(o.id!=='back'||this.p.x<26)){best=o;dist=dx}
  }
  this.near=best
  if(best){let label=this.language.enabled&&best.indo?best.indo:best.id==='onward'&&this.language.enabled?'Lanjutkan perjalanan':best.label
   if(this.forest.active)label=this.forest.label(best)??label
   if(best.prop==='stoneGate'&&!this.s.flags[this.s.scene])label='Inspect the sealed stone gate'
   if(best.prop==='sunDoor'&&!this.s.flags.light)label='Inspect the sealed sun door'
   if(best.id==='sick'&&this.s.flags.herb&&!this.s.flags.give)label='Give the healer silverleaf'
   if($('prompt').dataset.label!==label){$('prompt').dataset.label=label;$('prompt').innerHTML='<b>E</b> '+label}$('prompt').hidden=false}else $('prompt').hidden=true
 }
 interact(){
  if(this.busy||this.ui.screen||this.mode!=='play'||this.encounter?.stage&&this.encounter.stage!=='line')return
  if(this.cine.running){this.cine.advance();return}
  this.nearby();const o=this.near;if(!o)return
  const {s}=this,f=s.flags,id=o.id
  if(!['seed','rain','sun','mirror0','mirror1','mirror2','mirror3','lightReset'].includes(id))this.fx('interact')
  
  if(id==='onward'){this.persist();this.travel(s.chapter===2?'sendang':'dawn');return}
  if(this.forest.active){this.forest.interact(o);return}
  if(id==='back'){this.travel(route[route.indexOf(s.scene)-1],false,true);return}
  if(id==='exit'){
   if(gates[s.scene]&&!f[gates[s.scene]]){this.notify(objective(s));this.fx('locked');return}
   if(this.level.combat&&this.enemies.some(e=>e.hp>0)){this.notify('Make the trail safe before moving on.');return}
   this.fx('door');this.travel(route[route.indexOf(s.scene)+1]);return
  }
  if(['seed','rain','sun'].includes(id)){this.sanctuary.press(id);return}
  if(id==='lightReset'){this.sanctuary.reset();return}
  if(id.startsWith('mirror')){this.sanctuary.turn(Number(id.slice(-1)));return}
  if(['hand','river','leaf'].includes(id)){if(id==='hand'&&f.muralclue){this.sanctuary.open('passage')}else{this.notify(f.muralclue?'This figure gives. Look for the one that receives.':'Trace the story from the beginning of the hall.');this.fx('wrong')}return}
  if(id==='reward'){this.collectReward();return}
  if(['chest1','cache','shelter'].includes(id)){if(id==='shelter'){this.say('shelter',()=>this.rest(),{focus:o.x});return}
   if(f[id]){this.notify('Already collected.');return}const found=item(s,tonic,id==='cache'?1:2);this.flag(id);this.fx('pickup');this.notify(found?('Field tonic × '+found):'The pouch is empty.');return
  }
  let script=id
  if(id==='sick'&&f.herb&&!f.give)script='give'
  if(id==='sick'&&f.give){this.notify('Suri rests in the shade, holding the silverleaf.');return}
  if(id==='tree'){this.d.x=o.x;this.d.face=-1}
  if(scripts[script])this.say(script,()=>{
   
   if(script==='bridge')item(s,'River Shell')
   if(script==='shellgift')consume(s,'River Shell')
   if(script==='herb'){item(s,'Silverleaf');this.fx('pickup');this.notify('Silverleaf acquired')}
   if(script==='give'){consume(s,'Silverleaf');if(!f.give&&item(s,tonic))this.notify('The healer gave you a field tonic.')}
   
   if(script==='shop'){this.notify('Quest received  ·  The Legend of Zabuza');this.fx('puzzle')}
   if(script==='tree'){this.notify('Daffa joined the journey.');this.d.x=o.x}
   this.flag(script)
  },{focus:o.x,mode:id==='shop'?'tablet':'dialogue'})
 }
 damage(amount,dir){const p=this.p;if(p.invincible>0||this.s.hp<=0)return
  this.s.hp=Math.max(0,this.s.hp-amount);this.fx('hurt');this.shake=.12;p.invincible=.82;p.start('hurt',.23);p.x=clamp(p.x+dir*8,18,this.level.width-16);this.render.burst(p.x,p.y-21,'#c78670',5)
  if(!this.s.hp){if(this.s.scene==='chamber'&&!this.s.flags.ii_liberated)save(this.forestRetry());if(this.s.scene==='palaceThrone'&&!this.s.flags.iii_crown)save(this.crownRetry());if(this.s.scene==='engineSeal'&&this.s.flags.iii_sealwake&&!this.s.flags.iii_seal)save(this.keeperRetry());if(this.s.scene==='arena'&&this.s.flags.guardianTonicsGiven)save(guardianRetryState(this.s));p.start('defeat',1);p.state='defeat';p.actionTime=.9;this.keys.clear();this.fx('defeat');this.ui.open('defeat')}this.sync()
 }
 impact(x,y){this.freeze=.045;this.shake=.09;this.fx('hit');this.render.burst(x,y)}
 respond(code){if(!this.ui.screen&&!this.busy)return this.encounter?.respond(code)}
 bossWon(){this.s.flags.guardian=true;this.s.flags.brokenSword=true;this.boss.state='gone';this.boss.waves=[];this.boss.splinters=[];this.fx('victory');sound.scene('passage');this.persist();this.sync();const throne=this.level.things.find(o=>o.id==='reward');this.cine.begin([],()=>{},{mode:'throneReveal',focus:throne.x,lead:1.6})}
 collectReward(){this.relicOpen=0;this.cine.begin([],()=>this.say('rewards',()=>{this.ui.open('reward');this.fx('pickup')},{focus:403,mode:'throne',lead:.65}),{mode:'relic',focus:403,lead:1.3})}
 rewardCollected(){if(!this.s.flags.reward){this.s.exp+=250;for(const i of ['Ancient Iron Sword','Ancient Map','Three-Seal Inscription'])item(this.s,i);this.flag('reward')}this.notify('Relics added to your inventory.')}
 potion(){const s=this.s;if(s.hp>=100){this.notify('Health is full.');return}if(!consume(s,tonic)){this.notify('Your tonic pouch is empty.');return}s.hp=Math.min(100,s.hp+35);this.fx('potion');this.render.burst(this.p.x,this.p.y-18,'#a3bb88');this.sync();this.persist()}
 async rest(){
  if(this.busy)return
  this.busy=true;this.keys.clear();$('prompt').hidden=true
  const curtain=$('curtain'),fade=this.config.reduced?80:460
  curtain.style.transitionDuration=fade+'ms';curtain.style.opacity='1'
  await timed(fade+100)
  this.s.hp=100;this.s.stamina=100
  const found=!this.s.flags.shelter&&item(this.s,tonic)
  this.flag('shelter');await timed(this.config.reduced?80:380)
  curtain.style.opacity='0';await timed(fade);this.busy=false
  this.notify('Rested  ·  Health and stamina restored'+(found?'  ·  +1 field tonic':''))
 }
 async finish(){
  this.busy=true
  const curtain=$('curtain')
  curtain.style.opacity=1
  await timed(850)
  this.s.complete=true
  this.s.x=Math.round(this.p.x)
  this.flag('night')
  this.ui.open('ending')
  curtain.style.opacity=0
  await timed(3200)
  this.ui.close()
  this.busy=false
  this.sync()
 }
 forestRetry(){const s={...this.s,scene:'heartwoodWorks',checkpoint:'heartwoodWorks',x:1350,hp:100,stamina:100,inventory:{...this.s.inventory}};guarantee(s);return s}
 // the Throne Hall: back at its door with the tonics guaranteed; the fight resumes at the phase already reached
 // the Engine's heart: back at the stair with the tonics guaranteed; the Keeper waits awake, at the phase reached
 keeperRetry(){const s={...this.s,scene:'engineSeal',checkpoint:'engineSeal',x:60,hp:100,stamina:100,inventory:{...this.s.inventory},flags:{...this.s.flags}};guarantee(s);return s}
 crownRetry(){const s={...this.s,scene:'palaceThrone',checkpoint:'palaceThrone',x:70,hp:100,stamina:100,inventory:{...this.s.inventory},flags:{...this.s.flags}};guarantee(s);return s}
 retry(){this.ui.close();if(this.s.scene==='chamber'&&!this.s.flags.ii_liberated){this.s=this.forestRetry();this.travel('heartwoodWorks',true);return}if(this.s.scene==='palaceThrone'&&!this.s.flags.iii_crown){this.s=this.crownRetry();this.travel('palaceThrone',true);return}if(this.s.scene==='engineSeal'&&this.s.flags.iii_sealwake&&!this.s.flags.iii_seal){this.s=this.keeperRetry();this.travel('engineSeal',true);return}if(this.s.scene==='arena'&&this.s.flags.guardianTonicsGiven)this.s=guardianRetryState(this.s);this.s.hp=100;this.s.stamina=100;if(this.forest.active)this.s.x=this.s.forestStepX??this.level.start??43;this.travel(this.s.checkpoint,this.forest.active)}
 toMenu(persist=true){if(persist)this.persist();this.cine.cancel();this.keys.clear();this.encounter?.finish();this.mode='menu';this.ui.menu();sound.scene('menu')}
 input(){
  const press=(code,repeat=false)=>{
   // A ride locks movement, but dialogue spoken during it (the raft crossing) can still be advanced.
   if(code==='KeyK'&&!repeat&&this.forest.ride?.onK&&!this.cine.running&&!this.ui.screen){this.forest.ride.onK();return true}
   if(this.busy||this.forest.ride&&!(this.cine.running&&['Space','Enter','KeyE'].includes(code))||this.ui.screen==='forestTitle')return true
   if(!repeat&&this.ui.key(code))return true
   if(this.mode!=='play'||this.ui.screen)return false
   if(this.encounter?.stage&&this.encounter.stage!=='line'){
    if(code==='Escape'&&!repeat)this.ui.open('pause');else if(!repeat)this.respond(code);return true
   }
   if(this.cine.running){if(code==='Escape'&&!repeat){this.ui.open('pause');return true}if(!repeat&&['Space','Enter','KeyE'].includes(code))this.cine.advance();return ['Space','Enter','KeyE','ArrowDown','ArrowUp'].includes(code)}
   if(repeat)return ['Space','ArrowLeft','ArrowRight'].includes(code)
   if(code==='Escape'){this.ui.open('pause');this.persist();return true}
   if(this.s.complete&&!(['night','overlook'].includes(this.s.scene)&&code==='KeyE')&&!['KeyA','KeyD','ArrowLeft','ArrowRight'].includes(code))return false
   if(code==='KeyI'||code==='KeyR'){this.ui.open(code==='KeyI'?'inventory':'journal');return true}
   if(code==='KeyE'){this.interact();return true}if(code==='KeyQ'){this.potion();return true}
   this.keys.add(code);if(code==='KeyL'&&this.forest.active&&(this.s.flags.ii_training||this.forest.training)&&this.level.combat){this.p.crescent(this.s,this.fx);return true}if(code==='KeyK'&&this.forest.active&&(this.s.flags.iii_rush||this.forest.capital.lesson)&&this.level.combat){this.p.rush(this.s,this.fx);return true}this.p.command(code==='ShiftRight'?'ShiftLeft':code,this.s,this.fx,this.level.combat);return ['Space','ArrowLeft','ArrowRight','ShiftLeft','KeyJ','KeyK'].includes(code)
  }
  $('coreTarget').onclick=()=>{this.unlock();this.respond('target')}
  window.addEventListener('keydown',e=>{if(!e.repeat)this.unlock();if(press(e.code,e.repeat))e.preventDefault()});window.addEventListener('keyup',e=>this.keys.delete(e.code))
  $('game').addEventListener('contextmenu',e=>{if(matchMedia('(pointer:coarse)').matches)e.preventDefault()})
  for(const b of document.querySelectorAll('#touch button,#abilities button')){b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);this.unlock();press(b.dataset.key)};b.onpointerup=b.onpointercancel=()=>this.keys.delete(b.dataset.key)}
  window.addEventListener('blur',()=>{this.keys.clear();if(this.mode==='play'&&!this.ui.screen&&!this.cine.running&&!this.busy){this.persist();this.ui.open('pause')}})
  document.addEventListener('visibilitychange',()=>{if(document.hidden){this.keys.clear();this.persist()}})
 }
 update(dt){
  this.time+=dt
  if(!$('loading').hidden){
   this.loadingProgress=Math.min(this.loadingProgress===1?1:.9,this.loadingProgress+dt*.5)
   $('loading').querySelector('i').style.width=(this.loadingProgress*100)+'%'
   const c=$('runner').getContext('2d');c.clearRect(0,0,120,60);drawActor(c,'najwa',60,56,{state:'run',time:this.time,weapon:this.s?.equipped})
   $('runner').style.left=(10+this.loadingProgress*80)+'%'
  }
  const combat=this.mode==='play'&&this.level?.combat&&!this.cine.running&&!this.forest.ride?.cinematic&&!this.encounter?.stage&&!this.ui.screen&&!this.busy
  $('abilities').hidden=!combat
  $('game').classList.toggle('combat-controls',combat)
  if(combat){const buttons=$('abilities').children;buttons[0].style.setProperty('--cool',Math.max(0,this.p.attackCooldown/basicAttackCooldown));buttons[1].style.setProperty('--cool',Math.max(0,this.p.dashCooldown/2));buttons[0].disabled=this.p.attackCooldown>0;buttons[1].disabled=this.p.dashCooldown>0||!this.p.onGround;buttons[2].disabled=!count(this.s,tonic);buttons[2].querySelector('small').textContent='Tonic × '+count(this.s,tonic)}

  if(this.noticeTime>0){this.noticeTime-=dt;if(this.noticeTime<=0)$('notice').classList.remove('show')}
  if(this.mode!=='play'||this.busy||this.ui.screen||!this.p)return
  if(this.cine.mode==='relic'&&this.cine.running)this.relicOpen=Math.min(1,(this.relicOpen||0)+dt/.95);this.sanctuary.tick(dt);this.shake=Math.max(0,this.shake-dt);if(this.freeze>0){this.freeze-=dt;return}
  if(this.forest.active&&this.forest.motion(dt))return
  if(this.encounter.stage){this.encounter.tick(dt);this.sync();return}
  if(this.cine.running){
   if(this.cine.mode==='opening'){
    const age=this.cine.elapsed,sit=Math.min(1,Math.max(0,(age-.72)/.82)),step=Math.min(1,Math.max(0,(age-3.35)/1.09))
    this.p.x=120-10*sit+12*step
    this.p.y=this.level.ground-40+12*sit+28*step
    this.p.face=1
   }
   if(this.cine.mode==='guardian'&&this.cine.elapsed<2&&this.time>(this.nextDust||0)){this.render.burst(this.boss.x+Math.sin(this.time*15)*19,this.boss.y-68,'#a8a18a',3);this.nextDust=this.time+.27}
   if(this.cine.mode==='ending'&&this.cine.finishWait)this.p.x+=(this.d.x-12-this.p.x)*Math.min(1,dt*.9);this.cine.tick(dt);this.sync();return}
  this.p.update(dt,this.keys,this.s,this.level,this.fx);this.doorTime=Math.max(0,this.doorTime-dt)
  if(this.s.flags.tree&&(!this.s.complete||this.forest.active)&&!this.forest.capital.camp())this.d.update(dt,this.p,this.level,this.enemies,this.fx,this.forest.assist()||this.boss,this.forest.active&&!this.s.flags.ii_repaired)
  updateEnemies(dt,this);if(!this.ui.screen){if(this.forest.active)this.forest.tick(dt);else updateBoss(dt,this)}
  if(this.ui.screen||this.cine.running||this.encounter.stage){$('prompt').hidden=true;return}
  if(this.s.scene==='meadow'&&this.s.kills.length&&!this.s.flags.banter){this.say('banter',()=>this.flag('banter'),{focus:this.d.x});return}
  this.nearby();this.sync();this.stepSave+=dt;if(this.stepSave>=4){this.stepSave=0;this.persist()}
 }
 frame(t){const dt=Math.max(0,Math.min(.05,(t-this.last)/1000));this.last=t;this.update(dt);this.render.frame(dt);requestAnimationFrame(t=>this.frame(t))}
}
new Game()
