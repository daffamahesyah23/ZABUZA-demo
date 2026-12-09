export const clamp=(value,min,max)=>Math.max(min,Math.min(max,value))
export const basicAttackCooldown=.35
// Dawn Rush timing (s): wind-up until `dash`, the dash until `cut`, the cut and recovery until `end`; `reach` in px.
export const RUSH={dash:.25,cut:.45,end:.67,reach:84,area:44,power:1.8}
const approach=(value,target,speed)=>value+Math.sign(target-value)*Math.min(Math.abs(target-value),speed)
export function terrain(level,x){
 // Chapter II paintings with banks at different heights carry a piecewise-linear foot line.
 if(level.profile){const q=level.profile;if(x<=q[0][0])return q[0][1];for(let i=1;i<q.length;i++)if(x<=q[i][0]){const [x0,y0]=q[i-1],[x1,y1]=q[i];return Math.round(y0+(y1-y0)*(x-x0)/(x1-x0))}return q[q.length-1][1]}
 if(level.art!=='village')return level.ground
 // The planks run from x=1120 to 1376. The sandy banks meet them at either end.
 const rise=clamp(Math.min((x-1092)/28,(1404-x)/28),0,1)
 return level.ground-8*rise
}
export class Player{
 constructor(x,y){Object.assign(this,{x,y,vx:0,vy:0,face:1,onGround:true,coyote:.09,buffer:0,invincible:0,action:'',actionTime:0,duration:0,hit:new Set(),state:'idle',step:0,land:0,attackCooldown:0,dashCooldown:0})}
 start(action,duration){this.action=action;this.actionTime=0;this.duration=duration;this.hit.clear()}
 command(code,s,fx,combat){
  if(code==='Space'){this.buffer=.14;return}
  if(this.action)return
  if(code==='ShiftLeft'&&this.onGround&&this.dashCooldown<=0&&s.stamina>=18){this.dashCooldown=2;this.start('dodge',.32);s.stamina-=18;this.invincible=.34;fx('dodge')}
  if(combat&&code==='KeyJ'&&this.attackCooldown<=0&&s.stamina>=10){this.attackCooldown=basicAttackCooldown;this.start('light',basicAttackCooldown);s.stamina-=10;fx('light')
   // After Bayu's lesson the plain attack looks like a three-cut string (crescent-fx.js `comboPose`); damage, reach and timing are unchanged.
   this.combo=s.chapter>=2&&s.flags?.ii_training&&this.sinceLight<1.1?((this.combo||0)+1)%3:0;this.sinceLight=0}
 }
 crescent(s,fx){
  if(this.action||this.crescentCool>0||s.stamina<25)return false
  this.start('heavy',.59);s.stamina-=25;this.crescentCool=6;fx('crescent');return true
 }
 // Dawn Rush (Chapter III, K): one press. The short wind-up is part of the animation, then she dashes about 48 px
 // through everything in her path and ends on a wide cut (dawn-rush.js draws it, combat.js lands it).
 rush(s,fx){
  if(this.action||this.rushCool>0||s.stamina<20||!this.onGround)return false
  this.start('rush',RUSH.end);this.rushFrom=this.x;this.rushDashed=false;s.stamina-=20;this.rushCool=5;this.vx=0;fx('rush-charge');return true
 }
 update(dt,keys,s,level,fx){
  this.crescentCool=Math.max(0,(this.crescentCool||0)-dt);this.rushCool=Math.max(0,(this.rushCool||0)-dt)
  this.sinceLight=(this.sinceLight??9)+dt
  this.attackCooldown=this.attackCooldown<=dt+1e-9?0:this.attackCooldown-dt;this.dashCooldown=Math.max(0,this.dashCooldown-dt);this.actionTime+=dt;this.invincible=Math.max(0,this.invincible-dt);this.land-=dt
  if(this.actionTime+1e-9>=this.duration)this.action=''
  const axis=+(keys.has('KeyD')||keys.has('ArrowRight'))-+(keys.has('KeyA')||keys.has('ArrowLeft'))
  if(axis&&!this.action)this.face=axis
  const target=this.action==='dodge'?this.face*240:axis*(this.action?25:84)
  this.vx=approach(this.vx,target,dt*(axis||this.action?780:920))
  if(this.action==='rush'){this.vx=0;const k=this.actionTime
   if(k>=RUSH.dash&&k<RUSH.cut){if(!this.rushDashed){this.rushDashed=true;this.rushFrom=this.x;fx('rush')}this.x+=this.face*RUSH.reach/(RUSH.cut-RUSH.dash)*dt;this.invincible=Math.max(this.invincible,.06)}}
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
 get striking(){return this.action==='light'?this.actionTime>=.06&&this.actionTime<=.17:this.action==='rush'?this.actionTime>=RUSH.dash&&this.actionTime<=RUSH.cut+.06:this.action==='heavy'&&this.actionTime>=.19&&this.actionTime<=.43}
}
export class Companion{
 constructor(x,y){
  Object.assign(this,{x,y,vx:0,distance:0,state:'idle',face:1,cool:0,timer:0,target:null,mode:'waiting'})
 }
 update(dt,p,level,enemies,fx,boss=null,dagger=false){
  this.cool=Math.max(0,this.cool-dt)
  if(this.timer>0){
   this.timer=Math.max(0,this.timer-dt)
   if(this.target&&this.timer<=.17){
    const e=this.target
    if(e.hp>1&&!e.shield&&Math.abs(e.x-this.x)<=46&&Math.abs(this.y-e.y)<52)e.hp-=Math.min(1,e.hp-1)
    this.target=null
   }
   if(this.timer>0)return
  }
  let foe=null,nearest=118
  for(const e of boss?[...enemies,boss]:enemies){
   const distance=Math.abs(e.x-this.x)
   if(e.hp>1&&distance<nearest&&Math.abs(p.x-e.x)<135){foe=e;nearest=distance}
  }
  if(foe&&nearest<=38&&this.cool===0&&Math.abs(this.y-foe.y)<52){
   this.state='light';this.mode='assisting';this.face=Math.sign(foe.x-this.x)||this.face
   this.target=foe;this.timer=.31;this.cool=dagger?1.6:.76;this.vx=0;fx('light');return
  }
  const side=foe?(Math.sign(this.x-foe.x)||-p.face):0
  const goal=foe?foe.x+side*31:p.x-p.face*36,delta=goal-this.x
  const limit=Math.abs(delta)>90?145:104
  const velocity=clamp(delta*5,-limit,limit)
  this.vx=approach(this.vx,velocity,680*dt)
  const step=this.vx*dt
  this.x=clamp(this.x+step,10,level.width-10);this.distance+=Math.abs(step)
  const speed=Math.abs(this.vx)
  if(speed>5)this.face=Math.sign(this.vx)
  this.state=speed>65?'run':speed>5?'walk':'idle'
  this.mode=foe?'closing in':speed>108?'catching up':speed>5?'following':'waiting'
  let floor=terrain(level,this.x)
  for(const [x,dy] of level.platforms||[])if(Math.abs(this.x-x)<34)floor=level.ground+dy
  this.y=approach(this.y,floor,dt*155)
 }
}
