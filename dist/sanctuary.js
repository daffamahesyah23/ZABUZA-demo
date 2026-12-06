import {seedOrder} from './progression.js'
const ease=t=>t*t*(3-2*t)
const mix=(a,b,t)=>a+(b-a)*t
const mirrorTime=.36
export const lightStops=[0,0,0,0]
const wrap=value=>(value+4)%4
// The spindle selects the next gear on even stops and the previous gear on odd stops.
const gearDirection=stop=>stop%2===0?1:-1
export function linkedTurn(stops,index){
 const direction=gearDirection(stops[index]),linked=wrap(index+direction)
 return stops.map((stop,i)=>i===index?wrap(stop+1):i===linked?wrap(stop+direction):stop)
}

// Walk backwards from the solved layout to find the shortest solution to each layout.
function findScrambles(){
 const queue=[{stops:lightStops,depth:0}]
 const seen=new Set([lightStops.join('')])
 for(const {stops,depth} of queue){
  for(let index=0;index<4;index++){
   const previous=stops.slice()
   previous[index]=wrap(previous[index]-1)
   const direction=gearDirection(previous[index]),linked=wrap(index+direction)
   previous[linked]=wrap(previous[linked]-direction)
   const key=previous.join('')
   if(seen.has(key))continue
   seen.add(key)
   queue.push({stops:previous,depth:depth+1})
  }
 }
 return queue.filter(({depth})=>depth>=5).map(({stops})=>stops)
}
const scrambles=findScrambles()
export function scrambledMirrors(random=Math.random){
 return scrambles[Math.floor(random()*scrambles.length)].slice()
}
const makeTurns=stops=>stops.map(value=>({from:value,to:value,value,elapsed:mirrorTime}))
const dot=([x,y],[u,v])=>x*u+y*v
const cross=([x,y],[u,v])=>x*v-y*u
const vector=(from,to)=>[to[0]-from[0],to[1]-from[1]]
export function lightPath(level,turns){
 const mirrors=level.things.filter(o=>o.prop==='mirror').map(o=>[o.x,level.ground+(o.dy||0)-22])
 const door=level.things.find(o=>o.prop==='sunDoor')
 const source=[135,-390],end=[door.x,level.ground-69]
 const points=[source,...mirrors,end]
 const angles=mirrors.map((center,i)=>{
  const incoming=vector(points[i],center),outgoing=vector(center,points[i+2])
  let base=(Math.atan2(incoming[1],incoming[0])+Math.atan2(outgoing[1],outgoing[0]))/2
  if(dot(incoming,[Math.sin(base),-Math.cos(base)])>0)base+=Math.PI
  return base+turns[i].value*Math.PI/2
 })

 const ray=[source],reflections=new Set()
 let origin=source
 const incoming=vector(source,mirrors[0]),length=Math.hypot(...incoming)
 let direction=incoming.map(value=>value/length)
 let reached=false
 for(let bounce=0;bounce<12;bounce++){
  let distance=Infinity,hit=-1
  for(const [i,center] of mirrors.entries()){
   const tangent=[Math.cos(angles[i]),Math.sin(angles[i])]
   const offset=vector(origin,center),denominator=cross(direction,tangent)
   if(Math.abs(denominator)<1e-6)continue
   const alongRay=cross(offset,tangent)/denominator
   const alongMirror=cross(offset,direction)/denominator
   if(alongRay>.01&&alongRay<distance&&Math.abs(alongMirror)<=11){
    distance=alongRay
    hit=i
   }
  }
  const receiver=vector(origin,end),forward=dot(receiver,direction)
  if(forward>0&&forward<=distance&&Math.abs(cross(receiver,direction))<4){
   ray.push(end)
   reached=reflections.size===mirrors.length
   break
  }
  if(hit===-1){
   const [dx,dy]=direction
   const horizontal=dx>0?(level.width-origin[0])/dx:dx<0?-origin[0]/dx:Infinity
   const vertical=dy>0?(level.ground-origin[1])/dy:dy<0?(-400-origin[1])/dy:Infinity
   distance=Math.min(horizontal,vertical)
  }
  origin=[origin[0]+direction[0]*distance,origin[1]+direction[1]*distance]
  ray.push(origin)
  if(hit===-1)break
  const normal=[Math.sin(angles[hit]),-Math.cos(angles[hit])]
  const incidence=dot(direction,normal)
  if(incidence>=0)break // The copper backing absorbs the ray.
  reflections.add(hit)
  direction=direction.map((value,i)=>value-2*incidence*normal[i])
 }
 return {ray,angles,reached}
}
export class Sanctuary{
 constructor(g){
  if(g.s.scene==='light'&&!g.s.mirrorStart){
   g.s.mirrorStart=g.s.flags.light?lightStops.slice():scrambledMirrors()
   g.s.mirrors=g.s.mirrorStart.slice()
  }
  this.g=g;this.failure=0;this.failedTrial=[];this.turns=makeTurns(g.s.mirrors)
  this.gate=g.s.flags[g.s.scene]?1:0;this.opening=false;this.focus=null
 }
 press(id){
  const {s}=this.g
  if(s.flags.sequence||this.failure>0||s.seedTrial.includes(id))return
  s.seedTrial.push(id);this.g.fx('puzzle')
  if(s.seedTrial.length===3){
   const correct=seedOrder.every((stone,i)=>stone===s.seedTrial[i])
   this.failedTrial=[...s.seedTrial];s.seedTrial=[]
   if(correct){this.open('sequence');this.g.fx('seed-complete')}
   else{this.failure=.88;this.g.fx('seed-fail')}
  }
  this.g.persist()
 }
 turn(index){
  const {s}=this.g;if(s.flags.light)return
  const next=linkedTurn(s.mirrors,index)
  for(const [dial,a] of this.turns.entries()){
   if(next[dial]===s.mirrors[dial])continue
   a.from=a.value;a.to+=wrap(next[dial]-s.mirrors[dial])===1?1:-1;a.elapsed=0
  }
  s.mirrors=next
  this.g.fx('mirror-turn');this.g.persist()
 }
 reset(){
  const {s}=this.g
  if(s.flags.light)return
  s.mirrors=s.mirrorStart.slice()
  this.turns=makeTurns(s.mirrors)
  this.g.fx('mirror-turn')
  this.g.persist()
 }
 open(key){
  const g=this.g;if(g.s.flags[key]||this.opening)return;this.opening=true;this.gate=0;this.focus=g.level.things.find(o=>o.id==='exit').x
  g.fx(key==='light'?'sun-door':'stone-gate');g.flag(key)
  g.cine.begin([],()=>{this.focus=null},{mode:'gate',focus:this.focus,lead:1.8})
 }
 tick(dt){
  const g=this.g,s=g.s
  this.failure=Math.max(0,this.failure-dt)
  for(const a of this.turns){a.elapsed=Math.min(mirrorTime,a.elapsed+dt);a.value=mix(a.from,a.to,ease(a.elapsed/mirrorTime))}
  if(s.scene==='light'&&!s.flags.light&&this.turns.every(a=>a.elapsed>=mirrorTime)&&lightPath(g.level,this.turns).reached)this.open('light')
  if(this.opening){this.gate=Math.min(1,this.gate+dt/1.5);if(this.gate===1)this.opening=false}
 }
}
