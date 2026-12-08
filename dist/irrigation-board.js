// Arunika Waterworks (the user's 2026-12-07 revision of CHAPTER_II_REVISION.md §17): a pipe-turning board.
// Every square holds a green pipe piece. Tapping one turns it a quarter. Water runs from the spring on the
// left through every pipe whose openings meet, and the board is solved when it reaches the one village
// tank on the right. Decoy pieces fill the rest of the grid, so most of the 48 squares lead nowhere.
const W=320,H=204,COLS=8,ROWS=6,T=26,GX=56,GY=24
// Port bits run clockwise from north: 1 N, 2 E, 4 S, 8 W.
const CAP=1,STRAIGHT=5,ELBOW=3,TEE=7,CROSS=15
const DX=[0,1,0,-1],DY=[-1,0,1,0]
export const rot=(m,n)=>((m<<n)|(m>>(4-n)))&15
const seeded=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
// The board is authored from a seed: a long winding path from the spring to the tank, made of pieces that
// can carry it, then every square turned away from where it belongs. Same seed, same board.
export function irrigationPuzzle(seed=224){
 const rand=seeded(seed),int=n=>Math.floor(rand()*n),cols=COLS,rows=ROWS,rs=1,rd=4,n=cols*rows
 const at=(x,y)=>y*cols+x,inside=(x,y)=>x>=0&&y>=0&&x<cols&&y<rows
 let path=null
 for(let attempt=0;attempt<400&&!path;attempt++){
  const seen=new Set([at(0,rs)]),trail=[[0,rs]]
  const walk=(x,y)=>{
   if(x===cols-1&&y===rd)return trail.length>=24
   const dirs=[0,1,2,3].sort(()=>rand()-.5)
   for(const d of dirs){const u=x+DX[d],v=y+DY[d];if(!inside(u,v)||seen.has(at(u,v)))continue
    seen.add(at(u,v));trail.push([u,v]);if(walk(u,v))return true;trail.pop();seen.delete(at(u,v))}
   return false
  }
  let budget=4000;const guarded=walk;const step=(x,y)=>{if(--budget<0)return false;return guarded(x,y)}
  if(step(0,rs))path=trail.slice()
 }
 if(!path)throw Error('No irrigation path for seed '+seed)
 const base=new Array(n).fill(0),solution=new Array(n).fill(0),need=new Array(n).fill(0)
 path.forEach(([x,y],i)=>{
  const prev=i?path[i-1]:[x-1,y],next=i<path.length-1?path[i+1]:[x+1,y]
  const into=[0,1,2,3].find(d=>prev[0]===x+DX[d]&&prev[1]===y+DY[d]),out=[0,1,2,3].find(d=>next[0]===x+DX[d]&&next[1]===y+DY[d])
  need[at(x,y)]=(1<<into)|(1<<out)
 })
 const onPath=new Set(path.map(([x,y])=>at(x,y)))
 for(let i=0;i<n;i++){
  if(onPath.has(i)){const m=need[i],straight=m===5||m===10;base[i]=straight?(rand()<.18?TEE:STRAIGHT):(rand()<.22?TEE:ELBOW)}
  // Decoys: mostly straights and dead-end caps, so no short cut runs through them.
  else base[i]=[STRAIGHT,STRAIGHT,CAP,CAP,ELBOW,ELBOW,TEE][int(7)]
  // The turn that carries the path (any turn will do off the path).
  solution[i]=onPath.has(i)?[0,1,2,3].find(r=>(rot(base[i],r)&need[i])===need[i]):0
 }
 const turns=solution.map((r,i)=>{if(base[i]===CROSS)return 0;let k=int(4);if(onPath.has(i)&&(rot(base[i],k)&need[i])===need[i])k=(k+1+int(2))%4;return k})
 return {cols,rows,rs,rd,base,turns,solution,path:path.map(([x,y])=>at(x,y))}
}
// Where the water reaches: the spring feeds the west side of (0,rs); water passes between two squares only
// where both have an opening on the shared side. `dist` is how many squares the water has travelled.
export function irrigate(p,turns){
 const {cols,rows,rs,rd,base}=p,port=i=>rot(base[i],turns[i]),start=rs*cols,dist=new Map()
 if(port(start)&8){dist.set(start,0);const queue=[start]
  for(const i of queue){const x=i%cols,y=Math.floor(i/cols)
   for(let d=0;d<4;d++){if(!(port(i)&(1<<d)))continue;const u=x+DX[d],v=y+DY[d];if(u<0||v<0||u>=cols||v>=rows)continue
    const j=v*cols+u;if(!(port(j)&(1<<((d+2)%4)))||dist.has(j))continue;dist.set(j,dist.get(i)+1);queue.push(j)}}}
 const end=rd*cols+cols-1
 return {dist,solved:dist.has(end)&&!!(port(end)&2)}
}
// A solver for the tests: depth-first over (square, side entered), choosing each square's turn as it goes.
// It returns the shortest path it finds from the spring to the tank, or null if none exists.
export function solveIrrigation(p){
 const {cols,rows,rs,rd,base}=p;let best=null
 const opens=(m,into)=>[0,1,2,3].filter(r=>rot(m,r)&(1<<into)).map(r=>rot(m,r))
 const go=(i,into,used,trail)=>{
  if(best&&trail.length>=best.length)return
  for(const m of opens(base[i],into)){
   const x=i%cols,y=Math.floor(i/cols)
   if(x===cols-1&&y===rd&&(m&2)){best=[...trail,i];continue}
   for(let d=0;d<4;d++){if(d===into||!(m&(1<<d)))continue;const u=x+DX[d],v=y+DY[d];if(u<0||v<0||u>=cols||v>=rows)continue
    const j=v*cols+u;if(used.has(j))continue;used.add(j);go(j,(d+2)%4,used,[...trail,i]);used.delete(j)}
  }
 }
 const s=rs*cols;go(s,3,new Set([s]),[]);return best
}
// The wall, frame, cistern and tank, and every pipe square dry and wet, painted and lit in pixelcore
// (tools/pixelcore/boards, ?part=water). Square i = wet*15 + mask-1 sits at (324 + i%5*31, 2 + ⌊i/5⌋*29).
const art=typeof Image==='undefined'?{}:new Image();if(art.src!==undefined)art.src=new URL('./assets/props/waterworks-board.png',import.meta.url)
const tileAt=(mask,wet)=>{const i=(wet?15:0)+mask-1;return [324+(i%5)*31,2+Math.floor(i/5)*29]}
const px=(c,color,x,y,w=1,h=1)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
// Grey iron pipes (the user's choice) with a dark outline, a lit band and collar rings, blue water with
// bubbles, set in pale bevelled stone squares inside a dark timber frame. The sheet's pipes are recoloured to match
// by tools/pixelcore/boards/iron_pipes.py.
const PIPE={ink:'#24282d',dark:'#4f575f',body:'#78818a',lit:'#a9b2ba',collar:'#5f6870'}
const WATER={deep:'#2f78c4',body:'#4d9be0',lit:'#7cc0f0',bubble:'#d2ecfb'}
const STONE={hi:'#f1f1ea',lit:'#e2e3dc',face:'#d4d6ce',low:'#b9bcb3',edge:'#9c9f97',ink:'#53564f'}
function tileBack(c,x,y){
 px(c,STONE.ink,x,y,T,T);px(c,STONE.low,x+1,y+1,T-2,T-2);px(c,STONE.hi,x+1,y+1,T-3,1);px(c,STONE.hi,x+1,y+1,1,T-3)
 px(c,STONE.lit,x+2,y+2,T-4,T-4);px(c,STONE.face,x+4,y+4,T-8,T-8);px(c,STONE.edge,x+T-3,y+3,1,T-5);px(c,STONE.edge,x+3,y+T-3,T-5,1)
}
// One pipe piece centred on (0,0), its openings in `mask`; `wet` 0…1 fills it from the centre out.
const ARM=13,HALF=5
// A rectangle along arm `d` (0 N … 3 W), from `from` to `to` pixels out of the centre, `w` either side.
function band(c,d,from,to,w0,w1,col){
 const len=to-from;if(len<=0)return
 if(d===1)px(c,col,from,w0,len,w1-w0);else if(d===3)px(c,col,-to,w0,len,w1-w0)
 else if(d===2)px(c,col,w0,from,w1-w0,len);else px(c,col,w0,-to,w1-w0,len)
}
function pipe(c,mask,wet,t,phase){
 const arms=[0,1,2,3].filter(d=>mask&(1<<d)),lit=d=>d===0||d===3
 // Outline under everything, then the body, its shade side and its lit band, then the joint in the middle.
 for(const d of arms)band(c,d,0,ARM,-HALF-1,HALF+1,PIPE.ink)
 px(c,PIPE.ink,-HALF-1,-HALF-1,HALF*2+2,HALF*2+2)
 for(const d of arms){band(c,d,0,ARM,-HALF,HALF,PIPE.body);band(c,d,0,ARM,HALF-1,HALF,PIPE.dark);band(c,d,0,ARM,-HALF+1,-HALF+3,PIPE.lit)}
 px(c,PIPE.body,-HALF,-HALF,HALF*2,HALF*2);px(c,PIPE.dark,-HALF,HALF-1,HALF*2,1);px(c,PIPE.dark,HALF-1,-HALF,1,HALF*2);px(c,PIPE.lit,-HALF+1,-HALF+1,2,2)
 if(wet>0){
  // Water: a channel down the middle of each arm, reaching out from the centre as the square fills.
  const k=Math.min(1,wet),reach=Math.max(1,Math.round(ARM*k))
  // The water fills the bore: a deep edge, the body, a lit streak and bubbles riding the current outward.
  px(c,WATER.deep,-4,-4,8,8);px(c,WATER.body,-3,-3,6,6)
  for(const d of arms){band(c,d,0,reach,-4,4,WATER.deep);band(c,d,0,reach,-3,3,WATER.body);band(c,d,0,reach,-2,-1,WATER.lit)
   if(k>=1)for(let b=0;b<2;b++){const f=(t*1.4+b*.5+phase)%1,r=Math.round(3+f*(ARM-7)),o=b?1:-2;band(c,d,r,r+2,o,o+1,WATER.bubble)}}
  px(c,WATER.lit,-2,-2,2,1)
 }
 // Collar rings where the pipe meets the square's edge.
 for(const d of arms){band(c,d,ARM-5,ARM-1,-HALF-2,HALF+2,PIPE.ink);band(c,d,ARM-4,ARM-2,-HALF-1,HALF+1,PIPE.collar);band(c,d,ARM-4,ARM-2,-HALF-1,-HALF,PIPE.lit)}
}
export class IrrigationBoard{
 constructor(game,o,done){
  this.g=game;this.o=o;this.done=done;this.p=irrigationPuzzle();this.turns=this.p.turns.slice();this.t=0;this.spin={};this.wetAt=new Map();this.motes=[];this.win=null;this.moves=0
  this.build();this.reflow(true);this.loop=this.loop.bind(this);this.last=performance.now();requestAnimationFrame(this.loop)
 }
 tr(en,id){return this.g.language.enabled?id:en}
 build(){
  const g=this.g,host=document.getElementById('center');host.hidden=false;host.className='forestBoard';g.ui.screen='forestBoard';g.keys.clear();document.getElementById('prompt').hidden=true
  const wrap=document.createElement('section');wrap.className='mechanic getek irrigation';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true')
  const el=(tag,str,parent=wrap)=>{const n=document.createElement(tag);n.textContent=str;parent.append(n);return n}
  el('small',this.tr('FIELD JOURNAL  /  ARUNIKA WATERWORKS','JURNAL PERJALANAN  /  SALURAN AIR ARUNIKA'))
  el('h2',this.tr('The Spring Pipes','Pipa Mata Air'))
  el('p',this.tr('Tap a pipe to turn it. Join the spring on the left to the village tank on the right. Water only passes where two openings meet.','Ketuk pipa untuk memutarnya. Sambungkan mata air di kiri ke bak desa di kanan. Air hanya mengalir kalau dua lubang pipa bertemu.')).className='getekHelp'
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;canvas.className='getekCanvas';canvas.setAttribute('aria-label',this.tr('Pipe grid','Kisi pipa'));wrap.append(canvas);this.canvas=canvas;this.c=canvas.getContext('2d')
  this.feedback=el('p','');this.feedback.className='boardFeedback';this.feedback.setAttribute('role','status')
  const actions=el('footer','')
  const btn=(label,fn)=>{const n=el('button',label,actions);n.type='button';n.onclick=e=>{e.stopPropagation();fn()};return n}
  btn(this.tr('Reset','Ulangi'),()=>{if(this.win)return;this.turns=this.p.turns.slice();this.spin={};this.moves=0;this.canvas.dataset.turns=this.turns.join('');this.reflow(true);this.g.fx('valve')})
  btn(this.tr('Step away','Tinggalkan'),()=>this.close())
  canvas.addEventListener('pointerdown',e=>this.press(e))
  host.replaceChildren(wrap);this.wrap=wrap
 }
 close(){this.closed=true;this.g.ui.close()}
 press(e){
  if(this.win||!e.isPrimary)return;const r=this.canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height
  const cx=Math.floor((x-GX)/T),cy=Math.floor((y-GY)/T);if(cx<0||cy<0||cx>=COLS||cy>=ROWS)return
  this.turn(cy*COLS+cx)
 }
 turn(i){
  if(this.win)return
  this.turns[i]=(this.turns[i]+1)%4;this.canvas.dataset.turns=this.turns.join('');this.spin[i]={t:0};this.moves++;this.g.fx('pipe-turn');this.reflow()
 }
 // Squares that newly carry water start filling one after another along the current.
 reflow(silent=false){
  const {dist,solved}=irrigate(this.p,this.turns),now=this.t,before=this.wetAt.size,fresh=[...dist.keys()].filter(i=>!this.wetAt.has(i))
  for(const i of [...this.wetAt.keys()])if(!dist.has(i))this.wetAt.delete(i)
  const first=Math.min(...fresh.map(i=>dist.get(i)))
  for(const i of fresh)this.wetAt.set(i,silent?now-1:now+.06+(dist.get(i)-first)*.075)
  this.dist=dist
  if(!silent&&fresh.length>0&&this.wetAt.size>before)this.g.fx('pipe-fill')
  if(solved&&!this.win){const last=Math.max(...[...dist.values()]);this.win={t:0,arrive:.06+(last-first)*.075+.15};this.feedback.textContent=this.tr('The spring runs all the way to the tank.','Air mata air mengalir sampai ke bak.')}
  else if(!solved)this.feedback.textContent=this.moves?this.tr('Water reaches '+dist.size+' of 48 squares.','Air sampai di '+dist.size+' dari 48 kotak.'):''
 }
 loop(now){
  if(this.closed||this.g.ui.screen!=='forestBoard'||!this.wrap.isConnected)return
  const dt=Math.min(.05,(now-this.last)/1000);this.last=now;this.t+=dt
  for(const [i,s] of Object.entries(this.spin)){s.t+=dt;if(s.t>=.13)delete this.spin[i]}
  if(this.win){const w=this.win;w.t+=dt
   if(w.t>w.arrive&&!w.poured){w.poured=true;this.g.fx('water-flow')}
   if(w.poured&&Math.random()<.6)this.splash()
   if(w.t>w.arrive+1.3&&!w.chimed){w.chimed=true;this.g.fx('puzzle')}
   if(w.t>w.arrive+2.2){this.closed=true;this.g.ui.close();this.done();return}}
  for(const q of this.motes){q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=160*dt}this.motes=this.motes.filter(q=>q.life>0)
  this.draw();requestAnimationFrame(this.loop)
 }
 splash(){const y=GY+this.p.rd*T+T/2;for(let i=0;i<2;i++)this.motes.push({x:GX+COLS*T+14+Math.random()*4,y:y-2,vx:10+Math.random()*30,vy:-30-Math.random()*40,life:.4+Math.random()*.3,max:.7,color:Math.random()<.5?WATER.lit:WATER.bubble})}
 draw(){
  const c=this.c,t=this.t,p=this.p;c.imageSmoothingEnabled=false
  if(art.complete&&art.naturalWidth)return this.drawArt(c,t,p)
  // Waterworks wall: dark planks, a timber frame around the stone squares.
  px(c,'#1b2320',0,0,W,H);for(let x=0;x<W;x+=16){px(c,'#232d29',x,0,15,H);px(c,'#2a3531',x+1,0,2,H)}
  px(c,'#130f0b',GX-6,GY-6,COLS*T+12,ROWS*T+12);px(c,'#5d4026',GX-5,GY-5,COLS*T+10,ROWS*T+10);px(c,'#83603b',GX-5,GY-5,COLS*T+10,1);px(c,'#3a2616',GX-4,GY-4,COLS*T+8,ROWS*T+8)
  for(const [x,y] of [[GX-5,GY-5],[GX+COLS*T+1,GY-5],[GX-5,GY+ROWS*T+1],[GX+COLS*T+1,GY+ROWS*T+1]]){px(c,'#20251f',x,y,4,4);px(c,'#9fa79c',x+1,y+1,2,2)}
  this.spring(c,t);this.tank(c,t)
  for(let i=0;i<COLS*ROWS;i++){
   const x=GX+(i%COLS)*T,y=GY+Math.floor(i/COLS)*T;tileBack(c,x,y)
   const s=this.spin[i],k=s?Math.min(1,s.t/.13):1,mask=rot(p.base[i],s?(this.turns[i]+3)%4:this.turns[i])
   const at=this.wetAt.get(i),wet=at===undefined||s?0:Math.max(0,(t-at)/.1)
   c.save();c.translate(x+T/2,y+T/2);if(s)c.rotate((1-(1-k)*(1-k))*Math.PI/2)
   pipe(c,mask,wet,t,i*.37);c.restore()
  }
  for(const q of this.motes){c.globalAlpha=Math.max(0,q.life/q.max);px(c,q.color,q.x,q.y,1,1)}c.globalAlpha=1
 }
 drawArt(c,t,p){
  c.drawImage(art,0,0,W,H,0,0,W,H)
  // the cistern's surface ripples; the tank fills once the spring reaches it
  const sy=GY+p.rs*T+T/2;for(let i=0;i<30;i++)px(c,(i+Math.floor(t*8))%7<2?WATER.lit:WATER.body,11+i,sy-13,1,2)
  // short pipe stubs carry the spring into the first square and the last square into the tank
  const ty=GY+p.rd*T+T/2
  for(const [x0,x1,y] of [[42,GX,sy],[GX+COLS*T,GX+COLS*T+7,ty]]){px(c,PIPE.ink,x0,y-HALF-1,x1-x0,HALF*2+2);px(c,PIPE.body,x0,y-HALF,x1-x0,HALF*2);px(c,PIPE.dark,x0,y+HALF-1,x1-x0,1);px(c,PIPE.lit,x0,y-HALF+1,x1-x0,2)}
  px(c,WATER.body,42,sy-3,GX-42,6);px(c,WATER.lit,42,sy-1,GX-42,1)
  const tx=GX+COLS*T+6,tw=W-tx-6,fill=this.win?Math.min(1,Math.max(0,(this.win.t-this.win.arrive)/1.2)):0,level=Math.round(36*fill)
  if(level>0){px(c,WATER.deep,tx+3,ty+17-level,tw-6,level);px(c,WATER.body,tx+4,ty+17-level,tw-8,level-1);px(c,WATER.lit,tx+3,ty+17-level,tw-6,1)}
  if(this.win&&this.win.t>this.win.arrive){px(c,WATER.body,GX+COLS*T,ty-3,6,6);px(c,WATER.lit,GX+COLS*T,ty-1,6,1)}
  for(let i=0;i<COLS*ROWS;i++){
   const x=GX+(i%COLS)*T,y=GY+Math.floor(i/COLS)*T,s=this.spin[i],k=s?Math.min(1,s.t/.13):1
   const mask=rot(p.base[i],s?(this.turns[i]+3)%4:this.turns[i]),at=this.wetAt.get(i),wet=at===undefined||s?0:Math.max(0,Math.min(1,(t-at)/.1))
   c.save();c.translate(x+T/2,y+T/2);if(s)c.rotate((1-(1-k)*(1-k))*Math.PI/2)
   const [dx,dy]=tileAt(mask,0);c.drawImage(art,dx,dy,T,T,-T/2,-T/2,T,T)
   // water fills the square from its joint outward
   if(wet>0){const r=Math.max(1,Math.round(T/2*wet)),[wx,wy]=tileAt(mask,1);c.drawImage(art,wx+T/2-r,wy+T/2-r,r*2,r*2,-r,-r,r*2,r*2)
    if(wet>=1)for(const d of [0,1,2,3].filter(d=>mask&(1<<d)))for(let b=0;b<2;b++){const f=(t*1.4+b*.5+i*.37)%1,rr=Math.round(4+f*5),o=b?1:-2;band(c,d,rr,rr+2,o,o+1,WATER.bubble)}}
   c.restore()
  }
  for(const q of this.motes){c.globalAlpha=Math.max(0,q.life/q.max);px(c,q.color,q.x,q.y,1,1)}c.globalAlpha=1
 }
 // The spring: a stone cistern brimming with water, its spout feeding the first square of its row.
 spring(c,t){
  const y=GY+this.p.rs*T+T/2,x=8
  px(c,'#22251f',x-1,y-17,38,36);px(c,'#6f776f',x,y-16,36,34);px(c,'#9fa79c',x,y-16,36,2);px(c,'#454c47',x,y+16,36,2)
  for(const yy of [y-6,y+5])px(c,'#555c55',x,yy,36,1)
  px(c,'#1f3b56',x+3,y-13,30,8);for(let i=0;i<30;i++)px(c,(i+Math.floor(t*8))%7<2?WATER.lit:WATER.body,x+3+i,y-13,1,2)
  px(c,PIPE.ink,x+36,y-HALF-1,GX-x-36,HALF*2+2);px(c,PIPE.body,x+36,y-HALF,GX-x-36,HALF*2);px(c,PIPE.lit,x+36,y-HALF+1,GX-x-36,2)
  px(c,WATER.body,x+36,y-3,GX-x-36,6);px(c,WATER.lit,x+36,y-1,GX-x-36,1)
  px(c,'#3a6b2a',x+2,y-18,8,2);px(c,'#5f8f3e',x+26,y-18,7,2)
 }
 // The village tank: oak staves and iron hoops; its water level rises once the spring reaches it.
 tank(c,t){
  const y=GY+this.p.rd*T+T/2,x=GX+COLS*T+6,w=W-x-6,fill=this.win?Math.min(1,Math.max(0,(this.win.t-this.win.arrive)/1.2)):0
  px(c,'#160f0a',x-1,y-24,w+2,46);px(c,'#7a5a3c',x,y-23,w,44);for(let i=2;i<w;i+=6)px(c,'#5a3f28',x+i,y-23,1,44);px(c,'#a07b52',x+1,y-23,2,44)
  const level=Math.round(36*fill);if(level>0){px(c,WATER.body,x+3,y+18-level,w-6,level);px(c,WATER.lit,x+3,y+18-level,w-6,1)}
  for(const yy of [y-17,y+14]){px(c,'#20251f',x-1,yy,w+2,3);px(c,'#9fa79c',x-1,yy,w+2,1)}
  px(c,PIPE.ink,GX+COLS*T,y-HALF-1,7,HALF*2+2);px(c,PIPE.body,GX+COLS*T,y-HALF,7,HALF*2);px(c,PIPE.lit,GX+COLS*T,y-HALF+1,7,2)
  if(this.win&&this.win.t>this.win.arrive){px(c,WATER.body,GX+COLS*T,y-3,7,6);px(c,WATER.lit,GX+COLS*T,y-1,7,1)}
 }
}
