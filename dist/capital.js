// Chapter III runtime (CHAPTER_III.md), driven by Forest: the title, the lessons, rides and boards of the capital
// arc, and its completion. Story data lives in capital-story.js and capital-lines.js.
import {RushLesson} from './capital-lesson.js'
import {SpringBoard,YardBoard,DialBoard,CatalogueBoard,InkBoard,ThreadsBoard,SealBoard} from './capital-boards.js'
import {SecondSeal,drawOpenSeal} from './second-seal.js'
import {drawCapitalProp} from './capital-art.js'
const $=id=>document.getElementById(id)
// Pak Tarno's cart at the Puspakencana grain yard, where it stops for the guard, and where they climb out above.
const CART={x:232,gate:860,square:470},SEAL_FOCUS=500
// a cart wheel turning on its axle: an iron tyre, a felloe and six spokes
function wheel(c,x,y,a){x=Math.round(x);y=Math.round(y)
 c.fillStyle='#1e1812';c.beginPath();c.arc(x,y,7.5,0,7);c.fill();c.fillStyle='#6a4a2e';c.beginPath();c.arc(x,y,6,0,7);c.fill();c.fillStyle='#2a1c12';c.beginPath();c.arc(x,y,4.5,0,7);c.fill()
 c.fillStyle='#8a6540';for(let k=0;k<6;k++){const b=a+k*Math.PI/3;for(let r=1;r<5;r++)c.fillRect(Math.round(x+Math.cos(b)*r),Math.round(y+Math.sin(b)*r),1,1)}
 c.fillStyle='#3a3a3e';c.fillRect(x-1,y-1,2,2)}
export class Capital{
 constructor(f){this.f=f;this.g=f.g;this.lesson=null}
 get s(){return this.g.s}
 enter(){this.lesson=null;this.cartX=CART.x}
 goal(){return this.lesson?this.lesson.stage<0?this.f.tr('Spar with Daffa','Latihan tanding sama Daffa'):this.lesson.goal:''}
 after(){const g=this.g,s=this.s,f=this.f
  if(s.scene==='royalroad'&&!s.flags.iii_open){g.keys.clear();g.p.face=1;g.d.face=1
   f.banner(f.tr('CHAPTER III','BAB III'),f.tr('The Unwilting Crown','Mahkota yang Tak Layu'),()=>f.say('iiiOpen',()=>g.flag('iii_open'),{focus:g.p.x+40}),{fade:true});return true}
  // first arrivals: a few words as they walk in
  for(const [scene,flag,key,focus] of [['sendang','iii_sendang','iiiSendang',260],['sendangSpring','iii_spring','iiiSpring',420],['capitalGate','iii_gate','iiiGate',520],['capitalSquare','iii_square','iiiSquare',620],['capitalHealing','iii_healing','iiiHealing',300],['capitalArchive','iii_archive','iiiArchive',900],['engineChannels','iii_engine','iiiChannels',300],['engineThreads','iii_hall','iiiHall',360],['engineSeal','iii_heart','iiiHeart',480]])
   if(s.scene===scene&&!s.flags[flag]){g.keys.clear();f.say(key,()=>g.flag(flag),{focus});return true}
  return false}
 // true when Capital took the interaction
 interact(o){const g=this.g,f=this.f
  if(this.lesson){g.notify(this.goal());return true}
  if(o.board==='spring'){new SpringBoard(g,o,()=>f.complete(o));return true}
  if(o.board==='yard'){new YardBoard(g,o,()=>{f.complete(o);f.say('iiiYardDone',()=>this.startCart(),{focus:CART.x})});return true}
  if(o.board==='dial'){new DialBoard(g,o,()=>{f.complete(o);f.say('iiiDial',null,{focus:o.x})});return true}
  if(o.board==='catalogue'){new CatalogueBoard(g,o,()=>{f.complete(o);this.beside(()=>f.say('iiiFiles',null,{focus:g.p.x+10}))});return true}
  if(o.board==='ink'){new InkBoard(g,o,()=>{f.complete(o);f.say('iiiInk',null,{focus:o.x-60})});return true}
  if(o.board==='threads'){new ThreadsBoard(g,o,()=>{f.complete(o);this.beside(()=>f.say('iiiThreads',null,{focus:g.p.x+10}))});return true}
  // the Second Seal: the four answers, then Najwa breaks it (second-seal.js); complete() raises the banner
  if(o.board==='seal'){new SealBoard(g,o,()=>{g.keys.clear();$('prompt').hidden=true;f.ride=new SecondSeal(g,()=>{f.ride=null;f.complete(o)})});return true}
  if(o.lesson){$('prompt').hidden=true;g.keys.clear();g.p.vx=0;f.say('iiiSpar',()=>{this.lesson=new RushLesson(this,o);this.lesson.begin()},{focus:g.d.x});return true}
  return false}
 tick(dt){const g=this.g,f=this.f,a=this.lesson;if(!a)return
  a.tick(dt)
  if(a.done){this.lesson=null;f.complete(a.o)
   f.banner(f.tr('NEW SWORD ART ACQUIRED','JURUS PEDANG BARU'),f.tr('Dawn Rush · Light arrives before the shadow can move.','Terjang Fajar · Cahaya tiba sebelum bayangan sempat bergerak.'),()=>f.say('iiiRushDone',null,{focus:g.d.x}))}
 }
 draw(c,t){const g=this.g,s=this.s,gy=g.level.ground
  for(const o of g.level.things){if(!o.art||Math.abs(o.x-g.render.cam-320)>360)continue
   if(o.art==='plate7c'){drawCapitalProp(c,'plate7c',o.x,gy-52);const k=Math.round(Math.sin(t*7+o.x)*1.2);c.fillStyle='#3a2a1c';c.fillRect(o.x-1+k,gy-57,1,2)}
   else if(o.art==='crate7c')drawCapitalProp(c,'crate7c',o.x,gy+1)
   else if(o.art==='catalogue')drawCapitalProp(c,'catalogue',o.x,gy+1)
   else if(o.art==='lectern'){drawCapitalProp(c,'lectern',o.x,gy+1);const k=.5+.15*Math.sin(t*9)+.08*Math.sin(t*23),gr=c.createRadialGradient(o.x+3,gy-30,1,o.x+3,gy-30,16)
    gr.addColorStop(0,`rgba(255,220,150,${k})`);gr.addColorStop(1,'rgba(255,220,150,0)');c.fillStyle=gr;c.fillRect(o.x-14,gy-47,34,34)}
   else if(o.art==='portraits')drawCapitalProp(c,'portraits',o.x,gy-72)
   else if(o.art==='dial'){drawCapitalProp(c,'dial',o.x,gy+1);const a=.0+Math.sin(t*23)*.05,cx=o.x,cy=gy-23
    c.strokeStyle='#2a1c14';c.beginPath();c.moveTo(cx+.5,cy+.5);c.lineTo(Math.round(cx+Math.sin(a+.6)*5)+.5,Math.round(cy-Math.cos(a+.6)*5)+.5);c.stroke()
    if(Math.floor(t*2.5)%2===0){c.fillStyle='#7ae08a';c.fillRect(cx-2,gy-18,4,2)}}
   // the receiver shows on the bottom of the source pool once its water is down to the mark
   else if(o.art==='receiver'&&s.flags.iii_pools){const y=262;drawCapitalProp(c,'receiver',o.x,y,{alpha:.7})
    c.fillStyle='rgba(60,150,150,.38)';c.fillRect(o.x-12,y-16,24,17)
    for(let i=0;i<3;i++){const w=Math.round(Math.sin(t*2+i*2)*2);c.fillStyle='rgba(220,245,235,.55)';c.fillRect(o.x-9+i*7+w,y-17,4,1)}
    if(!s.flags[o.id]&&Math.floor(t*2.5)%3===0){c.fillStyle='#fff4d6';c.fillRect(o.x+4,y-10,1,3);c.fillRect(o.x+3,y-9,3,1)}}}
  if(s.scene==='capitalGate'){
   // the second gate guard, and Pak Tarno's cart (it rolls out with them under the tarp)
   g.render.actor('guard',985,gy,'idle',-1)
   const r=this.f.ride?.kind==='cart'?this.f.ride:null,x=r?r.cx:this.cartX
   if(x<1120){drawCapitalProp(c,'cart',x,gy-7,{});wheel(c,x,gy-7,x/7)
    if(r&&r.phase!=='board'&&r.phase!=='climb')g.render.actor('tarno',x+41,gy,r.phase==='check'?'idle':'walk',1)}}
  if(s.scene==='engineSeal'){if(this.f.ride instanceof SecondSeal)this.f.ride.draw(c);else if(s.secondSeal||s.flags.iii_seal)drawOpenSeal(c,t)}
  this.lesson?.draw(c,t)
 }
 // Under the tarp and through the gate: Najwa and Daffa climb in, the cart rolls to the inner gate, the guard waves
 // Pak Tarno on, and the fade carries them up into the city.
 startCart(){const g=this.g,f=this.f;g.keys.clear();g.p.vx=g.d.vx=0;f.spot.iii_tarno=-9999
  f.ride={kind:'cart',phase:'board',t:0,cx:CART.x,warp:{},tick:dt=>this.cartTick(dt)}}
 cartTick(dt){const g=this.g,f=this.f,r=f.ride,p=g.p,d=g.d,gy=g.level.ground;r.t+=dt;p.vx=d.vx=0
  const step=(a,to,v)=>{const k=Math.sign(to-a.x);if(Math.abs(to-a.x)<=v*dt){a.x=to;a.state='idle';return true}a.x+=k*v*dt;a.face=k;a.state='walk';return false}
  if(r.phase==='board'){const a=step(p,CART.x-14,70),b=step(d,CART.x-26,70);d.distance=(d.distance||0)+70*dt;if(a&&b){r.phase='climb';r.t=0;g.fx('rustle')}}
  else if(r.phase==='climb'){const k=Math.min(1,r.t/.5);r.warp={najwa:{alpha:1-k,dy:-6*k},daffa:{alpha:1-Math.max(0,k*1.4-.4),dy:-6*k}};if(k>=1){r.warp={najwa:{alpha:0},daffa:{alpha:0}};r.phase='roll';r.t=0;r.rolled=0}}
  else if(r.phase==='roll'||r.phase==='through'){const v=r.phase==='roll'?62:74;r.cx+=v*dt;r.rolled+=v*dt;if(r.rolled>40){r.rolled=0;g.fx('cart-roll')}
   if(r.phase==='roll'&&r.cx>=CART.gate){r.cx=CART.gate;r.phase='check';f.say('iiiCartCheck',()=>{r.phase='through'},{focus:CART.gate+60})}
   if(r.phase==='through'&&r.cx>1040&&!r.gone){r.gone=true;f.go('capitalSquare',CART.square)}}
  if(r.phase!=='board'&&r.phase!=='climb'){p.x=Math.min(1060,r.cx);d.x=p.x-1}
  p.y=gy;d.y=gy}
 // Before a close conversation: Daffa walks up to stand at Najwa's side, and they turn to each other.
 beside(then){const g=this.g,f=this.f,p=g.p,d=g.d,gy=g.level.ground;g.keys.clear();p.vx=d.vx=0
  const to=p.x+(p.x>g.level.width-60?-30:30)
  f.ride={kind:'stage',t:0,tick:dt=>{const r=f.ride;r.t+=dt;p.vx=d.vx=0;p.y=d.y=gy;const k=Math.sign(to-d.x)
   if(Math.abs(to-d.x)>1.5&&r.t<2.5){d.x+=k*72*dt;d.face=k;d.state='walk';d.distance=(d.distance||0)+72*dt;p.face=Math.sign(d.x-p.x)||1;p.state='idle';return}
   d.x=to;d.state='idle';d.face=Math.sign(p.x-d.x)||-1;p.face=-d.face;f.ride=null;then()}}}
 // A warden's shield turned the blade: Daffa calls the answer, at most once every few seconds.
 guarded(){const g=this.g,f=this.f,t=performance.now();if(t-(this.hinted||0)<6000)return;this.hinted=t
  g.notify(g.s.flags.ii_training?f.tr('Daffa: The shield eats every cut. Crescent Break, Najwa! (L)','Daffa: Perisainya nelen semua tebasan. Crescent Break, Najwa! (L)'):f.tr('Daffa: The shield eats every cut!','Daffa: Perisainya nelen semua tebasan!'))}
 complete(o){const g=this.g,s=this.s,f=this.f,id=o.id.slice(4)
  if(id==='seal'){s.secondSeal=true;g.fx('stone-gate');f.banner(f.tr('SECOND SEAL BROKEN','SEGEL KEDUA PECAH'),f.tr('2 / 3 SEALS','2 / 3 SEGEL'),()=>f.say('iiiSealOpen',null,{focus:SEAL_FOCUS}))}
  if(id==='end'){s.complete=true;s.chapter3Complete=true;s.x=Math.round(g.p.x);f.banner(f.tr('CHAPTER 3 COMPLETED','BAB 3 SELESAI'),'')}}
}
