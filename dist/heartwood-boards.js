// The three Heartwood trials as illustrated, hands-on boards (CHAPTER_II.md: offerings, counterweight, mechanical gate).
// The art is painted and lit in pixelcore (tools/pixelcore/boards, ?part=offerings|balance|gears): each PNG holds the
// 320×204 board at (0,0) and its loose pieces below. Rules stay in forest-puzzles.js `evaluate` and `gearTrain`.
import {evaluate,gearTrain,sockets} from './forest-puzzles.js'
const W=320,H=204
const load=name=>{const i=typeof Image==='undefined'?{}:new Image();if(i.src!==undefined)i.src=new URL('./assets/props/'+name+'-board.png',import.meta.url);return i}
const art={offerings:load('offerings'),balance:load('balance'),gears:load('gears')}
const ease=t=>1-(1-Math.min(1,Math.max(0,t)))**3
class Board{
 constructor(game,o,done,k,title,help,place){
  this.g=game;this.o=o;this.done=done;this.k=k;this.t=0;this.attempts=0;this.art=art[k];this.reset()
  const g=this.g,host=document.getElementById('center');host.hidden=false;host.className='forestBoard';g.ui.screen='forestBoard';g.keys.clear();document.getElementById('prompt').hidden=true
  const wrap=document.createElement('section');wrap.className='mechanic getek heartwoodBoard '+k;wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true')
  const el=(tag,str,parent=wrap)=>{const n=document.createElement(tag);n.textContent=str;parent.append(n);return n}
  el('small',this.tr('FIELD JOURNAL  /  HEARTWOOD  /  ','JURNAL PERJALANAN  /  HEARTWOOD  /  ')+this.tr(...place))
  el('h2',this.tr(...title));this.help=el('p',this.tr(...help));this.help.className='getekHelp'
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;canvas.className='getekCanvas';canvas.setAttribute('aria-label',this.tr(...title));wrap.append(canvas);this.canvas=canvas;this.c=canvas.getContext('2d')
  this.feedback=el('p','');this.feedback.className='boardFeedback';this.feedback.setAttribute('role','status')
  const actions=el('footer',''),btn=(label,fn)=>{const n=el('button',label,actions);n.type='button';n.onclick=e=>{e.stopPropagation();fn()};return n}
  this.testBtn=btn(this.tr(...this.verb()),()=>this.test())
  btn(this.tr('Reset','Ulangi'),()=>{if(this.finishing)return;this.reset();this.say('');this.g.fx('stone')})
  btn(this.tr('Step away','Tinggalkan'),()=>this.close())
  canvas.addEventListener('pointerdown',e=>{if(!this.finishing&&e.isPrimary){const p=this.point(e);if(this.down(...p)){try{canvas.setPointerCapture(e.pointerId)}catch{}}}})
  canvas.addEventListener('pointermove',e=>{const p=this.point(e);this.hover=p;if(this.drag){this.drag.x=p[0]-this.drag.dx;this.drag.y=p[1]-this.drag.dy;if(Math.hypot(p[0]-this.drag.sx,p[1]-this.drag.sy)>3)this.drag.moved=true}})
  const up=e=>{if(this.drag){const d=this.drag;this.drag=null;this.up(d,...this.point(e))}};canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up)
  host.replaceChildren(wrap);this.wrap=wrap
  this.loop=this.loop.bind(this);this.last=performance.now();requestAnimationFrame(this.loop)
 }
 tr(en,id){return this.g.language.enabled?id:en}
 say(text){this.feedback.textContent=text||''}
 close(){this.closed=true;this.g.ui.close()}
 point(e){const r=this.canvas.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
 fail(result,hint){this.attempts++;this.shake=.5;this.g.fx('wrong');this.say((this.g.language.enabled?result[1]:result[0])+(hint&&this.attempts>=2?' '+this.tr(...hint):''))}
 win(line){this.finishing={t:0};this.testBtn.disabled=true;this.g.fx('puzzle');this.say(this.tr(...line))}
 loop(now){
  if(this.closed||this.g.ui.screen!=='forestBoard'||!this.wrap.isConnected)return
  const dt=Math.min(.05,(now-this.last)/1000);this.last=now;this.t+=dt;this.shake=Math.max(0,(this.shake||0)-dt)
  this.tick?.(dt)
  if(this.finishing){this.finishing.t+=dt;if(this.finishing.t>this.hold){this.closed=true;this.g.ui.close();this.done();return}}
  const c=this.c;c.imageSmoothingEnabled=false
  if(!this.art.complete||!this.art.naturalWidth){c.fillStyle='#191c1b';c.fillRect(0,0,W,H)}else{c.drawImage(this.art,0,0,W,H,0,0,W,H);this.draw(c)}
  requestAnimationFrame(this.loop)
 }
 sprite(sx,sy,sw,sh,x,y,alpha=1){const c=this.c;if(alpha<1){c.save();c.globalAlpha=alpha}c.drawImage(this.art,sx,sy,sw,sh,Math.round(x),Math.round(y),sw,sh);if(alpha<1)c.restore()}
 torch(x,y){const c=this.c,f=.5+.5*Math.sin(this.t*9+x)*Math.sin(this.t*5.3+y);c.fillStyle=`rgba(255,170,90,${.06+.05*f})`;c.fillRect(x-10,y-10,21,24);c.fillStyle=`rgba(255,226,150,${.5+.4*f})`;c.fillRect(x,y-3-Math.round(f*2),1,2)}
 // a few motes drifting up through the lamplight
 dust(){const c=this.c;for(let i=0;i<14;i++){const s=i*97.13,x=(s*7.3+Math.sin(this.t*.6+i)*6)%W,y=H-((this.t*(6+i%5*2)+s*3.1)%H);c.fillStyle=`rgba(230,215,170,${.12+.1*(i%3)})`;c.fillRect(Math.round(x),Math.round(y),1,1)}}
}

// ── THE THREE OFFERINGS ─────────────────────────────────────────────────────
// Three niches, each with a carved line on its plate; six offerings lie on the cloth. Drag one into each bowl (drop
// it on another to swap, drag it back to the cloth to clear), then make the offering. The answer: seed, water, flame.
const THINGS=[['Seed','Benih'],['Water','Air'],['Flame','Api'],['Coin','Koin'],['Feather','Bulu'],['Stone','Batu']]
export const BOWL=[70,160,250],REST=k=>({x:24+k*48,y:160})
const CARVING=[['“The first prepares what has not yet grown.”','“Yang pertama menyiapkan yang belum tumbuh.”'],['“Its neighbour sustains what lives.”','“Tetangganya menjaga yang hidup.”'],['“The last returns the old to the earth.”','“Yang terakhir mengembalikan yang tua ke tanah.”']]
export class OfferingsBoard extends Board{
 constructor(g,o,done){super(g,o,done,'offerings',['The Three Offerings','Tiga Persembahan'],['Read each niche’s carving (tap its plate), then drag an offering from the cloth into each bowl.','Baca ukiran tiap ceruk (ketuk lempengnya), lalu seret persembahan dari kain ke tiap mangkuk.'],['Hall of Offerings','Balai Persembahan']);this.hold=2.6}
 verb(){return ['Make the offering','Persembahkan']}
 reset(){this.bowls=[-1,-1,-1];this.landed=null;this.read=-1}
 at(i){const b=this.bowls.indexOf(i);return b>=0?{x:BOWL[b]-12,y:80}:{x:REST(i).x-12,y:REST(i).y-12}}
 down(x,y){
  for(let b=0;b<3;b++){const px=BOWL[b],py=b===1?69:51;if(Math.abs(x-px)<11&&Math.abs(y-py)<9){this.read=b;this.readT=0;this.say(this.tr(...CARVING[b]));this.g.fx('rune');return false}}
  for(let i=5;i>=0;i--){const p=this.at(i);if(x>=p.x&&x<p.x+24&&y>=p.y&&y<p.y+24){this.drag={i,dx:x-p.x,dy:y-p.y,x:p.x,y:p.y,sx:x,sy:y};this.g.fx('pickup');return true}}
  return false
 }
 up(d,x,y){
  const from=this.bowls.indexOf(d.i),b=[0,1,2].find(b=>Math.abs(d.x+12-BOWL[b])<26&&d.y+12>60&&d.y+12<122)
  if(!d.moved){this.say(this.tr(...THINGS[d.i]));return}
  if(b===undefined){if(from>=0){this.bowls[from]=-1;this.g.fx('stone')}return}
  const other=this.bowls[b];this.bowls[b]=d.i;if(from>=0&&from!==b)this.bowls[from]=other;this.landed={b,t:0};this.g.fx('stone')
 }
 test(){
  if(this.finishing)return
  if(this.bowls.includes(-1)){this.say(this.tr('Every bowl needs an offering first.','Isi setiap mangkuk dulu.'));this.g.fx('wrong');return}
  const result=evaluate('offerings',{bowls:this.bowls.slice()})
  if(result){this.attempts++;this.shake=.5;this.g.fx('wrong');this.say(this.g.language.enabled?result[1]:result[0]);if(this.attempts>=3)this.say(this.tr('Daffa: What is left after a forest burns? Start from the last bowl.','Daffa: Apa yang tersisa setelah hutan terbakar? Coba pikirkan mangkuk terakhir.'));return}
  this.win(['The bowls answer one another. The seal turns.','Ketiga mangkuk saling menyahut. Segelnya berputar.']);this.g.fx('rune')
 }
 tick(dt){if(this.landed){this.landed.t+=dt;if(this.landed.t>.3)this.landed=null}if(this.read>=0){this.readT+=dt;if(this.readT>2.4)this.read=-1}}
 draw(c){
  const t=this.t,f=this.finishing?.t??-1,sh=this.shake>0?Math.round(Math.sin(t*60)*2*this.shake/.5):0
  this.torch(22,47);this.torch(298,47)
  // the carved numerals on each niche's plate; the one being read glows teal
  c.font='9px Pixel';c.textAlign='center'
  for(let b=0;b<3;b++){const px=BOWL[b],py=b===1?70:52;c.fillStyle=this.read===b?'#8ff0d8':'#4a4438';c.fillText(['I','II','III'][b],px,py+4);if(this.read===b){c.fillStyle=`rgba(95,224,196,${.18*(1-this.readT/2.4)})`;c.fillRect(px-10,py-7,20,15)}}
  // the rune channels light from each filled bowl, then all at once when the offering holds
  const lit=b=>this.bowls[b]>=0
  const chan=(b,k)=>{if(b===1)return [160,100-k*54/60];const ax=BOWL[b],u=k/60;return [Math.round(ax+(160-ax)*u),Math.round(100-36*Math.sin(u*Math.PI/2)-30*u*.6)]}
  for(let b=0;b<3;b++)if(lit(b)||f>=0)for(let k=0;k<=60;k++){const [x,y]=chan(b,k),run=f>=0?Math.min(1,f/.8):.35,pulse=Math.abs(k/60-((t*.7+b*.33)%1))<.06
   if(k/60>run&&f>=0)continue;c.fillStyle=f>=0?(pulse?'#e8fff6':'#7fe8d0'):(pulse?'#7fe8d0':'#3f9c8a');c.fillRect(x,y,1,1)}
  // the sealed circle: dim, then it fills and turns
  if(f>.8){const k=ease((f-.8)/.8);c.save();c.translate(160,30);c.rotate(k*Math.PI/2);c.fillStyle=`rgba(143,240,216,${.55*k})`;for(let a=0;a<8;a++){c.rotate(Math.PI/4);c.fillRect(-1,-11,2,6)}c.restore()
   c.fillStyle=`rgba(255,244,200,${.25*k*(1+.3*Math.sin(t*12))})`;c.beginPath();c.arc(160,30,12,0,Math.PI*2);c.fill()}
  // the offerings: on the cloth, in the bowls (they settle with a little drop), the one in hand
  for(let i=0;i<6;i++){if(this.drag?.i===i)continue;const p=this.at(i),b=this.bowls.indexOf(i),drop=this.landed&&this.landed.b===b?Math.round((1-this.landed.t/.3)*-4):0
   if(b<0){c.fillStyle='rgba(20,8,6,.35)';c.fillRect(p.x+5,p.y+21,14,2)}
   const rise=f>1.6&&b>=0?-Math.round(ease((f-1.6)/.8)*6):0;this.sprite(4+i*26,214,24,24,p.x+(b>=0?sh:0),p.y+drop+rise,f>1.6&&b>=0?1-ease((f-1.6)/.9):1)}
  if(this.drag){const d=this.drag;c.fillStyle='rgba(10,6,4,.35)';c.fillRect(Math.round(d.x)+6,Math.round(d.y)+24,14,2);this.sprite(4+d.i*26,214,24,24,d.x,d.y-2)}
  // when the bowls refuse, they ring red for a moment
  if(this.shake>0){c.fillStyle=`rgba(200,70,50,${this.shake*.4})`;for(const px of BOWL)c.fillRect(px-20,100,41,3)}
  if(f>=0){c.fillStyle=`rgba(180,255,230,${Math.max(0,.25-Math.abs(f-1.6)*.3)})`;c.fillRect(0,0,W,H)}
  this.dust()
 }
}

// ── THE COUNTERWEIGHT ───────────────────────────────────────────────────────
// A great beam on a pivot; two pans on chains. Six carved weights wait on the shelf. Drag them onto the pans: the
// beam answers at once, swinging on a spring, and the plaques keep count. Then release the counterweight.
export const WEIGHTS=[2,3,5,7,8,11],PIVOT=[160,34],ARM=104,HANG=106,MAXA=.13
export const size=w=>6+Math.round(w*1.7)+2
export const SHELF=(()=>{let x=102;return WEIGHTS.map(w=>{const s=size(w),p=x;x+=s+1;return p})})()
export class BalanceBoard extends Board{
 constructor(g,o,done){super(g,o,done,'balance',['The Counterweight','Batu Penyeimbang'],['Two pans, eighteen units each, three stones per pan. Only the left pan is reinforced for the heaviest stone. Drag the stones onto the pans.','Dua pelataran, masing-masing delapan belas satuan, tiga batu per sisi. Hanya sisi kiri diperkuat untuk batu terberat. Seret batu ke pelataran.'],['Hall of Scales','Balai Timbangan']);this.hold=2.4}
 verb(){return ['Release the counterweight','Lepas penyeimbang']}
 reset(){this.side=WEIGHTS.map(()=>0);this.a=0;this.v=0;this.landed=null}
 totals(){return [1,2].map(s=>WEIGHTS.reduce((v,w,i)=>v+(this.side[i]===s?w:0),0))}
 end(s){const a=this.a,d=s===1?-1:1;return [PIVOT[0]+d*ARM*Math.cos(a),PIVOT[1]+d*ARM*Math.sin(a)+5]}
 // where weight i stands: on the shelf, or packed into its pan from the middle out
 at(i){
  const s=this.side[i],w=size(WEIGHTS[i]),h=w-2
  if(!s)return {x:SHELF[i],y:150-h,w,h}
  const on=WEIGHTS.map((_,j)=>j).filter(j=>this.side[j]===s),total=on.reduce((v,j)=>v+size(WEIGHTS[j])-1,0),[ex,ey]=this.end(s)
  let x=ex-total/2;for(const j of on){if(j===i)break;x+=size(WEIGHTS[j])-1}
  return {x,y:ey+HANG-h,w,h}
 }
 down(x,y){for(let i=5;i>=0;i--){const p=this.at(i);if(x>=p.x-1&&x<p.x+p.w+1&&y>=p.y-1&&y<p.y+p.h+2){this.drag={i,dx:x-p.x,dy:y-p.y,x:p.x,y:p.y,sx:x,sy:y};this.g.fx('pickup');return true}}return false}
 up(d,x,y){
  const cx=d.x+size(WEIGHTS[d.i])/2,cy=d.y+size(WEIGHTS[d.i])/2,s=[1,2].find(s=>{const [ex,ey]=this.end(s);return Math.abs(cx-ex)<40&&cy>ey+HANG-50&&cy<ey+HANG+16})
  if(!d.moved){this.say(this.tr('A carved stone: ','Batu berukir: ')+WEIGHTS[d.i]+(WEIGHTS[d.i]===11?this.tr('. Bound in iron, it needs the reinforced pan.','. Diikat besi, butuh pelataran yang diperkuat.'):'.'));return}
  if(!s){if(this.side[d.i]){this.side[d.i]=0;this.g.fx('stone')}return}
  if(this.side[d.i]!==s&&this.side.filter(v=>v===s).length>=3){this.say(this.tr('That pan holds three stones already.','Pelataran itu sudah memuat tiga batu.'));this.g.fx('wrong');return}
  this.side[d.i]=s;this.landed={s,t:0};this.v+=(s===1?-1:1)*.25*WEIGHTS[d.i]/11;this.g.fx('thud')
  if(WEIGHTS[d.i]===11&&s===2)this.say(this.tr('The right pan’s chains groan under the iron-bound stone.','Rantai pelataran kanan berderit menahan batu berikat besi.'))
 }
 test(){
  if(this.finishing)return
  const result=evaluate('balance',{side:this.side.slice()})
  if(result){this.fail(result,['Daffa: Eighteen each side, three stones each. Start with the iron one on the left.','Daffa: Delapan belas tiap sisi, tiga batu tiap sisi. Mulai dari batu besi di kiri.']);this.v+=(Math.random()<.5?-1:1)*.4;return}
  this.win(['The beam settles level. Somewhere below, a weight drops and stone grinds open.','Baloknya diam mendatar. Di bawah, sebuah beban jatuh dan batu bergeser terbuka.']);this.g.fx('stone-gate')
 }
 tick(dt){
  const [l,r]=this.totals(),f=this.finishing?.t??-1,target=f>=0?0:Math.max(-MAXA,Math.min(MAXA,(r-l)*.012))
  // a damped spring toward the torque's angle; the pans bump on the stops
  this.v+=((target-this.a)*38-this.v*5.2)*dt;this.a+=this.v*dt
  if(Math.abs(this.a)>MAXA){this.a=Math.sign(this.a)*MAXA;if(Math.abs(this.v)>.15)this.g.fx('stone');this.v*=-.25}
  if(this.landed){this.landed.t+=dt;if(this.landed.t>.25)this.landed=null}
 }
 draw(c){
  const t=this.t,f=this.finishing?.t??-1,sh=this.shake>0?Math.round(Math.sin(t*60)*2*this.shake/.5):0,[l,r]=this.totals()
  this.torch(16,57);this.torch(304,57)
  // the plaques keep count; the left one bears the iron band of the reinforced pan
  c.font='10px Pixel';c.textAlign='center'
  for(const [k,px] of [[0,56],[1,264]]){const v=k?r:l;c.fillStyle=v===18?'#2f5a30':v>18?'#7a2a20':'#3a2c1c';c.fillText(String(v),px,196)}
  c.fillStyle='#6b6560';c.fillRect(44,186,3,12);c.fillStyle='#9d968c';c.fillRect(44,186,1,12)
  // chains from the beam's ends to each pan, the pans, then the stones on them
  for(const s of [1,2]){const [ex,ey]=this.end(s),py=ey+HANG,dx=s===1?-sh:sh
   for(let k=0;k<HANG;k+=4){const u=k/HANG;for(const side of [-1,1]){const x=Math.round(ex+side*30*u)+dx,y=Math.round(ey+k),o=(k/4)%2;c.fillStyle='#1c1b19';c.fillRect(x-1,y,3,5);c.fillStyle=o?'#8d877c':'#6a655d';c.fillRect(x-(o?0:1),y+1,o?1:3,o?3:1);c.fillStyle='#b9b2a3';c.fillRect(x,y+1,1,1)}}
   this.sprite(240,214,68,12,ex-34+dx,py)
   if(this.landed?.s===s){c.fillStyle=`rgba(230,215,170,${.4*(1-this.landed.t/.25)})`;c.fillRect(Math.round(ex)-30,Math.round(py)-2,61,2)}}
  // the beam, turned about the bearing
  c.save();c.translate(PIVOT[0],PIVOT[1]);c.rotate(this.a);c.drawImage(this.art,4,214,232,10,-116,-5,232,10);c.restore()
  c.fillStyle='#d7a85a';c.fillRect(PIVOT[0]-1,PIVOT[1]-1,3,3)
  for(let i=0;i<6;i++){if(this.drag?.i===i)continue;const p=this.at(i),w=size(WEIGHTS[i]),dx=this.side[i]?(this.side[i]===1?-sh:sh):0
   this.sprite(4+i*30+15-w/2,232+28-(w-2)-1,w,w-1,p.x+dx,p.y-1)}
  if(this.drag){const d=this.drag,w=size(WEIGHTS[d.i]);c.fillStyle='rgba(10,6,4,.35)';c.fillRect(Math.round(d.x)+2,Math.round(d.y)+w,w-2,2);this.sprite(4+d.i*30+15-w/2,232+28-(w-2)-1,w,w-1,d.x,d.y-3)}
  // the release: a level beam glints along its length
  if(f>=0){const u=(f*.8)%1;c.fillStyle='rgba(255,240,190,.8)';c.fillRect(Math.round(PIVOT[0]-112+u*224),PIVOT[1]-2,4,1);c.fillStyle=`rgba(255,226,150,${Math.max(0,.22-Math.abs(f-1.2)*.25)})`;c.fillRect(0,0,W,H)}
  this.dust()
 }
}

// ── THE MECHANICAL GATE ─────────────────────────────────────────────────────
// A 5×5 field of axles: the drive S turns at the top left, the relay R and the gate wheel G are fixed. Drag the six
// loose gears from the tray onto axles. Every gear that touches the turning train turns, each the other way from its
// neighbour, so the player sees the train work as it is built. Engage the gate when the chain is whole.
const GSTEP=36,GX0=88,GY0=14;export const SOCK=i=>[GX0+8+(i%5)*GSTEP,GY0+14+Math.floor(i/5)*GSTEP];export const TRAY=k=>[38+(k%2?8:-8),50+k*22]
export class GearsBoard extends Board{
 constructor(g,o,done){super(g,o,done,'gears',['The Mechanical Gate','Gerbang Mekanis'],['Drag the six loose gears onto the axles. Carry the turn from S through R to the gate wheel G, which must turn the same way as S. Every gear must carry the load.','Seret enam roda lepas ke poros. Teruskan putaran dari S lewat R ke roda gerbang G, yang harus berputar searah S. Semua roda harus ikut menanggung beban.'],['The Gearworks','Ruang Mesin']);this.hold=2.8;this.phase=0}
 verb(){return ['Engage the gate','Jalankan gerbang']}
 reset(){this.gears=[];this.landed=null}
 placed(){return this.gears}
 // which loose gear (0–5) sits where: the k-th placed gear is the k-th from the tray
 trayLeft(){return 6-this.gears.length}
 down(x,y){
  for(let k=this.gears.length-1;k>=0;k--){const [sx,sy]=SOCK(this.gears[k]);if(Math.hypot(x-sx,y-sy)<15){this.drag={from:this.gears[k],dx:x-sx,dy:y-sy,x:sx,y:sy,sx:x,sy:y};this.gears=this.gears.filter(v=>v!==this.drag.from);this.g.fx('gear-click');return true}}
  const n=this.trayLeft();for(let k=n-1;k>=0;k--){const [tx,ty]=TRAY(k);if(Math.hypot(x-tx,y-ty)<14){this.drag={from:-1,dx:x-tx,dy:y-ty,x:tx,y:ty,sx:x,sy:y};this.gears.push(-1);this.g.fx('gear-click');return true}}
  return false
 }
 up(d,x,y){
  this.gears=this.gears.filter(v=>v>=0)
  const i=[...Array(25).keys()].find(i=>{const [sx,sy]=SOCK(i);return Math.hypot(d.x-sx,d.y-sy)<16})
  if(i===undefined){if(d.from>=0&&!d.moved){this.gears.push(d.from);return}this.g.fx('stone');return}
  if(sockets.blocked.includes(i)){this.say(this.tr('That axle is split by a root. Nothing will turn on it.','Poros itu terbelah akar. Tidak ada yang bisa berputar di situ.'));this.g.fx('wrong');if(d.from>=0)this.gears.push(d.from);return}
  if(sockets.fixed.includes(i)||this.gears.includes(i)){if(d.from>=0)this.gears.push(d.from);this.g.fx('wrong');return}
  this.gears.push(i);this.landed={i,t:0};this.g.fx('gear-click')
 }
 test(){
  if(this.finishing)return
  if(this.gears.length<6){this.say(this.tr('Six loose gears wait in the tray. All of them carry the load.','Enam roda masih di baki. Semuanya harus ikut menanggung beban.'));this.g.fx('wrong');return}
  const result=evaluate('gears',{gears:this.gears.slice()})
  if(result){this.fail(result,['Daffa: Count the turns. Odd steps from S run the other way. G needs an even count.','Daffa: Hitung putarannya. Langkah ganjil dari S berputar terbalik. G butuh hitungan genap.']);return}
  this.win(['The train bites. The gate wheel turns, and the portcullis rises.','Rangkaian roda menggigit. Roda gerbang berputar, dan jeruji gerbang terangkat.']);this.g.fx('stone-gate')
 }
 tick(dt){if(this.landed){this.landed.t+=dt;if(this.landed.t>.25)this.landed=null}this.phase+=dt*(this.finishing?16:7)}
 draw(c){
  const t=this.t,f=this.finishing?.t??-1,sh=this.shake>0?Math.round(Math.sin(t*60)*2*this.shake/.5):0
  const train=gearTrain(this.gears),turning=i=>train.connected.has(i)
  const frame=(i,fixed)=>{const [sx,sy]=SOCK(i),d=train.connected.get(i),dir=d%2?-1:1,odd=((i%5)+Math.floor(i/5))%2
   const step=turning(i)?Math.floor(this.phase):0,k=(((dir*step+odd*3)%6)+6)%6,drop=this.landed?.i===i?Math.round((1-this.landed.t/.25)*-3):0
   this.sprite(4+k*34,fixed?250:214,32,32,sx-16+(turning(i)?0:sh),sy-16+drop)}
  // the split axles: a root has grown through them
  c.fillStyle='#5a3a22';for(const i of sockets.blocked){const [sx,sy]=SOCK(i);for(let k=-6;k<=6;k++){c.fillRect(sx+k,sy+Math.round(Math.sin(k*.7)*2),1,2)}c.fillStyle='#8a5a32';c.fillRect(sx-2,sy-1,3,1);c.fillStyle='#5a3a22'}
  // the tray, the fixed wheels, the placed gears, the gear in hand
  for(let k=0;k<this.trayLeft();k++){const [tx,ty]=TRAY(k);this.sprite(4,214,32,32,tx-16,ty-16)}
  for(const i of sockets.fixed)frame(i,true)
  for(const i of this.gears)if(i>=0)frame(i,false)
  c.font='8px Pixel';c.textAlign='center';for(const [i,l] of [[0,'S'],[11,'R'],[24,'G']]){const [sx,sy]=SOCK(i);c.fillStyle='#1b1a16';c.fillRect(sx+8,sy+8,9,9);c.fillStyle='#e6c78e';c.fillText(l,sx+12.5,sy+15)}
  if(this.drag){const d=this.drag;c.fillStyle='rgba(10,6,4,.4)';c.beginPath();c.arc(Math.round(d.x)+2,Math.round(d.y)+3,14,0,Math.PI*2);c.fill();this.sprite(4,214,32,32,d.x-16,d.y-18)
   const i=[...Array(25).keys()].find(i=>{const [sx,sy]=SOCK(i);return Math.hypot(d.x-sx,d.y-sy)<16});if(i!==undefined){const [sx,sy]=SOCK(i),bad=sockets.blocked.includes(i)||sockets.fixed.includes(i)||this.gears.includes(i);c.strokeStyle=bad?'rgba(200,80,60,.8)':'rgba(230,199,142,.9)';c.strokeRect(sx-15.5,sy-15.5,31,31)}}
  // the portcullis: iron bars in the housing; it rises when the train turns G the right way
  const lift=f>=0?Math.round(ease((f-.5)/1.6)*128):0
  c.save();c.beginPath();c.rect(278,40,32,140);c.clip()
  for(let x=281;x<310;x+=7){c.fillStyle='#3d3b39';c.fillRect(x,40-lift,3,140);c.fillStyle='#6f6a63';c.fillRect(x,40-lift,1,140)}
  for(let y=58;y<180;y+=26){c.fillStyle='#45423e';c.fillRect(278,y-lift,32,3);c.fillStyle='#77716a';c.fillRect(278,y-lift,32,1)}
  for(let x=281;x<310;x+=7){c.fillStyle='#2a2826';c.fillRect(x-1,177-lift,5,3)}
  c.restore()
  if(f>=0){c.fillStyle=`rgba(255,226,150,${Math.max(0,.2-Math.abs(f-1.4)*.2)})`;c.fillRect(0,0,W,H)}
  if(this.shake>0){c.fillStyle=`rgba(200,70,50,${this.shake*.35})`;const [gx,gy]=SOCK(24);c.fillRect(gx-16,gy-16,32,32)}
  this.dust()
 }
}
