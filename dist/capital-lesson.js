// Daffa's Dawn Rush lesson on the old royal road (CHAPTER_III.md A3). Three short stages: cut a roadside reed sheaf
// with one rush, cut two with one rush, then rush straight through Daffa's practice swing on its gold flash, so the
// i-frames carry her past it. Daffa teaches and spars; Najwa does every cut. Stamina and the cooldown refill quickly.
import {drawCapitalProp} from './capital-art.js'
import {RUSH} from './movement.js'
const stages=[
 ['Dawn Rush through the reed sheaf · K','Terjang menembus ikatan alang-alang · K'],
 ['Cut both sheaves with one rush · K','Tebas dua ikatan dengan satu terjangan · K'],
 ['Rush through Daffa’s swing when it flashes · K','Terjang menembus ayunan Daffa saat berkilat · K']
]
const pops={cut:['Clean!','Bersih!'],useK:['Use K','Pakai K'],both:['Both in one rush!','Dua-duanya sekali terjang!'],flash:['Wait for the flash','Tunggu kilatnya'],
 knocked:['Rush through it!','Terjang aja, tembus!'],through:['Through!','Tembus!']}
const SWING=2.2 // seconds per cycle of Daffa's practice swing
class Sheaf{
 constructor(x){Object.assign(this,{x,lean:0,v:0,flash:0,top:null,rise:.25})}
 knock(dir){this.v+=dir*6;this.flash=.15}
 tick(dt,gy){this.rise=Math.max(0,this.rise-dt);this.v+=(-this.lean*60-this.v*7)*dt;this.lean+=this.v*dt;this.lean=Math.max(-.3,Math.min(.3,this.lean));this.flash=Math.max(0,this.flash-dt)
  const t=this.top;if(t){t.vy+=420*dt;t.x+=t.vx*dt;t.y+=t.vy*dt;t.rot+=t.vr*dt;if(t.y>17&&t.vy>0){t.y=17;t.vy*=-.3;t.vx*=.55;t.vr*=.5;if(Math.abs(t.vy)<16){t.vy=0;t.vr=0;t.rot=Math.round(t.rot/(Math.PI/2))*(Math.PI/2)}}}}
 draw(c,gy){
  const y=gy+Math.round(this.rise*60)
  if(this.top){drawCapitalProp(c,'sheafBottom',this.x,y);const t=this.top;drawCapitalProp(c,'sheafTop',this.x+t.x,y-17+t.y,{rot:t.rot});return}
  drawCapitalProp(c,'sheaf',this.x,y,{rot:Math.round(this.lean*10)/10,flash:this.flash})
 }
}
export class RushLesson{
 constructor(capital,o){
  this.cap=capital;this.f=capital.f;this.g=capital.g;this.o=o;this.x=o.x
  Object.assign(this,{stage:-1,t:0,pops:[],bits:[],done:false,finish:0,wasRush:false,crossFrom:0})
  this.sheaves=[new Sheaf(this.x+60)];this.daffaX=this.g.d.x
 }
 get goal(){return this.f.tr(...stages[Math.max(0,Math.min(2,this.stage))])}
 begin(){this.stage=0;this.t=0;this.g.notify(this.goal)}
 pop(key,x,y,color='#ffe9b0'){const live=this.pops.filter(q=>q.t<.6).length;this.pops.push({text:this.f.tr(...pops[key]),x,y:y-live*9,t:0,color})}
 reeds(x,y,n,dir){for(let i=0;i<n;i++)this.bits.push({x:x+(i%3-1)*2,y,vx:dir*(18+((i*37)%50))-12,vy:-45-((i*53)%60),t:0,life:.55+(i%4)*.12,c:i%3?'#bfb062':'#6f6a35'})}
 advance(){
  const g=this.g;this.stage++;this.t=0;this.spent=true;g.fx('puzzle')
  if(this.stage===1)this.sheaves=[new Sheaf(this.x+44),new Sheaf(this.x+88)]
  if(this.stage===2)this.sheaves=[]
  if(this.stage===3){this.finish=1.2;return}
  g.notify(this.goal)
 }
 cut(sh,dir){const g=this.g,gy=g.level.ground;sh.top={x:0,y:0,vx:dir*(60+((sh.x*7)%40)),vy:-140,rot:0,vr:dir*7};g.impact(sh.x,gy-18);this.reeds(sh.x,gy-17,9,dir)}
 // Daffa's place: watching beside the road for the sheaves, facing her on the road for the sparring stage.
 daffa(dt){const g=this.g,d=g.d,p=g.p
  const want=this.stage>=2?this.x+84:this.x-34,gap=want-this.daffaX
  this.daffaX+=Math.sign(gap)*Math.min(Math.abs(gap),80*dt);d.x=this.daffaX;d.vx=0;d.y=g.level.ground
  const walking=Math.abs(gap)>=1;if(walking){d.state='walk';d.face=Math.sign(gap);d.distance+=80*dt;return}
  d.face=p.x<d.x?-1:1
  if(this.stage!==2){d.state='idle';return}
  const phase=(this.t%SWING)/SWING;this.phase=phase
  if(phase>=.7&&phase<.85){d.state='light';d.timer=.31*(1-(phase-.7)/.15)}else{d.state='guard';d.timer=0}
 }
 tick(dt){
  const g=this.g,p=g.p,s=g.s,gy=g.level.ground;this.t+=dt
  if(this.stage>=0&&this.stage<3){s.stamina=Math.min(100,s.stamina+45*dt);p.rushCool=Math.min(p.rushCool||0,1)}
  this.daffa(dt)
  for(const sh of this.sheaves)sh.tick(dt,gy)
  for(const b of this.bits){b.t+=dt;b.vy+=300*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y>gy-1&&b.vy>0){b.y=gy-1;b.vy*=-.25;b.vx*=.5}}
  this.bits=this.bits.filter(b=>b.t<b.life);for(const q of this.pops)q.t+=dt;this.pops=this.pops.filter(q=>q.t<1.1)
  if(this.finish>0){this.finish-=dt;if(this.finish<=0)this.done=true;return}
  if(this.stage<0)return
  const rush=p.action==='rush',dir=p.face<0?-1:1
  if(rush&&!this.wasRush)this.crossFrom=p.x
  // a stage begins on her next rush, never in the one that finished the last
  if(!rush)this.spent=false;if(this.spent){this.wasRush=rush;return}
  // a rush ending in stage 1 with only one sheaf down: Daffa plants a fresh one
  if(!rush&&this.wasRush&&this.stage===1){const down=this.sheaves.filter(sh=>sh.top);if(down.length===1){this.pop('both',down[0].x,gy-48,'#f0a080');this.sheaves=this.sheaves.map(sh=>sh.top?new Sheaf(sh.x):sh)}}
  this.wasRush=rush
  if(this.stage<2){
   if(p.striking&&p.action==='light'&&!p.hit.has('sheaf')){const sh=this.sheaves.find(sh=>!sh.top&&(sh.x-p.x)*dir>-11&&Math.abs(sh.x-p.x)<45);if(sh){p.hit.add('sheaf');sh.knock(dir);g.fx('step-wood');this.pop('useK',sh.x,gy-46,'#c8b48a')}}
   if(rush&&p.striking){const lo=Math.min(p.x,p.rushFrom)-RUSH.area/2,hi=Math.max(p.x,p.rushFrom)+RUSH.area/2
    for(const sh of this.sheaves)if(!sh.top&&sh.x>lo&&sh.x<hi){this.cut(sh,dir);this.pop('cut',sh.x,gy-48)}
    if(this.sheaves.every(sh=>sh.top)){g.fx('root-split');this.advance()}}
   return}
  // stage 2: the swing lands on her unless she is rushing through it
  const d=g.d,ph=this.phase??0
  if(Math.abs(d.x-this.daffaX)>1||Math.abs(this.x+84-this.daffaX)>1)return
  if(ph>=.72&&ph<.8&&!rush&&Math.abs(p.x-d.x)<28&&p.invincible<=0&&!this.knocked){this.knocked=true;p.x+=Math.sign(p.x-d.x||-1)*16;p.start('hurt',.19);p.invincible=.4;g.fx('step-wood');this.pop('knocked',d.x,gy-48,'#f0a080')}
  if(ph<.5)this.knocked=false
  if(rush&&Math.sign(p.x-d.x)!==Math.sign(this.crossFrom-d.x)&&!p.hit.has('daffa')){p.hit.add('daffa')
   if(ph>=.45&&ph<.92){g.fx('dash');this.pop('through',d.x,gy-50);this.advance()}else this.pop('flash',d.x,gy-48,'#c8b48a')}
 }
 draw(c,t){
  const g=this.g,gy=g.level.ground
  for(const sh of this.sheaves)sh.draw(c,gy)
  for(const b of this.bits){c.globalAlpha=Math.min(1,(b.life-b.t)*3);c.fillStyle=b.c;c.fillRect(Math.round(b.x),Math.round(b.y),2,1)}c.globalAlpha=1
  // Daffa's swing is telegraphed: a gold flash over his head while he draws back
  if(this.stage===2&&this.phase>.45&&this.phase<.72&&Math.floor(t*14)%2){const x=Math.round(g.d.x);c.fillStyle='#f6c66e';c.fillRect(x-1,gy-52,3,7);c.fillRect(x-1,gy-43,3,2)}
  if(this.stage>=0&&this.stage<3)for(let i=0;i<3;i++){const x=this.x-8+i*9+20,y=gy-74;c.fillStyle=i<this.stage?'#c8a568':i===this.stage?(Math.floor(t*3)%2?'#fff4d6':'#e6c78e'):'#3a3a32';c.fillRect(x+1,y,1,1);c.fillRect(x,y+1,3,1);c.fillRect(x+1,y+2,1,1)}
  c.font='8px Pixel';c.textAlign='center'
  for(const q of this.pops){const k=q.t/1.1,y=Math.round(q.y-k*14);c.globalAlpha=Math.min(1,(1-k)*3);c.fillStyle='#191c1b';c.fillText(q.text,q.x+1,y+1);c.fillStyle=q.color;c.fillText(q.text,q.x,y)}c.globalAlpha=1
 }
}
