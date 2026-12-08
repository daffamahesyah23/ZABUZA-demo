// Chapter III runtime (CHAPTER_III.md), driven by Forest: the title, the lessons, rides and boards of the capital
// arc, and its completion. Story data lives in capital-story.js and capital-lines.js.
import {RushLesson} from './capital-lesson.js'
const $=id=>document.getElementById(id)
export class Capital{
 constructor(f){this.f=f;this.g=f.g;this.lesson=null}
 get s(){return this.g.s}
 enter(){this.lesson=null}
 goal(){return this.lesson?this.lesson.stage<0?this.f.tr('Spar with Daffa','Latihan tanding sama Daffa'):this.lesson.goal:''}
 after(){const g=this.g,s=this.s,f=this.f
  if(s.scene==='royalroad'&&!s.flags.iii_open){g.keys.clear();g.p.face=1;g.d.face=1
   f.banner(f.tr('CHAPTER III','BAB III'),f.tr('The Unwilting Crown','Mahkota yang Tak Layu'),()=>f.say('iiiOpen',()=>g.flag('iii_open'),{focus:g.p.x+40}),{fade:true});return true}
  return false}
 // true when Capital took the interaction
 interact(o){const g=this.g,f=this.f
  if(this.lesson){g.notify(this.goal());return true}
  if(o.lesson){$('prompt').hidden=true;g.keys.clear();g.p.vx=0;f.say('iiiSpar',()=>{this.lesson=new RushLesson(this,o);this.lesson.begin()},{focus:g.d.x});return true}
  return false}
 tick(dt){const g=this.g,f=this.f,a=this.lesson;if(!a)return
  a.tick(dt)
  if(a.done){this.lesson=null;f.complete(a.o)
   f.banner(f.tr('NEW SWORD ART ACQUIRED','JURUS PEDANG BARU'),f.tr('Dawn Rush · Light arrives before the shadow can move.','Terjang Fajar · Cahaya tiba sebelum bayangan sempat bergerak.'),()=>f.say('iiiRushDone',null,{focus:g.d.x}))}
 }
 draw(c,t){
  this.lesson?.draw(c,t)
 }
 complete(o){const g=this.g,s=this.s,f=this.f,id=o.id.slice(4)
  if(id==='end'){s.complete=true;s.chapter3Complete=true;s.x=Math.round(g.p.x);f.banner(f.tr('CHAPTER 3 COMPLETED','BAB 3 SELESAI'),'')}}
}
