// The Royal Muster: the Crown's last call in the Throne Hall. At half strength in the third phase he raises the staff
// and ten Lily Wardens rise out of the marble around Najwa. Time thins; the world goes dark but for her; a K waits.
// On K she becomes the dawn: ten cuts in one breath, each warden passed through and marked. She stands past the last
// of them, back turned, and only then do all ten fall apart at once. The Crown reels. (CHAPTER_III.md §3.7)
import {drawActor} from './actors.js'
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=k=>1-(1-clamp(k,0,1))**3
const SIDE=[38,62,88,114,140]
const MARBLE=['#9c968a','#c8c0b0','#e6dfd0','#f8f4ea'],GOLD=['#b8923e','#e0bd6a','#fff0b0']
export class Muster{
 constructor(g,f,crown,done){this.g=g;this.f=f;this.crown=crown;this.done=done;this.kind='stage';this.cinematic=true;this.t=0;this.phase='rise';this.hideNajwa=true;this.parts=[];this.flash=.8;this.bars=0
  const p=g.p,W=g.level.width;p.action='';p.state='idle';p.rushCool=0;g.s.stamina=Math.max(g.s.stamina,20)
  // she stands with the Crown beyond the ring; the cuts carry her toward him
  this.dir=Math.sign(crown.x-p.x)||1;this.px=clamp(Math.round(crown.x-this.dir*206),196,W-196);p.x=g.s.x=this.px;p.vx=0;p.face=this.dir;p.invincible=99;document.getElementById('game').classList.add('cine')
  // the ten, rising outward-in, alternating sides; and the order of the cuts: zig-zag from the nearest outward
  this.wardens=[];for(let i=0;i<5;i++)for(const s of [-1,1])this.wardens.push({x:this.px+s*SIDE[i],side:s,ring:i,rise:.15+(4-i)*.26+(s>0?.13:0),face:-s,cut:-1,split:0})
  this.order=[...this.wardens].sort((a,b)=>a.ring-b.ring||(a.side===this.dir)-(b.side===this.dir))
  this.focus=this.px;this.zoom=1.08;g.d.x=clamp(this.px-this.dir*214,30,W-30);g.d.face=this.dir;g.d.vx=0;g.d.state='guard';g.fx('portal-flash');g.shake=.3
  this.tap=e=>{if(this.phase==='ready'){e.preventDefault?.();this.onK()}}
 }
 get najwaX(){return this.nx??this.px}
 tick(dt){const g=this.g,p=g.p,gy=g.level.ground;this.t+=dt;this.flash=Math.max(0,this.flash-dt*2.2);p.vx=0;p.y=gy;g.s.x=p.x
  if(g.cine.running){g.cine.tick(dt);return}
  for(const q of this.parts){q.age+=dt;q.vy+=(q.grav??300)*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.y>gy-1){q.y=gy-1;q.vy*=-.3;q.vx*=.55}}
  this.parts=this.parts.filter(q=>q.age<q.life)
  const T=this.t
  if(this.phase==='rise'){this.bars=Math.min(1,T/.6);this.zoom=1.08+.1*ease(T/2.4)
   for(const w of this.wardens)if(T>=w.rise&&!w.up){w.up=true;g.fx('rune');this.burst(w.x,gy-10,8,[GOLD[2],MARBLE[3],GOLD[1]],90)}
   if(T>=2.6){this.phase='close';this.t=0;g.fx('rumble')}}
  else if(this.phase==='close'){const k=ease(T/.9);for(const w of this.wardens)w.dx=-w.side*12*k
   if(T>=1.0){this.phase='raise';this.t=0;g.fx('portal-hum')}}
  else if(this.phase==='raise'){this.zoom=1.18+.14*ease(T/.6);if(T>=.6){this.phase='ready';this.t=0;g.fx('rush-charge');document.getElementById('world')?.addEventListener('pointerdown',this.tap)}}
  else if(this.phase==='ready'){this.zoom=1.32+.01*Math.sin(T*3)}
  else if(this.phase==='strike'){this.zoom=1.22
   const step=.075,n=Math.min(10,Math.floor(T/step))
   for(let i=0;i<n;i++){const w=this.order[i];if(w.cut<0){w.cut=T;g.fx(i%2?'slash':'rush');g.shake=Math.max(g.shake,.08);this.burst(w.x,gy-24,5,['#ffffff',GOLD[2]],70)}}
   this.nx=n<10?this.order[Math.max(0,n-1)].x:this.endX
   if(T>=10*step+.12){this.phase='hold';this.t=0;this.nx=this.endX}}
  else if(this.phase==='hold'){this.zoom=1.22+.16*ease(T/1.2);this.focus=this.px+(this.endX-this.px)*.35*ease(T/1.2)
   if(T>=1.25){this.phase='shatter';this.t=0;this.flash=.7;g.shake=.7;g.freeze=.16;g.fx('shield-break');g.fx('binding-break');g.fx('slam')
    for(const w of this.wardens){this.burst(w.x+w.dx,gy-26,16,[...MARBLE,...GOLD],170);this.burst(w.x+w.dx,gy-30,6,['#ffffff'],120)}}}
  else if(this.phase==='shatter'){for(const w of this.wardens)w.split=Math.min(1,T/1.1);this.zoom=1.38-.3*ease(T/1.6);this.focus=this.px+(this.endX-this.px)*.35
   if(T>=1.5)this.bars=Math.max(0,1-(T-1.5)/.5)
   if(T>=2){this.finish()}}
 }
 get endX(){return clamp(this.px+this.dir*160,40,this.g.level.width-24)}
 onK(){if(this.phase!=='ready')return;const g=this.g;document.getElementById('world')?.removeEventListener('pointerdown',this.tap)
  this.phase='strike';this.t=0;this.flash=.9;g.fx('rush');g.freeze=.05;this.nx=this.px}
 finish(){const g=this.g,p=g.p;document.getElementById('world')?.removeEventListener('pointerdown',this.tap)
  document.getElementById('game').classList.remove('cine');p.x=g.s.x=this.endX;p.face=this.dir;p.invincible=1.2;this.hideNajwa=false;this.done()}
 burst(x,y,n,colors,up){for(let i=0;i<n;i++)this.parts.push({x,y,vx:(Math.random()-.5)*up*2,vy:-up*(.4+Math.random()*.8),life:.6+Math.random()*.7,age:0,c:colors[i%colors.length],s:Math.random()<.4?3:2})}
 // the wardens, rising and closing in (drawn in the world, before the actors)
 draw(c,t){const g=this.g,gy=g.level.ground
  for(const w of this.wardens){if(!w.up)continue;const x=Math.round(w.x+(w.dx||0)),k=clamp((this.phase==='rise'?this.t:9)-w.rise,0,.55)/.55
   // a column of light where each comes up through the floor
   if(k<1){const a=1-k;c.save();c.globalCompositeOperation='lighter';c.fillStyle=`rgba(255,240,200,${.55*a})`;c.fillRect(x-7,gy-90,14,90);c.fillStyle=`rgba(255,255,255,${.6*a})`;c.fillRect(x-2,gy-90,4,90);c.restore()
    c.strokeStyle=`rgba(255,226,150,${a})`;c.beginPath();c.ellipse(x,gy-1,10+16*k,3,0,0,7);c.stroke()}
   if(w.split>0)continue
   const state=this.phase==='rise'||this.phase==='close'?(this.phase==='close'&&this.t<.9?'walk':'idle'):'attack',prog=this.phase==='rise'||this.phase==='close'?undefined:this.phase==='raise'?.35*ease(this.t/.6):.35
   c.save();c.beginPath();c.rect(x-40,gy-80,80,80);c.clip();drawActor(c,'lilywarden',x,gy+Math.round(48*(1-ease(k))),{state,face:w.face,time:g.time,progress:prog});c.restore()}
 }
 // after the actors: the dark, Najwa in her own light, the cuts, the halves, the dust
 front(c,t){const g=this.g,gy=g.level.ground,R=g.render,cam=R.cam,s=g.s
  const dim=this.phase==='raise'?.55*ease(this.t/.6):this.phase==='ready'?.55:this.phase==='strike'?.6:this.phase==='hold'?.6:this.phase==='shatter'?.6*(1-ease(this.t/1.2)):0
  if(dim>0){c.fillStyle=`rgba(8,6,18,${dim})`;c.fillRect(cam-200,0,1100,400)
   // the wardens' lily shields catch a little of her light
   for(const w of this.wardens)if(w.split===0){c.fillStyle=`rgba(255,226,150,${.5*dim})`;c.fillRect(Math.round(w.x+(w.dx||0)+w.face*9)-1,gy-27,3,3)}}
  const nx=Math.round(this.najwaX)
  // Najwa: gathering the sun; a blur of light while she cuts; then still, past the last of them
  if(this.phase!=='strike'){const pose=this.phase==='ready'||this.phase==='raise'?'light':this.phase==='hold'||this.phase==='shatter'&&this.t<.8?'light':'idle'
   const prog=this.phase==='ready'||this.phase==='raise'?.12:this.phase==='hold'||this.phase==='shatter'?.86:undefined
   if(this.phase==='ready'||this.phase==='raise'){const k=this.phase==='raise'?ease(this.t/.6):1,a=(.35+.15*Math.sin(t*8))*k;glow(c,nx,gy-18,34+6*Math.sin(t*5),a,'255,214,140')
    for(let i=0;i<8;i++){const ang=t*2.4+i*.785,r=26-((t*30+i*7)%22);c.fillStyle=i%2?GOLD[2]:'#ffffff';c.fillRect(Math.round(nx+Math.cos(ang)*r),Math.round(gy-18+Math.sin(ang)*r*.7),2,2)}}
   if(this.phase==='hold'||this.phase==='shatter')glow(c,nx,gy-18,26,.3,'255,240,200')
   drawActor(c,'najwa',nx,gy,{state:pose,face:this.dir,time:g.time,weapon:s.equipped,progress:prog})}
  // the path of the cuts: a white-gold line from node to node, and an afterimage at each
  const step=.075,T=this.phase==='strike'?this.t:9,fade=this.phase==='hold'?1-.5*ease(this.t/1.25):this.phase==='shatter'?Math.max(0,.5-this.t):this.phase==='strike'?1:0
  if(fade>0){const pts=[[this.px,gy-20],...this.order.map((w,i)=>[w.x+(w.dx||0),gy-16-(i%3)*7]),[this.endX,gy-20]],n=Math.min(pts.length-1,Math.floor(T/step)+1)
   c.save();c.globalCompositeOperation='lighter'
   for(let i=0;i<n;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1],u=this.phase==='strike'?clamp((T-i*step)/step,0,1):1,ex=x0+(x1-x0)*u,ey=y0+(y1-y0)*u
    c.strokeStyle=`rgba(255,214,140,${.35*fade})`;c.lineWidth=7;c.beginPath();c.moveTo(x0,y0);c.lineTo(ex,ey);c.stroke()
    c.strokeStyle=`rgba(255,255,255,${.95*fade})`;c.lineWidth=2;c.beginPath();c.moveTo(x0,y0);c.lineTo(ex,ey);c.stroke()}
   c.restore();c.lineWidth=1
   if(this.phase==='strike')for(let i=0;i<n&&i<10;i++){const w=this.order[i],age=T-w.cut;if(age>.4)continue;c.globalAlpha=(1-age/.4)*.8;drawActor(c,'najwa',Math.round(w.x+(w.dx||0)+w.side*-6),gy,{state:'light',face:w.side<0?-1:1,time:g.time,weapon:s.equipped,progress:.45+age});c.globalAlpha=1}}
  // each warden marked by its cut; at the shatter the halves slide apart and crumble
  for(const w of this.wardens){if(w.cut<0&&w.split===0)continue;const x=Math.round(w.x+(w.dx||0))
   if(w.split===0){const k=.6+.4*Math.sin(t*12+w.x);c.save();c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,255,255,${k})`;c.lineWidth=2;c.beginPath();c.moveTo(x-14,gy-40);c.lineTo(x+14,gy-12);c.stroke();c.strokeStyle=`rgba(255,214,140,${.4*k})`;c.lineWidth=6;c.stroke();c.restore();c.lineWidth=1;continue}
   const k=w.split,a=1-k*k
   for(const top of [true,false]){c.save();c.globalAlpha=a;c.beginPath()
    if(top){c.moveTo(x-40,gy-90);c.lineTo(x+40,gy-90);c.lineTo(x+40,gy-12+28*.0);c.lineTo(x+14,gy-12);c.lineTo(x-14,gy-40);c.lineTo(x-40,gy-40)}
    else{c.moveTo(x-40,gy-40);c.lineTo(x-14,gy-40);c.lineTo(x+14,gy-12);c.lineTo(x+40,gy-12);c.lineTo(x+40,gy+4);c.lineTo(x-40,gy+4)}
    c.closePath();c.clip()
    const dx=top?Math.round(w.side*-1*14*ease(k)):0,dy=top?Math.round(-4*ease(k)+18*k*k):Math.round(10*k*k)
    drawActor(c,'lilywarden',x+dx,gy+dy,{state:'hurt',face:w.face,time:g.time,progress:0});c.restore()}}
  for(const q of this.parts){c.globalAlpha=Math.min(1,(q.life-q.age)*2);c.fillStyle=q.c;c.fillRect(Math.round(q.x),Math.round(q.y),q.s,q.s)}c.globalAlpha=1
 }
 // screen space: the bars, the K, the flashes
 over(c){const g=this.g,t=g.time,b=Math.round(34*ease(this.bars))
  if(b>0){c.fillStyle='#07090a';c.fillRect(0,0,640,b);c.fillRect(0,360-b,640,b)}
  if(this.phase==='ready'){const k=.7+.3*Math.sin(t*9),x=320,y=112
   c.save();c.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const a=i*Math.PI/6+t*.6;c.strokeStyle=`rgba(255,214,140,${.18*k})`;c.lineWidth=3;c.beginPath();c.moveTo(x+Math.cos(a)*22,y+Math.sin(a)*22);c.lineTo(x+Math.cos(a)*(40+6*k),y+Math.sin(a)*(40+6*k));c.stroke()}c.restore();c.lineWidth=1
   c.fillStyle='#191c1b';c.fillRect(x-17,y-17,34,34);c.fillStyle='#c8a568';c.fillRect(x-17,y-17,34,2);c.fillRect(x-17,y+15,34,2);c.fillRect(x-17,y-17,2,34);c.fillRect(x+15,y-17,2,34)
   c.fillStyle=`rgba(255,240,200,${k})`;c.font='20px Pixel';c.textAlign='center';c.fillText('K',x,y+7)
   c.font='10px Pixel';c.fillStyle='#eee2c6';c.fillText(this.f.tr('DAWN RUSH','TERJANG FAJAR'),x,y+34)}
  if(this.flash>0){c.fillStyle=`rgba(255,250,236,${Math.min(.95,this.flash)})`;c.fillRect(0,0,640,360)}
 }
}
function glow(c,x,y,r,a,rgb){if(a<=0)return;const gr=c.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,`rgba(${rgb},${a})`);gr.addColorStop(1,`rgba(${rgb},0)`);c.save();c.globalCompositeOperation='lighter';c.fillStyle=gr;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
