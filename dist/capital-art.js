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
// The Crown in three gilt frames on the colonnade wall: the same pale face, black hair, gold crown and lily-collared
// maroon robe in each. Only the canvas ages: the left is cracked and yellowed, the middle dimmed, the right still wet.
function portraits(){return paint(92,42,(px)=>{
 // one face, painted three times: a dark green ground, the maroon robe with its gold lily collar, a high crown
 const face=(x,T)=>{
  px(T('#1e2a24'),x+3,3,22,28);px(T('#2a3a32'),x+3,3,22,6);px(T('#24322c'),x+3,24,22,7)
  px(T('#4a161c'),x+4,22,20,9);px(T('#7a2a30'),x+6,21,16,10);px(T('#9a3a3e'),x+7,21,4,9);px(T('#c9a45c'),x+11,22,6,2);px(T('#c9a45c'),x+13,24,2,4);px(T('#e0bd6a'),x+13,22,2,1)
  px(T('#e6c8a8'),x+12,19,4,3)
  px(T('#1a1416'),x+8,7,12,9);px(T('#1a1416'),x+7,10,2,7);px(T('#1a1416'),x+19,10,2,7)
  px(T('#d8b898'),x+9,10,10,10);px(T('#ecd2b4'),x+10,10,6,6);px(T('#c4a080'),x+17,11,2,8)
  px(T('#2a1c1c'),x+11,14,2,1);px(T('#2a1c1c'),x+15,14,2,1);px(T('#1a1416'),x+11,13,2,1);px(T('#1a1416'),x+15,13,2,1)
  px(T('#b88a6e'),x+13,16,2,1);px(T('#9a6a5a'),x+12,18,4,1)
  px(T('#c9a45c'),x+8,6,12,3);px(T('#e6c76e'),x+8,6,12,1);for(const k of [8,11,14,17])px(T('#c9a45c'),x+k+(k===8?0:1),3,2,3);px(T('#9a2a24'),x+13,7,2,1);px(T('#e0bd6a'),x+14,2,1,1)}
 const frame=(x)=>{px('#3a2a10',x,0,28,34);px('#8a6a2a',x+1,1,26,32);px('#c9a24a',x+1,1,26,1);px('#e0bd6a',x+1,1,1,32);px('#5a4218',x+26,2,1,31);px('#5a4218',x+2,32,25,1)
  for(const [a,b] of [[1,1],[25,1],[1,31],[25,31]])px('#f2d888',x+a,b,2,2)}
 const shift=(c,m,a)=>{const n=parseInt(c.slice(1),16);return 'rgb('+[n>>16,n>>8&255,n&255].map((v,i)=>Math.round(v*m[i]+a[i])).join(',')+')'}
 const old=c=>shift(c,[.72,.68,.46],[52,44,16]),dim=c=>shift(c,[.86,.84,.74],[14,12,8])
 frame(0);face(0,old);for(const [a,b,w,h] of [[6,6,1,9],[6,14,7,1],[17,4,1,6],[18,20,6,1],[21,9,1,8],[9,24,1,6],[14,27,5,1]])px('#3a2a18',a,b,w,h)
 frame(32);face(32,dim);frame(64);face(64,c=>c);px('#ffffff',68,5,1,1);px('#ffffff',87,24,1,1);px('#fff4d0',75,11,1,1)
 for(const x of [8,40,72]){px('#3a2a18',x,36,12,6);px('#b8923e',x+1,37,10,4);px('#e0bd6a',x+1,37,10,1);px('#7a5a24',x+3,39,6,1)}
})}
// The one portrait of the Crown on the Upper City's arcade wall, hung in its recessed panel: a deep carved gold frame,
// the same face as ever on a dark green ground, and a brass plaque with the lily under it.
function portrait(){return paint(40,52,(px)=>{
 px('#3a2a10',0,0,40,44);px('#8a6a2a',1,1,38,42);px('#c9a24a',1,1,38,1);px('#e0bd6a',1,1,1,42);px('#5a4218',38,2,1,41);px('#5a4218',2,42,37,1)
 px('#5a4218',3,3,34,38);px('#b08a3a',4,4,32,36);px('#e6c76e',4,4,32,1);px('#e6c76e',4,4,1,36)
 for(const [a,b] of [[1,1],[36,1],[1,40],[36,40]]){px('#f2d888',a,b,3,3);px('#8a6a2a',a+1,b+1,1,1)}
 for(let y=8;y<38;y+=6){px('#e0bd6a',2,y,1,2);px('#7a5a24',37,y,1,2)}
 const X=6,Y=6
 px('#1e2a24',X,Y,28,32);px('#2a3a32',X,Y,28,8);px('#24322c',X,Y+26,28,6);px('#304238',X+2,Y+2,6,4)
 // the robe, the lily collar, the face, the crown
 px('#4a161c',X+3,Y+23,22,9);px('#7a2a30',X+5,Y+22,18,10);px('#9a3a3e',X+6,Y+22,5,10);px('#c9a45c',X+11,Y+23,6,2);px('#c9a45c',X+13,Y+25,2,4);px('#e0bd6a',X+13,Y+23,2,1)
 px('#e6c8a8',X+12,Y+20,4,3)
 px('#1a1416',X+8,Y+8,12,9);px('#1a1416',X+7,Y+11,2,7);px('#1a1416',X+19,Y+11,2,7)
 px('#d8b898',X+9,Y+11,10,10);px('#ecd2b4',X+10,Y+11,6,6);px('#c4a080',X+17,Y+12,2,8)
 px('#2a1c1c',X+11,Y+15,2,1);px('#2a1c1c',X+15,Y+15,2,1);px('#1a1416',X+11,Y+14,2,1);px('#1a1416',X+15,Y+14,2,1)
 px('#b88a6e',X+13,Y+17,2,1);px('#9a6a5a',X+12,Y+19,4,1)
 px('#c9a45c',X+8,Y+7,12,3);px('#e6c76e',X+8,Y+7,12,1);for(const k of [8,11,14,17])px('#c9a45c',X+k+(k===8?0:1),Y+4,2,3);px('#9a2a24',X+13,Y+8,2,1);px('#e0bd6a',X+14,Y+3,1,1)
 px('#ffffff',X+2,Y+1,1,1);px('#fff4d0',X+24,Y+3,1,1)
 // the plaque
 px('#3a2a18',12,45,16,7);px('#b8923e',13,46,14,5);px('#e0bd6a',13,46,14,1);px('#7a5a24',15,48,10,1);px('#5a1c22',19,47,2,3)
})}
// The dispatch device in the healing hall's alcove: a stone pedestal, a brass drum with a glass dial, the lily crest,
// and two brass conduits running down into the floor. Its needle and lamp are drawn live in capital.js.
function dial(){return paint(30,44,(px)=>{
 px('#5a5248',4,32,22,12);px('#cfc4ac',5,32,20,11);px('#e8dcc0',5,32,20,2);px('#a89c84',5,41,20,2);px('#c9a45c',5,36,20,1)
 px('#5a4218',2,20,26,2);px('#8a6a2a',3,38,3,6);px('#c9a24a',3,38,1,6);px('#8a6a2a',24,38,3,6);px('#c9a24a',24,38,1,6)
 px('#3a2a14',5,10,20,22);px('#8a6a2a',6,11,18,20);px('#c9a24a',6,11,18,3);px('#6a5020',6,29,18,2)
 px('#2a2420',8,14,14,13);px('#d8e6e0',9,15,12,11);px('#eef6f2',9,15,12,2);for(const [a,b] of [[10,17],[19,17],[10,23],[19,23],[14,15]])px('#5a5a5a',a,b)
 px('#9a2a24',13,26,4,2)
 px('#3a2a14',10,2,10,9);px('#5a1c22',11,3,8,7);lily(px,12,3)
})}
// Pak Tarno's handcart, side on: a plank bed on one axle, two long shafts to hand height, Sendang's sacks under a
// green tarp lashed with rope. The wheel turns, so capital.js draws it live over the axle at the origin.
function cart(load='sacks'){return paint(60,26,(px)=>{
 px('#2a1c12',4,15,36,5);px('#6a4a2e',5,16,34,3);px('#8a6540',5,16,34,1);for(const x of [10,18,26,34])px('#4a3322',x,16,1,3)
 px('#2a1c12',38,14,22,2);px('#8a6540',38,14,21,1);px('#2a1c12',39,11,1,4)
 px('#2a1c12',3,10,2,7);px('#6a4a2e',3,10,1,6);px('#2a1c12',38,11,2,5)
 if(load==='sacks'){
 for(const [x,w] of [[6,10],[15,11],[25,10]]){px('#8e7a58',x,8,w,8);px('#c8b48a',x+1,8,w-2,6);px('#e0d0a8',x+1,8,w-3,1);px('#7a2a2e',x+4,11,2,2)}
 px('#22382a',7,2,31,10);px('#4f7a5a',8,3,29,8);px('#6e9a74',9,3,27,1);px('#3a5a44',12,4,1,6);px('#3a5a44',22,3,1,7);px('#3a5a44',31,4,1,6)
 px('#c8b48a',6,10,6,4);px('#e0d0a8',6,10,5,1)
 px('#b89a5a',7,7,31,1);px('#d8bc7a',14,7,1,1);px('#b89a5a',20,2,1,13);px('#d8bc7a',20,5,1,1)}
 // the other carters' loads: woven baskets of mangoes, bolts of cloth, clay jars in straw
 if(load==='fruit')for(const [x,h] of [[6,9],[17,10],[28,9]]){px('#5a3e20',x,15-h,10,h);px('#9a7442',x+1,16-h,8,h-2);px('#c39a5d',x+1,16-h,8,1);for(let k=0;k<3;k++){px('#c88a2a',x+1+k*3,13-h,3,3);px('#e8b840',x+1+k*3,13-h,2,1);px('#5f8a3e',x+2+k*3,12-h,1,1)}}
 if(load==='cloth')for(const [x,col,lit] of [[6,'#7a2a34','#a8424e'],[14,'#2e5a6a','#4a8296'],[22,'#a88a2a','#d0b048'],[30,'#5a4a7a','#7c6aa0']]){px('#2a1c12',x,6,7,10);px(col,x+1,7,5,8);px(lit,x+1,7,5,1);px('#eee2c6',x+3,8,1,6)}
 if(load==='jars')for(const [x,h] of [[7,10],[17,12],[28,10]]){px('#d8c48a',x-1,13,12,3);px('#3a2416',x+1,15-h,8,h);px('#9a5a36',x+2,16-h,6,h-2);px('#c07a4a',x+2,16-h,2,h-3);px('#3a2416',x+3,14-h,4,2);px('#b06a40',x+3,14-h,3,1)}
})}
// The Royal Archive's card catalogue: a walnut cabinet on turned legs, four rows of small drawers with cream label
// cards and brass pulls, a brass rail along the top with the lily at its centre.
function catalogue(){return paint(30,36,(px)=>{
 px('#1e140e',1,4,28,26);px('#3e2a1c',2,5,26,24);px('#523826',2,5,26,1);px('#2e1f15',27,5,1,24)
 px('#5a4218',0,2,30,3);px('#b08a3a',1,2,28,1);px('#c9a24a',12,0,6,3);px('#e0bd6a',14,0,2,1);px('#5a1c22',13,1,4,1)
 for(let r=0;r<4;r++)for(let k=0;k<3;k++){const x=3+k*8,y=7+r*5.5|0;px('#2e1f15',x,y,8,5);px('#6a4a32',x+1,y,6,4);px('#7a5a3e',x+1,y,6,1)
  px('#e8dcc0',x+2,y+1,4,1);px('#c9a24a',x+3,y+3,2,1)}
 px('#2e1f15',3,30,2,6);px('#523826',3,30,1,5);px('#2e1f15',25,30,2,6);px('#523826',25,30,1,5);px('#1e140e',2,29,26,1)
 px('#00000040',1,35,28,1)
})}
// A drafting lectern: a slanted oak top with a pinned blueprint, a brass reading lamp on a swing arm (its glow is drawn
// live in capital.js), a stool's worth of height so the sheet sits at Najwa's eye.
function lectern(){return paint(26,34,(px)=>{
 px('#2e2017',11,16,4,17);px('#6a4a2e',12,16,2,16);px('#2e2017',6,31,14,3);px('#8a6540',7,31,12,1)
 px('#2e2017',2,10,22,7);px('#6a4a2e',3,10,20,5);px('#8a6540',3,10,20,1);px('#4a3322',3,15,20,1)
 px('#c8d6e0',5,5,15,7);px('#e2ecf0',5,5,15,1);px('#2a4a7a',7,7,9,1);px('#2a4a7a',9,7,1,4);px('#2a4a7a',13,9,5,1);px('#c4b08a',14,10,5,1)
 px('#5a4218',21,3,2,9);px('#c9a24a',21,3,1,9);px('#5a4218',17,1,6,2);px('#b08a3a',15,1,4,3);px('#e0bd6a',16,1,2,1);px('#fff2c8',15,4,3,1)
})}
const makers={catalogue,lectern,portraits,portrait,dial,cart:()=>cart(),cartFruit:()=>cart('fruit'),cartCloth:()=>cart('cloth'),cartJars:()=>cart('jars'),sheaf:()=>sheaf(),sheafTop:()=>sheaf('top'),sheafBottom:()=>sheaf('bottom'),plate7c:plate,crate7c:crate,receiver}
const origin={catalogue:[15,36],lectern:[13,34],portraits:[46,42],portrait:[20,52],dial:[15,44],cart:[22,20],cartFruit:[22,20],cartCloth:[22,20],cartJars:[22,20],sheaf:[7,34],sheafTop:[7,17],sheafBottom:[7,34],plate7c:[8,30],crate7c:[11,17],receiver:[10,14]}
export function drawCapitalProp(c,name,x,y,{rot=0,alpha=1,flash=0,flip=false}={}){
 const img=cache[name]||(cache[name]=makers[name]());const [ox,oy]=origin[name]
 c.save();c.globalAlpha*=alpha;c.translate(Math.round(x),Math.round(y));if(flip)c.scale(-1,1);if(rot)c.rotate(rot);c.drawImage(img,-ox,-oy)
 if(flash>0){c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,flash*4);c.drawImage(img,-ox,-oy)}
 c.restore()
}
