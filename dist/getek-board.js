// The Perahu Getek pulley repair (CHAPTER_II_REVISION.md §7): a drag-and-drop mechanism board.
// Najwa drags the five parts she found from the shelf onto a timber-and-iron winch. Nothing on
// the frame outlines where a part goes; the notice-board manual and the parts' own shapes decide.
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
// A gear drawn pixel by pixel: teeth, web, rim light, and its keyed bore.
function gear(c,x,y,r,teeth,angle,tone){
 const [dark,mid,light]=tone,inner=r-3
 for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){
  const d=Math.hypot(dx,dy);if(d>r+.4)continue
  const a=Math.atan2(dy,dx)-angle,tooth=((a/(2*Math.PI))*teeth%1+1)%1<.5
  if(d>inner&&!tooth)continue
  let col=mid;if(d>inner-1.2)col=dark;if(d<inner-1.2&&d>inner-2.4&&dx+dy<0)col=light;if(d<5)col=dark;if(d<2.6)col='#141815'
  if(r>14&&d>7&&d<inner-3&&(((a/(2*Math.PI))*6%1+1)%1)<.18)col=dark
  px(c,col,x+dx,y+dy)
 }
 px(c,'#141815',x-1,y-4,2,2)
}
function rope(c,points,tone='#b69468'){
 for(let i=1;i<points.length;i++){const [x0,y0]=points[i-1],[x1,y1]=points[i],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))
  for(let k=0;k<=n;k++){const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n;px(c,'#5d4630',x,y,1,2);if(k%3===0)px(c,tone,x,y,1,1)}}
}
const iron=['#2b302d','#5c625b','#9aa196'],brass=['#4d3a1f','#9b7a3f','#e2c17a']
export class GetekBoard{
 constructor(game,o,done){
  this.g=game;this.o=o;this.done=done;this.s=getekInitial();this.fails=0;this.drag=null;this.sel=null;this.anim=null;this.flash=null;this.msg=null;this.t=0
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
  el('p',this.tr('Drag each part from the shelf onto the winch. Tap a guide wheel to pass the rope over or under it, the red lever head to set or release the brake, and the plate by the crank to change its turn. A fitted part taps back to the shelf.','Seret setiap komponen dari rak ke derek. Ketuk roda pemandu untuk melewatkan tali di atas atau bawahnya, kepala tuas merah untuk menarik atau melepas rem, dan pelat di samping engkol untuk mengganti arah putarnya. Ketuk komponen yang terpasang untuk mengembalikannya ke rak.')).className='getekHelp'
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;canvas.className='getekCanvas';canvas.setAttribute('aria-label',this.tr('Winch mechanism','Mekanisme derek'));wrap.append(canvas);this.canvas=canvas;this.c=canvas.getContext('2d')
  this.feedback=el('p','');this.feedback.className='boardFeedback';this.feedback.setAttribute('role','status')
  const actions=el('footer','')
  const btn=(label,fn,cls='')=>{const n=el('button',label,actions);n.type='button';n.className=cls;n.onclick=e=>{e.stopPropagation();fn()};return n}
  this.testButton=btn(this.tr('Test mechanism','Uji mekanisme'),()=>this.test(),'confirm')
  btn(this.tr('Reset','Ulangi'),()=>{if(this.anim)return;this.s=getekInitial();this.say(null);g.fx('gear-click')})
  btn(this.tr('Step away','Tinggalkan'),()=>this.close())
  canvas.addEventListener('pointerdown',e=>this.down(e));canvas.addEventListener('pointermove',e=>this.move(e));canvas.addEventListener('pointerup',e=>this.up(e));canvas.addEventListener('pointercancel',()=>{this.drag=null})
  host.replaceChildren(wrap);this.wrap=wrap
 }
 close(){this.closed=true;this.g.ui.close()}
 say(m){this.msg=m;this.feedback.textContent=m?this.tr(m.en,m.id):''}
 point(e){const r=this.canvas.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
 // Where each part sits on the shelf when it is not installed.
 shelf(k){return {x:46+ORDER.indexOf(k)*57,y:176}}
 pos(k){const at=this.s.at[k];if(this.drag?.k===k)return {x:this.drag.x,y:this.drag.y};return at?SPOTS[at]:this.shelf(k)}
 hitPart(x,y){
  for(const k of [...ORDER].reverse()){const p=this.pos(k),r=PARTS[k].r||12;if(Math.hypot(x-p.x,y-p.y)<=r+3)return k}
  return null
 }
 locked(k){return !!this.s.at.pin&&k!=='pin'}
 down(e){
  if(this.anim)return;const [x,y]=this.point(e);this.canvas.setPointerCapture?.(e.pointerId)
  this.press={x,y,moved:false}
  const k=this.hitPart(x,y)
  if(k&&!(this.s.at[k]&&this.tap(x,y,true))){this.drag={k,x,y,ox:x,oy:y}}
 }
 move(e){if(!this.drag||!this.press)return;const [x,y]=this.point(e);if(Math.hypot(x-this.press.x,y-this.press.y)>3)this.press.moved=true;if(this.press.moved){this.drag.x=x;this.drag.y=y}}
 up(e){
  if(this.anim||!this.press)return;const [x,y]=this.point(e),press=this.press;this.press=null;const drag=this.drag;this.drag=null
  if(drag&&press.moved){this.drop(drag.k,x,y);return}
  // A tap: select a shelf part, place the selected part, or work a fitted control.
  if(this.tap(x,y))return
  const k=this.hitPart(x,y)
  if(k&&!this.s.at[k]){this.sel=this.sel===k?null:k;this.g.fx('gear-click');return}
  if(k&&this.s.at[k]){this.drop(k,-99,-99);return}
  if(this.sel){this.drop(this.sel,x,y);this.sel=null}
 }
 // Controls on the frame. `probe` only reports whether the point is a control.
 tap(x,y,probe=false){
  const s=this.s
  if(s.at.rope)for(const [i,q] of GUIDES.entries())if(Math.hypot(x-q.x,y-q.y)<9){if(!probe){if(s.at.pin)this.say({en:'Pull the pin before changing the rig.',id:'Cabut pasaknya dulu sebelum mengubah susunan.'});else{s.guides[i]=1-s.guides[i];this.g.fx('gear-click')}}return true}
  if(s.at.brake&&x>182&&x<198&&y>98&&y<126&&Math.hypot(x-SPOTS.h1.x,y-SPOTS.h1.y)>9){if(!probe){s.braked=!s.braked;this.g.fx('step-wood')}return true}
  if(Math.hypot(x-PLATE.x,y-PLATE.y)<10){if(!probe){s.crank=-s.crank;this.g.fx('gear-click')}return true}
  return false
 }
 drop(k,x,y){
  const s=this.s,part=PARTS[k],from=s.at[k]
  if(this.locked(k)){this.say({en:'Pull the pin before changing the rig.',id:'Cabut pasaknya dulu sebelum mengubah susunan.'});this.g.fx('wrong');return}
  if(k==='pin'&&from&&!s.braked){this.say({en:'The pin is jammed under load. Set the brake first.',id:'Pasaknya terjepit beban. Tarik rem dulu.'});return}
  let best=null,dist=15
  for(const [name,spot] of Object.entries(SPOTS)){if(spot.kind!==part.fits)continue;const d=Math.hypot(x-spot.x,y-spot.y);if(d<dist&&!Object.entries(s.at).some(([o,a])=>o!==k&&a===name)){best=name;dist=d}}
  if(k==='rope'&&x>156&&x<200&&y>78&&y<106)best='drum'
  if(best&&k==='pin'&&!s.braked){this.say({en:'Hold the load with the brake before seating the pin.',id:'Tahan beban dengan rem sebelum memasang pasak.'});this.g.fx('wrong');return}
  s.at[k]=best;if(k==='rope'&&!best)s.guides=[0,0];if(k==='brake'&&!best)s.braked=false
  this.say(null);this.g.fx(best?(k==='rope'?'step-wood':'gear-click'):'stone')
 }
 test(){
  if(this.anim)return;const fault=getekCheck(this.s)
  if(!fault){this.anim={t:0,ok:true};this.say(null);this.g.fx('puzzle');this.testButton.disabled=true;return}
  this.fails++;this.anim={t:0,ok:false};this.flash={part:fault.part,t:0};this.g.fx('wrong')
  this.say(this.fails>=3&&this.fails%3===0?{en:fault.en+'  Daffa: “Read the notice again, line by line. Which wheel is broad?”',id:fault.id+'  Daffa: “Coba baca lagi papannya, satu-satu. Roda mana yang besar?”'}:fault)
 }
 loop(now){
  if(this.closed||this.g.ui.screen!=='forestBoard'||!this.wrap.isConnected)return
  const dt=Math.min(.05,(now-this.last)/1000);this.last=now;this.t+=dt
  if(this.anim){this.anim.t+=dt;if(this.anim.ok&&this.anim.t>1.9){this.closed=true;this.g.ui.close();this.done();return}if(!this.anim.ok&&this.anim.t>.8)this.anim=null}
  if(this.flash){this.flash.t+=dt;if(this.flash.t>1.2)this.flash=null}
  this.draw();requestAnimationFrame(this.loop)
 }
 draw(){
  const c=this.c,s=this.s,t=this.t,run=this.anim?.ok?Math.min(1,this.anim.t/1.9):0,jam=this.anim&&!this.anim.ok?Math.sin(this.anim.t*40)*(1-this.anim.t/.8):0
  c.imageSmoothingEnabled=false;c.fillStyle='#1d2420';c.fillRect(0,0,W,H)
  // Workshop wall planks and the shelf.
  for(let y=0;y<146;y+=12){px(c,y%24?'#232b26':'#212824',0,y,W,12);px(c,'#18201b',0,y+11,W,1)}
  px(c,'#3b2c1f',0,146,W,H-146);px(c,'#5a4330',0,146,W,3);px(c,'#7b5c3e',0,146,W,1);for(let i=0;i<5;i++){px(c,'#2c2118',20+i*57,156,52,40);px(c,'#463424',21+i*57,157,50,38)}
  // Timber frame: base, uprights and top beam with iron straps.
  px(c,'#4b3524',18,134,284,9);px(c,'#6d4e33',18,134,284,2);px(c,'#4b3524',36,22,8,114);px(c,'#6d4e33',36,22,2,114);px(c,'#4b3524',276,22,8,114);px(c,'#6d4e33',276,22,2,114)
  px(c,'#4b3524',30,20,260,8);px(c,'#6d4e33',30,20,260,2);for(const x of [36,276])for(const y of [24,130]){px(c,'#5c625b',x-1,y,10,3);px(c,'#9aa196',x,y,2,1)}
  // Bearings: every shaft looks the same, so the board does not show which gear belongs where.
  for(const k of ['s1','s2','s3']){const q=SPOTS[k];px(c,'#30352f',q.x-5,q.y-5,10,10);px(c,'#5c625b',q.x-4,q.y-4,8,8);px(c,'#141815',q.x-2,q.y-2,4,4);px(c,'#9aa196',q.x-4,q.y-4,3,1)}
  px(c,'#3f2e20',SPOTS.s3.x-2,28,4,SPOTS.s3.y-32)
  // The drum: a horizontal barrel on the drum shaft, with a ratchet disc and its pin hole at the end.
  const D=SPOTS.drum;px(c,'#3a2b1e',D.x-22,D.y-13,44,26);px(c,'#7c5a3a',D.x-21,D.y-12,42,24);for(let i=0;i<4;i++)px(c,'#5c4229',D.x-21,D.y-10+i*6,42,1)
  px(c,'#9c7650',D.x-21,D.y-12,42,2)
  if(s.at.rope){const turn=(run*30)%6;for(let i=0;i<7;i++)px(c,'#b69468',D.x-19+i*6+Math.round(turn)%6,D.y-11,3,22);for(let y=-11;y<11;y+=3)px(c,'#5d4630',D.x-19,D.y+y,38,1)}
  const H1=SPOTS.h1;gearTiny(c,H1.x,H1.y,run*-9);px(c,'#141815',H1.x-1,H1.y-1,3,3)
  // Crank bracket with its pin hole, and the crank handle on the input shaft.
  const H2=SPOTS.h2;px(c,'#30352f',H2.x-6,H2.y-4,12,9);px(c,'#5c625b',H2.x-5,H2.y-3,10,7);px(c,'#141815',H2.x-1,H2.y-1,3,3)
  // Winding plate beside the crank shows the chosen turn.
  arrow(c,PLATE.x,PLATE.y,s.crank,this.flash?.part==='crank'&&Math.floor(t*8)%2)
  // Guide wheels on the top beam and the rope over or under them.
  for(const [i,q] of GUIDES.entries()){px(c,'#5c625b',q.x-1,28,3,q.y-30);gear(c,q.x,q.y,5,6,run*20,iron);if(this.flash?.part==='guide'+i&&Math.floor(t*8)%2)ring(c,q.x,q.y,8)}
  if(s.at.rope){const yy=s.guides.map((v,i)=>GUIDES[i].y+(v?-6:6));rope(c,[[D.x+4,D.y-13],[GUIDES[0].x,yy[0]],[GUIDES[1].x,yy[1]],[W,yy[1]+(s.guides[1]?-4:4)]])}
  // Brake mount under the drum, and the lever: pressed against the barrel when set.
  const M=SPOTS.mount;px(c,'#30352f',M.x-5,M.y-3,10,6);px(c,'#5c625b',M.x-4,M.y-2,8,4)
  if(s.at.brake&&this.drag?.k!=='brake'){const tip=s.braked?[M.x+14,M.y-20]:[M.x+20,M.y-12];rope(c,[[M.x,M.y],tip],'#7b7f75');px(c,'#8b2f24',tip[0]-2,tip[1]-3,5,5);px(c,'#c1473a',tip[0]-1,tip[1]-3,3,1);px(c,s.braked?'#cfa45f':'#6c5130',M.x+4,M.y-14+(s.braked?0:3),10,3)}
  // Installed gears turn together when the mechanism runs; a fault judders them.
  const turn=run*16,place=(k)=>{const p=this.pos(k);return p}
  for(const k of ['drive','transmit']){const p=place(k),at=s.at[k],spin=at==='s1'?turn*s.crank:at==='s2'?-turn*s.crank*11/20:0;gear(c,p.x+(at?jam:0),p.y,PARTS[k].r,PARTS[k].teeth,spin+(k==='drive'?.1:0),k==='drive'?brass:iron)}
  const S1=SPOTS.s1,ca=Math.PI+run*12*s.crank,gx=S1.x+Math.cos(ca)*22,gy=S1.y+Math.sin(ca)*22
  rope(c,[[S1.x,S1.y],[gx,gy]],'#7b7f75');px(c,'#30352f',S1.x-2,S1.y-2,4,4);px(c,'#6e4b2c',gx-3,gy-4,6,8);px(c,'#a07445',gx-2,gy-4,3,2)
  // Loose parts on the shelf (and anything being dragged) are drawn as themselves.
  if(!s.at.rope||this.drag?.k==='rope'){const p=this.pos('rope');coil(c,p.x,p.y)}
  if(!s.at.brake||this.drag?.k==='brake'){const p=this.pos('brake');lever(c,p.x,p.y)}
  {const p=this.pos('pin');pin(c,p.x,p.y,!!s.at.pin&&this.drag?.k!=='pin')}
  if(this.sel){const p=this.pos(this.sel);ring(c,p.x,p.y,(PARTS[this.sel].r||12)+4,'#f1d193')}
  const f=this.flash;if(f&&SPOTS[f.part]&&Math.floor(t*8)%2)ring(c,SPOTS[f.part].x,SPOTS[f.part].y,f.part==='drum'?24:16)
  if(run>0){c.globalAlpha=.25*Math.sin(run*Math.PI);px(c,'#ffe7a6',0,0,W,H);c.globalAlpha=1}
 }
}
function gearTiny(c,x,y,a){gear(c,x,y,7,8,a,iron)}
function ring(c,x,y,r,color='#e0553f'){for(let a=0;a<Math.PI*2;a+=1/r)px(c,color,x+Math.cos(a)*r,y+Math.sin(a)*r)}
// A brass plate with a curved arrow: the crank's winding direction (+1 sunwise, −1 against).
function arrow(c,x,y,dir,hot){
 const col=hot?'#e0553f':'#f0d590';px(c,'#2c2118',x-10,y-9,20,18);px(c,'#7a5e32',x-9,y-8,18,16);px(c,'#a88548',x-9,y-8,18,1);px(c,'#4d3a1f',x-9,y+7,18,1)
 for(const [a,b] of [[-8,-7],[7,-7],[-8,6],[7,6]])px(c,'#4d3a1f',x+a,y+b,1,1)
 const r=5,start=-2.4,span=4.4
 for(let k=0;k<=span;k+=.12){const a=start+dir*k;px(c,col,x+Math.cos(a)*r,y+Math.sin(a)*r)}
 const end=start+dir*span,hx=x+Math.cos(end)*r,hy=y+Math.sin(end)*r,tx=-Math.sin(end)*dir,ty=Math.cos(end)*dir
 for(let k=0;k<4;k++){const bx=hx-tx*k,by=hy-ty*k;px(c,col,bx-ty*(3-k)*.6-1+tx,by+tx*(3-k)*.6,1,1);px(c,col,bx+ty*(3-k)*.6+tx,by-tx*(3-k)*.6,1,1)}
 px(c,col,hx,hy,2,2)
}
function coil(c,x,y){for(let i=0;i<3;i++){px(c,'#5d4630',x-10+i*2,y-8+i,20-i*4,16-i*2);px(c,'#b69468',x-9+i*2,y-7+i,18-i*4,1);px(c,'#8d6f4a',x-9+i*2,y+6-i,18-i*4,1)}px(c,'#2c2118',x-3,y-2,6,4);px(c,'#b69468',x+8,y+4,6,2)}
function lever(c,x,y){rope(c,[[x-10,y+8],[x+8,y-8]],'#7b7f75');px(c,'#8b2f24',x+6,y-11,6,6);px(c,'#c1473a',x+7,y-11,4,1);px(c,'#30352f',x-13,y+6,7,5)}
function pin(c,x,y,seated){if(seated){px(c,'#2b302d',x-4,y-6,9,3);px(c,'#9aa196',x-3,y-6,7,1);px(c,'#5c625b',x-1,y-3,3,6)}else{px(c,'#2b302d',x-8,y-2,16,4);px(c,'#9aa196',x-7,y-2,14,1);px(c,'#5c625b',x-11,y-5,4,10);px(c,'#c9cfc1',x-11,y-5,1,10)}}
