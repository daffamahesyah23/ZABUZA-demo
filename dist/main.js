import {scenes,scripts,route,objective} from './story.js'
import {sound} from './audio.js'
import {Player,Companion,clamp} from './movement.js'
import {spawnEnemies,updateEnemies,spawnBoss,updateBoss} from './combat.js'
import {settings,load,fresh,save,item,consume} from './progression.js'
import {openStudy} from './keepsakes.js'
import {Cinema} from './cinema.js'
import {UI,$} from './ui.js'
import {Renderer} from './render.js'
import {preloadScenery} from './scenery.js'
import {actorsReady} from './actors.js'
const gates={bedroom:'letter',tree:'tree',healer:'give',shop:'shop',exterior:'inscription',sequence:'sequence',light:'light',passage:'passage',arena:'reward'}
const timed=ms=>new Promise(resolve=>setTimeout(resolve,ms))
class Game{
 constructor(){
  this.config=settings();this.keys=new Set();this.mode='menu';this.time=0;this.shake=0;this.freeze=0;this.busy=false;this.doorTime=0;this.noticeTime=0;this.s=null;this.level=null
  this.cine=new Cinema(this);this.ui=new UI(this);this.render=new Renderer(this);this.ui.menu();this.fx=key=>sound.fx(key)
  this.mix();sound.scene('menu');this.input();this.last=performance.now();requestAnimationFrame(t=>this.frame(t))
 }
 unlock(){sound.unlock();this.mix()}
 mix(){const c=this.config;sound.volumes(c.mute?{music:0,sfx:0,ambience:0,dialogue:0}:c)}
 notify(message){$('notice').textContent=message;$('notice').classList.add('show');this.noticeTime=3.2}
 persist(){if(this.s&&this.s.hp>0&&!save(this.s))this.notify('Browser storage is unavailable. Keep this tab open.')}
 async start(cont){
  if(this.busy)return;this.ui.close();this.s=cont?load():fresh();if(!this.s)this.s=fresh()
  this.mode='play';$('game').classList.add('play');if(this.s.complete){this.enter('night',true);this.cine.cancel();this.ui.open('ending');return}
  await this.travel(this.s.scene,cont)
 }
 async travel(key,restore=false,fromRight=false){
  if(this.busy)return;this.busy=true;this.keys.clear();this.cine.cancel();this.doorTime=.8;$('prompt').hidden=true;$('curtain').style.opacity=1
  try{const [plates]=await Promise.all([preloadScenery([scenes[key].art]),actorsReady,timed(this.config.reduced?90:520)]);if(!plates.every(Boolean))throw new Error('Location art could not load');this.enter(key,restore,fromRight)}
  catch(err){console.error(err);this.busy=false;this.toMenu(false);this.notify('A game asset could not load. Reopen the journey to retry.');return}
  $('curtain').style.opacity=0;this.busy=false;this.afterEnter(restore)
 }
 enter(key,restore=false,fromRight=false){
  const s=this.s,oldX=s.x;this.level=scenes[key];s.scene=key;s.checkpoint=key;const x=restore?oldX:fromRight?this.level.width-90:this.level.start||43
  this.p=new Player(clamp(x,18,this.level.width-17),this.level.ground);s.x=this.p.x;this.d=new Companion(Math.max(16,this.p.x-36),this.p.y);this.enemies=spawnEnemies(this.level,s);this.boss=key==='arena'?spawnBoss():null
  if(this.boss&&s.flags.guardian){this.boss.hp=0;this.boss.state='dead'}
  this.near=null;this.freeze=0;this.shake=0;this.doorTime=0;this.render.cam=clamp(this.p.x-320,0,this.level.width-640);this.render.zoom=1;this.render.parts=[];this.stepSave=0
  this.backtrack=route.indexOf(key)>0&&!['arena','night'].includes(key)?{id:'back',x:15,label:'Return to '+scenes[route[route.indexOf(key)-1]].name}:null
  if(key==='night'){this.p.x=273;this.d.x=292;this.p.face=1;this.d.face=-1;this.p.state='sit';this.d.state='sit'}
  sound.scene(this.level.art);$('hud').hidden=false;$('touch').hidden=!matchMedia('(pointer:coarse)').matches
  $('sceneNum').textContent='Scene '+this.level.n+'  ·  '+this.level.place;$('location').textContent=this.level.name;this.sync();this.persist()
 }
 afterEnter(restore){
  const s=this.s
  if(s.scene==='bedroom'&&!s.flags.wake)this.say('wake',()=>{this.flag('wake');this.notify('A / D or ← / →  Move   ·   E  Interact   ·   Esc  Pause')},{lead:1.6,mode:'opening',focus:180})
  if(s.scene==='exterior'&&!s.flags.exterior)this.say('exterior',()=>this.flag('exterior'),{focus:450,lead:.65})
  if(s.scene==='meadow'&&!restore)this.notify('J  Light attack   ·   K  Heavy attack   ·   Shift  Dodge   ·   Q  Potion')
  if(s.scene==='arena'&&!s.flags.guardian){this.say('guardian',()=>{this.boss.state='approach';this.boss.timer=.8},{mode:'guardian',focus:500,lead:2.2})}
  if(s.scene==='night')this.say('night',()=>this.finish(),{mode:'ending',lead:2.5,tail:4.5,focus:282})
 }
 flag(id){this.s.flags[id]=true;this.sync();this.persist()}
 say(name,done,options={}){this.cine.begin(scripts[name],done,options)}
 sync(){if(!this.s||!this.level)return
  const s=this.s;$('goal').textContent=objective(s);$('hp').style.width=s.hp+'%';$('stam').style.width=s.stamina+'%';$('gear').textContent=s.equipped+'  ·  '+s.potions+' tonics';$('vitals').hidden=!this.level.combat||s.scene==='arena'&&s.flags.guardian;$('bossHud').hidden=!this.boss||this.boss.hp<=0||this.cine.running||this.ui.screen!==''
  if(this.boss)$('bossHud').querySelector('i').style.width=100*this.boss.hp/this.boss.max+'%'
 }
 eligible(o){
  const s=this.s,f=s.flags
  if(o.id==='tree'&&f.tree||o.id==='herb'&&!f.sick||o.once&&f[o.id])return false
  if(o.id==='reward'&&(!f.guardian||f.reward))return false
  if(o.id==='shellgift'&&(!f.sick||!s.inventory.includes('River Shell')))return false
  return true
 }
 nearby(){
  let best=null,dist=55
  for(const o of [...this.level.things,...this.backtrack?[this.backtrack]:[]]){if(!this.eligible(o))continue
   const dx=Math.abs(this.p.x-o.x),dy=Math.abs(this.p.y-(this.level.ground+(o.dy||0)))
   if(dx<dist&&dy<(o.id==='cache'?19:54)&&(o.id!=='back'||this.p.x<26)){best=o;dist=dx}
  }
  this.near=best
  if(best){let label=best.label;if(best.id==='sick'&&this.s.flags.herb&&!this.s.flags.give)label='Give the healer silverleaf'
   $('prompt').innerHTML='<b>E</b> '+label;$('prompt').hidden=false}else $('prompt').hidden=true
 }
 interact(){
  if(this.busy||this.ui.screen||this.mode!=='play')return
  if(this.cine.running){this.cine.advance();return}
  this.nearby();const o=this.near;if(!o)return
  const {s}=this,f=s.flags,id=o.id
  this.fx('interact')
  if(id.startsWith('study_')){this.ui.source=null;this.ui.studyHint='';openStudy(this,id.slice(6));return}
  if(id==='back'){this.travel(route[route.indexOf(s.scene)-1],false,true);return}
  if(id==='exit'){
   if(gates[s.scene]&&!f[gates[s.scene]]){this.notify(objective(s));this.fx('locked');return}
   if(this.level.combat&&this.enemies.some(e=>e.hp>0)){this.notify('Make the trail safe before moving on.');return}
   this.fx('door');this.travel(route[route.indexOf(s.scene)+1]);return
  }
  if(['seed','rain','sun'].includes(id)){if(f.sequence){this.notify('The three stones glow together.');return}
   const pattern=['seed','rain','sun'];s.sequence=id===pattern[s.sequence]?s.sequence+1:id==='seed'?1:0
   if(s.sequence===3){this.fx('puzzle');this.flag('sequence');this.say('lucky',()=>this.notify('The stone gate opens.'),{focus:o.x})}
   else{this.fx(s.sequence?'puzzle':'wrong');this.notify(s.sequence?pattern.slice(0,s.sequence).join('  ·  ')+'  ·  …':'The stones fall silent. Read the planting frieze.');this.persist()}return
  }
  if(id.startsWith('mirror')){if(f.light){this.notify('The beam rests on the sun door.');return}
   const i=+id.slice(-1);s.mirrors[i]=(s.mirrors[i]+1)%3;this.fx('puzzle')
   if(s.mirrors[0]===1&&s.mirrors[1]===2){this.flag('light');this.notify('The sun door opens.')}else{this.notify('The mirror turns one notch.');this.persist()}return
  }
  if(['hand','river','leaf'].includes(id)){if(id==='hand'&&f.muralclue){this.flag('passage');this.fx('puzzle');this.notify('The wall opens behind the empty hand.')}else{this.notify(f.muralclue?'This figure gives. Look for the one that receives.':'Trace the story from the beginning of the hall.');this.fx('wrong')}return}
  if(id==='reward'){this.collectReward();return}
  if(['chest1','cache','shelter'].includes(id)){if(id==='shelter'){s.hp=100;s.stamina=100;this.say('shelter',()=>{this.flag(id);this.notify('Rested  ·  Health and stamina restored')},{focus:o.x});return}
   if(f[id]){this.notify('Already collected.');return}s.potions+=2;if(id==='cache')item(s,'Woven Bookmark');this.flag(id);this.fx('pickup');this.notify(id==='cache'?'Woven Bookmark  ·  Two field tonics':'Two field tonics acquired');return
  }
  let script=id
  if(id==='sick'&&f.herb&&!f.give)script='give'
  if(id==='sick'&&f.give){this.notify('Suri rests in the shade, holding the silverleaf.');return}
  if(id==='tree'){this.d.x=o.x;this.d.face=-1}
  if(scripts[script])this.say(script,()=>{
   if(script==='bridge')item(s,'River Shell')
   if(script==='shellgift')consume(s,'River Shell')
   if(script==='herb'){item(s,'Silverleaf');this.fx('pickup');this.notify('Silverleaf acquired')}
   if(script==='give')consume(s,'Silverleaf')
   if(script==='flowers')item(s,'Pressed Wildflower')
   if(script==='shop'){this.notify('Quest received  ·  The Legend of Zabuza');this.fx('puzzle')}
   if(script==='tree'){this.notify('Daffa joined the journey.');this.d.x=o.x}
   this.flag(script)
  },{focus:o.x,mode:id==='shop'?'tablet':'dialogue'})
 }
 damage(amount,dir){const p=this.p;if(p.invincible>0||this.s.hp<=0)return
  this.s.hp=Math.max(0,this.s.hp-amount);this.fx('hurt');this.shake=.12;p.invincible=.82;p.start('hurt',.23);p.x=clamp(p.x+dir*8,18,this.level.width-16);this.render.burst(p.x,p.y-21,'#c78670',5)
  if(!this.s.hp){p.start('defeat',1);p.state='defeat';p.actionTime=.9;this.keys.clear();this.fx('defeat');this.ui.open('defeat')}this.sync()
 }
 impact(x,y){this.freeze=.045;this.shake=.09;this.fx('hit');this.render.burst(x,y)}
 blockBeat(){const b=this.boss;this.blockStart=this.d.x;this.blockTarget=(this.p.x+b.x)/2;this.blockImpact=false;this.d.y=this.level.ground;this.d.face=Math.sign(b.x-this.p.x);b.state='windup';b.move='slam'
  this.say('block',()=>{b.state='exposed';b.timer=3;this.notify('The broken breastplate is exposed!')},{mode:'block',focus:this.blockTarget,lead:1.22})
 }
 bossWon(){this.s.flags.guardian=true;this.boss.state='dead';this.boss.waves=[];this.boss.splinters=[];this.shake=.35;this.render.burst(this.boss.x,this.boss.y-43,'#a9a393',60);this.fx('victory');this.notify('The Hollow Guardian has fallen.');this.persist();this.sync()}
 collectReward(){this.say('rewards',()=>{this.ui.open('reward');this.fx('pickup')},{focus:this.near.x})}
 rewardCollected(){if(!this.s.flags.reward){this.s.exp+=250;for(const i of ['Ancient Iron Sword','Sanctuary Fragment','Ancient Map'])item(this.s,i);this.flag('reward')}this.notify('Relics added to your inventory.')}
 potion(){const s=this.s;if(s.hp>=100){this.notify('Health is full.');return}if(!s.potions){this.notify('Your tonic pouch is empty.');return}s.potions--;s.hp=Math.min(100,s.hp+55);this.fx('potion');this.render.burst(this.p.x,this.p.y-18,'#a3bb88');this.sync();this.persist()}
 async finish(){this.busy=true;$('curtain').style.opacity=1;await timed(850);this.s.complete=true;this.flag('night');this.ui.open('ending');$('curtain').style.opacity=0;this.busy=false}
 retry(){this.ui.close();this.s.hp=100;this.s.stamina=100;this.s.potions=Math.max(3,this.s.potions);this.travel(this.s.checkpoint)}
 toMenu(persist=true){if(persist)this.persist();this.cine.cancel();this.keys.clear();this.mode='menu';this.ui.menu();sound.scene('menu')}
 input(){
  const press=(code,repeat=false)=>{
   if(this.busy)return true
   if(!repeat&&this.ui.key(code))return true
   if(this.mode!=='play'||this.ui.screen)return false
   if(this.cine.running){if(code==='Escape'&&!repeat){this.ui.open('pause');return true}if(!repeat&&['Space','Enter','KeyE'].includes(code))this.cine.advance();return ['Space','Enter','KeyE','ArrowDown','ArrowUp'].includes(code)}
   if(repeat)return ['Space','ArrowLeft','ArrowRight'].includes(code)
   if(code==='Escape'){this.ui.open('pause');this.persist();return true}
   if(code==='KeyI'||code==='KeyR'){this.ui.open(code==='KeyI'?'inventory':'journal');return true}
   if(code==='KeyE'){this.interact();return true}if(code==='KeyQ'){this.potion();return true}
   this.keys.add(code);this.p.command(code==='ShiftRight'?'ShiftLeft':code,this.s,this.fx,this.level.combat);return ['Space','ArrowLeft','ArrowRight','ShiftLeft','KeyJ','KeyK'].includes(code)
  }
  window.addEventListener('keydown',e=>{if(!e.repeat)this.unlock();if(press(e.code,e.repeat))e.preventDefault()});window.addEventListener('keyup',e=>this.keys.delete(e.code))
  for(const b of $('touch').querySelectorAll('button')){b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);this.unlock();press(b.dataset.key)};b.onpointerup=b.onpointercancel=()=>this.keys.delete(b.dataset.key)}
  window.addEventListener('blur',()=>{this.keys.clear();if(this.mode==='play'&&!this.ui.screen&&!this.cine.running&&!this.busy){this.persist();this.ui.open('pause')}})
  document.addEventListener('visibilitychange',()=>{if(document.hidden){this.keys.clear();this.persist()}})
 }
 update(dt){
  this.time+=dt
  if(this.noticeTime>0){this.noticeTime-=dt;if(this.noticeTime<=0)$('notice').classList.remove('show')}
  if(this.mode!=='play'||this.busy||this.ui.screen||!this.p)return
  this.shake=Math.max(0,this.shake-dt);if(this.freeze>0){this.freeze-=dt;return}
  if(this.cine.running){
   if(this.cine.mode==='block'){
    const k=Math.min(1,this.cine.elapsed/.74);this.d.x=this.blockStart+(this.blockTarget-this.blockStart)*(1-(1-k)**2)
    if(k>=1&&!this.blockImpact){this.blockImpact=true;this.boss.state='strike';this.shake=.24;this.fx('block');this.render.burst(this.d.x,this.d.y-26,'#fff2be',14)}
   }
   if(this.cine.mode==='opening'&&this.cine.elapsed<1.6){this.p.x=105+Math.max(0,this.cine.elapsed-.64)*17;this.p.y=this.level.ground-Math.max(0,1-this.cine.elapsed)*12}
   if(this.cine.mode==='guardian'&&this.cine.elapsed<2&&this.time>(this.nextDust||0)){this.render.burst(this.boss.x+Math.sin(this.time*15)*19,this.boss.y-68,'#a8a18a',3);this.nextDust=this.time+.27}
   if(this.cine.mode==='ending'&&this.cine.finishWait)this.p.x+=(this.d.x-12-this.p.x)*Math.min(1,dt*.9);this.cine.tick(dt);this.sync();return}
  this.p.update(dt,this.keys,this.s,this.level,this.fx);this.doorTime=Math.max(0,this.doorTime-dt)
  if(this.s.flags.tree)this.d.update(dt,this.p,this.level,this.enemies,this.fx)
  updateEnemies(dt,this);if(!this.ui.screen)updateBoss(dt,this)
  if(this.ui.screen||this.cine.running)return
  if(this.s.scene==='meadow'&&this.s.kills.length&&!this.s.flags.banter){this.say('banter',()=>this.flag('banter'),{focus:this.d.x});return}
  this.nearby();this.sync();this.stepSave+=dt;if(this.stepSave>=4){this.stepSave=0;this.persist()}
 }
 frame(t){const dt=Math.max(0,Math.min(.05,(t-this.last)/1000));this.last=t;this.update(dt);this.render.frame(dt);requestAnimationFrame(t=>this.frame(t))}
}
new Game()
