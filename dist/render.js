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
  if(dead&&b.state!=='collapsing')return
  const frame=dead||b.state==='exposed'?3:b.state==='windup'?1:b.state==='strike'?2:b.phase===3?3:0
  c.save();c.translate(Math.round(b.x),Math.round(b.y+(b.state==='approach'?Math.sin(g.time*9)*2:0)));c.scale(b.face>0?-1:1,1)
  if(sleep){let amt=Math.min(1,Math.max(0,g.cine.elapsed/2));c.scale(1,.87+amt*.13)}
  if(b.flash>0)c.filter='brightness(1.8)'
  if(guardian.complete&&guardian.naturalWidth){
   if(b.state==='collapsing'){
    const t=g.encounter.age
    for(let row=0;row<160;row+=8){let fall=Math.max(0,t-.12-(160-row)*.002)
     c.globalAlpha=Math.max(0,1-fall/1.38)
     const x=-110+Math.round(Math.sin(row*3.7)*fall*10),y=Math.min(-3,row-158+fall*fall*73)
     if(c.globalAlpha)c.drawImage(guardian,frame*192,row,192,8,x,y,192,8)
    }
   }else c.drawImage(guardian,frame*192,0,192,160,-110,-158,192,160)
  }
  c.restore()
  if(b.state==='windup'&&!g.encounter.stage){
   const reach=b.move==='charge'?130:b.move==='slash'?87:55,cx=b.face<0?b.x-reach:b.x
   c.fillStyle='#d6384266';c.fillRect(cx,b.y-4,reach,4);c.fillStyle='#ff6976';c.fillRect(cx,b.y-1,reach,1)
   c.font='10px Pixel';c.textAlign='center';c.fillStyle='#191e22e8';const t=attacks[b.move],w=c.measureText(t).width;c.fillRect(b.x-w/2-4,b.y-131,w+8,14);c.fillStyle='#f7c481';c.fillText(t,b.x,b.y-121)
  }
  for(const w of b.waves){
   c.save();c.translate(Math.round(w.x),b.y);c.fillStyle='#f6d192';c.beginPath();c.moveTo(-12,0);c.quadraticCurveTo(-8,-20,6,-27);c.quadraticCurveTo(-3,-12,12,0);c.fill();c.fillStyle='#fff2d6';c.fillRect(-3,-15,3,15);c.restore()
  }
  if(b.state==='strike'&&b.move==='slash'){
   c.save();c.translate(b.x,b.y-30);c.scale(b.face,1);c.strokeStyle='#fff0c4';c.lineWidth=4;c.beginPath();c.ellipse(5,0,66,25,0,-1.8,1.4);c.stroke();c.strokeStyle='#d99751';c.lineWidth=1;c.stroke();c.restore()
  }

  for(const r of b.splinters){c.fillStyle='#ff435c88';c.fillRect(r.x-13,b.y-3,26,3);if(r.t<0){c.fillStyle='#a3a093';c.fillRect(r.x-4,r.y-6,8,11);c.fillStyle='#62685f';c.fillRect(r.x,r.y,5,5)}}
 }
 beam(){
  const g=this.g,c=this.ctx,gy=g.level.ground,[lower,upper]=g.sanctuary.turns
  const a=[310,gy-13],b=[478,gy-41],door=g.level.things.find(o=>o.prop==='sunDoor')
  function tip(turn,points){
   const t=turn.value%3,i=Math.floor(t),r=t-i
   return points[i].map((v,k)=>v+(points[(i+1)%3][k]-v)*r)
  }
  const end=tip(lower,[[244,166],b,[424,gy-1]])
  c.save();c.strokeStyle='#f2dba0';c.lineWidth=2;c.globalAlpha=.86;c.beginPath()
  c.moveTo(240,-180);c.lineTo(...a);c.lineTo(...end)
  if(Math.hypot(end[0]-b[0],end[1]-b[1])<3)c.lineTo(...tip(upper,[[414,80],[574,140],[door.x,gy-80]]))
  c.stroke();c.strokeStyle='#ffe7a53b';c.lineWidth=9;c.stroke();c.restore()
 }
 anchorPrompt(o,x,y){
  const button=$('prompt');if(button.hidden||!o)return
  const game=$('game'),w=game.clientWidth,h=game.clientHeight,pixel=Math.min(w/640,h/360)
  const ax=(w-640*pixel)/2+x*pixel,ay=(h-360*pixel)/2+y*pixel
  const half=button.offsetWidth/2,mid=Math.max(half+5,Math.min(w-half-5,ax))
  button.style.left=mid+'px';button.style.top=Math.max(button.offsetHeight+5,ay)+'px'
  button.style.setProperty('--tip',Math.max(5,Math.min(half*2-5,ax-mid+half))+'px')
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
  const focus=g.encounter.stage?g.encounter.focus:cine.running&&cine.focus!==null?cine.focus:p.x+p.face*31
  const camTarget=Math.max(0,Math.min(level.width-640,focus-320))
  this.cam+=(camTarget-this.cam)*Math.min(1,dt*4.5)
  const reveal=s.scene==='meadow'&&p.x<480?1+.07*Math.max(0,1-p.x/480):1
  const desired=g.encounter.stage?(['core','advance','line','fatal','fracture'].includes(g.encounter.stage)?1.28:1.1):cine.running?(cine.mode==='ending'&&cine.finishWait?1:['throne','throneReveal'].includes(cine.mode)?1.21:cine.mode==='tablet'?1.15:1.055):reveal
  this.zoom+=(desired-this.zoom)*Math.min(1,dt*1.5)
  c.save();c.imageSmoothingEnabled=false
  const gy=level.ground,z=g.config.reduced?1:this.zoom,pivot=Math.max(0,Math.min(640,focus-this.cam)),py=cine.running&&['throne','throneReveal'].includes(cine.mode)?gy-40:gy-46
  const shakeX=g.shake>0&&!g.config.reduced?Math.round(Math.sin(t*79)*2):0
  c.translate(shakeX,0);c.translate(pivot,py);c.scale(z,z);c.translate(-pivot,-py)
  drawScenery(c,level.art,{time:t,camera:this.cam,width:level.width,ground:gy,reducedMotion:g.config.reduced})
  c.translate(-Math.round(this.cam),0)
  if(g.near&&!cine.running&&!g.encounter.stage&&!g.ui.screen){
   const o=g.near,height=o.actor?52:o.prop==='stoneGate'?87:o.prop==='sunDoor'?101:o.prop==='mechanism'||o.prop==='mirror'?49:33
   this.anchorPrompt(o,pivot+(o.x-Math.round(this.cam)-pivot)*z+shakeX,py+(gy+(o.artY??o.dy??0)-height-py)*z)
  }

  for(const [x,dy] of level.platforms||[])drawProp(c,'platform',x,gy+dy+10,{time:t})
  for(const o of level.things){
   if(o.x<this.cam-90||o.x>this.cam+740||o.id==='tree'&&s.flags.tree||o.once&&s.flags[o.id]||o.id==='reward'&&(!s.flags.guardian||s.flags.reward))continue
   const y=gy+(o.artY??o.dy??0)
   if(o.actor)this.actor(o.actor,o.x,y,cine.running&&cine.who===({edrin:'Raihan',healer:'Healer',daffa:'Daffa',suri:'Suri',mina:'Tsuraya',rani:'Rani'}[o.actor])?'talk':o.actor==='suri'?'sit':'idle',direction(o.x,p.x))
   if(o.prop){
    const effects=g.sanctuary,trial=effects.failure?effects.failedTrial:s.seedTrial
    let variant=o.variant||0,active=!!s.flags[o.id],failure=0
    if(o.prop==='mirror'){variant=effects.turns[Number(o.id.slice(-1))].value%3;active=!!s.flags.light}
    if(o.prop==='mechanism'){active=!!s.flags.sequence||trial.includes(o.id);failure=effects.failure/.88}
    if(o.prop==='sunDoor'||o.prop==='stoneGate')active=!!s.flags[s.scene]
    drawProp(c,o.prop,o.x,y,{time:t,active,variant,failure,open:o.prop==='slidingStone'?(g.relicOpen||0):effects.gate})
    if(o.id==='reward')drawProp(c,'tablet',o.x+19,y,{time:t})
   }
   if(o.id==='exit'&&g.doorTime>0){c.fillStyle='rgba(19,24,22,'+(.3*g.doorTime)+')';c.fillRect(o.x-13,gy-58,26,58)}
   if(g.near===o&&!cine.running&&!g.ui.screen){let by=y-(o.actor?52:35)+Math.sin(t*3)*2;c.fillStyle='#2a3023';c.fillRect(o.x-2,by-2,5,5);c.fillStyle='#e2bf77';c.fillRect(o.x,by-2,1,5);c.fillRect(o.x-2,by,5,1)}
  }
  if(s.scene==='light')this.beam()
  if(s.scene==='night')drawProp(c,'campfire',335,gy+3,{time:t,active:true})
  for(const e of g.enemies){if(e.hp<=0)continue;const state=e.flash>0?'hurt':e.state==='windup'?'idle':e.state==='strike'||e.state==='charge'?'attack':['run','backhop','glide'].includes(e.state)?'run':'idle';this.actor(e.kind,e.x,e.y,state,e.face)
   if(e.hp<e.max){c.fillStyle='#17201d';c.fillRect(e.x-11,e.y-35,22,3);c.fillStyle='#bd815c';c.fillRect(e.x-10,e.y-34,20*e.hp/e.max,1)}
   if(e.state==='windup'){c.fillStyle='#f8c077';c.fillRect(e.x,e.y-42,2,5);c.fillRect(e.x,e.y-35,2,1)}
  }
  if(g.boss)this.boss(g.boss)
  if(s.flags.tree||s.scene==='night'){
   const companion=g.d;const state=g.encounter.stage?companion.state:cine.running?(cine.mode==='ending'?'sit':cine.mode==='block'?(cine.elapsed<.72?'run':'guard'):cine.who==='Daffa'?'talk':'idle'):companion.state
   this.actor('daffa',companion.x,companion.y,state,cine.running&&!g.encounter.stage?direction(companion.x,p.x):companion.face)
  }
  let pose=p.state,face=p.face
  if(cine.running&&!g.encounter.stage){pose=cine.mode==='opening'&&cine.elapsed<.8?'sit':cine.mode==='opening'&&cine.elapsed<1.6?'walk':cine.mode==='ending'?'sit':cine.mode==='block'?'guard':cine.who==='Najwa'?'talk':'idle';if(cine.mode==='ending')face=1;else if(cine.focus)face=direction(p.x,cine.focus)}
  if(p.invincible>.25&&p.action!=='dodge'&&!cine.running)c.globalAlpha=.72
  this.actor('najwa',p.x,p.y,pose,face,{progress:g.encounter.stage==='core'&&g.encounter.pulse>0?1-g.encounter.pulse/.27:!g.encounter.stage&&!cine.running&&p.action?Math.min(1,p.actionTime/p.duration):undefined});c.globalAlpha=1
  if(cine.mode==='tablet'&&cine.running&&cine.index>=2&&cine.index<=5){c.save();c.translate(350,204);c.scale(1.8,1.8);drawProp(c,'unknownSword',0,0,{time:t,active:true});c.restore()}
  if(cine.running&&cine.mode==='throne'&&cine.index>=2&&cine.index<=5){
   c.save();c.translate(403,gy-26);c.scale(1.85,1.85)
   drawProp(c,'map',-12,0,{time:t});drawProp(c,'tablet',13,-2,{time:t,active:true});c.restore()
  }
  if(g.encounter.stage)g.encounter.draw(c)
  if(g.encounter.stage==='core'){
   const offsets=[[-17,-69],[16,-56],[-11,-39],[12,-75],[0,-53]],point=offsets[g.encounter.hits]
   if(point){const tx=g.boss.x+point[0],ty=g.boss.y+point[1],w=$('game').clientWidth,h=$('game').clientHeight,scale=Math.min(w/640,h/360),button=$('coreTarget')
    button.hidden=!!g.ui.screen;button.style.left=((w-640*scale)/2+(pivot+(tx-Math.round(this.cam)-pivot)*z)*scale)+'px'
    button.style.top=((h-360*scale)/2+(py+(ty-py)*z)*scale-((w<=660&&h>w)?0:h*.06))+'px'
   }
  }

  for(const part of this.parts){if(!g.ui.screen){const step=cine.running&&cine.mode==='block'&&cine.elapsed<1.25?dt*.27:dt;part.life-=step;part.x+=part.vx*step;part.y+=part.vy*step;part.vy+=120*step}c.fillStyle=part.color;c.fillRect(Math.round(part.x),Math.round(part.y),2,2)}
  this.parts=this.parts.filter(a=>a.life>0);c.restore()
 }
}
