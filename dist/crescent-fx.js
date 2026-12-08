// Crescent Break over Najwa's frozen `heavy` atlas row. The effect is sixteen frames painted, lit and bloomed in
// pixelcore (tools/pixelcore/crescent): light gathers on the raised blade, a moon-shaped arc sweeps from behind her
// head to the ground in front, a thin crescent wave carries the reach forward, the arc breaks into motes.
const sheet=new Image();sheet.src=new URL('./assets/props/crescent.png',import.meta.url)
const N=16,CW=120,CH=80,FX=30,FY=72,LENGTH=.59
export function drawCrescent(c,p){
 if(p.action!=='heavy'||!sheet.complete||!sheet.naturalWidth)return
 const i=Math.max(0,Math.min(N-1,Math.round(p.actionTime/LENGTH*(N-1))))
 c.save();c.imageSmoothingEnabled=false;c.translate(Math.round(p.x),Math.round(p.y));c.scale(p.face<0?-1:1,1)
 c.drawImage(sheet,(i%4)*CW,Math.floor(i/4)*CH,CW,CH,-FX,-FY,CW,CH);c.restore()
}
// Afterimages of Najwa during the swing: earlier frames of the same row, a few px behind, faint.
export function crescentGhosts(p){
 if(p.action!=='heavy'||p.actionTime<.17||p.actionTime>.45)return []
 const f=p.face<0?-1:1;return [[.09,.22,-f*9],[.05,.38,-f*5]].map(([back,alpha,dx])=>({progress:Math.max(0,(p.actionTime-back)/p.duration),alpha,dx}))
}
// The plain attack's three-cut string after the Crescent lesson, drawn from the same frozen `light` row: 0 cuts down
// from overhead, 1 plays the row backwards as a rising cut, 2 is a thrust (the level-blade frame held while she lunges).
// Each cut leaves its own short steel trail. Purely visual.
export function comboPose(p){
 if(p.action!=='light'||!p.combo)return null
 const k=Math.min(1,p.actionTime/p.duration),f=p.face<0?-1:1
 if(p.combo===1)return {progress:Math.min(.999,1-k),dx:0}
 const frame=k<.22?1:k<.78?4:k<.9?5:6,lunge=k<.22?-2:k<.78?Math.round(Math.min(1,(k-.22)/.12)*5):2
 return {progress:(frame+.5)/8,dx:f*lunge}
}
export function drawCombo(c,p){
 if(p.action!=='light'||p.combo===undefined||!p.comboShow)return
 const k=Math.min(1,p.actionTime/p.duration),f=p.face<0?-1:1,x=Math.round(p.x),y=Math.round(p.y)
 if(k<.12||k>.85)return
 const head=Math.min(1,(k-.12)/.4),tail=Math.max(0,(k-.36)/.5)
 c.save()
 if(p.combo===2){const from=Math.round(16+26*tail),to=Math.round(16+30*head)
  for(let d=from;d<=to;d+=2){const a=(d-from)/Math.max(1,to-from);c.globalAlpha=.25+.6*a;c.fillStyle=a>.75?'#f4f1df':'#bcd2d0';c.fillRect(x+f*d-(f<0?2:0),y-18,2,d>to-6?2:1)}
  c.globalAlpha=.8*(1-tail);c.fillStyle='#fff6d6';c.fillRect(x+f*(16+30*head)-(f<0?2:0),y-19,2,3)}
 else{const [a0,a1]=p.combo===1?[55,-115]:[-110,45],r=19,cx=x+f*5,cy=y-16
  for(let s=tail;s<=head;s+=.04){const ang=(a0+(a1-a0)*s)*Math.PI/180,px=Math.round(cx+f*Math.cos(ang)*r),py=Math.round(cy+Math.sin(ang)*r),a=(s-tail)/Math.max(.01,head-tail)
   c.globalAlpha=.2+.65*a;c.fillStyle=a>.8?'#f4f1df':'#bcd2d0';c.fillRect(px-1,py-1,2,2)}}
 c.restore()
}
