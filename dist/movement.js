export const clamp=(value,min,max)=>Math.max(min,Math.min(max,value))
const approach=(value,target,speed)=>value+Math.sign(target-value)*Math.min(Math.abs(target-value),speed)
export function terrain(level,x){if(level.art!=='village')return level.ground;const ramp=Math.max(0,Math.min(1,(x-1080)/80,(1385-x)/80));return level.ground-24*ramp}
export class Player{
 constructor(x,y){Object.assign(this,{x,y,vx:0,vy:0,face:1,onGround:true,coyote:.09,buffer:0,invincible:0,action:'',actionTime:0,duration:0,hit:new Set(),state:'idle',step:0,land:0,attackCooldown:0,dashCooldown:0})}
 start(action,duration){this.action=action;this.actionTime=0;this.duration=duration;this.hit.clear()}
 command(code,s,fx,combat){
  if(code==='Space'){this.buffer=.14;return}
  if(this.action)return
  if(code==='ShiftLeft'&&this.onGround&&this.dashCooldown<=0&&s.stamina>=18){this.dashCooldown=2;this.start('dodge',.32);s.stamina-=18;this.invincible=.34;fx('dodge')}
  if(combat&&code==='KeyJ'&&this.attackCooldown<=0&&s.stamina>=10){this.attackCooldown=.75;this.start('light',.32);s.stamina-=10;fx('light')}
 }
 update(dt,keys,s,level,fx){
  this.attackCooldown=Math.max(0,this.attackCooldown-dt);this.dashCooldown=Math.max(0,this.dashCooldown-dt);this.actionTime+=dt;this.invincible=Math.max(0,this.invincible-dt);this.land-=dt
  if(this.actionTime>=this.duration)this.action=''
  const axis=+(keys.has('KeyD')||keys.has('ArrowRight'))-+(keys.has('KeyA')||keys.has('ArrowLeft'))
  if(axis&&!this.action)this.face=axis
  const target=this.action==='dodge'?this.face*240:axis*(this.action?25:84)
  this.vx=approach(this.vx,target,dt*(axis||this.action?780:920))
  this.x=clamp(this.x+this.vx*dt,17,level.width-15)
  this.coyote=this.onGround?.10:this.coyote-dt;this.buffer-=dt
  if(this.buffer>0&&this.coyote>0&&!this.action){this.vy=-202;this.buffer=0;this.coyote=0;this.onGround=false;fx('jump')}
  const old=this.y;this.vy=Math.min(320,this.vy+520*dt);this.y+=this.vy*dt
  let floor=terrain(level,this.x);if(this.onGround&&this.vy>=0&&Math.abs(this.y-floor)<8)this.y=floor
  for(const [x,dy] of level.platforms||[])if(Math.abs(this.x-x)<37&&old<=level.ground+dy+1&&this.vy>=0)floor=Math.min(floor,level.ground+dy)
  const was=this.onGround;this.onGround=this.y>=floor&&this.vy>=0
  if(this.onGround){this.y=floor;this.vy=0;if(!was){this.land=.12;fx('land')}}
  this.state=this.action||(!this.onGround?(this.vy<0?'jump':'fall'):this.land>0?'land':Math.abs(this.vx)>65?'run':Math.abs(this.vx)>6?'walk':'idle')
  this.step+=Math.abs(this.vx)*dt
  if(this.onGround&&this.step>32){this.step=0;fx(level.art==='bedroom'||level.art==='shop'?'step-wood':level.n==='VI'?'step-stone':'step-grass')}
  s.stamina=Math.min(100,s.stamina+dt*(this.action?5:22));s.x=Math.round(this.x)
 }
 get striking(){return this.action==='light'?this.actionTime>=.08&&this.actionTime<=.23:this.action==='heavy'&&this.actionTime>=.19&&this.actionTime<=.43}
}
export class Companion{
 constructor(x,y){this.x=x;this.y=y;this.state='idle';this.face=1;this.cool=0;this.timer=0;this.action='';this.mode='waiting'}
 update(dt,p,level,enemies,fx){
  this.cool-=dt;this.timer-=dt
  if(this.timer>0){this.state=this.action;return}
  const target=p.x-p.face*36,delta=target-this.x
  const foe=enemies.find(e=>e.hp>1&&Math.abs(e.x-this.x)<49)
  const threat=enemies.find(e=>e.state==='windup'&&Math.abs(e.x-this.x)<45)
  if(threat&&this.cool<.2){this.action='dodge';this.timer=.3;this.x=clamp(this.x-18*Math.sign(threat.x-this.x),12,level.width-15);this.mode='evading'}
  else if(foe&&this.cool<=0){this.action='light';this.face=Math.sign(foe.x-this.x)||1;this.timer=.35;this.cool=2.3;foe.hp=Math.max(1,foe.hp-6);this.mode='assisting';fx('light')}
  else{const speed=Math.abs(delta)>90?145:104,step=Math.abs(delta)>12?Math.sign(delta)*Math.min(Math.abs(delta)-9,speed*dt):0
   this.x=clamp(this.x+step,10,level.width-10);if(step)this.face=Math.sign(step);this.state=step?(Math.abs(delta)>58?'run':'walk'):'idle';this.mode=step?(speed>110?'catching up':'following'):'waiting'
  }
  let dest=terrain(level,this.x)
  for(const [x,dy] of level.platforms||[])if(Math.abs(this.x-x)<34)dest=level.ground+dy
  this.y=approach(this.y,dest,dt*155)
 }
}
