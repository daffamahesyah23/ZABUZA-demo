// The Seal Keeper (Penjaga Segel), the Second Seal's guardian (the user's 2026-12-09 revision: "Seal 2: a robot guardian
// boss instead of a puzzle"; its look follows the user's reference of a horned knight with a greatsword, a kite shield
// with a burning core and seams of light, recoloured to the kingdom's white, gold and maroon). An automaton Empu Sangga
// forged into the Engine's heart, kneeling before the round stone door on its planted sword until someone walks down to
// it. It does not serve the Crown: the palace has never got past it. It tests whoever comes. Its plate turns an ordinary
// cut (Crescent Break cracks it; Dawn Rush bites), and after every sword slam it vents: the chest opens on the open hand
// inside, and every blow lands there. At half strength its visor and its seams burn red and it sweeps the floor with its
// lamp. Beaten, it kneels, speaks the smith's one word, and steps aside.
// The figure is drawn here from limbs on a pixel grid (no atlas) with an ink edge, so every pose is computed.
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
 idle:{bx:0,by:0,hy:0,sw:100,f:[[4,13],[8,24]],b:[[-4,13],[-2,26]]},
 step:{bx:1,by:1,hy:0,sw:106,f:[[5,12],[9,23]],b:[[-5,12],[-6,25]]},
 wind:{bx:-3,by:2,hy:1,sw:120,f:[[-2,10],[-3,19]],b:[[-6,12],[-10,22]]},
 punch:{bx:6,by:1,hy:0,sw:110,f:[[14,4],[26,5]],b:[[-6,12],[-8,24]]},
 raise:{bx:0,by:-2,hy:-1,sw:-96,f:[[6,8],[10,18]],b:[[3,-14],[0,-29]]},
 slam:{bx:4,by:9,hy:2,sw:42,f:[[8,14],[11,25]],b:[[14,10],[24,28]]},
 toss:{bx:-2,by:2,hy:0,sw:-160,f:[[5,12],[9,23]],b:[[-10,0],[-18,-10]]},
 throw:{bx:5,by:0,hy:-1,sw:2,f:[[5,12],[8,22]],b:[[14,-2],[29,-3]]},
 vent:{bx:-2,by:5,hy:2,sw:94,f:[[7,14],[9,27]],b:[[-6,13],[-6,26]]},
 gaze:{bx:-1,by:3,hy:-2,sw:112,f:[[9,3],[15,8]],b:[[-6,12],[-8,24]]},
 stagger:{bx:-6,by:3,hy:-2,sw:-170,f:[[8,-4],[14,-11]],b:[[-12,2],[-20,-4]]},
 kneel:{bx:2,by:15,hy:4,sw:90,f:[[2,13],[0,23]],b:[[10,10],[16,19]],kneel:1},
 dormant:{bx:2,by:15,hy:6,sw:90,f:[[2,13],[0,23]],b:[[10,10],[16,19]],kneel:1}}
function blend(a,b,k){const arm=(x,y)=>x.map((p,i)=>[mix(p[0],y[i][0],k),mix(p[1],y[i][1],k)])
 return {bx:mix(a.bx,b.bx,k),by:mix(a.by,b.by,k),hy:mix(a.hy,b.hy,k),sw:mix(a.sw,b.sw,k),f:arm(a.f,b.f),b:arm(a.b,b.b),kneel:mix(a.kneel||0,b.kneel||0,k)}}
// the offscreen the figure is painted on, facing right, feet at (OX,OY)
const W=190,H=156,OX=84,OY=148
let art=null,ctx=null,white=null
function surface(){if(art||typeof document==='undefined')return art;art=document.createElement('canvas');art.width=W;art.height=H;ctx=art.getContext('2d',{willReadFrequently:true});white=document.createElement('canvas');white.width=W;white.height=H;return art}
function px(c,col,x,y,w=1,h=1){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h)}
// a thick limb on the pixel grid: a capsule in its darkest tone, a lighter core, a lit ridge toward the upper left
function limb(c,x0,y0,x1,y1,w,ramp){const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))))
 for(const [col,sw,o] of [[ramp[0],w,0],[ramp[1],w-2,1],[ramp[2],Math.max(1,w-5),1]])for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n)
  c.fillStyle=col;c.fillRect(x-(w>>1)+o,y-(w>>1)+o,sw,sw)}}
// a leg in white greaves over dark joints, the knee capped in gold
function leg(c,hx,hy,fx,fy,front,kneel,plate,seamCol='#ffe9a8'){const L=17,dx=fx-hx,dy=fy-hy,d=Math.hypot(dx,dy)||1,out=Math.sqrt(Math.max(0,L*L-(d/2)**2))
 let kx=(hx+fx)/2+Math.abs(out*(dy/d)),ky=(hy+fy)/2-out*(dx/d)*.2
 if(kneel>0){const kk=front?[hx+12,fy-3]:[hx+2,hy+14];kx=mix(kx,kk[0],kneel);ky=mix(ky,kk[1],kneel);if(front)fx=mix(fx,hx-4,kneel)}
 limb(c,hx,hy,kx,ky,9,front?JOINT:[JOINT[0],JOINT[0],JOINT[1]]);limb(c,kx,ky,fx,fy-4,9,front?JOINT:[JOINT[0],JOINT[0],JOINT[1]])
 limb(c,hx+1,hy+2,mix(hx,kx,.8),mix(hy,ky,.8),7,plate);limb(c,mix(kx,fx,.15),mix(ky,fy,.15),fx,fy-6,8,plate)
 if(front){const n=8;for(let i=0;i<n;i++)px(c,seamCol,Math.round(mix(kx,fx,.25+i*.07))+1,Math.round(mix(ky,fy,.25+i*.07)),1,1)}
 px(c,GOLD[1],kx-3,ky-3,7,6);px(c,GOLD[3],kx-2,ky-2,5,4);px(c,GOLD[5],kx-1,ky-2,2,1)
 // the sabaton: white plate with a gold toe cap
 px(c,plate[0],fx-7,fy-5,16,5);px(c,plate[1],fx-6,fy-5,14,3);px(c,plate[2],fx-5,fy-5,8,1);px(c,GOLD[3],fx+4,fy-4,4,3);px(c,GOLD[5],fx+4,fy-4,3,1)}
// the greatsword from the fist along its angle: a maroon grip, a gold guard, a blade of white light with a gold edge
function sword(c,fx,fy,deg,{red=0,t=0}={}){const a=deg*Math.PI/180,ux=Math.cos(a),uy=Math.sin(a),nx=-uy,ny=ux,L=46
 for(let i=-6;i<-1;i++)px(c,RED[1],fx+ux*i-1,fy+uy*i-1,3,3);px(c,GOLD[4],fx-ux*7-1,fy-uy*7-1,3,3)
 for(let k=-6;k<=6;k++)px(c,k*k>25?GOLD[5]:GOLD[3],fx+ux*2+nx*k-1,fy+uy*2+ny*k-1,2,2)
 const edge=red>.5?'#c84a3a':GOLD[3],core=red>.5?'#ffd0b8':'#fffbe8'
 for(let i=3;i<=L;i++){const w=i>L-3?1:i>L-7?2:3,x=fx+ux*i,y=fy+uy*i;if(y>OY)break;for(let k=-w;k<=w;k++)px(c,Math.abs(k)===w?edge:Math.abs(k)<=1?core:WHITE[4],x+nx*k,y+ny*k,1,1)}
 // a few motes of light running up the blade
 for(let m=0;m<3;m++){const i=3+((t*30+m*13)%(L-4)),y=fy+uy*i;if(y<OY)px(c,'#ffffff',fx+ux*i,y,1,1)}}
// the kite shield, face on: white rim, gold rim, a maroon field and the open hand burning gold at its heart
function shield(c,x,y,{red=0,t=0}={}){x=Math.round(x);y=Math.round(y)
 for(let r=-19;r<=19;r++){const half=r<-10?11:Math.max(0,Math.round(11*(1-(r+10)/30)));if(!half)continue
  px(c,WHITE[2],x-half,y+r,half*2+1,1);if(half>1)px(c,GOLD[3],x-half+1,y+r,half*2-1,1);if(half>2)px(c,RED[2],x-half+2,y+r,half*2-3,1);if(half>3&&r>-18)px(c,RED[1],x+1,y+r,half-2,1)}
 px(c,WHITE[4],x-11,y-19,22,1);px(c,GOLD[5],x-10,y-18,7,1)
 const pulse=.6+.4*Math.sin(t*5),cx=x,cy=y-4
 px(c,GOLD[2],cx-5,cy-5,11,11);px(c,red>.5?'#ff9a6a':GOLD[4],cx-4,cy-4,9,9);c.globalAlpha=pulse;px(c,red>.5?'#ffe0c8':'#fff6d0',cx-3,cy-3,7,7);c.globalAlpha=1
 // the core's light turning: four rays round the hand
 for(let i=0;i<4;i++){const a=t*2+i*Math.PI/2;px(c,red>.5?'#ffd0b8':GOLD[5],cx+Math.round(Math.cos(a)*7),cy+Math.round(Math.sin(a)*7),1,1)}
 const hc=red>.5?RED[2]:GOLD[1];px(c,hc,cx-2,cy,5,2);for(const dx of [-2,-1,1,2])px(c,hc,cx+dx,cy-2+(Math.abs(dx)>1?1:0),1,2)}
// the figure itself: `pose` (blended), the visor's light, the chest's opening, the time for every pulse
function paint(c,pose,{eye=1,red=0,open=0,t=0}={}){c.clearRect(0,0,W,H)
 const x0=OX+pose.bx,y0=OY,hipY=y0-30+pose.by,sh=y0-62+pose.by,front=[WHITE[1],WHITE[3],WHITE[5]],back=[WHITE[0],WHITE[1],WHITE[2]]
 const seam=red>.5?'#ff7a5a':'#ffe9a8',sF=[x0+13,sh+2],sB=[x0-11,sh+2],fist=(s,a)=>[s[0]+a[1][0],s[1]+a[1][1]]
 const arm=(s,a,plate,joint)=>{const [e,f]=a,ex=s[0]+e[0],ey=s[1]+e[1],fx=s[0]+f[0],fy=s[1]+f[1]
  limb(c,s[0],s[1],ex,ey,8,joint);limb(c,ex,ey,fx,fy,9,joint);limb(c,mix(s[0],ex,.25),mix(s[1],ey,.25),mix(s[0],ex,.85),mix(s[1],ey,.85),7,plate);limb(c,mix(ex,fx,.15),mix(ey,fy,.15),mix(ex,fx,.8),mix(ey,fy,.8),9,plate)
  px(c,GOLD[1],ex-3,ey-3,7,6);px(c,GOLD[3],ex-2,ey-2,4,3);px(c,plate[0],fx-4,fy-4,9,8);px(c,plate[1],fx-3,fy-3,7,5)}
 const [bfx,bfy]=fist(sB,pose.b),swordFront=pose.b[1][0]>6
 // the sword arm behind the body, its blade behind too unless it has swung round in front
 if(!swordFront)sword(c,bfx,bfy,pose.sw,{red,t})
 arm(sB,pose.b,back,[JOINT[0],JOINT[0],JOINT[1]])
 leg(c,x0-7,hipY,x0-11,y0,false,pose.kneel,back)
 leg(c,x0+7,hipY,x0+10,y0,true,pose.kneel,front,seam)
 // the maroon tabard between the legs, edged in gold, and the gold belt
 const tl=pose.kneel>.5?10:16;for(let y=0;y<tl;y++){const w=5-(y>tl-3?y-(tl-3):0);px(c,RED[1],x0-w/2+1,hipY-2+y,w+1,1);px(c,RED[3],x0-w/2+2,hipY-2+y,1,1)}
 px(c,GOLD[4],x0-1,hipY-2+tl,5,1)
 px(c,GOLD[0],x0-12,hipY-6,25,6);px(c,GOLD[3],x0-11,hipY-5,23,3);px(c,GOLD[5],x0-11,hipY-5,23,1);px(c,RED[2],x0-1,hipY-5,5,4)
 // the cuirass: white plate lit from the upper left, a gold collar and hem, seams of light
 const top=sh-6,bot=hipY-6
 for(let y=top;y<=bot;y++){const k=(y-top)/(bot-top),half=Math.round(16-Math.abs(k-.3)*9)
  px(c,WHITE[0],x0-half,y,half*2+1,1);px(c,WHITE[2],x0-half+1,y,half*2-1,1);px(c,WHITE[3],x0-half+2,y,Math.max(1,half),1);px(c,WHITE[5],x0-half+3,y,2,1)}
 px(c,GOLD[1],x0-12,top,25,3);px(c,GOLD[4],x0-11,top,23,1);px(c,GOLD[2],x0-11,bot-1,23,2)
 c.globalAlpha=.75+.25*Math.sin(t*3);px(c,seam,x0-9,top+7,1,10);px(c,seam,x0-9,top+7,6,1);px(c,seam,x0+10,top+9,1,9);px(c,seam,x0+5,top+18,6,1);c.globalAlpha=1
 // the chest: two plates over a round well; open, the core and the open hand inside
 const cx=x0+2,cy=sh+12
 px(c,GOLD[0],cx-7,cy-7,15,15)
 if(open>0){const pulse=.75+.25*Math.sin(t*9);px(c,'#ffd27a',cx-6,cy-6,13,13);px(c,'#fff4c8',cx-5,cy-5,11,11)
  const hc='#b8742a';px(c,hc,cx-3,cy,7,4);for(const [dx,h] of [[-3,4],[-1,5],[1,5],[3,4]])px(c,hc,cx+dx,cy-h,1,h);px(c,hc,cx-5,cy+1,2,1)
  c.globalAlpha=pulse;px(c,'#ffffff',cx-1,cy-4,2,2);c.globalAlpha=1
  const w=Math.round(6*open);px(c,WHITE[2],cx-6-w,cy-6,6,13);px(c,GOLD[3],cx-6-w,cy-6,6,1);px(c,WHITE[3],cx+1+w,cy-6,6,13);px(c,GOLD[3],cx+1+w,cy-6,6,1)}
 else{px(c,WHITE[3],cx-6,cy-6,6,13);px(c,WHITE[4],cx+1,cy-6,6,13);px(c,GOLD[3],cx-6,cy-6,13,1);px(c,GOLD[2],cx-6,cy+6,13,1)
  c.globalAlpha=.55+.35*Math.sin(t*4);px(c,seam,cx,cy-5,1,11);c.globalAlpha=1}
 // the pauldrons: layered white plates with gold rims and a short spike
 for(const [s,lit] of [[sB,0],[sF,1]]){const [sx,sy]=s,pl=lit?front:back
  px(c,pl[0],sx-8,sy-7,17,11);px(c,pl[1],sx-7,sy-6,15,9);px(c,pl[2],sx-6,sy-6,9,2);px(c,GOLD[lit?3:2],sx-7,sy+2,15,1);px(c,GOLD[lit?4:2],sx-7,sy-2,15,1)
  px(c,GOLD[lit?4:2],sx-1,sy-10,3,4);px(c,GOLD[lit?5:3],sx,sy-11,1,2)}
 // the helm: a white great helm with gold trim, two gold horns sweeping up and forward, a T of light for the visor
 const hx=x0+3+pose.bx*.3,hy=sh-15+pose.hy
 // horns: from the crown of the helm, sweeping up and out, the near one forward and the far one back
 for(const [dx,dir,col,tip] of [[-4,-1,GOLD[2],GOLD[3]],[3,1,GOLD[4],GOLD[5]]])for(let i=0;i<13;i++){const x=hx+dx+dir*Math.round(i*i/26),y=hy-6-i;px(c,i>9?tip:col,x,y,i>9?1:2,1);if(i<4)px(c,col,x-dir,y,1,1)}
 px(c,WHITE[0],hx-7,hy-7,14,16);px(c,WHITE[2],hx-6,hy-6,12,14);px(c,WHITE[4],hx-5,hy-6,7,3);px(c,WHITE[5],hx-4,hy-6,3,1);px(c,WHITE[1],hx-6,hy+5,12,2)
 px(c,GOLD[3],hx-6,hy+7,12,1);px(c,GOLD[3],hx-2,hy-6,2,5);px(c,GOLD[2],hx-6,hy-1,3,1)
 px(c,'#120c08',hx,hy,7,2);px(c,'#120c08',hx+3,hy+2,2,3)
 if(eye>0){const col=red>.5?['#ff5a3a','#ffd0b8']:['#ffcf6a','#fff6d8'];c.globalAlpha=eye;px(c,col[0],hx,hy,7,2);px(c,col[1],hx+3,hy,3,1);px(c,col[0],hx+3,hy+2,2,2);c.globalAlpha=1}
 // the shield arm, its shield face on over it; the sword in front when it has swung round
 arm(sF,pose.f,front,JOINT)
 if(swordFront)sword(c,bfx,bfy,pose.sw,{red,t})
 const [ffx,ffy]=fist(sF,pose.f);shield(c,ffx+3,ffy-2,{red,t})
 // the ink edge, so the plate reads against the Engine's dark stone
 const d=c.getImageData(0,0,W,H),a=d.data,o=new Uint8ClampedArray(a)
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=(y*W+x)*4;if(a[i+3])continue
  if(a[i+7]||a[i-1]||a[i+W*4+3]||a[i-W*4+3]){o[i]=INK[0];o[i+1]=INK[1];o[i+2]=INK[2];o[i+3]=255}}
 c.putImageData(new ImageData(o,W,H),0,0)}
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
  if(this.hurt>0&&Math.floor(this.hurt*40)%2===0){const w=white.getContext('2d');w.clearRect(0,0,W,H);w.globalCompositeOperation='source-over';w.drawImage(art,0,0);w.globalCompositeOperation='source-in';w.fillStyle='#fff6e0';w.fillRect(0,0,W,H)
   c.save();c.globalAlpha=.7;c.translate(x,y);c.scale(this.face<0?-1:1,1);c.drawImage(white,-OX,-OY);c.restore()}}
 draw(c,t){const gy=this.ground,x=this.x
  // the lamp's light on the floor, and the core's light when the hatch is open
  if(this.wake>0)glow(c,x+this.face*10,gy-74+this.pose.hy,16+8*this.red,.35*this.wake,this.red>.5?'255,110,80':'255,210,130')
  if(this.open>0)glow(c,x+this.face*3,gy-50,30,.55*this.open)
  // the telegraphs on the floor, drawn under it
  if(this.mode==='warn'){const k=clamp(this.anim/this.warnTime,0,1),blink=Math.floor(t*14)%2
   if(this.move==='slam'){for(const s of [-1,1]){c.fillStyle=`rgba(255,90,60,${.15+.3*k})`;c.fillRect(Math.round(x+s*20-(s<0?200:0)),gy-2,200,2)}c.fillStyle=blink?'#fff0c0':'#c8302a';c.fillRect(Math.round(x)-26,gy-3,52,2)}
   if(this.move==='punch'){c.fillStyle=`rgba(255,90,60,${.2+.4*k})`;c.fillRect(Math.round(x+this.face*16-(this.face<0?42:0)),gy-2,42,2)}
   if(this.move==='gaze'){c.fillStyle=blink?`rgba(255,90,60,${.5+.4*k})`:'rgba(255,200,160,.5)';c.fillRect(Math.round(this.face>0?x+10:x-430),gy-7,420,1)}}
  // the aura round its feet: tongues of light rising off the floor, gold while it is whole, red once its lamp burns
  if(this.wake>.3&&!['still'].includes(this.mode)){const red=this.red>.5,n=this.mode==='bow'||this.mode==='down'?3:6
   for(let i=0;i<n;i++){const ph=(t*1.6+i*.37)%1,fx=x+(i-(n-1)/2)*8+Math.sin(t*3+i)*2,h=Math.round(6+10*Math.sin(ph*Math.PI)),y=gy-Math.round(ph*14)
    c.fillStyle=red?`rgba(255,110,80,${.55*(1-ph)})`:`rgba(255,214,130,${.55*(1-ph)})`;c.fillRect(Math.round(fx)-1,y-h,3,h);c.fillStyle=red?`rgba(255,220,200,${.7*(1-ph)})`:`rgba(255,250,225,${.7*(1-ph)})`;c.fillRect(Math.round(fx),y-h+1,1,Math.max(1,h-3))}
   glow(c,x,gy-4,40,.22*this.wake,red?'255,110,80':'255,214,130')}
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
