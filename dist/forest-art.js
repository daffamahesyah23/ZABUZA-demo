// Draw at the same integer-pixel scale used by Chapter I props.
function cog(p,x,y,r,frame=0){
 const points=[]
 for(let i=0;i<40;i++){const ang=i*Math.PI/20+frame*.045,rad=r*(i%4===1||i%4===2?1:.79);points.push([Math.round(x+Math.cos(ang)*rad),Math.round(y+Math.sin(ang)*rad)])}
 p.poly('#453e32',points);p.poly('#b99b67',points.map(([a,b])=>[x+Math.round((a-x)*.87),y+Math.round((b-y)*.87)]))
 p.box('#76654d',x-3,y-3,7,7);p.box('#494b42',x-2,y-2,4,4);p.box('#dfc99a',x-2,y-3,4)
}
function flask(p,x=0,y=0){p.poly('#3e493e',[[x-3,y-14],[x+3,y-14],[x+3,y-9],[x+6,y-6],[x+5,y],[x-5,y],[x-6,y-6],[x-3,y-9]]);p.box('#c4d0ba',x-3,y-9,6,7);p.box('#a55e4e',x-4,y-6,8,5);p.box('#dfbb8a',x-3,y-15,6,3);p.box('#eee3c3',x-3,y-7,1,3)}
function bowl(p,x){
 p.poly('#3d4239',[[x-7,-8],[x+7,-8],[x+5,-2],[x+1,0],[x-2,0],[x-6,-3]])
 p.box('#979b81',x-7,-9,14,2);p.box('#737e66',x-5,-6,10,2);p.box('#bcb598',x-4,-8,7)
}

// Chapter II objective objects, redrawn (2026-12-07) after the pixelcore method: each object is a silhouette
// that reads at 1×, a material ramp of four or five steps lit from the upper left, a one-pixel ink edge as
// the cast wears, clusters of two pixels or more, and a contact shadow so it sits on the ground.
export const R={
 ink:'#1f2220',shadow:'#1a2418',
 rattan:['#4a3119','#7a5530','#a0743f','#c4955a','#e0b878'],
 crust:['#5a2f14','#8a4f22','#c07a3a','#e2a55c','#f6d08e'],
 linen:['#7e6f58','#bba98a','#e6d8b8','#fbf3dc'],
 glass:['#1f3b36','#2f5e55','#4f9484','#86c8b2','#e1f6ea'],
 cork:['#5c3f23','#8f6a40','#c09a64'],
 oak:['#3a2616','#5d4026','#83603b','#a98253','#cfa874'],
 steel:['#2a2f33','#4d555a','#7d878b','#b4bec0','#eef3ee'],
 brass:['#3d2a14','#6e4e24','#a37a3a','#d2a85a','#f2d896'],
 bronze:['#2a2118','#5e4526','#8f6a37','#c09553','#ead08a'],
 iron:['#1f2422','#454c47','#6f776f','#9fa79c','#d6dccf'],
 hemp:['#3d2c1b','#6e5232','#9c7a4b','#c9a56e','#e6cc96'],
 leather:['#2e1c12','#5a3a26','#7d5537'],
 stone:['#2c302c','#4f564f','#737b70','#9aa194'],
 grass:['#2f4a22','#4b6e30','#6f9443']
}
// Ground contact: a soft two-tone shadow the width of the object.
function contact(p,x0,x1,y=0){p.box(R.shadow+'99',x0+1,y,x1-x0-1,1);p.box(R.shadow+'55',x0,y+1,x1-x0+1,1)}
// Any mask, filled with a ramp lit from the upper left and edged in ink wherever a neighbour is outside it.
// `normal(x,y)` gives the surface's lean toward the light (-1 shade … 1 lit) at that pixel.
export function solid(p,cx,cy,r,ramp,inside,normal){
 // The ink edge sits just outside the mask, so thin parts (teeth, strands) keep their colour.
 for(let y=-r-2;y<=r+2;y++)for(let x=-r-2;x<=r+2;x++)if(!inside(x,y)&&(inside(x-1,y)||inside(x+1,y)||inside(x,y-1)||inside(x,y+1)))p.box(R.ink,cx+x,cy+y)
 for(let y=-r-1;y<=r+1;y++)for(let x=-r-1;x<=r+1;x++){
  if(!inside(x,y))continue
  const k=Math.max(-1,Math.min(1,normal(x,y))),step=1+Math.round((k*.5+.5)*(ramp.length-2))
  p.box(ramp[Math.min(ramp.length-1,step)],cx+x,cy+y)
 }
}
const toward=(x,y,r)=>(-(x+.5)-(y+.5))/(Math.SQRT2*r)
export function litDisc(p,cx,cy,r,ramp,{inner=0}={}){
 solid(p,cx,cy,Math.ceil(r),ramp,(x,y)=>{const d=Math.hypot(x+.5,y+.5);return d<=r&&d>=inner},(x,y)=>toward(x,y,r))
}
// A gear standing on edge: square teeth on a turned rim, a dark recess with spokes, a keyed hub.
export function gearArt(p,cx,cy,r,teeth,ramp,turn=0){
 const root=r-2.2,spokes=4
 const tooth=(x,y)=>{const d=Math.hypot(x+.5,y+.5);if(d<=root)return true;if(d>r)return false
  const a=((Math.atan2(y+.5,x+.5)/(2*Math.PI)*teeth+turn)%1+1)%1;return a>.18&&a<.62}
 solid(p,cx,cy,Math.ceil(r),ramp,tooth,(x,y)=>toward(x,y,r)*1.2)
 const web=root-2.2,hub=r>8?3:2
 if(web>hub+.5)for(let y=-Math.ceil(web);y<=web;y++)for(let x=-Math.ceil(web);x<=web;x++){
  const d=Math.hypot(x+.5,y+.5);if(d>web||d<hub+.6)continue
  const a=((Math.atan2(y+.5,x+.5)/(2*Math.PI)*spokes+turn*.4)%1+1)%1;if(a<.24)continue
  // The recess is in its own shade: darker toward the lit side of the rim that overhangs it.
  p.box(toward(x,y,web)>.2?ramp[0]:ramp[1],cx+x,cy+y)
 }
 litDisc(p,cx,cy,hub+.4,ramp);p.box(R.ink,cx,cy,1,1)
 p.box(ramp[ramp.length-1],cx-Math.round(root*.55),cy-Math.round(root*.7),2,1)
}
function tuft(p,x,y,h=3){p.box(R.grass[0],x,y-h+1,1,h);p.box(R.grass[1],x+1,y-h,1,h+1);p.box(R.grass[2],x+2,y-h+2,1,h-1)}
export const objectArt={
 // Travel bread: two crusty loaves in a woven rattan basket with a linen cloth over the rim.
 breadBasket(p){
  contact(p,-10,10)
  p.poly(R.ink,[[-9,-9],[9,-9],[8,-1],[6,0],[-6,0],[-8,-1]])
  p.poly(R.rattan[2],[[-8,-8],[8,-8],[7,-2],[5,-1],[-5,-1],[-7,-2]])
  for(let y=-7;y<=-3;y+=2)for(let x=-6;x<=4;x+=4){const o=(y/2)%2?2:0;if(x+o<5)p.box(R.rattan[3],x+o,y,2,1);if(x+o+2<5)p.box(R.rattan[1],x+o+2,y+1,2,1)}
  p.box(R.rattan[1],4,-7,3,5);p.box(R.rattan[0],5,-6,2,4)
  // Loaves above the rim, lit from the upper left, with scored crusts.
  p.poly(R.ink,[[-7,-9],[-6,-13],[-2,-15],[2,-13],[2,-9]]);p.poly(R.crust[2],[[-6,-9],[-5,-12],[-2,-14],[1,-12],[1,-9]])
  p.box(R.crust[3],-5,-13,3,2);p.box(R.crust[4],-4,-14,2,1);p.box(R.crust[1],0,-11,1,2);p.line(R.crust[4],-4,-11,-2,-12)
  p.poly(R.ink,[[0,-9],[2,-14],[6,-15],[8,-12],[8,-9]]);p.poly(R.crust[2],[[1,-9],[3,-13],[6,-14],[7,-12],[7,-9]])
  p.box(R.crust[3],3,-13,3,1);p.box(R.crust[4],4,-14,2,1);p.box(R.crust[1],6,-11,1,2);p.line(R.crust[4],3,-11,5,-12)
  // Rim band.
  p.box(R.ink,-9,-10,18,1);p.box(R.rattan[4],-8,-9,16,1);p.box(R.rattan[1],-8,-8,16,1)
  // Linen cloth folded over the left of the rim and hanging down the side.
  p.poly(R.ink,[[-10,-11],[-4,-11],[-5,-7],[-8,-3],[-10,-5]]);p.poly(R.linen[2],[[-9,-10],[-5,-10],[-6,-7],[-8,-4],[-9,-6]])
  p.box(R.linen[3],-8,-10,2,1);p.box(R.linen[1],-7,-7,1,2);p.box('#b5483a',-9,-6,1,1);p.box('#b5483a',-7,-9,1,1)
 },
 // Two corked travel tonics standing in a little slatted tray.
 tonicCrate(p){
  contact(p,-9,9)
  const bottle=(x,h)=>{
   p.box(R.ink,x-3,-h-1,7,h-2);p.box(R.ink,x-2,-h-4,5,4)
   p.box(R.glass[1],x-2,-h,5,h-4);p.box(R.glass[2],x-2,-h+3,5,h-7);p.box(R.glass[3],x-2,-h+3,2,h-7)
   p.box(R.glass[4],x-2,-h+1,1,h-6);p.box(R.glass[0],x+2,-h,1,h-4)
   p.box(R.glass[1],x-1,-h-3,3,3);p.box(R.glass[3],x-1,-h-3,1,2)
   p.box(R.cork[1],x-1,-h-5,3,2);p.box(R.cork[2],x-1,-h-5,2,1);p.box(R.ink,x-2,-h-6,5,1);p.box(R.cork[0],x+1,-h-4,1,1)
   p.box(R.linen[2],x-2,-h+5,5,2);p.box(R.linen[1],x+1,-h+6,1,1)
  }
  bottle(-3,13);bottle(4,11)
  // Tray: two oak slats and end blocks in front of the bottles' feet.
  p.box(R.ink,-9,-5,18,5);p.box(R.oak[2],-8,-4,16,2);p.box(R.oak[3],-8,-4,16,1);p.box(R.oak[1],-8,-2,16,2)
  p.box(R.oak[4],-8,-4,3,1);p.box(R.oak[0],-1,-4,1,4);p.box(R.oak[0],-9,-1,18,1)
 },
 // Daffa's sword after the Guardian: snapped near the guard, the tip lying a hand's width away.
 brokenSword(p){
  contact(p,-16,14)
  // Grip, brass guard and pommel.
  p.box(R.ink,-16,-4,4,4);p.box(R.brass[3],-15,-3,2,2);p.box(R.brass[4],-15,-3,1,1)
  p.box(R.ink,-12,-3,6,3);p.box(R.leather[1],-12,-2,6,1);p.box(R.leather[2],-11,-2,1,1);p.box(R.leather[2],-9,-2,1,1)
  p.box(R.ink,-6,-7,3,8);p.box(R.brass[2],-5,-6,1,6);p.box(R.brass[4],-5,-6,1,2)
  // Blade stub with a jagged break.
  p.box(R.ink,-3,-4,9,4);p.box(R.steel[2],-3,-3,8,2);p.box(R.steel[3],-3,-3,8,1);p.box(R.steel[4],-2,-3,3,1)
  p.box(R.ink,5,-4,1,1);p.box(R.steel[1],5,-2,1,1);p.box(R.ink,6,-3,1,2)
  // The loose tip, angled, with its own broken end facing the stub.
  p.poly(R.ink,[[8,-2],[9,-5],[17,-7],[20,-7],[17,-4],[9,-1]])
  p.line(R.steel[3],9,-4,17,-6);p.line(R.steel[2],9,-3,17,-5);p.box(R.steel[4],12,-5,3,1);p.box(R.steel[1],10,-2,6,1)
  tuft(p,-18,0,3);tuft(p,20,0,4)
 },
 // The drive gear: a broad bronze wheel propped against a river stone, half in the grass.
 driveGear(p){
  contact(p,-12,12)
  p.poly(R.ink,[[3,0],[4,-6],[8,-9],[12,-7],[13,0]]);p.poly(R.stone[2],[[4,-1],[5,-6],[8,-8],[11,-6],[12,-1]]);p.box(R.stone[3],6,-7,3,1);p.box(R.stone[1],10,-4,2,3)
  gearArt(p,-2,-11,8.6,10,R.bronze,.2)
  tuft(p,-10,0,3);tuft(p,-4,0,4);tuft(p,4,0,3)
 },
 // The small transmission gear: iron, lying tipped in the grass.
 smallGear(p){
  contact(p,-7,7)
  gearArt(p,0,-7,5.4,7,R.iron,.35)
  tuft(p,-6,0,3);tuft(p,2,0,4)
 },
 // The spare rope: a hemp coil lying on the ground, two turns high, seen from just above, its end trailing.
 ropeCoil(p){
  contact(p,-11,13)
  // Three stacked turns, each a two-pixel strand around a dark centre, the top turn last.
  p.poly('#2b2015',[[-6,-8],[6,-8],[7,-6],[6,-4],[-6,-4],[-7,-6]])
  const turn=(cy,rx,ry)=>{
   const e=(x,y,a,b)=>((x+.5)/a)**2+((y+.5)/b)**2<=1
   solid(p,0,cy,rx,R.hemp,(x,y)=>e(x,y,rx,ry)&&!e(x,y,rx-2.2,ry-2),(x,y)=>-(y+.5)/ry*.9)
   for(let a=.2;a<Math.PI*2;a+=Math.PI/7){const x=Math.round(Math.cos(a)*(rx-1.1)),y=Math.round(Math.sin(a)*(ry-1));p.box(Math.sin(a)<0?R.hemp[4]:R.hemp[1],x,cy+y,1,1)}
  }
  turn(-2,10,3.6);turn(-4,9.5,3.4);turn(-6,9,3.2)
  p.line(R.ink,9,-2,13,0);p.line(R.hemp[3],9,-3,12,-1);p.box(R.hemp[4],13,-1,1,1);p.box(R.hemp[2],12,0,2,1)
 },
 // The locking pin: a forged iron pin with a ring head, laid on a flat river stone.
 lockPin(p){
  contact(p,-10,10)
  solid(p,0,-2,10,R.stone,(x,y)=>Math.abs(y+.5)<=1.6&&Math.abs(x+.5)<=10-Math.abs(y+.5),(x,y)=>-(y+.5)*.6-(x+.5)/12)
  solid(p,2,-5,8,R.iron,(x,y)=>(y===-1||y===0)&&x>=-4&&x<=8||x===8&&y===1,(x,y)=>y<0?.8:-.4)
  solid(p,-5,-6,4,R.iron,(x,y)=>{const d=Math.hypot(x+.5,y+.5);return d<=3.4&&d>=1.5},(x,y)=>toward(x,y,3.4))
 },
 // The brake lever: an iron-shod oak bar with a leather grip and a red-painted tip, leaning on a stump.
 brakeLever(p){
  contact(p,-9,9)
  p.poly(R.ink,[[2,0],[2,-7],[4,-8],[8,-8],[9,-7],[9,0]]);p.box(R.oak[2],3,-7,5,7);p.box(R.oak[4],3,-7,5,1);p.box(R.oak[3],4,-6,1,5);p.box(R.oak[1],7,-6,1,6)
  p.box(R.oak[0],4,-7,3,1)
  for(let i=0;i<16;i++){const x=-7+Math.round(i*.75),y=-1-i;p.box(R.ink,x-1,y,4,1);p.box(i>10?R.leather[1]:R.oak[2],x,y,2,1);p.box(i>10?R.leather[2]:R.oak[4],x,y,1,1)}
  p.box(R.ink,-8,-3,4,3);p.box(R.iron[2],-7,-2,2,1);p.box(R.iron[3],-7,-2,1,1)
  p.box(R.ink,3,-19,4,3);p.box('#a3392b',4,-18,2,1);p.box('#d4604a',4,-18,1,1)
 },
 // The raft winch on the jetty: a timber frame, a rope drum and a crank. Before the repair its bearings
 // stand empty and the rope hangs slack; repaired, the gears mesh and turn.
 jettyWinch(p,v,on,f){
  contact(p,-16,18)
  p.box(R.ink,-16,-4,34,4);p.box(R.oak[2],-15,-3,32,2);p.box(R.oak[4],-15,-3,32,1);p.box(R.oak[0],-15,-1,32,1)
  for(const x of [-12,11]){p.box(R.ink,x-1,-22,5,19);p.box(R.oak[2],x,-21,3,18);p.box(R.oak[4],x,-21,1,18);p.box(R.oak[1],x+2,-20,1,17)}
  p.box(R.ink,-13,-24,29,3);p.box(R.oak[3],-12,-23,27,1)
  // Rope drum between the posts.
  p.box(R.ink,-8,-17,17,8);p.box(R.oak[2],-7,-16,15,6);p.box(R.oak[3],-7,-16,15,1)
  for(let x=-6;x<8;x+=3){p.box(R.hemp[3],x+(on?f%3:0),-15,2,4);p.box(R.hemp[1],x+1+(on?f%3:0),-12,1,1)}
  if(on){
   gearArt(p,-11,-13,6.2,10,R.bronze,f/4);gearArt(p,-3,-6,3.6,6,R.iron,-f/4)
   p.line(R.ink,16,-13,21,-17);p.line(R.iron[3],16,-14,20,-17);p.box(R.leather[1],20,-19,3,3)
   p.line(R.hemp[2],8,-14,18,-30)
  }else{
   // Empty bearing plates and a slack rope end on the boards.
   for(const [x,y] of [[-11,-13],[-3,-6]]){p.box(R.ink,x-2,y-2,5,5);p.box(R.iron[1],x-1,y-1,3,3);p.box(R.ink,x,y,1,1)}
   p.line(R.hemp[2],8,-12,12,-3);p.line(R.hemp[2],12,-3,17,-1)
  }
 }
}

// The abandoned royal shipment (Abandoned Royal Supplies): every piece carries the same gold crest.
const crest=(p,x,y,ink=R.ink)=>{p.box(ink,x-3,y-1,7,5);p.box(R.brass[3],x-2,y,5,3);p.box(R.brass[4],x-2,y,1,1);p.box(R.brass[4],x,y-1,1,1);p.box(R.brass[4],x+2,y,1,1);p.box(R.brass[1],x-1,y+2,3,1)}
export const supplyArt={
 // Three dispensary bottles, emptied; one lies on its side. Each wears a wax royal stamp.
 medicineBottles(p){
  contact(p,-12,12)
  const bottle=(x,h)=>{
   p.box(R.ink,x-3,-h-1,7,h+1);p.box(R.ink,x-2,-h-4,5,4)
   p.box(R.glass[1],x-2,-h,5,h-1);p.box(R.glass[3],x-2,-h+1,1,h-3);p.box(R.glass[4],x-2,-h+2,1,2);p.box(R.glass[0],x+2,-h,1,h-1)
   p.box(R.glass[2],x-1,-h-3,3,3);p.box(R.glass[4],x-1,-h-3,1,1)
   p.box('#8f2f28',x-2,-h+4,5,3);p.box('#c4483a',x-2,-h+4,3,1);p.box(R.brass[3],x,-h+5,1,1)
  }
  bottle(-7,12);bottle(0,15)
  // The fallen bottle, neck toward Najwa, empty and unstoppered.
  p.box(R.ink,3,-6,11,6);p.box(R.ink,14,-5,3,4)
  p.box(R.glass[1],4,-5,10,4);p.box(R.glass[3],4,-5,9,1);p.box(R.glass[4],5,-5,2,1);p.box(R.glass[0],4,-2,10,1)
  p.box(R.glass[2],14,-4,2,2);p.box('#8f2f28',7,-5,3,4);p.box(R.brass[3],8,-4,1,1)
  // Its cork rolled away.
  p.box(R.ink,17,-3,4,3);p.box(R.cork[1],18,-2,2,1);p.box(R.cork[2],18,-2,1,1)
 },
 // A pried-open medicine crate: lid leaning on the side, straw nests with no doses, crest burnt into the slats.
 medicineCrate(p){
  contact(p,-15,16)
  // Lid propped against the right side.
  p.poly(R.ink,[[10,-21],[15,-22],[19,0],[13,0]]);p.poly(R.oak[2],[[11,-20],[14,-21],[18,-1],[14,-1]])
  p.line(R.oak[4],12,-19,15,-3);p.box(R.oak[0],13,-12,4,1);p.box(R.iron[2],13,-18,1,1);p.box(R.iron[2],16,-5,1,1)
  // Box.
  p.box(R.ink,-14,-15,26,16);p.box(R.oak[2],-13,-14,24,14)
  for(const y of [-14,-9,-4]){p.box(R.oak[3],-13,y,24,1);p.box(R.oak[1],-13,y+4,24,1)}
  p.box(R.oak[4],-13,-14,6,1);p.box(R.oak[1],-13,-14,1,14);p.box(R.oak[0],10,-14,1,14)
  p.box(R.iron[1],-13,-14,2,14);p.box(R.iron[3],-13,-14,1,1);p.box(R.iron[1],8,-14,2,14)
  crest(p,-2,-8)
  // Straw packing spilling over the rim, the slots between it empty and dark.
  p.box(R.ink,-13,-17,24,2);p.box(R.hemp[3],-12,-17,22,2)
  for(const x of [-9,-3,3])p.box(R.oak[0],x,-17,3,2)
  for(const [x,y,c] of [[-14,-18,4],[-8,-19,3],[-1,-19,4],[5,-18,3],[9,-17,4]])p.line(R.hemp[c],x,y,x+3,y-1)
  p.line(R.hemp[4],-12,-17,-15,-14);p.line(R.hemp[3],-15,-14,-16,-10);p.line(R.hemp[3],-4,0,-9,1);p.line(R.hemp[4],2,0,6,1)
 },
 // The shipping manifest: a ledger lying open on a small crate, a ribbon and the royal seal on its corner.
 shipmentDoc(p){
  contact(p,-11,11)
  p.box(R.ink,-10,-11,20,11);p.box(R.oak[2],-9,-10,18,10);p.box(R.oak[3],-9,-10,18,1);p.box(R.oak[1],-9,-5,18,1);p.box(R.oak[0],-9,-1,18,1)
  p.box(R.oak[1],-9,-10,1,10);p.box(R.oak[1],8,-10,1,10)
  // Open pages, the right one turned up, writing in ruled lines.
  p.poly(R.ink,[[-10,-12],[-1,-14],[0,-12],[1,-14],[11,-12],[10,-10],[-9,-10]])
  p.poly(R.linen[2],[[-9,-12],[-1,-13],[-1,-11],[-8,-11]]);p.poly(R.linen[3],[[1,-13],[10,-12],[9,-11],[1,-11]])
  for(const x of [-7,-4])p.box(R.linen[0],x,-12,2,1);for(const x of [3,6])p.box(R.linen[1],x,-12,2,1)
  p.box(R.linen[0],-1,-13,1,3)
  // Red ribbon and wax seal hanging from the right page.
  p.line('#9a3329',8,-11,9,-7);p.box(R.ink,8,-8,4,4);p.box('#b5483a',9,-7,2,2);p.box(R.brass[3],9,-7,1,1)
 },
 // The torn royal banner on a snapped pole, crest in gold thread, frayed hem stirring in the wind.
 oldBanner(p,v,on,f=0){
  contact(p,-5,6)
  // Pole: split near the top, a broken finial on the ground.
  p.box(R.ink,-3,-38,4,38);p.box(R.oak[2],-2,-37,2,37);p.box(R.oak[4],-2,-37,1,20);p.box(R.oak[1],-1,-12,1,12)
  p.box(R.ink,-4,-39,3,2);p.box(R.oak[3],-3,-39,1,1)
  p.box(R.ink,3,-3,5,3);p.box(R.brass[2],4,-2,3,1);p.box(R.brass[4],4,-2,1,1)
  // Cloth: hangs from a crossbar, its torn tail swinging one pixel per frame.
  const w=[0,1,1,0][f%4]
  p.box(R.ink,-3,-37,22,2);p.box(R.oak[3],-2,-37,20,1)
  const hem=[[18,-35],[19+w,-24],[16+w,-19],[14+w,-22],[12+w,-15],[9,-19],[6,-14],[4,-18],[1,-16],[1,-35]]
  p.poly(R.ink,hem.map(([x,y])=>[x+(x>2?1:0),y+(y>-30?1:0)]))
  p.poly('#7a3b32',hem);p.poly('#9b4a3d',[[2,-35],[17,-35],[17,-31],[2,-28]]);p.box('#b85c48',2,-34,6,1)
  p.box('#5c2a24',15,-33,2,9);p.box('#5c2a24',8,-20,3,2)
  // Gold trim and the crest.
  p.box(R.brass[3],2,-33,15,1);crest(p,9,-28)
  // A rip through the middle with loose threads.
  p.box('#3a1d18',12,-24,2,4);p.box(R.brass[3],13,-21,1,2);p.box(R.brass[2],7,-17,1,2)
 }
}

// Arunika Waterworks: the green spring pipes of the board, in the world at the characters' scale.
const GP={ink:'#2f5418',dark:'#5c9a2a',body:'#86c847',lit:'#b4e27a'},AQ={deep:'#2f78c4',body:'#4d9be0',lit:'#7cc0f0',foam:'#d2ecfb'}
function gpipe(p,x,y,w,h){p.box(GP.ink,x-1,y-1,w+2,h+2);p.box(GP.body,x,y,w,h);if(w>h){p.box(GP.lit,x,y,w,1);p.box(GP.dark,x,y+h-1,w,1)}else{p.box(GP.lit,x,y,1,h);p.box(GP.dark,x+w-1,y,1,h)}}
function collar(p,x,y,w,h){p.box(GP.ink,x-1,y-1,w+2,h+2);p.box(GP.dark,x,y,w,h);p.box(GP.lit,x,y,w,1)}
export const waterArt={
 // The waterworks plan: a weathered sheet pinned to a post, its pipe runs inked in green and blue.
 pipeDiagram(p){
  contact(p,-4,4)
  p.box(R.ink,-2,-30,4,30);p.box(R.oak[2],-1,-29,2,29);p.box(R.oak[4],-1,-29,1,12)
  p.box(R.ink,-11,-31,22,17);p.box(R.linen[2],-10,-30,20,15);p.box(R.linen[3],-10,-30,20,1);p.box(R.linen[1],-10,-16,20,1)
  p.box(R.linen[1],9,-30,1,15);p.box(R.linen[0],-10,-17,4,2)
  p.box('#5c9a2a',-8,-26,7,1);p.box('#5c9a2a',-2,-26,1,6);p.box('#5c9a2a',-2,-21,9,1);p.box('#5c9a2a',6,-27,1,6)
  p.box(AQ.deep,-9,-27,2,3);p.box('#8b4a3a',6,-28,3,2);p.box(R.linen[0],-6,-23,2,1);p.box(R.linen[0],2,-25,3,1)
  p.box(R.brass[3],-1,-31,2,2);p.box(R.brass[4],-1,-31,1,1)
 },
 // The spring cistern: a mossy stone basin brimming with water, a green pipe leaving it low on one side.
 springCistern(p,v,on,f=0){
  contact(p,-15,16)
  p.box(R.ink,-15,-15,30,15);p.box(R.stone[2],-14,-14,28,13);p.box(R.stone[3],-14,-14,28,2);p.box(R.stone[1],-14,-2,28,1)
  for(const [x,y] of [[-8,-10],[2,-11],[-3,-6],[8,-6],[-12,-6]])p.box(R.stone[1],x,y,5,1)
  p.box(R.ink,-13,-17,26,3);p.box(AQ.deep,-12,-17,24,2);p.box(AQ.body,-11,-17,22,1)
  for(let i=0;i<4;i++)p.box(AQ.lit,-10+((i*6+f*3)%20),-17,2,1)
  p.box(R.grass[1],-15,-16,5,2);p.box(R.grass[2],-14,-16,3,1);p.box(R.grass[1],10,-3,5,2)
  gpipe(p,14,-7,8,4);collar(p,14,-8,2,6);p.box(AQ.body,22,-6,1,2);p.box(AQ.foam,22,-6,1,1)
 },
 // Where the pipes meet: a manifold of green elbows and tees on a timber rack, a red valve wheel on top.
 pipeManifold(p,v,on,f=0){
  contact(p,-17,17)
  p.box(R.ink,-17,-6,34,6);p.box(R.oak[2],-16,-5,32,4);p.box(R.oak[3],-16,-5,32,1)
  gpipe(p,-15,-15,30,5);gpipe(p,-12,-25,4,10);gpipe(p,8,-23,4,8);gpipe(p,-3,-15,5,9)
  collar(p,-13,-17,6,2);collar(p,7,-17,6,2);collar(p,-4,-9,7,2);collar(p,-16,-16,2,7);collar(p,14,-16,2,7)
  // Valve wheel: a red rim and spokes on a brass stem.
  p.box(R.brass[2],-11,-29,2,4)
  p.box(R.ink,-15,-33,10,5);p.box('#a33b2e',-14,-32,8,3);p.box('#d35b44',-14,-32,8,1);p.box(R.ink,-11,-32,2,3)
  // Leaks drip from a collar until the board is solved.
  if(!on){const d=(f*3)%7;p.box(AQ.lit,10,-14+d,1,2);p.box(AQ.body,9,-1,3,1)}else{p.box(AQ.body,-2,-12,3,1)}
 },
 // Two wooden buckets with iron hoops and rope handles, one brimming.
 waterBuckets(p){
  contact(p,-13,13)
  for(const [x,full] of [[-6,true],[7,false]]){
   p.poly(R.ink,[[x-7,-13],[x+7,-13],[x+6,0],[x-6,0]]);p.poly(R.oak[2],[[x-6,-12],[x+6,-12],[x+5,-1],[x-5,-1]])
   p.box(R.oak[4],x-5,-12,2,11);p.box(R.oak[1],x+3,-12,1,11);p.box(R.oak[0],x-1,-12,1,11)
   for(const y of [-10,-4]){p.box(R.iron[1],x-6,y,12,2);p.box(R.iron[3],x-6,y,12,1)}
   p.box(R.ink,x-6,-14,12,2);if(full){p.box(AQ.deep,x-5,-14,10,1);p.box(AQ.lit,x-4,-14,3,1)}else p.box(R.oak[0],x-5,-14,10,1)
   p.line(R.hemp[3],x-5,-14,x-2,-19);p.line(R.hemp[3],x-2,-19,x+2,-19);p.line(R.hemp[3],x+2,-19,x+5,-14)
  }
 },
 // A tall clay water jar (tempayan) by a doorstep, a wooden lid set askew.
 waterJar(p){
  contact(p,-9,9)
  p.poly(R.ink,[[-6,-22],[6,-22],[10,-14],[9,-4],[5,0],[-5,0],[-9,-4],[-10,-14]])
  p.poly('#9a5a38',[[-5,-21],[5,-21],[9,-14],[8,-4],[4,-1],[-4,-1],[-8,-4],[-9,-14]])
  p.box('#c07a4c',-7,-17,3,10);p.box('#d99a68',-6,-16,1,6);p.box('#6e3c24',5,-15,3,11);p.box('#7c452a',-8,-11,16,1)
  p.box(R.ink,-7,-24,14,3);p.box(R.oak[3],-6,-24,12,1);p.box(R.oak[2],-6,-23,12,1);p.box(R.oak[4],-2,-25,4,1)
 }
}

export const forestProps={
 ...objectArt,
 ...supplyArt,
 ...waterArt,
 largeCog:p=>cog(p,0,-10,11),smallCog:p=>cog(p,0,-7,8),
 winch(p,v,on,f){p.box('#533e2d',-15,-3,34,4);p.box('#886343',-12,-21,4,19);p.box('#ad8256',9,-19,4,17);p.box('#574831',-13,-17,27,4);cog(p,-6,-13,9,on?f:0);cog(p,7,-13,6,on?3-f:0);p.line('#d9c092',11,-14,19,-19);p.box('#70533a',17,-21,5,4)},
 coil(p){for(let n=0;n<3;n++){const x=n*3-5;p.poly('#8d724c',[[x-6,-4],[x-4,-9],[x+3,-10],[x+7,-6],[x+4,-1],[x-4,-1]]);p.box('#504535',x-2,-7,5,4);p.line('#dcc499',x-5,-7,x+1,-9)}p.line('#b3976c',6,-3,14,-1)},
 pin(p){p.box('#4e5045',-7,-4,15,3);p.box('#a3ac96',-7,-4,13);p.box('#cfb787',-8,-6,4,7)},
 lever(p){p.line('#3e413b',-7,-1,4,-15);p.line('#c1b597',-6,-1,5,-15);p.box('#93613d',2,-16,7,4)},
 supplies:p=>{flask(p,-4);flask(p,5,-1)},
 splitBlade(p){p.poly('#514c40',[[-12,0],[-9,-4],[-1,-8],[0,-6],[3,-8],[2,-4],[-7,-1]]);p.line('#d7d3b5',-8,-2,1,-7);p.line('#ac8350',-9,-6,-6,1);p.line('#694735',-14,0,-9,-3)},
 inscriptionBowls(p){for(const x of [-20,0,20]){p.box('#556052',x-6,-24,12,15);p.poly('#969a80',[[x-6,-26],[x,-32],[x+6,-26],[x+4,-21],[x-4,-21]]);bowl(p,x)}},
 buckets(p){for(const x of [-7,7]){p.poly('#584a38',[[x-7,-12],[x+7,-12],[x+5,0],[x-5,0]]);p.box('#aa875d',x-5,-11,10,9);p.box('#769e9b',x-5,-11,10,2);p.box('#615c4c',x-5,-4,10);p.line('#948c72',x-5,-12,x,-17);p.line('#948c72',x,-17,x+5,-12)}},
 rack(p){p.box('#624b36',-19,-5,38,4);p.box('#987451',-16,-5,3,6);p.box('#987451',14,-5,3,6);for(let i=0;i<4;i++)p.box(i%2?'#788080':'#9d9b89',-13+i*6,-9-i%2*2,14,3)},
 charcoal(p){for(const [x,y] of [[-10,0],[1,0],[-4,-5]]){p.poly('#403d39',[[x-4,y-2],[x-2,y-7],[x+3,y-9],[x+7,y-4],[x+5,y],[x,y]]);p.box('#777067',x-1,y-6,4)}},
 ashRing(p){for(const [x,y] of [[-10,-3],[-5,-5],[3,-6],[9,-4],[11,-1],[4,0],[-4,0]])p.box('#73746a',x,y,5,3);p.box('#48443d',-5,-3,12,2);p.line('#635943',-7,-5,6,-2)},
 coin(p){p.box('#836836',-5,-4,12,4);p.box('#e2bf74',-5,-5,11,2);p.box('#b99752',-4,-1,9)},
 seedPod(p){p.poly('#6c6642',[[-6,0],[-7,-4],[-3,-9],[4,-13],[5,-7],[3,-2]]);p.line('#ccb378',-5,-3,3,-10)},
 feather(p){p.poly('#d2cbb0',[[-6,-1],[-3,-9],[3,-15],[7,-16],[6,-8],[2,-4]]);p.line('#8b7f62',-7,0,6,-14)},
 markerStone(p){p.poly('#6c776d',[[-7,-1],[-8,-4],[-4,-9],[2,-11],[7,-6],[8,-1]]);p.line('#b9b7a1',-4,-8,2,-10)},
 ampoule:p=>flask(p),
 // the flame offering: a low stone dish with a fire that flickers in four held frames
 flameBowl(p,v,on,f){contact(p,-8,8)
  p.box(R.ink,-3,-4,7,4);p.box(R.stone[2],-2,-3,5,3)
  p.poly(R.ink,[[-8,-9],[8,-9],[6,-4],[-6,-4]]);p.poly(R.stone[2],[[-7,-8],[7,-8],[5,-5],[-5,-5]]);p.box(R.stone[3],-7,-8,14,1)
  const sway=[0,1,0,-1][f],tall=[0,2,1,3][f]
  p.poly('#9a3214',[[-6,-9],[6,-9],[5,-14],[1+sway,-21-tall],[-1,-17],[-3,-19+f%2],[-5,-14]])
  p.poly('#e0761e',[[-4,-9],[4,-9],[3,-13],[sway,-18-tall],[-2,-14],[-3,-12]])
  p.poly('#f6b83a',[[-2,-9],[2,-9],[1,-12],[sway,-14-tall],[-1,-12]])
  p.box('#fff4c8',-1,-11,2,2)
  if(f%2)p.box('#f6b83a',3+sway,-24-tall,1,1);else p.box('#e0761e',-3,-23,1,1)},
 // the balance trial: a bronze beam scale on a stone plinth, a pan hanging from each end
 balanceScale(p){contact(p,-20,20)
  p.box(R.ink,-9,-5,18,5);p.box(R.stone[2],-8,-4,16,3);p.box(R.stone[3],-8,-4,16,1)
  p.box(R.ink,-2,-31,5,27);p.box(R.bronze[2],-1,-30,3,26);p.box(R.bronze[3],-1,-30,1,26)
  p.box(R.ink,-3,-36,7,6);p.box(R.bronze[3],-2,-35,5,4);p.box(R.bronze[4],-2,-35,2,1)
  p.box(R.ink,-19,-31,39,3);p.box(R.bronze[3],-18,-30,37,1);p.box(R.bronze[1],-18,-29,37,1)
  for(const s of [-1,1]){const x=s*15;p.line(R.iron[3],x-1,-29,x-5,-18);p.line(R.iron[3],x+1,-29,x+5,-18)
   p.box(R.ink,x-7,-19,15,4);p.box(R.bronze[3],x-6,-18,13,1);p.box(R.bronze[2],x-6,-17,13,1);p.box(R.ink,x-5,-15,11,1)}},
 bindingDevice(p){cog(p,0,-10,11);p.box('#4c5250',-4,-14,9,8);p.line('#d9c68e',-3,-9,0,-13);p.line('#d9c68e',0,-13,3,-9)}
}
export const propFor={
 ii_doc0:'ar:docs0',ii_doc1:'ar:docs1',ii_doc2:'ar:docs0',ii_doc3:'ar:docs1',ii_doc4:'ar:docs0',ii_records:'ar:records',ii_legend:'ar:stele',
 ii_bread:'breadBasket',ii_tonics:'tonicCrate',ii_broken:'brokenSword',ii_drive:'driveGear',ii_transmit:'smallGear',ii_rope:'ropeCoil',ii_pin:'lockPin',ii_brake:'brakeLever',ii_ferry:'jettyWinch',ii_bottles:'medicineBottles',ii_crates:'medicineCrate',ii_shipment:'shipmentDoc',ii_banner:'oldBanner',ii_buckets:'ar:buckets',ii_diagram:'ar:diagram',ii_reservoir:'ar:reservoir',ii_water:'ar:manifold',ii_house1:'ar:jar',ii_house2:'ar:jar',ii_iron:'ar:iron',ii_fuel:'ar:charcoal',ii_lift:'winch',ii_offerings:'inscriptionBowls',ii_seed:'seedPod',ii_waterJar:'ampoule',ii_coin:'coin',ii_feather:'feather',ii_pebble:'markerStone',ii_device:'bindingDevice',ii_flame:'flameBowl',ii_balance:'balanceScale',ii_gear0:'driveGear',ii_gear1:'smallCog',ii_gear3:'smallGear',ii_gear4:'largeCog',ii_gear5:'driveGear'
}
export function dock(c,left,right,y,cam){
 const start=Math.max(left,Math.floor((cam-28)/18)*18),end=Math.min(right,cam+665)
 if(end<start)return
 c.fillStyle='#5d4836';c.fillRect(start,y+1,end-start,6)
 for(let x=left+Math.max(0,Math.floor((start-left)/18))*18;x<end;x+=18){const w=Math.min(18,right-x);c.fillStyle=(x-left)%36?'#937650':'#a0855e';c.fillRect(x,y-2,w-1,4);c.fillStyle='#c4a982';c.fillRect(x,y-2,w-2,1)
  if((x-left)%90===0){c.fillStyle='#5e4938';c.fillRect(x+3,y+5,5,45);c.fillStyle='#947650';c.fillRect(x+4,y+6,1,41)}
 }
}
