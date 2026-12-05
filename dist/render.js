import {drawActor} from './actors.js'
import {drawScenery,drawTitleAir} from './scenery.js'
import {drawProp} from './props.js'
import {attacks} from './combat.js'
import {$} from './ui.js'
const guardian=new Image();guardian.src='assets/bosses/guardian.png'
const direction=(a,b)=>Math.sign(b-a)||1
export class Renderer{
 constructor(g){this.g=g;this.ctx=$('world').getContext('2d');this.air=$('air').getContext('2d');this.cam=0;this.zoom=1;this.parts=[];this.lastTitle=0}
 burst(x,y,color='#e7c988',count=8){for(let i=0;i<count;i++){const a=Math.PI*2*i/count;this.parts.push({x,y,vx:Math.cos(a)*(30+i*4),vy:-40+Math.sin(a)*35,life:.3+i%4*.1,color})}}
 actor(kind,x,y,state='idle',face=1,extra={}){
  const c=this.ctx,g=this.g
  c.fillStyle='#1018135e';c.beginPath();c.ellipse(Math.round(x),g.level.ground+1,kind==='wolf'?16:10,2,0,0,7);c.fill()
  drawActor(c,kind,x,y,{state,face,time:g.time,...extra})
 }
 boss(b){const c=this.ctx,g=this.g,sleep=b.state==='sleep',dead=b.hp<=0
  if(dead&&g.s.flags.reward)return
  const frame=dead||b.state==='exposed'?3:b.state==='windup'?1:b.state==='strike'?2:b.phase===3?3:0
  c.save();c.translate(Math.round(b.x),Math.round(b.y));c.scale(b.face>0?-1:1,1)
  if(dead){c.translate(0,-5);c.rotate(-1.29);c.scale(.7,.7)}else if(sleep){let amt=Math.min(1,Math.max(0,g.cine.elapsed/2));c.scale(1,.87+amt*.13)}
  if(b.flash>0)c.filter='brightness(1.8)'
  if(guardian.complete&&guardian.naturalWidth)c.drawImage(guardian,frame*192,0,192,160,-110,-158,192,160)
  c.restore()
  if(b.state==='windup'){
   const reach=b.move==='slash'?87:55,cx=b.face<0?b.x-reach:b.x
   c.fillStyle='#d9955c66';c.fillRect(cx,b.y-2,reach,2)
   c.font='10px Pixel';c.textAlign='center';c.fillStyle='#191e22e8';const t=attacks[b.move],w=c.measureText(t).width;c.fillRect(b.x-w/2-4,b.y-131,w+8,14);c.fillStyle='#f7c481';c.fillText(t,b.x,b.y-121)
  }
  for(const w of b.waves){c.fillStyle='#dba260';for(let i=0;i<4;i++){const h=4+i*3;c.fillRect(Math.round(w.x-i*3*Math.sign(w.v)),b.y-h,2,h)}}
  for(const r of b.splinters){c.fillStyle='#ecbb6966';c.fillRect(r.x-6,b.y-2,12,2);if(r.t<0){c.fillStyle='#a3a093';c.fillRect(r.x-4,r.y-6,8,11);c.fillStyle='#62685f';c.fillRect(r.x,r.y,5,5)}}
 }
 beam(){const g=this.g,c=this.ctx,a=g.s.mirrors,gy=g.level.ground
  const seg=(x,y,xx,yy)=>{c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.stroke()}
  c.save();c.strokeStyle='#f5d98b';c.lineWidth=2;c.globalAlpha=.73;seg(240,42,310,gy-13)
  if(a[0]===1){seg(310,gy-13,478,gy-41);if(a[1]===2)seg(478,gy-41,670,gy-86);else seg(478,gy-41,a[1]===1?574:414,a[1]===1?140:80)}
  else seg(310,gy-13,a[0]===2?424:244,a[0]===2?gy-1:166)
  c.restore()
 }
 frame(dt){
  const g=this.g,c=this.ctx,t=g.time
  if(g.mode==='menu'){
   if(t-this.lastTitle>.045){const ac=this.air.canvas,w=ac.clientWidth,h=ac.clientHeight,scale=Math.min(1,760/w);if(ac.width!==Math.round(w*scale)||ac.height!==Math.round(h*scale)){ac.width=Math.round(w*scale);ac.height=Math.round(h*scale)}
    drawTitleAir(this.air,t,g.config.reduced);this.lastTitle=t}
   return
  }
  if(!g.level)return
  const {p,s,level,cine}=g
  const focus=cine.running&&cine.focus!==null?cine.focus:p.x+p.face*31
  const camTarget=Math.max(0,Math.min(level.width-640,focus-320))
  this.cam+=(camTarget-this.cam)*Math.min(1,dt*4.5)
  const reveal=s.scene==='meadow'&&p.x<480?1+.07*Math.max(0,1-p.x/480):1
  const desired=cine.running?(cine.mode==='ending'&&cine.finishWait?1:cine.mode==='tablet'?1.15:1.055):reveal
  this.zoom+=(desired-this.zoom)*Math.min(1,dt*1.5)
  drawScenery(c,level.art,{time:t,camera:this.cam,width:level.width,ground:level.ground,zoom:g.config.reduced?1:this.zoom,reducedMotion:g.config.reduced})
  c.save();c.imageSmoothingEnabled=false
  if(g.shake>0&&!g.config.reduced)c.translate(Math.round(Math.sin(t*79)*2),Math.round(Math.cos(t*95)))
  c.translate(-Math.round(this.cam),0)
  const gy=level.ground
  if(s.scene==='light')this.beam()
  for(const [x,dy] of level.platforms||[])drawProp(c,'platform',x,gy+dy+10,{time:t})
  for(const o of level.things){
   if(o.x<this.cam-90||o.x>this.cam+740||o.id==='tree'&&s.flags.tree||o.once&&s.flags[o.id]||o.id==='reward'&&(!s.flags.guardian||s.flags.reward))continue
   const y=gy+(o.dy||0)
   if(o.actor)this.actor(o.actor,o.x,y,cine.running&&cine.who===({edrin:'Edrin',healer:'Healer',daffa:'Daffa',girl:'Suri'}[o.actor])?'talk':o.actor==='girl'?'sit':'idle',direction(o.x,p.x))
   if(o.prop){let variant=o.variant||0,active=!!s.flags[o.id];if(o.prop==='mirror')variant=s.mirrors[+o.id.slice(-1)];if(o.prop==='mechanism')active=s.sequence>['seed','rain','sun'].indexOf(o.id);if(o.prop==='mirror')active=s.flags.light;drawProp(c,o.prop,o.x,y,{time:t,active,variant})}
   if(o.id==='exit'&&g.doorTime>0){c.fillStyle='rgba(19,24,22,'+(.3*g.doorTime)+')';c.fillRect(o.x-13,gy-58,26,58)}
   if(g.near===o&&!cine.running&&!g.ui.screen){let by=y-(o.actor?52:35)+Math.sin(t*3)*2;c.fillStyle='#2a3023';c.fillRect(o.x-2,by-2,5,5);c.fillStyle='#e2bf77';c.fillRect(o.x,by-2,1,5);c.fillRect(o.x-2,by,5,1)}
  }
  if(s.scene==='night')drawProp(c,'campfire',335,gy+3,{time:t,active:true})
  for(const e of g.enemies){if(e.hp<=0)continue;const state=e.flash>0?'hurt':e.state==='windup'?'idle':e.state==='strike'?'attack':e.state==='run'?'run':'idle';this.actor(e.kind,e.x,e.y,state,e.face)
   if(e.hp<e.max){c.fillStyle='#17201d';c.fillRect(e.x-11,e.y-35,22,3);c.fillStyle='#bd815c';c.fillRect(e.x-10,e.y-34,20*e.hp/e.max,1)}
   if(e.state==='windup'){c.fillStyle='#f8c077';c.fillRect(e.x,e.y-42,2,5);c.fillRect(e.x,e.y-35,2,1)}
  }
  if(g.boss)this.boss(g.boss)
  if(s.flags.tree||s.scene==='night'){
   const companion=g.d;const state=cine.running?(cine.mode==='ending'?'sit':cine.mode==='block'?(cine.elapsed<.72?'run':'guard'):cine.who==='Daffa'?'talk':'idle'):companion.state
   this.actor('daffa',companion.x,companion.y,state,cine.running?direction(companion.x,p.x):companion.face)
  }
  let pose=p.state,face=p.face
  if(cine.running){pose=cine.mode==='opening'&&cine.elapsed<.8?'sit':cine.mode==='opening'&&cine.elapsed<1.6?'walk':cine.mode==='ending'?'sit':cine.mode==='block'?'guard':cine.who==='Najwa'?'talk':'idle';if(cine.mode==='ending')face=1;else if(cine.focus)face=direction(p.x,cine.focus)}
  if(p.invincible>.25&&p.action!=='dodge'&&!cine.running)c.globalAlpha=.72
  this.actor('najwa',p.x,p.y,pose,face,{progress:!cine.running&&p.action?Math.min(1,p.actionTime/p.duration):undefined});c.globalAlpha=1
  if(cine.mode==='tablet'&&cine.running&&cine.index>=2&&cine.index<=5){c.save();c.translate(350,155);c.scale(2.4,2.4);drawProp(c,'tablet',0,0,{time:t,active:true});c.restore()}
  if(cine.mode==='block'&&cine.running){const rad=cine.elapsed>.72?Math.max(0,1.55-cine.elapsed)*21:0;c.fillStyle='#f5d489';c.fillRect(g.d.x+g.d.face*12,gy-31,rad,2)}
  for(const part of this.parts){if(!g.ui.screen){const step=cine.running&&cine.mode==='block'&&cine.elapsed<1.25?dt*.27:dt;part.life-=step;part.x+=part.vx*step;part.y+=part.vy*step;part.vy+=120*step}c.fillStyle=part.color;c.fillRect(Math.round(part.x),Math.round(part.y),2,2)}
  this.parts=this.parts.filter(a=>a.life>0);c.restore()
 }
}
