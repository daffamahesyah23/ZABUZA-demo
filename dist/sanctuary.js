import {seedOrder} from './progression.js'
const ease=t=>t*t*(3-2*t)
const mix=(a,b,t)=>a+(b-a)*t
const mirrorTime=.36
export const lightStops=[2,1,1]
export const mirrorPositions=6
const wrap=value=>(value%mirrorPositions+mirrorPositions)%mirrorPositions
export function scrambledMirrors(){
 // Reverse a sequence of linked turns so every layout has a known solution.
 const turns=[2+Math.floor(Math.random()*3),2+Math.floor(Math.random()*4),2+Math.floor(Math.random()*4)]
 return lightStops.map((stop,i)=>wrap(stop-turns[i]-(turns[i-1]??0)))
}
export function lightPath(level,turns){
 const mirrors=level.things.filter(o=>o.prop==='mirror').map(o=>[o.x,level.ground+(o.dy||0)-22])
 const door=level.things.find(o=>o.prop==='sunDoor'),end=[door.x,level.ground-69]
 const points=[[135,-390],...mirrors,end]
 const angles=mirrors.map((m,i)=>{
  const incoming=Math.atan2(m[1]-points[i][1],m[0]-points[i][0])
  const outgoing=Math.atan2(points[i+2][1]-m[1],points[i+2][0]-m[0])
  return (incoming+outgoing)/2+(turns[i].value-lightStops[i])*Math.PI/mirrorPositions
 })
 const ray=points.slice(0,2)
 for(let i=0;i<mirrors.length;i++){
  const [origin,m]=ray.slice(-2),next=points[i+2]
  const angle=2*angles[i]-Math.atan2(m[1]-origin[1],m[0]-origin[0])
  const dx=Math.cos(angle),dy=Math.sin(angle),tx=next[0]-m[0],ty=next[1]-m[1]
  if(tx*dx+ty*dy>0&&Math.abs(tx*dy-ty*dx)<3){ray.push(next);continue}
  let length=1000
  if(dy>.001)length=Math.min(length,(level.ground-m[1])/dy)
  ray.push([m[0]+length*dx,m[1]+length*dy]);break
 }
 return {ray,angles}
}
export class Sanctuary{
 constructor(g){
  if(g.s.scene==='light'&&!g.s.flags.light&&!g.s.flags.mirrorsScrambled){
   g.s.mirrors=scrambledMirrors();g.s.flags.mirrorsScrambled=true
  }
  this.g=g;this.failure=0;this.failedTrial=[];this.turns=g.s.mirrors.map(value=>({from:value,to:value,value,elapsed:mirrorTime}))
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
  for(const dial of [index,index+1]){
   const a=this.turns[dial];if(!a)continue
   a.from=a.value;a.to+=1;a.elapsed=0;s.mirrors[dial]=wrap(s.mirrors[dial]+1)
  }
  this.g.fx('mirror-turn');this.g.persist()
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
  if(s.scene==='light'&&!s.flags.light&&s.mirrors.every((v,i)=>v===lightStops[i])&&this.turns.every(a=>a.elapsed>=mirrorTime))this.open('light')
  if(this.opening){this.gate=Math.min(1,this.gate+dt/1.5);if(this.gate===1)this.opening=false}
 }
}
