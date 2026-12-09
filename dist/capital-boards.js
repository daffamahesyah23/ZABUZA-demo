// Chapter III boards (CHAPTER_III.md §5), painted procedurally on a 320×204 canvas in the shared board frame.
// Rules live in capital-puzzles.js so tests/capital-rules.mjs can check them.
import {SPRING,pour,springSolved,YARD,reach,slide,yardSolved,cells,CATALOGUE,catalogueFits,INK,inkLight,onPage,THREADS,threadNear,threadLinked,threadsSolved,SEAL,sealRight} from './capital-puzzles.js'
const W=320,H=204
class CapitalBoard{
 constructor(game,o,done,k,title,help,place){
  this.g=game;this.o=o;this.done=done;this.k=k;this.t=0;this.reset()
  const g=this.g,host=document.getElementById('center');host.hidden=false;host.className='forestBoard';g.ui.screen='forestBoard';g.keys.clear();document.getElementById('prompt').hidden=true
  const wrap=document.createElement('section');wrap.className='mechanic getek heartwoodBoard capitalBoard '+k;wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true')
  const el=(tag,str,parent=wrap)=>{const n=document.createElement(tag);n.textContent=str;parent.append(n);return n}
  el('small',this.tr('FIELD JOURNAL  /  ','JURNAL PERJALANAN  /  ')+this.tr(...place))
  el('h2',this.tr(...title));this.help=el('p',this.tr(...help));this.help.className='getekHelp'
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;canvas.className='getekCanvas';canvas.setAttribute('aria-label',this.tr(...title));wrap.append(canvas);this.canvas=canvas;this.c=canvas.getContext('2d')
  this.feedback=el('p','');this.feedback.className='boardFeedback';this.feedback.setAttribute('role','status')
  const actions=el('footer',''),btn=(label,fn)=>{const n=el('button',label,actions);n.type='button';n.onclick=e=>{e.stopPropagation();fn()};return n}
  btn(this.tr('Reset','Ulangi'),()=>{if(this.finishing)return;this.reset();this.say('');this.g.fx('pipe-turn')})
  btn(this.tr('Step away','Tinggalkan'),()=>this.close())
  canvas.addEventListener('pointerdown',e=>{if(!this.finishing&&e.isPrimary){this.pressed=true;canvas.setPointerCapture?.(e.pointerId);this.tap(...this.point(e))}})
  canvas.addEventListener('pointermove',e=>{this.hover=this.point(e);if(this.pressed&&!this.finishing)this.stroke?.(...this.hover)})
  for(const end of ['pointerup','pointercancel'])canvas.addEventListener(end,()=>{this.pressed=false})
  host.replaceChildren(wrap);this.wrap=wrap
  this.loop=this.loop.bind(this);this.last=performance.now();requestAnimationFrame(this.loop)
 }
 tr(en,id){return this.g.language.enabled?id:en}
 say(text){this.feedback.textContent=text||''}
 close(){this.closed=true;this.g.ui.close()}
 point(e){const r=this.canvas.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
 win(line){this.finishing={t:0};this.g.fx('puzzle');this.say(this.tr(...line))}
 loop(now){
  if(this.closed||this.g.ui.screen!=='forestBoard'||!this.wrap.isConnected)return
  const dt=Math.min(.05,(now-this.last)/1000);this.last=now;this.t+=dt
  this.tick?.(dt)
  if(this.finishing){this.finishing.t+=dt;if(this.finishing.t>this.hold){this.closed=true;this.g.ui.close();this.done();return}}
  const c=this.c;c.imageSmoothingEnabled=false;this.draw(c)
  requestAnimationFrame(this.loop)
 }
}
const R=(c,col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
const hash=n=>{n=Math.imul(n^n>>>15,2246822507);n=Math.imul(n^n>>>13,3266489909);return ((n^n>>>16)>>>0)/4294967296}

// ── SPRING POOLS ────────────────────────────────────────────────────────────
// Sendang's three stone pools step down the slope under the banyan. Tap a pool, then another: a bamboo channel pours
// until the first is empty or the second is full. The source pool's carved lotus marks four measures.
const UNIT=10
export const POOLS=[{x:22,w:100,floor:128},{x:138,w:84,floor:158},{x:238,w:68,floor:182}].map((p,i)=>({...p,cap:SPRING.caps[i],top:p.floor-SPRING.caps[i]*UNIT}))
const STONE=['#2a2e26','#3e443a','#565c4f','#6f7465','#8a8e7c'],MOSS=['#3f5a2c','#5f7d3a','#86a052']
// a block of carved stone: a lit top edge, a shaded right edge, a few chisel marks
const block=(c,x,y,w,h,seed)=>{R(c,STONE[0],x,y,w,h);R(c,STONE[2],x+1,y+1,w-2,h-2);R(c,STONE[3],x+1,y+1,w-2,1);R(c,STONE[1],x+w-2,y+1,1,h-2);if(hash(seed)>.6)R(c,STONE[1],x+3+hash(seed+1)*(w-8),y+3,2,1)}
const moss=(c,x,y,w,seed)=>{for(let i=0;i<w;i+=2){const h=hash(seed+i);if(h<.45)continue;R(c,MOSS[h>.85?2:h>.65?1:0],x+i,y-(h>.8?2:1),2,h>.8?2:1)}}
export class SpringBoard extends CapitalBoard{
 constructor(g,o,done){super(g,o,done,'spring',['The Spring Pools','Kolam Mata Air'],
  ['Three pools hold 8, 5 and 3 measures; the source is full. Tap a pool, then another, to open a bamboo channel: it runs until the first is empty or the second is full. Bring the source pool down to its carved lotus mark: four.','Tiga kolam memuat 8, 5 dan 3 takar; kolam sumber penuh. Ketuk satu kolam, lalu kolam lain, untuk membuka pancuran bambu: air mengalir sampai yang pertama kosong atau yang kedua penuh. Turunkan kolam sumber sampai tanda teratai: empat.'],
  ['Sendang Spring','Mata Air Sendang']);this.hold=2.6}
 reset(){this.v=SPRING.start.slice();this.shown=this.v.slice();this.sel=-1;this.flow=null;this.pours=0}
 at(x,y){return POOLS.findIndex(p=>x>=p.x-4&&x<p.x+p.w+4&&y>=p.top-14&&y<p.floor+6)}
 tap(x,y){
  if(this.flow)return
  const i=this.at(x,y);if(i<0){this.sel=-1;return}
  if(this.sel<0||this.sel===i){this.sel=this.sel===i?-1:i;if(this.sel>=0)this.g.fx('pipe-turn');return}
  const next=pour(this.v,this.sel,i)
  if(!next){this.say(this.v[this.sel]?this.tr('That pool is already full.','Kolam itu sudah penuh.'):this.tr('That pool is empty.','Kolam itu kosong.'));this.g.fx('wrong');this.sel=-1;return}
  this.flow={from:this.sel,to:i,t:0,was:this.v.slice(),amount:next[i]-this.v[i]};this.v=next;this.pours++;this.sel=-1;this.say('');this.g.fx('pipe-fill')
 }
 tick(dt){
  const f=this.flow;if(!f)return
  f.t+=dt;const k=Math.min(1,f.t/(.35+f.amount*.12))
  this.shown=f.was.map((w,j)=>w+(this.v[j]-w)*k)
  if(k>=1){this.flow=null;this.shown=this.v.slice()
   if(springSolved(this.v))this.win(['The source pool settles on the carved lotus. Through the clearing water, something glints on the bottom.','Kolam sumber berhenti tepat di tanda teratai. Di balik air yang mulai jernih, ada yang berkilat di dasarnya.'])
   else if(this.pours>=10&&this.pours%4===2)this.say(this.tr('Daffa: The little pool is the measure. Fill it, empty it, count.','Daffa: Kolam kecil itu takarannya. Isi, kosongkan, hitung.'))}
 }
 pool(c,i){
  const p=POOLS[i],t=this.t,level=this.shown[i],wy=p.floor-level*UNIT,sel=this.sel===i
  // the basin: walls of carved blocks, moss along the lip, a dark wet inside with measure lines cut in the back
  for(let y=p.top-8;y<p.floor+6;y+=8){block(c,p.x-8,y,8,8,i*97+y);block(c,p.x+p.w,y,8,8,i*89+y+3)}
  for(let x=p.x-8;x<p.x+p.w+8;x+=12)block(c,x,p.floor,Math.min(12,p.x+p.w+8-x),7,i*61+x)
  R(c,'#141c1a',p.x,p.top-6,p.w,p.floor-p.top+6);R(c,'#1b2724',p.x,p.top-6,3,p.floor-p.top+6)
  for(let u=1;u<p.cap;u++){const y=p.floor-u*UNIT;R(c,'#2c3a35',p.x+3,y,5,1);R(c,'#2c3a35',p.x+p.w-8,y,5,1)}
  R(c,sel?'#e6c78e':STONE[4],p.x-8,p.top-9,p.w+16,2);moss(c,p.x-8,p.top-9,p.w+16,i*13+5)
  if(i===0){const y=p.floor-SPRING.mark*UNIT;R(c,'#7a5a24',p.x+p.w-16,y,13,1);R(c,'#c8a568',p.x+p.w-13,y-4,2,4);R(c,'#e6c78e',p.x+p.w-11,y-5,2,5);R(c,'#c8a568',p.x+p.w-9,y-4,2,4)}
  // the bottom: pebbles, and in the source pool the shape of something brass, seen once the water is low
  for(let k=0;k<6;k++){const sx=p.x+5+hash(i*31+k)*(p.w-12);R(c,'#2e3a33',sx,p.floor-3,5,3);R(c,'#3c4a40',sx+1,p.floor-3,3,1)}
  if(i===0){const a=level<=SPRING.mark+.01?.9:Math.max(.12,.9-(level-SPRING.mark)*.2);c.globalAlpha=a;R(c,'#5a4a24',p.x+p.w/2-8,p.floor-7,16,6);R(c,'#a88a3a',p.x+p.w/2-7,p.floor-7,14,2);R(c,'#c8a568',p.x+p.w/2-2,p.floor-11,4,4);c.globalAlpha=1}
  // the water: three bands of teal, a lit surface that ripples a pixel, light dancing on the walls
  if(level>.01){const d=p.floor-wy;c.globalAlpha=.88;R(c,'#1f5a62',p.x,wy,p.w,d);R(c,'#2d7579',p.x,wy,p.w,Math.min(d,UNIT*2));R(c,'#3f9090',p.x,wy,p.w,Math.min(d,4));c.globalAlpha=1
   for(let x=0;x<p.w;x+=3){const o=Math.round(Math.sin(t*2.4+x*.31+i)*.7);R(c,(x/3+Math.floor(t*3))%6===0?'#f0fbf6':'#9fdcd2',p.x+x,wy-1+o,2,1)}
   for(let k=0;k<4;k++){const ph=(t*.7+k*.27+i*.1)%1,y=wy+3+ph*(d-6);if(d>8){c.fillStyle=`rgba(200,240,230,${.25*(1-ph)})`;c.fillRect(Math.round(p.x+6+hash(k+i*7)*(p.w-16)),Math.round(y),6,1)}}}
  // the pool's measure, carved on a little tablet under it
  R(c,STONE[0],p.x+p.w/2-10,p.floor+8,20,10);R(c,STONE[2],p.x+p.w/2-9,p.floor+9,18,8);c.fillStyle=sel?'#f2dfa6':'#e6dcc0';c.font='8px Pixel';c.textAlign='center';c.fillText(Math.round(level)+'/'+p.cap,p.x+p.w/2,p.floor+16)
 }
 draw(c){
  const t=this.t
  // the spring's back wall: courses of mossy stone, the banyan's roots spilling down the left, ferns, a shaft of light
  R(c,'#26302a',0,0,W,H);for(let y=0;y<H;y+=12)for(let x=-((y/12)%2)*10;x<W;x+=20)block(c,x,y,20,12,x*7+y*13)
  c.fillStyle='rgba(20,28,24,.45)';c.fillRect(0,0,W,H)
  // the banyan's aerial roots hang in thin strands across the top, swaying a pixel
  for(let k=0;k<14;k++){const x=6+k*23+Math.round(hash(k)*10),len=18+Math.round(hash(k+40)*46),sw=Math.round(Math.sin(t*.8+k)*.6);for(let y=0;y<len;y+=2)R(c,y%6?'#5e4532':'#7a5a40',x+(y>len/2?sw:0),y,1,2);R(c,'#3a2a1e',x+sw,len,1,1)}
  for(const [fx,fy] of [[130,70],[230,104],[300,150],[200,40]])for(let k=0;k<5;k++)R(c,MOSS[k%3],fx+k*3-6,fy-k%2*2,2,5-k%3)
  c.fillStyle='rgba(255,236,180,.08)';c.beginPath();c.moveTo(160,0);c.lineTo(200,0);c.lineTo(300,H);c.lineTo(245,H);c.fill()
  // the old spout over the source pool still drips
  R(c,STONE[0],POOLS[0].x+40,POOLS[0].top-24,18,12);R(c,STONE[3],POOLS[0].x+41,POOLS[0].top-23,16,10);R(c,'#1b2724',POOLS[0].x+47,POOLS[0].top-16,4,4)
  {const ph=(t*1.3)%1;R(c,'#bfe8e0',POOLS[0].x+48,POOLS[0].top-12+ph*(POOLS[0].floor-POOLS[0].top-this.shown[0]*UNIT+10),2,2)}
  // bamboo channels between the pools, one lip to the next
  for(const [a,b] of [[0,1],[1,2]]){const pa=POOLS[a],pb=POOLS[b],y=pa.floor-UNIT,x0=pa.x+pa.w+6,x1=pb.x+6
   R(c,'#1c1f16',x0,y-1,x1-x0,5);R(c,'#8a8a3e',x0,y,x1-x0,3);R(c,'#c8c070',x0,y,x1-x0,1);for(let x=x0+6;x<x1;x+=10)R(c,'#5e5e2a',x,y,1,3)}
  for(let i=0;i<3;i++)this.pool(c,i)
  // a pour: water arcing from the source's lip into the target, splashing where it lands
  const f=this.flow;if(f){const a=POOLS[f.from],b=POOLS[f.to],ax=f.to>f.from?a.x+a.w:a.x,bx=b.x+b.w/2,ay=a.top-6,by=b.floor-this.shown[f.to]*UNIT
   for(let s=0;s<=1;s+=.04){const x=ax+(bx-ax)*s,y=ay+(by-ay)*s*s-18*Math.sin(s*Math.PI);R(c,(s*25+t*30|0)%3?'#8fd0c8':'#e6f6f0',x,y,2,2)}
   for(let k=0;k<4;k++){const ph=(t*5+k*.25)%1;R(c,'#d9f0e6',bx-6+k*4,by-2-ph*6,1,1)}}
  // the selected pool breathes gold at its lip
  if(this.sel>=0){const p=POOLS[this.sel];c.fillStyle=`rgba(230,199,142,${.25+.2*Math.sin(t*6)})`;c.fillRect(p.x-5,p.top-10,p.w+10,2)}
  c.fillStyle='#d8ccae';c.font='8px Pixel';c.textAlign='left';c.fillText(this.tr('Pours: ','Tuangan: ')+this.pours,8,H-6)
  if(this.finishing){const k=Math.min(1,this.finishing.t/1.4),p=POOLS[0];c.fillStyle=`rgba(255,236,170,${.6*Math.sin(k*Math.PI)})`;c.fillRect(p.x+p.w/2-3,p.floor-6,6,3);c.fillRect(p.x+p.w/2-1,p.floor-9,2,9)}
 }
}

// ── GRAIN YARD ──────────────────────────────────────────────────────────────
// The loading yard inside Puspakencana's outer wall, seen from the granary roof. Carts roll only along their shafts:
// drag one, it rolls until something stands in its way, and settles in the nearest bay. Pak Tarno's cart, under its
// green tarp, has to roll out of the east gap to the inner gate.
export const YARD_VIEW={x:70,y:16,cell:28}
const SETT=['#4a443c','#57504a','#625a52','#6e665c'],WOOD=[['#4a3220','#6e4a2c','#8e6540','#a87c50'],['#3e2c22','#5e4433','#7e5e46','#9a7656'],['#4c3a24','#725634','#967246','#b08a58']]
export class YardBoard extends CapitalBoard{
 constructor(g,o,done){super(g,o,done,'yard',['The Grain Yard','Halaman Lumbung'],
  ['The carts are jammed nose to tail. Drag a cart along its shafts: it rolls until something is in its way. Clear a path so Pak Tarno’s cart (green tarp) can roll out of the east gap to the inner gate.','Gerobak-gerobaknya macet saling tempel. Seret gerobak searah gagangnya: ia menggelinding sampai terhalang. Buka jalan supaya gerobak Pak Tarno (terpal hijau) bisa keluar lewat celah timur ke gerbang dalam.'],
  ['Puspakencana Gate','Gerbang Puspakencana']);this.hold=2.4
  const cv=this.canvas,end=e=>{if(this.drag&&e.isPrimary)this.drop()}
  cv.addEventListener('pointermove',e=>{if(this.drag&&e.isPrimary){const [x,y]=this.point(e),d=this.drag,v=(d.h?x-d.x0:y-d.y0)/YARD_VIEW.cell;d.off=Math.max(d.lo,Math.min(d.hi,v))}})
  cv.addEventListener('pointerdown',e=>{if(this.drag)try{cv.setPointerCapture(e.pointerId)}catch{}});cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end)}
 reset(){this.carts=YARD.carts.map(c=>({...c}));this.drag=null;this.moves=0;this.roll=null}
 at(x,y){const V=YARD_VIEW,r=Math.floor((y-V.y)/V.cell),cc=Math.floor((x-V.x)/V.cell)
  return this.carts.findIndex(c=>{for(let k=0;k<c.len;k++){const [a,b]=cells(c,k);if(a===r&&b===cc)return true}return false})}
 tap(x,y){if(this.roll)return;const i=this.at(x,y);if(i<0)return
  const [lo,hi]=reach(this.carts,i);this.drag={i,h:this.carts[i].h,x0:x,y0:y,off:0,lo,hi};this.g.fx('pipe-turn')}
 drop(){const d=this.drag;this.drag=null;const n=Math.round(d.off);if(!n){return}
  this.carts=slide(this.carts,d.i,n);this.moves++;this.settle={i:d.i,from:d.off-n,t:0};this.g.fx('cart-roll')
  if(yardSolved(this.carts)){this.roll={t:0};this.g.fx('door')}
  else if(this.moves>=24&&this.moves%6===0)this.say(this.tr('Daffa: Work backwards. What has to leave the gate row first, and what is standing in its way?','Daffa: Pikir dari belakang. Apa yang harus minggir dari jalur gerbang dulu, dan apa yang menghalanginya?'))}
 tick(dt){if(this.settle){this.settle.t+=dt;if(this.settle.t>.12)this.settle=null}
  if(this.roll){this.roll.t+=dt;if(this.roll.t>1.1&&!this.finishing)this.win(['Pak Tarno’s cart rolls free of the jam and out to the inner gate, its axle squealing.','Gerobak Pak Tarno lepas dari kemacetan dan menggelinding ke gerbang dalam, porosnya berderit.'])}}
 cart(c,i,x,y,len,h,lift){const V=YARD_VIEW,L=len*V.cell-4,Wd=V.cell-6,mine=i===0,wood=WOOD[i%3],seed=i*131+7
  c.save();c.translate(Math.round(x),Math.round(y));if(!h){c.transform(0,1,-1,0,0,0);c.translate(0,-V.cell)}
  if(mine){c.translate(L+2,0);c.scale(-1,1)}  // Tarno's shafts point at the gate
  // along +x: the shafts at the front, the bed, one axle under the middle with a wheel each side
  const bx=8,bw=L-10,by=4,bh=Wd-2
  R(c,'rgba(0,0,0,.3)',bx+2,by+3,bw,bh)
  R(c,wood[0],1,by+bh/2-4,bx+1,2);R(c,wood[0],1,by+bh/2+2,bx+1,2);R(c,wood[2],1,by+bh/2-4,bx,1);R(c,wood[2],1,by+bh/2+2,bx,1)
  const ax=bx+bw/2-5;R(c,'#1e1a16',ax,by-2,10,3);R(c,'#1e1a16',ax,by+bh-1,10,3);R(c,'#5a4a38',ax+1,by-2,8,1);R(c,'#5a4a38',ax+1,by+bh+1,8,1)
  R(c,wood[0],bx,by,bw,bh);R(c,wood[1],bx+1,by+1,bw-2,bh-2);for(let k=bx+4;k<bx+bw-2;k+=5)R(c,wood[0],k,by+1,1,bh-2);R(c,wood[3],bx+1,by+1,bw-2,1)
  // the load: Tarno's sacks under a green tarp; the rest carry sacks, bales, barrels or lily crates
  const kind=mine?0:1+Math.floor(hash(seed)*4)
  if(mine){R(c,'#2f4a36',bx+3,by+3,bw-6,bh-6);R(c,'#4f7a5a',bx+4,by+3,bw-8,bh-8);R(c,'#6e9a74',bx+4,by+3,bw-8,1);for(let k=bx+8;k<bx+bw-6;k+=9)R(c,'#3a5a44',k,by+4,1,bh-9);R(c,'#d9c9a6',bx+bw-9,by+bh-6,5,3);R(c,'#8a6a3a',bx+bw-8,by+bh-5,3,1)}
  else for(let k=0;k<Math.floor(bw/11);k++){const sx=bx+3+k*11,sy=by+3,f=hash(seed+k)
   if(kind===1){R(c,'#8e7a58',sx,sy,9,bh-6);R(c,'#c8b48a',sx+1,sy,7,bh-8);R(c,'#e0d0a8',sx+1,sy,6,1);R(c,'#7a2a2e',sx+3,sy+4,2,2)}
   else if(kind===2){R(c,'#9a8a3a',sx,sy,10,bh-6);R(c,'#c8b450',sx,sy,10,2);for(let q=1;q<bh-6;q+=3)R(c,'#7a6a2a',sx+1,sy+q,8,1)}
   else if(kind===3){R(c,'#4a3220',sx,sy,9,bh-6);R(c,'#8a5a34',sx+1,sy+1,7,bh-8);R(c,'#3a3a3e',sx,sy+2,9,1);R(c,'#3a3a3e',sx,sy+bh-9,9,1);R(c,'#a87c50',sx+3,sy+1,2,1)}
   else{R(c,'#5a2a2c',sx,sy,10,bh-6);R(c,'#7a3638',sx+1,sy+1,8,bh-8);R(c,'#c9a45c',sx+4,sy+3,2,bh-12);R(c,'#c9a45c',sx+3,sy+5,4,1)}
   if(f>.7)R(c,'rgba(255,255,255,.12)',sx,sy,2,1)}
  if(lift){c.strokeStyle='#e6c78e';c.lineWidth=1;c.strokeRect(.5,.5,L+1,V.cell-3)}
  else if(mine){c.strokeStyle=`rgba(230,199,142,${.35+.25*Math.sin(this.t*4)})`;c.lineWidth=1;c.strokeRect(.5,.5,L+1,V.cell-3)}
  c.restore()}
 draw(c){const V=YARD_VIEW,t=this.t,N=YARD.size,S=N*V.cell
  // the yard: worn granite setts, drains between the bays, the granary eaves along the north, the wall to the south
  R(c,'#2a2622',0,0,W,H)
  for(let y=V.y-8;y<V.y+S+8;y+=7)for(let x=V.x-((y/7)%2)*5;x<V.x+S+70;x+=10){const h=hash(x*13+y*7);R(c,SETT[Math.floor(h*4)],x,y,9,6);R(c,'rgba(255,240,210,.07)',x,y,9,1)}
  for(let k=1;k<N;k++){R(c,'rgba(20,16,12,.35)',V.x+k*V.cell,V.y,1,S);R(c,'rgba(20,16,12,.35)',V.x,V.y+k*V.cell,S,1)}
  R(c,'#d8ccae',V.x-14,0,S+28,V.y-4);R(c,'#b8a886',V.x-14,V.y-8,S+28,4);for(let x=V.x-14;x<V.x+S+14;x+=8){R(c,'#c9a45c',x,V.y-6,6,2);R(c,'#8a6a34',x,V.y-4,8,1)}
  R(c,'#cfc2a2',V.x-14,V.y+S+6,S+28,H-V.y-S-6);R(c,'#a89a7c',V.x-14,V.y+S+6,S+28,2)
  R(c,'#cfc2a2',V.x-14,V.y-4,10,S+10);R(c,'#a89a7c',V.x-6,V.y-4,2,S+10)
  // the granary to the west: a whitewashed wall under a gold-tiled eave, its great door open on stacked sacks
  R(c,'#e2d6b8',0,0,V.x-14,H);for(let y=10;y<H;y+=9)R(c,'#cfc2a2',0,y,V.x-14,1)
  R(c,'#8a6a34',0,0,V.x-14,9);for(let x=0;x<V.x-14;x+=6){R(c,'#c9a45c',x,1,5,6);R(c,'#e0bd6a',x,1,5,1)}
  const dy=V.y+S/2-34;R(c,'#5a4330',8,dy-3,V.x-30,70);R(c,'#1e1812',11,dy,V.x-36,64)
  for(let k=0;k<9;k++){const sx=13+(k%3)*10,sy=dy+40-Math.floor(k/3)*11;R(c,'#8e7a58',sx,sy,9,10);R(c,'#c8b48a',sx+1,sy,7,8);R(c,'#e0d0a8',sx+1,sy,6,1);R(c,'#7a2a2e',sx+3,sy+4,2,2)}
  R(c,'#5a1c22',V.x-30,dy-26,8,20);R(c,'#7a2a30',V.x-29,dy-26,6,18);R(c,'#c9a45c',V.x-27,dy-20,2,4);R(c,'#c9a45c',V.x-28,dy-18,4,1)
  {const fl=.55+.15*Math.sin(t*7)+.1*Math.sin(t*13);R(c,'#3a2e22',6,dy-14,4,7);c.fillStyle=`rgba(255,210,120,${fl})`;c.fillRect(7,dy-13,2,4);c.fillStyle=`rgba(255,200,110,${fl*.18})`;c.fillRect(2,dy-18,12,14)}
  // the east wall with its gap on the gate row; beyond it the road runs bright to the inner gate's lily banners
  const gx=V.x+S,gy=V.y+YARD.row*V.cell
  R(c,'#cfc2a2',gx+2,V.y-4,10,gy-V.y+4);R(c,'#cfc2a2',gx+2,gy+V.cell,10,V.y+S+6-gy-V.cell);R(c,'#a89a7c',gx+2,V.y-4,2,S+10)
  R(c,'#e8dcc0',gx+2,gy-2,10,2);R(c,'#e8dcc0',gx+2,gy+V.cell,10,2)
  for(let x=gx+12;x<W;x+=8)R(c,SETT[(x/8|0)%4],x,gy+2,7,V.cell-4)
  // the inner gate: a tall white arch with a gold lily keystone, its maroon banners stirring
  const ax=W-34,top=gy-62;R(c,'#bfb090',ax-3,top,36,gy-top+V.cell-1);R(c,'#e8dcc0',ax-2,top+1,34,gy-top+V.cell-3);R(c,'#f4ecd8',ax,top+3,30,4)
  R(c,'#c9a45c',ax-2,top+8,34,2);R(c,'#2a2420',ax+6,top+18,18,gy-top+V.cell-19);R(c,'#3a322a',ax+6,top+18,18,3)
  R(c,'#c9a45c',ax+14,top+10,2,6);R(c,'#c9a45c',ax+12,top+12,6,2);R(c,'#e0bd6a',ax+14,top+10,2,1)
  for(const bx of [ax-2,ax+28]){const sw=Math.round(Math.sin(t*2+bx)*.6);R(c,'#5a1c22',bx+sw,top+14,5,24);R(c,'#7a2a30',bx+1+sw,top+14,3,22);R(c,'#c9a45c',bx+2+sw,top+22,1,4);R(c,'#c9a45c',bx+1+sw,top+23,3,1)}
  for(let k=0;k<3;k++){const ph=(t*1.2+k/3)%1;c.fillStyle=`rgba(230,199,142,${.7*(1-ph)})`;const ax=gx+16+ph*24;c.fillRect(Math.round(ax),gy+V.cell/2-3,2,2);c.fillRect(Math.round(ax)+2,gy+V.cell/2-1,2,2);c.fillRect(Math.round(ax),gy+V.cell/2+1,2,2)}
  // carts, the dragged one lifted on top
  const pos=(cart,i)=>{let off=0;if(this.drag?.i===i)off=this.drag.off;else if(this.settle?.i===i)off=this.settle.from*(1-this.settle.t/.12)
   if(i===0&&this.roll)off+=Math.min(1,this.roll.t/1.1)**2*4.2
   return [V.x+(cart.c+(cart.h?off:0))*V.cell+2,V.y+(cart.r+(cart.h?0:off))*V.cell+2]}
  this.carts.forEach((cart,i)=>{if(this.drag?.i!==i){const [x,y]=pos(cart,i);if(i===0&&this.roll){c.save();c.beginPath();c.rect(0,0,W-30,H);c.clip()}this.cart(c,i,x,y,cart.len,cart.h,false);if(i===0&&this.roll)c.restore()}})
  if(this.drag){const d=this.drag,cart=this.carts[d.i],[x,y]=pos(cart,d.i);this.cart(c,d.i,x,y-1,cart.len,cart.h,true)}
  c.fillStyle='#4a3a2a';c.font='8px Pixel';c.textAlign='left';c.fillText(this.tr('Moves: ','Langkah: ')+this.moves,V.x-6,H-4)
  c.textAlign='right';c.fillStyle='#c9a45c';c.fillText(this.tr('INNER GATE','GERBANG DALAM'),W-3,gy+V.cell+11)
 }
}

// ── DISPATCH DIAL (Balai Waras) ─────────────────────────────────────────────
// Not a puzzle: a close look at the device in the healing hall's alcove. Its plates light one by one, the needle
// settles on 7-C, and a tap steps back.
export class DialBoard extends CapitalBoard{
 constructor(g,o,done){super(g,o,done,'dial',['The Dispatch Dial','Piringan Pengirim'],
  ['A brass drum under glass, the lily on its crest. Engraved plates run round the face, and a needle trembles over one of them.','Tabung kuningan di balik kaca, berlambang lili di puncaknya. Pelat-pelat berukir mengelilingi permukaannya, dan sebuah jarum bergetar di atas salah satunya.'],
  ['Hall of Healing','Balai Waras']);this.hold=1.2;this.wrap.querySelector('footer button').hidden=true}
 reset(){}
 tap(){if(this.t<3.2){this.t=3.2;return}this.win(['The needle does not move from 7-C.','Jarumnya nggak bergeser dari 7-C.'])}
 draw(c){const t=this.t,cx=96,cy=104
  // marble wall and the alcove's shadow
  R(c,'#d8ccb4',0,0,W,H);for(let y=0;y<H;y+=16)R(c,'#cbbfa6',0,y,W,1);R(c,'#b8a88c',0,0,W,6);c.fillStyle='rgba(60,40,20,.12)';c.fillRect(0,0,W,H)
  // the drum: a brass ring, rivets, glass, sectors
  c.fillStyle='#3a2a14';c.beginPath();c.arc(cx,cy,74,0,7);c.fill();c.fillStyle='#8a6a2a';c.beginPath();c.arc(cx,cy,72,0,7);c.fill()
  c.fillStyle='#c9a24a';c.beginPath();c.arc(cx,cy,70,3.6,5.8);c.lineTo(cx,cy);c.fill();c.fillStyle='#b08a3a';c.beginPath();c.arc(cx,cy,66,0,7);c.fill()
  for(let k=0;k<16;k++){const a=k/16*Math.PI*2;R(c,'#e0bd6a',cx+Math.cos(a)*69-1,cy+Math.sin(a)*69-1,2,2)}
  c.fillStyle='#dfe9e4';c.beginPath();c.arc(cx,cy,58,0,7);c.fill();c.fillStyle='#eef5f1';c.beginPath();c.arc(cx-6,cy-8,44,3.4,4.6);c.lineTo(cx,cy);c.fill()
  const SECT=[['6-D',-2.6],['7-A',-1.75],['7-B',-.9],['7-C',0],['8-A',.9],['8-B',1.75]]
  c.font='8px Pixel';c.textAlign='center'
  SECT.forEach(([name,a],i)=>{const shown=t>.4+i*.25;const x=cx+Math.sin(a)*44,y=cy-Math.cos(a)*44+3
   c.strokeStyle='#8a8a84';c.beginPath();c.moveTo(cx+Math.sin(a-.45)*58,cy-Math.cos(a-.45)*58);c.lineTo(cx+Math.sin(a-.45)*50,cy-Math.cos(a-.45)*50);c.stroke()
   c.fillStyle=!shown?'#b8c4c0':name==='7-B'?'#9a2a24':name==='7-C'?'#2e6a3a':name==='7-A'?'#7a7a76':'#4a5a56';c.fillText(name,x,y)
   if(name==='7-B'&&t>2){c.strokeStyle='#c4483a';c.lineWidth=2;c.beginPath();c.moveTo(x-12,y-8);c.lineTo(x+12,y+2);c.stroke();c.lineWidth=1}})
  // the needle: it swept off 7-B and lies on 7-C, trembling
  const settle=Math.min(1,Math.max(0,(t-1)/1.4)),a=-.9+.9*(1-(1-settle)**3)+Math.sin(t*23)*.02
  c.strokeStyle='#2a1c14';c.lineWidth=2;c.beginPath();c.moveTo(cx-Math.sin(a)*10,cy+Math.cos(a)*10);c.lineTo(cx+Math.sin(a)*52,cy-Math.cos(a)*52);c.stroke();c.lineWidth=1
  c.fillStyle='#9a2a24';c.beginPath();c.arc(cx,cy,5,0,7);c.fill();R(c,'#e0bd6a',cx-1,cy-1,2,2)
  // the crest
  R(c,'#3a2a14',cx-12,cy-92,24,18);R(c,'#5a1c22',cx-11,cy-91,22,16);R(c,'#c9a45c',cx-2,cy-89,4,9);R(c,'#c9a45c',cx-7,cy-86,2,6);R(c,'#c9a45c',cx+5,cy-86,2,6);R(c,'#8a6a2a',cx-5,cy-80,10,2)
  // the ledger plates beside it
  const rows=[['7-A','',this.tr('SPENT','HABIS'),'#6a6a66'],['7-B','ARUNIKA · TELUKNAGA',this.tr('SEVERED','TERPUTUS'),'#9a2a24'],['','',this.tr('REROUTED TO','DIALIHKAN KE'),'#7a5a24'],['7-C','SENDANG',this.tr('ACTIVE','AKTIF'),'#2e6a3a']]
  rows.forEach(([code,place,state,col],i)=>{const y=48+i*30,shown=t>1.6+i*.45;if(!shown)return
   R(c,'#5a4218',184,y-14,128,24);R(c,'#c9a24a',185,y-13,126,22);R(c,'#e0bd6a',185,y-13,126,1)
   c.textAlign='left';c.fillStyle='#3a2a14';c.fillText(code,190,y-2);c.fillText(place,212,y-2);c.fillStyle=col;c.fillText(state,190,y+8)
   if(code==='7-C'){const on=Math.floor(t*2.5)%2===0;R(c,on?'#7ae08a':'#2e5a34',298,y-6,6,6);if(on){c.fillStyle='rgba(122,224,138,.3)';c.fillRect(295,y-9,12,12)}}})
  if(t>3.2){c.textAlign='center';c.fillStyle=`rgba(58,42,20,${.5+.3*Math.sin(t*4)})`;c.fillText(this.tr('tap to step back','ketuk untuk mundur'),248,H-8)}
 }
}

// ── REGISTER CATALOGUE (Royal Archive) ──────────────────────────────────────
// A walnut catalogue cabinet. Pranata's three request slips sit on the left; on the right, three brass wheels set a
// shelf code (LINE · CLASS · YEAR) and the drawer below is pulled. The rules are in the help text above the board.
const WALNUT=['#1e140e','#2e1f15','#3e2a1c','#523826','#6a4a32'],BRASS=['#5a4218','#8a6a2a','#b08a3a','#c9a24a','#e0bd6a']
const SLIPS=[
 ['Survey party into the Heartwood, guided by a woodcutter of Arunika. Filed forty years ago; the forest gate was locked behind it that same autumn.','Rombongan survei ke Heartwood, dipandu penebang kayu dari Arunika. Diarsipkan empat puluh tahun lalu; gerbang hutan dikunci di belakangnya musim gugur itu juga.'],
 ['Designation of the line that took up 7-B’s load once 7-B was severed. Filed this year.','Penetapan jalur yang mengambil alih beban 7-B setelah 7-B terputus. Diarsipkan tahun ini.'],
 ['Givers struck from the register for flight, from the same line as the Heartwood survey. Filed twenty years after that survey.','Pemberi yang dicoret dari register karena kabur, dari jalur yang sama dengan survei Heartwood. Diarsipkan dua puluh tahun sesudah survei itu.']]
const FOUND=[['Survey of the Heartwood','Survei Heartwood'],['Designation: line 7-C','Penetapan: jalur 7-C'],['Register of struck givers','Register pemberi dicoret']]
const CLASS_NAME={survey:['SURVEY','SURVEI'],works:['WORKS','KARYA'],designation:['DESIGNATE','PENETAPAN'],register:['GIVERS','PEMBERI']}
const OTHER={survey:['a road survey of somewhere else','survei jalan ke tempat lain'],works:['aqueduct repair accounts','catatan biaya perbaikan saluran air'],
 designation:['a designation for another line','penetapan untuk jalur lain'],register:['a page of names, none of them the ones on the slip','selembar nama, nggak ada yang cocok sama permintaannya']}
// a 9×9 class mark: a compass for surveys, a gear for works, the lily for designations, an open hand for givers
function mark(c,kind,x,y,col){x=Math.round(x);y=Math.round(y);const P=(a,b,w=1,h=1)=>R(c,col,x+a,y+b,w,h)
 if(kind==='survey'){P(2,0,5);P(2,8,5);P(0,2,1,5);P(8,2,1,5);P(1,1);P(7,1);P(1,7);P(7,7);P(4,2,1,3);P(3,4,3,1);P(4,6)}
 else if(kind==='works'){P(3,0,3);P(3,8,3);P(0,3,1,3);P(8,3,1,3);P(1,1,2,2);P(6,1,2,2);P(1,6,2,2);P(6,6,2,2);P(2,2,5,5);R(c,'rgba(0,0,0,.55)',x+3,y+3,3,3)}
 else if(kind==='designation'){P(4,0,1,7);P(3,1,3,1);P(1,2,2,1);P(6,2,2,1);P(0,3,1,2);P(8,3,1,2);P(1,5,2,1);P(6,5,2,1);P(2,7,5,1);P(3,8,3,1)}
 else{P(1,1,1,4);P(3,0,1,5);P(5,0,1,5);P(7,1,1,4);P(1,5,7,2);P(2,7,5,2);P(0,3,1,2)}}
function wrap(c,text,x,y,w,lh){const words=text.split(' ');let line='',n=0
 for(const word of words){const t=line?line+' '+word:word;if(c.measureText(t).width>w&&line){c.fillText(line,x,y+n*lh);n++;line=word}else line=t}
 if(line)c.fillText(line,x,y+n*lh);return n+1}
const WHEEL=[{x:166,w:44},{x:214,w:50},{x:268,w:44}]
export class CatalogueBoard extends CapitalBoard{
 constructor(g,o,done){super(g,o,done,'catalogue',['The Register Catalogue','Katalog Register'],
  ['Every record is shelved LINE · CLASS · YEAR. LINE: the dispatch line of the village the record is about (a place with no plate of its own goes under its nearest village). CLASS: the kind of record. YEAR: the realm’s count. This is the year 412. Pick a slip, set the three wheels, and pull the drawer.',
   'Setiap berkas disimpan dengan kode JALUR · KELAS · TAHUN. JALUR: jalur kiriman desa yang dibahas berkas itu (tempat tanpa pelat sendiri ikut desa terdekatnya). KELAS: jenis berkas. TAHUN: hitungan kerajaan. Sekarang tahun 412. Pilih slip, putar tiga roda, lalu tarik lacinya.'],
  ['The Royal Archive','Arsip Kerajaan']);this.hold=2.2}
 reset(){this.wheels=CATALOGUE.start.slice();this.slip=0;this.found=[false,false,false];this.wrong=[0,0,0];this.ticks=null;this.pull=null;this.spin=[0,0,0]}
 tap(x,y){if(this.pull)return
  for(let i=0;i<3;i++)if(x>=8+i*46&&x<8+i*46+44&&y>=6&&y<22){if(i!==this.slip){this.slip=i;this.ticks=null;this.g.fx('paper')}return}
  WHEEL.forEach((w,i)=>{if(x<w.x||x>=w.x+w.w)return;const n=[CATALOGUE.lines,CATALOGUE.classes,CATALOGUE.years][i].length
   const d=y>=26&&y<46?-1:y>=92&&y<112?1:0;if(!d)return
   this.wheels[i]=(this.wheels[i]+d+n)%n;this.spin[i]=d;this.ticks=null;this.g.fx('gear-click')})
  if(x>=170&&x<310&&y>=124&&y<176)this.pullDrawer()}
 pullDrawer(){const i=this.slip;if(this.found[i]){this.say(this.tr('That file is already out on the reading table.','Berkas itu udah ada di meja baca.'));return}
  const fits=catalogueFits(i,this.wheels),ok=fits.every(Boolean);this.pull={t:0,ok,i};this.g.fx(ok?'paper':'pipe-turn')
  const [l,cl,yr]=[CATALOGUE.lines[this.wheels[0]],CATALOGUE.classes[this.wheels[1]],CATALOGUE.years[this.wheels[2]]]
  if(ok){this.found[i]=true;this.say(this.tr('The drawer slides out. ','Lacinya terbuka. ')+this.tr(...FOUND[i])+'.');this.ticks=null;return}
  this.wrong[i]++;const other=OTHER[cl]
  this.say(`${l} · ${this.tr(...CLASS_NAME[cl])} · ${yr}: `+this.tr(other[0],other[1])+this.tr('. Not this one.','. Bukan yang ini.')+(this.wrong[i]>=2?this.tr(' Pranata’s brass tabs show which parts of the code are right.',' Penanda kuningan Pranata menunjukkan bagian kode mana yang udah benar.'):''))
  if(this.wrong[i]>=2)this.ticks=fits
  if(this.wrong[i]===3)this.say(this.tr('Daffa: The dial in the Hall of Healing had the lines on it. Arunika and Teluknaga were 7-B, and Sendang took over as 7-C.','Daffa: Piringan di Balai Waras nyebutin jalurnya. Arunika sama Teluknaga itu 7-B, terus Sendang yang ngambil alih jadi 7-C.'))}
 tick(dt){this.spin=this.spin.map(s=>s*Math.max(0,1-dt*9))
  if(this.pull){this.pull.t+=dt;if(this.pull.t>(this.pull.ok?1.4:.6)){const {ok}=this.pull;this.pull=null
   if(ok){if(this.found.every(Boolean)){if(!this.finishing)this.win(['Three files, three shelves. Pranata lays them out on the reading table without a word.','Tiga berkas, tiga rak. Pranata menaruhnya di meja baca tanpa bicara.'])}
    else{this.slip=this.found.indexOf(false);this.g.fx('paper')}}}}}
 draw(c){const t=this.t,K=CATALOGUE
  R(c,WALNUT[1],0,0,W,H);for(let y=0;y<H;y+=6)R(c,WALNUT[(y/6)%3===0?0:2],0,y,W,1);c.fillStyle='rgba(255,220,160,.05)';c.fillRect(0,0,160,H)
  c.font='8px Pixel';c.textAlign='center'
  // the slips: three tabs, then the chosen request on cream card with a red rule
  for(let i=0;i<3;i++){const x=8+i*46,on=i===this.slip
   R(c,WALNUT[0],x,6,44,17);R(c,on?'#efe4cc':'#c8bca0',x+1,on?6:8,42,on?17:14);c.fillStyle=on?'#3a2a14':'#6a5a40';c.fillText(['I','II','III'][i],x+15,18)
   if(this.found[i]){R(c,'#2e6a3a',x+30,11,8,8);R(c,'#7ae08a',x+32,14,2,2);R(c,'#7ae08a',x+34,12,2,3)}}
  R(c,WALNUT[0],7,22,144,104);R(c,'#efe4cc',8,22,142,103);R(c,'#e2d4b6',8,22,142,1);R(c,'#c4483a',20,22,1,103)
  for(let y=40;y<124;y+=11)R(c,'#d8ccae',22,y+2,126,1)
  c.textAlign='left';c.fillStyle='#7a2a2e';c.fillText(this.tr('REQUEST','PERMINTAAN')+' · '+['I','II','III'][this.slip],24,32)
  c.fillStyle='#2a2018';wrap(c,this.tr(...SLIPS[this.slip]),24,43,122,11)
  if(this.found[this.slip]){c.save();c.translate(112,110);c.rotate(-.18);c.strokeStyle='#2e6a3a';c.lineWidth=2;c.strokeRect(-30,-9,60,14);c.fillStyle='#2e6a3a';c.textAlign='center';c.fillText(this.tr('FOUND','KETEMU'),0,1);c.restore();c.lineWidth=1}
  // the class legend
  c.textAlign='left';K.classes.forEach((k,i)=>{const x=10+(i%2)*72,y=136+Math.floor(i/2)*16;R(c,WALNUT[0],x,y,13,13);mark(c,k,x+2,y+2,BRASS[4]);c.fillStyle='#d8c8a0';c.fillText(this.tr(...CLASS_NAME[k]),x+17,y+10)})
  c.fillStyle='#9a8a6a';c.fillText(this.tr('YEAR OF THE REALM 412','TAHUN KERAJAAN 412'),10,H-10)
  // the cabinet: three wheels behind a brass plate
  R(c,WALNUT[0],160,4,156,196);R(c,WALNUT[3],161,5,154,194);R(c,WALNUT[4],161,5,154,1);R(c,BRASS[0],163,8,150,13);R(c,BRASS[2],164,9,148,11)
  c.textAlign='center';c.fillStyle='#3a2a14';c.fillText(this.tr('LINE · CLASS · YEAR','JALUR · KELAS · TAHUN'),238,18)
  WHEEL.forEach((w,i)=>{const list=[K.lines,K.classes,K.years][i],v=this.wheels[i],n=list.length,cx=w.x+w.w/2
   const hot=this.hover&&this.hover[0]>=w.x&&this.hover[0]<w.x+w.w
   for(const [y,d] of [[26,-1],[92,1]]){R(c,BRASS[0],w.x,y,w.w,20);R(c,hot?BRASS[4]:BRASS[2],w.x+1,y+1,w.w-2,18)
    c.fillStyle='#3a2a14';c.beginPath();if(d<0){c.moveTo(cx-5,y+13);c.lineTo(cx+5,y+13);c.lineTo(cx,y+7)}else{c.moveTo(cx-5,y+7);c.lineTo(cx+5,y+7);c.lineTo(cx,y+13)}c.fill()}
   // the drum: last and next values above and below, shaded round
   R(c,'#1a120c',w.x,47,w.w,44);const off=this.spin[i]*12;c.save();c.beginPath();c.rect(w.x,47,w.w,44);c.clip()
   for(const k of [-1,0,1]){const item=list[(v+k+n)%n],y=69+k*15+off;if(y<50||y>90)continue;c.globalAlpha=k?.35:1
    if(i===1){mark(c,item,cx-4,y-12,k?'#a89878':BRASS[4]);if(!k){c.fillStyle='#efe4cc';c.fillText(this.tr(...CLASS_NAME[item]),cx,y+8)}}
    else{c.fillStyle=k?'#a89878':'#efe4cc';c.fillText(String(item),cx,y+3)}c.globalAlpha=1}c.restore()
   c.fillStyle='rgba(0,0,0,.45)';c.fillRect(w.x,47,w.w,5);c.fillRect(w.x,86,w.w,5);R(c,'rgba(255,240,200,.12)',w.x+2,60,w.w-4,1)
   if(this.ticks){const ok=this.ticks[i];R(c,'#1a120c',cx-5,113,10,7);R(c,ok?'#4ab060':'#c4483a',cx-4,114,8,5)}})
  // the drawer: a card holder with the code, a brass pull; it slides out on a pull
  const p=this.pull,open=p?(p.ok?Math.min(1,p.t/.35)*14:Math.sin(Math.min(1,p.t/.6)*Math.PI)*4):0
  R(c,'#120c08',168,124,142,52);R(c,WALNUT[0],168-open*.2,124+open*.2,142+open*.4,52+open*.6)
  R(c,WALNUT[2],170-open*.2,126+open*.2,138+open*.4,48+open*.4);R(c,WALNUT[4],170-open*.2,126+open*.2,138+open*.4,1)
  const code=`${K.lines[this.wheels[0]]} · ${this.tr(...CLASS_NAME[K.classes[this.wheels[1]]])} · ${K.years[this.wheels[2]]}`
  R(c,BRASS[1],190,132+open*.3,98,14);R(c,'#efe4cc',192,134+open*.3,94,10);c.fillStyle='#3a2a14';c.fillText(code,239,142+open*.3)
  R(c,BRASS[0],222,155+open*.4,34,9);R(c,BRASS[3],223,156+open*.4,32,6);R(c,BRASS[4],224,156+open*.4,30,1)
  c.fillStyle=`rgba(230,199,142,${.5+.3*Math.sin(t*4)})`;c.fillText(this.tr('pull','tarik'),239,173+open*.4)
  // a found file rising from the drawer
  if(p&&p.ok){const k=Math.min(1,Math.max(0,(p.t-.3)/.6)),y=150-k*46;R(c,'#5a1c22',196,y,86,28);R(c,'#7a2a30',197,y+1,84,26);R(c,'#c9a45c',200,y+4,78,1)
   mark(c,K.classes[[0,2,3][p.i]],234,y+9,BRASS[4]);c.fillStyle='#efe4cc';c.fillText(this.tr(...FOUND[p.i]),239,y+24)}
 }
}

// ── ERASED INK (Royal Archive) ──────────────────────────────────────────────
// A drafting desk seen from above: the reading lamp slides along its rail on the left, lens stands turn its light, and
// the Engine blueprint lies at the right with a scraped name along its foot. Only raking light, low from the west along
// that line, throws the scratches into shadow and lets the name be read.
export const INK_VIEW={x:72,y:24,cell:30}
const OAK=['#3a2616','#4e3420','#62442a','#765436'],INKBLUE='#2a4a7a'
export class InkBoard extends CapitalBoard{
 constructor(g,o,done){super(g,o,done,'ink',['The Erased Ink','Tinta yang Dihapus'],
  ['A blueprint of the Engine, and a name scraped off its foot. Tap the rail to slide the lamp, and tap a lens to turn it. Scratches only show in raking light: it has to come in low from the left, along the line of the name. Light that falls on the sheet from anywhere else just glares.',
   'Cetak biru Engine, dengan nama yang dikerok di kakinya. Ketuk rel untuk menggeser lampu, ketuk lensa untuk memutarnya. Bekas kerokan cuma kelihatan kalau cahayanya miring: harus datang rendah dari kiri, sejajar dengan baris nama itu. Cahaya yang jatuh ke kertas dari arah lain cuma bikin silau.'],
  ['The Royal Archive','Arsip Kerajaan']);this.hold=2.8}
 reset(){this.lamp=INK.start.lamp;this.turns=INK.start.turns.slice();this.anim=this.turns.map(v=>v);this.taps=0;this.read=null;this.lampY=this.lamp}
 tap(x,y){if(this.read)return;const V=INK_VIEW,col=Math.floor((x-V.x)/V.cell),row=Math.floor((y-V.y)/V.cell)
  if(x>=V.x-28&&x<V.x&&row>=0&&row<INK.rows){if(row!==this.lamp){this.lamp=row;this.g.fx('pipe-turn');this.changed()}return}
  const i=INK.lenses.findIndex(([a,b])=>a===col&&b===row);if(i<0)return
  this.turns[i]=1-this.turns[i];this.g.fx('gear-click');this.changed()}
 changed(){this.taps++;const end=inkLight(this.lamp,this.turns).end
  if(end==='name'){this.read={t:0};this.g.fx('ember');this.say('');return}
  this.say(end==='glare'?this.tr('The light falls flat on the sheet. It just glares.','Cahayanya jatuh rata ke kertas. Cuma silau.'):'')
  if(this.taps>=14&&this.taps%7===0)this.say(this.tr('Daffa: Start from the name and work back. What has to be just left of it, sending light right?','Daffa: Mulai dari namanya, terus mundur. Apa yang harus ada tepat di kirinya, buat ngirim cahaya ke kanan?'))}
 tick(dt){this.anim=this.anim.map((a,i)=>a+(this.turns[i]-a)*Math.min(1,dt*14));this.lampY+=(this.lamp-this.lampY)*Math.min(1,dt*12)
  if(this.read){this.read.t+=dt;if(this.read.t>2.2&&!this.finishing)this.win(['In the raking light the scratches fill with shadow, letter by letter: EMPU SANGGA.','Dalam cahaya miring, bekas kerokan terisi bayangan huruf demi huruf: EMPU SANGGA.'])}}
 draw(c){const V=INK_VIEW,t=this.t,cx=k=>V.x+k*V.cell+V.cell/2,cy=k=>V.y+k*V.cell+V.cell/2
  // the oak desk, its grain running along the boards
  R(c,OAK[1],0,0,W,H);for(let y=0;y<H;y+=10){R(c,OAK[0],0,y,W,1);for(let x=0;x<W;x+=4){const h=hash(x*7+y*131);if(h>.82)R(c,OAK[h>.94?3:2],x,y+2+Math.floor(h*6),4,1)}}
  c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,0,W,H)
  // the desk's faint square inlay
  for(let i=0;i<=INK.cols;i++)R(c,'rgba(255,220,160,.06)',V.x+i*V.cell,V.y,1,INK.rows*V.cell);for(let j=0;j<=INK.rows;j++)R(c,'rgba(255,220,160,.06)',V.x,V.y+j*V.cell,INK.cols*V.cell,1)
  // the blueprint: cream paper, the Engine's channels and lily valves in blue ink, the scraped cartouche at its foot
  const P=INK.page,px=V.x+P.x*V.cell,py=V.y+P.y*V.cell,pw=P.w*V.cell,ph=P.h*V.cell
  R(c,'rgba(0,0,0,.4)',px+3,py+3,pw,ph);R(c,'#e8dcc0',px,py,pw,ph);R(c,'#f2e8d0',px,py,pw,1);R(c,'#d0c2a2',px+pw-1,py,1,ph)
  c.strokeStyle=INKBLUE;c.globalAlpha=.75;c.beginPath();c.moveTo(px+8,py+14);c.lineTo(px+pw-8,py+14);c.moveTo(px+14,py+14);c.lineTo(px+14,py+70);c.lineTo(px+pw-12,py+70)
  c.moveTo(px+44,py+14);c.lineTo(px+44,py+48);c.lineTo(px+70,py+48);c.lineTo(px+70,py+70);c.moveTo(px+30,py+30);c.lineTo(px+60,py+30);c.stroke()
  for(const [a,b] of [[14,30],[44,48],[70,70]]){c.beginPath();c.arc(px+a,py+b,4,0,7);c.stroke();mark(c,'designation',px+a-4,py+b-14,INKBLUE)}
  c.globalAlpha=1;c.font='8px Pixel';c.textAlign='left';c.fillStyle=INKBLUE;c.fillText(this.tr('ENGINE · SHEET IV','ENGINE · LEMBAR IV'),px+6,py+9)
  const ny=V.y+INK.name.y*V.cell;R(c,'#d4c6a4',px+4,ny+6,pw-8,18);for(let k=0;k<26;k++){const h=hash(k*53);R(c,'#c2b28e',px+6+h*(pw-14),ny+8+hash(k*17)*13,3+h*5,1)}
  c.fillStyle='#8a7a5a';c.fillText(this.tr('MAKER:','PEMBUAT:'),px+6,ny+4)
  // the ink pot and the books
  for(const [bx,by] of INK.blocks){const x=V.x+bx*V.cell,y=V.y+by*V.cell
   if(bx===0){c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.arc(x+16,y+17,9,0,7);c.fill();c.fillStyle='#1a1a22';c.beginPath();c.arc(x+15,y+15,9,0,7);c.fill();c.fillStyle='#2a2a3a';c.beginPath();c.arc(x+15,y+15,6,0,7);c.fill();R(c,'#0c0c14',x+12,y+12,6,6);R(c,'#e8e0cc',x+19,y+4,2,10);R(c,'#a09680',x+20,y+2,1,4)}
   else{R(c,'rgba(0,0,0,.4)',x+5,y+5,24,22);[['#5a1c22','#7a2a30'],['#2a3a5a','#3a4e74'],['#3a4a2a','#506436']].forEach(([a,b],k)=>{R(c,a,x+3-k,y+3+k*7,24,7);R(c,b,x+4-k,y+4+k*7,22,5);R(c,'#e8dcc0',x+25-k,y+4+k*7,2,5)})}}
  // the light: from the lamp, square to square, glinting where a lens bends it
  const {path,end}=inkLight(this.lamp,this.turns),flick=.82+.1*Math.sin(t*13)+.06*Math.sin(t*31)
  if(this.lampY===this.lamp||Math.abs(this.lampY-this.lamp)<.05){const pts=[[V.x-6,cy(this.lamp)],...path.map(([x,y])=>[cx(x),cy(y)])]
   const last=path[path.length-1];if(end==='edge'){const [x,y,dx,dy]=last;pts.push([cx(x)+dx*V.cell/2,cy(y)+dy*V.cell/2])}
   if(end==='name')pts[pts.length-1]=[px,cy(INK.name.y)]
   for(const [w,a] of [[7,.12],[3,.3],[1,.95]]){c.strokeStyle=`rgba(255,214,140,${a*flick})`;c.lineWidth=w;c.beginPath();pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}c.lineWidth=1
   if(end==='glare'){const [x,y]=last;const g=c.createRadialGradient(cx(x),cy(y),2,cx(x),cy(y),22);g.addColorStop(0,`rgba(255,250,230,${.9*flick})`);g.addColorStop(1,'rgba(255,250,230,0)');c.fillStyle=g;c.fillRect(cx(x)-24,cy(y)-24,48,48)}
   if(end==='name'){const g=c.createLinearGradient(px,0,px+pw,0);g.addColorStop(0,`rgba(255,214,140,${.5*flick})`);g.addColorStop(1,'rgba(255,214,140,0)');c.fillStyle=g;c.fillRect(px,ny+4,pw,22)}}
  // the reveal: raking light along the scraped line throws the name into shadow from left to right
  if(this.read){const k=Math.min(1,this.read.t/1.6),name='EMPU SANGGA';c.save();c.beginPath();c.rect(px,ny,pw*k,V.cell);c.clip()
   c.textAlign='center';c.font='8px Pixel';c.fillStyle='#3a2410';c.fillText(name,px+pw/2+1,ny+19);c.fillText(name,px+pw/2,ny+19);c.fillStyle='#fff6dc';c.fillText(name,px+pw/2,ny+18);c.restore()}
  // the lens stands: a brass ring on a foot, the glass bar turned / or \
  INK.lenses.forEach(([lx,ly],i)=>{const x=cx(lx),y=cy(ly),ang=-Math.PI/4+this.anim[i]*Math.PI/2
   const hot=this.hover&&Math.floor((this.hover[0]-V.x)/V.cell)===lx&&Math.floor((this.hover[1]-V.y)/V.cell)===ly
   c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.arc(x+2,y+3,11,0,7);c.fill();c.fillStyle=BRASS[0];c.beginPath();c.arc(x,y,11,0,7);c.fill();c.fillStyle=hot?BRASS[4]:BRASS[2];c.beginPath();c.arc(x,y,10,0,7);c.fill();c.fillStyle=OAK[0];c.beginPath();c.arc(x,y,7,0,7);c.fill()
   c.save();c.translate(x,y);c.rotate(ang);R(c,'#1a2a2a',-10,-2,20,4);R(c,'#9ad0c8',-9,-1,18,2);R(c,'#e8fff8',-7,-1,5,1);c.restore()
   R(c,BRASS[4],x-1,y-1,2,2)})
  // the lamp on its rail: a brass hood that slides from square to square
  R(c,'#1a120c',V.x-26,V.y,20,INK.rows*V.cell);R(c,BRASS[0],V.x-17,V.y+2,2,INK.rows*V.cell-4);for(let j=0;j<INK.rows;j++)R(c,BRASS[1],V.x-20,cy(j)-1,8,2)
  const ly=V.y+this.lampY*V.cell+V.cell/2;c.fillStyle='rgba(255,214,140,.22)';c.beginPath();c.arc(V.x-14,ly,13*flick,0,7);c.fill()
  R(c,BRASS[0],V.x-24,ly-8,16,16);R(c,BRASS[2],V.x-23,ly-7,14,14);R(c,BRASS[4],V.x-23,ly-7,14,1);R(c,'#fff2c8',V.x-10,ly-4,4,8);R(c,'#ffd88a',V.x-11,ly-3,2,6)
  c.textAlign='left';c.fillStyle='#c9a45c';c.fillText(this.tr('LAMP','LAMPU'),6,cy(this.lamp)+3)
 }
}

// ── THREADS OF THE FLOW (the Engine's Hall of Threads) ─────────────────────
// The great loom's channel bed seen from above: a 7×5 grid of stone channels, four brass valves on the city side and
// four receiving plates on the far side. Drag a thread from a valve through the channels (or tap square by square);
// threads cannot share a channel, and the loom runs only when every channel carries one.
export const THREAD_VIEW={x:92,y:30,cell:24}
const THREAD_COL=['#f0c860','#7ad8a0','#b890f0','#f09080']
const THREAD_FROM=[['THE CROWN','SANG MAHKOTA'],['HALL OF HEALING','BALAI WARAS'],['COURT MAGES','PENYIHIR ISTANA'],['UPPER CITY','KOTA ATAS']]
const THREAD_TO=[['7-C','SENDANG'],['8-A','PESISIR'],['6-D','LEMBAH'],['8-B','HULU']]
const THREAD_TO_EN=[['7-C','SENDANG'],['8-A','THE COAST'],['6-D','THE VALE'],['8-B','UPRIVER']]
const THREAD_CARRY=[['years · death','umur · kematian'],['fevers','demam'],['spell-burn','luka sihir'],['aches · grief','nyeri · duka']]
export class ThreadsBoard extends CapitalBoard{
 constructor(g,o,done){super(g,o,done,'threads',['Threads of the Flow','Benang Aliran'],
  ['The great loom has come unstrung. Join each brass valve on the city side to the receiving plate of its colour with one thread, through the channels. Drag from a valve, or tap square by square. Threads cannot share a channel, and the loom runs only when every channel carries a thread.',
   'Alat tenun raksasa ini benangnya lepas. Sambungkan tiap katup kuningan di sisi kota ke pelat penerima yang warnanya sama dengan satu benang, lewat saluran-saluran. Tarik dari katup, atau ketuk kotak demi kotak. Benang nggak boleh berbagi saluran, dan alat tenun baru jalan kalau semua saluran terisi benang.'],
  ['Beneath Puspakencana','Di Bawah Puspakencana']);this.hold=3.4}
 reset(){this.paths=THREADS.pairs.map(()=>[]);this.active=-1;this.changes=0;this.run=null}
 at(x,y){const V=THREAD_VIEW,cx=Math.floor((x-V.x)/V.cell),cy=Math.floor((y-V.y)/V.cell);return cx>=0&&cy>=0&&cx<THREADS.cols&&cy<THREADS.rows?cy*THREADS.cols+cx:-1}
 endOf(i){return THREADS.pairs.findIndex(p=>p.includes(i))}
 owner(i){return this.paths.findIndex(p=>p.includes(i))}
 tap(x,y){if(this.run)return;const i=this.at(x,y);if(i<0)return
  const e=this.endOf(i)
  if(e>=0){const p=this.paths[e];if(p.length&&p[p.length-1]===i&&!threadLinked(p,e)){this.active=e;return}
   // the far end of the thread being laid finishes it rather than starting over
   if(e===this.active&&p.length&&p[0]!==i&&!threadLinked(p,e)&&threadNear(p[p.length-1],i)){this.stroke(x,y);return}this.paths[e]=[i];this.active=e;this.g.fx('pipe-turn');this.changed();return}
  const k=this.owner(i);if(k>=0){this.paths[k]=this.paths[k].slice(0,this.paths[k].indexOf(i)+1);this.active=k;this.changed();return}
  this.stroke(x,y)}
 stroke(x,y){if(this.run||this.active<0)return;const i=this.at(x,y),k=this.active,p=this.paths[k];if(i<0||!p.length)return
  const head=p[p.length-1];if(i===head)return
  if(p.includes(i)){this.paths[k]=p.slice(0,p.indexOf(i)+1);this.changed();return}
  if(threadLinked(p,k)||!threadNear(head,i))return
  const e=this.endOf(i);if(e>=0&&(e!==k||i===p[0]))return
  // a thread pushed through another cuts that one short where it crossed
  const o=this.owner(i);if(o>=0&&o!==k)this.paths[o]=this.paths[o].slice(0,this.paths[o].indexOf(i))
  p.push(i);this.g.fx(e===k?'ember':'move');this.changed()}
 changed(){this.changes++
  if(threadsSolved(this.paths)){this.run={t:0};this.active=-1;this.g.fx('rune');this.say('');return}
  const linked=this.paths.filter((p,k)=>threadLinked(p,k)).length,filled=this.paths.reduce((a,p)=>a+p.length,0)
  if(linked===4)this.say(this.tr('Every valve is joined, but some channels run dry. The loom will not turn.','Semua katup sudah tersambung, tapi masih ada saluran yang kering. Alat tenunnya nggak mau berputar.'))
  else if(this.changes>=40&&this.changes%20===0)this.say(this.tr('Daffa: The corners can only be filled one way. Start where a thread has no choice.','Daffa: Sudut-sudutnya cuma bisa diisi satu cara. Mulai dari tempat yang benangnya nggak punya pilihan.'))
  else if(filled<THREADS.cols*THREADS.rows)this.say('')}
 tick(dt){if(this.run){this.run.t+=dt;if(this.run.t>1.6&&!this.finishing)this.win(['The loom shudders and turns. Every thread runs out of the city, and every one of them ends in a village.','Alat tenun bergetar lalu berputar. Semua benang mengalir keluar dari kota, dan semuanya berakhir di desa.'])}}
 draw(c){const V=THREAD_VIEW,t=this.t,N=THREADS.cols,cx=i=>V.x+(i%N)*V.cell+V.cell/2,cy=i=>V.y+Math.floor(i/N)*V.cell+V.cell/2,run=this.run?Math.min(1,this.run.t/1.2):0
  // dark masonry around the channel bed
  R(c,'#10161a',0,0,W,H);for(let y=0;y<H;y+=8)for(let x=(y/8)%2*8;x<W;x+=16){const h=hash(x*31+y*7);R(c,h>.5?'#161e22':'#131a1e',x,y,15,7)}
  R(c,BRASS[0],V.x-4,V.y-4,N*V.cell+8,THREADS.rows*V.cell+8);R(c,BRASS[2],V.x-3,V.y-3,N*V.cell+6,1)
  // the channels: dark water, a slow glint running along each
  for(let i=0;i<N*THREADS.rows;i++){const x=V.x+(i%N)*V.cell,y=V.y+Math.floor(i/N)*V.cell,hot=this.hover&&this.at(...this.hover)===i
   R(c,'#0a1216',x,y,V.cell,V.cell);R(c,hot?'#1c3440':'#12242c',x+1,y+1,V.cell-2,V.cell-2)
   const w=Math.floor((t*6+i*3)%18);R(c,'rgba(140,200,220,.16)',x+3+w%14,y+6+(i%3)*5,4,1)}
  // the threads: a glow, a bright core, and once the loom runs, beads of light flowing from the city outward
  this.paths.forEach((p,k)=>{if(!p.length)return;const col=THREAD_COL[k],linked=threadLinked(p,k)
   for(const [w,a] of [[7,linked?.28:.16],[3,.9]]){c.strokeStyle=col;c.globalAlpha=a;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((v,j)=>j?c.lineTo(cx(v),cy(v)):c.moveTo(cx(v),cy(v)));if(p.length===1)c.lineTo(cx(p[0])+.1,cy(p[0]));c.stroke()}
   c.globalAlpha=1;c.lineWidth=1
   if(run&&linked){const q=p[0]===THREADS.pairs[k][0]?p:p.slice().reverse()
    for(let b=0;b<3;b++){const s=((t*2.2+b*q.length/3)%q.length),j=Math.floor(s),f=s-j,a=q[j],n=q[Math.min(q.length-1,j+1)];R(c,'#fffbe6',cx(a)+(cx(n)-cx(a))*f-1,cy(a)+(cy(n)-cy(a))*f-1,3,3)}}})
  // valves and receiving plates
  c.font='8px Pixel';c.textAlign='center'
  THREADS.pairs.forEach(([a,b],k)=>{const col=THREAD_COL[k],on=this.active===k
   c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.arc(cx(a)+1,cy(a)+2,9,0,7);c.fill();c.fillStyle=on?BRASS[4]:BRASS[2];c.beginPath();c.arc(cx(a),cy(a),9,0,7);c.fill();c.fillStyle='#1a1208';c.beginPath();c.arc(cx(a),cy(a),6,0,7);c.fill()
   c.fillStyle=col;c.beginPath();c.arc(cx(a),cy(a),4+(on?Math.sin(t*8)*.8:0),0,7);c.fill();R(c,'#fffbe6',cx(a)-2,cy(a)-2,2,2)
   R(c,'rgba(0,0,0,.5)',cx(b)-9,cy(b)-6,20,14);R(c,BRASS[1],cx(b)-10,cy(b)-8,20,15);R(c,BRASS[3],cx(b)-9,cy(b)-7,18,1);R(c,col,cx(b)-9,cy(b)+4,18,2)
   c.fillStyle='#1a1208';c.fillText(THREAD_TO[k][0],cx(b),cy(b)+2)
   // the labels in the margins: where each thread starts, where it ends, and once it runs, what it carries
   const ly=V.y+Math.floor(a/N)*V.cell,ry=V.y+Math.floor(b/N)*V.cell
   c.textAlign='right';c.fillStyle=col;c.fillText(this.tr(...THREAD_FROM[k]),V.x-8,ly+11)
   if(run){c.globalAlpha=run;c.fillStyle='#d8ccb0';c.fillText(this.tr(...THREAD_CARRY[k]),V.x-8,ly+20);c.globalAlpha=1}
   c.textAlign='left';c.fillStyle=col;c.fillText(THREAD_TO[k][0],V.x+N*V.cell+8,ry+11);c.fillStyle='#a89878';c.fillText(this.tr(THREAD_TO_EN[k][1],THREAD_TO[k][1]),V.x+N*V.cell+8,ry+20);c.textAlign='center'})
  // a dead thread, frayed: the line that was spent before any of these
  c.textAlign='left';c.fillStyle='#5a5a56';c.fillText(this.tr('7-A · SPENT','7-A · HABIS'),V.x+N*V.cell+8,V.y+11);for(let k=0;k<5;k++)R(c,'#4a4a46',V.x+N*V.cell+2+k*1.2,V.y+2+k*2,1,2)
  c.textAlign='center';c.fillStyle='#8a7a5a';c.fillText(this.tr('THE CITY','KOTA'),46,V.y-12);c.fillText(this.tr('THE LINES','JALUR'),V.x+N*V.cell+34,V.y-12)
  const filled=this.paths.reduce((a,p)=>a+p.length,0);c.fillStyle='#a89878';c.fillText(this.tr('channels ','saluran ')+filled+' / '+N*THREADS.rows,V.x+N*V.cell/2,H-30)
  if(run){c.fillStyle=`rgba(255,240,200,${.15*run*(1+Math.sin(t*5))})`;c.fillRect(V.x,V.y,N*V.cell,THREADS.rows*V.cell)}
 }
}

// ── THE SECOND SEAL (the Engine's heart) ────────────────────────────────────
// Empu Sangga's test of truth: the round seal with its open hand, four questions carved on tablets around it, and six
// things they have seen on the way. Tap a thing, then the question it answers; tap a placed thing to take it back.
// The seal weighs all four at once, and tells only how many ring true.
const SEAL_Q={maker:['Who drew the Engine, before his name was scraped away?','Siapa penggambar Engine yang namanya dikerok?'],
 carries:['Who carries what the city casts off?','Siapa yang menanggung apa yang dibuang kota?'],
 lives:['Who lives on years that are not his own?','Siapa yang hidup dari umur yang bukan miliknya?'],
 struck:['Who was struck out for giving freely?','Siapa yang dicoret karena memberi dengan tulus?']}
const SEAL_CARD={portraits:[['Portraits of the Crown','Lukisan Sang Mahkota'],['The same face in every frame, never a day older.','Wajah yang sama di setiap bingkai, nggak menua sehari pun.']],
 survey:[['Heartwood survey','Survei Heartwood'],['A guide from Arunika, paid and sent home.','Pemandu dari Arunika, dibayar lalu dipulangkan.']],
 blueprint:[['Engine blueprint','Cetak biru Engine'],['Maker: Empu Sangga. Scraped, and still there.','Pembuat: Empu Sangga. Dikerok, tapi masih ada.']],
 dial:[['Dispatch dial','Piringan pengirim'],['“7-B: severed. Rerouted to 7-C.”','“7-B: terputus. Dialihkan ke 7-C.”']],
 receiver:[['Receiver from the spring','Penerima dari mata air'],['Brass, stamped 7-C, at the bottom of Sendang’s source pool.','Kuningan, bercap 7-C, di dasar kolam sumber Sendang.']],
 givers:[['Register of givers','Register pemberi'],['A giver who fled with her infant son. Struck out.','Seorang pemberi yang kabur bersama bayi laki-lakinya. Dicoret.']]}
const SEAL_SHORT={portraits:['The portraits','Lukisan Mahkota'],survey:['The survey','Survei Heartwood'],blueprint:['The blueprint','Cetak biru'],dial:['The dial','Piringan'],receiver:['The receiver','Penerima 7-C'],givers:['The givers','Register pemberi']}
const TABLETS=[{x:4,y:6},{x:212,y:6},{x:4,y:66},{x:212,y:66}],CARD_W=48,CARD_Y=132
function sealIcon(c,k,x,y){const P=(a,b,w,h,col)=>R(c,col,x+a,y+b,w,h)
 if(k==='portraits'){P(0,0,16,18,BRASS[2]);P(2,2,12,14,'#3a2a2a');P(5,4,6,6,'#d8b890');P(4,10,8,6,'#7a2a30');P(5,2,6,2,BRASS[4])}
 else if(k==='survey'){P(1,0,14,18,'#7a2a30');P(2,1,12,16,'#9a3a40');P(4,4,8,1,'#e0c090');P(4,7,8,1,'#e0c090');P(4,10,6,1,'#e0c090')}
 else if(k==='blueprint'){P(0,1,16,16,'#e8dcc0');P(2,4,12,1,INKBLUE);P(3,4,1,8,INKBLUE);P(3,12,10,1,INKBLUE);P(8,4,1,5,INKBLUE);P(2,14,12,2,'#c2b28e')}
 else if(k==='dial'){c.fillStyle=BRASS[1];c.beginPath();c.arc(x+8,y+9,8,0,7);c.fill();c.fillStyle='#efe4cc';c.beginPath();c.arc(x+8,y+9,6,0,7);c.fill();P(8,4,1,5,'#2a1c14');P(8,9,3,1,'#2a1c14');P(6,13,4,2,'#7ae08a')}
 else if(k==='receiver'){P(2,4,12,12,BRASS[1]);P(3,5,10,10,BRASS[3]);P(6,0,4,4,BRASS[2]);P(5,8,6,4,'#2a1c14');P(3,15,10,2,'rgba(60,150,150,.8)')}
 else{P(1,0,14,18,'#2a3a5a');P(2,1,12,16,'#3a4e74');mark(c,'register',x+4,y+4,'#e0c090')}}
export class SealBoard extends CapitalBoard{
 constructor(g,o,done){super(g,o,done,'seal',['The Second Seal','Segel Kedua'],
  ['Four questions are carved around the seal, in the same hand as the Hall of the Givers. Answer each with something you have seen on the way: tap a thing, then its question. Tap a placed thing to take it back. The seal weighs all four answers at once.',
   'Empat pertanyaan terukir di sekeliling segel, dengan tulisan tangan yang sama seperti di Aula Para Pemberi. Jawab masing-masing dengan sesuatu yang sudah kalian lihat di perjalanan: ketuk satu benda, lalu pertanyaannya. Ketuk benda yang sudah dipasang untuk mengambilnya lagi. Segel menimbang keempat jawaban sekaligus.'],
  ['Beneath Puspakencana','Di Bawah Puspakencana']);this.hold=3}
 reset(){this.placed=[null,null,null,null];this.sel=null;this.tries=0;this.weigh=null;this.open=null}
 cardAt(x,y){return y>=CARD_Y&&y<CARD_Y+64?SEAL.cards.findIndex((_,i)=>x>=4+i*52&&x<4+i*52+CARD_W):-1}
 tabletAt(x,y){return TABLETS.findIndex(T=>x>=T.x&&x<T.x+104&&y>=T.y&&y<T.y+56)}
 tap(x,y){if(this.weigh||this.open)return
  const ci=this.cardAt(x,y)
  if(ci>=0){const k=SEAL.cards[ci];if(this.placed.includes(k)){this.placed[this.placed.indexOf(k)]=null;this.sel=k}else this.sel=this.sel===k?null:k
   this.g.fx('paper');this.say(this.sel?this.tr(...SEAL_CARD[this.sel][1]):'');return}
  const ti=this.tabletAt(x,y);if(ti<0)return
  if(!this.sel){if(this.placed[ti]){this.placed[ti]=null;this.g.fx('pipe-turn')}return}
  const was=this.placed.indexOf(this.sel);if(was>=0)this.placed[was]=null
  this.placed[ti]=this.sel;this.sel=null;this.g.fx('stone');this.say('')
  if(this.placed.every(Boolean)){this.weigh={t:0,right:sealRight(this.placed).filter(Boolean).length};this.tries++;this.g.fx('rumble')}}
 tick(dt){const w=this.weigh
  if(w){w.t+=dt;if(w.t>1.1){this.weigh=null
   if(w.right===4){this.open={t:0};this.g.fx('rune')}
   else{this.g.fx('wrong');this.say(this.tr(`The seal holds. ${w.right} of the four ring true.`,`Segelnya bertahan. ${w.right} dari empat jawaban berdengung benar.`)+(this.tries>=3?this.tr(' Daffa: What did each place show us? The archive, the spring, the square…',' Daffa: Tiap tempat nunjukin kita apa? Arsip, mata air, alun-alun…'):''))}}}
  if(this.open){this.open.t+=dt;if(this.open.t>1.4&&!this.finishing)this.win(['The four answers ring true together. The open hand on the seal begins to glow.','Keempat jawaban berdengung bersama. Tangan terbuka di segel mulai bercahaya.'])}}
 draw(c){const t=this.t,w=this.weigh,glow=this.open?Math.min(1,this.open.t/1.2):0,shake=w?Math.round(Math.sin(t*60)*Math.min(1,w.t*2)):0
  R(c,'#14110e',0,0,W,H);for(let y=0;y<126;y+=9)for(let x=(y/9)%2*10;x<W;x+=20){const h=hash(x*13+y*29);R(c,h>.5?'#1d1915':'#191612',x,y,19,8)}
  // the seal: a ring of dressed stone, the disc, the open hand at its crown, four runes that answer the tablets
  const sx=160+shake,sy=66
  c.fillStyle='#2a2520';c.beginPath();c.arc(sx,sy,50,0,7);c.fill();c.fillStyle='#4a4238';c.beginPath();c.arc(sx,sy,47,0,7);c.fill();c.fillStyle='#2e2924';c.beginPath();c.arc(sx,sy,40,0,7);c.fill()
  c.fillStyle='#3a342c';c.beginPath();c.arc(sx,sy,38,0,7);c.fill()
  for(let a=0;a<24;a++){const r=a*Math.PI/12;R(c,'#5a5246',sx+Math.cos(r)*44-1,sy+Math.sin(r)*44-1,2,2)}
  mark(c,'register',sx-4,sy-50,glow?'#fff2c0':'#8a8070');R(c,'#2a2520',sx-7,sy-53,1,1)
  const RUNES=[[-30,-24],[30,-24],[-30,24],[30,24]]
  RUNES.forEach(([dx,dy],i)=>{const on=this.placed[i],lit=glow||(w&&w.t>.5&&i<w.right)
   R(c,'#1a1612',sx+dx-4,sy+dy-4,8,8);R(c,lit?(Math.floor(t*10)%2?'#fff2c0':'#ffd27a'):on?'#8a6a3a':'#2a241e',sx+dx-3,sy+dy-3,6,6)})
  if(glow){const g=c.createRadialGradient(sx,sy,2,sx,sy,60);g.addColorStop(0,`rgba(255,230,160,${.7*glow})`);g.addColorStop(1,'rgba(255,230,160,0)');c.fillStyle=g;c.fillRect(sx-60,sy-60,120,120)}
  // the tablets
  c.font='8px Pixel'
  SEAL.questions.forEach((q,i)=>{const T=TABLETS[i],hot=this.hover&&this.tabletAt(...this.hover)===i,k=this.placed[i]
   R(c,'#0c0a08',T.x+2,T.y+2,104,56);R(c,'#4a4238',T.x,T.y,104,56);R(c,hot&&this.sel?'#6a5e4e':'#5a5044',T.x+1,T.y+1,102,54);R(c,'#7a6e5c',T.x+1,T.y+1,102,1)
   c.textAlign='left';c.fillStyle='#ece0c4';wrap(c,['I','II','III','IV'][i]+'. '+this.tr(...SEAL_Q[q]),T.x+5,T.y+11,96,9)
   R(c,'#2a241e',T.x+5,T.y+36,94,16);if(k){R(c,'#3a3028',T.x+6,T.y+37,92,14);sealIcon(c,k,T.x+7,T.y+36);c.fillStyle='#e6c78e';c.save();c.beginPath();c.rect(T.x+24,T.y+37,74,14);c.clip();c.fillText(this.tr(...SEAL_SHORT[k]),T.x+26,T.y+47);c.restore()}
   else{c.fillStyle='#6a5e4e';c.textAlign='center';c.fillText('· · ·',T.x+52,T.y+47)}})
  // the things they have seen, laid out on the floor stones
  R(c,'#0e0c0a',0,126,W,H-126);R(c,'#2a241e',0,126,W,1)
  SEAL.cards.forEach((k,i)=>{const x=4+i*52,used=this.placed.includes(k),sel=this.sel===k,y=CARD_Y-(sel?4:0),hot=this.hover&&this.cardAt(...this.hover)===i
   c.globalAlpha=used?.35:1;R(c,'#000',x+1,y+2,CARD_W,60);R(c,sel?BRASS[3]:hot?'#5a4e40':'#3e352c',x,y,CARD_W,60);R(c,sel?'#3a2a14':'#2a241e',x+2,y+2,CARD_W-4,56)
   sealIcon(c,k,x+16,y+6);c.fillStyle=sel?'#fff2c0':'#d8ccb0';c.textAlign='center';wrap(c,this.tr(...SEAL_CARD[k][0]),x+CARD_W/2,y+34,CARD_W-4,9);c.globalAlpha=1})
 }
}
