// The Rootbound King (CHAPTER_II.md): 650 HP, three phases. Phase 1 strikes, slams, sweeps, thorn bursts and the Bark
// Shield that only Crescent Break cracks. At 65 % two living roots feed it until Najwa splits them with Crescent Break;
// Root Pursuit and a rain of seed pods join the pattern. At 20 % it sinks between attacks and three royal bindings on
// its chest break only to Crescent Break during that recovery. Daffa helps in the first phase and never the last.
// The body is the user's own design (2026-12-08, tools/rootbound/boss-design.png): a stone guardian bound in living
// roots, a pointed head with a lit seam and one eye, a chest of slabs, shoulder stones and two floating forearms. Its
// art pixels were sampled from the design and cut into parts (tools/rootbound/extract.py), shown at 2x, and rigged here. Each part moves on its own and eases toward its pose, so every attack has
// anticipation and follow-through; the hands leave the body (Stone Grasp, Low Sweep) and can be struck while they are
// stuck in the floor. Every part carries a black outer glow so the guardian never melts into the Heartwood behind it.
import {clamp} from './movement.js'
const sheet=new Image();sheet.src=new URL('./assets/bosses/rootbound-golem.png',import.meta.url)
// [sheet x, y, w, h, x and y in the design's 77x74 frame]; the frame is drawn at 2x, centred, its keel floating above the floor
const RECT={body:[0,0,46,72,16,0],armL:[48,0,18,50,1,18],armR:[68,0,20,52,55,16]},SCALE=2,PAD=3,FX=-77,FY=-158
const AH=50 // half the height of an arm (shoulder stone, forearm and hand), drawn
// the cyan art pixels of the seam and the eye, which the game lights
const SEAM=[[41,6],[41,7],[42,8],[42,9],[42,10],[42,11],[41,14],[42,14],[42,15],[41,16],[42,16],[42,19],[42,20],[42,21],[42,22],[42,23],[42,24],[42,25],[42,26]],EYE_AT=[41.5,15]
// each part baked once with its black outer glow (solid at 1 px, fading by 3 px), and a white copy for the hit flash
let baked=null
function bake(){
 if(baked||!sheet.complete||!sheet.naturalWidth||typeof document==='undefined')return baked
 baked={}
 for(const [name,[sx,sy,w0,h0]] of Object.entries(RECT)){const w=w0*SCALE,h=h0*SCALE
  const mk=()=>{const k=document.createElement('canvas');k.width=w+PAD*2;k.height=h+PAD*2;return k}
  const sil=mk(),sc=sil.getContext('2d');sc.imageSmoothingEnabled=false;sc.drawImage(sheet,sx,sy,w0,h0,PAD,PAD,w,h);sc.globalCompositeOperation='source-in';sc.fillStyle='#000';sc.fillRect(0,0,sil.width,sil.height)
  const out=mk(),oc=out.getContext('2d')
  for(const [r,a] of [[3,.3],[2,.55],[1,1]]){const ring=mk(),rc=ring.getContext('2d');for(let i=0;i<16;i++){const an=i/16*Math.PI*2;rc.drawImage(sil,Math.round(Math.cos(an)*r),Math.round(Math.sin(an)*r))}oc.globalAlpha=a;oc.drawImage(ring,0,0)}
  oc.globalAlpha=1;oc.imageSmoothingEnabled=false;oc.drawImage(sheet,sx,sy,w0,h0,PAD,PAD,w,h)
  const white=mk(),wc=white.getContext('2d');wc.imageSmoothingEnabled=false;wc.drawImage(sheet,sx,sy,w0,h0,PAD,PAD,w,h);wc.globalCompositeOperation='source-in';wc.fillStyle='#fff6e0';wc.fillRect(0,0,white.width,white.height)
  const lit=mk(),lc=lit.getContext('2d');lc.drawImage(out,0,0);lc.drawImage(white,0,0)
  baked[name]={out,lit}
 }
 return baked
}
const names={
 strike:['Root Strike','Tusukan Akar'],slam:['Heavy Slam','Hantaman Berat'],sweep:['Low Sweep','Sapuan Rendah'],burst:['Thorn Burst','Semburan Duri'],pursuit:['Root Pursuit','Kejaran Akar'],shield:['Bark Shield','Perisai Kulit Kayu'],seeds:['Seed Rain','Hujan Biji'],grasp:['Stone Grasp','Cengkeraman Batu']
}
const BARK=['#2b2119','#4a3624','#6e5034','#94703f','#b8945a'],MOSS=['#2f4a26','#4f7a3a','#7aa452','#a9c25a'],SAP='#ffd27a',STONE=['#3b3633','#726b62','#918a7e','#b3ab9c'],EYE=['#2a8a9a','#5fe0ee','#bff8ff','#ffffff']
// a living root breaking the floor: a tapered spike of bark, lit on one side, with a split tip
export function drawRoots(c,x,y,h,t,live=true){
 c.save();c.translate(Math.round(x),Math.round(y));const sway=live?Math.round(Math.sin(t*3)*1.5):0
 for(const [i,dx,hh,w] of [[0,-9,.62,5],[1,8,.7,5],[2,0,1,7]]){
  const top=-Math.round(h*hh);for(let yy=0;yy>top;yy--){const k=yy/top,half=Math.max(1,Math.round(w*(1-k*.85))),cx=dx+Math.round(sway*k*k+(i===2?Math.sin(k*3+i)*1.5:dx*.25*k))
   c.fillStyle=live?BARK[1]:'#4d4438';c.fillRect(cx-half,yy-1,half*2,1);c.fillStyle=live?BARK[3]:'#6e6352';c.fillRect(cx-half,yy-1,Math.max(1,half-1),1)
   if(live&&(yy+i*3)%7===0){c.fillStyle=BARK[0];c.fillRect(cx-half+1,yy-1,Math.max(1,half-1),1)}
   if(live&&k>.86){c.fillStyle=BARK[4];c.fillRect(cx-1,yy-1,1,1)}}
 }
 if(live){c.fillStyle=MOSS[1];c.fillRect(-11,-3,5,2);c.fillRect(6,-4,4,2);c.fillStyle=BARK[0];c.fillRect(-14,-1,28,2)}
 c.restore()
}
const hits=(p,x,range)=>Math.abs(x-p.x)<range&&(x-p.x)*p.face>=-15
const ease=t=>1-(1-clamp(t,0,1))**3
// where each hand rests beside the body (centre of the forearm and hand), in the body's own frame (front is -x)
const centre=k=>{const [,,w,h,ox,oy]=RECT[k];return [FX+(ox+w/2)*SCALE,FY+(oy+h/2)*SCALE]}
const REST={L:centre('armL'),R:centre('armR')}
export class Rootbound{
 constructor(g){this.g=g;this.max=650;this.hp=this.max;this.x=820;this.y=g.level.ground;this.phase=1;this.turn=0;this.roots=[];this.bindings=3;this.hazards=[];this.parts=[];this.mode=g.s.flags.ii_liberated?'peace':'approach';this.timer=1.1;this.warnTime=1;this.move='strike';this.shield=false;this.face=-1;this.poise=0;this.hurt=0;this.t=0;this.anim=0;this.walked=0;this.breaks=[];this.ring=0;this.handHurt={L:0,R:0}
  const calm=this.aim()
  this.rig={b:[...calm.b],head:[...calm.head],L:[...calm.L],R:[...calm.R],eye:calm.eye}}
 get pace(){return this.phase===1?1:this.phase===2?.86:.8}
 beginMove(){
  const g=this.g,p=g.p,seq=this.phase===1?['strike','slam','shield','sweep','grasp','burst','strike','sweep']:this.phase===2?['pursuit','grasp','seeds','sweep','slam','burst','strike']:['seeds','grasp','slam','pursuit','burst','sweep']
  this.move=seq[this.turn++%seq.length];this.timer=(this.move==='shield'?2.1:this.move==='pursuit'?1.15:this.move==='seeds'?1.1:this.move==='grasp'?1.2:.94)*(this.move==='shield'?1:this.pace);this.warnTime=this.timer
  this.mode=this.move==='shield'?'guard':'warn';this.shield=this.mode==='guard';this.anim=0
  this.face=Math.sign(p.x-this.x)||-1
  this.target=clamp(this.phase===2&&this.turn%4===0?g.d.x:p.x,28,g.level.width-28)
  if(this.move==='strike'||this.move==='pursuit'){
   const count=this.move==='strike'?(this.phase===1?1:2):4,dir=p.vx?Math.sign(p.vx):this.face
   for(let i=0;i<count;i++)this.hazards.push({kind:'root',x:clamp(this.target+dir*i*48,20,g.level.width-20),age:-(.95+i*.32)*(this.phase===3?.9:1),life:.42})
  }
  if(this.move==='seeds'){const n=this.phase===3?6:5;for(let i=0;i<n;i++){const x=clamp(p.x+(i-(n-1)/2)*58+(i%2?14:-14),24,g.level.width-24);this.hazards.push({kind:'seed',x,age:-(1.1+i*.18),life:.75,fall:0})}}
  // Stone Grasp: the front hand leaves the body, hunts Najwa from above and drops; from the second phase the other
  // hand follows a beat later. A hand that lands stays stuck in the floor for a moment, open to her blade.
  if(this.move==='grasp'){g.fx('whoosh');const hands=this.phase===1?['L']:['L','R'];for(const [i,hand] of hands.entries())this.hazards.push({kind:'grasp',hand,x:this.x+this.face*52*(hand==='L'?1:-1),age:-(1.2+i*.55)*this.pace,life:1.35,lock:.38})}
  if(this.move==='shield'){g.fx('root-creak');this.chips(this.x,this.y-70,10,[...STONE,MOSS[1]])}
  else if(this.move!=='grasp')g.fx(this.move==='seeds'||this.move==='slam'?'rumble':'root-creak')
 }
 // bark, stone chips, leaves, dust and sap: small held-step particles with gravity
 chips(x,y,n,colors,{up=90,spread=70,life=.9,grav=260}={}){for(let i=0;i<n;i++){const a=Math.random();this.parts.push({x,y,vx:(Math.random()-.5)*spread*2,vy:-up*(.4+Math.random()*.8),life:life*(.6+a*.6),age:0,color:colors[i%colors.length],s:Math.random()<.3?2:1,grav})}}
 dust(x){this.chips(x,this.y-2,8,['#7a6a55','#9c8a70','#5a4c3c'],{up:40,spread:60,life:.6,grav:120})}
 leaves(n){for(let i=0;i<n;i++)this.parts.push({x:this.g.render.cam+Math.random()*640,y:-4-Math.random()*40,vx:(Math.random()-.5)*20,vy:20+Math.random()*25,life:3+Math.random()*2,age:0,color:MOSS[i%3],s:2,grav:0,leaf:Math.random()*6})}
 wound(amount,heavy){
  this.hurt=.12;this.hp-=amount;this.poise+=heavy?34:amount*.8;this.chips(this.x+this.face*-8,this.y-70-Math.random()*30,heavy?12:5,[...STONE.slice(0,3),MOSS[1],BARK[2]])
  const cap=this.phase===1?90:110
  if(this.poise>=cap&&this.mode!=='stagger'&&this.phase<3){this.poise=0;this.mode='stagger';this.timer=2.2;this.anim=0;this.shield=false;this.hazards=this.hazards.filter(h=>h.age>=0&&h.kind!=='grasp');this.g.fx('heavy');this.g.shake=.25;this.dust(this.x-40);this.dust(this.x+40)}
 }
 // the body's own frame: x grows toward its back; world x of a local x
 world(lx){return this.x+(this.face>0?-lx:lx)}
 local(wx){return (wx-this.x)*(this.face>0?-1:1)}
 // the pose each part is easing toward, from what the guardian is doing now
 aim(){
  const m=this.mode,t=this.t,k=clamp(this.anim/Math.max(.2,this.warnTime),0,1),e=ease(k),step=Math.floor(t*6)/6
  const bob=Math.round(Math.sin(step*2.2)*2),bl=Math.round(Math.sin(step*2.2+1.3)*2),br=Math.round(Math.sin(step*2.2+2.6)*2)
  const P={b:[0,bob],head:[0,bob],L:[REST.L[0],REST.L[1]+bl,0],R:[REST.R[0],REST.R[1]+br,0],eye:.55,rate:10}
  const both=(l,r,fist=1)=>{P.L=[l[0],l[1],fist];P.R=[r[0],r[1],fist]}
  if(m==='peace'){P.b=[0,12];P.head=[0,13+Math.round(Math.sin(step*.9))];both([-58,-AH],[56,-AH],0);P.eye=.35;P.rate=3}
  else if(m==='stagger'||(m==='recover'&&this.phase===3)){const j=m==='stagger'&&this.timer>1.6?Math.round(Math.sin(t*40)*2):0;P.b=[j,14];P.head=[j,18];both([-60,-AH],[58,-AH],0);P.eye=m==='stagger'?(Math.floor(t*12)%3?.15:.6):.3;P.rate=m==='stagger'&&this.anim<.3?22:8}
  else if(m==='roar'){const s=this.anim<.25?ease(this.anim/.25):1;P.b=[0,-6*s];P.head=[0,-12*s];both([-78,-86],[78,-86],0);P.eye=1;P.rate=16}
  else if(m==='guard'){P.b=[2,4];P.head=[2,6];P.L=[-12,-62,1];P.R=[12,-68,1];P.eye=.7;P.rate=14}
  else if(m==='warn'){P.eye=.6+.4*e;P.rate=7+6*e
   if(this.move==='strike'){P.b=[3,bob];P.L=[-40,-80-14*e,1]}
   else if(this.move==='pursuit'){both([-30,-92-8*e],[30,-92-8*e])}
   else if(this.move==='slam'){P.b=[2,-4*e];P.head=[2,-6*e];both([-26,-120-10*e],[24,-124-10*e])}
   else if(this.move==='sweep'){P.b=[-4*e,4*e];P.head=[-5*e,5*e];P.L=[-14,-18,0]}
   else if(this.move==='burst'){both([-76,-66],[76,-66],0);P.b=[3*e,0]}
   else if(this.move==='seeds'){P.b=[0,-8*e];P.head=[0,-10*e];both([-40,-118],[40,-118],0)}
   else if(this.move==='grasp')P.b=[2,bob]}
  else if(m==='attack'){P.eye=1;P.rate=30
   if(this.move==='strike'){P.b=[-4,4];P.head=[-5,6];P.L=[-48,6,1]}
   else if(this.move==='pursuit'){P.b=[0,6];P.head=[0,8];both([-36,8],[36,8])}
   else if(this.move==='slam'){P.b=[-4,5];P.head=[-5,8];both([-54,-AH],[-20,-AH])}
   else if(this.move==='burst'){P.b=[4,0];P.head=[6,0];both([-70,-74],[70,-74],0)}
   else if(this.move==='seeds'){P.b=[0,2];both([-7,-116],[7,-116],0)}}
  else if(m==='recover'){P.eye=.45;P.rate=5}
  else if(m==='approach'){P.b[0]=-2;P.head[0]=-3}
  // hands that have left the body go where their attack is
  for(const h of this.hazards){
   if(h.kind==='sweep'){P.L=[this.local(h.x),h.back?-AH-36:-AH,0];P.rate=Math.max(P.rate,26)}
   if(h.kind==='grasp'){const lx=this.local(h.x),y=h.age<0?-112+bob:h.age<.07?-112+(112-AH)*ease(h.age/.07):-AH;P[h.hand]=[lx,y,h.age<0?0:1];P.rate=Math.max(P.rate,h.age<0?12:40)}
  }
  return P
 }
 tick(dt){
  const g=this.g,p=g.p
  this.t+=dt;this.anim+=dt;this.hurt=Math.max(0,this.hurt-dt);this.ring=Math.max(0,this.ring-dt);for(const k in this.handHurt)this.handHurt[k]=Math.max(0,this.handHurt[k]-dt)
  for(const q of this.parts){q.age+=dt;q.vy+=q.grav*dt;q.x+=(q.vx+(q.leaf!==undefined?Math.sin(this.t*3+q.leaf)*14:0))*dt;q.y+=q.vy*dt;if(q.y>this.y-1&&q.grav){q.y=this.y-1;q.vy*=-.25;q.vx*=.5}}
  this.parts=this.parts.filter(q=>q.age<q.life)
  for(const b of this.breaks)b.t+=dt;this.breaks=this.breaks.filter(b=>b.t<.8)
  // every part eases toward its pose: fast for a blow, slow for a settle
  const P=this.aim(),a=1-Math.exp(-dt*P.rate);for(const key of ['b','head','L','R']){const r=this.rig[key];r[0]+=(P[key][0]-r[0])*a;r[1]+=(P[key][1]-r[1])*a;if(P[key].length>2)r[2]=P[key][2]}this.rig.eye+=(P.eye-this.rig.eye)*Math.min(1,dt*8)
  if(this.mode==='peace'||g.s.flags.ii_liberated)return
  this.timer-=dt;this.poise=Math.max(0,this.poise-dt*(this.mode==='stagger'?0:6))
  // the living roots feed it: sap runs along the floor to its body, and a cut root grows back if the other still stands
  if(this.phase===2){for(const r of this.roots){if(r.live)continue;r.regrow=(r.regrow||0)+dt;if(r.regrow>18&&this.roots.some(o=>o.live)){r.live=true;r.regrow=0;g.fx('root-creak');this.dust(r.x)}}
   if(this.roots.some(r=>r.live))this.hp=Math.min(this.max*.65,this.hp+dt*6*this.roots.filter(r=>r.live).length/2*2)}
  if(this.mode==='roar'){if(this.timer<=0){this.mode='approach';this.timer=.6}}
  else if(this.mode==='approach'){
   const dx=p.x-this.x;this.face=Math.sign(dx)||-1
   if(Math.abs(dx)>53){const step=Math.min(Math.abs(dx)-53,dt*(this.phase===1?53:65));this.x+=Math.sign(dx)*step;this.walked+=step}
   if(this.timer<=0&&(Math.abs(dx)<100||this.timer<-2))this.beginMove()
  }else if(this.mode==='warn'&&this.timer<=0){
   this.mode='attack';this.timer=this.move==='grasp'?Math.max(.38,...this.hazards.filter(h=>h.kind==='grasp').map(h=>h.life-h.age)):.38;this.anim=0
   if(this.move==='slam'){g.shake=.3;const at=this.world(-35);this.hazards.push({kind:'slam',x:at,age:0,life:.32});for(const v of [-1,1])this.hazards.push({kind:'wave',x:at+v*20,v:v*(this.phase===1?190:230),age:0,life:1.6});g.fx('slam');this.dust(at-14);this.dust(at+14);this.chips(at,this.y-4,10,STONE,{up:120,spread:80})
    if(this.phase>1)for(let i=0;i<3;i++)this.hazards.push({kind:'rock',x:clamp(p.x+(i-1)*70+(Math.random()-.5)*30,20,g.level.width-20),age:-(.5+i*.2),life:.5,fall:0})}
   if(this.move==='strike'||this.move==='pursuit'){g.fx('thud');g.shake=.15;this.chips(this.world(-48),this.y-2,8,STONE,{up:90,spread:50})}
   if(this.move==='sweep'){this.hazards.push({kind:'sweep',x:this.world(-20),v:this.face*190,age:0,life:2.4});g.fx('whoosh')}
   if(this.move==='burst'){for(const [i,height] of [8,32,56].entries())this.hazards.push({kind:'thorn',x:this.world(-25),v:this.face*(105+i*16),height,age:0,life:1.65});g.fx('slash')}
   if(this.move==='seeds'){this.leaves(10);g.fx('slam');g.shake=.2}
  }else if((this.mode==='attack'||this.mode==='guard')&&this.timer<=0){this.mode='recover';this.timer=this.phase===3?2.35:1.35;this.shield=false;this.anim=0}
  else if(this.mode==='recover'&&this.timer<=0){this.mode='approach';this.timer=1}
  else if(this.mode==='stagger'&&this.timer<=0){this.mode='approach';this.timer=.8}
  for(const h of this.hazards){const was=h.age;h.age+=dt
   if(h.kind==='grasp'&&h.age<-h.lock){const d=p.x-h.x;h.x+=Math.sign(d)*Math.min(Math.abs(d),dt*(this.phase===1?150:175))}
   if(h.age<0){if(h.kind==='root'&&Math.random()<dt*14)this.chips(h.x+(Math.random()-.5)*20,this.y-1,1,['#6e5c46','#8d7a60'],{up:50,spread:20,life:.4});continue}
   if(was<0){if(h.kind==='root'){g.fx('root-split');this.chips(h.x,this.y-6,10,[...BARK.slice(1,4),'#8d7a60'],{up:150,spread:60})}if(h.kind==='seed'||h.kind==='rock'){g.fx('thud');this.chips(h.x,this.y-3,h.kind==='seed'?8:6,h.kind==='seed'?[SAP,MOSS[2],BARK[3]]:['#6f6a60','#8f887a'],{up:110,spread:70})}
    if(h.kind==='grasp'){g.fx('slam');g.shake=.22;this.dust(h.x-10);this.dust(h.x+10);this.chips(h.x,this.y-4,10,STONE,{up:120,spread:70})}}
   if(h.kind==='sweep'){h.x+=h.v*dt
    // the sweeping hand runs out along the floor, then rises and comes home over Najwa's head
    if(!h.back&&h.age>.62){h.back=true;h.hit=true;h.v=-h.v*1.25}
    if(h.back&&Math.sign(h.v)*(this.x-h.x)<8)h.age=h.life}
   if(h.hit)continue;if(h.kind!=='sweep')h.x+=(h.v||0)*dt
   if(h.kind==='wave'&&Math.random()<dt*30)this.chips(h.x,this.y-2,1,['#8d7a60','#6e5c46'],{up:60,spread:15,life:.35})
   if(h.kind==='grasp'&&h.age>.14)continue
   const radius=h.kind==='slam'?64:h.kind==='root'?16:h.kind==='seed'?18:h.kind==='rock'?11:h.kind==='wave'?9:h.kind==='grasp'?17:13
   const altitude=this.y-p.y,inAir=h.kind==='thorn'?Math.abs(altitude+15-h.height)<17:altitude<(h.kind==='root'?28:h.kind==='wave'?13:h.kind==='rock'||h.kind==='grasp'?60:16)
   if(Math.abs(h.x-p.x)<radius&&inAir&&(h.kind!=='seed'||h.age<.35)){g.damage(h.kind==='slam'?18:h.kind==='wave'?13:h.kind==='grasp'?16:h.kind==='rock'?9:11,Math.sign(p.x-h.x)||1);h.hit=true}
  }
  this.hazards=this.hazards.filter(h=>h.age<h.life&&!(h.kind==='wave'&&(h.x<0||h.x>g.level.width)))
  if(g.ui.screen)return
  if(p.striking){
   const heavy=p.action==='heavy',power=(heavy?35.2:16)*(g.s.equipped==='Ancient Iron Sword'?1.25:1)
   if(heavy)for(const [i,r] of this.roots.entries())if(r.live&&hits(p,r.x,74)&&!p.hit.has('root'+i)){r.live=false;r.regrow=0;g.fx('root-split');p.hit.add('root'+i);g.impact(r.x,this.y-20);this.chips(r.x,this.y-30,18,[...BARK,SAP],{up:160,spread:90});g.shake=.2}
   // a hand stuck in the floor can be struck: the blow runs up the arm into the body
   for(const h of this.hazards)if(h.kind==='grasp'&&h.age>.1&&hits(p,h.x,heavy?60:40)&&Math.abs(this.y-p.y)<40&&!p.hit.has('hand'+h.hand)){p.hit.add('hand'+h.hand);g.impact(h.x,this.y-22);this.handHurt[h.hand]=.12
    if(this.phase===3){this.ring=.25;g.fx('block')}else{this.wound(power*.75,heavy);this.poise+=heavy?10:6;g.fx('stone-hit');this.chips(h.x,this.y-26,6,STONE,{up:90,spread:60})}}
   if(hits(p,this.x,heavy?76:50)&&Math.abs(this.y-p.y)<60&&!p.hit.has('king')&&this.mode!=='roar'){
    p.hit.add('king');g.impact(this.x,this.y-62)
    if(this.phase===3){
     if(heavy&&this.mode==='recover'){this.bindings--;g.fx('binding-break');g.freeze=.14;g.shake=.35;this.hurt=.2;this.breaks.push({k:this.bindings,t:0});this.chips(this.x,this.y-70,16,['#ffe9a8',SAP,'#c8a568','#e8c070'],{up:140,spread:110});this.hp=this.max*.2*this.bindings/3;this.timer=.2;if(!this.bindings){this.mode='peace';this.hazards=[];this.leaves(16);g.forest.freeKing();return}}
     else{this.ring=.25;g.fx('block');this.chips(this.x+this.face*-6,this.y-70,4,['#fff2c0','#e6c78e'],{up:80,spread:80,life:.3})}
    }else if(this.shield&&!heavy){this.ring=.3;g.fx('block');this.hp-=2;this.chips(this.x+this.face*-20,this.y-62,5,['#fff2c0','#c8a568'],{up:90,spread:90,life:.3})}
    else{if(heavy&&this.shield){this.shield=false;this.mode='stagger';this.timer=2.2;this.anim=0;this.poise=0;g.fx('root-split');g.shake=.3;this.chips(this.x+this.face*-25,this.y-62,22,[...BARK,...STONE],{up:170,spread:120})}
     this.wound(power*(this.mode==='stagger'?1.5:1),heavy)
    }
   }
  }
  if(this.phase===1&&this.hp<=this.max*.65){this.phase=2;this.hp=this.max*.65;this.roots=[{x:350,live:true},{x:1070,live:true}];this.roar();for(const r of this.roots)this.dust(r.x);g.forest.say('regrow')}
  if(this.phase===2&&this.hp<=this.max*.2){this.hp=this.max*.2;if(this.roots.every(r=>!r.live)){this.phase=3;this.roar();g.forest.say('binding')}}
 }
 roar(){this.mode='roar';this.timer=1.4;this.anim=0;this.shield=false;this.poise=0;this.hazards=[];this.g.shake=.5;this.g.fx('boss');this.leaves(18);this.dust(this.x-30);this.dust(this.x+30)}
 // one baked part at a local position (its top-left), with the hit flash when struck
 part(c,name,x,y,flash){const b=bake();if(!b)return;c.drawImage(flash?b[name].lit:b[name].out,Math.round(x)-PAD,Math.round(y)-PAD)}
 // sprouts on the shoulders and the head: two-leaf shoots that sway; more of them once the guardian is at peace
 sprouts(c,list,t){const step=Math.floor(t*4)/4
  for(const [i,[x,y]] of list.entries()){const w=Math.round(Math.sin(step*1.6+i*2))
   c.fillStyle='#120d0b';c.fillRect(x-3+w,y-5,7,4);c.fillRect(x-1,y-3,3,4)
   c.fillStyle=MOSS[1];c.fillRect(x,y-2,1,3);c.fillStyle=MOSS[2];c.fillRect(x-2+w,y-4,2,2);c.fillRect(x+1+w,y-5,2,2);c.fillStyle=MOSS[3];c.fillRect(x-2+w,y-4,1,1);c.fillRect(x+2+w,y-5,1,1)}}
 draw(c,t){
  const g=this.g,peaceful=this.mode==='peace',y=this.y,R=this.rig,flash=this.hurt>0&&Math.floor(this.hurt*30)%2===0
  // the sap the living roots send along the floor to its body
  if(this.phase===2&&!peaceful)for(const r of this.roots)if(r.live){const from=Math.min(r.x,this.x),to=Math.max(r.x,this.x);for(let x=from;x<to;x+=3){const u=((x-r.x)/(this.x-r.x)+10)%1,pulse=((u-t*.6)%.25+.25)%.25<.04;c.fillStyle=pulse?SAP:'#7a5a2a';c.fillRect(Math.round(x),y-1,2,1)}}
  // ground cracks that glow before a root breaks through, the shadow of what is about to fall or grasp
  for(const h of this.hazards){
   if(h.kind==='root'&&h.age<0){const k=clamp(1+h.age/1.0,0,1),w=Math.round(6+16*k),blink=h.age>-.25&&Math.floor(t*20)%2;c.fillStyle=blink?'#ffe2a0':'#e78159';for(let i=-w;i<=w;i+=2){const j=Math.round(Math.sin(i*1.7+h.x)*1.5);c.fillRect(Math.round(h.x+i),y-2+j,2,1)}c.fillStyle='#2a1d14';c.fillRect(Math.round(h.x)-w,y-1,w*2,1)}
   if((h.kind==='seed'||h.kind==='rock')&&h.age<0){const k=clamp(1+h.age/1.1,0,1),w=Math.round(4+10*k);c.fillStyle=`rgba(10,6,4,${.25+.35*k})`;c.fillRect(Math.round(h.x)-w,y-2,w*2,3);if(h.kind==='seed'&&h.age>-.3&&Math.floor(t*16)%2){c.fillStyle='#e78159';c.fillRect(Math.round(h.x)-1,y-8,2,4)}}
   if(h.kind==='grasp'&&h.age<.1){const locked=h.age>=-h.lock,k=clamp(1+h.age/1.2,0,1),w=Math.round(8+10*k);c.fillStyle=`rgba(10,6,4,${.3+.4*k})`;c.fillRect(Math.round(h.x)-w,y-2,w*2,3)
    if(locked){c.fillStyle=Math.floor(t*20)%2?'#ffe2a0':'#e78159';for(const s of [-1,1]){c.fillRect(Math.round(h.x+s*(w+3))-1,y-3,2,2);c.fillRect(Math.round(h.x+s*(w+1))-(s>0?0:2),y-1,2,1)}}}
  }
  // its shadow on the floor: tighter as it sinks, wider as it rises
  const sw=Math.round(40-R.b[1]*.6);c.fillStyle='rgba(8,6,4,.42)';c.fillRect(Math.round(this.x)-sw,y-2,sw*2,4);c.fillRect(Math.round(this.x)-sw+10,y-3,sw*2-20,1)
  c.save();c.translate(Math.round(this.x),y);c.scale(this.face>0?-1:1,1)
  const bx=Math.round(R.b[0]),by=Math.round(R.b[1]),hx=Math.round(R.head[0]),hy=Math.round(R.head[1])
  // the hands behind come first when it crosses its arms; the body; the head; then the hands that are in front
  const arm=(key)=>{const [ax,ay]=R[key],img=key==='L'?'armL':'armR',hurt=this.handHurt[key]>0&&Math.floor(this.handHurt[key]*30)%2===0,[,,w,h]=RECT[img]
   // a hand driven into the floor is hidden below it
   if(ay>-AH){c.save();c.beginPath();c.rect(-900,-400,1800,400);c.clip();this.part(c,img,ax-w,ay-h,flash||hurt);c.restore()}else this.part(c,img,ax-w,ay-h,flash||hurt)
   if(ay>-AH-2&&this.mode==='attack'&&['strike','pursuit'].includes(this.move)){c.fillStyle='#2a1d14';c.fillRect(Math.round(ax)-18,-2,36,2)}}
  if(this.mode==='guard')arm('R')
  this.part(c,'body',FX+bx+RECT.body[4]*SCALE,FY+by+RECT.body[5]*SCALE,flash)
  // the seam and the eye: cold light that brightens as a blow gathers, flickers when it reels, and calms at peace
  const eye=clamp(R.eye,0,1),blink=this.mode==='warn'&&this.timer<.25&&Math.floor(t*24)%2,px=(x)=>FX+bx+x*SCALE,py=(y)=>FY+by+y*SCALE
  for(const [i,[sx,sy]] of SEAM.entries()){const run=Math.floor(i/3-t*5)%4===0;c.fillStyle=peaceful?'#8fe0b8':EYE[blink||eye>.8||run?2:1];c.fillRect(px(sx),py(sy),2,2)}
  const [ex,ey]=EYE_AT;c.fillStyle=peaceful?'rgba(140,230,180,.3)':`rgba(120,236,250,${.18+.4*eye})`;c.fillRect(px(ex)-5,py(ey)-4,12,10);c.fillRect(px(ex)-3,py(ey)-6,8,14)
  c.fillStyle=peaceful?'#bff0d4':EYE[blink?3:eye>.7?3:2];c.fillRect(px(ex)-1,py(ey)-1,4,4);c.fillStyle=EYE[3];c.fillRect(px(ex),py(ey),2,2)
  if(eye>.85&&!peaceful){c.fillStyle='rgba(191,248,255,.5)';c.fillRect(px(ex)-8,py(ey)+1,18,1);c.fillRect(px(ex)+1,py(ey)-8,1,18)}
  if(peaceful)this.sprouts(c,[[-50,-128+by],[-24,-120+by],[30,-122+by],[52,-128+by]],t)
  if(this.mode!=='guard')arm('R');arm('L');if(this.mode==='guard')arm('L')
  if(this.shield){c.globalAlpha=.85;drawRoots(c,-30,0,96,t);drawRoots(c,-16,0,74,t+1);c.globalAlpha=1}
  // the royal bindings: three bands of amber light round the chest; each shatters to Crescent Break
  if(this.phase===3&&!peaceful){const cy=-100+by,open=this.mode==='recover'
   for(let i=0;i<3;i++){const alive=i<this.bindings,bt=this.breaks.find(b=>b.k===i);if(!alive&&!bt)continue;const yy=cy+i*12,glow=open?(Math.floor(t*10+i)%2?'#fff0a1':'#ffd27a'):'#c0603a'
    if(bt){c.fillStyle=`rgba(255,240,180,${1-bt.t/.8})`;for(let k=0;k<6;k++)c.fillRect(bx-30+k*12+Math.round((k-2.5)*bt.t*30),yy+Math.round(bt.t*bt.t*60*(k%2?1:.6)),4,2);continue}
    const half=30-i*5;c.fillStyle='#120d0b';c.fillRect(bx-half-1,yy-1,half*2+2,4)
    for(let x=-half;x<=half;x+=2){const w=Math.round(Math.sin((x+t*30*(i%2?1:-1))*.4)*1);c.fillStyle=(x/2+i)%3===0?'#3a1c12':glow;c.fillRect(bx+x,yy+w,2,2)}}}
  if(this.ring>0){c.globalAlpha=this.ring/.3;c.fillStyle='#fff2c0';c.fillRect(-40,-90,3,24);c.fillRect(-46,-80,3,10);c.globalAlpha=1}
  c.restore()
  for(const r of this.roots){drawRoots(c,r.x,y,r.live?52:8,t,r.live)
   if(r.live){c.fillStyle=Math.floor(t*4)%2?SAP:'#d9a24a';c.fillRect(r.x-1,y-30,2,6);c.fillRect(r.x-6,y-18,2,4);c.fillRect(r.x+5,y-22,2,4)}
   else if(r.regrow>12){c.fillStyle=Math.floor(t*8)%2?'#9dac72':MOSS[1];c.fillRect(r.x-2,y-6-Math.round((r.regrow-12)*2),4,Math.round((r.regrow-12)*2)+5)}}
  // a hand stuck in the floor invites the blade
  c.font='9px Pixel';c.textAlign='center'
  for(const h of this.hazards)if(h.kind==='grasp'&&h.age>.1&&this.phase<3){c.fillStyle='#1d1c17cc';const label=g.language.enabled?'Pukul tangannya!':'Strike the hand!',w=c.measureText(label).width;c.fillRect(Math.round(h.x-w/2-4),y-66,Math.round(w+8),12);c.fillStyle=Math.floor(t*6)%2?'#fff0a1':'#e6c78e';c.fillText(label,h.x,y-57)}
  // poise: a thin bar under its name that fills as blows land; full, it sinks
  const top=y-152+Math.min(0,Math.round(R.L[1]+90),Math.round(R.R[1]+90))
  if(!peaceful&&this.phase<3&&this.poise>0){const cap=this.phase===1?90:110,w=40;c.fillStyle='#1a1712cc';c.fillRect(Math.round(this.x)-w/2-1,top+8,w+2,4);c.fillStyle='#e6c78e';c.fillRect(Math.round(this.x)-w/2,top+9,Math.round(w*this.poise/cap),2)}
  if(['warn','guard','recover','stagger'].includes(this.mode)){
   const label=this.mode==='stagger'?(g.language.enabled?'Goyah!':'Staggered!'):this.mode==='recover'?(g.language.enabled?'Celah':'Exposed'):names[this.move][+g.language.enabled]
   c.font='11px Pixel';c.textAlign='center';const width=c.measureText(label).width;c.fillStyle='#1d1c17ee';c.fillRect(Math.round(this.x-width/2-6),top-15,Math.round(width+12),15);c.fillStyle=this.mode==='stagger'||this.mode==='recover'?'#fff0a1':this.mode==='guard'?'#cfe0a0':'#f0b08b';c.fillRect(Math.round(this.x-width/2-6),top-1,Math.round(width+12),1);c.fillStyle='#f0d89b';c.fillText(label,this.x,top-4)
   if(this.mode==='guard'){c.font='9px Pixel';c.fillStyle=Math.floor(t*4)%2?'#fff0a1':'#c8a568';c.fillText(g.language.enabled?'Tebas sabit · L':'Crescent Break · L',this.x,top+22)}
   if(this.mode==='warn'&&['slam','sweep','burst'].includes(this.move)){const reach=this.move==='slam'?84:this.move==='sweep'?118:115,x=this.x+(this.face<0?-reach:0),k=clamp(this.anim/(this.warnTime),0,1);c.fillStyle=`rgba(220,120,90,${.25+.35*k})`;c.fillRect(Math.round(x),y-4,reach,3);c.fillStyle='#ffd49d';c.fillRect(Math.round(this.face<0?this.x-reach*k:this.x+reach*k)-1,y-5,2,5)}
  }
  for(const h of this.hazards){
   if(h.kind==='root'){if(h.age>=0){const k=h.age<.08?ease(h.age/.08):h.age>h.life-.12?1-ease((h.age-(h.life-.12))/.12):1;drawRoots(c,h.x,y,34*k,t)}}
   else if(h.kind==='slam'){const k=h.age/h.life;c.strokeStyle=`rgba(232,200,150,${1-k})`;c.lineWidth=2;c.beginPath();c.ellipse(Math.round(h.x),y-1,20+50*k,4+3*k,0,0,Math.PI*2);c.stroke();c.lineWidth=1}
   else if(h.kind==='wave'){const x=Math.round(h.x),d=Math.sign(h.v);c.fillStyle='#120d0b';c.fillRect(d>0?x-12:x-1,y-11,14,11);for(let i=0;i<6;i++){const hh=[3,7,10,8,5,2][i];c.fillStyle=i===2?'#d8c098':'#8d7a60';c.fillRect(x-d*i*2,y-hh,2,hh)}c.fillStyle='#5a4a38';c.fillRect(d>0?x-14:x,y-2,14,2)}
   else if(h.kind==='sweep'&&!h.back){const x=Math.round(h.x),d=Math.sign(h.v);for(let i=1;i<6;i++){c.fillStyle=`rgba(216,192,152,${.5-i*.08})`;c.fillRect(x-d*(10+i*5),y-14+i,4,1)}c.fillStyle='#8d7a60';c.fillRect(x-d*8-2,y-3,6,2)}
   else if(h.kind==='thorn'){const x=Math.round(h.x),yy=Math.round(y-(h.height||7)),d=Math.sign(h.v),spin=Math.floor(t*24)%2;c.fillStyle='rgba(212,186,134,.35)';c.fillRect(x-d*14,yy,12,1);c.fillStyle='#120d0b';c.fillRect(x-6,yy-2,12,5);c.fillStyle='#d4ba86';c.fillRect(x-5,yy-1,10,3);c.fillStyle='#6e5034';c.fillRect(x-2,yy-(spin?4:1),4,spin?8:2);c.fillStyle='#fff0c0';c.fillRect(x+d*4,yy,2,1)}
   else if(h.kind==='seed'||h.kind==='rock'){
    if(h.age<0){const k=clamp(1+h.age/.55,0,1);if(k>0){const yy=Math.round(y-260*(1-k*k));c.fillStyle='#120d0b';c.fillRect(Math.round(h.x)-4,yy-5,8,10);c.fillStyle=h.kind==='seed'?'#8a6a2a':'#6f6a60';c.fillRect(Math.round(h.x)-3,yy-4,6,8);c.fillStyle=h.kind==='seed'?SAP:'#9f988a';c.fillRect(Math.round(h.x)-1,yy-3,2,2)}}
    else if(h.kind==='seed'&&h.age<.35){c.fillStyle=`rgba(255,210,122,${.7-h.age*2})`;for(let i=-3;i<=3;i++)c.fillRect(Math.round(h.x)+i*5,y-2-Math.round((3-Math.abs(i))*4*(1-h.age/.35)),2,3)}}
  }
  for(const q of this.parts){c.fillStyle=q.color;c.globalAlpha=Math.min(1,(q.life-q.age)*3);c.fillRect(Math.round(q.x),Math.round(q.y),q.s,q.leaf!==undefined?1:q.s)}c.globalAlpha=1
 }
}
