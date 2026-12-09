// The Missing Records (CHAPTER_II.md, Abandoned District): the archive board. Five documents lie on the desk; Najwa
// drags each onto a pinned slot of the timeline and sets the month on its tag, then pins the timeline. The art is
// painted and lit in pixelcore (tools/pixelcore/boards, ?part=records). Rules stay in forest-puzzles.js `evaluate`.
import {evaluate} from './forest-puzzles.js'
import {papers} from './forest-story.js'
const W=320,H=204,CW=44,CH=30,S=4 // S: the canvas is drawn at 4× so its small labels stay sharp; the art stays nearest-neighbour
const art=typeof Image==='undefined'?{}:new Image();if(art.src!==undefined)art.src=new URL('./assets/props/records-board.png',import.meta.url)
// Where the art sits in records-board.png: the board, then the five cards, the parchment strip and the wax seal.
const CARD=k=>[4+k*52,214],STRIP=[4,256,150,22],SEAL=[170,256,17,17]
export const SLOT=k=>({x:22+k*58,y:36,w:46,h:34})
export const TAG=k=>({x:22+k*58+9,y:76,w:28,h:16})
export const HOME=k=>({x:46+k*45,y:[146,154,143,156,149][k]})
const LABEL=[['Inspect','Periksa'],['Medicine','Obat'],['Physician','Tabib'],['Petition','Permohonan'],['Road','Jalan']]
export const ORDER=[4,2,0,3,1] // how the documents lie on the desk: shuffled, never in timeline order
export const CONCLUSIONS=[
 ['Ashening predates the kingdom’s arrival.','Ashening sudah ada sebelum kerajaan datang.'],
 ['The inspection and the medicine preceded the first recorded case.','Pemeriksaan alat dan persiapan obat mendahului kasus pertama yang tercatat.'],
 ['The forest was proven to cause Ashening.','Hutan terbukti menyebabkan Ashening.'],
 ['Zabuza caused the disease.','Zabuza menyebabkan penyakit ini.']
]
export class RecordsBoard{
 constructor(game,o,done){
  this.g=game;this.o=o;this.done=done;this.t=0;this.attempts=0;this.reset();this.build()
  this.loop=this.loop.bind(this);this.last=performance.now();requestAnimationFrame(this.loop)
 }
 tr(en,id){return this.g.language.enabled?id:en}
 reset(){
  this.slots=[-1,-1,-1,-1,-1];this.months=[1,1,1,1,1];this.drag=null;this.shake=0;this.sealed=null;this.deduction=false;this.answer=-1
  this.pos=ORDER.map((_,k)=>null);for(const [k,i] of ORDER.entries())this.pos[i]={...HOME(k)}
 }
 build(){
  const g=this.g,host=document.getElementById('center');host.hidden=false;host.className='forestBoard';g.ui.screen='forestBoard';g.keys.clear();document.getElementById('prompt').hidden=true
  const wrap=document.createElement('section');wrap.className='mechanic getek records';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true')
  const el=(tag,str,parent=wrap)=>{const n=document.createElement(tag);n.textContent=str;parent.append(n);return n}
  el('small',this.tr('FIELD JOURNAL  /  ARUNIKA ABANDONED DISTRICT','JURNAL PERJALANAN  /  KAWASAN TERBENGKALAI ARUNIKA'))
  el('h2',this.tr('The Missing Records','Arsip yang Hilang'))
  this.help=el('p',this.tr('Drag each document onto the timeline, then tap the left or right of its tag to set the month. Tap a document to read it.','Seret tiap dokumen ke papan urutan, lalu ketuk kiri atau kanan labelnya untuk mengatur bulan. Ketuk dokumen untuk membacanya.'));this.help.className='getekHelp'
  const canvas=document.createElement('canvas');canvas.width=W*S;canvas.height=H*S;canvas.className='getekCanvas';canvas.setAttribute('aria-label',this.tr('Timeline board','Papan urutan waktu'));wrap.append(canvas);this.canvas=canvas;this.c=canvas.getContext('2d')
  this.feedback=el('p','');this.feedback.className='boardFeedback';this.feedback.setAttribute('role','status')
  this.answers=el('div','');this.answers.className='conclusions';this.answers.hidden=true
  CONCLUSIONS.forEach((a,i)=>{const b=el('button',this.tr(...a),this.answers);b.type='button';b.dataset.answer=String(i);b.onclick=e=>{e.stopPropagation();this.conclude(i)}})
  const actions=el('footer','')
  const btn=(label,fn)=>{const n=el('button',label,actions);n.type='button';n.onclick=e=>{e.stopPropagation();fn()};return n}
  this.pinBtn=btn(this.tr('Pin the timeline','Sematkan urutan'),()=>this.test())
  btn(this.tr('Reset','Ulangi'),()=>{if(this.sealed)return;this.reset();this.say('');this.g.fx('paper')})
  btn(this.tr('Step away','Tinggalkan'),()=>this.close())
  canvas.addEventListener('pointerdown',e=>this.down(e));canvas.addEventListener('pointermove',e=>this.move(e))
  canvas.addEventListener('pointerup',e=>this.up(e));canvas.addEventListener('pointercancel',e=>this.up(e))
  host.replaceChildren(wrap);this.wrap=wrap
 }
 say(text){this.feedback.textContent=text||''}
 close(){this.closed=true;this.g.ui.close()}
 point(e){const r=this.canvas.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
 where(i){const s=this.slots.indexOf(i);if(s>=0){const q=SLOT(s);return {x:q.x+1,y:q.y+2}}return this.pos[i]}
 hitCard(x,y){
  // the card on top wins: a dragged one, then those on the board, then the desk in reverse lying order
  for(const i of [...ORDER].reverse().sort((a,b)=>(this.slots.includes(b)?0:1)-(this.slots.includes(a)?0:1))){const p=this.where(i);if(x>=p.x&&x<p.x+CW&&y>=p.y&&y<p.y+CH)return i}
  return -1
 }
 down(e){
  if(this.sealed||!e.isPrimary)return;const [x,y]=this.point(e)
  for(let k=0;k<5;k++){const q=TAG(k);if(x>=q.x&&x<q.x+q.w&&y>=q.y&&y<q.y+q.h){this.months[k]=x<q.x+q.w/2?(this.months[k]+6)%8+1:this.months[k]%8+1;this.tagBump={k,t:0};this.g.fx('pin');return}}
  const i=this.hitCard(x,y);if(i<0)return
  const p=this.where(i);this.drag={i,dx:x-p.x,dy:y-p.y,x:p.x,y:p.y,sx:x,sy:y,moved:false};try{this.canvas.setPointerCapture(e.pointerId)}catch{}this.g.fx('paper')
 }
 move(e){const d=this.drag;if(!d)return;const [x,y]=this.point(e);d.x=x-d.dx;d.y=y-d.dy;if(Math.hypot(x-d.sx,y-d.sy)>3)d.moved=true}
 up(e){
  const d=this.drag;if(!d)return;this.drag=null
  if(!d.moved){const [en,id,a,b]=papers[d.i];this.say(this.tr(en+': '+a,id+': '+b));return}
  const cx=d.x+CW/2,cy=d.y+CH/2,from=this.slots.indexOf(d.i)
  const k=[0,1,2,3,4].find(k=>{const q=SLOT(k);return cx>=q.x-6&&cx<q.x+q.w+6&&cy>=q.y-8&&cy<q.y+q.h+10})
  if(k===undefined){if(from>=0)this.slots[from]=-1;this.pos[d.i]={x:Math.max(2,Math.min(W-CW-2,d.x)),y:Math.max(132,Math.min(H-CH-2,d.y))};this.g.fx('paper');return}
  const other=this.slots[k];this.slots[k]=d.i
  if(from>=0&&from!==k)this.slots[from]=other;else if(other>=0&&other!==d.i)this.pos[other]={...HOME(ORDER.indexOf(other))}
  this.landed={k,t:0};this.g.fx('pin')
 }
 state(){return {cards:this.slots.slice(),months:this.months.slice(),deduction:this.deduction,answer:this.answer}}
 test(){
  if(this.sealed)return
  if(this.slots.includes(-1)){this.say(this.tr('Every slot needs a document first.','Isi semua slot dengan dokumen dulu.'));this.g.fx('wrong');return}
  const result=evaluate('records',this.state())
  if(result==='deduce'){this.deduction=true;this.sealed={t:0};this.g.fx('stamp');this.say(this.tr('The intervals agree. What do the records show?','Jarak waktunya cocok. Apa yang ditunjukkan arsip ini?'))
   this.answers.hidden=false;this.wrap.classList.add('deducing');this.pinBtn.disabled=true;this.help.textContent=this.tr('Choose the conclusion the timeline supports.','Pilih kesimpulan yang didukung urutan ini.');return}
  this.attempts++;this.shake=.45;this.g.fx('wrong');this.say(this.g.language.enabled?result[1]:result[0])
  if(this.attempts>=2)this.say((this.g.language.enabled?result[1]:result[0])+' '+this.tr('Daffa: Start from the inspection order. Every other paper counts from it.','Daffa: Mulai dari perintah pemeriksaan. Dokumen lain dihitung dari situ.'))
 }
 conclude(i){
  if(this.finishing)return;this.answer=i
  const result=evaluate('records',this.state())
  if(result){this.g.fx('wrong');this.say(this.g.language.enabled?result[1]:result[0]);this.answers.children[i].classList.add('wrong');return}
  this.answers.children[i].classList.add('right');this.finishing={t:0};this.g.fx('puzzle');this.say(this.tr('The kingdom arrived before the sickness did.','Kerajaan datang lebih dulu daripada penyakitnya.'))
 }
 loop(now){
  if(this.closed||this.g.ui.screen!=='forestBoard'||!this.wrap.isConnected)return
  const dt=Math.min(.05,(now-this.last)/1000);this.last=now;this.t+=dt;this.shake=Math.max(0,this.shake-dt)
  if(this.landed){this.landed.t+=dt;if(this.landed.t>.3)this.landed=null}
  if(this.tagBump){this.tagBump.t+=dt;if(this.tagBump.t>.2)this.tagBump=null}
  if(this.sealed)this.sealed.t+=dt
  if(this.finishing){this.finishing.t+=dt;if(this.finishing.t>1.6){this.closed=true;this.g.ui.close();this.done();return}}
  this.draw();requestAnimationFrame(this.loop)
 }
 card(i,x,y,lift=0){
  const c=this.c,[sx,sy]=CARD(i);if(lift){c.fillStyle='rgba(10,8,6,.35)';c.fillRect(Math.round(x)+3,Math.round(y)+4,CW,CH)}
  c.drawImage(art,sx,sy,CW,CH,Math.round(x),Math.round(y)-lift,CW,CH)
  // a short name on a clean label across the paper, so the five can be told apart at a glance
  const X=Math.round(x),Y=Math.round(y)-lift;c.fillStyle='#f3e6c2';c.fillRect(X+3,Y+12,38,9);c.fillStyle='#c8b48a';c.fillRect(X+3,Y+20,38,1)
  c.font='7px Pixel';c.textAlign='center';c.fillStyle='#3a2c1c';c.fillText(this.tr(...LABEL[i]),X+22,Y+19,36)
 }
 draw(){
  const c=this.c,t=this.t;c.setTransform(S,0,0,S,0,0);c.imageSmoothingEnabled=false
  if(!art.complete||!art.naturalWidth){c.fillStyle='#191c1b';c.fillRect(0,0,W,H);return}
  const sh=this.shake>0?Math.round(Math.sin(t*60)*2*this.shake/.45):0
  c.drawImage(art,0,0,W,H,0,0,W,H)
  // the lamp breathes a little
  c.fillStyle=`rgba(255,190,110,${.05+.03*Math.sin(t*7)+.02*Math.sin(t*13)})`;c.fillRect(244,132,76,72)
  // when the thread is wrong it jumps; once sealed it glows gold along its length
  if(sh||this.sealed){for(let k=0;k<4;k++){const a=22+k*58+23;for(let x=a;x<=a+58;x+=1){const u=(x-a)/58,y=33+Math.round(Math.sin(u*Math.PI)*6)+(sh?Math.round(Math.sin(u*Math.PI*3+t*40)*sh):0)
   c.fillStyle=this.sealed?(Math.abs(u-((this.sealed.t*.9)%1))<.12?'#fff4c8':'#e6c78e'):'#dc7050';c.fillRect(x,y,1,1)}}}
  for(let k=0;k<5;k++){const q=TAG(k),bump=this.tagBump?.k===k?Math.round(Math.sin(this.tagBump.t/.2*Math.PI)*2):0
   c.font='10px Pixel';c.textAlign='center';c.fillStyle='#3a2c1c';c.fillText(String(this.months[k]),q.x+q.w/2,q.y+13-bump)
   c.font='6px Pixel';c.fillStyle='#7a2a20';c.fillText(this.tr('MONTH','BULAN'),q.x+q.w/2,q.y+5)
   c.fillStyle='#6a1c1a';c.fillRect(q.x+3,q.y+9,1,3);c.fillRect(q.x+2,q.y+10,1,1);c.fillRect(q.x+q.w-4,q.y+9,1,3);c.fillRect(q.x+q.w-3,q.y+10,1,1)}
  // the documents on the desk, then those pinned, then the one in hand
  for(const i of ORDER)if(!this.slots.includes(i)&&this.drag?.i!==i)this.card(i,this.pos[i].x,this.pos[i].y)
  for(let k=0;k<5;k++){const i=this.slots[k];if(i<0||this.drag?.i===i)continue;const q=SLOT(k),drop=this.landed?.k===k?Math.round((1-this.landed.t/.3)*3):0
   this.card(i,q.x+1+sh,q.y+2,drop);c.fillStyle='#c8a568';c.fillRect(q.x+22,q.y-1,3,3);c.fillStyle='#f4e0a0';c.fillRect(q.x+22,q.y-1,1,1)}
  if(this.drag)this.card(this.drag.i,this.drag.x,this.drag.y,3)
  // the wax seal comes down on the middle of the board once the timeline holds
  if(this.sealed){const k=Math.min(1,this.sealed.t/.35),s=1+(1-k)*1.5,[sx,sy,sw,shh]=SEAL;c.save();c.globalAlpha=Math.min(1,k*2);c.translate(160,104);c.scale(s,s);c.drawImage(art,sx,sy,sw,shh,-8,-8,sw,shh);c.restore()
   if(k<1){c.fillStyle=`rgba(255,240,200,${(1-k)*.4})`;c.fillRect(0,0,W,H)}}
  if(this.finishing){c.fillStyle=`rgba(255,226,150,${Math.min(.35,this.finishing.t*.3)})`;c.fillRect(0,0,W,H)}
 }
}
