// The Royal Muster: the Crown's last call in the Throne Hall. At half strength in the third phase he raises the staff
// and ten Lily Wardens rise out of the marble round Najwa, five on each side. The hall darkens; a K waits.
// K: she cuts through the five on the far side from him in one breath, and they fall apart behind her. The other five
// charge; as they close, time thins almost to nothing and a second K waits. K: she cuts back through all five toward
// the Crown, stands past the last of them, and they break together. The Crown reels. (CHAPTER_III.md §3.7)
import {drawActor} from './actors.js'
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=k=>1-(1-clamp(k,0,1))**3
const SIDE=[38,62,88,114,140],STEP=.075,CLOSE=12
const MARBLE=['#9c968a','#c8c0b0','#e6dfd0','#f8f4ea'],GOLD=['#b8923e','#e0bd6a','#fff0b0']
export class Muster{
 constructor(g,f,crown,done){this.g=g;this.f=f;this.crown=crown;this.done=done;this.kind='stage';this.cinematic=true;this.t=0;this.phase='rise';this.hideNajwa=true;this.parts=[];this.flash=.8;this.bars=0;this.clock=0;this.slow=1;this.ripple=-1
  const p=g.p,W=g.level.width;p.action='';p.state='idle';p.rushCool=0;g.s.stamina=Math.max(g.s.stamina,20)
  // the Crown stands beyond the ring; the first cut goes away from him, the second back toward him
  // she stays where she stands (no jump across the hall): the ring forms round her, pressed closer on a side near a wall
  this.dir=Math.sign(crown.x-p.x)||1;this.px=Math.round(p.x);p.vx=0;p.face=-this.dir;p.invincible=99;this.nx=this.px;this.face=-this.dir
  const room=s=>clamp((s<0?this.px-24:W-24-this.px)/(SIDE[4]+CLOSE),.3,1)
  document.getElementById('game').classList.add('cine')
  this.wardens=[];for(let i=0;i<5;i++)for(const s of [-1,1])this.wardens.push({x:this.px+s*SIDE[i]*room(s),k:room(s),side:s,ring:i,group:s===-this.dir?0:1,rise:.15+(4-i)*.26+(s>0?.13:0),face:-s,cut:-1,split:0,pose:'idle'})
  this.first=this.wardens.filter(w=>w.group===0).sort((a,b)=>a.ring-b.ring);this.second=this.wardens.filter(w=>w.group===1)
  this.focus=this.px;this.zoom=1.08;g.d.face=Math.sign(this.px-g.d.x)||this.dir;g.d.vx=0;g.d.state='guard';g.fx('portal-flash');g.shake=.3
  this.tap=e=>{if(this.waiting){e.preventDefault?.();this.onK()}};document.getElementById('world')?.addEventListener('pointerdown',this.tap)
 }
 get najwaX(){return this.nx}
 get waiting(){return this.phase==='ready'||this.phase==='ready2'}
 tick(dt){const g=this.g,p=g.p,gy=g.level.ground;this.t+=dt;this.flash=Math.max(0,this.flash-dt*2.2);p.vx=0;p.y=gy;p.x=g.s.x=Math.round(this.nx)
  if(g.cine.running){g.cine.tick(dt);return}
  this.clock+=dt*this.slow
  for(const q of this.parts){const k=dt*(q.slow?this.slow:1);q.age+=k;q.vy+=(q.grav??300)*k;q.x+=q.vx*k;q.y+=q.vy*k;if(q.y>gy-1){q.y=gy-1;q.vy*=-.3;q.vx*=.55}}
  this.parts=this.parts.filter(q=>q.age<q.life)
  if(this.ripple>=0)this.ripple+=dt
  const T=this.t,D=this.dir
  if(this.phase==='rise'){this.bars=Math.min(1,T/.6);this.zoom=1.08+.1*ease(T/2.4)
   for(const w of this.wardens){w.pose='idle';if(T>=w.rise&&!w.up){w.up=true;g.fx('rune');this.burst(w.x,gy-10,8,[GOLD[2],MARBLE[3],GOLD[1]],90)}}
   if(T>=2.6)this.go('close',()=>g.fx('rumble'))}
  else if(this.phase==='close'){const k=ease(T/.9);for(const w of this.wardens){w.x=this.px+w.side*(SIDE[w.ring]-CLOSE*k)*w.k;w.pose=T<.9?'walk':'idle'}
   if(T>=1)this.go('raise',()=>g.fx('portal-hum'))}
  else if(this.phase==='raise'){this.zoom=1.18+.14*ease(T/.6);for(const w of this.wardens){w.pose='attack';w.prog=.35*ease(T/.6)}if(T>=.6)this.go('ready',()=>g.fx('rush-charge'))}
  else if(this.phase==='ready'){this.zoom=1.32+.01*Math.sin(T*3)}
  else if(this.phase==='strike1'||this.phase==='strike2'){this.zoom=1.22;const r=this.run,n=Math.min(r.ws.length,Math.floor(T/STEP))
   for(let i=0;i<n;i++){const w=r.ws[i];if(w.cut<0){w.cut=T;g.fx(i%2?'slash':'rush');g.shake=Math.max(g.shake,.08);this.burst(w.x,gy-24,5,['#ffffff',GOLD[2]],70)}}
   this.nx=n<r.ws.length?r.pts[Math.max(1,n)][0]:r.end;this.focus=(r.from+r.end)/2
   if(T>=r.ws.length*STEP+.12){this.nx=r.end;this.face=r.face;this.go(this.phase==='strike1'?'hold1':'hold2')}}
  else if(this.phase==='hold1'){this.zoom=1.22+.06*ease(T/.5);if(T>=.5)this.go('charge',()=>{this.flash=.35;g.shake=.35;g.fx('shield-break');for(const w of this.first)this.crumble(w)})}
  else if(this.phase==='charge'){
   // the first five break behind her; she turns; the other five come at her, and time thins as they close
   for(const w of this.first)w.split=Math.min(1,T/1.1)
   if(T>.35)this.face=D
   const front=this.second.reduce((a,b)=>Math.abs(b.x-this.nx)<Math.abs(a.x-this.nx)?b:a),gap=Math.abs(front.x-this.nx)
   if(T>.25){if(!this.charging){this.charging=true;g.fx('whoosh');for(const w of this.second){w.face=-D;w.pose='walk'}}
    this.slow=gap>120?1:clamp(.08+.92*(gap-62)/58,.08,1);if(this.slow<.5&&this.ripple<0){this.ripple=0;g.fx('portal-hum')}
    for(const w of this.second)w.x-=D*150*this.slow*dt}
   this.focus=(this.nx+front.x)/2;this.zoom=1.24+.12*(1-this.slow)
   if(gap<=62&&T>1.1){this.slow=.04;this.go('ready2',()=>g.fx('rush-charge'))}}
  else if(this.phase==='ready2'){for(const w of this.second)w.x-=D*150*this.slow*dt;this.zoom=1.38+.01*Math.sin(T*3)}
  else if(this.phase==='hold2'){this.slow=Math.min(1,this.slow+dt*3);this.zoom=1.26+.14*ease(T/1.1);if(T>=1.15)this.go('shatter',()=>{this.flash=.7;g.shake=.7;g.freeze=.16;g.fx('shield-break');g.fx('binding-break');g.fx('slam');for(const w of this.second)this.crumble(w)})}
  else if(this.phase==='shatter'){for(const w of this.second)w.split=Math.min(1,T/1.1);this.zoom=1.4-.3*ease(T/1.6)
   if(T>=1.5)this.bars=Math.max(0,1-(T-1.5)/.5)
   if(T>=2)this.finish()}
 }
 go(phase,then){this.phase=phase;this.t=0;then?.()}
 onK(){if(!this.waiting)return;const g=this.g,second=this.phase==='ready2',D=this.dir
  // the route: from where she stands, through each warden of the side in turn (nearest first), out past the last
  const ws=second?[...this.second].sort((a,b)=>Math.abs(a.x-this.nx)-Math.abs(b.x-this.nx)):this.first,face=second?D:-D
  const end=Math.round(ws[ws.length-1].x+face*30),gy=g.level.ground
  this.run={ws,from:this.nx,end,face,pts:[[this.nx,gy-20],...ws.map((w,i)=>[w.x,gy-16-(i%3)*7]),[end,gy-20]]}
  for(const w of ws){w.pose='attack';w.prog=.35}
  this.slow=second?.04:1;this.go(second?'strike2':'strike1');this.flash=.55;g.fx('rush');g.freeze=.05}
 finish(){const g=this.g,p=g.p;document.getElementById('world')?.removeEventListener('pointerdown',this.tap);document.getElementById('game').classList.remove('cine')
  p.x=g.s.x=Math.round(this.nx);p.face=this.dir;p.invincible=1.2;this.hideNajwa=false;this.done()}
 crumble(w){const gy=this.g.level.ground;this.burst(w.x,gy-26,16,[...MARBLE,...GOLD],170);this.burst(w.x,gy-30,6,['#ffffff'],120)}
 burst(x,y,n,colors,up){for(let i=0;i<n;i++)this.parts.push({x,y,vx:(Math.random()-.5)*up*2,vy:-up*(.4+Math.random()*.8),life:.6+Math.random()*.7,age:0,c:colors[i%colors.length],s:Math.random()<.4?3:2,slow:true})}
 // the wardens, rising, closing in, charging (drawn in the world, before the actors)
 draw(c,t){const g=this.g,gy=g.level.ground
  for(const w of this.wardens){if(!w.up)continue;const x=Math.round(w.x),k=clamp((this.phase==='rise'?this.t:9)-w.rise,0,.55)/.55
   // a column of light where each comes up through the floor
   if(k<1){const a=1-k;c.save();c.globalCompositeOperation='lighter';c.fillStyle=`rgba(255,240,200,${.55*a})`;c.fillRect(x-7,gy-90,14,90);c.fillStyle=`rgba(255,255,255,${.6*a})`;c.fillRect(x-2,gy-90,4,90);c.restore()
    c.strokeStyle=`rgba(255,226,150,${a})`;c.beginPath();c.ellipse(x,gy-1,10+16*k,3,0,0,7);c.stroke()}
   if(w.split>0||w.cut>=0)continue
   // slow motion stretches their stride: a faint trail behind each charging warden
   if(w.pose==='walk'&&this.charging&&this.slow<.9){c.globalAlpha=.25*(1-this.slow);drawActor(c,'lilywarden',x+this.dir*8,gy,{state:'walk',face:w.face,time:this.clock-.08});c.globalAlpha=1}
   c.save();c.beginPath();c.rect(x-40,gy-80,80,80);c.clip();drawActor(c,'lilywarden',x,gy+Math.round(48*(1-ease(k))),{state:w.pose,face:w.face,time:this.clock,progress:w.pose==='attack'?w.prog:undefined});c.restore()}
 }
 // after the actors: the dark, Najwa in her own light, the cuts, the halves, the dust
 front(c,t){const g=this.g,gy=g.level.ground,cam=g.render.cam,s=g.s,P=this.phase,T=this.t
  const dim=P==='raise'?.55*ease(T/.6):P==='ready'||P.startsWith('strike')||P==='hold2'||P==='ready2'?.6:P==='hold1'?.6-.2*ease(T/.5):P==='charge'?.4+.2*(1-this.slow):P==='shatter'?.6*(1-ease(T/1.2)):0
  if(dim>0){c.fillStyle=this.slow<.6?`rgba(6,10,28,${dim})`:`rgba(8,6,18,${dim})`;c.fillRect(cam-200,0,1100,400)
   for(const w of this.wardens)if(w.split===0&&w.cut<0){c.fillStyle=`rgba(255,226,150,${.5*dim})`;c.fillRect(Math.round(w.x+w.face*9)-1,gy-27,3,3)}}
  // the moment time thins: a ring of light runs out from her
  if(this.ripple>=0&&this.ripple<.8){const r=this.ripple/.8;c.strokeStyle=`rgba(200,220,255,${.7*(1-r)})`;c.lineWidth=2;c.beginPath();c.ellipse(Math.round(this.nx),gy-20,20+200*r,10+90*r,0,0,7);c.stroke();c.lineWidth=1}
  const nx=Math.round(this.nx),gathering=P==='raise'||this.waiting||P==='charge'&&T>.35
  // Najwa: gathering the sun; a blur of light while she cuts; then still past the last of them
  if(!P.startsWith('strike')){const after=P==='hold1'||P==='charge'&&T<=.35||P==='hold2'||P==='shatter'&&T<.8
   const pose=gathering||after?'light':'idle',prog=gathering?.12:after?.86:undefined
   if(gathering){const k=P==='raise'?ease(T/.6):P==='charge'?ease((T-.35)/.6):1,a=(.35+.15*Math.sin(t*8))*k;glow(c,nx,gy-18,34+6*Math.sin(t*5),a,'255,214,140')
    for(let i=0;i<8;i++){const ang=t*2.4+i*.785,r=26-((t*30+i*7)%22);c.fillStyle=i%2?GOLD[2]:'#ffffff';c.globalAlpha=k;c.fillRect(Math.round(nx+Math.cos(ang)*r),Math.round(gy-18+Math.sin(ang)*r*.7),2,2)}c.globalAlpha=1}
   if(after)glow(c,nx,gy-18,26,.3,'255,240,200')
   drawActor(c,'najwa',nx,gy,{state:pose,face:this.face,time:g.time,weapon:s.equipped,progress:prog})}
  // the path of the cuts: a white-gold line from node to node, and an afterimage at each
  const r=this.run,fade=!r?0:P.startsWith('strike')?1:P==='hold1'||P==='hold2'?1-.5*ease(T/1.1):P==='charge'||P==='shatter'?Math.max(0,.5-T):0
  if(fade>0){const TT=P.startsWith('strike')?T:9,n=Math.min(r.pts.length-1,Math.floor(TT/STEP)+1)
   c.save();c.globalCompositeOperation='lighter'
   for(let i=0;i<n;i++){const [x0,y0]=r.pts[i],[x1,y1]=r.pts[i+1],u=P.startsWith('strike')?clamp((TT-i*STEP)/STEP,0,1):1,ex=x0+(x1-x0)*u,ey=y0+(y1-y0)*u
    c.strokeStyle=`rgba(255,214,140,${.35*fade})`;c.lineWidth=7;c.beginPath();c.moveTo(x0,y0);c.lineTo(ex,ey);c.stroke()
    c.strokeStyle=`rgba(255,255,255,${.95*fade})`;c.lineWidth=2;c.beginPath();c.moveTo(x0,y0);c.lineTo(ex,ey);c.stroke()}
   c.restore();c.lineWidth=1
   if(P.startsWith('strike'))for(let i=0;i<n&&i<r.ws.length;i++){const w=r.ws[i],age=T-w.cut;if(age>.4)continue;c.globalAlpha=(1-age/.4)*.8;drawActor(c,'najwa',Math.round(w.x-r.face*6),gy,{state:'light',face:r.face,time:g.time,weapon:s.equipped,progress:.45+age});c.globalAlpha=1}}
  // each warden marked by its cut and held in the moment; then the halves slide apart and crumble
  for(const w of this.wardens){if(w.cut<0&&w.split===0)continue;const x=Math.round(w.x)
   if(w.split===0){c.save();c.beginPath();c.rect(x-40,gy-80,80,84);c.clip();drawActor(c,'lilywarden',x,gy,{state:'attack',face:w.face,time:this.clock,progress:w.prog??.35});c.restore()
    const k=.6+.4*Math.sin(t*12+w.x);c.save();c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,255,255,${k})`;c.lineWidth=2;c.beginPath();c.moveTo(x-14,gy-40);c.lineTo(x+14,gy-12);c.stroke();c.strokeStyle=`rgba(255,214,140,${.4*k})`;c.lineWidth=6;c.stroke();c.restore();c.lineWidth=1;continue}
   const k=w.split,a=1-k*k
   for(const top of [true,false]){c.save();c.globalAlpha=a;c.beginPath()
    if(top){c.moveTo(x-40,gy-90);c.lineTo(x+40,gy-90);c.lineTo(x+40,gy-12);c.lineTo(x+14,gy-12);c.lineTo(x-14,gy-40);c.lineTo(x-40,gy-40)}
    else{c.moveTo(x-40,gy-40);c.lineTo(x-14,gy-40);c.lineTo(x+14,gy-12);c.lineTo(x+40,gy-12);c.lineTo(x+40,gy+4);c.lineTo(x-40,gy+4)}
    c.closePath();c.clip()
    const dx=top?Math.round(-w.side*14*ease(k)):0,dy=top?Math.round(-4*ease(k)+18*k*k):Math.round(10*k*k)
    drawActor(c,'lilywarden',x+dx,gy+dy,{state:'hurt',face:w.face,time:g.time,progress:0});c.restore()}}
  for(const q of this.parts){c.globalAlpha=Math.min(1,(q.life-q.age)*2);c.fillStyle=q.c;c.fillRect(Math.round(q.x),Math.round(q.y),q.s,q.s)}c.globalAlpha=1
 }
 // screen space: the bars, the K, the flashes
 over(c){const g=this.g,t=g.time,b=Math.round(34*ease(this.bars))
  if(b>0){c.fillStyle='#07090a';c.fillRect(0,0,640,b);c.fillRect(0,360-b,640,b)}
  if(this.waiting){const k=.7+.3*Math.sin(t*9),x=320,y=112,grow=ease(this.t/.25)
   c.save();c.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const a=i*Math.PI/6+t*.6;c.strokeStyle=`rgba(255,214,140,${.18*k*grow})`;c.lineWidth=3;c.beginPath();c.moveTo(x+Math.cos(a)*22,y+Math.sin(a)*22);c.lineTo(x+Math.cos(a)*(40+6*k),y+Math.sin(a)*(40+6*k));c.stroke()}c.restore();c.lineWidth=1
   c.save();c.translate(x,y);c.scale(.6+.4*grow,.6+.4*grow);c.globalAlpha=grow
   c.fillStyle='#191c1b';c.fillRect(-17,-17,34,34);c.fillStyle='#c8a568';c.fillRect(-17,-17,34,2);c.fillRect(-17,15,34,2);c.fillRect(-17,-17,2,34);c.fillRect(15,-17,2,34)
   c.fillStyle=`rgba(255,240,200,${k})`;c.font='20px Pixel';c.textAlign='center';c.fillText('K',0,7)
   c.font='10px Pixel';c.fillStyle='#eee2c6';c.fillText(this.f.tr('DAWN RUSH','TERJANG FAJAR'),0,34);c.restore()}
  if(this.flash>0){c.fillStyle=`rgba(255,250,236,${Math.min(.95,this.flash)})`;c.fillRect(0,0,640,360)}
 }
}
function glow(c,x,y,r,a,rgb){if(a<=0)return;const gr=c.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,`rgba(${rgb},${a})`);gr.addColorStop(1,`rgba(${rgb},0)`);c.save();c.globalCompositeOperation='lighter';c.fillStyle=gr;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
