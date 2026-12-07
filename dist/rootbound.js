import {clamp} from './movement.js'
const sprite=new Image();sprite.src=new URL('./assets/bosses/rootbound.png',import.meta.url)
const names={
 strike:['Root Strike','Tusukan Akar'],slam:['Heavy Slam','Hantaman Berat'],sweep:['Low Sweep','Sapuan Rendah'],burst:['Thorn Burst','Semburan Duri'],pursuit:['Root Pursuit','Kejaran Akar'],shield:['Bark Shield','Perisai Kulit Kayu']
}
export function drawRoots(c,x,y,h,t,live=true){
 c.save();c.translate(Math.round(x),y);const colors=live?['#352d25','#796141','#b3a170','#9dac72']:['#453c31','#786a50','#998567','#938871']
 for(let i=-2;i<=2;i++){
  const top=-h*(1-Math.abs(i)*.16);c.fillStyle=colors[0];c.beginPath();c.moveTo(i*5-5,0);c.lineTo(i*7-3,top*.6);c.lineTo(i*9+Math.sin(t+i)*2,top);c.lineTo(i*7+5,top*.48);c.lineTo(i*5+6,0);c.fill()
  c.strokeStyle=colors[i%2===0?2:1];c.lineWidth=2;c.beginPath();c.moveTo(i*5,0);c.lineTo(i*7,top*.54);c.lineTo(i*9,top+5);c.stroke()
 }c.restore()
}
const hits=(p,x,range)=>Math.abs(x-p.x)<range&&(x-p.x)*p.face>=-15
export class Rootbound{
 constructor(g){this.g=g;this.max=650;this.hp=this.max;this.x=820;this.y=g.level.ground;this.phase=1;this.turn=0;this.roots=[];this.bindings=3;this.hazards=[];this.mode=g.s.flags.ii_liberated?'peace':'approach';this.timer=1.1;this.move='strike';this.shield=false}
 beginMove(){
  const g=this.g,p=g.p,seq=this.phase===1?['strike','slam','shield','sweep','burst']:['pursuit','sweep','slam','burst','strike']
  this.move=seq[this.turn++%seq.length];this.timer=this.move==='shield'?2.1:this.move==='pursuit'?1.15:.94
  this.mode=this.move==='shield'?'guard':'warn';this.shield=this.mode==='guard'
  this.face=Math.sign(p.x-this.x)||-1
  this.target=clamp(this.phase===2&&this.turn%4===0?g.d.x:p.x,28,g.level.width-28)
  if(this.move==='strike'||this.move==='pursuit'){
   const count=this.move==='strike'?1:4,dir=p.vx?Math.sign(p.vx):this.face
   for(let i=0;i<count;i++)this.hazards.push({kind:'root',x:clamp(this.target+dir*i*48,20,g.level.width-20),age:-(.95+i*.32),life:.34})
  }
 }
 tick(dt){
  const g=this.g,p=g.p
  if(this.mode==='peace'||g.s.flags.ii_liberated)return
  this.timer-=dt
  if(this.phase===2&&this.roots.some(r=>r.live))this.hp=Math.min(this.max*.65,this.hp+dt*6)
  if(this.mode==='approach'){
   const dx=p.x-this.x;this.face=Math.sign(dx)||-1
   if(Math.abs(dx)>53)this.x+=Math.sign(dx)*Math.min(Math.abs(dx)-53,dt*(this.phase===1?53:65))
   if(this.timer<=0&&(Math.abs(dx)<100||this.timer<-2))this.beginMove()
  }else if(this.mode==='warn'&&this.timer<=0){
   this.mode='attack';this.timer=.38
   if(this.move==='slam'){g.shake=.22;this.hazards.push({kind:'slam',x:this.x+this.face*27,age:0,life:.32});g.fx('stone')}
   if(this.move==='sweep')this.hazards.push({kind:'sweep',x:this.x,v:this.face*180,age:0,life:1.25})
   if(this.move==='burst')for(const [i,height] of [8,32,56].entries())this.hazards.push({kind:'thorn',x:this.x+this.face*25,v:this.face*(105+i*16),height,age:0,life:1.65})
  }else if((this.mode==='attack'||this.mode==='guard')&&this.timer<=0){this.mode='recover';this.timer=this.phase===3?2.35:1.35;this.shield=false}
  else if(this.mode==='recover'&&this.timer<=0){this.mode='approach';this.timer=1}
  for(const h of this.hazards){h.age+=dt;if(h.age<0||h.hit)continue;h.x+=(h.v||0)*dt
   const radius=h.kind==='slam'?64:h.kind==='root'?16:13
   const altitude=this.y-p.y
   if(Math.abs(h.x-p.x)<radius&&(h.kind==='thorn'?Math.abs(altitude+15-h.height)<17:altitude<(h.kind==='root'?28:16))){g.damage(h.kind==='slam'?18:11,Math.sign(p.x-h.x)||1);h.hit=true}
  }
  this.hazards=this.hazards.filter(h=>h.age<h.life)
  if(g.ui.screen)return
  if(p.striking){
   const heavy=p.action==='heavy'
   if(heavy)for(const [i,r] of this.roots.entries())if(r.live&&hits(p,r.x,74)&&!p.hit.has('root'+i)){r.live=false;g.fx('root-split');p.hit.add('root'+i);g.impact(r.x,this.y-20)}
   if(hits(p,this.x,heavy?76:50)&&Math.abs(this.y-p.y)<60&&!p.hit.has('king')){
    p.hit.add('king');g.impact(this.x,this.y-39)
    if(this.phase===3){if(heavy&&this.mode==='recover'){this.bindings--;g.fx('binding-break');this.hp=this.max*.2*this.bindings/3;this.timer=.2;if(!this.bindings){this.mode='peace';this.hazards=[];g.forest.freeKing();return}}}
    else{if(heavy&&this.shield){this.shield=false;this.mode='recover';this.timer=2}
     this.hp-=this.shield?2:(heavy?35.2:16)*(g.s.equipped==='Ancient Iron Sword'?1.25:1)
    }
   }
  }
  if(this.phase===1&&this.hp<=this.max*.65){this.phase=2;this.hp=this.max*.65;this.roots=[{x:350,live:true},{x:1070,live:true}];g.forest.say('regrow')}
  if(this.phase===2&&this.hp<=this.max*.2){this.hp=this.max*.2;if(this.roots.every(r=>!r.live)){this.phase=3;g.forest.say('binding')}}
 }
 draw(c,t){
  const peaceful=this.mode==='peace',frame=peaceful?2:this.mode==='warn'&&['slam','sweep','burst'].includes(this.move)?1:0
  c.save();c.translate(Math.round(this.x),this.y);c.scale(this.face>0?-1:1,1)
  if(sprite.complete&&sprite.naturalWidth)c.drawImage(sprite,160*frame,0,160,152,-72,-132+(!peaceful&&this.mode==='approach'?Math.round(Math.sin(t*8)*2):0),144,133)
  if(this.shield)drawRoots(c,-30,0,88,t)
  if(this.phase===3&&!peaceful){for(let i=0;i<3;i++){c.fillStyle=i<this.bindings?(this.mode==='recover'?'#fff0a1':'#cb8855'):'#55463a';c.fillRect(-19+i*7,-69,5,6)}}
  c.restore()
  for(const r of this.roots)drawRoots(c,r.x,this.y,r.live?45:7,t,r.live)
  if(['warn','guard','recover'].includes(this.mode)){
   const label=this.mode==='recover'?(this.g.language.enabled?'Celah':'Exposed'):names[this.move][+this.g.language.enabled]
   c.font='11px Pixel';c.textAlign='center';const width=c.measureText(label).width;c.fillStyle='#24241eee';c.fillRect(this.x-width/2-5,this.y-145,width+10,15);c.fillStyle='#f0d89b';c.fillText(label,this.x,this.y-134)
   if(this.mode==='warn'&&['slam','sweep','burst'].includes(this.move)){let x=this.x+(this.face<0?-115:0);c.fillStyle='#dc785a90';c.fillRect(x,this.y-4,115,3)}
  }
  for(const h of this.hazards){
   if(h.kind==='root'){if(h.age<0){c.fillStyle='#e7815966';c.fillRect(h.x-17,this.y-4,34,4);c.fillStyle='#ffd49d';c.fillRect(h.x-4,this.y-3,8,2)}else drawRoots(c,h.x,this.y,32,t)}
   else if(h.kind==='slam'){c.strokeStyle='#d8aa72';c.beginPath();c.ellipse(h.x,this.y-1,64,6,0,0,Math.PI*2);c.stroke()}
   else{c.fillStyle='#d4ba86';c.beginPath();const y=this.y-(h.height||7);c.moveTo(h.x-10,y);c.lineTo(h.x,y-4);c.lineTo(h.x+10,y);c.lineTo(h.x,y+3);c.fill()}
  }
 }
}
