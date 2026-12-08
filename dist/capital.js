// Chapter III, The Unwilting Crown: what only this chapter does on top of the shared Forest coordinator
// (forest.js calls in here). Story data lives in capital-story.js, dialogue in capital-lines.js.
export class Capital{
 constructor(f){this.f=f;this.g=f.g}
 get s(){return this.g.s}
 // Arriving on the royal road for the first time: the chapter's title card, then the morning talk.
 after(){const g=this.g,s=this.s,f=this.f
  if(s.scene==='royalroad'&&!s.flags.iii_open){g.keys.clear();g.p.face=1;g.d.face=1
   f.banner(f.tr('CHAPTER III','BAB III'),f.tr('The Unwilting Crown','Mahkota yang Tak Layu'),()=>f.say('iiiOpen',()=>g.flag('iii_open'),{focus:g.p.x+40}),{fade:true});return true}
  return false
 }
 complete(o){const g=this.g,s=this.s,f=this.f,id=o.id.slice(4)
  if(id==='end'){s.complete=true;s.chapter3Complete=true;s.x=Math.round(g.p.x);f.banner(f.tr('CHAPTER 3 COMPLETED','BAB 3 SELESAI'),'')}
 }
}
