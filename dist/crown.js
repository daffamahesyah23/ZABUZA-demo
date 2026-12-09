// The Crown (Sang Mahkota), Chapter III's boss in the Throne Hall (CHAPTER_III.md §3.7, STORY_OUTLINE.md lanjutan 14).
// Wounds do not stick. In the first phase every blow Najwa lands runs out of him as light, up to the nearest of the
// three lily conduits in the hall, down its shaft and into the floor, toward 7-C ("→ 7-C"), and he is whole again.
// After Daffa's warning the second phase opens: Najwa cuts the conduits with Crescent Break (they turn any other blade)
// while he drops register seals, sends the staff's crescent along the floor and calls Lily Wardens to stand guard. With
// the last conduit cut the wounds stay. In the third phase he fights harder, and at the end he cannot die (his death
// goes through the Engine's heart too): he folds to one knee, and Najwa lands the decisive blow, which shatters his
// staff. Daffa helps only in that last phase, and only with the glancing blows his Companion is allowed (movement.js).
// The figure is a painted atlas (tools/paint_crown.py); the light, the streams and every effect are drawn here.
import {clamp} from './movement.js'
const sheet=new Image();sheet.src=new URL('./assets/bosses/crown.png',import.meta.url)
const CELL=112,AX=52,AY=104
const ROW={idle:[0,8],glide:[1,8],slash:[2,8],cast:[3,8],drain:[4,6],hurt:[5,4],kneel:[6,8],chained:[7,4],fallen:[8,4]}
// The throne's top step in the user's painting, and the three conduits on the hall floor.
export const THRONE={x:897,top:238,floor:760}
export const CONDUITS=[250,560,1010]
const GOLD=['#4a3412','#7a5a24','#b8923e','#e0bd6a','#fff0b0'],INK='#7a1410',RED='#c8302a',BRASS=['#3a2810','#6a4c1c','#9a7430','#c9a24a','#ecd08a']
const ease=k=>1-(1-clamp(k,0,1))**3
const hits=(p,x,range)=>Math.abs(x-p.x)<range&&(x-p.x)*p.face>=-14
function glow(c,x,y,r,a,rgb='255,226,150'){if(a<=0)return;const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`)
 c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
// The king's head for the dialogue portrait, cut from the atlas's first idle frame.
export function drawCrownPortrait(c,size=50){if(!sheet.complete||!sheet.naturalWidth)return;c.save();c.imageSmoothingEnabled=false
 c.fillStyle='#2a1418';c.fillRect(0,0,size,size);c.drawImage(sheet,AX-13,AY-66,26,26,0,0,size,size);c.restore()}
// Where the staff's lily blooms in every frame (from tools/paint_crown.py), from the feet, facing right.
export const STAFF_TIP={idle:[[14,-65],[14,-65],[14,-66],[14,-66],[14,-66],[14,-66],[14,-65],[14,-65]],glide:[[23,-62],[23,-63],[23,-64],[23,-63],[23,-62],[23,-63],[23,-64],[23,-63]],slash:[[13,-65],[-18,-65],[-35,-46],[-35,-31],[47,-51],[56,-21],[51,-36],[29,-60]],cast:[[13,-65],[11,-72],[7,-80],[6,-84],[6,-83],[6,-84],[6,-83],[8,-76]],drain:[[22,-64],[32,-60],[37,-56],[37,-56],[37,-56],[29,-61]],hurt:[[-5,-62],[-6,-62],[-5,-62],[-3,-62]],kneel:[[18,-59],[18,-56],[18,-53],[15,-66],[15,-66],[15,-66],[15,-66],[15,-66]]}
export function staffTip(row,f,x,y,face){const p=STAFF_TIP[row]?.[f];return p?[x+face*p[0],y+p[1]]:null}
// A thread of light from the staff to a conduit's lily: a soft white glow, a white edge, a yellow-white core, and bright
// beads that flow along it toward the lily, each with a fading tail. `a` is how far it has run out (0..1).
export function drawThread(c,sx,sy,ex,ey,a,t,{alpha=1,arc=30,pulses=3,speed=.55}={}){
 const step=1/(Math.abs(ex-sx)+Math.abs(ey-sy)+40),pt=u=>[Math.round(sx+(ex-sx)*u),Math.round(sy+(ey-sy)*u-Math.sin(Math.PI*u)*arc)]
 c.save();c.globalAlpha=alpha;c.globalCompositeOperation='lighter'
 for(let u=0;u<=a;u+=step*2){const [x,y]=pt(u);c.fillStyle='rgba(255,255,255,.035)';c.fillRect(x-4,y-4,10,10)}
 c.globalCompositeOperation='source-over'
 for(let u=0;u<=a;u+=step){const [x,y]=pt(u);c.fillStyle='rgba(255,255,255,.8)';c.fillRect(x-1,y-1,4,4)}
 for(let u=0;u<=a;u+=step){const [x,y]=pt(u);c.fillStyle=(u*70-t*30|0)%5?'#fff1b8':'#fffdf2';c.fillRect(x,y,2,2)}
 for(let i=0;i<pulses;i++){const h=(t*speed+i/pulses)%1;if(h>a)continue
  for(let k=13;k>=0;k--){const u=h-k*step*2.4;if(u<0)continue;const [x,y]=pt(u);if(k<2){c.fillStyle='#ffffff';c.fillRect(x-1,y-1,4,4)}else{c.fillStyle=`rgba(255,${246-k*3},${200-k*7},${1-k/14})`;c.fillRect(x,y,2,2)}}
  const [x,y]=pt(h),gr=c.createRadialGradient(x+1,y+1,1,x+1,y+1,9);gr.addColorStop(0,'rgba(255,255,255,.65)');gr.addColorStop(1,'rgba(255,255,255,0)');c.globalCompositeOperation='lighter';c.fillStyle=gr;c.fillRect(x-8,y-8,18,18);c.globalCompositeOperation='source-over'}
 c.restore()}
// One frame of the atlas at a foot position. `white` draws the hit flash.
let flashSheet=null
function whiteSheet(){if(flashSheet||!sheet.complete||!sheet.naturalWidth||typeof document==='undefined')return flashSheet
 const k=document.createElement('canvas');k.width=sheet.width;k.height=sheet.height;const x=k.getContext('2d');x.drawImage(sheet,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff6e0';x.fillRect(0,0,k.width,k.height);flashSheet=k;return k}
export function drawCrownFrame(c,row,frame,x,y,face,{white=false,alpha=1}={}){if(!sheet.complete||!sheet.naturalWidth)return
 const [r,n]=ROW[row],f=Math.min(n-1,Math.max(0,frame|0)),img=white?whiteSheet()||sheet:sheet
 c.save();c.globalAlpha=alpha;c.translate(Math.round(x),Math.round(y));c.scale(face<0?-1:1,1);c.imageSmoothingEnabled=false
 c.drawImage(img,f*CELL,r*CELL,CELL,CELL,-AX,-AY,CELL,CELL);c.restore()}
// a lily conduit: a marble plinth with the 7-C plate, a ringed brass column and a gold lily holding a glass stone that
// carries the light; baked once per state with a dark ink edge so it reads against the pale marble of the hall
const conduitArt={}
function bakeConduit(kind){if(conduitArt[kind])return conduitArt[kind];if(typeof document==='undefined')return null
 const W=40,H=100,k=document.createElement('canvas');k.width=W;k.height=H;const c=k.getContext('2d'),px=(col,x,y,w=1,h=1)=>{c.fillStyle=col;c.fillRect(x,y,w,h)},X=20,B=H-1
 // plinth: two marble steps, a maroon panel with the red 7-C plate
 px('#cfc6b2',X-12,B-11,24,11);px('#eee6d4',X-12,B-11,24,2);px('#a89e8a',X-12,B-1,24,1);px('#b8ae98',X+9,B-9,3,8)
 px('#dcd3c0',X-9,B-16,18,5);px('#f6f0e2',X-9,B-16,18,1);px(BRASS[3],X-10,B-12,20,1)
 px('#5a1c22',X-6,B-9,12,6);px(INK,X-4,B-8,8,4);px('#e6c0b0',X-3,B-7,1,1);px('#e6c0b0',X-1,B-7,1,2);px('#e6c0b0',X+1,B-7,2,1);px('#e6c0b0',X+1,B-6,1,1)
 if(kind==='cut'){
  // snapped low: a jagged brass stump with the inner light gone
  for(let y=B-17;y>B-40;y--){px(BRASS[1],X-3,y,7,1);px(BRASS[3],X-2,y,2,1);px(BRASS[0],X+3,y,1,1)}
  px('#1a120c',X-3,B-41,7,2);px(BRASS[4],X-3,B-41,1,1);px(BRASS[4],X+2,B-42,1,1);px('#1a120c',X-1,B-43,2,2)
 }else{
  // the column: brass, lit on the left, with a bright ring every ten pixels
  for(let y=B-17;y>B-74;y--){px(BRASS[1],X-3,y,7,1);px(BRASS[3],X-2,y,2,1);px(BRASS[4],X-2,y,1,1);px(BRASS[0],X+3,y,1,1)}
  for(let y=B-26;y>B-72;y-=11){px(BRASS[4],X-5,y,11,1);px(BRASS[2],X-5,y+1,11,1);px(BRASS[1],X-5,y+2,11,1)}
  // the lily: a band, two curled side petals, a tall centre petal, and the glass stone in its heart
  const b=B-74
  px(BRASS[2],X-7,b,15,3);px(BRASS[4],X-7,b,15,1)
  for(const s of [-1,1]){const at=(dx,dy,w=2,h=2,col=BRASS[3])=>px(col,X+s*dx-(s<0?w-1:0),b+dy,w,h)
   at(4,-3);at(6,-5);at(8,-7);at(9,-10);at(8,-12,2,2,BRASS[4]);at(6,-11,2,1,BRASS[2])
   at(3,-2,2,1,BRASS[1])}
  const half=[0,1,1,2,2,2,3,3,3,3,2,2,1]
  half.forEach((h,i)=>{const y=b-14+i;px(BRASS[3],X-h,y,h*2+1,1);px(BRASS[4],X-h,y,1,1);px(BRASS[1],X+h,y,1,1)})
  px(kind==='dim'?'#8a7a62':'#f6ecd0',X-2,b-8,5,5);px(kind==='dim'?'#6a5a48':'#fffaf0',X-1,b-8,2,2);px(kind==='dim'?'#5a4a3a':'#e0bd6a',X-2,b-4,5,1)
 }
 // the ink edge
 const d=c.getImageData(0,0,W,H),a=d.data,o=new Uint8ClampedArray(a)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(a[i+3])continue
  if([[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>{const u=x+dx,v=y+dy;return u>=0&&v>=0&&u<W&&v<H&&a[(v*W+u)*4+3]})){o[i]=36;o[i+1]=22;o[i+2]=16;o[i+3]=255}}
 c.putImageData(new ImageData(o,W,H),0,0);return conduitArt[kind]=k}
export function drawConduit(c,x,gy,t,{live=true,lit=0,ward=0,cut=0,dim=false,crack=0}={}){x=Math.round(x)
 const art=bakeConduit(live?(dim?'dim':'live'):'cut');if(art)c.drawImage(art,x-20,gy-99)
 if(live){const b=gy-74,k=.5+.2*Math.sin(t*2.3+x)
  if(!dim){glow(c,x,b-6,14+lit*14,Math.min(1,.35*k+lit*.7));if(Math.floor(t*3+x)%9===0){c.fillStyle='#ffffff';c.fillRect(x-1,b-8,1,1)}}
  // light running down the column into the floor
  if(lit>0){const y=Math.round(b+(gy-17-b)*clamp((1-lit)*1.6,0,1));c.fillStyle='#fff6d0';c.fillRect(x-1,b,3,Math.max(0,y-b));c.fillStyle='#ffffff';c.fillRect(x,b,1,Math.max(0,y-b));glow(c,x,y,12,.9)}
  // each Crescent Break leaves a crack of light down the column
  if(crack>0){c.fillStyle=Math.floor(t*8)%2?'#fffbe8':'#ffe2a0';for(let i=0;i<crack;i++){let cx=x-1+i*2,cy=b+8+i*14;for(let j=0;j<9;j++){c.fillRect(cx,cy,1,2);cy+=2;cx+=(j+i)%3===0?1:(j+i)%3===1?-1:0}}}
  if(ward>0){c.strokeStyle=`rgba(255,240,190,${ward})`;c.lineWidth=2;c.beginPath();c.ellipse(x,gy-46,13+ward*4,46,0,0,Math.PI*2);c.stroke();c.lineWidth=1}}
 else{c.fillStyle='#5a3c18';c.fillRect(x+12,gy-4,34,4);c.fillStyle=BRASS[3];c.fillRect(x+12,gy-4,34,1);c.fillStyle='#2a1a10';c.fillRect(x+12,gy-1,34,1)
  c.fillStyle='#2a1a10';c.fillRect(x+44,gy-12,12,12);c.fillStyle=BRASS[2];c.fillRect(x+45,gy-11,10,10);c.fillStyle='#6a5a48';c.fillRect(x+48,gy-9,4,4)
  if(cut>0&&Math.floor(t*14)%2){c.fillStyle='#fff0a1';c.fillRect(x-1+Math.round(Math.sin(t*31)*3),gy-44,2,2);c.fillRect(x+3,gy-42,1,1)}}
}
const names={slash:['Lily Staff','Tongkat Lili'],seals:['Register Seals','Stempel Register'],summon:['Call of the Wardens','Panggilan Penjaga'],judgment:['The Crown’s Judgment','Titah Sang Mahkota']}
export class Crown{
 constructor(g){this.g=g;this.max=1500;this.hp=this.max;this.x=THRONE.x;this.y=THRONE.top;this.face=-1;this.phase=1;this.mode='intro';this.timer=0;this.anim=0;this.turn=0;this.t=0;this.hurt=0
  this.move='slash';this.hazards=[];this.parts=[];this.streams=[];this.labels=[];this.prints=[];this.drained=0;this.poise=0;this.flash=0;this.ready=false;this.shards=[];this.cfx=[]
  this.conduits=CONDUITS.map(x=>({x,live:true,lit:0,ward:0,cut:0}))}
 get ground(){return this.g.level.ground}
 // the cutscenes' own light, aged by tick() in the fight and by cineTick() on a stage ride (forest.tick sleeps then):
 // afterimages of his glide, the dome's column on him, a ring where he lands, the sigil under the raised staff,
 // a burst on each conduit's lily as its thread arrives, and the rays of the last blow
 cineTick(dt){this.t+=dt;this.anim+=dt;this.ageFx(dt)}
 ageFx(dt){const gy=this.ground
  for(const q of [...this.parts,...this.shards]){q.age+=dt;q.vy+=(q.grav??260)*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.y>gy-1&&(q.grav??1)>0){q.y=gy-1;q.vy*=-.25;q.vx*=.6}}
  this.parts=this.parts.filter(q=>q.age<q.life);this.shards=this.shards.filter(q=>q.age<q.life)
  for(const e of this.cfx)e.age+=dt;this.cfx=this.cfx.filter(e=>e.age<e.life)}
 // one afterimage of the frame he is in, held where he was
 ghost(){const [row,f]=this.frame();this.cfx.push({kind:'ghost',row,f,x:this.x,y:this.y,face:this.face,age:0,life:.36})}
 // a few motes of his light, drifting up toward the dome
 motes(n,x,y,spread=20){for(let i=0;i<n;i++)this.parts.push({x:x+(Math.random()-.5)*spread,y:y-Math.random()*spread,vx:(Math.random()-.5)*8,vy:-14-Math.random()*22,life:1+Math.random()*.8,age:0,color:i%3?'#fff0b0':GOLD[3],s:i%4?1:2,grav:-6})}
 // the layers behind him (column, sigil, ghosts) and over him (ring, burst, rays, the cut of the blade)
 drawBack(c,t){const gy=this.ground
  for(const e of this.cfx){const k=e.age/e.life
   if(e.kind==='column'){const x=Math.round(e.follow?this.x:e.x),a=Math.min(1,e.age/.35,(e.life-e.age)/.6)*.26,gr=c.createLinearGradient(0,0,0,gy)
    gr.addColorStop(0,`rgba(255,246,214,${a})`);gr.addColorStop(.8,`rgba(255,232,170,${a*.7})`);gr.addColorStop(1,'rgba(255,232,170,0)')
    c.save();c.globalCompositeOperation='lighter';c.fillStyle=gr;c.fillRect(x-14,0,28,gy);c.fillStyle=`rgba(255,250,232,${a*.35})`;c.fillRect(x-3,0,6,gy);c.restore()
    // dust turning in the column, in held steps
    c.fillStyle=`rgba(255,248,220,${a*1.6})`;for(let i=0;i<9;i++){const s=Math.floor(t*6)/6,y=Math.round(((i*41+s*22)%gy)),xx=Math.round(x-11+((i*13+Math.floor(s*3))%22))
     c.fillRect(xx,y,1,1)}}
   if(e.kind==='sigil'){const x=Math.round(e.x),a=Math.min(1,e.age/.3,(e.life-e.age)/.4),st=Math.floor(t*12)/12,R=34
    c.save();c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,226,150,${.55*a})`;c.beginPath();c.ellipse(x,gy-1,R,5,0,0,Math.PI*2);c.stroke()
    c.strokeStyle=`rgba(255,226,150,${.3*a})`;c.beginPath();c.ellipse(x,gy-1,R-9,3,0,0,Math.PI*2);c.stroke()
    for(let i=0;i<8;i++){const ang=st*1.6+i*Math.PI/4,px=Math.round(x+Math.cos(ang)*R),py=Math.round(gy-1+Math.sin(ang)*5);c.fillStyle=Math.sin(ang)>0?`rgba(255,248,214,${a})`:`rgba(200,165,104,${a*.7})`;c.fillRect(px-1,py-1,2,2)}
    c.restore()}
   if(e.kind==='ghost')drawCrownFrame(c,e.row,e.f,e.x,e.y,e.face,{alpha:.3*(1-k)})}}
 drawFront(c,t){const gy=this.ground
  for(const e of this.cfx){const k=e.age/e.life,X=Math.round(e.x)
   if(e.kind==='ring'){// two rings out of the marble where he lands, in held steps
    for(const [d,w] of [[0,1],[.18,.6]]){const u=clamp((k-d)/(1-d),0,1);if(u<=0||u>=1)continue;const r=Math.round(8+Math.floor(u*8)*6)
     c.strokeStyle=`rgba(255,236,180,${(1-u)*w})`;c.lineWidth=u<.3?2:1;c.beginPath();c.ellipse(X,gy-1,r,Math.max(2,r/7),0,0,Math.PI*2);c.stroke()}c.lineWidth=1}
   if(e.kind==='burst'){const s=Math.floor(k*6)/6,L=Math.round(6+s*16),a=1-k
    glow(c,X,e.y,18,.7*a);c.fillStyle=`rgba(255,250,232,${a})`
    for(let i=0;i<8;i++){const ang=i*Math.PI/4,cx=Math.cos(ang),cy=Math.sin(ang);for(let j=Math.round(L*.4);j<L;j+=2)c.fillRect(Math.round(X+cx*j),Math.round(e.y+cy*j),i%2?1:2,i%2?1:2)}}
   if(e.kind==='rays'){const s=Math.floor(k*8)/8,a=1-s,L=Math.round(20+s*90)
    c.save();c.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const ang=i*Math.PI/6+.13,cx=Math.cos(ang),cy=Math.sin(ang)*.7
     c.strokeStyle=`rgba(255,240,190,${a*(i%2?.45:.8)})`;c.lineWidth=i%2?1:2;c.beginPath();c.moveTo(X+cx*L*.25,e.y+cy*L*.25);c.lineTo(X+cx*L,e.y+cy*L);c.stroke()}c.restore();c.lineWidth=1}
   if(e.kind==='cut'){// the line her blade leaves through him: white, then gold, then gone
    const a=1-k,len=Math.round(36+k*20);c.fillStyle=k<.3?'#ffffff':'#fff0a1';c.globalAlpha=a
    for(let i=-len;i<=len;i++){const x=X+i,y=Math.round(e.y-i*.55);c.fillRect(x,y,1,Math.abs(i)<len*.6?2:1)}c.globalAlpha=1}}}
 get fighting(){return ['approach','warn','attack','recover','drain','stagger'].includes(this.mode)}
 get live(){return this.conduits.filter(k=>k.live)}
 tr(en,id){return this.g.language.enabled?id:en}
 // a move's name, for a test or a caption
 moveName(){const n=names[this.move];return n?this.tr(...n):''}
 chips(x,y,n,colors,{up=90,spread=70,life=.8,grav=240,s=null}={}){for(let i=0;i<n;i++)this.parts.push({x,y,vx:(Math.random()-.5)*spread*2,vy:-up*(.3+Math.random()*.8),life:life*(.6+Math.random()*.6),age:0,color:colors[i%colors.length],s:s??(Math.random()<.35?2:1),grav})}
 begin(){this.mode='approach';this.timer=.8;this.anim=0;this.y=this.ground}
 beginMove(){const g=this.g,p=g.p
  const seq=this.phase===1?['slash','seals','slash','slash','seals']:this.phase===2?['summon','slash','seals','slash','summon','seals','slash']:['slash','judgment','seals','slash','slash','judgment','seals']
  let m=seq[this.turn++%seq.length]
  if(m==='summon'&&(g.enemies.filter(e=>e.hp>0).length>=2||!this.live.length))m='seals'
  this.move=m;this.anim=0;this.face=Math.sign(p.x-this.x)||this.face;this.combo=0
  if(m==='slash'){this.mode='chase';this.timer=2.4}
  else{this.mode='warn';this.timer=this.warnTime=m==='judgment'?1.05:m==='summon'?.85:this.phase===3?.55:.7;g.fx(m==='judgment'?'portal-hum':'rune')}
 }
 // Najwa's blow lands on him: in the first two phases it is taken from him and carried to a conduit
 wound(amount){const g=this.g;this.hurt=.14
  if(this.phase<3&&this.live.length){
   this.hp=Math.max(1,this.hp-amount)
   const k=this.live.reduce((a,b)=>Math.abs(b.x-this.x)<Math.abs(a.x-this.x)?b:a)
   this.streams.push({k,amount,t:0,from:[this.x,this.y-38]});this.drained++
   if(this.fighting&&this.mode!=='attack'){this.mode='drain';this.timer=1;this.anim=0}
   return}
  this.hp-=amount;this.poise+=amount
  if(this.hp<=1){this.hp=1;this.yieldTo();return}
  if(this.phase===3&&!this.mustered&&this.hp<=this.max*.5){this.mustered=true;this.mode='turn';this.anim=0;this.hazards=[];this.streams=[];for(const e of g.enemies)e.hp=0;g.forest.capital.crownMuster?.();return}
  if(this.poise>=130&&this.mode!=='attack'){this.poise=0;this.mode='stagger';this.timer=1.4;this.anim=0;this.hazards=this.hazards.filter(h=>h.age>=0&&h.kind!=='stamp');g.fx('heavy');g.shake=.25}
 }
 // At the end he cannot die: he folds to one knee and waits for the last blow.
 yieldTo(){const g=this.g;this.mode='yield';this.anim=0;this.timer=0;this.ready=false;this.hazards=[];this.streams=[];g.shake=.45;g.freeze=.2;g.fx('boss')
  for(const e of g.enemies)if(e.hp>0){e.hp=0;this.chips(e.x,e.y-14,10,['#e8e4d8','#c9a24a','#fff0b0'],{up:100})}
  g.forest.capital.crownYield?.()}
 decisive(){const g=this.g;this.mode='fallen';this.anim=0;this.ready=false;this.flash=1;g.freeze=.32;g.shake=.6;g.fx('binding-break');g.fx('portal-flash');g.impact?.(this.x,this.y-40)
  this.cfx.push({kind:'cut',x:this.x,y:this.y-34,age:0,life:.5},{kind:'rays',x:this.x,y:this.y-36,age:0,life:1.1},{kind:'ring',x:this.x,age:0,life:1},{kind:'column',x:this.x,age:0,life:3.2})
  // the lily-staff shatters into gold
  const sx=this.x+this.face*13
  for(let i=0;i<34;i++)this.shards.push({x:sx,y:this.y-30-Math.random()*36,vx:(Math.random()-.5)*160,vy:-60-Math.random()*120,life:1+Math.random()*.9,age:0,c:i%3?GOLD[3]:i%2?GOLD[4]:RED,s:i%4?2:3})
  g.forest.capital.crownFallen?.()}
 tick(dt){const g=this.g,p=g.p,gy=this.ground,talking=g.cine.running||g.ui.screen
  this.t+=dt;this.anim+=dt;this.hurt=Math.max(0,this.hurt-dt);this.flash=Math.max(0,this.flash-dt*1.6)
  this.ageFx(dt)
  // after the last blow his light leaves him, mote by mote, up toward the dome
  if(this.mode==='fallen'&&this.anim<2.6&&Math.random()<dt*24)this.motes(1,this.x,this.y-30,26)
  for(const k of this.conduits){k.lit=Math.max(0,k.lit-dt*1.6);k.ward=Math.max(0,k.ward-dt*2);k.cut=Math.max(0,k.cut-dt)}
  for(const l of this.labels)l.t+=dt;this.labels=this.labels.filter(l=>l.t<1.6)
  for(const pr of this.prints)pr.t+=dt;this.prints=this.prints.filter(pr=>pr.t<2.4)
  // the light of each taken wound: out of his chest to the conduit's lily, down the shaft, into the floor
  for(const s of this.streams){s.t+=dt
   if(s.t>=.7&&!s.down){s.down=true;s.k.lit=1;g.fx('rune')}
   if(s.t>=1.3&&!s.gone){s.gone=true;this.labels.push({x:s.k.x,y:gy-14,t:0,text:'→ 7-C'});this.chips(s.k.x,gy-4,8,['#fff0a1',GOLD[3],RED],{up:60,spread:40,life:.5});this.hp=Math.min(this.max,this.hp+s.amount);g.fx('heal')}}
  this.streams=this.streams.filter(s=>s.t<1.45)
  if(talking||['intro','descend','turn','fallen','chained','gone'].includes(this.mode))return
  if(this.mode==='yield'){this.face=Math.sign(p.x-this.x)||this.face;if(this.anim>=1.3)this.ready=true
   if(this.ready&&p.striking&&hits(p,this.x,p.action==='heavy'?74:52)&&Math.abs(this.y-p.y)<60)this.decisive();return}
  this.timer-=dt
  const speed=this.phase===1?62:this.phase===2?74:88
  if(this.mode==='approach'){const dx=p.x-this.x;this.face=Math.sign(dx)||this.face
   if(Math.abs(dx)>110){this.x+=Math.sign(dx)*Math.min(Math.abs(dx)-110,speed*dt);this.gliding=true}else this.gliding=false
   if(this.timer<=0)this.beginMove()}
  else if(this.mode==='chase'){const dx=p.x-this.x;this.face=Math.sign(dx)||this.face;this.gliding=true
   if(Math.abs(dx)>62)this.x+=Math.sign(dx)*speed*1.25*dt
   if(Math.abs(dx)<=66||this.timer<=0){this.mode='warn';this.timer=this.warnTime=this.phase===3?(this.combo?.3:.45):.58;this.anim=0;this.gliding=false;g.fx('whoosh')}}
  else if(this.mode==='warn'&&this.timer<=0)this.strike()
  else if(this.mode==='attack'&&this.timer<=0){
   if(this.move==='slash'&&this.phase===3&&!this.combo){this.combo=1;this.mode='warn';this.timer=this.warnTime=.3;this.anim=0;this.face=Math.sign(p.x-this.x)||this.face;return}
   this.mode='recover';this.timer=this.phase===3?.9:1.3;this.anim=0}
  else if(this.mode==='recover'&&this.timer<=0){this.mode='approach';this.timer=this.phase===1?1.4:this.phase===2?1:.75;this.anim=0}
  else if(this.mode==='drain'&&this.timer<=0){this.mode='approach';this.timer=.5;this.anim=0}
  else if(this.mode==='stagger'&&this.timer<=0){this.mode='approach';this.timer=.6;this.anim=0}
  this.x=clamp(this.x,40,g.level.width-40)
  this.hazardTick(dt)
  if(!g.ui.screen)this.struck()
  // after three wounds have run to 7-C, Daffa calls out and the second phase begins
  if(this.phase===1&&this.drained>=3&&!this.streams.length&&this.mode!=='attack'){this.mode='turn';this.hazards=[];g.forest.capital.crownTurn?.(2)}
 }
 strike(){const g=this.g,p=g.p,gy=this.ground;this.mode='attack';this.anim=0
  if(this.move==='slash'){this.timer=.34;g.fx('slash');g.shake=.12
   const at=this.x+this.face*34;if(Math.abs(p.x-at)<42&&this.y-p.y<34)g.damage(10,this.face)
   if(this.phase>=2)this.hazards.push({kind:'wave',x:this.x+this.face*40,v:this.face*(this.phase===3?240:205),age:0,life:1.7})
   this.chips(at,gy-3,6,['#fff0a1',GOLD[3]],{up:70,spread:50,life:.4})}
  else if(this.move==='seals'){this.timer=.5;const n=this.phase===1?3:this.phase===2?4:5
   for(let i=0;i<n;i++){const x=clamp(p.x+(i-(n-1)/2)*50+(i%2?12:-12),24,g.level.width-24);this.hazards.push({kind:'stamp',x,age:-(1+i*.16),life:.2})}g.fx('rune')}
  else if(this.move==='summon'){this.timer=.6;g.fx('portal-flash')
   const spots=this.live.map(k=>k.x+(k.x<this.x?38:-38)).slice(0,2);if(spots.length===1)spots.push(spots[0]+40)
   for(const x of spots)this.hazards.push({kind:'rise',x:clamp(x,40,g.level.width-40),age:0,life:.9})}
  else if(this.move==='judgment'){this.timer=.7;g.shake=.5;g.freeze=.06;g.fx('slam');g.fx('rumble')
   for(const v of [-1,1])this.hazards.push({kind:'wave',x:this.x+v*18,v:v*230,age:0,life:2,big:true})
   for(let i=0;i<3;i++)this.hazards.push({kind:'stamp',x:clamp(p.x+(i-1)*64,24,g.level.width-24),age:-(.8+i*.2),life:.2})
   this.chips(this.x,gy-4,16,['#fff0a1',GOLD[3],GOLD[2]],{up:140,spread:120})}
 }
 hazardTick(dt){const g=this.g,p=g.p,gy=this.ground
  for(const h of this.hazards){const was=h.age;h.age+=dt
   if(h.kind==='stamp'){if(was<0&&h.age>=0){g.fx('thud');g.shake=Math.max(g.shake||0,.12);this.prints.push({x:h.x,t:0});this.chips(h.x,gy-3,14,[RED,'#7a1410','#e6c0b0'],{up:90,spread:60,life:.5})
     if(Math.abs(p.x-h.x)<17&&gy-p.y<40)g.damage(9,Math.sign(p.x-h.x)||1)}continue}
   if(h.kind==='rise'){if(was<.45&&h.age>=.45){g.fx('clang');g.enemies.push({kind:'warden',id:'palaceThrone.summon',x:h.x,home:h.x,y:gy,hp:150,max:150,state:'idle',timer:.6,face:Math.sign(p.x-h.x)||-1,flash:0,cycle:0,glide:1.1,shield:true});this.chips(h.x,gy-20,14,['#fff0a1',GOLD[3],'#e8e4d8'],{up:120,spread:60})}continue}
   if(h.kind==='wave'){if(h.hit)continue;h.x+=h.v*dt;if(Math.random()<dt*30)this.chips(h.x,gy-2,1,[GOLD[3],'#fff0a1'],{up:40,spread:15,life:.3})
    if(Math.abs(h.x-p.x)<(h.big?12:10)&&gy-p.y<(h.big?18:14)){g.damage(h.big?9:7,Math.sign(h.v));h.hit=true}}
  }
  this.hazards=this.hazards.filter(h=>h.age<h.life&&h.x>0&&h.x<g.level.width)
 }
 // Najwa's blade: on him, and on the conduits
 struck(){const g=this.g,p=g.p;if(!p.striking)return
  const heavy=p.action==='heavy',rush=p.action==='rush',power=(heavy?35.2:rush?28.8:16)*(g.s.equipped==='Ancient Iron Sword'?1.25:1)
  for(const [i,k] of this.conduits.entries()){if(!k.live||p.hit.has('conduit'+i)||!hits(p,k.x,heavy?70:44))continue;p.hit.add('conduit'+i)
   if(heavy&&this.phase===2&&(k.hits=(k.hits||0)+1)<3){k.ward=1;k.crack=k.hits;g.fx('stone-hit');g.fx('clang');g.shake=.15;g.impact?.(k.x,this.ground-40);this.chips(k.x,this.ground-50,10,['#fff0a1',GOLD[3],BRASS[2]],{up:110,spread:70});this.labels.push({x:k.x,y:this.ground-16,t:0,text:k.hits+' / 3',cut:true});g.forest.capital.conduitCrack?.(k.hits)}
   else if(heavy&&this.phase===2){k.live=false;k.cut=1.6;this.labels=this.labels.filter(l=>l.x!==k.x);g.fx('binding-break');g.fx('root-split');g.shake=.3;g.freeze=.1;g.impact?.(k.x,this.ground-40)
    this.chips(k.x,this.ground-60,22,['#fff0a1',GOLD[3],'#e8e4d8',BRASS[2]],{up:160,spread:100});this.labels.push({x:k.x,y:this.ground-16,t:0,text:'7-C ✕',cut:true})
    if(!this.live.length){this.mode='turn';this.hazards=[];this.streams=[];for(const e of g.enemies)if(e.hp>0){e.hp=0;this.chips(e.x,e.y-14,10,['#e8e4d8','#c9a24a'],{up:100})}g.forest.capital.crownTurn?.(3)}}
   else{k.ward=1;g.fx('clang');this.chips(k.x,this.ground-40,4,['#fff2c0','#c8a568'],{up:80,spread:60,life:.3});g.forest.capital.conduitHint?.(this.phase)}
  }
  if(!this.fighting||p.hit.has('crown')||!hits(p,this.x,heavy?74:rush?52:46)||Math.abs(this.y-p.y)>60)return
  p.hit.add('crown');g.impact?.(this.x,this.y-40);g.fx('stone-hit');this.chips(this.x,this.y-40,5,['#fff0a1',GOLD[3],'#8a3036'],{up:80,spread:60,life:.4})
  this.wound(power)
 }
 frame(){const m=this.mode,a=this.anim
  if(m==='chained')return ['chained',Math.floor(this.t*2.5)%4]
  if(m==='fallen')return a<.3?['kneel',7]:['fallen',Math.floor(this.t*2.5)%4]
  if(m==='yield')return ['kneel',Math.min(7,Math.floor(a/1.2*8))]
  if(m==='intro'||m==='turn')return this.turnPose||['idle',Math.floor(this.t*7)%8]
  if(m==='descend'||(this.gliding&&(m==='approach'||m==='chase')))return ['glide',Math.floor(this.t*10)%8]
  if(this.hurt>0&&this.phase===3&&m!=='attack')return ['hurt',Math.min(3,Math.floor((.14-this.hurt)/.035))]
  if(m==='stagger')return ['hurt',a<.5?Math.floor(a*6)%4:3]
  if(m==='drain')return ['drain',a<.4?Math.floor(a/.4*3):a<.8?3+(Math.floor(a*8)%2):5]
  const cast=this.move!=='slash'
  if(m==='warn')return cast?['cast',Math.min(3,Math.floor(a/this.warnTime*4))]:['slash',Math.min(3,Math.floor(a/this.warnTime*4))]
  if(m==='attack')return cast?['cast',4+Math.min(2,Math.floor(a*6))]:['slash',a<.08?4:5]
  if(m==='recover')return cast?['cast',7]:['slash',a<.25?6:7]
  return ['idle',Math.floor(this.t*7)%8]}
 draw(c,t){const g=this.g,gy=this.ground
  for(const pr of this.prints){const k=1-pr.t/2.4;c.fillStyle=`rgba(150,24,20,${.6*k})`;c.beginPath();c.ellipse(Math.round(pr.x),gy-1,15,3,0,0,Math.PI*2);c.fill();c.fillStyle=`rgba(230,192,176,${.5*k})`;c.fillRect(Math.round(pr.x)-2,gy-2,4,1)}
  for(const [i,k] of this.conduits.entries())drawConduit(c,k.x,gy,t+i,{live:k.live,lit:k.lit,ward:k.ward,cut:k.cut,crack:k.crack||0})
  if(this.phase===2&&['approach','chase','warn','attack','recover','drain'].includes(this.mode))for(const k of this.live){const a=.18+.14*Math.sin(t*5+k.x);glow(c,k.x,gy-70,22,a,'255,120,90')}
  this.drawBack(c,t)
  if(this.mode==='gone')return
  // his aura: a gold radiance behind him while he is whole, ragged and reddening once the wounds stay
  const [row,f]=this.frame()
  if(!['chained','fallen'].includes(this.mode)){const a=this.phase<3?.22+.06*Math.sin(t*2):.16+.1*Math.abs(Math.sin(t*7));glow(c,this.x,this.y-34,44,a,this.phase<3?'255,226,150':'255,150,110')}
  // falling ash off him in the third phase: his years have nowhere to go now
  if(this.phase===3&&this.fighting&&Math.random()<.4)this.parts.push({x:this.x+(Math.random()-.5)*24,y:this.y-30-Math.random()*20,vx:(Math.random()-.5)*10,vy:-8,life:1.2,age:0,color:Math.random()<.5?'#6a6058':'#4a443c',s:1,grav:20})
  drawCrownFrame(c,row,f,this.x,this.y,this.face,{white:this.hurt>0&&Math.floor(this.hurt*40)%2===0})
  if(this.phase<3&&this.hurt>0)drawCrownFrame(c,row,f,this.x,this.y,this.face,{white:true,alpha:.4})
  // while he is whole he is bound to every live conduit by a thread that never stops flowing toward the lily
  if(this.phase<3&&['approach','chase','warn','attack','recover','drain','stagger'].includes(this.mode)){const tip=staffTip(row,f,this.x,this.y,this.face);if(tip)for(const [i,k] of this.conduits.entries())if(k.live)drawThread(c,tip[0],tip[1],k.x,gy-82,1,t+i*.37,{alpha:.55,arc:24,pulses:2})}
  // the streams: a bright head, a trail of gold, arcing from his chest over to the lily
  for(const s of this.streams){const k=clamp(s.t/.7,0,1),[x0,y0]=s.from,x1=s.k.x,y1=gy-82,at=u=>[x0+(x1-x0)*u,y0+(y1-y0)*u-Math.sin(Math.PI*u)*48]
   // the trail it leaves, fading, then the bright head: ink underneath so it reads on the marble
   for(let j=22;j>=0;j--){const u=k-j*.022;if(u<0)continue;const [x,y]=at(u),r=j<2?2:j<8?1:0;c.fillStyle='#3a1a10';c.fillRect(Math.round(x)-r-1,Math.round(y)-r-1,r*2+3,r*2+3)}
   for(let j=22;j>=0;j--){const u=k-j*.022;if(u<0)continue;const [x,y]=at(u),r=j<2?2:j<8?1:0;c.fillStyle=j<2?'#ffffff':j<6?'#fff0a1':j<14?GOLD[3]:GOLD[2];c.fillRect(Math.round(x)-r,Math.round(y)-r,r*2+1,r*2+1)}
   if(k<1){const [x,y]=at(k);glow(c,x,y,16,.8)}else glow(c,x1,y1,14,.6*(1-(s.t-.7)/.7))}
  for(const q of this.parts){c.globalAlpha=Math.min(1,(q.life-q.age)*2);c.fillStyle=q.color;c.fillRect(Math.round(q.x),Math.round(q.y),q.s,q.s)}c.globalAlpha=1
 }
 // drawn over the actors: the register seals, the waves, the "→ 7-C" marks, the shards and the last prompt
 front(c,t){const g=this.g,gy=this.ground
  this.drawFront(c,t)
  for(const h of this.hazards){const X=Math.round(h.x)
   if(h.kind==='stamp'&&h.age<0){const k=clamp(1+h.age,0,1),w=Math.round(10+8*k),blink=h.age>-.3&&Math.floor(t*16)%2
    // the mark where it will land: a red ring of the register, corner brackets closing in, a pale column above
    c.fillStyle=`rgba(200,48,42,${.22+.35*k})`;c.beginPath();c.ellipse(X,gy-2,w,4,0,0,Math.PI*2);c.fill()
    c.strokeStyle=blink?'#fff0c0':'#a81c18';c.lineWidth=2;c.beginPath();c.ellipse(X,gy-2,w+3,5,0,0,Math.PI*2);c.stroke();c.lineWidth=1
    c.fillStyle=blink?'#fff0c0':'#a81c18';for(const s of [-1,1]){c.fillRect(X+s*(w+5)-(s>0?2:0),gy-12,2,9);c.fillRect(X+s*(w+5)-(s>0?6:0),gy-12,6,2)}
    c.fillStyle=`rgba(255,226,200,${.12+.18*k})`;c.fillRect(X-3,gy-120,6,116)
    // the seal itself, dropping from high above, its lily face toward the floor
    const y=Math.round(gy-10-170*(1-k)**2)
    if(h.age>-.6){c.fillStyle='#2a0608';c.fillRect(X-15,y-5,30,9);c.fillStyle=RED;c.fillRect(X-14,y-4,28,6);c.fillStyle='#ff7a5a';c.fillRect(X-14,y-4,28,1);c.fillStyle='#7a1410';c.fillRect(X-14,y+1,28,1)
     c.fillStyle='#2a1a10';c.fillRect(X-4,y-15,8,11);c.fillStyle=GOLD[3];c.fillRect(X-3,y-14,6,10);c.fillStyle=GOLD[4];c.fillRect(X-3,y-14,1,10);c.fillStyle=GOLD[2];c.fillRect(X-6,y-16,12,3)}}
   if(h.kind==='rise'){const k=h.age/h.life;c.fillStyle=`rgba(255,240,190,${.5*(1-k)})`;c.fillRect(X-6,gy-60*k-20,12,60*k+20);c.strokeStyle=`rgba(255,226,150,${1-k})`;c.beginPath();c.ellipse(X,gy-2,10+k*14,3+k,0,0,Math.PI*2);c.stroke()}
   if(h.kind==='wave'&&!h.hit){const H=h.big?18:13,s=Math.sign(h.v)
    for(let y=0;y<H;y++){const w=Math.round(Math.sin(y/H*Math.PI)*5);c.fillStyle=y<2?'#ffffff':y<5?'#fff0a1':GOLD[3];c.fillRect(X-s*w,gy-1-y,2,1);c.fillStyle='rgba(255,226,150,.35)';c.fillRect(X-s*(w+3),gy-1-y,3,1)}
    glow(c,X,gy-H/2,14,.45)}}
  for(const q of this.shards){c.globalAlpha=Math.min(1,(q.life-q.age)*2);c.fillStyle=q.c;c.fillRect(Math.round(q.x),Math.round(q.y),q.s,q.s)}c.globalAlpha=1
  c.textAlign='center';c.font='10px Pixel'
  for(const l of this.labels){const k=l.t/1.6,y=Math.round(l.y-22*ease(Math.min(1,k*2))),w=l.cut?40:38
   c.globalAlpha=Math.min(1,(1-k)*3);c.fillStyle='#191c1b';c.fillRect(Math.round(l.x-w/2),y-10,w,14);c.fillStyle=l.cut?'#e0bd6a':'#c8302a';c.fillRect(Math.round(l.x-w/2),y-10,w,1);c.fillRect(Math.round(l.x-w/2),y+3,w,1)
   c.fillStyle=l.cut?'#fff0c0':'#ff8a6a';c.fillText(l.text,l.x,y+1)}c.globalAlpha=1
  if(this.mode==='yield'&&this.ready){const k=.6+.4*Math.sin(t*9),x=Math.round(this.x),y=Math.round(this.y-74)
   c.strokeStyle=`rgba(255,240,190,${k})`;c.beginPath();c.arc(x,this.y-30,26+Math.sin(t*6)*2,0,Math.PI*2);c.stroke()
   c.fillStyle='#191c1b';c.fillRect(x-9,y-8,18,13);c.fillStyle='#c8a568';c.fillRect(x-9,y-8,18,1);c.fillRect(x-9,y+4,18,1);c.fillStyle='#eee2c6';c.font='10px Pixel';c.fillText('J',x,y+2)}
 }
}
