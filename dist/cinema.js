import {drawPortrait} from './actors.js'
import {drawCrownPortrait} from './crown.js'
const portraitKind={Fatih:'fatih',Ilham:'ilham',Sari:'sari',Danu:'danu',Nisa:'nisa','Pak Wiryo':'wiryo',Gendis:'gendis','Mbok Sekar':'sekar',Guard:'guard','Pak Tarno':'tarno','Ki Harsa':'harsa','Bu Ratna':'ratna','Tabib Wisesa':'wisesa','Archivist Pranata':'pranata','Pak Karta':'karta','Mak Sumi':'sumi',Ayu:'ayu','Pak Darto':'darto','Mbak Lastri':'lastri',Jaka:'jaka','Pak Sastro':'sastro','Bu Ningrum':'ningrum','Mas Bagus':'bagus',Kinan:'kinan',Merchant:'trader','Old Harun':'harun',Bayu:'bayu',Abiyan:'abiyan',Nada:'nada',Najwa:'najwa',Daffa:'daffa',Healer:'healer',Raihan:'edrin',Suri:'suri',Tsuraya:'mina',Rani:'rani',Toma:'edrin'}
const $=id=>document.getElementById(id)
export class Cinema{
 constructor(game){this.g=game;this.lines=[];this.running=false;this.wait=0;this.mode='';this.focus=null}
 begin(lines,done,options={}){
  this.script=options.script;this.lines=lines||[];this.index=0;this.done=done;this.running=true;this.mode=options.mode||'dialogue';this.focus=options.focus??null
  const p=this.g.p
  const partner=this.g.level.things.find(o=>o.actor&&o.x===this.focus)
  this.stageX=partner&&Math.abs(p.x-partner.x)<28?partner.x+(p.x<=partner.x+3?-34:34):null
  this.wait=options.lead||0;this.tail=options.tail||0;this.finishWait=false;this.elapsed=0;this.g.keys.clear();this.g.p.vx=0;this.g.p.state='idle'
  $('game').classList.add('cine');$('caption').hidden=true;$('prompt').hidden=true
  if(!this.wait)this.show()
 }
 show(){
  if(this.index>=this.lines.length){if(this.tail){this.wait=this.tail;this.finishWait=true;$('caption').hidden=true;return}this.end();return}
  const [name,source]=this.lines[this.index];const line=this.g.language.line(this.script,this.index,source);this.who=name;this.text=line;this.length=this.g.config.instant?line.length:0;this.clock=0
  $('caption').hidden=false;$('speaker').textContent=this.g.language.text(name);$('line').textContent=line.slice(0,this.length);$('advance').textContent=this.length===line.length?'◆':'···'
  $('portrait').hidden=this.mode==='opening'||!portraitKind[name]&&name!=='The Crown';this.portrait()
 }
 portrait(){if(!$('portrait').hidden&&this.who==='The Crown'){const c=$('portrait').getContext('2d');c.clearRect(0,0,50,50);drawCrownPortrait(c,50);return}if($('portrait').hidden||!portraitKind[this.who])return;const c=$('portrait').getContext('2d');c.clearRect(0,0,50,50);drawPortrait(c,portraitKind[this.who],0,0,50,this.g.time)}
 tick(dt){if(!this.running)return;this.elapsed+=dt
  if(this.stageX!==null){const p=this.g.p;p.x+=(this.stageX-p.x)*Math.min(1,dt*8);p.face=Math.sign(this.focus-p.x)||1}
  if(this.wait>0){this.wait-=dt;if(this.wait<=0){this.wait=0;if(this.finishWait)this.end();else this.show()}return}
  if(this.length<this.text.length){
   this.clock-=dt
   while(this.clock<=0&&this.length<this.text.length){const char=this.text[this.length++];this.clock+=/[.!?]/.test(char)?.13:char===','?.07:.021;if(this.who&&this.length%4===0&&char.trim())this.g.fx('talk-'+this.who)}
   $('line').textContent=this.text.slice(0,this.length);if(this.length>=this.text.length)$('advance').textContent='◆'
  }
  this.portrait()
 }
 advance(){if(!this.running||this.wait>0)return;if(this.length<this.text.length){this.length=this.text.length;$('line').textContent=this.text;$('advance').textContent='◆'}else{this.index++;this.show()}}
 end(){this.running=false;this.focus=null;$('caption').hidden=true;$('game').classList.remove('cine');const cb=this.done;this.done=null;cb?.()}
 cancel(){this.running=false;this.focus=null;this.done=null;$('caption').hidden=true;$('game').classList.remove('cine')}
}
