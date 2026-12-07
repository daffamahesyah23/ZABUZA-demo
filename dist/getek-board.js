// The Perahu Getek pulley repair (CHAPTER_II_REVISION.md §7): a drag-and-drop mechanism board.
// Najwa drags the five parts she found from the shelf onto a timber-and-iron winch. Nothing on
// the frame outlines where a part goes; the notice-board manual and the parts' own shapes decide.
import {drawProp} from './props.js'
import {R,gearArt,solid,litDisc} from './forest-art.js'
const W=320,H=204
export const MANUAL={en:'“The broad wheel sits on the drum and takes the load. The rope rides over both guide wheels. Seat the pin under braking tension, then release the brake. Wind the crank sunwise.”',id:'“Roda lebar dipasang di drum dan menahan beban. Tali lewat di atas kedua roda pemandu. Pasang pasak saat rem menahan beban, lalu lepas remnya. Putar engkol searah matahari.”'}
// Fixed points of the frame (board pixels).
export const SPOTS={
 s1:{x:119,y:92,kind:'shaft'},s2:{x:150,y:92,kind:'shaft'},s3:{x:150,y:50,kind:'shaft'},
 drum:{x:178,y:92,kind:'drum'},mount:{x:178,y:120,kind:'mount'},h1:{x:208,y:92,kind:'hole'},h2:{x:119,y:124,kind:'hole'}
}
export const GUIDES=[{x:220,y:48},{x:262,y:48}]
// The turn plate beside the crank: tapping it sets the crank to wind sunwise or against the sun.
export const PLATE={x:74,y:100}
export const PARTS={
 drive:{fits:'shaft',r:20,teeth:16,en:'Drive gear',id:'Roda penggerak'},
 transmit:{fits:'shaft',r:11,teeth:9,en:'Transmission gear',id:'Roda transmisi'},
 rope:{fits:'drum',r:12,en:'Spare rope',id:'Tali cadangan'},
 brake:{fits:'mount',r:12,en:'Brake lever',id:'Tuas rem'},
 pin:{fits:'hole',r:8,en:'Locking pin',id:'Pasak pengunci'}
}
export const ORDER=['drive','transmit','rope','brake','pin']
export function getekInitial(){return {at:{drive:null,transmit:null,rope:null,brake:null,pin:null},guides:[0,0],braked:false,crank:-1}}
// The first problem a test run reveals, with the part it shows on. `null` means the raft can be hauled.
export function getekCheck(s){
 const at=s.at,on=k=>at[k],msg=(part,en,id)=>({part,en,id})
 if(!on('drive')||!on('transmit'))return msg('s1','A gear is missing from the train.','Ada roda gigi yang belum terpasang.')
 if(on('drive')==='s3'||on('transmit')==='s3')return msg('s3','That wheel turns against nothing. The gears are not touching.','Roda itu berputar sendirian. Gigi-giginya tidak bersentuhan.')
 if(on('drive')!=='s2')return msg('s2','The small wheel slips on the drum under the raft’s weight.','Roda kecil selip di drum karena berat perahu.')
 if(!on('rope'))return msg('drum','There is no rope on the drum.','Belum ada tali di drum.')
 if(s.guides[0]!==1||s.guides[1]!==1)return msg('guide'+s.guides.indexOf(0),'The rope runs beneath a guide wheel and slips off it.','Talinya lewat di bawah roda pemandu dan terlepas.')
 if(!on('brake'))return msg('mount','The brake has no lever.','Rem belum punya tuas.')
 if(on('pin')!=='h1')return msg(on('pin')||'h1',on('pin')==='h2'?'The pin locks the crank, not the drum. The drum still runs back.':'Nothing holds the drum. It runs back as soon as it is turned.',on('pin')==='h2'?'Pasaknya mengunci engkol, bukan drum. Drum tetap berputar balik.':'Tidak ada yang menahan drum. Drum berputar balik begitu diputar.')
 if(s.braked)return msg('mount','The brake still holds the drum. The pulley cannot turn.','Rem masih menahan drum. Katrol tidak bisa berputar.')
 if(s.crank!==1)return msg('crank','The drum pays rope out instead of hauling the raft in.','Drum malah mengulur tali, bukan menarik perahu.')
 return null
}
const px=(c,color,x,y,w=1,h=1)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
// The same pixel painter the world's props use, so parts on the frame share their ramps and ink.
// World props, painted once at their own size and shown on the shelf at twice that, whole pixels.
const shelfArt={}
function bigProp(c,kind,x,base){
 let art=shelfArt[kind];if(!art){art=document.createElement('canvas');art.width=70;art.height=42;drawProp(art.getContext('2d'),kind,35,39,{time:0});shelfArt[kind]=art}
 c.imageSmoothingEnabled=false;c.drawImage(art,Math.round(x)-70,Math.round(base)-78,140,84)
}
const painter=c=>({box:(color,x,y,w=1,h=1)=>px(c,color,x,y,w,h)})
// A rope run between points: a two-pixel hemp strand whose lay moves with `shift` as it winds.
function rope(c,points,shift=0,ramp=R.hemp){
 for(let i=1;i<points.length;i++){const [x0,y0]=points[i-1],[x1,y1]=points[i],n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)))
  for(let k=0;k<=n;k++){const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n,lay=Math.floor(k+shift)%3;px(c,R.ink,x,y+1,1,1);px(c,lay?ramp[2]:ramp[4],x,y,1,1)}}
}
// A timber member with a lit top edge, a shaded underside and a grain line.
function beam(c,x,y,w,h,ramp=R.oak){px(c,R.ink,x-1,y-1,w+2,h+2);px(c,ramp[2],x,y,w,h);px(c,ramp[3],x,y,w,1);px(c,ramp[1],x,y+h-1,w,1);if(h>4)px(c,ramp[1],x+2,y+Math.floor(h/2),Math.max(1,w-4),1);if(w>4&&h>10)px(c,ramp[3],x+1,y+1,1,h-2)}
function plate(c,x,y,w,h){px(c,R.ink,x-1,y-1,w+2,h+2);px(c,R.iron[2],x,y,w,h);px(c,R.iron[3],x,y,w,1);px(c,R.iron[1],x,y+h-1,w,1);px(c,R.iron[4],x,y,1,1)}
function ring(c,x,y,r,color){for(let a=0;a<Math.PI*2;a+=.7/r)px(c,color,x+Math.cos(a)*r,y+Math.sin(a)*r)}
export class GetekBoard{
 constructor(game,o,done){
  this.g=game;this.o=o;this.done=done;this.s=getekInitial();this.fails=0;this.drag=null;this.anim=null;this.flash=null;this.msg=null;this.t=0;this.anims={};this.motes=[];this.hot=null;this.brakeK=0
  this.build();this.loop=this.loop.bind(this);this.last=performance.now();requestAnimationFrame(this.loop)
 }
 tr(en,id){return this.g.language.enabled?id:en}
 build(){
  const g=this.g,host=document.getElementById('center');host.hidden=false;host.className='forestBoard';g.ui.screen='forestBoard';g.keys.clear();document.getElementById('prompt').hidden=true
  const wrap=document.createElement('section');wrap.className='mechanic getek';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true')
  const el=(tag,str,parent=wrap)=>{const n=document.createElement(tag);n.textContent=str;parent.append(n);return n}
  el('small',this.tr('FIELD JOURNAL  /  EVERWOLD ENTRANCE','JURNAL PERJALANAN  /  GERBANG EVERWOLD'))
  el('h2',this.tr('The Raft Pulley','Katrol Perahu Getek'))
  const note=el('p',this.tr('Notice board: '+MANUAL.en,'Papan pengumuman: '+MANUAL.id));note.className='getekNote'
  el('p',this.tr('Drag parts from the shelf onto the winch. Tap a guide wheel to move the rope over or under it, the red lever head to set the brake, and the brass plate to change the crank’s turn. Tap a part on the winch to take it off.','Seret komponen dari rak ke derek. Ketuk roda pemandu untuk memindah tali ke atas atau bawahnya, kepala tuas merah untuk menarik rem, dan pelat kuningan untuk mengganti arah engkol. Ketuk komponen di derek untuk melepasnya.')).className='getekHelp'
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;canvas.className='getekCanvas';canvas.setAttribute('aria-label',this.tr('Winch mechanism','Mekanisme derek'));wrap.append(canvas);this.canvas=canvas;this.c=canvas.getContext('2d')
  this.feedback=el('p','');this.feedback.className='boardFeedback';this.feedback.setAttribute('role','status')
  const actions=el('footer','')
  const btn=(label,fn,cls='')=>{const n=el('button',label,actions);n.type='button';n.className=cls;n.onclick=e=>{e.stopPropagation();fn()};return n}
  this.testButton=btn(this.tr('Test mechanism','Uji mekanisme'),()=>this.test(),'confirm')
  btn(this.tr('Reset','Ulangi'),()=>{if(this.anim)return;this.s=getekInitial();this.say(null);g.fx('gear-click')})
  btn(this.tr('Step away','Tinggalkan'),()=>this.close())
  canvas.addEventListener('pointerdown',e=>this.down(e));canvas.addEventListener('pointermove',e=>this.move(e));canvas.addEventListener('pointerup',e=>this.up(e));canvas.addEventListener('pointercancel',()=>{if(this.drag)this.glide(this.drag.k,{x:this.drag.x,y:this.drag.y});this.drag=null;this.press=null})
  host.replaceChildren(wrap);this.wrap=wrap
 }
 close(){this.closed=true;this.g.ui.close()}
 say(m){this.msg=m;this.feedback.textContent=m?this.tr(m.en,m.id):''}
 point(e){const r=this.canvas.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
 // Where each part sits on the shelf when it is not installed.
 shelf(k){return {x:47+ORDER.indexOf(k)*57,y:176}}
 home(k){const at=this.s.at[k];return at?SPOTS[at]:this.shelf(k)}
 pos(k){if(this.drag?.k===k)return {x:this.drag.x,y:this.drag.y};const a=this.anims[k];if(a){const e=1-Math.pow(1-Math.min(1,a.t/a.time),3),to=this.home(k);return {x:a.x+(to.x-a.x)*e,y:a.y+(to.y-a.y)*e-Math.sin(Math.min(1,a.t/a.time)*Math.PI)*a.hop}}return this.home(k)}
 // Parts glide to where they now belong: a short hop onto the frame, or back to their cubby.
 glide(k,from){const to=this.home(k);this.anims[k]={x:from.x,y:from.y,t:0,time:Math.min(.32,.1+Math.hypot(to.x-from.x,to.y-from.y)/700),hop:this.s.at[k]?4:10,landed:!!this.s.at[k]}}
 burst(x,y,colors,n,speed=40,up=20){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=speed*(.4+Math.random()*.6);this.motes.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-up,life:.35+Math.random()*.35,max:.7,size:Math.random()<.3?2:1,color:colors[i%colors.length]})}}
 hitPart(x,y){
  // Shelf parts are drawn at twice world size, so their whole cubby is the target; fitted parts use their radius.
  for(const k of [...ORDER].reverse()){const p=this.pos(k)
   if(!this.s.at[k]&&!this.anims[k]&&this.drag?.k!==k){if(Math.abs(x-p.x)<27&&y>p.y-30&&y<p.y+24)return k;continue}
   if(Math.hypot(x-p.x,y-p.y)<=(PARTS[k].r||12)+4)return k}
  return null
 }
 locked(k){return !!this.s.at.pin&&k!=='pin'}
 down(e){
  // A second finger is ignored; a press whose release was lost (outside the window) is simply replaced.
  if(this.anim||!e.isPrimary)return;if(this.drag)this.glide(this.drag.k,{x:this.drag.x,y:this.drag.y});this.drag=null;const [x,y]=this.point(e);try{this.canvas.setPointerCapture(e.pointerId)}catch{}
  this.press={x,y,moved:false}
  const k=this.hitPart(x,y)
  if(k&&!(this.s.at[k]&&this.tap(x,y,true))){this.drag={k,x,y,ox:x,oy:y}}
 }
 move(e){if(!this.drag){const [x,y]=this.point(e);this.hover(x,y)}if(!this.drag||!this.press)return;const [x,y]=this.point(e);if(Math.hypot(x-this.press.x,y-this.press.y)>3)this.press.moved=true;if(this.press.moved){this.drag.x=x;this.drag.y=y}}
 up(e){
  if(!this.press)return;const [x,y]=this.point(e),press=this.press;this.press=null;const drag=this.drag;this.drag=null
  if(this.anim){if(drag)this.glide(drag.k,{x,y});return}
  if(drag&&press.moved){this.drop(drag.k,x,y);return}
  // A tap: select a shelf part, place the selected part, or work a fitted control.
  if(this.tap(x,y))return
  const k=this.hitPart(x,y)
  if(k&&!this.s.at[k]){this.say({en:'Drag the part onto the frame.',id:'Seret bagiannya ke rangka.'});this.g.fx('gear-click');return}
  if(k&&this.s.at[k]){this.drop(k,-99,-99);return}
 }
 hover(x,y){const s=this.s;let hot=null
  if(s.at.rope)GUIDES.forEach((q,i)=>{if(Math.hypot(x-q.x,y-q.y)<9)hot={guide:i}})
  if(!hot&&s.at.brake&&x>182&&x<204&&y>94&&y<126&&Math.hypot(x-SPOTS.h1.x,y-SPOTS.h1.y)>9)hot={brake:true}
  if(!hot&&Math.hypot(x-PLATE.x,y-PLATE.y)<11)hot={plate:true}
  const k=hot?null:this.hitPart(x,y);this.hot=hot;this.canvas.style.cursor=hot||k?'pointer':'grab'
  if(k&&!this.drag&&!this.msg)this.feedback.textContent=this.tr(PARTS[k].en,PARTS[k].id)}
 // Controls on the frame. `probe` only reports whether the point is a control.
 tap(x,y,probe=false){
  const s=this.s
  if(s.at.rope)for(const [i,q] of GUIDES.entries())if(Math.hypot(x-q.x,y-q.y)<9){if(!probe){if(s.at.pin)this.say({en:'Pull the pin before changing the rig.',id:'Cabut pasaknya dulu sebelum mengubah susunan.'});else{s.guides[i]=1-s.guides[i];this.g.fx('gear-click')}}return true}
  if(s.at.brake&&x>182&&x<198&&y>98&&y<126&&Math.hypot(x-SPOTS.h1.x,y-SPOTS.h1.y)>9){if(!probe){s.braked=!s.braked;this.g.fx('step-wood')}return true}
  if(Math.hypot(x-PLATE.x,y-PLATE.y)<10){if(!probe){s.crank=-s.crank;this.g.fx('gear-click')}return true}
  return false
 }
 drop(k,x,y,origin){
  const s=this.s,part=PARTS[k],from=s.at[k]
  if(this.locked(k)){this.say({en:'Pull the pin before changing the rig.',id:'Cabut pasaknya dulu sebelum mengubah susunan.'});this.g.fx('wrong');return}
  if(k==='pin'&&from&&!s.braked){this.say({en:'The pin is jammed under load. Set the brake first.',id:'Pasaknya terjepit beban. Tarik rem dulu.'});return}
  let best=null,dist=15
  for(const [name,spot] of Object.entries(SPOTS)){if(spot.kind!==part.fits)continue;const d=Math.hypot(x-spot.x,y-spot.y);if(d<dist&&!Object.entries(s.at).some(([o,a])=>o!==k&&a===name)){best=name;dist=d}}
  if(k==='rope'&&x>156&&x<200&&y>78&&y<106)best='drum'
  if(best&&k==='pin'&&!s.braked){this.say({en:'Hold the load with the brake before seating the pin.',id:'Tahan beban dengan rem sebelum memasang pasak.'});this.g.fx('wrong');return}
  const cur=this.pos(k),was=origin||{x:x>-50?x:cur.x,y:x>-50?y:cur.y}
  s.at[k]=best;if(k==='rope'&&!best)s.guides=[0,0];if(k==='brake'&&!best){s.braked=false;this.brakeK=0}
  this.glide(k,was);this.say(null);this.g.fx(best?(k==='rope'?'step-wood':'gear-click'):'stone')
 }
 test(){
  if(this.anim)return;const fault=getekCheck(this.s)
  if(!fault){this.anim={t:0,ok:true};this.say({en:'The drum takes up the rope. The raft is coming in.',id:'Drumnya menggulung tali. Perahunya mulai mendekat.'});this.g.fx('gear-click');this.testButton.disabled=true;return}
  this.fails++;this.anim={t:0,ok:false};this.flash={part:fault.part,t:0};this.g.fx('wrong')
  const at=SPOTS[fault.part]||(fault.part==='crank'?PLATE:fault.part.startsWith('guide')?GUIDES[+fault.part.slice(5)]:SPOTS.s1);this.burst(at.x,at.y,['#f2c46a','#ffefb0','#e0553f'],14,70,30)
  this.say(this.fails>=3&&this.fails%3===0?{en:fault.en+'  Daffa: “Read the notice again, line by line. Which wheel is broad?”',id:fault.id+'  Daffa: “Coba baca lagi papannya, satu-satu. Roda mana yang besar?”'}:fault)
 }
 loop(now){
  if(this.closed||this.g.ui.screen!=='forestBoard'||!this.wrap.isConnected)return
  const dt=Math.min(.05,(now-this.last)/1000);this.last=now;this.t+=dt
  if(this.anim){this.anim.t+=dt;const a=this.anim
   if(a.ok){if(Math.floor((a.t-dt)*6)<Math.floor(a.t*6)&&a.t<1.6)this.g.fx('gear-click');if(a.t>1.6&&!a.chimed){a.chimed=true;this.g.fx('puzzle');this.burst(178,92,['#f6dc9a','#fff4cf','#d2a85a'],26,60,25)}if(a.t>2.4){this.closed=true;this.g.ui.close();this.done();return}}
   else if(a.t>.8)this.anim=null}
  for(const [k,a] of Object.entries(this.anims)){a.t+=dt;if(a.t>=a.time){delete this.anims[k];if(a.landed){const q=this.home(k);this.burst(q.x,q.y+(PARTS[k].r||8),['#c9b48a','#8f7a5a'],6,24,8)}}}
  for(const q of this.motes){q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=120*dt}this.motes=this.motes.filter(q=>q.life>0)
  this.brakeK+=((this.s.braked?1:0)-this.brakeK)*Math.min(1,dt*14)
  if(this.flash){this.flash.t+=dt;if(this.flash.t>1.2)this.flash=null}
  this.draw();requestAnimationFrame(this.loop)
 }
 draw(){
  const c=this.c,s=this.s,t=this.t,ok=this.anim?.ok,run=ok?Math.min(1,this.anim.t/1.6):0,failing=this.anim&&!ok
  const jam=failing?Math.round(Math.sin(this.anim.t*46)*2*(1-this.anim.t/.8)):0,P=painter(c)
  c.imageSmoothingEnabled=false;c.save();c.translate(jam,0)
  // Riverside shed: board-and-batten wall, a window onto the water, and the parts shelf below.
  px(c,'#1b2320',-4,0,W+8,H)
  for(let x=-4;x<W+4;x+=16){px(c,'#222c28',x,0,15,146);px(c,'#283430',x+1,0,2,146);px(c,'#161d1a',x+15,0,1,146)}
  px(c,R.ink,286,36,30,44);px(c,'#3f6f86',287,37,28,42);px(c,'#5d8fa6',287,37,28,14);px(c,'#89b9c8',287,37,28,2)
  for(let i=0;i<4;i++)px(c,'#b9dcef',290+((i*9+Math.floor(t*6))%24),58+i*5,3+i%2,1)
  beam(c,286,58,28,2);beam(c,300,37,2,42)
  // The raft on the far end of the guide rope, seen through the window; it comes in as the drum hauls.
  const raft=Math.round(306-run*14);px(c,'#5f6d3a',raft-6,70,12,3);px(c,'#8e9d55',raft-6,70,12,1);px(c,'#d6d39a',raft-6,70,1,2);px(c,'#6d7c40',raft+3,64,1,6)
  // Shelf: two planks on iron brackets with a cubby per part.
  beam(c,0,146,W,5);px(c,'#2a211a',0,151,W,H-151);for(let i=0;i<=5;i++)beam(c,17+i*57,151,3,H-151)
  px(c,'#3b2d21',0,H-6,W,6);px(c,'#4d3a2a',0,H-6,W,1)
  // Winch frame: sled, uprights and the top beam, iron-strapped at the joints.
  beam(c,18,134,284,7);beam(c,36,22,8,112);beam(c,270,22,8,112);beam(c,30,18,260,7)
  for(const x of [35,269])for(const y of [24,128])plate(c,x,y,10,3)
  // Every shaft has the same bearing, so the frame does not say which gear belongs where.
  for(const k of ['s1','s2','s3']){const q=SPOTS[k];this.socket(c,q,'shaft');litDisc(P,q.x,q.y,5.2,R.iron);px(c,R.ink,q.x-1,q.y-1,3,3)}
  beam(c,SPOTS.s3.x-2,25,4,SPOTS.s3.y-30)
  // The rope drum, with the ratchet wheel and its pin hole at its end.
  const D=SPOTS.drum;this.socket(c,D,'drum');px(c,R.ink,D.x-23,D.y-14,46,28);px(c,R.oak[2],D.x-22,D.y-13,44,26);px(c,R.oak[3],D.x-22,D.y-13,44,3);px(c,R.oak[1],D.x-22,D.y+10,44,3)
  for(let i=0;i<5;i++)px(c,R.oak[1],D.x-22,D.y-8+i*5,44,1)
  plate(c,D.x-24,D.y-15,3,30);plate(c,D.x+21,D.y-15,3,30)
  const wound=s.at.rope&&this.drag?.k!=='rope'
  if(wound){const shift=run*30;for(let y=D.y-12;y<D.y+12;y+=3){px(c,R.ink,D.x-21,y+2,42,1);for(let x=0;x<42;x++)px(c,(Math.floor(x+shift+y))%4<2?R.hemp[3]:R.hemp[2],D.x-21+x,y,1,2)}px(c,R.hemp[4],D.x-21,D.y-12,42,1)}
  const H1=SPOTS.h1;this.socket(c,H1,'hole');gearArt(P,H1.x,H1.y,7.2,10,R.iron,run*-12);px(c,R.ink,H1.x-1,H1.y-1,3,3)
  const H2=SPOTS.h2;this.socket(c,H2,'hole');plate(c,H2.x-6,H2.y-4,12,9);px(c,R.ink,H2.x-1,H2.y-1,3,3)
  // Guide wheels hang from the top beam; the rope runs over or under each.
  for(const [i,q] of GUIDES.entries()){beam(c,q.x-1,25,3,q.y-30);gearArt(P,q.x,q.y,5.4,7,R.iron,run*24);if(this.hot?.guide===i)ring(c,q.x,q.y,9,'#f1d193');if(this.flash?.part==='guide'+i&&Math.floor(t*8)%2)ring(c,q.x,q.y,9,'#e0553f')}
  if(wound){const yy=s.guides.map((v,i)=>GUIDES[i].y+(v?-7:7));rope(c,[[D.x+6,D.y-13],[GUIDES[0].x,yy[0]],[GUIDES[1].x,yy[1]],[285,yy[1]+(s.guides[1]?-2:4)],[raft+5,66]],-run*40)}
  // Brake mount below the drum; the lever presses its shoe to the barrel when set.
  const M=SPOTS.mount;this.socket(c,M,'mount');plate(c,M.x-5,M.y-3,10,6)
  if(s.at.brake&&this.drag?.k!=='brake'){const k=this.brakeK??(s.braked?1:0),tip=[M.x+20-6*k,M.y-12-8*k]
   for(let i=0;i<=16;i++){const x=M.x+(tip[0]-M.x)*i/16,y=M.y+(tip[1]-M.y)*i/16;px(c,R.ink,x-1,y-1,3,3)}
   for(let i=0;i<=16;i++){const x=M.x+(tip[0]-M.x)*i/16,y=M.y+(tip[1]-M.y)*i/16;px(c,i>11?R.leather[2]:R.oak[3],x,y,1,1);px(c,i>11?R.leather[1]:R.oak[1],x,y+1,1,1)}
   px(c,R.ink,tip[0]-3,tip[1]-3,6,6);px(c,'#a3392b',tip[0]-2,tip[1]-2,4,4);px(c,'#d4604a',tip[0]-2,tip[1]-2,2,1)
   px(c,R.ink,M.x+3,M.y-16+4*(1-k)-1,12,4);px(c,k>.5?R.brass[3]:R.oak[2],M.x+4,M.y-16+4*(1-k),10,2)
   if(this.hot?.brake)ring(c,tip[0],tip[1],6,'#f1d193')}
  // Gears: installed ones mesh and turn together; a fault judders them.
  const turn=run*18,spinOf=k=>{const at=s.at[k];if(!at||this.drag?.k===k)return 0;return (at==='s1'?1:at==='s2'?-1:0)*turn*s.crank}
  for(const k of ['drive','transmit']){const q=this.pos(k);if(!s.at[k]&&this.drag?.k!==k&&!this.anims[k])continue;if(this.drag?.k===k)this.lift(c,q,PARTS[k].r);gearArt(P,Math.round(q.x),Math.round(q.y),PARTS[k].r,PARTS[k].teeth,k==='drive'?R.bronze:R.iron,spinOf(k)+(k==='drive'?.2:0))}
  // The crank on the input shaft, and the brass plate that shows its turn.
  const S1=SPOTS.s1,ca=Math.PI+run*10*s.crank,gx=Math.round(S1.x+Math.cos(ca)*22),gy=Math.round(S1.y+Math.sin(ca)*22)
  for(let i=0;i<=22;i++){const x=S1.x+(gx-S1.x)*i/22,y=S1.y+(gy-S1.y)*i/22;px(c,R.ink,x-1,y-1,3,3)}
  for(let i=0;i<=22;i++){const x=S1.x+(gx-S1.x)*i/22,y=S1.y+(gy-S1.y)*i/22;px(c,R.iron[3],x,y,1,1)}
  px(c,R.ink,gx-3,gy-5,7,10);px(c,R.leather[2],gx-2,gy-4,5,8);px(c,R.oak[4],gx-2,gy-4,2,2);litDisc(P,S1.x,S1.y,3.2,R.iron)
  plaque(c,PLATE.x,PLATE.y,s.crank,this.flash?.part==='crank'&&Math.floor(t*8)%2,this.hot?.plate)
  // Parts on the shelf are drawn with the same art as in the world; a part in hand lifts with a shadow.
  for(const k of ORDER){
   const q=this.pos(k),held=this.drag?.k===k,moving=this.anims[k]
   if(s.at[k]&&!held&&!moving&&k!=='pin')continue
   if(k==='drive'||k==='transmit'){if(!s.at[k]&&!held&&!moving)bigProp(c,k==='drive'?'driveGear':'smallGear',q.x,q.y+20);continue}
   if(k==='pin'&&s.at.pin&&!held&&!moving){const h=SPOTS[s.at.pin];solid(P,h.x+3,h.y,6,R.iron,(x,y)=>(y===-1||y===0)&&x>=-2&&x<=6,(x,y)=>y<0?.9:-.3);solid(P,h.x,h.y,5,R.iron,(x,y)=>{const d=Math.hypot(x+.5,y+.5);return d<=4.6&&d>=2.2},(x,y)=>(-(x+.5)-(y+.5))/6);continue}
   if(held)this.lift(c,q,10)
   bigProp(c,{rope:'ropeCoil',brake:'brakeLever',pin:'lockPin'}[k],q.x,q.y+20)
  }
  // Where a part in hand would go: every matching fitting glows faintly, nearest strongest.
  if(this.drag){const kind=PARTS[this.drag.k].fits;for(const q of Object.values(SPOTS))if(q.kind===kind){const d=Math.hypot(this.drag.x-q.x,this.drag.y-q.y);ring(c,q.x,q.y,(PARTS[this.drag.k].r||9)+3,d<16?'#f6dc9a':'#8f7a4f')}}
  const f=this.flash;if(f&&SPOTS[f.part]&&Math.floor(t*8)%2)ring(c,SPOTS[f.part].x,SPOTS[f.part].y,f.part==='drum'?26:18,'#e0553f')
  for(const q of this.motes){c.globalAlpha=Math.max(0,q.life/q.max);px(c,q.color,q.x,q.y,q.size,q.size)}c.globalAlpha=1
  c.restore()
  if(ok){c.globalAlpha=.22*Math.sin(Math.min(1,this.anim.t/2.2)*Math.PI);px(c,'#ffe7a6',0,0,W,H);c.globalAlpha=1}
 }
 // A fitting's recess: the same for every fitting of a kind.
 socket(c,q,kind){if(kind==='shaft')px(c,'#121816',q.x-7,q.y-7,14,14)}
 // Lifted parts cast a soft shadow below them.
 lift(c,q,r){c.globalAlpha=.35;px(c,'#000',q.x-r+3,q.y+r-1,r*2-4,3);c.globalAlpha=1}
}
// A brass plate with a curved arrow: the crank's winding direction (+1 sunwise, −1 against).
function plaque(c,x,y,dir,hot,hover){
 const col=hot?'#e0553f':'#fbe7b0';px(c,R.ink,x-11,y-10,22,20);px(c,R.brass[2],x-10,y-9,20,18);px(c,R.brass[3],x-10,y-9,20,1);px(c,R.brass[1],x-10,y+8,20,1)
 for(const [a,b] of [[-8,-7],[7,-7],[-8,6],[7,6]])px(c,R.brass[0],x+a,y+b,1,1)
 if(hover){px(c,'#f1d193',x-11,y-10,22,1);px(c,'#f1d193',x-11,y+9,22,1)}
 const r=5,start=-2.4,span=4.4
 for(let k=0;k<=span;k+=.1){const a=start+dir*k;px(c,R.brass[0],x+Math.cos(a)*r,y+1+Math.sin(a)*r);px(c,col,x+Math.cos(a)*r,y+Math.sin(a)*r)}
 const end=start+dir*span,hx=x+Math.cos(end)*r,hy=y+Math.sin(end)*r,tx=-Math.sin(end)*dir,ty=Math.cos(end)*dir
 for(let k=0;k<4;k++){const bx=hx-tx*k,by=hy-ty*k;px(c,col,bx-ty*(3-k)*.6-1+tx,by+tx*(3-k)*.6,1,1);px(c,col,bx+ty*(3-k)*.6+tx,by-tx*(3-k)*.6,1,1)}
 px(c,col,hx,hy,2,2)
}
