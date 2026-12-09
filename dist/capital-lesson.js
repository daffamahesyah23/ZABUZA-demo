// Daffa's Dawn Rush lesson on the old royal road east of Sendang (CHAPTER_III.md A3). Four stages: cut one reed
// sheaf with a rush, cut three in one rush, turn and cut the sheaves Daffa raises left and right before they drop,
// then rush through Daffa himself as he charges at her like a boar, from both ends of the verge, on his gold flash,
// so the i-frames carry her past him. Daffa teaches and spars; Najwa does every cut. Stamina and the cooldown
// refill quickly while it lasts. No creature comes near: the boars come out only once the lesson is done.
import {drawCapitalProp} from './capital-art.js'
import {RUSH} from './movement.js'
const stages=[
 ['Dawn Rush through the reed sheaf · K','Terjang menembus ikatan alang-alang · K'],
 ['Cut all three sheaves in one rush · K','Tebas tiga ikatan dengan satu terjangan · K'],
 ['Turn and cut each sheaf Daffa raises · K','Balik badan, tebas tiap ikatan yang Daffa dirikan · K'],
 ['Rush through Daffa’s charge when he flashes · K','Terjang menembus serudukan Daffa saat berkilat · K']
]
const pops={cut:['Clean!','Bersih!'],useK:['Use K','Pakai K'],all:['All three in one rush!','Tiga-tiganya sekali terjang!'],left:['Left!','Kiri!'],right:['Right!','Kanan!'],
 late:['Too slow!','Telat!'],flash:['Wait for the flash','Tunggu kilatnya'],knocked:['Rush through me!','Terjang, tembus aku!'],through:['Through!','Tembus!'],again:['Again, other side!','Lagi, dari sisi lain!']}
// stage 2: the sides Daffa raises a sheaf on, around the middle of the verge, and how long each stands
const SIDES=[1,-1,-1,1],REACH=72,STAND=2.6
// stage 3: Daffa's two ends of the verge, his charge, and the gold window in which a rush carries her through him
const CHARGE={speed:150,flash:120,hit:14,ready:1,limit:3.2,rounds:2}
class Sheaf{
 constructor(x){Object.assign(this,{x,lean:0,v:0,flash:0,top:null,rise:.25,sink:0})}
 knock(dir){this.v+=dir*6;this.flash=.15}
 tick(dt,gy){this.rise=Math.max(0,this.rise-dt);this.v+=(-this.lean*60-this.v*7)*dt;this.lean+=this.v*dt;this.lean=Math.max(-.3,Math.min(.3,this.lean));this.flash=Math.max(0,this.flash-dt)
  if(this.sink>0)this.sink+=dt
  const t=this.top;if(t){t.vy+=420*dt;t.x+=t.vx*dt;t.y+=t.vy*dt;t.rot+=t.vr*dt;if(t.y>17&&t.vy>0){t.y=17;t.vy*=-.3;t.vx*=.55;t.vr*=.5;if(Math.abs(t.vy)<16){t.vy=0;t.vr=0;t.rot=Math.round(t.rot/(Math.PI/2))*(Math.PI/2)}}}}
 get gone(){return this.sink>.3}
 draw(c,gy){
  const y=gy+Math.round(Math.max(this.rise,this.sink)*60)
  if(this.top){drawCapitalProp(c,'sheafBottom',this.x,y);const t=this.top;drawCapitalProp(c,'sheafTop',this.x+t.x,y-17+t.y,{rot:t.rot});return}
  drawCapitalProp(c,'sheaf',this.x,y,{rot:Math.round(this.lean*10)/10,flash:this.flash})
 }
}
export class RushLesson{
 constructor(capital,o){
  this.cap=capital;this.f=capital.f;this.g=capital.g;this.o=o;this.x=o.x;this.mid=o.x+80
  Object.assign(this,{stage:-1,t:0,pops:[],bits:[],done:false,finish:0,wasRush:false,crossFrom:0,got:0,up:null,wait:0,rounds:0,charge:null})
  this.sheaves=[new Sheaf(this.x+70)];this.daffaX=this.g.d.x
 }
 get goal(){const k=Math.max(0,Math.min(3,this.stage)),text=this.f.tr(...stages[k])
  return k===2?text+' · '+this.got+'/'+SIDES.length:k===3?text+' · '+this.rounds+'/'+CHARGE.rounds:text}
 begin(){this.stage=0;this.t=0;this.g.notify(this.goal)}
 pop(key,x,y,color='#ffe9b0'){const live=this.pops.filter(q=>q.t<.6).length;this.pops.push({text:this.f.tr(...pops[key]),x,y:y-live*9,t:0,color})}
 reeds(x,y,n,dir){for(let i=0;i<n;i++)this.bits.push({x:x+(i%3-1)*2,y,vx:dir*(18+((i*37)%50))-12,vy:-45-((i*53)%60),t:0,life:.55+(i%4)*.12,c:i%3?'#bfb062':'#6f6a35'})}
 advance(){
  const g=this.g;this.stage++;this.t=0;this.spent=true;g.fx('puzzle')
  if(this.stage===1)this.sheaves=[new Sheaf(this.x+50),new Sheaf(this.x+80),new Sheaf(this.x+110)]
  if(this.stage===2){this.sheaves=[];this.got=0;this.wait=.9;this.up=null}
  if(this.stage===3){this.sheaves=[];this.up=null;this.rounds=0;this.charge={mode:'walk',t:0,end:this.far()}}
  if(this.stage===4){this.finish=1.2;return}
  g.notify(this.goal)
 }
 cut(sh,dir){const g=this.g,gy=g.level.ground;sh.top={x:0,y:0,vx:dir*(60+((sh.x*7)%40)),vy:-140,rot:0,vr:dir*7};g.impact(sh.x,gy-18);this.reeds(sh.x,gy-17,9,dir)}
 // the end of the verge farther from Najwa: where Daffa starts each charge
 far(){const p=this.g.p,a=this.x-20,b=this.x+200;return Math.abs(p.x-a)>Math.abs(p.x-b)?a:b}
 // Stage 2: one sheaf at a time, on the side Daffa calls; one left standing too long drops and rises again.
 raise(dt){const g=this.g,gy=g.level.ground
  if(this.up){const sh=this.up;sh.stand+=dt
   if(sh.top&&sh.stand>.5){this.up=null;this.wait=.55}
   else if(!sh.top&&sh.stand>STAND&&!sh.sink){sh.sink=.01;this.pop('late',sh.x,gy-48,'#f0a080');g.fx('step-wood')}
   else if(sh.gone){this.up=null;this.wait=.4}
   return}
  this.sheaves=this.sheaves.filter(sh=>!sh.gone&&(sh.top?sh.stand<1.4:true));for(const sh of this.sheaves)sh.stand+=dt
  this.wait-=dt;if(this.wait>0)return
  const side=SIDES[this.got%SIDES.length],sh=new Sheaf(this.mid+side*REACH);sh.stand=0;this.up=sh;this.sheaves.push(sh);g.fx('step-wood');this.pop(side<0?'left':'right',sh.x,gy-50)}
 // Daffa's place: watching beside the road for the sheaves, then charging at her from either end of the verge.
 daffa(dt){const g=this.g,d=g.d,p=g.p,gy=g.level.ground;d.vx=0;d.y=gy;d.hold=null
  const c=this.charge
  if(!c){const want=this.x-34,gap=want-this.daffaX;this.daffaX+=Math.sign(gap)*Math.min(Math.abs(gap),80*dt);d.x=this.daffaX
   if(Math.abs(gap)>=1){d.state='walk';d.face=Math.sign(gap);d.distance+=80*dt}else{d.state='idle';d.face=p.x<d.x?-1:1}
   return}
  c.t+=dt
  if(c.mode==='walk'){const gap=c.end-this.daffaX;this.daffaX+=Math.sign(gap)*Math.min(Math.abs(gap),110*dt);d.x=this.daffaX;d.state='walk';d.face=Math.sign(gap)||d.face;d.distance+=110*dt
   if(Math.abs(gap)<1){c.mode='ready';c.t=0}return}
  if(c.mode==='ready'){d.state='guard';d.face=p.x<d.x?-1:1;if(c.t>=CHARGE.ready){c.mode='charge';c.t=0;c.dir=d.face;g.fx('dash')}return}
  if(c.mode==='charge'){this.daffaX+=c.dir*CHARGE.speed*dt;d.x=this.daffaX;d.state='light';d.hold=Math.floor(c.t*10)%2?.5:.62;d.face=c.dir;d.distance+=CHARGE.speed*dt
   if(c.t>CHARGE.limit||this.daffaX<this.x-60||this.daffaX>this.x+240)this.reset()
   return}
  // 'skid' after she is through, 'stop' after he has knocked her back: a breath, then back to the far end
  d.state='idle';d.face=p.x<d.x?-1:1;if(c.t>.7){c.mode='walk';c.t=0;c.end=this.far()}
 }
 reset(){const c=this.charge;c.mode='stop';c.t=0}
 get flashing(){const c=this.charge;if(!c||c.mode!=='charge')return false;const gap=(this.g.p.x-this.daffaX)*c.dir;return gap>CHARGE.hit&&gap<CHARGE.flash}
 tick(dt){
  const g=this.g,p=g.p,s=g.s,gy=g.level.ground;this.t+=dt
  if(this.stage>=0&&this.stage<4){s.stamina=Math.min(100,s.stamina+45*dt);p.rushCool=Math.min(p.rushCool||0,.8)}
  this.daffa(dt)
  for(const sh of this.sheaves)sh.tick(dt,gy)
  for(const b of this.bits){b.t+=dt;b.vy+=300*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y>gy-1&&b.vy>0){b.y=gy-1;b.vy*=-.25;b.vx*=.5}}
  this.bits=this.bits.filter(b=>b.t<b.life);for(const q of this.pops)q.t+=dt;this.pops=this.pops.filter(q=>q.t<1.1)
  if(this.finish>0){this.finish-=dt;if(this.finish<=0)this.done=true;return}
  if(this.stage<0)return
  if(this.stage===2)this.raise(dt)
  const rush=p.action==='rush',dir=p.face<0?-1:1
  if(rush&&!this.wasRush){this.crossFrom=p.x;this.early=this.stage===3&&!this.flashing}
  // a stage begins on her next rush, never in the one that finished the last
  if(!rush)this.spent=false;if(this.spent){this.wasRush=rush;return}
  // a rush ending in stage 1 with only some sheaves down: Daffa plants fresh ones
  if(!rush&&this.wasRush&&this.stage===1){const down=this.sheaves.filter(sh=>sh.top);if(down.length&&down.length<this.sheaves.length){this.pop('all',this.x+80,gy-48,'#f0a080');this.sheaves=this.sheaves.map(sh=>sh.top?new Sheaf(sh.x):sh)}}
  this.wasRush=rush
  if(this.stage<3){
   if(p.striking&&p.action==='light'&&!p.hit.has('sheaf')){const sh=this.sheaves.find(sh=>!sh.top&&!sh.sink&&(sh.x-p.x)*dir>-11&&Math.abs(sh.x-p.x)<45);if(sh){p.hit.add('sheaf');sh.knock(dir);g.fx('step-wood');this.pop('useK',sh.x,gy-46,'#c8b48a')}}
   if(rush&&p.striking){const lo=Math.min(p.x,p.rushFrom)-RUSH.area/2,hi=Math.max(p.x,p.rushFrom)+RUSH.area/2
    for(const sh of this.sheaves)if(!sh.top&&!sh.sink&&sh.rise<.1&&sh.x>lo&&sh.x<hi){this.cut(sh,dir);this.pop('cut',sh.x,gy-48);if(this.stage===2&&sh===this.up){this.got++;sh.stand=0;g.notify(this.goal)}}
    if(this.stage<2&&this.sheaves.every(sh=>sh.top)){g.fx('root-split');this.advance()}}
   if(this.stage===2&&this.got>=SIDES.length&&!this.up){g.fx('root-split');this.advance()}
   return}
  // stage 3: Daffa's charge lands on her unless she rushes through it on the flash
  const c=this.charge,d=g.d
  if(c.mode==='charge'&&!rush&&p.invincible<=0&&(p.x-this.daffaX)*c.dir<=CHARGE.hit&&(p.x-this.daffaX)*c.dir>-6){this.knocked=true;p.x+=c.dir*16;p.start('hurt',.19);p.invincible=.5;g.fx('step-wood');this.pop('knocked',d.x,gy-48,'#f0a080');this.reset()}
  if(rush&&c.mode==='charge'&&Math.sign(p.x-this.daffaX)!==Math.sign(this.crossFrom-this.daffaX)&&!p.hit.has('daffa')){p.hit.add('daffa')
   if(this.early){this.pop('flash',d.x,gy-48,'#c8b48a');this.reset()}
   else{this.rounds++;g.fx('dash');this.pop('through',d.x,gy-50);c.mode='skid';c.t=0
    if(this.rounds>=CHARGE.rounds)this.advance();else{this.pop('again',d.x,gy-62,'#e6c78e');g.notify(this.goal)}}}
 }
 draw(c,t){
  const g=this.g,gy=g.level.ground
  for(const sh of this.sheaves)sh.draw(c,gy)
  for(const b of this.bits){c.globalAlpha=Math.min(1,(b.life-b.t)*3);c.fillStyle=b.c;c.fillRect(Math.round(b.x),Math.round(b.y),2,1)}c.globalAlpha=1
  // stage 2: a small timer bar under the standing sheaf, running out before it drops
  const up=this.up;if(this.stage===2&&up&&!up.top&&!up.sink){const k=Math.max(0,1-up.stand/STAND),x=Math.round(up.x)-8;c.fillStyle='#191c1b';c.fillRect(x-1,gy+3,18,3);c.fillStyle=k>.35?'#c8a568':'#f0a080';c.fillRect(x,gy+4,Math.round(16*k),1)}
  // Daffa's charge is telegraphed: a gold flash over his head while a rush would carry her through him
  if(this.stage===3&&(this.flashing||this.charge?.mode==='ready'&&this.charge.t>CHARGE.ready-.3)&&Math.floor(t*14)%2){const x=Math.round(g.d.x);c.fillStyle=this.flashing?'#f6c66e':'#8a7448';c.fillRect(x-1,gy-52,3,7);c.fillRect(x-1,gy-43,3,2)}
  if(this.stage>=0&&this.stage<4)for(let i=0;i<4;i++){const x=this.x-8+i*9+20,y=gy-74;c.fillStyle=i<this.stage?'#c8a568':i===this.stage?(Math.floor(t*3)%2?'#fff4d6':'#e6c78e'):'#3a3a32';c.fillRect(x+1,y,1,1);c.fillRect(x,y+1,3,1);c.fillRect(x+1,y+2,1,1)}
  c.font='8px Pixel';c.textAlign='center'
  for(const q of this.pops){const k=q.t/1.1,y=Math.round(q.y-k*14);c.globalAlpha=Math.min(1,(1-k)*3);c.fillStyle='#191c1b';c.fillText(q.text,q.x+1,y+1);c.fillStyle=q.color;c.fillText(q.text,q.x,y)}c.globalAlpha=1
 }
}
