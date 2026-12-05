import {clamp} from './movement.js'
import {item,tonic} from './progression.js'
const types={slime:[72,36,7,.85],wolf:[112,112,10,.62],wisp:[80,48,8,.8]}
export function spawnEnemies(level,s){
 return (level.enemies||[]).flatMap(([kind,x],i)=>s.kills.includes(s.scene+'.'+i)?[]:[{kind,id:s.scene+'.'+i,x,home:x,y:level.ground,hp:types[kind][0],max:types[kind][0],state:'idle',timer:i*.23,face:-1,flash:0,cycle:0,glide:1.1+i*.2}])
}
export function updateEnemies(dt,g){
 const {p,s,level}=g
 for(const e of g.enemies){
  if(e.hp<=0)continue
  e.timer-=dt;e.flash-=dt
  const [,speed,damage,wind]=types[e.kind],delta=p.x-e.x,d=Math.abs(delta)
  let height=e.kind==='wisp'?15+Math.sin(g.time*2+e.home)*3:0
  if(e.state==='backhop'){
   const t=1-clamp(e.timer/.42,0,1);height=Math.sin(t*Math.PI)*19;e.x-=e.face*98*dt
   if(e.timer<=0){e.state='charge';e.timer=.55;e.face=Math.sign(delta)||1}
  }else if(e.state==='charge'){
   e.x+=e.face*165*dt
   if(d<36||e.timer<=0){e.state='windup';e.timer=wind}
  }else if(e.state==='glide'){
   e.x+=e.face*85*dt;height+=Math.sin(Math.PI*clamp(1-e.timer/.48,0,1))*7
   if(e.timer<=0){e.state='hover';e.timer=.72}
  }else if(e.state==='hover'){if(e.timer<=0){e.state='idle';e.glide=1.45}}
  else if(e.state==='windup'){
   if(e.timer<=0){e.state='strike';e.timer=.22;e.cycle++
    if(d<(e.kind==='wolf'?53:44)&&Math.abs(p.y-e.y)<34&&delta*e.face>=-10)g.damage(damage,e.face)}
  }else if(e.state==='strike'){
   if(e.kind==='wolf')e.x+=e.face*55*dt
   if(e.timer<=0){e.state='recover';e.timer=e.kind==='wisp'?.81:.38}
  }else if(e.state==='recover'){
   if(e.timer<=0){
    if(e.kind==='wolf'&&d<110){e.state='backhop';e.face=Math.sign(delta)||1;e.timer=.42}
    else if(e.kind==='wisp'){e.face=e.cycle%2?-1:1;e.state='glide';e.timer=.48}
    else e.state='idle'
   }
  }else if(d<250){
   e.face=Math.sign(delta)||1;e.glide-=dt
   if(e.kind==='wisp'&&e.glide<=0&&d<100){e.state='glide';e.timer=.48;e.cycle++;e.face=e.cycle%2?1:-1}
   else if(d>27){e.x+=e.face*speed*dt;e.state='run'}else{e.state='windup';e.timer=wind}
  }else e.state='idle'
  e.x=clamp(e.x,16,level.width-16);e.y=level.ground-height
  if(p.striking&&!p.hit.has(e.id)&&Math.abs(p.y-e.y)<52&&(e.x-p.x)*p.face>=-11&&Math.abs(e.x-p.x)<(p.action==='heavy'?55:45)){
   p.hit.add(e.id);e.hp-=(p.action==='heavy'?30:16)*(s.equipped==='Ancient Iron Sword'?1.25:1);e.x=clamp(e.x+p.face*12,16,level.width-16);e.flash=.15;e.state='recover';e.timer=.24;g.impact(e.x,e.y-18)
   if(e.hp<=0){s.kills.push(e.id);s.exp+=8;if(s.kills.length%3===0){item(s,tonic);g.notify('Field tonic found  ·  +1 potion')}g.persist()}
  }
 }
}
export function spawnBoss(){return {x:548,y:300,hp:1100,max:1100,state:'sleep',timer:1.8,phase:1,face:-1,turn:0,move:'slam',splinters:[],waves:[],flash:0,blocked:false,finale:false}}
const patterns=[['slam','slash','stomp'],['wave','charge','slash','debris','slam'],['charge','slash','wave','debris','slam']]
export const attacks={charge:'Charging strike',slam:'Overhead slam',slash:'Sword sweep',stomp:'Heavy stomp',wave:'Ground shockwave',debris:'Falling stone'}
export function updateBoss(dt,g){
 const b=g.boss,p=g.p;if(!b||b.hp<=0)return
 b.timer-=dt;b.flash-=dt;b.phase=b.hp>b.max*.67?1:b.hp>b.max*.32?2:3
 for(const wave of b.waves){wave.x+=wave.v*dt;if(!wave.hit&&Math.abs(wave.x-p.x)<15&&p.y>b.y-17){wave.hit=true;g.damage(10,Math.sign(wave.v))}}
 b.waves=b.waves.filter(w=>w.x>0&&w.x<g.level.width)
 for(const rock of b.splinters){rock.t-=dt;if(rock.t<=0){rock.y+=dt*245;if(!rock.hit&&Math.abs(rock.y-(p.y-15))<24&&Math.abs(p.x-rock.x)<12){rock.hit=true;g.damage(9,1)}}}
 b.splinters=b.splinters.filter(r=>r.y<b.y+10)
 const delta=p.x-b.x,d=Math.abs(delta)
 if(b.state==='sleep'){if(b.timer<=0){b.state='approach';b.timer=.65}return}
 if(b.state==='approach'){
  b.face=Math.sign(delta)||-1
  if(d>45)b.x+=b.face*(b.phase===3?78:58)*dt
  if(b.timer<=0&&(d<140||b.move==='debris')){b.move=patterns[b.phase-1][b.turn++%patterns[b.phase-1].length];b.state='windup';if(b.move==='debris')g.shake=.65;b.timer=b.phase===3?.8:b.phase===2?.92:1.1;g.fx('boss')}
 }else if(b.state==='windup'&&b.timer<=0){
  b.state='strike';b.timer=b.move==='charge'?.5:.3;b.chargeHit=false;if(b.move==='slash')b.x=clamp(b.x+b.face*15,32,g.level.width-32);g.shake=.18;g.fx('block')
  if(b.move==='debris'){for(const [i,off] of [-65,0,70].entries())b.splinters.push({x:p.x+off,y:-15,t:.9+.24*i})}
  if(b.move==='stomp'||b.move==='wave'){for(const sign of [-1,1])b.waves.push({x:b.x+sign*12,v:sign*(b.move==='wave'?138:90)})}
  if(d<(b.move==='slash'?91:55)&&p.y>b.y-(b.move==='stomp'?10:62)&&b.move!=='debris'&&(b.move==='stomp'||b.move==='wave'||delta*b.face>=-10))g.damage(b.move==='slam'?24:16,b.face)
 }else if(b.state==='strike'&&b.move==='charge'&&b.timer>0){b.x=clamp(b.x+b.face*160*dt,30,g.level.width-30);if(!b.chargeHit&&Math.abs(b.x-p.x)<37&&p.y>b.y-32){g.damage(17,b.face);b.chargeHit=true}
 }else if(b.state==='strike'&&b.timer<=0){if(b.phase>=2&&b.move==='slash'){b.state='windup';b.move='slam';b.timer=.66}else{b.state='recover';b.timer=b.phase===3?.82:1.05}}
 else if((b.state==='recover'||b.state==='exposed')&&b.timer<=0){b.state='approach';b.timer=.3}
 if(p.striking&&!p.hit.has('guardian')&&d<68&&delta*p.face<11&&Math.abs(p.y-b.y)<83){
  p.hit.add('guardian');let dmg=p.action==='heavy'?29:14;if(b.state==='exposed'||b.state==='recover')dmg*=1.45;else if(b.state==='windup'||b.state==='approach')dmg*=.56
  b.hp=Math.max(0,b.hp-dmg);b.flash=.15;g.impact(p.x+p.face*25,p.y-26)
  if(b.hp<=b.max*.56&&!b.blocked){b.blocked=true;g.encounter.start(false)}
  else if(b.hp<=b.max*.10&&!b.finale){b.hp=Math.max(1,b.hp);b.finale=true;g.encounter.start(true)}
 }
}
