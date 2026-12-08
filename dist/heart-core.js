// The core of the Heartwood, set in the trunk behind the Rootbound King's arena (chamber plate, socket at 690,150):
// a golden orb, a ring of bead lights round its rim, a toothed inner ring, a dark amber depth full of twinkling
// sparks, and a bright heart. Drawn in whole px; the beads and sparks move in held steps.
const R=26
let base=null
function bake(){
 if(base||typeof document==='undefined')return base
 base=document.createElement('canvas');base.width=base.height=R*2+2;const c=base.getContext('2d')
 const deep=['#1d1606','#2b220a','#3d3110','#544318','#6e5820']
 for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){const d=Math.hypot(x+.5,y+.5);if(d>R)continue
  let col
  if(d>R-1.2)col='#8a6c22';else if(d>R-4)col=d>R-2.4?'#f2dc8a':'#d8b85a'
  else if(d>R-5.2)col='#6a521a'
  else if(d>R-8.4){const a=Math.atan2(y,x),tooth=Math.floor((a+Math.PI)/(Math.PI*2)*36)%2;col=tooth?(d>R-6.8?'#e8c868':'#b89236'):'#5a4614'}
  else{const k=d/(R-8.4),i=Math.min(4,Math.floor((1-k)*5+((x*7+y*13)&3)/8));col=deep[i]}
  c.fillStyle=col;c.fillRect(x+R+1,y+R+1,1,1)}
 return base
}
const SPARKS=Array.from({length:28},(_,i)=>{const a=(i*2.399)%(Math.PI*2),r=2+((i*37)%13)*1.1;return {a,r,ph:(i*1.7)%6.28,sp:.6+((i*13)%7)/5,spin:((i%3)-1)*.18}})
// the veins of light the core sends into the wood: fixed wandering paths (whole px), each with a forked twig.
// A dim gold line always; a bright pulse runs out along each from the core and fades at the tip, one after another
const rnd=(i,k)=>{const n=Math.sin(i*127.1+k*311.7)*43758.5453;return n-Math.floor(n)}
const VEINS=Array.from({length:11},(_,k)=>{const a0=k/11*Math.PI*2+rnd(k,1)*.4,len=22+Math.round(rnd(k,2)*40),pts=[];let px=Math.cos(a0)*30,py=Math.sin(a0)*30
 for(let i=0;i<len;i++){const a=a0+Math.sin(i*.13+k)*.5;px+=Math.cos(a);py+=Math.sin(a)*1.15;const q=[Math.round(px),Math.round(py)],l=pts.at(-1);if(!l||l[0]!==q[0]||l[1]!==q[1])pts.push(q)}
 const at=Math.floor(pts.length*(.35+rnd(k,3)*.3)),side=rnd(k,4)<.5?-1:1,twig=[];let [tx,ty]=pts[at]
 for(let i=0;i<8+Math.round(rnd(k,5)*8);i++){const a=a0+side*.9+Math.sin(i*.3)*.3;tx+=Math.cos(a);ty+=Math.sin(a);twig.push([Math.round(tx),Math.round(ty)])}
 return {pts,twig,at,speed:.55+rnd(k,6)*.35,ph:rnd(k,7)}})
function veins(c,x,y,t,o){
 const rate=o.fast?1.8:o.calm?.5:1
 for(const v of VEINS){const n=v.pts.length,head=((t*v.speed*rate+v.ph)%1.6)/1.25*n
  const lit=(i)=>{const d=head-i;return d>=0&&d<7?1-d/7:0}
  for(const [j,line] of [[0,v.pts],[1,v.twig]]){for(let i=0;i<line.length;i++){const [px,py]=line[i],at=j?v.at+i:i,k=lit(at),fade=1-at/(n+8)
   c.fillStyle=`rgba(${k>.5?'255,246,208':k>0?'255,214,110':'176,124,40'},${k>0?.55+.45*k:.32*fade+.12})`;c.fillRect(x+px,y+py,1,1)
   if(k>.6){c.fillStyle=`rgba(255,200,90,${.35*k})`;c.fillRect(x+px-1,y+py,3,1);c.fillRect(x+px,y+py-1,1,3)}}}
  // the tip glints when the pulse arrives
  const [ex,ey]=v.pts[n-1];if(head>=n-1&&head<n+3){c.fillStyle='rgba(255,240,180,.8)';c.fillRect(x+ex-1,y+ey,3,1);c.fillRect(x+ex,y+ey-1,1,3)}}
}
export function drawCore(c,x,y,t,o={}){
 const b=bake();if(!b)return
 x=Math.round(x);y=Math.round(y);veins(c,x,y,t,o);const pulse=o.fast?3.2:1.4,calm=o.calm?1:0
 c.drawImage(b,x-R-1,y-R-1)
 // the bead lights round the rim, turning slowly; each brightens and fades on its own beat
 const beads=30,turn=Math.floor(t*4)/4*.12
 for(let i=0;i<beads;i++){const a=turn+i/beads*Math.PI*2,bx=Math.round(x+Math.cos(a)*(R-2.6)),by=Math.round(y+Math.sin(a)*(R-2.6)),lit=Math.sin(t*2.2+i*1.3)>-.2
  c.fillStyle=lit?'#fffbe0':'#f4e4a0';c.fillRect(bx-(lit?1:0),by-(lit?1:0),lit?2:1,lit?2:1)}
 // the sparks inside: they drift round the heart and twinkle in three sizes
 for(const s of SPARKS){const a=s.a+Math.floor(t*6)/6*s.spin,sx=Math.round(x+Math.cos(a)*s.r),sy=Math.round(y+Math.sin(a)*s.r),w=Math.sin(t*s.sp*pulse+s.ph),size=w>.75?2:w>.2?1:w>-.4?0:-1
  if(size<0)continue;c.fillStyle=size===2?'#fff6d0':'#ffe08a';c.fillRect(sx,sy,1,1)
  if(size>=1){c.fillStyle='rgba(255,236,160,.85)';c.fillRect(sx-1,sy,1,1);c.fillRect(sx+1,sy,1,1);c.fillRect(sx,sy-1,1,1);c.fillRect(sx,sy+1,1,1)}
  if(size===2){c.fillStyle='rgba(255,226,140,.55)';c.fillRect(sx-2,sy,1,1);c.fillRect(sx+2,sy,1,1);c.fillRect(sx,sy-2,1,1);c.fillRect(sx,sy+2,1,1);c.fillRect(sx-1,sy-1,1,1);c.fillRect(sx+1,sy+1,1,1)}}
 // the heart: a bright knot that swells with the pulse
 const k=.5+.5*Math.sin(t*pulse),hr=3+Math.round(k*(2+calm))
 c.fillStyle='rgba(255,214,120,.45)';c.beginPath();c.arc(x,y,hr+3,0,Math.PI*2);c.fill()
 c.fillStyle='#ffe9a8';c.beginPath();c.arc(x,y,hr+1,0,Math.PI*2);c.fill()
 c.fillStyle='#fffdf0';c.fillRect(x-hr+1,y-1,hr*2-1,3);c.fillRect(x-1,y-hr+1,3,hr*2-1)
}
