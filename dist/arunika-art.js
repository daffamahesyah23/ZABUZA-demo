// Arunika props and the practice dummy, painted and lit in pixelcore (tools/pixelcore/arunika-props) and cut into
// one atlas. Each rect carries its foot point, so a sprite stands on the ground line at x like every other prop.
import {ARUNIKA_SPRITES} from './arunika-sprites.js'
// Node test runs import this module through props.js, where there is no Image: the atlas then simply never loads.
const atlas=typeof Image==='undefined'?{}:new Image();if(atlas.src!==undefined)atlas.src=new URL('./assets/props/arunika.png',import.meta.url)
export const hasSprite=name=>name in ARUNIKA_SPRITES
export function drawSprite(c,name,x,y,{face=1,alpha=1,rot=0,shadow=true,lift=0}={}){
 const r=ARUNIKA_SPRITES[name];if(!r||!atlas.complete||!atlas.naturalWidth)return
 const [sx,sy,w,h,fx,fy]=r
 c.save();c.imageSmoothingEnabled=false
 if(shadow&&!rot){c.fillStyle='rgba(18,20,14,.32)';c.beginPath();c.ellipse(Math.round(x),Math.round(y)+1,Math.max(5,w*.42),2.2,0,0,Math.PI*2);c.fill()}
 c.globalAlpha*=alpha;c.translate(Math.round(x),Math.round(y));if(rot)c.rotate(rot);if(lift)c.translate(0,lift);c.scale(face<0?-1:1,1)
 c.drawImage(atlas,sx,sy,w,h,-fx,-fy,w,h);c.restore()
}
// Objective props: a jar fills once water has been poured into it.
export function drawArunika(c,kind,x,y,{active=false}={}){drawSprite(c,kind==='jar'?(active?'jarFull':'jarDry'):kind,x,y)}
