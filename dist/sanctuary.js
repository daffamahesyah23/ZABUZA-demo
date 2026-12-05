import {seedOrder} from './progression.js'
const ease=t=>t*t*(3-2*t)
const mix=(a,b,t)=>a+(b-a)*t
const mirrorTime=.36
export class Sanctuary{
 constructor(g){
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
  const a=this.turns[index];a.from=a.value;a.to+=1;a.elapsed=0
  s.mirrors[index]=(s.mirrors[index]+1)%3
  this.g.fx('mirror-turn');this.g.persist()
 }
 open(key){
  const g=this.g;this.opening=true;this.gate=0;this.focus=g.level.things.find(o=>o.id==='exit').x
  g.fx(key==='light'?'sun-door':'stone-gate');g.flag(key)
  g.cine.begin(key==='sequence'?[['Najwa','How did you know that?'],['Daffa','Lucky guess.']]:[],()=>{this.focus=null},{mode:'gate',focus:this.focus,lead:1.8})
 }
 tick(dt){
  const g=this.g,s=g.s
  this.failure=Math.max(0,this.failure-dt)
  for(const a of this.turns){a.elapsed=Math.min(mirrorTime,a.elapsed+dt);a.value=mix(a.from,a.to,ease(a.elapsed/mirrorTime))}
  if(s.scene==='light'&&!s.flags.light&&s.mirrors[0]===1&&s.mirrors[1]===2&&this.turns.every(a=>a.elapsed>=mirrorTime))this.open('light')
  if(this.opening){this.gate=Math.min(1,this.gate+dt/1.5);if(this.gate===1)this.opening=false}
 }
}
