// Chapter III props, painted procedurally in whole px and cached as small canvases. Each sprite's origin is the
// centre of its foot on the ground line; sizes are set against Najwa's ~25 px chibi.
const cache={}
const ramp={reed:['#4c4a2a','#6f6a35','#958c44','#bfb062','#ddd08a'],wood:['#2e2017','#4a3322','#6a4a2e','#8a6540'],
 cloth:['#8f7c5c','#cbb994','#eee2c6']}
function paint(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');fn((col,a,b,cw=1,ch=1)=>{x.fillStyle=col;x.fillRect(a,b,cw,ch)},x);return c}
// A roadside practice sheaf: dried reeds bound to a stake with two cream strips. `half` 'top' or 'bottom' for the cut.
function sheaf(half){return paint(14,34,(px)=>{
 const top=half==='bottom'?17:0,bottom=half==='top'?17:34
 for(let y=top;y<bottom;y++){
  if(y>=26){px(ramp.wood[1],6,y,2,1);px(ramp.wood[3],6,y,1,1);continue}
  const bulge=y<3?2:y<6?4:y<22?5:4,l=7-bulge,r=7+bulge
  for(let x=l;x<r;x++){const stalk=(x*7+((y>>2)*3))%5,lit=x<7?1:0,col=stalk===0?ramp.reed[0]:ramp.reed[Math.min(4,1+lit+(stalk>2?1:0))];px(col,x,y)}
  if(y<4&&(y+1)%2===0)px(ramp.reed[4],l+1+y,y-0);if(y<3)px(ramp.reed[2],r-1,y+1)
  if(y===8||y===9||y===19||y===20){for(let x=l;x<r;x++)px(x<7?ramp.cloth[2]:ramp.cloth[1],x,y);px(ramp.cloth[0],r-1,y)}
 }
 if(half!=='top')px('#00000040',3,33,8,1)
})}
const makers={sheaf:()=>sheaf(),sheafTop:()=>sheaf('top'),sheafBottom:()=>sheaf('bottom')}
const origin={sheaf:[7,34],sheafTop:[7,17],sheafBottom:[7,34]}
export function drawCapitalProp(c,name,x,y,{rot=0,alpha=1,flash=0}={}){
 const img=cache[name]||(cache[name]=makers[name]());const [ox,oy]=origin[name]
 c.save();c.globalAlpha*=alpha;c.translate(Math.round(x),Math.round(y));if(rot)c.rotate(rot);c.drawImage(img,-ox,-oy)
 if(flash>0){c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,flash*4);c.drawImage(img,-ox,-oy)}
 c.restore()
}
