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
export const forestProps={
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
 oldBanner(p){p.box('#74583e',-3,-35,3,36);p.poly('#884d41',[[0,-33],[18,-32],[16,-15],[12,-19],[8,-13],[5,-18],[1,-15]]);p.box('#c7a467',2,-31,13);p.line('#d9b477',5,-24,9,-28);p.line('#d9b477',9,-28,12,-24)},
 ashRing(p){for(const [x,y] of [[-10,-3],[-5,-5],[3,-6],[9,-4],[11,-1],[4,0],[-4,0]])p.box('#73746a',x,y,5,3);p.box('#48443d',-5,-3,12,2);p.line('#635943',-7,-5,6,-2)},
 coin(p){p.box('#836836',-5,-4,12,4);p.box('#e2bf74',-5,-5,11,2);p.box('#b99752',-4,-1,9)},
 seedPod(p){p.poly('#6c6642',[[-6,0],[-7,-4],[-3,-9],[4,-13],[5,-7],[3,-2]]);p.line('#ccb378',-5,-3,3,-10)},
 feather(p){p.poly('#d2cbb0',[[-6,-1],[-3,-9],[3,-15],[7,-16],[6,-8],[2,-4]]);p.line('#8b7f62',-7,0,6,-14)},
 markerStone(p){p.poly('#6c776d',[[-7,-1],[-8,-4],[-4,-9],[2,-11],[7,-6],[8,-1]]);p.line('#b9b7a1',-4,-8,2,-10)},
 ampoule:p=>flask(p),
 bindingDevice(p){cog(p,0,-10,11);p.box('#4c5250',-4,-14,9,8);p.line('#d9c68e',-3,-9,0,-13);p.line('#d9c68e',0,-13,3,-9)}
}
export const propFor={
 ii_tonics:'supplies',ii_broken:'splitBlade',ii_drive:'largeCog',ii_transmit:'smallCog',ii_rope:'coil',ii_pin:'pin',ii_brake:'lever',ii_ferry:'winch',ii_bottles:'supplies',ii_banner:'oldBanner',ii_buckets:'buckets',ii_iron:'rack',ii_fuel:'charcoal',ii_lift:'winch',ii_offerings:'inscriptionBowls',ii_seed:'seedPod',ii_waterJar:'ampoule',ii_coin:'coin',ii_feather:'feather',ii_pebble:'markerStone',ii_device:'bindingDevice',ii_gear1:'smallCog',ii_gear4:'winch'
}
export function dock(c,left,right,y,cam){
 const start=Math.max(left,Math.floor((cam-28)/18)*18),end=Math.min(right,cam+665)
 if(end<start)return
 c.fillStyle='#5d4836';c.fillRect(start,y+1,end-start,6)
 for(let x=left+Math.max(0,Math.floor((start-left)/18))*18;x<end;x+=18){const w=Math.min(18,right-x);c.fillStyle=(x-left)%36?'#937650':'#a0855e';c.fillRect(x,y-2,w-1,4);c.fillStyle='#c4a982';c.fillRect(x,y-2,w-2,1)
  if((x-left)%90===0){c.fillStyle='#5e4938';c.fillRect(x+3,y+5,5,45);c.fillStyle='#947650';c.fillRect(x+4,y+6,1,41)}
 }
}
