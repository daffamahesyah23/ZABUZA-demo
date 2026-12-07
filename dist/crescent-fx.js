// Crescent Break over Najwa's frozen `heavy` atlas row. The effect is sixteen frames painted, lit and bloomed in
// pixelcore (tools/pixelcore/crescent): light gathers on the raised blade, a moon-shaped arc sweeps from behind her
// head to the ground in front, a thin crescent wave carries the reach forward, the arc breaks into motes.
const sheet=new Image();sheet.src=new URL('./assets/props/crescent.png',import.meta.url).href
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
