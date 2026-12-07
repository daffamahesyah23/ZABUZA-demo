// Bayu's Crescent lesson in the forge yard (CHAPTER_II.md §Crescent Break): five stages against straw dummies that
// sway, bounce, shed straw, lose their plank shields and finally come apart. Daffa sits it out by the forge.
import {drawSprite} from './arunika-art.js'
import {sound} from './audio.js'
const stages=[
 ['Strike the dummy three times · J','Tebas boneka tiga kali · J',3],
 ['Dodge the swinging arm when it flashes, then counter · Shift, J','Hindari lengan saat berkilat, lalu balas · Shift, J',2],
 ['Break the plank shield · L','Hancurkan perisai papan · L',1],
 ['Break the guard, then land two quick strikes · L, J, J','Patahkan pertahanan, lalu tebas cepat dua kali · L, J, J',2],
 ['Cut both dummies with one crescent · L','Tebas dua boneka dengan satu tebas sabit · L',1]
]
const pops={
 hit:['Thwack!','Plak!'],counter:['Counter!','Balas!'],clank:['Too hard — use L','Terlalu keras — pakai L'],shatter:['Shattered!','Hancur!'],
 late:['Too slow — guard is back','Terlambat — pertahanannya kembali'],both:['Catch both!','Kena dua-duanya!'],clean:['Clean cut!','Tebasan bersih!'],ouch:['Dodge on the flash!','Hindari saat berkilat!'],early:['Dodge first','Hindari dulu']
}
export const SEAT=688 // where Daffa sits on the grass, watching
const ARM=2.6 // seconds per swing of the dummy's arm in stage 1
class Dummy{
 constructor(x){Object.assign(this,{x,lean:0,v:0,flash:0,shield:false,cracked:false,top:null})}
 knock(dir,power=1){this.v+=dir*7*power;this.flash=.18}
 tick(dt){this.v+=(-this.lean*55-this.v*6)*dt;this.lean+=this.v*dt;this.lean=Math.max(-3.4,Math.min(3.4,this.lean));this.flash=Math.max(0,this.flash-dt)
  if(this.top){const t=this.top;t.vy+=420*dt;t.x+=t.vx*dt;t.y+=t.vy*dt;t.rot+=t.vr*dt;if(t.y>11&&t.vy>0){t.y=11;t.vy*=-.32;t.vx*=.6;t.vr*=.5;if(Math.abs(t.vy)<18){t.vy=0;t.vr=0;t.rot=Math.round(t.rot/(Math.PI/2))*(Math.PI/2)}}}}
 draw(c,gy,t){
  if(this.top){drawSprite(c,'dummyBottom',this.x,gy);const tp=this.top;drawSprite(c,'dummyTop',this.x+tp.x,gy-19+tp.y,{rot:tp.rot,shadow:false,lift:19});return}
  const k=Math.round(this.lean),name=this.shield?(this.cracked?'dummyCracked':'dummyShield'):'dummy'+(k<0?'L'+-k:'R'+k)
  drawSprite(c,name,this.x,gy)
  if(this.flash>0){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=this.flash*3;drawSprite(c,name,this.x,gy,{shadow:false});c.restore()}
 }
}
export class Training{
 constructor(forest,o){
  this.forest=forest;this.g=forest.g;this.o=o;Object.assign(this,{stage:-1,hits:0,t:0,x:o.x,dodged:false,guardT:0,arm:0,contact:false,pops:[],bits:[],done:false})
  this.dummies=[new Dummy(o.x)]
 }
 get goal(){const row=stages[Math.max(0,Math.min(4,this.stage))];return this.forest.tr(row[0],row[1])}
 begin(){this.stage=0;this.hits=0;this.t=0;sound.scene('forge');this.g.notify(this.goal)}
 pop(key,x,y,color='#f2dfa6'){const live=this.pops.filter(q=>q.t<.6).length;this.pops.push({text:this.forest.tr(...pops[key]),x,y:y-live*9,t:0,color})}
 straw(x,y,n=8,dir=1){for(let i=0;i<n;i++)this.bits.push({x,y,vx:dir*(20+Math.random()*60)-15,vy:-40-Math.random()*70,t:0,life:.5+Math.random()*.5,c:i%3?'#e0bc5a':'#a8822e',w:1})}
 shards(x,y,dir){for(let i=0;i<4;i++)this.bits.push({x:x+(i-1.5)*3,y:y-4*i,vx:dir*(50+i*25)+(i-1.5)*14,vy:-90-i*20,t:0,life:1.3,rot:0,vr:dir*(6+i*3),shard:i})}
 advance(){
  const g=this.g;this.stage++;this.hits=0;this.t=0;g.fx('puzzle')
  for(const d of this.dummies){d.shield=false;d.cracked=false}
  if(this.stage===2||this.stage===3)this.dummies[0].shield=true
  if(this.stage===4)this.dummies=[new Dummy(this.x-6),new Dummy(this.x+16)]
  if(this.stage===5){this.finish=1.3;return true}
  g.notify(this.goal);return false
 }
 tick(dt){
  const g=this.g,p=g.p,s=g.s;this.t+=dt
  // Bayu keeps the yard generous: stamina refills and the crescent recovers quickly between tries.
  if(this.stage>=0&&this.stage<5){s.stamina=Math.min(100,s.stamina+40*dt);p.crescentCool=Math.min(p.crescentCool||0,1.1)}
  for(const d of this.dummies)d.tick(dt)
  for(const b of this.bits){b.t+=dt;b.vy+=300*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.rot!==undefined)b.rot+=b.vr*dt;const gy=g.level.ground;if(b.y>gy-1&&b.vy>0){b.y=gy-1;b.vy*=-.25;b.vx*=.5;if(b.vr)b.vr*=.4}}
  this.bits=this.bits.filter(b=>b.t<b.life);for(const q of this.pops)q.t+=dt;this.pops=this.pops.filter(q=>q.t<1.1)
  if(this.finish>0){this.finish-=dt;if(this.finish<=0)this.done=true}
  if(this.stage<0||this.stage>4)return
  const main=this.dummies[0],dx=main.x-p.x
  if(this.stage===1){
   const phase=(this.t%ARM)/ARM;this.arm=phase
   if(phase<.15){this.contact=false}
   if(phase>.52&&phase<.72&&Math.abs(dx)<72&&p.action==='dodge'&&!this.dodged){this.dodged=true;this.guardT=1.3;g.fx('dash')}
   if(phase>.62&&phase<.72&&!this.dodged&&!this.contact&&Math.abs(dx)<40&&p.onGround&&!(p.action==='dodge')){this.contact=true;p.x+=Math.sign(p.x-main.x||-1)*14;p.start('hurt',.19);g.fx('step-wood');this.pop('ouch',main.x,g.level.ground-48,'#f0a080')}
   if(this.guardT>0){this.guardT-=dt;if(this.guardT<=0)this.dodged=false}
  }
  if(this.stage===3&&this.guardT>0){this.guardT-=dt;if(this.guardT<=0&&this.hits<2){this.hits=0;main.shield=true;main.cracked=false;g.fx('step-wood');this.pop('late',main.x,g.level.ground-50,'#f0a080')}}
  if(!p.striking||p.hit.has('dummy'))return
  const heavy=p.action==='heavy',reach=heavy?72:47
  const struck=this.dummies.filter(d=>{const ddx=d.x-p.x;return ddx*p.face>-12&&Math.abs(ddx)<reach})
  if(!struck.length)return
  p.hit.add('dummy');const dir=p.face<0?-1:1,gy=g.level.ground
  for(const d of struck)d.knock(dir,heavy?1.8:1)
  const hitY=gy-22
  if(this.stage===0){if(heavy){g.impact(main.x,hitY);return}this.hits++;g.impact(main.x,hitY);this.straw(main.x,hitY,6,dir);this.pop('hit',main.x,gy-48);if(this.hits>=3)this.advance();return}
  if(this.stage===1){g.impact(main.x,hitY);this.straw(main.x,hitY,5,dir);if(heavy)return
   if(this.dodged){this.hits++;this.dodged=false;this.guardT=0;this.pop('counter',main.x,gy-48,'#fff4d6');if(this.hits>=2)this.advance()}else this.pop('early',main.x,gy-48,'#c8b48a');return}
  if(this.stage===2||this.stage===3){
   if(main.shield&&!heavy){g.fx('stone-step');g.render.burst(main.x-dir*4,hitY,'#c8ccd0',5);this.pop('clank',main.x,gy-50,'#c8ccd0');main.v*=.3;return}
   if(main.shield&&heavy){main.shield=false;g.impact(main.x,hitY);g.fx('root-split');this.shards(main.x,gy-20,dir);this.pop('shatter',main.x,gy-52,'#fff4d6')
    if(this.stage===2){this.advance();return}this.guardT=2.6;this.hits=0;return}
   if(this.stage===3&&!heavy){this.hits++;g.impact(main.x,hitY);this.straw(main.x,hitY,5,dir);this.pop('hit',main.x,gy-48);if(this.hits>=2){this.guardT=0;this.advance()}}
   return}
  if(this.stage===4){
   if(!heavy){g.impact(struck[0].x,hitY);this.straw(struck[0].x,hitY,4,dir);return}
   if(struck.length<2){g.impact(struck[0].x,hitY);this.straw(struck[0].x,hitY,6,dir);this.pop('both',struck[0].x,gy-50,'#f0a080');return}
   for(const [i,d] of struck.entries()){d.top={x:0,y:0,vx:dir*(70+i*40),vy:-150-i*30,rot:0,vr:dir*(7+i*2)};this.straw(d.x,gy-19,10,dir)}
   g.impact(this.x+5,hitY);g.fx('root-split');this.pop('clean',this.x+5,gy-56,'#fff4d6');this.advance()
  }
 }
 draw(c,t){
  const g=this.g,gy=g.level.ground,main=this.dummies[0]
  // the swinging arm turns on the dummy's shoulder; it flashes gold just before it sweeps low
  if(this.stage===1){const phase=this.arm,swing=phase>.5&&phase<.8?Math.sin((phase-.5)/.3*Math.PI):0,warn=phase>.36&&phase<.6
   const pivot=[main.x+Math.round(main.lean*.6),gy-26],side=g.p.x<main.x?-1:1,rot=side<0?Math.PI+.7-swing*1.25:-.7+swing*1.25
   drawSprite(c,'arm',pivot[0],pivot[1],{rot,shadow:false})
   if(warn&&Math.floor(t*14)%2){c.save();c.globalCompositeOperation='lighter';drawSprite(c,'arm',pivot[0],pivot[1],{rot,shadow:false});c.restore()
    c.fillStyle='#f6c66e';c.fillRect(main.x-1,gy-60,3,7);c.fillRect(main.x-1,gy-51,3,2)}
   if(this.guardT>0){c.fillStyle=`rgba(255,240,190,${.25+.2*Math.sin(t*20)})`;c.fillRect(main.x-12,gy-44,24,1);c.fillRect(main.x-12,gy-2,24,1)}}
  for(const d of this.dummies)d.draw(c,gy,t)
  if(this.stage===3&&this.guardT>0&&!main.shield){const w=Math.round(22*this.guardT/2.6);c.fillStyle='#191c1bcc';c.fillRect(main.x-12,gy-50,24,4);c.fillStyle='#e6c78e';c.fillRect(main.x-11,gy-49,w,2)}
  for(const b of this.bits){c.globalAlpha=Math.min(1,(b.life-b.t)*3);if(b.shard!==undefined)drawSprite(c,'shard'+b.shard,b.x,b.y,{rot:b.rot,shadow:false});else{c.fillStyle=b.c;c.fillRect(Math.round(b.x),Math.round(b.y),2,1)}}c.globalAlpha=1
  // pips over the dummy: how many of this stage's hits are in
  if(this.stage>=0&&this.stage<5){const need=stages[this.stage][2];if(need>1)for(let i=0;i<need;i++){const x=this.x+(i-(need-1)/2)*7-1;c.fillStyle='#191c1b';c.fillRect(x-1,gy-58,5,5);c.fillStyle=i<this.hits?'#f2dfa6':'#4a4a3e';c.fillRect(x,gy-57,3,3)}
   // the stage track in the corner of the yard: five diamonds, the current one lit
   for(let i=0;i<5;i++){const x=this.x-18+i*9,y=gy-70;c.fillStyle=i<this.stage?'#c8a568':i===this.stage?(Math.floor(t*3)%2?'#fff4d6':'#e6c78e'):'#3a3a32';c.fillRect(x+1,y,1,1);c.fillRect(x,y+1,3,1);c.fillRect(x+1,y+2,1,1)}}
  c.font='8px Pixel';c.textAlign='center'
  for(const q of this.pops){const k=q.t/1.1,y=Math.round(q.y-k*14);c.globalAlpha=Math.min(1,(1-k)*3);c.fillStyle='#191c1b';c.fillText(q.text,q.x+1,y+1);c.fillStyle=q.color;c.fillText(q.text,q.x,y)}c.globalAlpha=1
 }
}
