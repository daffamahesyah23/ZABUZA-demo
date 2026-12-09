import {drawActor} from './actors.js'
import {drawCrescent,crescentGhosts,comboPose,drawCombo} from './crescent-fx.js'
import {rushPose,rushGhosts,drawRush} from './dawn-rush.js'
import {terrain} from './movement.js'
import {drawScenery,drawTitleAir,drawForeground} from './scenery.js'
import {drawProp} from './props.js'
import {corePoints} from './encounter.js'
import {lightPath} from './sanctuary.js'
import {attacks} from './combat.js'
import {$} from './ui.js'
const guardian=new Image();guardian.src=new URL('./assets/bosses/guardian.png',import.meta.url)
// Chapter II dresses the shared enemy AIs as Everwold's root-born monsters.
const FOREST_LOOK={wolf:'thornhound',wisp:'sporemoth',bark:'rootling',slime:'rootling',warden:'lilywarden',shade:'ashshade',boar:'roadboar',soldier:'guard'}
// The planted sole and swinging boot move in opposition to the hips.
function walkingGuardian(c,frame,distance){
 const phase=distance*2*Math.PI/52,weight=Math.round(Math.abs(Math.cos(phase))*1.8)
 const hip=131,sole=158
 for(const [left,right,offset] of [[77,111,0],[111,148,Math.PI]]){
  const beat=phase+offset,swing=Math.sin(beat),lift=Math.max(0,Math.cos(beat))*6
  for(let y=hip;y<160;y++){
   const t=Math.min(1,(y-hip)/(sole-hip)),knee=Math.sin(Math.PI*t)
   const shift=Math.round(7*swing*t-2*knee*lift/6)
   const yy=y-158+weight*(1-t)-lift*t
   c.drawImage(guardian,frame*192+left,y,right-left,1,left-110+shift,Math.round(yy),right-left,2)
  }
 }
 c.drawImage(guardian,frame*192,0,192,hip+1,-110,-158+weight,192,hip+1)
}
// Stage the awakening with the same sprite and world coordinates used during play.
function wakingSprite(c, age, x, y, weapon) {
 const rise=Math.min(1,Math.max(0,(age-.72)/.82))
 const eased=rise*rise*(3-2*rise)
 c.save()
 c.translate(Math.round(x),Math.round(y))
 c.rotate((eased-1)*Math.PI/2)
 drawActor(c,'najwa',0,0,{state:'sit',progress:age<1.32?.93:0,face:1,weapon})
 const tear=(age-1.64)/1.28
 if(tear>=0&&tear<1){
  const drop=Math.round(tear*tear*13),cheek=3+Math.min(1,Math.round(tear*3))
  c.fillStyle='#70abc1';c.fillRect(cheek,-18+drop,2,2)
  c.fillStyle='#dff8ff';c.fillRect(cheek,-18+drop,1,1)
 }
 c.restore()
}
const unmarked=o=>!o.actor&&!o.prop&&o.promptHeight===undefined
// Chapter III: an interaction with no sprite of its own (a painted feature, a shelf, a seal) wears the same '!' mark
const bare=o=>typeof o.id==='string'&&o.id.startsWith('iii_')&&!o.actor&&!o.prop&&!o.art&&!o.link&&!o.fight&&!o.lesson&&!o.virtual
const direction=(a,b)=>Math.sign(b-a)||1
export class Renderer{
 constructor(g){this.g=g;this.ctx=$('world').getContext('2d');this.air=$('air').getContext('2d');this.cam=0;this.zoom=1;this.parts=[];this.lastTitle=0}
 burst(x,y,color='#e7c988',count=8){for(let i=0;i<count;i++){const a=Math.PI*2*i/count;this.parts.push({x,y,vx:Math.cos(a)*(30+i*4),vy:-40+Math.sin(a)*35,life:.3+i%4*.1,color})}}
 actor(kind,x,y,state='idle',face=1,extra={}){
  const c=this.ctx,g=this.g,w=g.forest.active&&g.forest.ride?.warp?.[kind];if(w&&w.alpha<=0)return
  c.fillStyle='#1018135e';c.beginPath();c.ellipse(Math.round(x),terrain(g.level,x)+1,kind==='wolf'||kind==='thornhound'?16:kind==='sporemoth'?6:kind==='rootling'?11:10,2,0,0,7);c.fill()
  if(w){c.save();c.globalAlpha*=w.alpha??1;c.translate(Math.round(x),Math.round(y+(w.dy||0)));c.scale(w.sx??1,w.sy??1);c.translate(-Math.round(x),-Math.round(y))}
  drawActor(c,kind,x,y,{state,face,time:g.time,armour:(kind==='najwa'||kind==='daffa')&&g.forest.active&&g.forest.capital.disguised(),...extra})
  if(w)c.restore()
 }
 boss(b){const c=this.ctx,g=this.g,sleep=b.state==='sleep',dead=b.hp<=0
  if(dead&&b.state!=='collapsing')return
  const frame=dead||b.state==='exposed'?3:b.state==='windup'?1:b.state==='strike'?2:b.phase===3?3:0
  c.save();c.translate(Math.round(b.x),Math.round(b.y+(b.state==='rain'&&b.timer>4.65?3:0)));c.scale(b.face>0?-1:1,1)
  if(b.move==='debris'&&b.state==='windup')c.scale(1,1+.065*Math.sin(Math.PI*Math.min(1,Math.max(0,1-b.timer/.72))))
  if(b.state==='rain'&&b.timer>4.65)c.scale(1.025,.96+.04*(5-b.timer)/.35)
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
   }else if(['approach','retreat'].includes(b.state))walkingGuardian(c,0,b.walkDistance);else c.drawImage(guardian,frame*192,0,192,160,-110,-158,192,160)
  }
  c.restore()
  if(b.state==='windup'&&!g.encounter.stage){
   const reach=b.move==='charge'?130:b.move==='slash'?87:55,cx=b.face<0?b.x-reach:b.x
   c.fillStyle='#d6384266';c.fillRect(cx,b.y-4,reach,4);c.fillStyle='#ff6976';c.fillRect(cx,b.y-1,reach,1)
   c.font='10px Pixel';c.textAlign='center';c.fillStyle='#191e22e8';const t=g.language.text(attacks[b.move]),w=c.measureText(t).width;c.fillRect(b.x-w/2-4,b.y-131,w+8,14);c.fillStyle='#f7c481';c.fillText(t,b.x,b.y-121)
  }
  for(const w of b.waves){
   c.save();c.translate(Math.round(w.x),b.y);c.fillStyle='#f6d192';c.beginPath();c.moveTo(-12,0);c.quadraticCurveTo(-8,-20,6,-27);c.quadraticCurveTo(-3,-12,12,0);c.fill();c.fillStyle='#fff2d6';c.fillRect(-3,-15,3,15);c.restore()
  }
  if(b.state==='strike'&&b.move==='slash'){
   c.save();c.translate(b.x,b.y-30);c.scale(b.face,1);c.strokeStyle='#fff0c4';c.lineWidth=4;c.beginPath();c.ellipse(5,0,66,25,0,-1.8,1.4);c.stroke();c.strokeStyle='#d99751';c.lineWidth=1;c.stroke();c.restore()
  }

  for(const r of b.splinters){c.fillStyle='#ff435c88';c.fillRect(r.x-13,b.y-3,26,3);if(r.t<0){c.fillStyle='#a3a093';c.beginPath();c.moveTo(r.x-7,r.y-4);c.lineTo(r.x-3,r.y-11);c.lineTo(r.x+5,r.y-8);c.lineTo(r.x+8,r.y+2);c.lineTo(r.x+1,r.y+8);c.lineTo(r.x-6,r.y+5);c.closePath();c.fill();c.fillStyle='#62685f';c.fillRect(r.x,r.y,5,5)}}
 }
 beam(){
  const c=this.ctx,{ray}=this.light
  c.save();c.lineJoin='round';c.lineCap='round';c.beginPath();c.moveTo(...ray[0])
  for(const point of ray.slice(1))c.lineTo(...point)
  for(const [width,color] of [[12,'#f5d67d17'],[6,'#ffe2a536'],[2,'#fff0bfdb']]){
   c.lineWidth=width;c.strokeStyle=color;c.stroke()
  }
  c.restore()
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
  const focus=g.encounter.stage?g.encounter.focus:cine.running&&cine.focus!==null?cine.focus:g.forest.active&&g.forest.ride?.focus!=null?g.forest.ride.focus:p.x+p.face*31
  const reveal=s.scene==='meadow'&&p.x<480?1+.07*Math.max(0,1-p.x/480):1
  const closeup={fatal:2.2,line:1.76,advance:2.18,core:3.65,fracture:1.8}
  const desired=g.forest.active&&g.forest.ride?.zoom&&!cine.running?g.forest.ride.zoom:g.encounter.stage?(closeup[g.encounter.stage]||1.1):cine.running?(cine.mode==='ending'&&cine.finishWait?1:['throne','throneReveal'].includes(cine.mode)?1.21:cine.mode==='tablet'?1.15:cine.mode==='overlook'?1+Math.max(0,.04-cine.elapsed*.01):1.055):reveal
  this.zoom+=(desired-this.zoom)*Math.min(1,dt*2.8)
  const gy=level.ground,z=g.config.reduced?(g.encounter.stage==='core'?2.9:1):this.zoom
  const tight=(!!closeup[g.encounter.stage]||!!(g.forest.active&&g.forest.ride?.zoom&&!cine.running))&&z>1.03
  const half=tight?320/z:320,camTarget=Math.max(half,Math.min(level.width-half,focus))-320
  this.cam+=(camTarget-this.cam)*Math.min(1,dt*5)
  const pivot=tight?320:Math.max(0,Math.min(640,focus-this.cam))
  const lift=tight?Math.min(64,75*(z-1)):0
  c.save();c.imageSmoothingEnabled=false
  const py=cine.running&&['throne','throneReveal'].includes(cine.mode)?gy-40:gy-46
  const shakeX=g.shake>0&&!g.config.reduced?Math.round(Math.sin(t*79)*2):0
  c.translate(shakeX,-lift);c.translate(pivot,py);c.scale(z,z);c.translate(-pivot,-py)
  drawScenery(c,level.art,{time:t,camera:this.cam,width:level.width,ground:gy,reducedMotion:g.config.reduced})
  c.translate(-Math.round(this.cam),0)
  if(g.near&&!cine.running&&!g.encounter.stage&&!g.ui.screen){
   const o=g.near,height=o.promptHeight??(unmarked(o)?62:o.actor?52:o.prop==='stoneGate'?87:o.prop==='sunDoor'?101:o.prop==='mechanism'||o.prop==='mirror'?49:33)
   this.anchorPrompt(o,pivot+((g.forest.active?g.forest.actorX(o):o.x)-Math.round(this.cam)-pivot)*z+shakeX,py+((level.profile?terrain(level,o.x):gy)+(o.artY??o.dy??0)-height-py)*z)
  }

  for(const [x,dy] of level.platforms||[])drawProp(c,'platform',x,gy+dy+10,{time:t})
  this.light=s.scene==='light'?lightPath(level,g.sanctuary.turns):null
  const objects=g.backtrack?[...level.things,g.backtrack]:level.things,marks=[]
  for(const o of objects){
   if(o.id==='onward'&&!s.complete||g.forest.active&&!g.forest.visible(o))continue
   const cx=o.folk?g.forest.actorX(o):o.x
   if(cx<this.cam-90||cx>this.cam+740||o.id==='tree'&&s.flags.tree||o.once&&s.flags[o.id]||o.id==='reward'&&(!s.flags.guardian||s.flags.reward))continue
   const y=(level.profile?terrain(level,o.x):gy)+(o.artY??o.dy??0)
   if((unmarked(o)||o.marker||bare(o))&&!cine.running&&!g.encounter.stage&&g.eligible(o)&&!(g.forest.active&&g.forest.reread(o)&&!bare(o))&&!(o.id==='exit'&&g.boss&&!s.flags.reward))marks.push([o.marker??(['exit','back'].includes(o.id)?'travelArrow':'friezeMark'),o.x,y-(bare(o)&&o.promptHeight?Math.max(30,o.promptHeight-18):43),{time:g.config.reduced?0:t,variant:o.up?2:o.id==='back'||o.link&&o.x<level.width/2?1:0}])
   const ax=g.forest.active?g.forest.actorX(o):o.x,dash=g.forest.ride?.kind==='runin'&&g.forest.ride.o===o
   if(o.folk)this.actor(o.actor,ax,y,g.forest.capital.folkPose(o),g.forest.capital.folkFace(o))
   else if(o.actor)this.actor(o.actor,ax,y,dash?'run':cine.running&&cine.who===({trader:'Merchant',harun:'Old Harun',ilham:'Ilham',sari:'Sari',danu:'Danu',nisa:'Nisa',wiryo:'Pak Wiryo',gendis:'Gendis',sekar:'Mbok Sekar',guard:'Guard',tarno:'Pak Tarno',harsa:'Ki Harsa',ratna:'Bu Ratna',wisesa:'Tabib Wisesa',pranata:'Archivist Pranata',karta:'Pak Karta',sumi:'Mak Sumi',ayu:'Ayu',fatih:'Fatih',bayu:'Bayu',abiyan:'Abiyan',nada:'Nada',edrin:'Raihan',healer:'Healer',daffa:'Daffa',suri:'Suri',mina:'Tsuraya',rani:'Rani'}[o.actor])?'talk':o.actor==='suri'||o.actor==='sumi'?'sit':o.actor==='trader'&&s.scene==='everwold'&&g.enemies.some(e=>e.hp>0)?'cower':'idle',dash?1:g.forest?.ride?.look!=null?Math.sign(g.forest.ride.look-ax)||1:o.look!=null&&g.near!==o&&!cine.running?Math.sign(o.look-ax)||1:direction(ax,p.x))
   if(o.prop&&o.prop!=='rootWall'){
    const effects=g.sanctuary,trial=effects.failure?effects.failedTrial:s.seedTrial
    let variant=o.variant||0,active=!!s.flags[o.id],failure=0
    if(o.prop==='mirror'){variant=this.light.angles[Number(o.id.slice(-1))];active=!!s.flags.light}
    if(o.prop==='mechanism'){active=!!s.flags.sequence||trial.includes(o.id);failure=effects.failure/.88}
    if(o.prop==='sunDoor'||o.prop==='stoneGate')active=!!s.flags[s.scene]
    drawProp(c,o.prop,o.x,y,{time:t,active,variant,failure,open:o.prop==='slidingStone'?(g.relicOpen||0):effects.gate})
    if(o.id==='reward')drawProp(c,'tablet',o.x+19,y,{time:t})
   }
   if(o.id==='exit'&&g.doorTime>0){c.fillStyle='rgba(19,24,22,'+(.3*g.doorTime)+')';c.fillRect(o.x-13,gy-58,26,58)}
   if(g.near===o&&!unmarked(o)&&o.promptHeight===undefined&&!cine.running&&!g.ui.screen){let by=y-(o.actor?52:35)+Math.sin(t*3)*2;c.fillStyle='#2a3023';c.fillRect(ax-2,by-2,5,5);c.fillStyle='#e2bf77';c.fillRect(ax,by-2,1,5);c.fillRect(ax-2,by,5,1)}
  }
  if(g.forest.active)g.forest.draw(c,t)
  // exit arrows and marks sit over the forest's gates and rides
  for(const m of marks)drawProp(c,...m)
  if(s.scene==='light')this.beam()
  if(s.scene==='night')drawProp(c,'campfire',335,gy+3,{time:t,active:true})
  for(const e of g.enemies){if(e.hp<=0)continue;const state=e.flash>0?'hurt':e.state==='strike'||e.state==='charge'?'attack':['run','backhop','glide'].includes(e.state)?'run':'idle';this.actor(e.kind==='warden'&&!e.shield?'lilywardenbare':g.forest.active?FOREST_LOOK[e.kind]||e.kind:e.kind==='bark'?'slime':e.kind,e.x,e.y,state,e.face,e.state==='strike'?{progress:1-Math.max(0,e.timer)/.19}:{})
   c.filter='none';if(e.hp<e.max){c.fillStyle='#17201d';c.fillRect(e.x-11,e.y-35,22,3);c.fillStyle='#bd815c';c.fillRect(e.x-10,e.y-34,20*e.hp/e.max,1)}
  }
  if(g.boss)this.boss(g.boss)
  const hidden=g.forest.active&&!!g.forest.ride?.hideNajwa,sleeping=g.forest.ride?.kind==='wake',riding=['cross','gate','guide'].includes(g.forest.ride?.kind)
  if((s.flags.tree||s.scene==='night')&&!sleeping){
   // During a scripted walk (boarding the raft, a cave gate, Daffa's lead) the steps win over the talking pose.
   const companion=g.d,stepping=riding&&['walk','jump'].includes(companion.state);const state=s.complete&&!g.forest.active||g.forest.training?.seated||g.forest.capital.camping?'sit':g.encounter.stage||stepping?companion.state:cine.running?(cine.mode==='ending'?'sit':cine.mode==='block'?(cine.elapsed<.72?'run':'guard'):cine.who==='Daffa'?'talk':'idle'):companion.state
   const stride=['walk','run'].includes(state)&&(!cine.running||stepping)&&!g.encounter.stage
   const poseProgress=stride?(companion.distance/47)%1:state==='light'&&!g.encounter.stage?companion.hold??1-companion.timer/.31:undefined
   this.actor('daffa',companion.x,companion.y,state,cine.running&&!g.encounter.stage?direction(companion.x,p.x):companion.face,{progress:poseProgress})
  }
  let pose=p.state,face=p.face
  if(cine.running&&!g.encounter.stage&&!(riding&&['walk','jump'].includes(p.state))){pose=cine.mode==='opening'&&cine.elapsed<4.44?'walk':cine.mode==='ending'?'sit':cine.mode==='block'?'guard':cine.who==='Najwa'?'talk':'idle';if(cine.mode==='ending'||cine.mode==='opening')face=1;else if(cine.focus)face=direction(p.x,cine.focus)}
  if(p.invincible>.25&&p.action!=='dodge'&&!cine.running)c.globalAlpha=.72
  if(cine.running&&cine.mode==='opening'&&cine.elapsed<3.35)wakingSprite(c,cine.elapsed,p.x,p.y,s.equipped)
  else if(!sleeping&&!hidden){if(!cine.running&&!g.config.reduced)for(const gh of crescentGhosts(p)){c.globalAlpha=gh.alpha;this.actor('najwa',p.x+gh.dx,p.y,'heavy',face,{weapon:s.equipped,progress:gh.progress})}
   if(!cine.running&&!g.config.reduced)for(const gh of rushGhosts(p)){c.globalAlpha=gh.alpha;this.actor('najwa',p.x+gh.dx,p.y,'light',face,{weapon:s.equipped,progress:gh.progress})}c.globalAlpha=p.invincible>.25&&p.action!=='dodge'&&!cine.running?.72:1}
  const rush=!cine.running?rushPose(p):null;if(rush)pose=rush.pose
  const cut=!cine.running&&!g.encounter.stage&&pose==='light'&&!rush?comboPose(p):null;p.comboShow=pose==='light'&&!cine.running&&!g.encounter.stage&&!!g.forest.active&&!!s.flags.ii_training
  if(!sleeping&&!hidden&&!(cine.running&&cine.mode==='opening'&&cine.elapsed<3.35))this.actor('najwa',p.x+(cut?.dx||0),p.y,pose,face,{weapon:s.equipped,progress:rush?rush.progress:cut?cut.progress:g.encounter.stage==='core'&&g.encounter.pulse>0?1-g.encounter.pulse/.27:!g.encounter.stage&&!cine.running&&p.action?Math.min(1,p.actionTime/p.duration):undefined});c.globalAlpha=1
  if(!cine.running){drawCrescent(c,p);drawCombo(c,p);drawRush(c,p,g.config.reduced)}
  if(g.forest.active)g.forest.capital.front(c,t)
  if(cine.mode==='tablet'&&cine.running&&cine.index>=2&&cine.index<=5){c.save();c.translate(350,204);c.scale(1.8,1.8);drawProp(c,'unknownSword',0,0,{time:t,active:true});c.restore()}
  if(cine.running&&cine.mode==='throne'&&cine.index>=2&&cine.index<=5){
   c.save();c.translate(403,gy-26);c.scale(1.85,1.85)
   drawProp(c,'map',-12,0,{time:t});drawProp(c,'tablet',13,-2,{time:t,active:true});c.restore()
  }
  if(g.encounter.stage)g.encounter.draw(c)
  if(g.encounter.stage==='core'){
   const point=corePoints[g.encounter.hits]
   if(point){const tx=g.boss.x+point[0]*(g.boss.face>0?-1:1),ty=g.boss.y+point[1],w=$('game').clientWidth,h=$('game').clientHeight,scale=Math.min(w/640,h/360),button=$('coreTarget')
    button.dataset.point=String(g.encounter.hits);button.hidden=!!g.ui.screen;button.style.left=((w-640*scale)/2+(pivot+(tx-Math.round(this.cam)-pivot)*z+shakeX)*scale)+'px'
    button.style.top=((h-360*scale)/2+(py+(ty-py)*z-lift)*scale)+'px'
   }
  }

  for(const part of this.parts){if(!g.ui.screen){const step=cine.running&&cine.mode==='block'&&cine.elapsed<1.25?dt*.27:dt;part.life-=step;part.x+=part.vx*step;part.y+=part.vy*step;part.vy+=120*step}c.fillStyle=part.color;c.fillRect(Math.round(part.x),Math.round(part.y),2,2)}
  this.parts=this.parts.filter(a=>a.life>0)
  c.translate(Math.round(this.cam),0);drawForeground(c,level.art,this.cam,g.time,g.config.reduced);c.restore()
  if(g.forest.active){g.forest.ride?.over?.(c);g.forest.capital.over(c)}
 }
}
