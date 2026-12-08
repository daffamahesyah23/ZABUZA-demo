// Chapter III boards (CHAPTER_III.md §5), painted procedurally on a 320×204 canvas in the shared board frame.
// Rules live in capital-puzzles.js so tests/capital-rules.mjs can check them.
import {SPRING,pour,springSolved} from './capital-puzzles.js'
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
  canvas.addEventListener('pointerdown',e=>{if(!this.finishing&&e.isPrimary)this.tap(...this.point(e))})
  canvas.addEventListener('pointermove',e=>{this.hover=this.point(e)})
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
