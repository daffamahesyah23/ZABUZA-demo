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
// 3×5 glyphs for the registry stamps
const GLYPH={'7':['111','001','010','010','010'],'-':['000','000','111','000','000'],'C':['011','100','100','100','011'],'B':['110','101','110','101','110']}
const stamp=(px,text,x,y,col)=>{[...text].forEach((ch,i)=>GLYPH[ch].forEach((row,r)=>[...row].forEach((v,k)=>v==='1'&&px(col,x+i*4+k,y+r))))}
const lily=(px,x,y,gold=['#7a5a24','#c8a568','#e6c78e'])=>{px(gold[1],x+2,y,2,4);px(gold[2],x+2,y,1,2);px(gold[1],x,y+1,1,3);px(gold[1],x+5,y+1,1,3);px(gold[0],x+1,y+4,4,1);px(gold[0],x+2,y+5,2,1)}
// The registry plate nailed beside a Sendang door: a gold lily over brass stamped 7-C, four bright new nails, and below
// it the water-measure the crown fitted to every house, its needle trembling (drawn live in capital.js).
function plate(){return paint(16,30,(px)=>{
 px('#3a2a1c',0,7,16,14);px('#8a6a34',1,8,14,12);px('#b8923e',1,8,14,1);px('#c9a24a',2,9,12,10);px('#e0bd6a',2,9,12,1);px('#9a7a34',2,18,12,1)
 stamp(px,'7-C',2,11,'#3a2a1c');for(const [a,b] of [[2,9],[13,9],[2,17],[13,17]])px('#fff4d6',a,b)
 px('#3a2a1c',4,0,8,7);px('#6e2c28',5,1,6,5);lily(px,5,0)
 // the measure: a brass cup with a glass face and a dial
 px('#2a2420',4,22,8,8);px('#8a6a34',5,23,6,6);px('#cfe0d8',6,24,4,4);px('#e8f2ee',6,24,2,1);px('#6e2c28',7,22,2,1)
})}
// A crate of royal medicine: pine boards painted maroon on the face, the gold lily, a stencilled 7-C, rope, a straw tuft.
function crate(){return paint(22,17,(px)=>{
 px('#2a1c14',0,2,22,15);px('#6a4a2e',1,3,20,13);px('#8a6540',1,3,20,1);for(const y of [7,11])px('#4a3322',1,y,20,1)
 px('#5a1f1e',3,4,16,11);px('#7a2c28',3,4,16,1);px('#4a1818',3,14,16,1);lily(px,5,6);stamp(px,'7-C',10,8,'#e6c78e')
 px('#b8a06a',0,1,22,1);px('#d8c48e',2,0,3,2);px('#d8c48e',15,0,4,2);px('#c9b47a',8,1,1,1);px('#8a7a4a',0,5,1,8);px('#8a7a4a',21,5,1,8)
 px('#00000050',1,16,21,1)
})}
// The 7-C receiver from the bottom of Sendang's spring: a brass body crowned with the lily, two conduit stubs, a red
// wax seal; the same make as the device on the Heartwood guardian.
function receiver(){return paint(20,14,(px)=>{
 px('#2a2018',3,4,14,10);px('#8a6a34',4,5,12,8);px('#c9a24a',4,5,12,2);px('#6a5028',4,12,12,1)
 px('#2a2018',0,8,4,3);px('#6a5028',0,9,4,1);px('#2a2018',16,8,4,3);px('#6a5028',16,9,4,1)
 lily(px,7,0);px('#9a2a24',12,8,3,3);px('#c4483a',12,8,2,1);stamp(px,'7-C',5,8,'#3a2a1c')
})}
const makers={sheaf:()=>sheaf(),sheafTop:()=>sheaf('top'),sheafBottom:()=>sheaf('bottom'),plate7c:plate,crate7c:crate,receiver}
const origin={sheaf:[7,34],sheafTop:[7,17],sheafBottom:[7,34],plate7c:[8,30],crate7c:[11,17],receiver:[10,14]}
export function drawCapitalProp(c,name,x,y,{rot=0,alpha=1,flash=0}={}){
 const img=cache[name]||(cache[name]=makers[name]());const [ox,oy]=origin[name]
 c.save();c.globalAlpha*=alpha;c.translate(Math.round(x),Math.round(y));if(rot)c.rotate(rot);c.drawImage(img,-ox,-oy)
 if(flash>0){c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,flash*4);c.drawImage(img,-ox,-oy)}
 c.restore()
}
