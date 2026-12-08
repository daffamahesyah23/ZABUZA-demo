// Dawn Rush (Chapter III, K) over Najwa's frozen atlas rows. One press plays the whole move: she coils, blade drawn
// back, while sunrise motes gather on the steel (the wind-up); she crosses about 48 px with the blade level, leaving
// a gold streak and afterimages (the dash); she ends on a low, wide cut that throws a half-ring of dawn light over
// both sides of where she stops (the area). Every mark is whole px, 1–2 px clusters, in four sunrise tones.
import {RUSH} from './movement.js'
const SUN=['#fff1c8','#ffd98a','#e8a84a','#c8643a']
const hash=n=>{n=Math.imul(n^n>>>15,2246822507);n=Math.imul(n^n>>>13,3266489909);return ((n^n>>>16)>>>0)/4294967296}
// Pose: the wind-up holds the heavy row's coil frames, the dash the light row's level blade, the cut the heavy row's
// follow-through. Returns {pose,progress}.
export function rushPose(p){
 if(p.action!=='rush')return null
 const k=p.actionTime
 if(k<RUSH.dash)return {pose:'heavy',progress:(Math.min(3,Math.floor(k/RUSH.dash*4))+.5)/10}
 if(k<RUSH.cut)return {pose:'light',progress:4.5/8}
 return {pose:'heavy',progress:(6+Math.min(3,Math.floor((k-RUSH.cut)/(RUSH.end-RUSH.cut)*5))+.5)/10}
}
// Afterimages along the dash: the level-blade frame at three points behind her, fading toward the start.
export function rushGhosts(p){
 if(p.action!=='rush'||p.actionTime<RUSH.dash||p.actionTime>RUSH.cut+.1)return []
 const span=p.x-p.rushFrom;if(Math.abs(span)<4)return []
 const fade=p.actionTime>RUSH.cut?1-(p.actionTime-RUSH.cut)/.1:1
 return [[.25,.16],[.5,.26],[.75,.38]].map(([at,alpha])=>({dx:Math.round(-span*(1-at)),alpha:alpha*fade,progress:4.5/8}))
}
const dot=(c,x,y,w=2,h=2)=>c.fillRect(Math.round(x),Math.round(y),w,h)
// a 4-point glint: a cross whose arms grow with `n`
const glint=(c,x,y,n)=>{c.fillStyle=SUN[3];dot(c,x-2,y-2-n,4,4+2*n);dot(c,x-2-n,y-2,4+2*n,4);c.fillStyle=SUN[0];dot(c,x-1,y-1,2,2);c.fillStyle=SUN[1];dot(c,x-1,y-1-n,2,n);dot(c,x-1,y+1,2,n);dot(c,x-1-n,y-1,n,2);dot(c,x+1,y-1,n,2)}
export function drawRush(c,p,reduced=false){
 if(p.action!=='rush')return
 const k=p.actionTime,f=p.face<0?-1:1,x=Math.round(p.x),y=Math.round(p.y)
 c.save()
 if(k<RUSH.dash){
  // Motes drift in from a ring and settle on the blade drawn back behind her; the glint grows as they arrive.
  const q=k/RUSH.dash,hx=x-f*12,hy=y-26
  for(let i=0;i<(reduced?6:14);i++){const a=hash(i*7+1)*Math.PI*2,r0=18+hash(i*7+3)*14,arrive=.2+hash(i*7+5)*.7,t=Math.min(1,q/arrive)
   if(t>=1)continue;const r=r0*(1-t*t),mx=hx+Math.cos(a)*r,my=hy+Math.sin(a)*r*.75;c.globalAlpha=.6+.4*t;c.fillStyle=SUN[3];dot(c,mx+1,my+1,2,2);c.fillStyle=SUN[i%2];dot(c,mx,my,2,2)}
  c.globalAlpha=1;glint(c,hx,hy,1+Math.floor(q*4))
  // feet press into the ground: dust kicked back
  c.globalAlpha=.65*q;c.fillStyle='#d9c19a';dot(c,x-f*9-1,y-2,3,2);dot(c,x-f*13-1,y-4,2,2);dot(c,x-f*16,y-2,2,1)
 }else if(k<RUSH.cut+.16){
  // The streak: a tapering band from where she started to just past her blade, brightest at the front.
  const from=Math.round(p.rushFrom),to=x+f*22,len=Math.abs(to-from),out=k>RUSH.cut?(k-RUSH.cut)/.16:0
  for(let d=0;d<=len;d+=2){const a=d/Math.max(1,len);if(a<out)continue;const px=from+f*d-(f<0?2:0),fade=1-out*.5,h=a>.75?4:a>.4?3:2
   c.globalAlpha=(.3+.7*a)*fade;c.fillStyle=SUN[2];dot(c,px,y-19-Math.floor(h/2),2,h+2)
   c.fillStyle=a>.7?SUN[0]:SUN[1];dot(c,px,y-18-Math.floor(h/2)+1,2,h)
   if(a>.3&&(d/2)%3===0){c.fillStyle=SUN[3];dot(c,px,y-9+((d>>1)%2)*3,2,1)}}
  if(k<RUSH.cut){c.globalAlpha=1;glint(c,x+f*24,y-17,3)}
 }
 if(k>=RUSH.cut-.02){
  // The dawn ring: a dome of light rising over both sides of where she stops, opening and thinning, with rays and motes.
  const q=Math.min(1,(k-RUSH.cut+.02)/(RUSH.end-RUSH.cut+.02)),cx=x+f*4,cy=y-1,r=10+Math.round((RUSH.area/2+2)*Math.sqrt(q)),fade=1-q*q,thick=q<.45?3:q<.75?2:1
  for(let s=0;s<=40;s++){const ang=Math.PI+s/40*Math.PI,band=Math.abs(s-20)/20,px=cx+Math.cos(ang)*r,py=cy+Math.sin(ang)*r*.8
   c.globalAlpha=fade*(1-.35*band);c.fillStyle=SUN[3];dot(c,px-1,py-1,2+thick,2+thick)
   c.fillStyle=band<.4?SUN[0]:band<.75?SUN[1]:SUN[2];dot(c,px,py,thick+1,thick)}
  if(!reduced)for(let i=0;i<9;i++){const ang=Math.PI*(1.08+i*.105),l=6+Math.round(6*(1-q));c.globalAlpha=fade*.7;c.fillStyle=i%2?SUN[1]:SUN[0]
   for(let d=0;d<l;d+=2)dot(c,cx+Math.cos(ang)*(r+4+d),cy+Math.sin(ang)*(r+4+d)*.8,2,1)}
  for(let i=0;i<(reduced?5:12);i++){const sx=cx+(hash(i*13+2)-.5)*RUSH.area*1.3,rise=q*(12+hash(i*13+4)*18)
   c.globalAlpha=fade*.9;c.fillStyle=SUN[i%4];dot(c,sx,cy-4-rise,2,2)}
  c.globalAlpha=fade*.8;c.fillStyle='#d9c19a';dot(c,cx-r-2,cy-2,5,2);dot(c,cx+r-3,cy-2,5,2)
 }
 c.restore()
}
