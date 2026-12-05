import {clamp} from './movement.js'
const types={slime:[28,27,7,.85],wolf:[51,49,11,.59],wisp:[38,36,9,.72]}
export function spawnEnemies(level,s){
 return (level.enemies||[]).flatMap(([kind,x],i)=>s.kills.includes(s.scene+'.'+i)?[]:[{kind,id:s.scene+'.'+i,x,home:x,y:level.ground,hp:types[kind][0],max:types[kind][0],state:'idle',timer:i*.23,face:-1,flash:0}])
}
export function updateEnemies(dt,g){
 const {p,s,level,fx}=g
 for(const e of g.enemies){
  if(e.hp<=0)continue
  e.timer-=dt;e.flash-=dt
  const [max,speed,damage,wind]=types[e.kind],delta=p.x-e.x,d=Math.abs(delta)
  if(e.state==='windup'){
   if(e.timer<=0){e.state='strike';e.timer=.26;if(d<46&&Math.abs(p.y-e.y)<30&&Math.sign(delta||e.face)===e.face)g.damage(damage,e.face)}
  }else if(e.state==='strike'){if(e.timer<=0){e.state='recover';e.timer=.7}}
  else if(e.state==='recover'){if(e.timer<=0)e.state='idle'}
  else if(d<175){e.face=Math.sign(delta)||1
   if(d>26){e.x+=e.face*speed*dt;e.state='run'}else{e.state='windup';e.timer=wind}
  }else e.state='idle'
  e.y=level.ground+(e.kind==='wisp'?-10+Math.sin(g.time*2+e.home)*4:0)
  if(p.striking&&!p.hit.has(e.id)&&Math.abs(p.y-e.y)<52&&delta*p.face<=11&&d<(p.action==='heavy'?55:45)){
   p.hit.add(e.id);e.hp-=(p.action==='heavy'?30:16)*(s.equipped==='Ancient Iron Sword'?1.25:1);e.x=clamp(e.x+p.face*13,16,level.width-16);e.flash=.15;e.state='recover';e.timer=.35;g.impact(e.x,e.y-18)
   if(e.hp<=0){s.kills.push(e.id);s.exp+=8;if(s.kills.length%3===0){s.potions++;g.notify('Field tonic found  ·  +1 potion')}g.persist()}
  }
 }
}
export function spawnBoss(){return {x:548,y:300,hp:330,max:330,state:'sleep',timer:1.8,phase:1,face:-1,turn:0,move:'slam',splinters:[],waves:[],flash:0,blocked:false}}
const patterns=[['slam','slash','stomp'],['wave','slash','debris','slam'],['slash','wave','debris','slam']]
export const attacks={slam:'Overhead slam',slash:'Sword sweep',stomp:'Heavy stomp',wave:'Ground shockwave',debris:'Falling stone'}
export function updateBoss(dt,g){
 const b=g.boss,p=g.p;if(!b||b.hp<=0)return
 b.timer-=dt;b.flash-=dt;b.phase=b.hp>220?1:b.hp>99?2:3
 for(const wave of b.waves){wave.x+=wave.v*dt;if(!wave.hit&&Math.abs(wave.x-p.x)<15&&p.y>b.y-17){wave.hit=true;g.damage(13,Math.sign(wave.v))}}
 b.waves=b.waves.filter(w=>w.x>0&&w.x<g.level.width)
 for(const rock of b.splinters){rock.t-=dt;if(rock.t<=0){rock.y+=dt*245;if(!rock.hit&&Math.abs(rock.y-(p.y-15))<24&&Math.abs(p.x-rock.x)<12){rock.hit=true;g.damage(12,1)}}}
 b.splinters=b.splinters.filter(r=>r.y<b.y+10)
 const delta=p.x-b.x,d=Math.abs(delta)
 if(b.state==='sleep'){if(b.timer<=0){b.state='approach';b.timer=.65}return}
 if(b.state==='approach'){
  b.face=Math.sign(delta)||-1
  if(d>45)b.x+=b.face*(b.phase===3?61:46)*dt
  if(b.timer<=0&&(d<82||b.move==='debris')){b.move=patterns[b.phase-1][b.turn++%patterns[b.phase-1].length];b.state='windup';b.timer=b.phase===3?.64:b.phase===2?.87:1.08;g.fx('boss')}
 }else if(b.state==='windup'&&b.timer<=0){
  b.state='strike';b.timer=.32;g.shake=.18;g.fx('block')
  if(b.move==='debris'){for(const [i,off] of [-65,0,70].entries())b.splinters.push({x:p.x+off,y:72,t:.24*i})}
  if(b.move==='stomp'||b.move==='wave'){for(const sign of [-1,1])b.waves.push({x:b.x+sign*12,v:sign*(b.move==='wave'?138:90)})}
  if(d<(b.move==='slash'?91:55)&&p.y>b.y-(b.move==='stomp'?10:62)&&b.move!=='debris')g.damage(b.move==='slam'?24:16,b.face)
 }else if(b.state==='strike'&&b.timer<=0){b.state='recover';b.timer=b.phase===3?.85:1.2}
 else if((b.state==='recover'||b.state==='exposed')&&b.timer<=0){b.state='approach';b.timer=.3}
 if(p.striking&&!p.hit.has('guardian')&&d<68&&delta*p.face<11&&Math.abs(p.y-b.y)<83){
  p.hit.add('guardian');let dmg=p.action==='heavy'?29:14;if(b.state==='exposed')dmg*=2
  b.hp=Math.max(0,b.hp-dmg);b.flash=.15;g.impact(p.x+p.face*25,p.y-26)
  if(b.hp<=99&&!b.blocked){b.hp=Math.max(80,b.hp);b.blocked=true;g.blockBeat()}
  else if(!b.hp){g.bossWon()}
 }
}
