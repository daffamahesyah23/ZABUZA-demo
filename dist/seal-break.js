// Breaking the First Seal (Heartwood Chamber): the stone disc carved on the far wall (tools/pixelcore/heartwood, room
// 'chamber', seal=1050, cy 168, r 40) with three sockets, the top one already alive. Najwa walks to the pedestal and
// drives Crescent Break into it; the light climbs the wall, the other two sockets kindle, the disc cracks along the
// lines between them and bursts in a white flash. Afterwards the disc stays cracked and dark (drawBrokenSeal).
export const DISC={x:1050,y:168,r:40,pedestal:1070,stand:1046}
const ease=k=>k<.5?2*k*k:1-(-2*k+2)**2/2
// the sockets: top, lower right, lower left (as painted)
const SOCKETS=[0,1,2].map(k=>{const a=-Math.PI/2+k*Math.PI*2/3;return [Math.round(DISC.x+Math.cos(a)*24),Math.round(DISC.y+Math.sin(a)*24)]})
// the cracks: three main lines between the sockets, out from the centre to the rim, with a few branches; fixed so the
// broken disc looks the same every time it is drawn
const CRACKS=(()=>{const out=[];let seed=7;const r=()=>(seed=(seed*16807)%2147483647)/2147483647
 for(const a0 of [-Math.PI/6,Math.PI/2,Math.PI*7/6]){let a=a0,x=DISC.x,y=DISC.y;const line=[]
  for(let d=0;d<DISC.r-2;d+=2){a+=(r()-.5)*.5;x+=Math.cos(a)*2;y+=Math.sin(a)*2;line.push([Math.round(x),Math.round(y),d/DISC.r])
   if(d>10&&d<30&&r()<.12){let b=a+(r()<.5?-.9:.9),bx=x,by=y;for(let e=0;e<8;e+=2){bx+=Math.cos(b)*2;by+=Math.sin(b)*2;b+=(r()-.5)*.4;line.push([Math.round(bx),Math.round(by),(d+e)/DISC.r])}}}
  out.push(...line)}
 return out})()
function glow(c,x,y,r,a,rgb='255,226,150'){const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`)
 c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
function socket(c,[x,y],on,t){c.fillStyle=on?(Math.floor(t*8)%2?'#fff2c0':'#ffd27a'):'#3a3226';c.fillRect(x-3,y-4,6,8);c.fillRect(x-4,y-2,8,4);if(on){c.fillStyle='#fffbe8';c.fillRect(x-1,y-2,2,3)}}
// the disc after the seal is broken: its sockets dark, its cracks open
export function drawBrokenSeal(c){
 c.fillStyle='rgba(12,10,8,.45)';c.beginPath();c.arc(DISC.x,DISC.y,DISC.r-4,0,Math.PI*2);c.fill()
 for(const s of SOCKETS){c.fillStyle='#16120e';c.fillRect(s[0]-3,s[1]-4,6,8);c.fillRect(s[0]-4,s[1]-2,8,4)}
 for(const [x,y] of CRACKS){c.fillStyle='#0d0a08';c.fillRect(x,y,2,2);c.fillStyle='rgba(232,215,153,.35)';c.fillRect(x+1,y-1,1,1)}
}
export class SealBreak{
 constructor(g,done){this.g=g;this.done=done;this.t=0;this.phase='walk';this.parts=[];this.sounds=new Set();this.flash=0}
 once(key,name){if(!this.sounds.has(key)){this.sounds.add(key);this.g.fx(name)}}
 tick(dt){
  const g=this.g,p=g.p,d=g.d;this.t+=dt;p.vx=0;d.vx=0;this.flash=Math.max(0,this.flash-dt*1.4)
  for(const q of this.parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.grav*dt;q.life-=dt}this.parts=this.parts.filter(q=>q.life>0)
  if(this.phase==='walk'){
   const step=(a,to)=>{const gap=to-a.x;a.x+=Math.sign(gap)*Math.min(Math.abs(gap),84*dt);a.face=Math.abs(gap)>1?Math.sign(gap):1;a.state=Math.abs(gap)>1?'walk':'idle';return Math.abs(gap)<=1}
   const a=step(p,DISC.stand),b=step(d,DISC.stand-40);if(a&&b){p.face=d.face=1;this.go('strike')}return}
  d.state='idle';d.face=1;p.face=1;p.actionTime+=dt;if(p.action&&p.actionTime>=p.duration)p.action='';p.state=p.action||'idle'
  const t=this.t
  if(this.phase==='strike'){if(t>=.35&&!this.struck){this.struck=true;p.start('heavy',.59);g.fx('crescent')}
   if(t>=.62&&!this.hit){this.hit=true;g.fx('thud');g.shake=.3;g.freeze=.08;this.burst(DISC.pedestal,g.level.ground-14,10,['#fff2c0','#ffd27a','#c8a568'],120)}
   if(t>=1.2)this.go('climb')}
  else if(this.phase==='climb'){this.once('rise','rune');if(t>=1)this.go('wake')}
  else if(this.phase==='wake'){if(t>=.35)this.once('s1','puzzle');if(t>=.8)this.once('s2','puzzle');if(t>=1.4)this.go('crack')}
  else if(this.phase==='crack'){g.shake=Math.max(g.shake||0,.05+t*.12);if(t>=.2)this.once('c1','thud');if(t>=.6)this.once('c2','root-creak');if(t>=.95)this.once('c3','thud');if(t>=1.2)this.go('burst')}
  else if(this.phase==='burst'){if(!this.blown){this.blown=true;this.flash=1;g.shake=.6;g.freeze=.12;g.fx('binding-break');g.fx('portal-flash')
    this.burst(DISC.x,DISC.y,34,['#d8c8a0','#a89878','#6f6a60','#fff2c0','#ffd27a'],180);for(let i=0;i<24;i++)this.parts.push({x:DISC.x+(Math.random()-.5)*60,y:DISC.y+(Math.random()-.5)*60,vx:(Math.random()-.5)*14,vy:-12-Math.random()*22,grav:0,life:1.4+Math.random(),color:i%2?'#ffe9a8':'#c8a568',s:1})}
   if(t>=1.6)this.go('after')}
  else if(this.phase==='after'&&t>=.7&&!this.ended){this.ended=true;this.done()}
 }
 go(phase){this.phase=phase;this.t=0}
 burst(x,y,n,colors,up){for(let i=0;i<n;i++)this.parts.push({x,y,vx:(Math.random()-.5)*up*1.4,vy:-up*(.3+Math.random()*.8),grav:300,life:.6+Math.random()*.7,color:colors[i%colors.length],s:Math.random()<.4?3:2})}
 // where the camera should look: between Najwa and the disc
 focus(){return DISC.x-40}
 draw(c){
  const g=this.g,ph=this.phase,t=this.t,gy=g.level.ground,time=g.time
  const lit=ph==='walk'||ph==='strike'||ph==='climb'?1:ph==='wake'?1+(t>=.35)+(t>=.8):3
  if(ph!=='burst'&&ph!=='after'){
   // the pedestal answers the blow; the light climbs the wall to the disc
   if(this.hit&&(ph==='strike'||ph==='climb')){const k=ph==='climb'?Math.min(1,t/.9):0,top=gy-16-Math.round((gy-16-(DISC.y+DISC.r))*ease(k))
    glow(c,DISC.pedestal,gy-14,20,.5);c.fillStyle='rgba(255,226,160,.55)';c.fillRect(DISC.pedestal-1,top,3,gy-16-top);c.fillStyle='#fff6d8';c.fillRect(DISC.pedestal,top-2,1,3)
    if(ph==='climb'&&k>.95)glow(c,DISC.x,DISC.y,46,.35)}
   const charge=ph==='wake'?.25+t*.25:ph==='crack'?.6+t*.3:0
   if(charge){glow(c,DISC.x,DISC.y,DISC.r+18,Math.min(.85,charge));c.strokeStyle=Math.floor(time*10)%2?'#fff0a1':'#ffd27a';c.lineWidth=2;c.beginPath();c.arc(DISC.x,DISC.y,DISC.r-2,0,Math.PI*2);c.stroke();c.lineWidth=1}
   for(let i=0;i<3;i++)socket(c,SOCKETS[i],i<lit&&(ph!=='walk'||i===0),time)
   if(ph==='wake'||ph==='crack')for(let i=0;i<lit;i++){const [x,y]=SOCKETS[i];glow(c,x,y,12,.6)}
   if(ph==='crack'){const n=ease(Math.min(1,t/1.1));c.fillStyle=Math.floor(time*20)%2?'#fffbe8':'#ffe2a0';for(const [x,y,d] of CRACKS)if(d<=n)c.fillRect(x,y,2,2)}
  }else{
   drawBrokenSeal(c)
   if(ph==='burst'){const k=Math.min(1,t/1.2);c.strokeStyle=`rgba(255,240,200,${1-k})`;c.lineWidth=3;c.beginPath();c.arc(DISC.x,DISC.y,DISC.r+k*120,0,Math.PI*2);c.stroke();c.lineWidth=1;glow(c,DISC.x,DISC.y,60+k*60,.7*(1-k))
    c.fillStyle=`rgba(255,232,170,${.45*(1-k)})`;c.fillRect(DISC.x-6,0,12,gy)}
  }
  for(const q of this.parts){c.globalAlpha=Math.min(1,q.life*2);c.fillStyle=q.color;c.fillRect(Math.round(q.x),Math.round(q.y),q.s,q.s)}c.globalAlpha=1
 }
 // the white flash covers the whole view, drawn in screen space
 over(c){if(this.flash>0){c.fillStyle=`rgba(255,250,232,${Math.min(.85,this.flash)})`;c.fillRect(0,0,640,360)}}
}
