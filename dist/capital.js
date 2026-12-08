// Chapter III runtime (CHAPTER_III.md), driven by Forest: the title, the lessons, rides and boards of the capital
// arc, and its completion. Story data lives in capital-story.js and capital-lines.js.
import {RushLesson} from './capital-lesson.js'
import {SpringBoard} from './capital-boards.js'
import {drawCapitalProp} from './capital-art.js'
const $=id=>document.getElementById(id)
export class Capital{
 constructor(f){this.f=f;this.g=f.g;this.lesson=null}
 get s(){return this.g.s}
 enter(){this.lesson=null}
 goal(){return this.lesson?this.lesson.stage<0?this.f.tr('Spar with Daffa','Latihan tanding sama Daffa'):this.lesson.goal:''}
 after(){const g=this.g,s=this.s,f=this.f
  if(s.scene==='royalroad'&&!s.flags.iii_open){g.keys.clear();g.p.face=1;g.d.face=1
   f.banner(f.tr('CHAPTER III','BAB III'),f.tr('The Unwilting Crown','Mahkota yang Tak Layu'),()=>f.say('iiiOpen',()=>g.flag('iii_open'),{focus:g.p.x+40}),{fade:true});return true}
  // first arrivals: a few words as they walk in
  for(const [scene,flag,key,focus] of [['sendang','iii_sendang','iiiSendang',260],['sendangSpring','iii_spring','iiiSpring',420]])
   if(s.scene===scene&&!s.flags[flag]){g.keys.clear();f.say(key,()=>g.flag(flag),{focus});return true}
  return false}
 // true when Capital took the interaction
 interact(o){const g=this.g,f=this.f
  if(this.lesson){g.notify(this.goal());return true}
  if(o.board==='spring'){new SpringBoard(g,o,()=>f.complete(o));return true}
  if(o.lesson){$('prompt').hidden=true;g.keys.clear();g.p.vx=0;f.say('iiiSpar',()=>{this.lesson=new RushLesson(this,o);this.lesson.begin()},{focus:g.d.x});return true}
  return false}
 tick(dt){const g=this.g,f=this.f,a=this.lesson;if(!a)return
  a.tick(dt)
  if(a.done){this.lesson=null;f.complete(a.o)
   f.banner(f.tr('NEW SWORD ART ACQUIRED','JURUS PEDANG BARU'),f.tr('Dawn Rush · Light arrives before the shadow can move.','Terjang Fajar · Cahaya tiba sebelum bayangan sempat bergerak.'),()=>f.say('iiiRushDone',null,{focus:g.d.x}))}
 }
 draw(c,t){const g=this.g,s=this.s,gy=g.level.ground
  for(const o of g.level.things){if(!o.art||Math.abs(o.x-g.render.cam-320)>360)continue
   if(o.art==='plate7c'){drawCapitalProp(c,'plate7c',o.x,gy-52);const k=Math.round(Math.sin(t*7+o.x)*1.2);c.fillStyle='#3a2a1c';c.fillRect(o.x-1+k,gy-57,1,2)}
   else if(o.art==='crate7c')drawCapitalProp(c,'crate7c',o.x,gy+1)
   // the receiver shows on the bottom of the source pool once its water is down to the mark
   else if(o.art==='receiver'&&s.flags.iii_pools){const y=262;drawCapitalProp(c,'receiver',o.x,y,{alpha:.7})
    c.fillStyle='rgba(60,150,150,.38)';c.fillRect(o.x-12,y-16,24,17)
    for(let i=0;i<3;i++){const w=Math.round(Math.sin(t*2+i*2)*2);c.fillStyle='rgba(220,245,235,.55)';c.fillRect(o.x-9+i*7+w,y-17,4,1)}
    if(!s.flags[o.id]&&Math.floor(t*2.5)%3===0){c.fillStyle='#fff4d6';c.fillRect(o.x+4,y-10,1,3);c.fillRect(o.x+3,y-9,3,1)}}}
  this.lesson?.draw(c,t)
 }
 complete(o){const g=this.g,s=this.s,f=this.f,id=o.id.slice(4)
  if(id==='end'){s.complete=true;s.chapter3Complete=true;s.x=Math.round(g.p.x);f.banner(f.tr('CHAPTER 3 COMPLETED','BAB 3 SELESAI'),'')}}
}
