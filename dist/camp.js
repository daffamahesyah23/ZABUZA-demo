// Campfire Hill, the morning after the Hollow Guardian (CHAPTER_II_REVISION.md §3).
// The wake-up uses the approved sprites: the sit pose lowered to the ground is sleep (its
// closed-eye frame), the same sit pose raised is sitting up, and the landing row is standing.
import {drawActor} from './actors.js'
export const CAMP={fire:330,najwa:300,daffa:372}
// Seconds from the scene's first frame: hold, Daffa sits up, stands, then Najwa.
const T={daffaUp:1.6,daffaSit:2.5,daffaStand:3.3,najwaUp:4.5,najwaSit:5.4,najwaStand:6.3,end:7.1}
const ease=k=>{k=Math.min(1,Math.max(0,k));return k*k*(3-2*k)}
export class Wake{
 constructor(){this.t=0}
 get done(){return this.t>=T.end}
 tick(dt){this.t=Math.min(T.end,this.t+dt)}
 // One sleeper: lying (k=0) to sitting (k=1), then a short landing-row rise to standing.
 person(c,kind,x,y,face,up,sit,stand,time,weapon){
  if(this.t>=stand){drawActor(c,kind,x,y,{state:'land',face,weapon,progress:Math.min(.99,.25+(this.t-stand)/.8)});return}
  const k=ease((this.t-up)/(sit-up)),asleep=this.t<up
  // Lowered onto the back: the seat pivots on the mat, so the body rests on it rather than below it.
  c.save();c.translate(Math.round(x),Math.round(y-7*(1-k)));c.rotate((1-k)*face*-Math.PI/2)
  if(asleep)c.scale(1+.025*Math.sin(time*1.7+x),1)
  // The sheathed blade lies beside the sleeper; it is not drawn rotated into the ground.
  drawActor(c,kind,0,0,{state:'sit',face,weapon:k<.6?undefined:weapon,progress:asleep?.93:undefined,time})
  c.restore()
  // The blanket stays over the legs until the sleeper sits up.
  if(k<.35){const a=1-k/.35;c.globalAlpha=a;blanket(c,x,y,face,kind==='najwa'?['#5e6f63','#7f907f','#3f4b44']:['#76583f','#9b7a56','#4f3b2b']);c.globalAlpha=1}
 }
 draw(c,g,time){
  const gy=g.level.ground,weapon=g.s.equipped
  this.person(c,'daffa',CAMP.daffa,gy,-1,T.daffaUp,T.daffaSit,T.daffaStand,time)
  this.person(c,'najwa',CAMP.najwa,gy,1,T.najwaUp,T.najwaSit,T.najwaStand,time,weapon)
 }
}
const px=(c,color,x,y,w=1,h=1)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
function blanket(c,x,y,face,[base,light,dark]){
 // Covers the feet and legs of a sleeper whose head points away from `face`.
 const left=face>0?x-15:x-2
 px(c,dark,left,y-6,18,6);px(c,base,left+1,y-7,16,6);px(c,light,left+2,y-7,14,1)
 for(let i=0;i<3;i++)px(c,dark,left+4+i*5,y-5,1,4)
}
// Bedding laid beside the cold fire until the camp is packed.
export function drawCamp(c,g,time){
 const gy=g.level.ground,s=g.s
 if(!s.flags.ii_pack){
  mat(c,CAMP.najwa-11,gy,['#5e6f63','#7f907f','#3f4b44'],-1)
  mat(c,CAMP.daffa+11,gy,['#76583f','#9b7a56','#4f3b2b'],1)
  // Najwa's sword rests by her mat until she rises with it.
  if(g.forest.ride?.kind==='wake'&&g.forest.ride.wake.t<5.2){px(c,'#3b2f26',CAMP.najwa-29,gy-2,8,2);px(c,'#9fa4a0',CAMP.najwa-21,gy-2,16,1);px(c,'#c9a35e',CAMP.najwa-22,gy-3,1,4)}
 }else{
  // Rolled and strapped once Daffa has packed them.
  roll(c,CAMP.daffa+26,gy,['#76583f','#9b7a56','#4f3b2b']);roll(c,CAMP.daffa+39,gy,['#5e6f63','#7f907f','#3f4b44'])
 }
 coldFire(c,CAMP.fire,gy,time,g.config.reduced)
}
// A woven sleeping mat with a rolled cloth for a pillow at the head end (`head` −1 left, +1 right).
function mat(c,x,y,[base,light,dark],head){
 px(c,'#26301f',x-19,y-1,38,2);px(c,dark,x-18,y-4,36,4);px(c,base,x-17,y-5,34,4);px(c,light,x-16,y-5,32,1)
 for(let i=-14;i<16;i+=5)px(c,dark,x+i,y-4,1,3)
 const hx=x+head*15;px(c,'#8c7d62',hx-4,y-9,8,5);px(c,'#d9c9a2',hx-3,y-9,6,3);px(c,'#b4a07b',hx-3,y-6,6,1)
}
function roll(c,x,y,[base,light,dark]){px(c,dark,x-6,y-8,12,8);px(c,base,x-5,y-8,10,7);px(c,light,x-4,y-8,8,1);px(c,'#3a2d22',x-2,y-8,1,8);px(c,'#3a2d22',x+2,y-8,1,8);px(c,light,x+5,y-6,1,3)}
// Last night's fire: a ring of stones, charred crossed logs, grey ash and two dying embers.
function coldFire(c,x,y,time,still){
 px(c,'#6f6c63',x-11,y-2,22,2);px(c,'#8f8b7f',x-9,y-3,18,1)
 px(c,'#2d2622',x-9,y-6,14,3);px(c,'#3c322b',x-4,y-8,13,3);px(c,'#57493c',x-8,y-6,5,1);px(c,'#57493c',x+2,y-8,5,1)
 px(c,'#a7a297',x-6,y-4,4,1);px(c,'#bab4a6',x+3,y-5,3,1)
 const glow=still?.6:.45+.35*Math.sin(time*2.3);c.globalAlpha=glow;px(c,'#d8743d',x-2,y-5,2,1);px(c,'#f0a050',x+4,y-6,1,1);c.globalAlpha=1
 for(const [dx,w,tone] of [[-15,5,'#5d5c56'],[-11,4,'#7b7970'],[-6,5,'#6a6962'],[0,4,'#807d73'],[5,5,'#605f58'],[10,4,'#76746b'],[14,4,'#5a5953']]){px(c,'#3c3b37',x+dx,y-3,w,3);px(c,tone,x+dx,y-4,w-1,3);px(c,'#a19e92',x+dx+1,y-4,w-3,1)}
 smoke(c,x,y-9,time,still)
}
// The last thread of smoke from the cold coals drifts toward the river.
function smoke(c,x,y,time,still){
 for(let i=0;i<5;i++){
  const k=still?i/5:((time*.22+i/5)%1),rise=k*46,drift=k*k*14+Math.sin(time*.9+i*1.7)*2
  const size=2+Math.round(k*3);c.globalAlpha=.5*(1-k)*Math.min(1,k*6);px(c,'#e4e2d6',x+drift-size/2,y-rise,size,size)
 }
 c.globalAlpha=1
}
