// The root seal across the Heartwood gate in the Abandoned District. Art: tools/pixelcore/seal (lattice masked by the
// painting's own arch, the lock's light in 30 cells, Harun's key). Until `ii_unlock` the seal hangs in the arch; Najwa
// opens it with the key: the key rises into the lock and turns, the runes kindle, the stone cracks and bursts, and the
// woven roots burn away from the lock outward.
const load=src=>{const i=typeof Image==='undefined'?{}:new Image();if(i.src!==undefined)i.src=src;return i}
const sheet=load(new URL('./assets/props/heartwood-seal.png',import.meta.url))
const light=load(new URL('./assets/props/heartwood-seal-fx.png',import.meta.url))
export const SEAL={x:816,y:136,w:132,h:168,lockX:880,lockY:220,standX:846}
const ready=i=>i.complete&&i.naturalWidth>0
const ease=k=>k<.5?2*k*k:1-(-2*k+2)**2/2
function lockLight(c,frame,alpha=1){if(!ready(light))return;const f=Math.max(0,Math.min(29,frame|0));c.globalAlpha=alpha;c.drawImage(light,(f%7)*64,Math.floor(f/7)*64,64,64,SEAL.lockX-32,SEAL.lockY-32,64,64);c.globalAlpha=1}
// A soft green breath around the lock, added light only.
function halo(c,r,a){const g=c.createRadialGradient(SEAL.lockX,SEAL.lockY,2,SEAL.lockX,SEAL.lockY,r);g.addColorStop(0,`rgba(190,240,170,${a})`);g.addColorStop(1,'rgba(60,140,80,0)')
 c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(SEAL.lockX-r,SEAL.lockY-r,r*2,r*2);c.restore()}
// The key turning in the lock is seen edge-on: its bow narrows as it turns.
export function drawKey(c,x,y,squash=1,alpha=1){if(!ready(sheet))return;c.save();c.globalAlpha=alpha;c.translate(Math.round(x),Math.round(y));c.scale(1,Math.max(.25,squash));c.drawImage(sheet,134,0,26,12,-4,-6,26,12);c.restore()}
// The idle seal: roots and stone, the runes walking round, the lock breathing.
export function drawSeal(c,t,still){
 if(ready(sheet))c.drawImage(sheet,0,0,SEAL.w,SEAL.h,SEAL.x,SEAL.y,SEAL.w,SEAL.h)
 const pulse=still?.5:.5+.5*Math.sin(t*1.7);halo(c,30,.07+.06*pulse);lockLight(c,still?0:Math.floor(t*5)%8)
}
// Each lattice px burns away at its own moment: nearer the lock first, a little noise so the front is ragged.
let burn=null
function prepare(){
 if(burn||!ready(sheet)||typeof document==='undefined')return burn
 const cv=document.createElement('canvas');cv.width=SEAL.w;cv.height=SEAL.h;const x=cv.getContext('2d');x.drawImage(sheet,0,0,SEAL.w,SEAL.h,0,0,SEAL.w,SEAL.h)
 const src=x.getImageData(0,0,SEAL.w,SEAL.h),order=new Float32Array(SEAL.w*SEAL.h),lx=SEAL.lockX-SEAL.x,ly=SEAL.lockY-SEAL.y,far=Math.hypot(SEAL.w,SEAL.h)*.62
 for(let y=0;y<SEAL.h;y++)for(let i=0;i<SEAL.w;i++){const h=Math.sin(i*12.9898+y*78.233)*43758.5453;order[y*SEAL.w+i]=Math.min(1,Math.hypot(i-lx,y-ly)/far)*.86+(h-Math.floor(h))*.14}
 burn={cv,x,src,order,out:x.createImageData(SEAL.w,SEAL.h)};return burn
}
function drawBurning(c,p){
 const b=prepare();if(!b){return}
 const s=b.src.data,o=b.out.data,band=.07
 for(let k=0;k<b.order.length;k++){const j=k*4,a=s[j+3];if(!a){o[j+3]=0;continue}
  const d=b.order[k]-p
  if(d>band){o[j]=s[j];o[j+1]=s[j+1];o[j+2]=s[j+2];o[j+3]=a}
  else if(d>0){const e=1-d/band;o[j]=Math.min(255,s[j]+e*200);o[j+1]=Math.min(255,s[j+1]+e*230);o[j+2]=Math.min(255,s[j+2]+e*120);o[j+3]=a}
  else o[j+3]=0}
 b.x.putImageData(b.out,0,0);c.drawImage(b.cv,SEAL.x,SEAL.y)
}
// The whole opening, driven by forest.js as the `unseal` ride.
export class Unseal{
 constructor(g,done){this.g=g;this.done=done;this.t=0;this.phase='walk';this.motes=[];this.sounds=new Set()}
 once(key,name){if(!this.sounds.has(key)){this.sounds.add(key);this.g.fx(name)}}
 tick(dt){
  const g=this.g,p=g.p,d=g.d;this.t+=dt;p.vx=0;d.vx=0
  if(this.phase==='walk'){
   const step=(a,to,v)=>{const gap=to-a.x;a.x+=Math.sign(gap)*Math.min(Math.abs(gap),v*dt);a.face=Math.abs(gap)>1?Math.sign(gap):1;a.state=Math.abs(gap)>1?'walk':'idle';return Math.abs(gap)<=1}
   const a=step(p,SEAL.standX,84),b=step(d,SEAL.standX-36,84)
   if(a&&b){p.face=d.face=1;this.phase='key';this.t=0}
   return
  }
  p.state=d.state='idle';p.face=d.face=1
  if(this.phase==='key'){this.once('lift','pickup');if(this.t>.85)this.once('insert','key-insert');if(this.t>=1.1){this.phase='turn';this.t=0}}
  else if(this.phase==='turn'){if(this.t>.25)this.once('click','key-turn');if(this.t>.45)this.once('click2','gear-click');if(this.t>.8)this.once('creak','root-creak');if(this.t>.55)this.once('rune','rune');if(this.t>1.1)this.once('crack','locked');g.shake=Math.max(g.shake||0,this.t>1?.12:0);if(this.t>=1.5){this.phase='break';this.t=0;this.once('burst','binding-break');g.shake=.35}}
  else if(this.phase==='break'){this.once('roots','boss-dissolve');if(this.t>.3)this.once('ember','ember');if(this.t>.9)this.once('ember2','ember')
   const p0=Math.max(0,(this.t-.15)/1.5);if(p0<1)for(let n=0;n<3;n++){const a=Math.random()*Math.PI*2,r=Math.min(95,8+p0*95);this.motes.push({x:SEAL.lockX+Math.cos(a)*r*.62,y:SEAL.lockY+Math.sin(a)*r*.88,vy:-14-Math.random()*20,vx:(Math.random()-.5)*10,life:1})}
   if(this.t>=1.9){this.phase='after';this.t=0}}
  else if(this.phase==='after'&&this.t>=.6&&!this.ended){this.ended=true;this.done()}
  for(const m of this.motes){m.x+=m.vx*dt;m.y+=m.vy*dt;m.life-=dt*.8}this.motes=this.motes.filter(m=>m.life>0)
 }
 draw(c){
  const g=this.g,p=g.p,ph=this.phase,t=this.t
  if(ph==='walk'){drawSeal(c,g.time,g.config.reduced);return}
  if((ph==='key'||ph==='turn')&&ready(sheet))c.drawImage(sheet,0,0,SEAL.w,SEAL.h,SEAL.x,SEAL.y,SEAL.w,SEAL.h)
  if(ph==='key'){
   lockLight(c,Math.floor(g.time*5)%8);const k=ease(Math.min(1,t/1.1)),fromX=p.x+8,fromY=p.y-18
   const x=fromX+(SEAL.lockX-14-fromX)*k,y=fromY+(SEAL.lockY-fromY)*k-Math.sin(k*Math.PI)*18
   halo(c,14+10*k,.12*k);drawKey(c,x,y,0,1)
   if(Math.floor(t*10)%3===0){c.fillStyle='#fff6d6';c.fillRect(Math.round(x)-1,Math.round(y)-7,1,3);c.fillRect(Math.round(x)-2,Math.round(y)-6,3,1)}
  }else if(ph==='turn'){
   const k=Math.min(1,t/1.5);halo(c,26+16*k,.1+.18*k);lockLight(c,8+Math.floor(k*11.99))
   const turn=Math.min(1,Math.max(0,(t-.2)/.4));drawKey(c,SEAL.lockX-14+Math.round(Math.min(1,t/.2)*4),SEAL.lockY,Math.cos(turn*Math.PI/2),1-Math.max(0,(t-1)*2))
  }else if(ph==='break'){
   drawBurning(c,Math.max(0,(t-.15)/1.5));halo(c,60*(1-Math.min(1,t/1.6))+10,.32*(1-Math.min(1,t/1.2)))
   lockLight(c,20+Math.floor(Math.min(1,t/1.3)*9.99),1-Math.max(0,(t-1.3)/.5))
  }
  for(const m of this.motes){c.globalAlpha=Math.max(0,m.life);c.fillStyle=m.life>.6?'#f4f0b0':'#a8cc6a';c.fillRect(Math.round(m.x),Math.round(m.y),1,1)}c.globalAlpha=1
 }
}
