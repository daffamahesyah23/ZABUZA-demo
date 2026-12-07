// Perahu Getek: the bamboo raft on a guide rope across the Everwold river (CHAPTER_II_REVISION.md §7–8).
// The raft, jetty, landing, rope posts and every water effect are drawn here, apart from the painting.
import {plateImage} from './scenery.js'
// World layout of the crossing. `deck` is where feet stand on the raft at rest; `water` is its waterline.
// The far side (2026-12-07 painting): a plank stage runs from the water's edge up onto the flat right bank,
// and the braced pulley frame stands back on the dirt clearing, clear of the shore rocks.
export const RIVER={land:850,deck:300,water:304,jetty:[298,420],ramp:[258,298],near:414,far:912,ropeY:230,landY:292,landing:[784,876],shore:818,dock:744}
const px=(c,color,x,y,w=1,h=1)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2
// A deterministic set of glints sampled from the painting's own water pixels, so they never sit on land.
let glints=null,glintSource=null
function waterGlints(){
 const image=plateImage('ferrybank');if(!image||!image.naturalWidth)return null
 if(glintSource===image)return glints
 const w=image.naturalWidth,h=image.naturalHeight,canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
 const g=canvas.getContext('2d',{willReadFrequently:true});g.drawImage(image,0,0);const data=g.getImageData(0,0,w,h).data
 const water=(x,y)=>{const i=(y*w+x)*4,r=data[i],gr=data[i+1],b=data[i+2];return b>r+38&&b>gr+4&&y>238}
 let seed=7;const rand=()=>(seed=(seed*16807)%2147483647)/2147483647
 glints=[];for(let n=0;n<4000&&glints.length<170;n++){const x=Math.floor(rand()*w),y=238+Math.floor(rand()*(h-238));if(water(x,y)&&water(Math.min(w-1,x+4),y))glints.push({x,y,len:2+Math.floor(rand()*4),phase:rand()*6.28,rate:.6+rand()*1.1,tone:rand()<.3?'#f4fbff':'#b9dcef'})}
 glintSource=image;return glints
}
export function drawWater(c,cam,t,still){
 const list=waterGlints();if(!list)return
 for(const q of list){
  if(q.x<cam-8||q.x>cam+648)continue
  const k=still?.35:Math.max(0,Math.sin(t*q.rate+q.phase));if(k<.05)continue
  // Deeper water (lower on screen) carries longer, slower highlights.
  const drift=still?0:Math.sin(t*.5+q.phase)*1.5,depth=(q.y-238)/122
  c.globalAlpha=k*k*(.45+.35*depth);px(c,q.tone,q.x+drift,q.y,q.len+Math.round(depth*3),1)
 }
 c.globalAlpha=1
}
// The bamboo raft: lashed poles seen from the side, a short rail, a pole for pushing off and the
// pulley post whose wheel rides the guide rope. `x` is the raft's centre, `y` its waterline.
export function drawRaft(c,x,y,t,{moving=0,wheel=0}={}){
 const L=x-42,W=84
 // Hull: two layers of thick bamboo lashed side by side, seen from the side, sitting a little in the water.
 px(c,'#26301f',L+1,y+1,W-2,2)
 px(c,'#4f5b33',L,y-3,W,4);px(c,'#6b7a40',L,y-3,W,1);px(c,'#3c4627',L,y,W,1)
 px(c,'#5f6d3a',L+2,y-7,W-4,4);px(c,'#8e9d55',L+2,y-7,W-4,1);px(c,'#b5c172',L+5,y-7,W-26,1);px(c,'#4a5530',L+2,y-4,W-4,1)
 // Bamboo nodes, and the cut ends showing their hollow rings.
 for(let k=L+9;k<L+W-4;k+=11){px(c,'#c2c983',k,y-7,1,4);px(c,'#3c4627',k+1,y-6,1,3);px(c,'#a5b26a',k+5,y-3,1,3)}
 for(const dx of [0,W-3]){px(c,'#d6d39a',L+dx,y-6,3,3);px(c,'#5a6536',L+dx+1,y-5,1,1);px(c,'#d6d39a',L+dx+1,y-2,2,2)}
 // Rattan lashings over the two layers.
 for(const dx of [6,24,42,60,77]){px(c,'#6b4a2b',L+dx,y-8,2,9);px(c,'#a27848',L+dx,y-8,1,9)}
 // A low bamboo rail at the stern with a push pole resting along it.
 px(c,'#6d7c40',L+5,y-15,2,8);px(c,'#6d7c40',L+21,y-15,2,8);px(c,'#a6b36c',L+4,y-16,20,2)
 px(c,'#839150',L+3,y-10,46,1);px(c,'#c6cf8c',L+3,y-10,14,1);px(c,'#5c6a37',L+48,y-10,2,1)
 // A coil of spare rope and a water gourd on deck.
 px(c,'#7b6143',L+33,y-10,7,2);px(c,'#c3a06d',L+34,y-11,5,1);px(c,'#a36d3b',L+65,y-12,4,4);px(c,'#d39b5e',L+66,y-12,1,2);px(c,'#5d3d22',L+66,y-13,2,1)
 // Pulley post near the bow: its wheel runs on the guide rope overhead.
 const P=x+26;px(c,'#4d3622',P,RIVER.ropeY+ropeSag(P)+6,3,y-8-RIVER.ropeY-ropeSag(P)-6);px(c,'#8b6640',P,RIVER.ropeY+ropeSag(P)+6,1,y-14-RIVER.ropeY-ropeSag(P));px(c,'#4a3420',P-3,y-10,9,2)
 wheelAt(c,P+1,RIVER.ropeY+ropeSag(P)+3,wheel)
 // Wet light along the waterline.
 px(c,'#2d5a77',L-1,y+2,W+2,1);px(c,'#8fc1db',L+4,y+2,12,1);px(c,'#8fc1db',L+46,y+2,8,1)
 ripples(c,x,y,t,moving)
}
function wheelAt(c,x,y,turn){
 px(c,'#3a2c1f',x-4,y-4,9,9);px(c,'#a07a4b',x-3,y-3,7,7);px(c,'#3a2c1f',x-1,y-1,3,3)
 const a=turn,sx=Math.round(Math.cos(a)*3),sy=Math.round(Math.sin(a)*3);px(c,'#e0c08a',x+sx,y+sy,1,1);px(c,'#e0c08a',x-sx,y-sy,1,1)
}
// The rope sags slightly between its two posts.
function ropeSag(x){const k=(x-RIVER.near)/(RIVER.far-RIVER.near);return Math.round(Math.sin(Math.min(1,Math.max(0,k))*Math.PI)*9)}
export function drawRope(c){
 for(let x=RIVER.near;x<=RIVER.far;x++){const y=RIVER.ropeY+ropeSag(x);px(c,'#4d3a26',x,y,1,2);if(x%4===0)px(c,'#b08c5c',x,y,1,1)}
}
// Rings spread from the hull at rest; underway they stretch back into a wake.
function ripples(c,x,y,t,moving){
 for(let i=0;i<3;i++){
  const k=(t*.55+i/3)%1,spread=46+k*22,alpha=(1-k)*(moving?.8:.55)
  c.globalAlpha=alpha;px(c,'#d7eef8',x-spread,y+2+Math.round(k*2),5+Math.round(k*4),1);px(c,'#d7eef8',x+spread-6,y+2+Math.round(k*2),5+Math.round(k*4),1)
 }
 c.globalAlpha=1
}
// A wake: points dropped behind the stern while the raft moves, fading as they widen.
export class Trail{
 constructor(){this.points=[]}
 add(x,y){this.points.push({x,y,age:0})}
 tick(dt){for(const p of this.points)p.age+=dt;this.points=this.points.filter(p=>p.age<2.2)}
 draw(c){for(const p of this.points){const k=p.age/2.2,spread=3+k*16;c.globalAlpha=(1-k)*.6;px(c,'#e6f5fb',p.x-spread,p.y+3+k*3,3,1);px(c,'#e6f5fb',p.x+spread/2,p.y+4+k*3,2,1);px(c,'#9ccbe2',p.x-2,p.y+2,4,1)}c.globalAlpha=1}
}
// Posts that hold the rope: a winch post on the jetty and a heavier frame on the far landing.
export function drawPosts(c){
 const n=RIVER.near,f=RIVER.far,ground=RIVER.deck-3,top=RIVER.ropeY
 // Near side: one stout post with the rope's wheel, set at the jetty's end.
 px(c,'#3f2c1c',n-3,top-6,6,ground-top+6);px(c,'#7d5a37',n-2,top-6,2,ground-top+6);px(c,'#2f2116',n-6,top-9,12,4);px(c,'#9a7448',n-5,top-9,10,1)
 wheelAt(c,n,top-1,0)
 // Far side: a braced frame on a stone footing, sized to Najwa (about two and a half times her height).
 const base=RIVER.landY-1
 px(c,'#5f6258',f-14,base-7,34,8);for(let k=0;k<4;k++)px(c,k%2?'#878a7c':'#77796e',f-13+k*8,base-7,7,3);px(c,'#4b4d45',f-14,base-1,34,2)
 for(const dx of [-8,10]){px(c,'#3f2c1c',f+dx,top-14,5,base-top+7);px(c,'#7d5a37',f+dx+1,top-14,2,base-top+7)}
 px(c,'#2f2116',f-13,top-16,30,4);px(c,'#9a7448',f-12,top-16,28,1)
 for(let k=0;k<10;k++){px(c,'#5c4128',f-7+k,top-12+k,2,2);px(c,'#5c4128',f+13-k,top-12+k,2,2)}
 wheelAt(c,f+2,top-1,0)
}
// A low plank landing on the far shore where the raft ties up.
export function drawLanding(c){
 const [a,b]=RIVER.landing,y=RIVER.landY
 // Piles stand only where the stage is over the water; on the bank it rests on two sleepers.
 for(let x=a+4;x<RIVER.shore;x+=14){px(c,'#3c2c1e',x,y,4,14);px(c,'#6a4d31',x,y,1,14);px(c,'#a9d3e6',x-1,y+11,6,1)}
 for(const x of [RIVER.shore+12,b-10]){px(c,'#4a3626',x-4,y+3,10,3);px(c,'#2c2118',x-4,y+5,10,1)}
 // A mooring post with a rope loop at the water end.
 px(c,'#3c2c1e',a+1,y-9,4,12);px(c,'#7d5a37',a+2,y-9,1,12);px(c,'#b69468',a,y-6,6,2)
 px(c,'#3c2c1e',a,y,b-a,4);for(let x=a;x<b;x+=6){px(c,(x/6)%2?'#8f6c46':'#a17b51',x,y-1,5,4);px(c,'#c09668',x,y-1,5,1)}
}
// A short plank jetty on the near bank, standing on posts in the shallows. Its landward end runs down a
// plank ramp onto a stone footing set in the path, so the boards meet the ground.
export function drawJetty(c){
 const [a,b]=RIVER.jetty,y=RIVER.deck,[r0,r1]=RIVER.ramp,ground=312
 // Stone footing under the ramp's foot and where the deck begins.
 for(const [x,w,h] of [[r0-3,12,3],[r0+14,12,6]]){px(c,'#2c302c',x-1,ground-h+1,w+2,h);px(c,'#4f564f',x,ground-h+1,w,h-1);px(c,'#737b70',x,ground-h+1,w,1);px(c,'#9aa194',x+1,ground-h+1,3,1);px(c,'#4b6e30',x-2,ground,3,1);px(c,'#6f9443',x+w-1,ground,2,1)}
 // Where the ramp meets the deck it stands on a trestle in the shallows.
 for(const x of [r1-12,r1-4]){px(c,'#3c2c1e',x,y+1,3,16);px(c,'#6a4d31',x,y+1,1,16);px(c,'#a9d3e6',x-1,y+13,5,1)}
 // The ramp: planks laid across two stringers, each plank a step of the slope.
 for(let x=r0;x<r1;x+=4){const k=(x-r0)/(r1-r0),top=Math.round(ground-1-(ground-1-y)*k);px(c,'#3c2c1e',x,top,4,3);px(c,(x/4)%2?'#8f6c46':'#a17b51',x,top-1,4,3);px(c,'#c09668',x,top-1,4,1)}
 for(let x=r0+2;x<r1;x+=1){const k=(x-r0)/(r1-r0),top=Math.round(ground-1-(ground-1-y)*k);px(c,'#2f2116',x,top+2,1,1)}
 // Handrail posts at the head of the ramp with a rope rail.
 for(const x of [r0+2,r1-2]){const k=(x-r0)/(r1-r0),top=Math.round(ground-1-(ground-1-y)*k);px(c,'#3c2c1e',x-1,top-14,3,14);px(c,'#7d5a37',x,top-14,1,14)}
 {const t0=ground-15,t1=y-15;for(let x=r0+2;x<=r1-2;x++){const k=(x-r0-2)/(r1-r0-4);px(c,'#b69468',x,Math.round(t0+(t1-t0)*k+Math.sin(k*Math.PI)*3),1,1)}}
 for(let x=a+8;x<b;x+=26){px(c,'#3c2c1e',x,y,4,16);px(c,'#6a4d31',x,y,1,16);px(c,'#a9d3e6',x-1,y+12,6,1)}
 px(c,'#3c2c1e',a,y,b-a,4);for(let x=a;x<b;x+=6){px(c,(x/6)%2?'#8f6c46':'#a17b51',x,y-1,5,4);px(c,'#c09668',x,y-1,5,1)}
}
// The crossing itself: eased departure and arrival, a slight bob, and the wake behind.
export class Crossing{
 constructor(from,to){this.from=from;this.to=to;this.t=0;this.time=7.5;this.wake=new Trail();this.drop=0;this.last=from}
 get x(){return this.from+(this.to-this.from)*ease(Math.min(1,this.t/this.time))}
 get done(){return this.t>=this.time}
 bob(t){return Math.round(Math.sin(t*2.1)*1.2)}
 tick(dt){
  this.t=Math.min(this.time,this.t+dt);const x=this.x,speed=Math.abs(x-this.last)/Math.max(dt,1e-3);this.last=x
  this.drop-=dt;if(speed>8&&this.drop<=0){this.wake.add(x-40,RIVER.water);this.drop=.12}
  this.wake.tick(dt);this.speed=speed
 }
}
