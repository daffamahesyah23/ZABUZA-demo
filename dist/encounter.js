import {clamp} from './movement.js'
const blend=(a,b,t)=>a+(b-a)*Math.min(1,Math.max(0,t))
const smooth=t=>{const v=clamp(t,0,1);return v*v*(3-2*v)}
const el=()=>document.getElementById('qte')

// The action prompts own the same world actors and camera as ordinary combat.
export const corePoints=[[-19,-65],[19,-45],[-22,-79],[-11,-32],[8,-68],[-15,-49],[9,-23],[2,-68],[-22,-15],[14,-54]]
export class GuardianSequence{
 constructor(g){this.g=g;this.stage='';this.age=0;this.hits=0;this.pulse=0}
 set(stage){this.stage=stage;this.age=0;this.pulse=0;this.g.mix();el().hidden=true;document.getElementById('coreTarget').hidden=true;this.g.keys.clear()}
 prompt(code,label,ratio){
  const b=el();b.hidden=false;b.querySelector('strong').textContent=code
  b.querySelector('span').textContent=label;b.querySelector('i').style.transform='scaleX('+clamp(ratio,0,1)+')'
 }
 start(final){
  const g=this.g,b=g.boss,p=g.p
  this.set(final?'fatal':'sweep');this.side=p.x<=b.x?-1:1;this.bossStart=b.x;this.bossAnchor=clamp(b.x,190,g.level.width-190);this.heroStart=p.x;this.friendStart=g.d.x;this.contact=false;this.broken=false;this.hits=0
  this.focus=clamp(b.x+this.side*35,0,g.level.width)
  p.vx=0;p.vy=0;p.y=g.level.ground;p.action='';p.face=-this.side;g.d.face=-this.side
  b.state='windup';b.move=final?'slam':'slash';b.face=this.side;b.waves=[];b.splinters=[]
  document.getElementById('game').classList.add('cine','encounter');document.getElementById('prompt').hidden=true;g.fx('boss')
 }
 respond(code){
  const g=this.g
  if(this.stage==='evade'&&['ShiftLeft','ShiftRight','tap'].includes(code)){
   this.heroStart=g.p.x;this.set('escaped');g.fx('dodge');return true
  }
  if(this.stage!=='core'||code!=='target')return false
  const target=document.getElementById('coreTarget');if(target.hidden||Number(target.dataset.point)!==this.hits)return false
  target.hidden=true;this.hits++;this.pulse=.27;g.shake=.12;g.fx(this.hits===corePoints.length?'qte-success':'hit')
  const b=g.boss;g.render.burst(b.x+this.side*7,b.y-53,'#eedba3',5+this.hits)
  this.prompt('Tap','Strike the glowing point  ·  '+this.hits+' / '+corePoints.length,this.hits/corePoints.length)
  if(this.hits===corePoints.length){document.getElementById('coreTarget').hidden=true;this.set('fracture');b.hp=0;b.state='collapsing';g.fx('boss-dissolve');g.shake=.42;g.render.burst(b.x,b.y-53,'#e3c58d',26)}
  return true
 }
 finish(){this.set('');this.g.p.state=this.g.s.hp?'idle':'defeat';this.g.d.state='idle';document.getElementById('game').classList.remove('cine','encounter')}
 tick(dt){
  const g=this.g,b=g.boss,p=g.p,d=g.d,side=this.side
  if(['fatal','advance','core','fracture'].includes(this.stage))this.focus=b.x+side*(this.stage==='fatal'?24:5)
  this.age+=this.stage==='fatal'&&this.age>1.05&&this.age<1.85?dt*.35:dt;this.pulse=Math.max(0,this.pulse-dt)
  if(this.stage==='sweep'){
   p.state='guard';if(this.age>.65){this.set('evade');g.fx('qte-cue')}
  }else if(this.stage==='evade'){
   this.prompt('Shift','Dodge the sweep',1-this.age/2.6)
   if(this.age>=2.6){this.set('missed');b.state='strike';g.damage(17,b.face);if(g.s.hp<=0)this.finish()}
  }else if(this.stage==='escaped'||this.stage==='missed'){
   if(this.stage==='escaped'){p.state='dodge';p.x=clamp(blend(this.heroStart,this.heroStart+side*47,smooth(this.age/.4)),18,g.level.width-18)}
   if(this.age>.62){const escaped=this.stage==='escaped';this.finish();b.state=escaped?'exposed':'recover';b.timer=escaped?1.7:.46}
  }else if(this.stage==='fatal'){
   b.x=blend(this.bossStart,this.bossAnchor,smooth(this.age/.8));p.x=blend(this.heroStart,b.x+side*54,smooth(this.age/.8));p.state='guard'
   d.x=blend(this.friendStart,b.x+side*33,smooth((this.age-.52)/.65));d.state=this.age<1.13?'run':'guard'
   if(this.age>=1.18&&!this.contact){this.contact=true;b.state='strike';g.fx('blade-clash');g.shake=.24;g.render.burst(d.x-side*9,b.y-33,'#ffe8a5',17)}
   if(this.age>=1.58&&!this.broken){this.broken=true;g.shake=.2;this.breakX=d.x-side*11;this.breakY=b.y-32;g.fx('blade-fracture');g.render.burst(d.x-side*11,b.y-32,'#c8d7d0',7)}
   if(this.broken){d.x=blend(b.x+side*33,b.x+side*88,smooth((this.age-1.58)/.64));d.state='hurt'}
   if(this.age>=2.5){this.set('line');b.state='exposed';g.cine.begin([['Daffa','Najwa! Finish it!']],()=>{
    this.heroStart=p.x;this.set('advance');document.getElementById('game').classList.add('cine');g.fx('qte-cue')
   },{focus:this.focus,mode:'finishLine'})}
  }else if(this.stage==='line'){g.cine.tick(dt)}
  else if(this.stage==='advance'){
   p.state='run';p.x=blend(this.heroStart,b.x+side*23,smooth(this.age/.57))
   if(this.age>.6){this.set('core');this.prompt('Tap','Strike the glowing point  ·  0 / 10',0)}
  }else if(this.stage==='core'){
   const strike=this.pulse>0?Math.sin(Math.PI*(1-this.pulse/.27)):0
   p.state=this.pulse>0?'heavy':'guard';p.y=b.y-17*strike;p.x=b.x+side*(23-8*strike)
  }
  else if(this.stage==='fracture'){
   p.state=this.age<.6?'heavy':'guard';p.y=b.y-Math.max(0,1-this.age/.5)*8;d.state='idle'
   if(this.age>2.25){b.state='gone';this.finish();g.bossWon()}
  }
 }
 draw(c){
  const g=this.g,b=g.boss,d=g.d,side=this.side
  if(this.broken){c.save();c.fillStyle='#c6c7af';c.translate(Math.round(d.x-side*6),d.y-13);c.rotate(side*.7);c.fillRect(-1,-5,2,5);c.fillStyle='#a58959';c.fillRect(-3,0,6,2);c.restore()
   const t=this.stage==='fatal'?Math.max(0,this.age-1.58):1
   const x=this.breakX+side*(5+31*Math.min(1,t)),y=Math.min(b.y-2,this.breakY-42*t+84*t*t)
   c.save();c.translate(Math.round(x),Math.round(y));c.rotate(side*(.55+Math.min(t,1)*4));c.fillStyle='#c3cfcb';c.fillRect(-1,-9,2,11);c.fillStyle='#f2e5c5';c.fillRect(-1,-10,1,4);c.restore()
  }
  if(['line','advance','core','fracture'].includes(this.stage)){
   const radius=this.stage==='fracture'?Math.max(0,7-this.age*16):4+Math.sin(g.time*6)+this.pulse*8
   const x=b.x+(b.face>0?-14:14),y=b.y-54
   c.save();c.translate(Math.round(x),Math.round(y));c.rotate(Math.PI/4);c.fillStyle='#a8c8ad';c.fillRect(-radius,-radius,2*radius,2*radius);c.fillStyle='#ffe9af';c.fillRect(-radius/2,-radius/2,radius,radius);c.restore()
  }
 }
}
