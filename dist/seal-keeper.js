// The Seal Keeper (Penjaga Segel), the Second Seal's guardian (the user's 2026-12-09 revision: "Seal 2: a robot guardian
// boss instead of a puzzle"; its look follows the user's reference of a horned knight with a greatsword, a kite shield
// with a burning core and seams of light, recoloured to the kingdom's white, gold and maroon). An automaton Empu Sangga
// forged into the Engine's heart, kneeling before the round stone door on its planted sword until someone walks down to
// it. It does not serve the Crown: the palace has never got past it. It tests whoever comes. Its plate turns an ordinary
// cut (Crescent Break cracks it; Dawn Rush bites), and after every sword slam it vents: the chest opens on the open hand
// inside, and every blow lands there. At half strength its visor and its seams burn red and it sweeps the floor with its
// lamp. Beaten, it kneels, speaks the smith's one word, and steps aside.
// The figure is drawn here (no atlas) by the pixelcore method below, with an ink edge, so every pose is computed.
import {clamp} from './movement.js'
const GOLD=['#2a1c0a','#5a4218','#8a6a2a','#c9a24a','#e8c870','#fff0b0'],WHITE=['#4a4438','#8e8676','#bdb5a2','#ddd6c4','#f4efe2','#fffdf6']
const RED=['#2a080c','#5a141c','#86202a','#b03838'],JOINT=['#141216','#26222a','#3a3640'],INK=[18,12,8]
const ease=k=>1-(1-clamp(k,0,1))**3
const mix=(a,b,k)=>a+(b-a)*k
function glow(c,x,y,r,a,rgb='255,226,150'){if(a<=0)return;const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`)
 c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
// Poses, facing right, from the feet: body drop `by`, lean `bx`, head nod `hy`; the shield arm `f` and the sword arm
// `b` are [elbow, fist] from their shoulders; `sw` is the blade's angle (degrees, y down); `kneel` folds the legs.
const P={
 idle:{bx:0,by:0,hy:0,sw:128,f:[[4,13],[8,24]],b:[[-4,13],[-2,26]]},
 step:{bx:1,by:1,hy:0,sw:132,f:[[5,12],[9,23]],b:[[-5,12],[-6,25]]},
 wind:{bx:-3,by:2,hy:1,sw:146,f:[[-2,10],[-3,19]],b:[[-6,12],[-10,22]]},
 punch:{bx:6,by:1,hy:0,sw:110,f:[[14,4],[26,5]],b:[[-6,12],[-8,24]]},
 raise:{bx:0,by:-2,hy:-1,sw:-96,f:[[6,8],[10,18]],b:[[3,-14],[0,-29]]},
 slam:{bx:4,by:9,hy:2,sw:42,f:[[8,14],[11,25]],b:[[14,10],[24,28]]},
 toss:{bx:-2,by:2,hy:0,sw:-160,f:[[5,12],[9,23]],b:[[-10,0],[-18,-10]]},
 throw:{bx:5,by:0,hy:-1,sw:2,f:[[5,12],[8,22]],b:[[14,-2],[29,-3]]},
 vent:{bx:-2,by:5,hy:2,sw:118,f:[[7,14],[9,27]],b:[[-6,13],[-6,26]]},
 gaze:{bx:-1,by:3,hy:-2,sw:128,f:[[9,3],[15,8]],b:[[-6,12],[-8,24]]},
 stagger:{bx:-6,by:3,hy:-2,sw:-170,f:[[8,-4],[14,-11]],b:[[-12,2],[-20,-4]]},
 kneel:{bx:2,by:19,hy:4,sw:90,f:[[2,13],[0,23]],b:[[10,10],[16,19]],kneel:1},
 dormant:{bx:2,by:19,hy:6,sw:90,f:[[2,13],[0,23]],b:[[10,10],[16,19]],kneel:1}}
function blend(a,b,k){const arm=(x,y)=>x.map((p,i)=>[mix(p[0],y[i][0],k),mix(p[1],y[i][1],k)])
 return {bx:mix(a.bx,b.bx,k),by:mix(a.by,b.by,k),hy:mix(a.hy,b.hy,k),sw:mix(a.sw,b.sw,k),f:arm(a.f,b.f),b:arm(a.b,b.b),kneel:mix(a.kneel||0,b.kneel||0,k)}}
// the offscreen the figure is painted on, facing right, feet at (OX,OY)
const W=190,H=156,OX=84,OY=148
let art=null,ctx=null,white=null
function surface(){if(art||typeof document==='undefined')return art;art=document.createElement('canvas');art.width=W;art.height=H;ctx=art.getContext('2d',{willReadFrequently:true});white=document.createElement('canvas');white.width=W;white.height=H;return art}
// ---- The painter, by the pixelcore method: every part is a shape, a form (the normal of each px) and a material ramp;
// the light is computed (a key from the upper left, plus the light of the shield's core, the blade and the open chest
// landing on the plate nearby) and snapped to the ramp's steps; the seams, the blade and the core are emitters; every
// flicker moves in held steps. The look follows the user's reference (a horned great helm, spiked pauldrons, seams of
// light, a crackling greatsword held low, a tall kite shield with a turning core, a flame round the feet), redrawn in
// the kingdom's white plate, gold and maroon.
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)],ramp=a=>a.map(hex)
const PLATE=ramp(['#1a1822','#36323f','#5e5966','#8f8a95','#bdb8bb','#e2ded5','#fbf8ee']),AU=ramp(['#2a1a08','#5a3e14','#8a6424','#c09440','#e6c46c','#fff0b4'])
const MAROON=ramp(['#1e060a','#3e0e14','#64161e','#8c222a','#b4383a']),SUIT=ramp(['#0c0a0e','#18141c','#262030','#363044'])
const KEY=(()=>{const v=[-.5,-.66,.56],m=Math.hypot(...v);return v.map(x=>x/m)})()
const norm=(a,b,c)=>{const m=Math.hypot(a,b,c)||1;return [a/m,b/m,c/m]}
const hash=(a,b)=>{let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0}
let img=null,buf=null,EM=[],last={}
function put(x,y,c,a=1){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=W||y>=H||a<=0)return;const i=(y*W+x)*4
 if(a>=1||!buf[i+3]){buf[i]=c[0];buf[i+1]=c[1];buf[i+2]=c[2];buf[i+3]=a>=1?255:Math.max(buf[i+3],Math.round(255*a));return}
 buf[i]+=(c[0]-buf[i])*a;buf[i+1]+=(c[1]-buf[i+1])*a;buf[i+2]+=(c[2]-buf[i+2])*a}
// the step of the ramp a px lands on: the key, a little ambient, and the emitters nearby where the px faces them
function lvl(R,n,x,y,bias){let l=Math.max(0,n[0]*KEY[0]+n[1]*KEY[1]+n[2]*KEY[2])*.82+.16+bias
 for(const e of EM){const dx=e.x-x,dy=e.y-y,d=Math.hypot(dx,dy);if(d<e.r&&d>.5)l+=e.k*(1-d/e.r)*Math.max(0,(n[0]*dx+n[1]*dy)/d+.3)}
 return clamp(Math.floor(l*R.length),0,R.length-1)}
// one surface: every px inside the shape gets its lit step; its own border drops a step, so plates read apart
function D([fn,box],R,{edge=1,bias=0}={}){let [x0,y0,x1,y1]=box.map(Math.round);x0=Math.max(0,x0);y0=Math.max(0,y0);x1=Math.min(W-1,x1);y1=Math.min(H-1,y1);if(x1<x0||y1<y0)return
 const w=x1-x0+1,h=y1-y0+1,m=new Int8Array(w*h).fill(-1)
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const n=fn(x+.5,y+.5);if(n)m[(y-y0)*w+x-x0]=lvl(R,n,x,y,bias)}
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){let k=m[j*w+i];if(k<0)continue
  if(edge&&(i===0||j===0||i===w-1||j===h-1||m[j*w+i-1]<0||m[j*w+i+1]<0||m[(j-1)*w+i]<0||m[(j+1)*w+i]<0))k=Math.max(0,k-edge)
  put(x0+i,y0+j,R[k])}}
// shapes, each with its form: a capsule (a limb, round across), a dome, a polygon with a given normal field
const cap=(ax,ay,bx,by,r)=>[(x,y)=>{const vx=bx-ax,vy=by-ay,L=vx*vx+vy*vy||1,t=clamp(((x-ax)*vx+(y-ay)*vy)/L,0,1),px=x-(ax+vx*t),py=y-(ay+vy*t),d=Math.hypot(px,py);if(d>r)return null;const s=d/r;return [px/r,py/r,Math.sqrt(1-s*s)]},[Math.min(ax,bx)-r-1,Math.min(ay,by)-r-1,Math.max(ax,bx)+r+1,Math.max(ay,by)+r+1]]
const dome=(cx,cy,rx,ry,cut)=>[(x,y)=>{const nx=(x-cx)/rx,ny=(y-cy)/ry,q=nx*nx+ny*ny;if(q>1||(cut&&!cut(x,y)))return null;return [nx*.9,ny*.9,Math.sqrt(1-q*.81)]},[cx-rx-1,cy-ry-1,cx+rx+1,cy+ry+1]]
function inPoly(P,x,y){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
const poly=(P,nf)=>[(x,y)=>inPoly(P,x,y)?nf(x,y):null,[Math.min(...P.map(p=>p[0]))-1,Math.min(...P.map(p=>p[1]))-1,Math.max(...P.map(p=>p[0]))+1,Math.max(...P.map(p=>p[1]))+1]]
const barrel=(cx,rx,cy,ry,tilt=0)=>(x,y)=>{const nx=clamp((x-cx)/rx,-.95,.95);return norm(nx,clamp((y-cy)/ry,-1,1)*.45+tilt,Math.sqrt(Math.max(.05,1-nx*nx)))}
const flat=(a,b,c)=>{const n=norm(a,b,c);return ()=>n}
// a seam of light: a polyline of emitting px
// cut into the plate: a dark groove under it, the light in it
function seamLine(pts,col,a=1){for(let s=0;s<pts.length-1;s++){const [ax,ay]=pts[s],[bx,by]=pts[s+1],n=Math.max(1,Math.ceil(Math.max(Math.abs(bx-ax),Math.abs(by-ay))));for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n,y=ay+(by-ay)*i/n;put(x+1,y+1,PLATE[1],.8);put(x,y,col,a)}}}
// a horn or spike: a chain of capsules thinning along a curve
function horn(x0,y0,x1,y1,bend,r0,R,bias){const n=7;let px=x0,py=y0;for(let i=1;i<=n;i++){const k=i/n,x=x0+(x1-x0)*k+bend*Math.sin(Math.PI*k),y=y0+(y1-y0)*k;D(cap(px,py,x,y,Math.max(.6,r0*(1-k*.8))),R,{edge:0,bias});px=x;py=y}}
// a leg: an under-suit thigh, the cuisse, a gold knee, the greave with its seam, the sabaton with a gold toe
function leg(hx,hy,fx,fy,front,kneel,seam,a){const Lg=21,dx=fx-hx,dy=fy-hy,d=Math.hypot(dx,dy)||1,out=Math.sqrt(Math.max(0,Lg*Lg-(d/2)**2)),b=front?0:-.16
 let kx=(hx+fx)/2+Math.abs(out*(dy/d))*.55,ky=(hy+fy)/2-out*(dx/d)*.2
 if(kneel>0){const kk=front?[hx+14,fy-3]:[hx+2,hy+17];kx=mix(kx,kk[0],kneel);ky=mix(ky,kk[1],kneel);if(front)fx=mix(fx,hx-4,kneel)}
 D(cap(hx,hy,kx,ky,5.4),SUIT,{bias:b});D(cap(hx,hy+1,kx,ky-1,4.4),PLATE,{bias:b});D(cap(kx,ky+1,fx,fy-5,5),PLATE,{bias:b})
 D(dome(kx,ky,4.2,3.6),AU,{bias:b});horn(kx+2,ky-1,kx+6,ky-4,0,1.2,AU,b)
 D(poly([[fx-6,fy-7],[fx+5,fy-7],[fx+11,fy-2],[fx+11,fy],[fx-7,fy]],flat(0,-.7,.7)),PLATE,{bias:b});D(poly([[fx+5,fy-6],[fx+11,fy-2],[fx+11,fy],[fx+5,fy]],flat(.3,-.5,.8)),AU,{bias:b})
 seamLine([[kx+2,ky+4],[mix(kx,fx,.55)+2,mix(ky,fy,.55)],[fx+1,fy-8]],seam,front?a:a*.55);seamLine([[hx+1,hy+3],[mix(hx,kx,.7)+1,mix(hy,ky,.7)]],seam,(front?a:a*.55)*.8)}
function arm(s,p,back,seam,a){const [e,f]=p,ex=s[0]+e[0],ey=s[1]+e[1],fx=s[0]+f[0],fy=s[1]+f[1],b=back?-.16:0
 D(cap(s[0],s[1],ex,ey,4.4),SUIT,{bias:b});D(cap(s[0],s[1]+1,ex,ey,3.6),PLATE,{bias:b});D(cap(ex,ey,fx,fy,4.8),PLATE,{bias:b})
 D(dome(ex,ey,3.6,3.2),AU,{bias:b});D(dome(fx,fy,4.4,4),PLATE,{bias:b-.04});D(dome(fx,fy-3,4.4,1.4),AU,{bias:b,edge:0})
 seamLine([[mix(ex,fx,.2)+1,mix(ey,fy,.2)],[mix(ex,fx,.8)+1,mix(ey,fy,.8)]],seam,back?a*.5:a)}
// the pauldron: a great dome over a smaller lame, a gold rim, three spikes
function pauldron(sx,sy,back){const b=back?-.18:0
 D(dome(sx,sy+5,9,4),PLATE,{bias:b});D(dome(sx,sy-1,11,7.5,(x,y)=>y<sy+5),PLATE,{bias:b+.04})
 for(let x=-10;x<=10;x++)put(sx+x,sy+4-Math.round(Math.abs(x)*.25),AU[back?2:4])
 for(const [bx,tx,ty,r] of [[-4,-7,-11,1.6],[4,7,-12,1.8]])horn(sx+bx,sy-6,sx+tx,sy+ty,0,r,AU,b)}
// the greatsword held from the fist: a maroon grip, a gold guard, a blade of light that crackles and throws sparks
function blade(fx,fy,deg,red,t){const a=deg*Math.PI/180,ux=Math.cos(a),uy=Math.sin(a),nx=-uy,ny=ux,L=50,st=Math.floor(t*10)
 for(let i=-8;i<=-1;i+=.5)put(fx+ux*i,fy+uy*i,MAROON[i<-7?1:2]);put(fx-ux*9,fy-uy*9,AU[4]);put(fx-ux*9+1,fy-uy*9,AU[3])
 for(let k=-7;k<=7;k+=.5){put(fx+ux*2+nx*k,fy+uy*2+ny*k,AU[Math.abs(k)>5?5:3]);put(fx+ux*3+nx*k,fy+uy*3+ny*k,AU[1])}
 const col=(red?['#ffe6da','#ff9c74','#d84a32','#8a2014']:['#fffdf2','#ffe9a8','#e8b450','#a8701c']).map(hex)
 for(let i=4;i<=L;i+=.6){const x=fx+ux*i,y=fy+uy*i;if(y>OY+1)break
  const ii=Math.round(i),base=ii<L-9?2.8+ii/L*1.8:Math.max(.4,(L-ii)*.5),w=Math.max(.4,base+((hash(ii,st)%3)-1)*.7)
  for(let k=-w-1.5;k<=w+1.5;k+=.5){const d=Math.abs(k)/w,ci=d<.3?0:d<.7?1:d<=1?2:3;if(ci===3&&hash(ii*7+Math.round(k*2),st)%3)continue;put(x+nx*k,y+ny*k,col[ci],ci===3?.55:1)}
  if(hash(ii,st+3)%7===0){const s=(hash(ii,st)%2?1:-1)*(w+2+hash(ii+1,st)%4);put(x+nx*s,y+ny*s,col[1]);put(x+nx*s+ux,y+ny*s+uy,col[2],.7)}}
 last.blade=[fx+ux*24,fy+uy*24]}
// the kite shield: a gold rim that burns at its edge, a maroon field with stars, the core turning at its heart
function shield(cx,cy,red,t,seam){cx=Math.round(cx);cy=Math.round(cy);const st=Math.floor(t*8)/8
 const P=[[cx-13,cy-23],[cx+13,cy-23],[cx+15,cy-20],[cx+15,cy+3],[cx,cy+26],[cx-15,cy+3],[cx-15,cy-20]],nf=(x,y)=>norm((x-cx)/34,(y-cy)/70-.08,1)
 const Pi=P.map(([x,y])=>[cx+(x-cx)*.8,cy+(y-cy)*.86])
 D(poly(P,nf),AU);D(poly(Pi,nf),MAROON)
 // the rim's outer edge glows
 const pa=.65+.35*Math.sin(st*4.2)
 for(let y=cy-24;y<=cy+27;y++)for(let x=cx-16;x<=cx+16;x++)if(inPoly(P,x+.5,y+.5)&&(!inPoly(P,x-.5,y+.5)||!inPoly(P,x+1.5,y+.5)||!inPoly(P,x+.5,y-.5)||!inPoly(P,x+.5,y+1.5)))put(x,y,seam,pa)
 // a few stars in the field
 for(let i=0;i<9;i++){const x=cx-9+hash(i,7)%19,y=cy-18+hash(i,11)%36;if(inPoly(Pi,x+.5,y+.5)&&Math.hypot(x-cx,y-cy+3)>12&&(hash(i,Math.floor(t*3))%4))put(x,y,hex('#f4d0a8'),.8)}
 // the core: a spiral of light, crimson at its arms, gold toward the heart, white at the centre, turning in held steps
 const gc=(red?['#7a1a14','#c8402a','#ff8a5a','#ffd0a8','#ffffff']:['#9a2a44','#d0506a','#f0a060','#ffe6a0','#ffffff']).map(hex),R0=14,oy=cy-3
 for(let dy=-R0;dy<=R0;dy++)for(let dx=-R0;dx<=R0;dx++){const r=Math.hypot(dx,dy);if(r>R0||!inPoly(Pi,cx+dx+.5,oy+dy+.5))continue
  const th=Math.atan2(dy,dx),s=.5+.5*Math.sin(2*(th-Math.log(r+1)*2.3+st*2.4)),v=(1-r/R0)**1.6*1.3+s*(1-r/R0)**.6*.8-.2
  const k=Math.floor(v*5);if(k<0)continue;put(cx+dx,oy+dy,gc[Math.min(4,k)])}
 last.core=[cx,oy]}
function paint(c,pose,{eye=1,red=0,open=0,t=0}={}){
 if(!img)img=c.createImageData(W,H);buf=img.data;buf.fill(0)
 const st=Math.floor(t*8)/8,x0=OX+pose.bx,y0=OY,hipY=y0-38+pose.by,sh=y0-70+pose.by,R2=red>.5
 const seam=hex(R2?'#ff5a40':'#ffc65a'),sa=.75+.25*Math.sin(st*3)
 const sF=[x0+13,sh+2],sB=[x0-11,sh+2],fist=(s,a)=>[s[0]+a[1][0],s[1]+a[1][1]]
 const [bfx,bfy]=fist(sB,pose.b),[ffx,ffy]=fist(sF,pose.f),swordFront=pose.b[1][0]>6,shX=ffx+5,shY=ffy-3,a=pose.sw*Math.PI/180
 EM=[{x:shX,y:shY-3,r:26,k:.3},{x:bfx+Math.cos(a)*24,y:bfy+Math.sin(a)*24,r:26,k:.32}];if(open>0)EM.push({x:x0+2,y:sh+12,r:24,k:.55*open})
 if(eye>0)EM.push({x:x0+9,y:sh-15+pose.hy,r:10,k:.25*eye})
 if(!swordFront)blade(bfx,bfy,pose.sw,R2,t)
 arm(sB,pose.b,true,seam,sa)
 leg(x0-8,hipY,x0-13,y0,false,pose.kneel,seam,sa)
 leg(x0+8,hipY,x0+12,y0,true,pose.kneel,seam,sa)
 // the faulds over the thighs, the maroon tabard between them, the gold belt
 const tl=pose.kneel>.5?11:17
 D(poly([[x0-4,hipY-4],[x0+6,hipY-4],[x0+7,hipY+tl-2],[x0+1,hipY+tl],[x0-5,hipY+tl-2]],barrel(x0+1,8,hipY+6,12)),MAROON)
 D(poly([[x0-16,hipY-5],[x0-4,hipY-5],[x0-3,hipY+7],[x0-17,hipY+4]],barrel(x0-9,10,hipY,10,-.2)),PLATE,{bias:-.08})
 D(poly([[x0+5,hipY-5],[x0+17,hipY-5],[x0+18,hipY+4],[x0+5,hipY+7]],barrel(x0+11,10,hipY,10,-.2)),PLATE)
 D(poly([[x0-16,hipY-9],[x0+17,hipY-9],[x0+17,hipY-4],[x0-16,hipY-4]],barrel(x0+1,18,hipY-6,6)),AU)
 D(dome(x0+1,hipY-6,3,3),MAROON,{edge:0})
 // the cuirass: a broad chest plate and two lames at the waist, lit as a barrel, a gold gorget
 const bar=barrel(x0+1,20,sh+8,24,-.12)
 D(poly([[x0-17,sh-5],[x0+18,sh-5],[x0+20,sh+6],[x0+16,sh+17],[x0-14,sh+17],[x0-19,sh+6]],bar),PLATE)
 D(poly([[x0-14,sh+18],[x0+16,sh+18],[x0+15,sh+22],[x0-13,sh+22]],bar),PLATE,{bias:-.04})
 D(poly([[x0-13,sh+23],[x0+15,sh+23],[x0+14,hipY-9],[x0-12,hipY-9]],bar),PLATE,{bias:-.08})
 D(poly([[x0-9,sh-8],[x0+12,sh-8],[x0+13,sh-3],[x0-10,sh-3]],barrel(x0+1,12,sh-5,5)),AU)
 // the seams of light across the plate
 seamLine([[x0-12,sh-1],[x0-12,sh+9],[x0-6,sh+14]],seam,sa);seamLine([[x0+14,sh],[x0+14,sh+8],[x0+9,sh+14]],seam,sa)
 seamLine([[x0-10,sh+20],[x0-3,sh+20]],seam,sa*.7);seamLine([[x0+6,sh+20],[x0+13,sh+20]],seam,sa*.7)
 // the chest well: two plates over the core; open, the core and the open hand inside
 const cx=x0+2,cy=sh+9
 D(dome(cx,cy,7.5,7.5),AU)
 if(open>0){const w=Math.round(6*open);D(dome(cx,cy,6,6),ramp(['#b8742a','#ffd27a','#fff4c8','#ffffff']),{edge:0})
  const hc=hex('#a8641e');for(let x=-3;x<=3;x++)for(let y=0;y<4;y++)put(cx+x,cy+y,hc);for(const [dx,h] of [[-3,4],[-1,5],[1,5],[3,4]])for(let y=1;y<=h;y++)put(cx+dx,cy-y,hc)
  D(poly([[cx-6-w,cy-6],[cx-w,cy-6],[cx-w,cy+7],[cx-6-w,cy+7]],flat(-.3,-.2,.9)),PLATE);D(poly([[cx+1+w,cy-6],[cx+7+w,cy-6],[cx+7+w,cy+7],[cx+1+w,cy+7]],flat(.3,-.2,.9)),PLATE)}
 else{D(poly([[cx-6,cy-6],[cx,cy-6],[cx,cy+7],[cx-6,cy+7]],flat(-.3,-.2,.9)),PLATE);D(poly([[cx+1,cy-6],[cx+7,cy-6],[cx+7,cy+7],[cx+1,cy+7]],flat(.3,-.2,.9)),PLATE)
  seamLine([[cx+.5,cy-5],[cx+.5,cy+6]],seam,.55+.4*Math.sin(st*4))}
 pauldron(sB[0]-1,sB[1],true)
 // the great helm: a barrel of plate, a beaked face plate, a T of light for the visor, two gold horns sweeping up
 const hx=x0+3+pose.bx*.3,hy=sh-15+pose.hy
 horn(hx-5,hy-7,hx-10,hy-26,-2.5,2.6,AU,-.2);horn(hx-6,hy-2,hx-12,hy-8,0,1.3,AU,-.2)
 D(poly([[hx-7,hy-9],[hx+6,hy-9],[hx+9,hy-5],[hx+10,hy+4],[hx+8,hy+10],[hx-7,hy+10],[hx-9,hy]],barrel(hx+1,10,hy,11)),PLATE)
 D(poly([[hx+2,hy-4],[hx+10,hy-3],[hx+12,hy+3],[hx+9,hy+9],[hx+2,hy+9]],flat(.55,.05,.83)),PLATE,{bias:.02})
 D(poly([[hx-1,hy-10],[hx+2,hy-10],[hx+2,hy+2],[hx-1,hy+2]],flat(-.2,-.5,.84)),AU,{edge:0})
 horn(hx+5,hy-7,hx+10,hy-27,2.5,2.6,AU,0);horn(hx+8,hy-3,hx+15,hy-9,0,1.3,AU,0)
 const slit=hex('#100a08');for(let x=hx+3;x<=hx+11;x++){put(x,hy,slit);put(x,hy+1,slit)}for(let y=hy+2;y<=hy+5;y++){put(hx+7,y,slit);put(hx+8,y,slit)}
 if(eye>0){const ec=hex(R2?'#ff5a3a':'#ffd070'),hi=hex(R2?'#ffd8c8':'#fff8dc');for(let x=hx+3;x<=hx+11;x++)put(x,hy,x>hx+5&&x<hx+10?hi:ec,eye);for(let x=hx+3;x<=hx+11;x++)put(x,hy+1,ec,eye*.8);for(let y=hy+2;y<=hy+4;y++){put(hx+7,y,ec,eye);put(hx+8,y,ec,eye*.8)}}
 pauldron(sF[0],sF[1],false)
 arm(sF,pose.f,false,seam,sa)
 if(swordFront)blade(bfx,bfy,pose.sw,R2,t)
 shield(shX,shY,R2,t,seam)
 // the ink edge, so the plate reads against the Engine's dark stone
 const o=new Uint8ClampedArray(buf)
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=(y*W+x)*4;if(buf[i+3])continue
  if(buf[i+7]>128||buf[i-1]>128||buf[i+W*4+3]>128||buf[i-W*4+3]>128){o[i]=INK[0];o[i+1]=INK[1];o[i+2]=INK[2];o[i+3]=255}}
 buf.set(o);c.putImageData(img,0,0)
 last.x0=x0;last.sh=sh}
const names={punch:['Shield Bash','Hantaman Perisai'],slam:['Sword Slam','Hantaman Pedang'],cog:['Light Shards','Serpihan Cahaya'],gaze:['Lamp Sweep','Sapuan Lampu']}
export class Keeper{
 constructor(g,x=540){this.g=g;this.max=900;this.hp=this.max;this.x=x;this.face=-1;this.phase=1;this.mode='dormant';this.timer=0;this.anim=0;this.t=0;this.turn=0;this.hurt=0
  this.move='punch';this.hazards=[];this.parts=[];this.poise=0;this.open=0;this.wake=0;this.red=0;this.pose=P.dormant;this.from=P.dormant;this.to=P.dormant;this.blendT=1;this.stepT=0}
 get ground(){return this.g.level.ground}
 get title(){return this.tr('The Seal Keeper','Penjaga Segel')}
 get fighting(){return ['approach','warn','attack','recover','vent','stagger'].includes(this.mode)}
 tr(en,id){return this.g.language.enabled?id:en}
 moveName(){const n=names[this.move];return n?this.tr(...n):''}
 chips(x,y,n,colors,{up=90,spread=70,life=.7,grav=260,s=null}={}){for(let i=0;i<n;i++)this.parts.push({x,y,vx:(Math.random()-.5)*spread*2,vy:-up*(.3+Math.random()*.8),life:life*(.6+Math.random()*.6),age:0,color:colors[i%colors.length],s:s??(Math.random()<.35?2:1),grav})}
 puff(x,y,n=3){for(let i=0;i<n;i++)this.parts.push({x:x+(Math.random()-.5)*6,y,vx:(Math.random()-.5)*14,vy:-14-Math.random()*16,life:.9+Math.random()*.6,age:0,color:Math.random()<.5?'#c8c2b6':'#9a948a',s:3,grav:-6,steam:true})}
 // it stands: the lamp flickers on, steam from the shoulders, the knees unfold
 rise(){this.mode='waking';this.anim=0}
 begin(){this.mode='approach';this.timer=.9;this.anim=0;this.wake=1}
 beginMove(){const g=this.g,p=g.p,seq=this.phase===1?['punch','slam','cog','punch','slam']:['punch','gaze','slam','cog','gaze','punch','slam']
  this.move=seq[this.turn++%seq.length];this.anim=0;this.face=Math.sign(p.x-this.x)||this.face
  if(this.move==='punch'){this.mode='chase';this.timer=2.2}
  else{this.mode='warn';this.timer=this.warnTime=this.move==='slam'?(this.phase===2?.7:.85):this.move==='gaze'?.95:.6;g.fx(this.move==='gaze'?'portal-hum':'rune')}}
 wound(amount,{open=false,heavy=false}={}){const g=this.g;this.hurt=.14;this.hp=Math.max(0,this.hp-amount);this.poise+=amount*(open?1.4:heavy?1.2:.5)
  if(this.hp<=0){this.down();return}
  if(this.phase===1&&this.hp<=this.max*.5){this.phase=2;this.mode='turn';this.anim=0;this.hazards=[];this.open=0;g.forest.capital.keeperTurn?.();return}
  if(this.poise>=170&&this.mode!=='attack'){this.poise=0;this.mode='stagger';this.timer=1.3;this.anim=0;g.fx('heavy');g.shake=.25;this.puff(this.x,this.ground-60,6)}}
 down(){const g=this.g;this.mode='down';this.anim=0;this.hazards=[];this.open=1;g.shake=.5;g.freeze=.2;g.fx('boss');g.fx('stone-gate');this.puff(this.x-10,this.ground-60,8);this.puff(this.x+10,this.ground-60,8)
  this.chips(this.x,this.ground-50,24,[GOLD[3],GOLD[5],'#fff0b0',WHITE[3]],{up:150,spread:110})
  g.forest.capital.keeperDown?.()}
 setPose(name,dur=.16){const to=P[name];if(this.to===to)return;this.from=this.pose;this.to=to;this.blendT=0;this.blendDur=dur}
 tick(dt){const g=this.g,p=g.p,gy=this.ground,talking=g.cine.running||g.ui.screen
  this.t+=dt;this.anim+=dt;this.hurt=Math.max(0,this.hurt-dt);this.red=clamp(this.red+(this.phase===2?dt:-dt)*1.5,0,1)
  for(const q of this.parts){q.age+=dt;q.vy+=q.grav*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(!q.steam&&q.y>gy-1){q.y=gy-1;q.vy*=-.25;q.vx*=.6}}this.parts=this.parts.filter(q=>q.age<q.life)
  this.blendT=Math.min(1,this.blendT+dt/(this.blendDur||.16));this.pose=blend(this.from,this.to,ease(this.blendT))
  this.open=clamp(this.open+(this.mode==='vent'||this.mode==='down'||this.mode==='bow'?dt*5:-dt*6),0,1)
  if(this.mode==='dormant'){this.setPose('dormant');if(Math.random()<dt*.6)this.puff(this.x-8,gy-52,1);return}
  if(this.mode==='waking'){const a=this.anim;this.wake=a<.5?(Math.floor(a*14)%2?.8:0):a<.9?(Math.floor(a*20)%3?1:.3):1
   if(a>.5&&!this.risen){this.risen=true;this.setPose('idle',1.2);this.g.fx('stone-gate');this.puff(this.x-12,gy-60,5);this.puff(this.x+12,gy-60,5)}
   if(a>1.6&&!this.stomped){this.stomped=true;g.shake=.35;g.fx('thud');this.chips(this.x,gy-2,12,['#8a8278','#5a544c'],{up:60,spread:60})}
   if(a>2.2){this.mode='intro';this.setPose('idle')}return}
  if(this.mode==='down'){this.setPose('kneel',.9);this.wake=Math.max(.25,1-this.anim*.5);return}
  if(this.mode==='bow'||this.mode==='still'){this.setPose(this.mode==='bow'?'kneel':'dormant',.9);this.wake=this.mode==='bow'?.25:0;return}
  if(this.mode==='walkaside'){const gap=this.aside-this.x;this.x+=Math.sign(gap)*Math.min(Math.abs(gap),36*dt);this.face=Math.sign(gap)||this.face;this.stepPose(dt,true)
   if(Math.abs(gap)<=1){this.face=-1;this.mode='bow';this.anim=0;g.fx('thud');g.shake=.2}return}
  if(talking||['intro','turn'].includes(this.mode)){if(this.mode==='turn')this.setPose('stagger');return}
  this.timer-=dt
  const speed=this.phase===1?38:48
  if(this.mode==='approach'){const dx=p.x-this.x;this.face=Math.sign(dx)||this.face
   if(Math.abs(dx)>70){this.x+=Math.sign(dx)*Math.min(Math.abs(dx)-70,speed*dt);this.stepPose(dt,true)}else this.setPose('idle')
   if(this.timer<=0)this.beginMove()}
  else if(this.mode==='chase'){const dx=p.x-this.x;this.face=Math.sign(dx)||this.face
   if(Math.abs(dx)>48){this.x+=Math.sign(dx)*speed*1.3*dt;this.stepPose(dt,true)}
   if(Math.abs(dx)<=52||this.timer<=0){this.mode='warn';this.timer=this.warnTime=this.phase===2?.5:.65;this.anim=0;g.fx('whoosh')}}
  else if(this.mode==='warn'){this.setPose({punch:'wind',slam:'raise',cog:'toss',gaze:'gaze'}[this.move],this.warnTime*.8);if(Math.random()<dt*10)this.puff(this.x+this.face*-12,gy-62,1);if(this.timer<=0)this.strike()}
  else if(this.mode==='attack'){if(this.move==='punch'&&this.anim<.15)this.x+=this.face*170*dt;if(this.timer<=0){if(this.move==='slam'){this.mode='vent';this.timer=this.phase===2?1.9:2.5;this.anim=0;g.fx('steam');this.puff(this.x-14,gy-64,6);this.puff(this.x+14,gy-64,6);g.forest.capital.keeperVent?.()}else{this.mode='recover';this.timer=this.phase===2?.75:1;this.anim=0}}}
  else if(this.mode==='recover'){this.setPose('idle',.4);if(this.timer<=0){this.mode='approach';this.timer=this.phase===2?.7:1.05;this.anim=0}}
  else if(this.mode==='vent'){this.setPose('vent',.3);if(Math.random()<dt*14)this.puff(this.x+(Math.random()<.5?-14:14),gy-64,1);if(this.timer<=0){this.mode='approach';this.timer=.6;this.anim=0}}
  else if(this.mode==='stagger'){this.setPose('stagger',.1);if(this.timer<=0){this.mode='approach';this.timer=.6;this.anim=0}}
  this.x=clamp(this.x,60,g.level.width-60)
  this.hazardTick(dt)
  if(!g.ui.screen)this.struck()}
 // heavy steps: held poses, a thud on each foot
 stepPose(dt,moving){this.stepT+=dt;const k=Math.floor(this.stepT/.32)%2;this.setPose(k?'step':'idle',.12);if(moving&&k!==this.lastStep){this.lastStep=k;this.g.fx('thud');this.g.shake=Math.max(this.g.shake||0,.04)}}
 strike(){const g=this.g,p=g.p,gy=this.ground;this.mode='attack';this.anim=0
  if(this.move==='punch'){this.timer=.42;this.setPose('punch',.08);g.fx('slash');g.shake=.15
   const at=this.x+this.face*44;if(Math.abs(p.x-at)<30&&gy-p.y<40)g.damage(this.phase===2?16:14,this.face)
   this.chips(at,gy-46,6,[GOLD[5],'#fff0a1'],{up:60,spread:50,life:.35})}
  else if(this.move==='slam'){this.timer=.5;this.setPose('slam',.1);g.shake=.5;g.freeze=.06;g.fx('slam');g.fx('rumble')
   for(const v of [-1,1])this.hazards.push({kind:'wave',x:this.x+v*20,v:v*(this.phase===2?235:205),age:0,life:2.2})
   if(Math.abs(p.x-this.x)<34&&gy-p.y<30)g.damage(14,Math.sign(p.x-this.x)||1)
   this.chips(this.x+this.face*20,gy-3,18,['#8a8278','#5a544c',GOLD[3]],{up:140,spread:120})}
  else if(this.move==='cog'){this.timer=.5;this.setPose('throw',.1);g.fx('whoosh')
   const n=this.phase===2?2:1;for(let i=0;i<n;i++)this.hazards.push({kind:'cog',x:this.x+this.face*26,y:gy-60,vx:this.face*(150+i*40),vy:-90-i*40,age:-i*.25,life:3.4,spin:0,r:7})}
  else if(this.move==='gaze'){this.timer=.9;g.fx('portal-flash');g.shake=.2
   this.hazards.push({kind:'beam',x0:this.x+this.face*10,dir:this.face,age:0,life:.9,reach:0})}}
 hazardTick(dt){const g=this.g,p=g.p,gy=this.ground
  for(const h of this.hazards){h.age+=dt;if(h.age<0)continue
   if(h.kind==='wave'){if(h.hit)continue;h.x+=h.v*dt;if(Math.random()<dt*30)this.chips(h.x,gy-2,1,['#8a8278',GOLD[3]],{up:40,spread:15,life:.3})
    if(Math.abs(h.x-p.x)<11&&gy-p.y<16){g.damage(12,Math.sign(h.v));h.hit=true}}
   else if(h.kind==='cog'){h.spin+=dt*Math.sign(h.vx)*12;h.x+=h.vx*dt;h.vy+=420*dt;h.y+=h.vy*dt
    if(h.y>gy-h.r){h.y=gy-h.r;if(h.vy>60){h.vy*=-.35;g.fx('clang');this.chips(h.x,gy-2,3,['#8a8278',GOLD[3]],{up:40,spread:30,life:.3})}else h.vy=0}
    if(h.x<20||h.x>g.level.width-20){h.vx*=-1;h.x=clamp(h.x,20,g.level.width-20)}
    if(!h.hit&&Math.abs(h.x-p.x)<h.r+5&&Math.abs((p.y-12)-h.y)<h.r+12){g.damage(10,Math.sign(h.vx)||1);h.hit=true;h.life=Math.min(h.life,h.age+.2)}}
   else if(h.kind==='beam'){const k=h.age;h.reach=k<.35?0:Math.min(420,(k-.35)*1400)
    if(!h.hit&&h.reach>0){const near=Math.min(h.x0,h.x0+h.dir*h.reach),far=Math.max(h.x0,h.x0+h.dir*h.reach);if(p.x>=near&&p.x<=far&&gy-p.y<14){g.damage(13,h.dir);h.hit=true}}}}
  this.hazards=this.hazards.filter(h=>h.age<h.life)}
 // Najwa's blade on the brass: plating turns a plain cut; Crescent Break cracks it; the open hatch takes everything
 struck(){const g=this.g,p=g.p;if(!p.striking||!this.fighting||p.hit.has('keeper'))return
  const heavy=p.action==='heavy',rush=p.action==='rush',range=heavy?74:rush?56:50
  if(!(Math.abs(this.x-p.x)<range&&(this.x-p.x)*p.face>=-16))return
  p.hit.add('keeper');const base=(heavy?35.2:rush?28.8:16)*(g.s.equipped==='Ancient Iron Sword'?1.25:1),open=this.open>.6
  const k=open?1.5:heavy?1:rush?.6:.3;g.impact?.(this.x,this.ground-46)
  if(open){g.fx('stone-hit');this.chips(this.x,this.ground-50,8,['#fff4c8','#ffd27a',GOLD[4]],{up:90,spread:60})}
  else if(heavy){g.fx('stone-hit');g.fx('clang');this.chips(this.x,this.ground-50,10,[GOLD[3],GOLD[5],WHITE[4]],{up:110,spread:80})}
  else{g.fx('clang');this.chips(this.x-this.face*4,this.ground-48,4,['#fff2c0',GOLD[4]],{up:70,spread:50,life:.3});if(!rush)g.forest.capital.keeperHint?.()}
  this.wound(base*k,{open,heavy})}
 frameKey(){return this.mode}
 // the figure, painted on its own surface and set down at the keeper's feet
 drawFigure(c,{alpha=1}={}){if(!surface())return
  paint(ctx,this.pose,{eye:this.wake,red:this.red,open:this.open,t:this.t})
  const x=Math.round(this.x),y=this.ground
  c.save();c.globalAlpha=alpha;c.translate(x,y);c.scale(this.face<0?-1:1,1);c.drawImage(art,-OX,-OY);c.restore()
  // the bloom of its emitters: the shield's core and the blade
  const at=([px,py])=>[x+this.face*(px-OX),y-(OY-py)],rgb=this.red>.5?'255,120,90':'255,214,140'
  if(last.core&&this.wake>0){const [gx,gy]=at(last.core);glow(c,gx,gy,16,.32*alpha*this.wake,rgb)}
  if(last.blade&&this.wake>0){const [gx,gy]=at(last.blade);glow(c,gx,gy,20,.28*alpha*this.wake,rgb)}
  if(this.hurt>0&&Math.floor(this.hurt*40)%2===0){const w=white.getContext('2d');w.clearRect(0,0,W,H);w.globalCompositeOperation='source-over';w.drawImage(art,0,0);w.globalCompositeOperation='source-in';w.fillStyle='#fff6e0';w.fillRect(0,0,W,H)
   c.save();c.globalAlpha=.7;c.translate(x,y);c.scale(this.face<0?-1:1,1);c.drawImage(white,-OX,-OY);c.restore()}}
 draw(c,t){const gy=this.ground,x=this.x
  // the lamp's light on the floor, and the core's light when the hatch is open
  if(this.wake>0)glow(c,x+this.face*10,gy-82+this.pose.hy,16+8*this.red,.35*this.wake,this.red>.5?'255,110,80':'255,210,130')
  if(this.open>0)glow(c,x+this.face*3,gy-58,30,.55*this.open)
  // the telegraphs on the floor, drawn under it
  if(this.mode==='warn'){const k=clamp(this.anim/this.warnTime,0,1),blink=Math.floor(t*14)%2
   if(this.move==='slam'){for(const s of [-1,1]){c.fillStyle=`rgba(255,90,60,${.15+.3*k})`;c.fillRect(Math.round(x+s*20-(s<0?200:0)),gy-2,200,2)}c.fillStyle=blink?'#fff0c0':'#c8302a';c.fillRect(Math.round(x)-26,gy-3,52,2)}
   if(this.move==='punch'){c.fillStyle=`rgba(255,90,60,${.2+.4*k})`;c.fillRect(Math.round(x+this.face*16-(this.face<0?42:0)),gy-2,42,2)}
   if(this.move==='gaze'){c.fillStyle=blink?`rgba(255,90,60,${.5+.4*k})`:'rgba(255,200,160,.5)';c.fillRect(Math.round(this.face>0?x+10:x-430),gy-7,420,1)}}
  // the aura round its feet, after the reference's flame: tongues of fire rising off the floor in held steps, broken
  // into clusters at their tips, and two wisps off its shoulders; gold while it is whole, crimson once its lamp burns
  if(this.wake>.3&&!['still'].includes(this.mode)){const red=this.red>.5,calm=this.mode==='bow'||this.mode==='down',st=Math.floor(t*9),A=this.wake*(calm?.5:1)
   const pal=red?['#5a0e10','#a8201c','#e04a2a','#ff9a6a','#ffe0c8']:['#6a2a10','#b0402a','#e88a3a','#ffd070','#fff4d0']
   const tongue=(bx,base,hmax,seed,w)=>{const h=Math.round(hmax*(.55+.45*((hash(seed,st)%100)/100)));for(let j=0;j<h;j++){const k=j/h,sway=Math.round(Math.sin(j*.45+seed+st*.7)*(1+k*2.2)),ww=Math.max(1,Math.round(w*(1-k*.8)))
     if(k>.7&&hash(seed*31+j,st)%3===0)continue;const ci=k<.15?3:k<.4?2:k<.7?1:0;c.globalAlpha=A*(k>.8?.6:.9);c.fillStyle=pal[ci];c.fillRect(Math.round(bx+sway-ww/2),base-j,ww,1)
     if(k<.3&&ww>2){c.fillStyle=pal[4];c.fillRect(Math.round(bx+sway),base-j,1,1)}}}
   const n=calm?5:9;for(let i=0;i<n;i++){const bx=x+(i-(n-1)/2)*9+((hash(i,3)%5)-2);tongue(bx,gy-1,14+hash(i,5)%16,i*7+1,3+hash(i,9)%2)}
   if(!calm)for(const [dx,dy,sd] of [[-14,-60,41],[20,-58,43]])tongue(x+this.face*dx,gy+dy,9,sd,2)
   c.globalAlpha=1;glow(c,x,gy-6,44,.26*this.wake,red?'255,110,80':'255,200,120')}
  for(const q of this.parts)if(q.steam){c.globalAlpha=Math.min(.6,(q.life-q.age))*.8;c.fillStyle=q.color;c.fillRect(Math.round(q.x),Math.round(q.y),q.s,q.s)}c.globalAlpha=1
  this.drawFigure(c)}
 // over the actors: waves, cogs, the lamp's beam, sparks
 front(c,t){const gy=this.ground
  for(const h of this.hazards){if(h.age<0)continue
   if(h.kind==='wave'&&!h.hit){const X=Math.round(h.x),s=Math.sign(h.v);for(let y=0;y<14;y++){const w=Math.round(Math.sin(y/14*Math.PI)*5);c.fillStyle=y<2?'#f4ead8':y<5?'#c8c0b0':'#8a8278';c.fillRect(X-s*w,gy-1-y,2,1)}
    c.fillStyle='rgba(120,112,100,.4)';c.fillRect(X-s*12,gy-3,10,3)}
   if(h.kind==='cog'){const X=Math.round(h.x),Y=Math.round(h.y),k=Math.abs(Math.cos(h.spin)),w=Math.max(1,Math.round(6*k)),red=this.red>.5
    // a shard of the shield's light: a spinning diamond, white at the heart, with a short trail
    glow(c,X,Y,12,.5,red?'255,140,100':'255,226,150');c.fillStyle=red?'#ff9a6a':GOLD[4];for(let r=-7;r<=7;r++){const hw=Math.round(w*(1-Math.abs(r)/8));c.fillRect(X-hw,Y+r,hw*2+1,1)}
    c.fillStyle=red?'#ffe0c8':'#fffbe8';for(let r=-4;r<=4;r++){const hw=Math.round(w*.5*(1-Math.abs(r)/5));c.fillRect(X-hw,Y+r,hw*2+1,1)}
    c.fillStyle=red?'rgba(255,120,90,.4)':'rgba(255,226,150,.4)';c.fillRect(X-Math.sign(h.vx)*12,Y-1,10,2)}
   if(h.kind==='beam'&&h.reach>0){const k=1-clamp((h.age-.35)/.55,0,1),X=Math.round(h.x0),L=Math.round(h.reach),left=h.dir>0?X:X-L
    c.fillStyle=`rgba(255,90,60,${.35*k})`;c.fillRect(left,gy-12,L,10);c.fillStyle=`rgba(255,200,160,${.9*k})`;c.fillRect(left,gy-8,L,3);c.fillStyle=`rgba(255,255,255,${k})`;c.fillRect(left,gy-7,L,1)
    glow(c,X+h.dir*L,gy-7,16,.7*k,'255,140,100')}}
  for(const q of this.parts)if(!q.steam){c.globalAlpha=Math.min(1,(q.life-q.age)*2);c.fillStyle=q.color;c.fillRect(Math.round(q.x),Math.round(q.y),q.s,q.s)}c.globalAlpha=1}
}
export const KEEPER_POSES=P
