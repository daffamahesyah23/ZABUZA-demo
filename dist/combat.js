import {clamp,terrain,RUSH} from './movement.js'
// [hp, speed, damage]. Chapter III: the Lily Warden (slow, its lily shield turns every cut but Crescent Break) and
// the Ash Shade (low and quick along the channels); the road's wild boar backs off and charges like the wolf; the
// palace soldier (the guard's own atlas) closes in and thrusts.
const types={bark:[108,39,9],slime:[72,36,7],wolf:[112,112,10],wisp:[80,48,8],warden:[150,30,12],shade:[64,84,7],boar:[96,62,9],soldier:[128,56,10]}
export function spawnEnemies(level,s){
 if(level.enemiesAfter&&!s.flags[level.enemiesAfter])return []
 return (level.enemies||[]).flatMap(([kind,x],i)=>s.kills.includes(s.scene+'.'+i)?[]:[{kind,id:s.scene+'.'+i,x,home:x,y:level.ground,hp:types[kind][0],max:types[kind][0],state:'idle',timer:i*.23,face:-1,flash:0,cycle:0,glide:1.1+i*.2,shield:kind==='warden'}])
}
export function updateEnemies(dt,g){
 const {p,s,level}=g
 // Chapter III (the user's balance pass): Najwa's blade bites harder, and everything that attacks rests longer between blows
 const late=s.chapter>=3,bite=late?1.3:1,rest=late?.6:.21
 for(const e of g.enemies){
  if(e.hp<=0)continue
  e.timer-=dt;e.flash-=dt
  const [,speed,damage]=types[e.kind],delta=p.x-e.x,d=Math.abs(delta)
  let height=e.kind==='wisp'?15+Math.sin(g.time*2+e.home)*3:0
  const lunge=()=>{e.state='strike';e.face=Math.sign(delta)||e.face;e.timer=.19;e.cycle++;e.connected=false}
  if(e.state==='backhop'){
   height=Math.sin(Math.PI*clamp(1-e.timer/.33,0,1))*18;e.x-=e.face*107*dt
   if(e.timer<=0){e.state='charge';e.timer=.42;e.face=Math.sign(delta)||1}
  }else if(e.state==='charge'){
   e.x+=e.face*173*dt
   if(d<43||e.timer<=0)lunge()
  }else if(e.state==='glide'){
   e.x+=e.face*91*dt;height+=Math.sin(Math.PI*clamp(1-e.timer/.39,0,1))*6
   if(e.timer<=0){e.state='hover';e.timer=.42}
  }else if(e.state==='hover'){if(e.timer<=0){e.state='idle';e.glide=1.3}}
  else if(e.state==='recover'){
   if(e.timer<=0){
    if((e.kind==='wolf'||e.kind==='boar')&&d<110){e.state='backhop';e.face=Math.sign(delta)||1;e.timer=.33}
    else if(e.kind==='wisp'){e.face=e.cycle%2?-1:1;e.state='glide';e.timer=.39}
    else e.state='idle'
   }
  }else if(e.dazed>0){e.dazed-=dt;e.state='idle'
  }else if(e.state!=='strike'&&d<250&&e.shield&&Math.sign(delta)&&Math.sign(delta)!==e.face){
   // a shielded warden is slow to turn: its back stays bare for most of a second
   e.turn=(e.turn||0)+dt;e.state='idle';if(e.turn>=.85){e.face=-e.face;e.turn=0}
  }else if(e.state!=='strike'&&d<250){
   e.turn=0;e.face=Math.sign(delta)||1;e.glide-=dt
   if(d<=35)lunge()
   else if(e.kind==='wisp'&&e.glide<=0&&d<100){e.state='glide';e.timer=.39;e.cycle++;e.face=e.cycle%2?1:-1}
   else{e.x+=e.face*speed*dt;e.state='run'}
  }else if(e.state!=='strike')e.state='idle'
  if(e.state==='strike'){
   e.x+=e.face*(e.kind==='wolf'||e.kind==='boar'?180:122)*Math.max(0,e.timer/.19)*dt
   if(!e.connected&&Math.abs(p.x-e.x)<33&&Math.abs(p.y-(terrain(level,e.x)-height))<34&&(p.x-e.x)*e.face>=-13){
    e.connected=true;g.damage(damage,e.face)
   }
   if(e.timer<=0){e.state='recover';e.timer=e.kind==='wisp'?Math.max(.25,rest):rest}
  }
  e.x=clamp(e.x,16,level.width-16);e.y=terrain(level,e.x)-height
  // Dawn Rush cuts everything it passes through, on either side of her, along its short path.
  // A shielded Lily Warden turns every cut and the rush that meets its face; Crescent Break splits the shield.
  // The shield guards only the side the warden faces. A Dawn Rush begun in front of it that carries Najwa through it
  // cuts past the shield's edge and leaves it reeling with her at its bare back; a cut from behind lands as on anything.
  const sword=(s.equipped==='Ancient Iron Sword'?1.25:1)*bite,rushing=p.action==='rush',fromFront=Math.sign((rushing?p.rushFrom:p.x)-e.x)===e.face
  const through=rushing&&fromFront&&(e.x-p.rushFrom)*p.face>2&&(e.x-p.rushFrom)*p.face<RUSH.reach+10
  if(e.shield&&p.striking&&!p.hit.has(e.id)&&Math.abs(p.y-e.y)<52&&Math.abs(e.x-p.x)<(p.action==='heavy'?74:rushing?RUSH.area:45)&&(rushing||(e.x-p.x)*p.face>=-11)&&(p.action==='heavy'||fromFront)){
   p.hit.add(e.id)
   if(through){e.hp-=16*RUSH.power*.5*sword;e.dazed=1.5;e.turn=0;e.state='idle';e.flash=.2;g.impact(e.x,e.y-20);g.fx('clang');g.fx('slash');g.forest?.capital.flanked?.(e)}
   else if(p.action==='heavy'){e.shield=false;e.hp-=20*bite;e.flash=.3;e.state='recover';e.timer=.9;e.x=clamp(e.x+p.face*18,16,level.width-16);g.impact(e.x,e.y-24);g.fx('shield-break')}
   else{e.flash=.05;e.state='recover';e.timer=.3;e.x=clamp(e.x+p.face*6,16,level.width-16);g.fx('clang');g.forest?.capital.guarded(e)}
  }else if(p.striking&&p.action==='rush'&&!p.hit.has(e.id)&&Math.abs(p.y-e.y)<52&&(e.x-Math.min(p.x,p.rushFrom))>-RUSH.area/2&&(e.x-Math.max(p.x,p.rushFrom))<RUSH.area/2){
   p.hit.add(e.id);e.hp-=(e.kind==='bark'?8:16)*RUSH.power*sword;e.x=clamp(e.x+p.face*16,16,level.width-16);e.flash=.15;e.state='recover';e.timer=.45;g.impact(e.x,e.y-18)
  }else if(p.striking&&p.action!=='rush'&&!p.hit.has(e.id)&&Math.abs(p.y-e.y)<52&&(e.x-p.x)*p.face>=-11&&Math.abs(e.x-p.x)<(p.action==='heavy'?74:45)){
   p.hit.add(e.id);e.hp-=(p.action==='heavy'?35.2:e.kind==='bark'?8:16)*sword;e.x=clamp(e.x+p.face*12,16,level.width-16);e.flash=.15;e.state='recover';e.timer=p.action==='heavy'?.55:.24;g.impact(e.x,e.y-18)
  }
  if(e.hp<=0&&!s.kills.includes(e.id)){s.kills.push(e.id);s.exp+=e.kind==='warden'?14:8;g.persist()}
 }
 herd(dt,g)
}
// The road's boars are one herd: the one nearest Najwa leads, the others keep close behind it, a length apart,
// and back off and charge when it does. However they are knocked about, none strays far from the rest.
function herd(dt,{p,level,enemies}){
 const pack=enemies.filter(e=>e.kind==='boar'&&e.hp>0).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x));if(pack.length<2)return
 const lead=pack[0],away=Math.sign(lead.x-p.x)||1,moves=['backhop','charge','strike']
 pack.slice(1).forEach((e,i)=>{const lift=terrain(level,e.x)-e.y
  if(['backhop','charge'].includes(lead.state)&&!moves.includes(e.state)){e.state=lead.state;e.timer=lead.timer;e.face=lead.face}
  const gap=lead.x+away*(18+i*16)-e.x,off=Math.abs(gap)-6
  if(off>0)e.x+=Math.sign(gap)*Math.min(off,(off>24?240:moves.includes(e.state)?60:110)*dt)
  if(!moves.includes(e.state)&&e.state!=='recover'){e.face=Math.sign(p.x-e.x)||e.face;if(off>2)e.state='run'}
  e.x=clamp(e.x,16,level.width-16);e.y=terrain(level,e.x)-lift})
}
export function spawnBoss(){return {x:548,y:300,hp:1460,max:1460,walkDistance:0,state:'sleep',timer:1.8,phase:1,face:-1,turn:0,move:'slam',splinters:[],waves:[],flash:0,blocked:false,finale:false}}
const patterns=[['slam','slash','stomp'],['wave','charge','slash','debris','slam'],['charge','slash','wave','debris','slam']]
export const attacks={charge:'Charging strike',slam:'Overhead slam',slash:'Sword sweep',stomp:'Heavy stomp',wave:'Ground shockwave',debris:'Falling stone'}
export function updateBoss(dt,g){
 const b=g.boss,p=g.p;if(!b||b.hp<=0)return
 b.timer-=dt;b.flash-=dt;b.phase=b.hp>b.max*.67?1:b.hp>b.max*.32?2:3
 for(const wave of b.waves){wave.x+=wave.v*dt;if(!wave.hit&&Math.abs(wave.x-p.x)<15&&p.y>b.y-17){wave.hit=true;g.damage(13,Math.sign(wave.v))}}
 b.waves=b.waves.filter(w=>w.x>0&&w.x<g.level.width)
 for(const rock of b.splinters){
  rock.t-=dt
  if(rock.t<=0){rock.y+=dt*rock.speed;if(!rock.hit&&Math.abs(rock.y-(p.y-15))<26&&Math.abs(p.x-rock.x)<14){
   rock.hit=true;g.damage(14,Math.sign(p.x-rock.x)||1)
  }}
 }
 b.splinters=b.splinters.filter(r=>r.y<b.y+8)
 const delta=p.x-b.x,d=Math.abs(delta)
 if(b.state==='sleep'){if(b.timer<=0){b.state='approach';b.timer=.65}return}
 if(b.state==='approach'){
  b.face=Math.sign(delta)||-1
  if(d>45){const step=(b.phase===3?78:58)*dt;b.x+=b.face*step;b.walkDistance+=step}
  if(b.timer<=0&&(d<140||b.move==='debris')){b.move=patterns[b.phase-1][b.turn++%patterns[b.phase-1].length];b.state='windup';if(b.move==='debris'){b.state='retreat';b.face=1}b.timer=b.phase===3?.8:b.phase===2?.92:1.1;g.fx('boss')}
 }else if(b.state==='retreat'){
  const step=Math.min(Math.max(0,g.level.width-48-b.x),175*dt);b.x+=step;b.walkDistance+=step
  if(b.x>=g.level.width-48){b.face=-1;b.state='windup';b.timer=.72}
 }else if(b.state==='rain'){
  b.nextRock-=dt
  if(b.nextRock<=0&&b.timer>1.2){
   const n=b.volley++,target=clamp(p.x+clamp(p.vx*.28,-22,22),22,g.level.width-22)
   const direction=n%2===0?1:-1
   for(const x of [target,target+direction*77,target-direction*145]){
    if(x>=14&&x<=g.level.width-14)b.splinters.push({x,y:-18,t:.31,speed:365+(n%3)*20})
   }
   b.nextRock+=.52
  }
  if(b.timer<=0){b.state='recover';b.timer=1.45}
 }else if(b.state==='windup'&&b.timer<=0){
  b.state='strike';b.timer=b.move==='charge'?.5:.3;b.chargeHit=false;if(b.move==='slash')b.x=clamp(b.x+b.face*15,32,g.level.width-32);g.shake=.18;g.fx('block')
  if(b.move==='debris'){b.state='rain';b.timer=5;b.volley=0;b.nextRock=0;g.shake=.62;g.fx('stomp')}
  if(b.move==='stomp'||b.move==='wave'){for(const sign of [-1,1])b.waves.push({x:b.x+sign*12,v:sign*(b.move==='wave'?138:90)})}
  if(d<(b.move==='slash'?91:55)&&p.y>b.y-(['stomp','slash','wave'].includes(b.move)?17:62)&&b.move!=='debris'&&(b.move==='stomp'||b.move==='wave'||delta*b.face>=-10))g.damage(b.move==='slam'?29:20,b.face)
 }else if(b.state==='strike'&&b.move==='charge'&&b.timer>0){b.x=clamp(b.x+b.face*160*dt,30,g.level.width-30);if(!b.chargeHit&&Math.abs(b.x-p.x)<37&&(p.x-b.x)*b.face>=-10&&p.y>b.y-32){g.damage(22,b.face);b.chargeHit=true}
 }else if(b.state==='strike'&&b.timer<=0){if(b.phase>=2&&b.move==='slash'){b.state='windup';b.move='slam';b.timer=.66}else{b.state='recover';b.timer=b.phase===3?.82:1.05}}
 else if((b.state==='recover'||b.state==='exposed')&&b.timer<=0){b.state='approach';b.timer=.3}
 if(p.striking&&!p.hit.has('guardian')&&d<68&&delta*p.face<11&&Math.abs(p.y-b.y)<83){
  p.hit.add('guardian');let dmg=p.action==='heavy'?29:14;if(b.state==='exposed'||b.state==='recover')dmg*=1.45;else if(b.state==='windup'||b.state==='approach')dmg*=.56
  b.hp=Math.max(0,b.hp-dmg);b.flash=.15;g.impact(p.x+p.face*25,p.y-26)
  if(b.hp<=b.max*.56&&!b.blocked){b.blocked=true;g.encounter.start(false)}
  else if(b.hp<=b.max*.10&&!b.finale){b.hp=Math.max(1,b.hp);b.finale=true;g.encounter.start(true)}
 }
}
