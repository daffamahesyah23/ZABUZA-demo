// Breaking the Second Seal (the Engine, engineSeal): the round stone door in the user’s painting (disc centre 540,148,
// radius about 98; the open-hand plaque above it at 540,40). Once its Keeper (seal-keeper.js) kneels aside, Najwa walks to the steps:
// the hand plaque wakes, light runs round the ring, the four truth runes kindle, she drives Crescent Break into the
// step, cracks run out from the centre and the stone face falls away as ash. Afterwards the door stays open and dark
// with a little warm light beyond (drawOpenSeal).
export const SEAL2={x:540,y:148,r:98,plaque:540,plaqueY:40,stand:528}
const ease=k=>k<.5?2*k*k:1-(-2*k+2)**2/2
// the four runes on the ring, matching the tablets of the board: upper left, upper right, lower left, lower right
const RUNES=[-150,-30,150,30].map(a=>{a*=Math.PI/180;return [Math.round(SEAL2.x+Math.cos(a)*(SEAL2.r-6)),Math.round(SEAL2.y+Math.sin(a)*(SEAL2.r-6))]})
// a fixed rng, so the cracks and the broken rim look the same every time
const rng=seed=>()=>(seed=(seed*16807)%2147483647)/2147483647
const CRACKS=(()=>{const r=rng(11),out=[]
 for(let k=0;k<7;k++){let a=k*Math.PI*2/7+r()*.4,x=SEAL2.x,y=SEAL2.y
  for(let d=0;d<SEAL2.r-4;d+=2){a+=(r()-.5)*.45;x+=Math.cos(a)*2;y+=Math.sin(a)*2;out.push([Math.round(x),Math.round(y),d/SEAL2.r])
   if(d>20&&d<70&&r()<.08){let b=a+(r()<.5?-1:1),bx=x,by=y;for(let e=0;e<14;e+=2){bx+=Math.cos(b)*2;by+=Math.sin(b)*2;b+=(r()-.5)*.4;out.push([Math.round(bx),Math.round(by),(d+e)/SEAL2.r])}}}}
 return out})()
const RIM=(()=>{const r=rng(29);return [...Array(72)].map(()=>4+Math.floor(r()*9))})()
function glow(c,x,y,r,a,rgb='255,226,150'){const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`)
 c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
// the open door: a dark passage behind a broken rim, warm light far inside, motes drifting out
export function drawOpenSeal(c,t){const {x,y,r}=SEAL2
 const g=c.createRadialGradient(x,y+30,4,x,y,r);g.addColorStop(0,'#3a2a18');g.addColorStop(.45,'#140e0a');g.addColorStop(1,'#07060a')
 c.fillStyle=g;c.beginPath();RIM.forEach((d,i)=>{const a=i/RIM.length*Math.PI*2,rr=r-d;i?c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):c.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)});c.closePath();c.fill()
 // a stair rising into the dark
 for(let k=0;k<6;k++){const w=70-k*9,sy=y+80-k*13;c.fillStyle=k%2?'#1e1812':'#241c14';c.fillRect(x-w/2,sy,w,5);c.fillStyle='rgba(255,210,140,.12)';c.fillRect(x-w/2,sy,w,1)}
 glow(c,x,y-10,40,.16+.04*Math.sin(t*1.7))
 for(let i=0;i<8;i++){const k=(t*.12+i/8)%1,mx=x+Math.sin(i*2.3+t*.6)*40,my=y+60-k*120;c.fillStyle=`rgba(255,220,160,${.5*Math.sin(k*Math.PI)})`;c.fillRect(Math.round(mx),Math.round(my),1,1)}
 for(const [rx,ry] of RUNES){c.fillStyle='#1a1410';c.fillRect(rx-3,ry-3,6,6)}}
export class SecondSeal{
 constructor(g,done){this.g=g;this.done=done;this.t=0;this.phase='walk';this.parts=[];this.sounds=new Set();this.flash=0;this.kind='stage'}
 once(key,name){if(!this.sounds.has(key)){this.sounds.add(key);this.g.fx(name)}}
 go(phase){this.phase=phase;this.t=0}
 burst(x,y,n,colors,up,grav=300){for(let i=0;i<n;i++)this.parts.push({x,y,vx:(Math.random()-.5)*up*1.4,vy:-up*(.3+Math.random()*.8),grav,life:.6+Math.random()*.8,color:colors[i%colors.length],s:Math.random()<.4?3:2})}
 tick(dt){const g=this.g,p=g.p,d=g.d,gy=g.level.ground;this.t+=dt;p.vx=d.vx=0;p.y=d.y=gy;this.flash=Math.max(0,this.flash-dt*1.3)
  for(const q of this.parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.grav*dt;q.life-=dt}this.parts=this.parts.filter(q=>q.life>0)
  if(this.phase==='walk'){const step=(a,to)=>{const gap=to-a.x;a.x+=Math.sign(gap)*Math.min(Math.abs(gap),80*dt);a.face=Math.abs(gap)>1?Math.sign(gap):1;a.state=Math.abs(gap)>1?'walk':'idle';if(a===d)d.distance=(d.distance||0)+80*dt;return Math.abs(gap)<=1}
   const a=step(p,SEAL2.stand),b=step(d,SEAL2.stand-46);if(a&&b){p.face=d.face=1;this.go('hand')}return}
  d.state='idle';d.face=1;p.face=1;p.actionTime+=dt;if(p.action&&p.actionTime>=p.duration)p.action='';p.state=p.action||'idle'
  const t=this.t
  if(this.phase==='hand'){this.once('h','rune');if(t>=1.2)this.go('trace')}
  else if(this.phase==='trace'){this.once('tr','portal-hum');if(t>=1.5)this.go('truth')}
  else if(this.phase==='truth'){for(let i=0;i<4;i++)if(t>=.3+i*.38)this.once('r'+i,'puzzle');if(t>=2)this.go('strike')}
  else if(this.phase==='strike'){if(t>=.25&&!this.struck){this.struck=true;p.start('heavy',.59);g.fx('crescent')}
   if(t>=.52&&!this.hit){this.hit=true;g.fx('thud');g.shake=.3;g.freeze=.08;this.burst(SEAL2.stand+22,gy-14,12,['#fff2c0','#ffd27a','#c8a568'],120)}
   if(t>=1.1)this.go('crack')}
  else if(this.phase==='crack'){g.shake=Math.max(g.shake||0,.05+t*.1);if(t>=.15)this.once('c1','thud');if(t>=.55)this.once('c2','root-creak');if(t>=1)this.once('c3','thud');if(t>=1.4)this.go('fall')}
  else if(this.phase==='fall'){if(!this.blown){this.blown=true;this.flash=1;g.shake=.6;g.freeze=.12;g.fx('binding-break');g.fx('portal-flash')
    // the stone face falls apart as ash and grit, some of it drifting up into the dark
    for(let i=0;i<90;i++){const a=Math.random()*Math.PI*2,rr=Math.sqrt(Math.random())*(SEAL2.r-8),x=SEAL2.x+Math.cos(a)*rr,y=SEAL2.y+Math.sin(a)*rr
     this.parts.push(i%3?{x,y,vx:(Math.random()-.5)*30,vy:Math.random()*20,grav:260,life:.8+Math.random()*.9,color:i%2?'#6f675c':'#4a443c',s:Math.random()<.5?3:2}:{x,y,vx:(Math.random()-.5)*16,vy:-10-Math.random()*26,grav:0,life:1.4+Math.random(),color:i%2?'#ffe9a8':'#c8a568',s:1})}}
   if(t>=1.8)this.go('after')}
  else if(this.phase==='after'&&t>=.6&&!this.ended){this.ended=true;this.done()}}
 draw(c){const g=this.g,ph=this.phase,t=this.t,time=g.time,{x,y,r}=SEAL2,gy=g.level.ground
  const opened=ph==='fall'||ph==='after'
  if(opened)drawOpenSeal(c,time)
  if(!opened&&ph!=='walk'){
   // the open hand on the plaque wakes first
   const wake=ph==='hand'?Math.min(1,t/.8):1;glow(c,SEAL2.plaque,SEAL2.plaqueY,14+wake*22,.95*wake)
   // the carved open hand itself fills with light: palm and four fingers and a thumb
   c.fillStyle=`rgba(255,244,200,${.85*wake})`;const hx=SEAL2.plaque,hy=SEAL2.plaqueY;c.fillRect(hx-7,hy-1,14,10);for(const [dx,h] of [[-7,9],[-3,13],[1,14],[5,12]])c.fillRect(hx+dx,hy-h+1,3,h);c.fillRect(hx-11,hy+1,4,3)
   // light runs down both sides of the ring from the plaque
   const k=ph==='hand'?0:ph==='trace'?ease(Math.min(1,t/1.3)):1
   if(k>0){c.strokeStyle=Math.floor(time*10)%2?'#fff0a1':'#ffd27a';c.lineWidth=2;c.beginPath();c.arc(x,y,r-2,-Math.PI/2-k*Math.PI,-Math.PI/2+k*Math.PI);c.stroke();c.lineWidth=1
    glow(c,x+Math.cos(-Math.PI/2+k*Math.PI)*(r-2),y+Math.sin(-Math.PI/2+k*Math.PI)*(r-2),12,.7);glow(c,x+Math.cos(-Math.PI/2-k*Math.PI)*(r-2),y+Math.sin(-Math.PI/2-k*Math.PI)*(r-2),12,.7)}
   // the four truth runes
   const lit=ph==='hand'||ph==='trace'?0:ph==='truth'?RUNES.filter((_,i)=>t>=.3+i*.38).length:4
   RUNES.forEach(([rx,ry],i)=>{if(i>=lit)return;c.fillStyle='#1a1410';c.fillRect(rx-4,ry-4,8,8);c.fillStyle=Math.floor(time*8+i)%2?'#fff2c0':'#ffd27a';c.fillRect(rx-3,ry-3,6,6);glow(c,rx,ry,14,.6)})
   const charge=ph==='truth'?t*.15:ph==='strike'?.3:ph==='crack'?.35+t*.3:0;if(charge)glow(c,x,y,r+10,Math.min(.8,charge))
   if(this.hit&&ph==='strike'){const k2=Math.min(1,(t-.52)/.5),top=gy-16-Math.round((gy-16-(y+r))*ease(Math.max(0,k2)));c.fillStyle='rgba(255,226,160,.55)';c.fillRect(SEAL2.stand+21,top,3,gy-16-top);glow(c,SEAL2.stand+22,gy-14,20,.5)}
   if(ph==='crack'){const n=ease(Math.min(1,t/1.2));c.fillStyle=Math.floor(time*20)%2?'#fffbe8':'#ffe2a0';for(const [cx,cy,dd] of CRACKS)if(dd<=n)c.fillRect(cx,cy,2,2)}}
  if(ph==='fall'){const k=Math.min(1,t/1.4);c.strokeStyle=`rgba(255,240,200,${1-k})`;c.lineWidth=3;c.beginPath();c.arc(x,y,r+k*120,0,Math.PI*2);c.stroke();c.lineWidth=1;glow(c,x,y,70+k*60,.7*(1-k))}
  for(const q of this.parts){c.globalAlpha=Math.min(1,q.life*2);c.fillStyle=q.color;c.fillRect(Math.round(q.x),Math.round(q.y),q.s,q.s)}c.globalAlpha=1}
 over(c){if(this.flash>0){c.fillStyle=`rgba(255,250,232,${Math.min(.85,this.flash)})`;c.fillRect(0,0,640,360)}}
}
