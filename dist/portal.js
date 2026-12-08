// The rift on the forest path beyond the Heartwood gate, and the fall out of it into Heartwood.
// Art: tools/pixelcore/portal (22 cells of 96×96, five a row; opening 0–7, a seamless loop 8–15, closing 16–21; the
// rift's centre sits at (48,50) of a cell). `PathRift` is the `rift` ride on heartwoodPath: they walk in, stop and talk,
// the ground growls, the rift tears open, it drags them in, a white flash, Heartwood. `Drop` is the `drop` ride on
// their first arrival in Heartwood: a rift opens above the floor, throws them out and closes.
const load=src=>{const i=typeof Image==='undefined'?{}:new Image();if(i.src!==undefined)i.src=src;return i}
const sheet=load(new URL('./assets/props/portal.png',import.meta.url))
const ready=i=>i.complete&&i.naturalWidth>0
const ease=k=>k<.5?2*k*k:1-(-2*k+2)**2/2
export const RIFT={x:452,lift:42}
// The rift's dark heart sits under its light, so the trees behind it disappear into it.
export function drawRift(c,x,y,frame,core=1){
 x=Math.round(x);y=Math.round(y)
 if(core>0){c.save();c.translate(x,y);c.scale(1,1.8);const g=c.createRadialGradient(0,0,1,0,0,20);g.addColorStop(0,`rgba(4,10,14,${.96*core})`);g.addColorStop(.75,`rgba(8,26,30,${.85*core})`);g.addColorStop(1,'rgba(8,26,30,0)')
  c.fillStyle=g;c.beginPath();c.arc(0,0,20*Math.min(1,core*1.4),0,Math.PI*2);c.fill();c.restore()}
 if(!ready(sheet))return;const f=Math.max(0,Math.min(21,frame|0));c.drawImage(sheet,(f%5)*96,Math.floor(f/5)*96,96,96,x-48,y-50,96,96)
}
// Wind-borne leaves and motes, streaming and spiralling into the rift's mouth.
class Stream{
 constructor(){this.list=[];this.seed=7}
 rnd(){this.seed=(this.seed*16807)%2147483647;return this.seed/2147483647}
 spawn(x,y,n,reach=220){for(let i=0;i<n;i++){const a=this.rnd()*Math.PI*2,r=reach*(.45+this.rnd()*.55);this.list.push({x:x+Math.cos(a)*r,y:y+Math.sin(a)*r*.55,a,r,life:1,leaf:this.rnd()<.4,hue:this.rnd()})}}
 tick(dt,x,y,pull=1){for(const m of this.list){m.r=Math.max(0,m.r-dt*(60+180*(1-m.r/240))*pull);m.a+=dt*(1.6+40/(m.r+12));m.x=x+Math.cos(m.a)*m.r;m.y=y+Math.sin(m.a)*m.r*.55;if(m.r<6)m.life=0}this.list=this.list.filter(m=>m.life>0)}
 draw(c){for(const m of this.list){c.fillStyle=m.leaf?(m.hue<.5?'#6f8f3c':'#a0873e'):(m.hue<.5?'#bff3e0':'#7fd6c4');const w=m.leaf?2:1;c.fillRect(Math.round(m.x),Math.round(m.y),w,1)}}
}
const walkTo=(a,to,v,dt)=>{const gap=to-a.x;a.x+=Math.sign(gap)*Math.min(Math.abs(gap),v*dt);a.face=Math.abs(gap)>1?Math.sign(gap):a.face;a.state=Math.abs(gap)>1?'walk':'idle';return Math.abs(gap)<=1}

// `HomeRift` is the same tear opening in the Heartwood Chamber once the seal breaks: it starts at `open` where they stand.
export class PathRift{
 constructor(f,done,{x=RIFT.x,lift=RIFT.lift,start='walk',talk='rift'}={}){this.f=f;this.g=f.g;this.done=done;this.phase=start;this.t=0;this.stream=new Stream();this.sounds=new Set();this.warp={};this.flash=0
  Object.assign(this,{x,lift,talk});const g=this.g;if(start==='walk'){g.p.x=-14;g.d.x=-50;g.p.face=g.d.face=1}else if(start==='open')this.once('open','portal-open')}
 once(key,name){if(!this.sounds.has(key)){this.sounds.add(key);this.g.fx(name)}}
 get y(){return this.g.level.ground-this.lift}
 tick(dt){
  const g=this.g,p=g.p,d=g.d,ph=this.phase;this.t+=dt;p.vx=d.vx=0
  this.stream.tick(dt,this.x,this.y,ph==='pull'?1.8:1);if(ph==='stare'&&Math.floor(g.time*8)!==Math.floor((g.time-dt)*8))this.stream.spawn(this.x,this.y,1,130)
  if(['open','stare','pull'].includes(ph)&&(this.hum=(this.hum??0)-dt)<=0){this.hum=1.3;g.fx('portal-hum')}
  if(g.cine.running){g.cine.tick(dt);p.state=d.state='idle';return}
  if(ph==='walk'){const a=walkTo(p,236,58,dt),b=walkTo(d,198,58,dt);if(a&&b){this.phase='talk';this.f.say('pathQuiet',()=>{this.phase='onward';this.t=0},{focus:236})}}
  else if(ph==='onward'){const a=walkTo(p,330,46,dt),b=walkTo(d,294,46,dt)
   if(this.t>.9){this.once('rumble','rumble');this.once('rustle','rustle');g.shake=Math.max(g.shake||0,.18)}
   if(a&&b&&this.t>1.6){this.phase='open';this.t=0;this.once('open','portal-open');g.shake=.3}}
  else if(ph==='open'){for(const a of [p,d])a.face=Math.sign(this.x-a.x)||1;p.state=d.state='idle';if(this.t<1)this.stream.spawn(this.x,this.y,1,140)
   if(this.t<.9)g.shake=Math.max(g.shake||0,.12)
   if(this.t>=1.5){this.phase='stare';this.f.say(this.talk,()=>{this.phase='pull';this.t=0;this.once('pull','portal-pull')},{focus:this.x})}}
  else if(ph==='pull'){
   // They lean away and try to walk back, but the ground slides them in; Najwa first, Daffa reaching after her.
   const k=Math.min(1,this.t/2.1),v=20+260*k*k;this.stream.spawn(this.x,this.y,3);g.shake=Math.max(g.shake||0,.1)
   for(const [a,who,lag] of [[p,'najwa',0],[d,'daffa',.35]]){if(this.warp[who]?.gone)continue
    const pull=Math.max(0,this.t-lag),side=Math.sign(this.x-a.x)||1;a.face=-side;a.state=pull<1.4?'walk':'jump';a.x+=side*Math.min(Math.abs(this.x-a.x),v*dt*(pull>0?1:.2))
    const near=Math.max(0,1-Math.abs(this.x-a.x)/70),lift=near*near
    this.warp[who]={sx:1-.85*lift,sy:1+.35*lift,dy:-lift*(g.level.ground-this.y),alpha:1-Math.max(0,(lift-.7)/.3)}
    if(Math.abs(this.x-a.x)<2){this.warp[who]={alpha:0,gone:true};this.once(who,'portal-enter')}}
   if(this.warp.najwa?.gone&&this.warp.daffa?.gone){this.phase='flash';this.t=0;this.once('flash','portal-flash');this.once('travel','portal-travel')}}
  else if(ph==='flash'){this.flash=Math.min(1,this.t/.45);if(this.t>=.7&&!this.left){this.left=true;this.done()}}
 }
 frame(){const ph=this.phase,t=this.t,time=this.g.time
  if(['walk','talk','onward'].includes(ph))return null
  if(ph==='open'&&t<.8)return Math.floor(t/.8*7.99)
  return 8+Math.floor(time*10)%8}
 draw(c){const f=this.frame();if(f===null)return;const open=this.phase==='open'?ease(Math.min(1,this.t/.8)):1;drawRift(c,this.x,this.y,f,open);this.stream.draw(c)}
 over(c){if(this.flash>0){c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(236,250,240,${this.flash})`;c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore()}}
}

// Heartwood, the first time: white light fading, a rift above the floor, both thrown out, the rift pinching shut.
// `BACK` is the way home: the same rift on the path beyond the gate throws them out toward the gate, on the left.
export const DROP={x:104,lift:72,najwa:156,daffa:118,face:1,talk:'fell',sound:'otherworld'}
export const BACK={x:RIFT.x,lift:58,najwa:392,daffa:424,face:-1,talk:'backOut',sound:null}
export class Drop{
 constructor(f,done,at=DROP){this.f=f;this.g=f.g;this.done=done;this.at=at;this.phase='glare';this.t=0;this.sounds=new Set();this.warp={najwa:{alpha:0},daffa:{alpha:0}};this.flash=1;this.stream=new Stream()
  const g=this.g;g.p.x=at.najwa;g.d.x=at.daffa}
 once(key,name){if(!this.sounds.has(key)){this.sounds.add(key);this.g.fx(name)}}
 get y(){return this.g.level.ground-this.at.lift}
 tick(dt){
  const g=this.g,p=g.p,d=g.d,ground=g.level.ground,A=this.at;this.t+=dt;p.vx=d.vx=0
  if(g.cine.running){g.cine.tick(dt);p.state=d.state='idle';return}
  if(this.phase==='glare'){this.flash=Math.max(0,1-this.t/.6);if(this.t>=.75){this.phase='spit';this.t=0;this.once('out','portal-out')}}
  else if(this.phase==='spit'){
   // Each is thrown out of the rift's mouth on an arc and lands; Daffa a beat later, and less gracefully.
   for(const [a,who,lag,to] of [[p,'najwa',.15,A.najwa],[d,'daffa',.5,A.daffa]]){const k=Math.min(1,Math.max(0,(this.t-lag)/.55))
    if(k<=0){this.warp[who]={alpha:0};continue}
    this.once('out'+who,'whoosh')
    a.x=A.x+(to-A.x)*k;a.y=this.y+(ground-this.y)*k*k-Math.sin(k*Math.PI)*22;a.face=Math.sign(to-A.x)||1;a.state=k<1?'jump':'idle'
    this.warp[who]=k<.25?{sx:.4+k*2.4,sy:1.2-k*.8,alpha:k*4}:{}
    if(k>=1&&!this.sounds.has('land'+who)){this.once('land'+who,who==='daffa'?'thud':'land');g.shake=Math.max(g.shake||0,who==='daffa'?.22:.12)}}
   if(this.t>=1.4){this.phase='close';this.t=0;this.once('close','portal-close');p.face=d.face=A.face}}
  else if(this.phase==='close'){if(this.t>=.75){this.phase='talk';if(A.sound)this.once('other',A.sound);this.f.say(A.talk,()=>{this.phase='end'},{focus:A.najwa})}}
  else if(this.phase==='end'&&!this.ended){this.ended=true;this.warp={};this.done()}
  this.stream.tick(dt,A.x,this.y,1)
 }
 draw(c){const ph=this.phase,t=this.t
  const x=this.at.x
  if(ph==='glare')drawRift(c,x,this.y,Math.min(7,Math.floor(t/.75*7.99)),ease(Math.min(1,t/.75)))
  else if(ph==='spit')drawRift(c,x,this.y,8+Math.floor(this.g.time*10)%8,1)
  else if(ph==='close'&&t<.6)drawRift(c,x,this.y,16+Math.floor(t/.6*5.99),1-t/.6)
 }
 over(c){if(this.flash>0){c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(236,250,240,${this.flash})`;c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore()}}
}
