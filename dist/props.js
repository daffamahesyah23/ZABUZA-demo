// Original indexed pixel illustrations. Origins sit at the centre of each object's base.
const ink = '#222c2b', shade = '#35413d', stone = '#53645c', grey = '#778474', chalk = '#a1a78c'
const umber = '#46332b', wood = '#76513a', ochre = '#b48450', straw = '#d8b078', ivory = '#e8d7ac'
const copper = '#a0754d', bronze = '#785b3f', gold = '#c8a464', moss = '#778451'
const teal = '#69ae9c', gleam = '#c5e2bb'
const stamps = new Map()

function brush(ctx) {
  function box(color, x, y, w = 1, h = 1) {
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)
  }
  // Rasterize diagonals at the logical pixel grid, including on a zoomed tablet.
  function line(color, x, y, ex, ey) {
    const dx = Math.abs(ex-x), sx = x<ex ? 1 : -1
    const dy = -Math.abs(ey-y), sy = y<ey ? 1 : -1
    let e = dx+dy
    for (;;) {
      box(color,x,y)
      if (x===ex && y===ey) break
      const e2=2*e
      if(e2>=dy){e+=dy;x+=sx}
      if(e2<=dx){e+=dx;y+=sy}
    }
  }
  function poly(color, points) {
    const ys = points.map(p=>p[1])
    for(let y=Math.min(...ys); y<=Math.max(...ys); y++){
      const cuts=[]
      for(let i=0,j=points.length-1;i<points.length;j=i++){
        const a=points[i], b=points[j], cy=y+.5
        if((a[1]>cy)!==(b[1]>cy)) cuts.push(a[0]+(cy-a[1])*(b[0]-a[0])/(b[1]-a[1]))
      }
      cuts.sort((a,b)=>a-b)
      for(let i=0;i+1<cuts.length;i+=2) {
        const x=Math.round(cuts[i])
        box(color,x,y,Math.round(cuts[i+1])-x,1)
      }
    }
  }
  return {box,line,poly}
}

function rune(p, v, x, y, color, shadow) {
  const l=(a,b,c,d)=>p.line(color,x+a,y+b,x+c,y+d)
  p.box(shadow,x-5,y-6,11,12)
  if(v===0){ // The first seed, cupped between two leaves.
    l(0,4,0,-1); l(0,1,-3,-2); l(-3,-2,-4,-4); l(-4,-4,-1,-3)
    l(0,0,4,-4); l(4,-4,2,-4); l(2,-4,1,-3);p.box(color,x-2,y+4,5)
  }else if(v===1){ // The rain which feeds it.
    l(-4,-2,-2,-4); l(-2,-4,1,-4); l(1,-4,4,-2);p.box(color,x-4,y-1,9)
    for(const i of [-3,0,3]) l(i,1,i-1,3)
  }else{ // The sun which opens its crown.
    p.box(color,x-1,y-2,3,4);p.box(color,x-2,y-1,5,2)
    for(const [a,b,c,d] of [[0,-4,0,-5],[0,3,0,4],[-4,0,-5,0],[4,0,5,0],[-3,-3,-4,-4],[3,2,4,3],[3,-3,4,-4],[-3,2,-4,3]]) l(a,b,c,d)
  }
}

function tablet({box,line,poly}){
  poly(ink,[[-12,-24],[-9,-28],[8,-28],[12,-25],[12,-8],[10,-6],[10,-2],[7,0],[-10,0],[-13,-4]])
  poly('#6e7968',[[-11,-24],[-8,-27],[7,-27],[10,-24],[10,-8],[8,-5],[8,-2],[-9,-2],[-11,-5]])
  box('#505d52',-9,-23,17,19);box('#8c9480',-7,-26,13)
  line(chalk,-11,-23,-8,-26);line('#49584d',-10,-3,6,-3);box('#bbc0a1',-8,-25,4)
  // The blade passes through the ring instead of touching its rim.
  line('#37473f',-5,-18,-2,-21);line('#37473f',-2,-21,3,-21);line('#37473f',3,-21,5,-18)
  line('#899584',-5,-17,-3,-15);line('#899584',3,-15,5,-17)
  poly('#d5c49a',[[0,-23],[2,-20],[1,-13],[0,-11],[-1,-13],[-1,-20]])
  box('#dbc79c',-4,-12,9);box('#b39a72',-1,-11,2,4);box('#d0b785',-2,-8,4)
  line('#36463d',-10,-19,-8,-17);line('#36463d',-8,-17,-8,-14)
  line('#45564d',10,-11,7,-9);box('#9da089',-7,-6,3);box('#9da089',4,-24,2)
}

function herb({box,line,poly},_,active,frame){
  const tilt=frame===2?1:0
  for(const [x,y] of [[-4,-11],[4,-15],[0,-17],[-6,-7],[7,-8]]){
    line('#394a36',0,-1,x+tilt,y)
    poly('#526c44',[[x-2,y+3],[x-4,y-2],[x-3,y-5],[x+1,y-2],[x+1,y+2]])
    line('#90a16e',x-3,y-3,x,y+1)
    poly('#86956a',[[x,y+1],[x+2,y-3],[x+5,y-4],[x+4,y-1],[x+1,y+2]])
  }
  for(const [x,y] of [[-3,-14],[1,-19],[4,-16]]){box('#d8d4ad',x,y,2,2);box('#ba9961',x+1,y+1)}
  box(wood,-3,-2,7);box('#48523a',-5,-1,9)
}

function chest({box,line,poly},_,active){
  box(ink,-13,-11,26,10);box(wood,-12,-10,24,8)
  box('#916945',-11,-7,22,2);box('#4f3b2e',-10,-4,21);box(umber,-13,-2,5,2);box(umber,8,-2,5,2)
  for(const x of [-9,7]){box(bronze,x,-10,3,8);box(straw,x,-9,1,6);box(ink,x+1,-3)}
  if(active){
    poly(ink,[[-14,-12],[-13,-21],[-10,-24],[9,-24],[12,-21],[13,-12]])
    poly(wood,[[-12,-13],[-11,-20],[-9,-22],[8,-22],[10,-20],[11,-13]])
    box(umber,-9,-19,17,5);box(ink,-12,-13,24,4);box('#c39657',-10,-10,20)
    box(gold,-4,-12,6,2);box(straw,-2,-13,3,2)
  }else{
    poly(ink,[[-14,-10],[-14,-14],[-11,-18],[9,-18],[13,-15],[14,-10]])
    poly('#986e45',[[-12,-11],[-12,-14],[-9,-17],[8,-17],[11,-14],[12,-11]])
    line(ochre,-10,-15,9,-15);box(umber,-11,-12,22)
    for(const x of [-9,7]){box(copper,x,-16,3,6);box(straw,x,-16,2);box(gold,x,-15,1,3)}
    box(ink,-2,-12,5,6);box(ochre,-1,-12,3,5);box(ivory,-1,-11,2);box(ink,0,-9)
  }
}

function mechanism(p,v,active,frame){
  const {box,line,poly}=p
  poly(ink,[[-12,0],[-12,-4],[-10,-6],[-9,-26],[-5,-31],[2,-33],[8,-28],[10,-23],[10,-6],[13,-4],[13,0]])
  poly(stone,[[-9,-5],[-8,-25],[-4,-30],[2,-31],[7,-27],[8,-23],[8,-5]])
  poly(grey,[[-8,-24],[-4,-29],[1,-30],[5,-27],[-5,-26],[-6,-7],[-8,-6]])
  box(shade,-6,-25,13,19);box('#6b7768',-5,-24,11,17)
  rune(p,v,0,-17,active ? (frame===1?gleam:teal) : '#a59873','#46544c')
  box(bronze,-5,-8,11);line('#a39672',-3,-7,4,-7)
  poly('#59675b',[[-9,-6],[8,-6],[11,-3],[11,-1],[-11,-1],[-11,-3]])
  box(grey,-9,-5,17);box(moss,-8,-3,3);box('#9eaa82',-8,-26,2)
  if(active){box(teal,-7,-11,1,5);box('#a3cdb0',-7,-11)}
}

function mirror({box,line,poly},v,active){
  poly(ink,[[-10,0],[-9,-4],[-4,-5],[-3,-17],[-1,-20],[3,-18],[3,-5],[9,-3],[10,0]])
  box(copper,-2,-18,4,14);box(straw,-2,-15,1,9);box(bronze,-8,-3,16,2);box(gold,-6,-4,12)
  const endpoints=[[-9,-15,7,-29],[-3,-31,3,-13],[-9,-29,8,-15]][v]
  const [x,y,ex,ey]=endpoints
  for(let i=-2;i<=2;i++){line(ink,x+i,y,ex+i,ey);line(ink,x,y+i,ex,ey+i)}
  line(copper,x-1,y-1,ex-1,ey-1);line(active?gleam:'#bdd2c3',x,y-1,ex,ey-1)
  line(active?teal:'#759592',x,y,ex,ey);line('#536f6a',x+1,y,ex+1,ey);line(gold,x+2,y,ex+2,ey)
  for(const [a,b] of [[x,y],[ex,ey]]){box(bronze,a-2,b-1,5,3);box(straw,a-2,b-2,4,2)}
  box(gold,-2,-18,4,4);box(ink,-1,-17)
}

function mural({box,line,poly},v,active){
  poly(ink,[[-15,-28],[-12,-32],[9,-32],[15,-29],[15,-3],[11,0],[-14,0]])
  poly(stone,[[-14,-27],[-11,-31],[8,-31],[13,-28],[13,-3],[10,-2],[-13,-2]])
  box(grey,-10,-30,17);box(shade,-11,-26,22,19);line(chalk,-14,-25,-11,-28)
  const c=active?gleam:'#b49e77',d=active?teal:'#827b60'
  if(v===0){
    poly(d,[[-7,-12],[-7,-20],[-3,-23],[7,-24],[6,-17],[2,-13]])
    line(c,-8,-10,6,-23);line(c,-3,-15,-4,-20);line(c,0,-18,4,-18)
  }else if(v===1){
    for(const [a,b] of [[-2,-23],[2,-17],[-2,-11]]){
      line(c,a-5,b,a,b-1);line(c,a,b-1,a+3,b+1);line(d,a+3,b+1,a+6,b)
    }
  }else{
    box(d,-4,-19,9,8);box(c,-4,-17,7,4)
    for(const [x,y] of [[-4,-22],[-1,-24],[2,-25],[5,-23]]){box(c,x,y,2,-16-y)}
    line(c,-5,-14,-7,-18);box(c,-6,-17,2,4)
  }
  box(grey,-11,-6,21);box(moss,-13,-3,6);line(shade,8,-29,6,-26)
}

function pedestal({box,line,poly}){
  poly(ink,[[-14,0],[-14,-4],[-10,-7],[-8,-19],[-13,-21],[-13,-25],[-10,-27],[11,-27],[14,-25],[14,-21],[9,-19],[10,-6],[14,-3],[14,0]])
  box(stone,-8,-20,16,16);box(grey,-7,-18,3,12);box(shade,5,-19,2,14)
  box('#627669',-12,-25,25,4);box(chalk,-11,-26,22);box('#a58e61',-10,-22,20)
  poly(stone,[[-9,-6],[9,-6],[13,-3],[13,-1],[-13,-1],[-13,-3]]);box(grey,-10,-5,20)
  line(bronze,-1,-17,2,-14);line(gold,2,-14,-1,-11)
}

function lantern({box,line,poly},v,active,frame){
  line(ink,-2,-16,-2,-19);box(ink,-2,-20,5);box(ink,2,-19,1,4)
  poly(ink,[[-7,-13],[-4,-16],[4,-16],[7,-13],[5,-10],[5,-3],[3,-1],[-4,-1],[-6,-4],[-6,-11]])
  box(bronze,-5,-14,10,2);box(straw,-3,-15,6)
  box('#ba8044',-4,-11,8,8);box(frame===1?'#f2c279':'#dca75e',-3,-10,6,6)
  box(ivory,-2,-8+(frame===2?1:0),2,4);line(bronze,0,-11,0,-3)
  box(bronze,-5,-3,10,2);box(gold,-4,-3,6);box(ink,-4,-1,8)
}

function fragment({box,line,poly},_,active,frame){
  poly(ink,[[-6,-14],[0,-20],[6,-16],[5,-12],[8,-11],[2,-2],[-4,0],[-7,-5],[-4,-9]])
  poly('#588679',[[-5,-14],[0,-18],[4,-15],[3,-11],[6,-10],[1,-3],[-3,-2],[-5,-5],[-2,-9]])
  line('#c0d3ab',-4,-14,0,-17);line(teal,0,-16,1,-11);line('#9abd99',1,-11,-3,-4)
  box(gold,0,-9,2);box(straw,0,-8,1,2);if(frame===1)box(ivory,1,-15)
}

function mapArt({box,line,poly}){
  poly(umber,[[-16,-19],[-9,-21],[-3,-18],[5,-21],[14,-19],[16,-2],[7,0],[0,-2],[-8,0],[-15,-3]])
  poly('#c69e69',[[-15,-18],[-9,-20],[-3,-17],[5,-20],[13,-18],[15,-3],[7,-1],[0,-3],[-8,-1],[-14,-4]])
  poly('#dfc69b',[[-14,-17],[-9,-19],[-7,-3],[-13,-5]])
  poly('#d5b886',[[-2,-16],[5,-19],[7,-2],[0,-4]])
  line('#a48d6c',-5,-15,-3,-12);line('#9c8f71',-3,-12,-6,-9);line('#9c8f71',-6,-9,-3,-5)
  for(const [x,y] of [[-10,-12],[-8,-13],[3,-14],[5,-15],[8,-9]]){line('#756e51',x-1,y+1,x,y-1);line('#756e51',x,y-1,x+2,y+1)}
  for(const [x,y] of [[-9,-7],[-6,-8],[-3,-9],[0,-10],[3,-9],[6,-7]])box('#9e6046',x,y,2)
  line('#803f36',8,-8,11,-5);line('#803f36',8,-5,11,-8)
}

function campfire({box,line,poly},_,active,frame){
  for(const [x,y] of [[-10,-4],[-7,-7],[-2,-8],[4,-7],[8,-5],[10,-2],[5,-1],[-2,-1],[-7,-1]]){
    box('#3c413e',x-2,y,5,3);box('#727365',x-1,y,3);box('#9c9680',x-1,y)
  }
  line(umber,-7,-4,6,-1);line(ochre,-6,-4,6,-2);line(wood,5,-5,-5,-1);line('#ac6a43',5,-5,-4,-2)
  const a=[0,2,-1,1][frame],b=[0,-2,1,-1][frame]
  poly('#a55032',[[-7,-4],[-7,-10],[-9,-16+a],[-3,-12],[-3,-17],[0,-24+a],[1,-14],[4,-17+b],[7,-21+b],[6,-13],[8,-9],[5,-4],[1,-3]])
  poly('#db823d',[[-5,-5],[-6,-12],[-3,-10],[-2,-17+a],[0,-20+a],[0,-12],[3,-13],[5,-16+b],[5,-10],[6,-7],[3,-4]])
  poly('#e9ad52',[[-3,-5],[-4,-11+a],[-1,-9],[1,-15+b],[2,-9],[4,-11],[3,-5]])
  box('#f5d78a',-1,-8,3,4);box('#e9ab59',4+a,-24-frame,1,2);box('#ac6843',-2+b,-29-frame)
}

function platform({box,line,poly}){
  poly(ink,[[-32,-9],[-29,-11],[-15,-10],[-11,-12],[1,-11],[5,-12],[17,-11],[27,-11],[31,-9],[32,-4],[27,-3],[25,-1],[14,-2],[10,0],[0,-2],[-8,0],[-14,-2],[-22,-1],[-30,-4]])
  poly(stone,[[-31,-8],[-29,-10],[-16,-9],[-12,-10],[0,-10],[6,-11],[17,-10],[27,-10],[30,-8],[29,-5],[22,-4],[18,-3],[10,-3],[7,-2],[-1,-4],[-8,-2],[-15,-4],[-23,-3],[-29,-5]])
  box(grey,-28,-9,15,2);box(chalk,-12,-10,12);box(grey,6,-10,19,2);box(moss,-25,-9,8,2);box('#9da476',15,-10,6)
  line(shade,-13,-8,-15,-5);line(shade,4,-9,1,-6);line(shade,20,-7,18,-4);box(grey,-7,-6,5);box('#879282',7,-7,4)
}

function sword({box,line,poly}){
  poly(ink,[[-7,-1],[-10,-4],[-4,-11],[-8,-14],[-7,-16],[-2,-14],[5,-25],[11,-30],[10,-22],[2,-11],[6,-9],[5,-7],[0,-9]])
  poly('#c3c9ae',[[-2,-13],[6,-24],[10,-28],[8,-22],[1,-12]])
  line('#7b8c82',0,-12,9,-25);line(gold,-6,-14,4,-8);line(straw,-6,-15,2,-11)
  line(wood,-7,-3,-2,-10);line(ochre,-8,-4,-3,-10);box(straw,-9,-4,3,2)
}

function letter({box,line,poly}){
  poly(umber,[[-12,-13],[9,-15],[13,-2],[-10,0]])
  poly('#dcc599',[[-11,-12],[8,-14],[11,-3],[-9,-1]])
  line('#927654',-10,-12,0,-7);line('#927654',0,-7,8,-13);line('#b1976e',-8,-3,-4,-7)
  box('#87473c',-1,-8,4,4);box('#ae6650',0,-8,2);box('#ddb483',0,-7)
}

function shell({box,line,poly}){
  poly(wood,[[-7,-6],[-5,-10],[-2,-10],[0,-12],[4,-10],[7,-9],[8,-6],[3,-2],[3,0],[-2,0],[-2,-2]])
  poly('#c78e70',[[-6,-6],[-4,-9],[-1,-9],[1,-11],[3,-9],[6,-8],[7,-6],[1,-2],[-1,-2]])
  for(const [x,y] of [[-4,-8],[-1,-9],[2,-9],[5,-7]])line('#edc5a0',x,y,0,-3)
  box('#b38772',-1,-2,4,2)
}

function basket({box,line,poly}){
  line(umber,-8,-10,-6,-17);line(ochre,-6,-17,-3,-20);box(ochre,-3,-20,7);line(ochre,4,-19,8,-13);line(umber,8,-13,9,-9)
  poly(umber,[[-12,-10],[12,-10],[9,-2],[6,0],[-7,0],[-10,-3]])
  poly('#a77444',[[-10,-9],[10,-9],[8,-3],[5,-1],[-6,-1],[-8,-3]])
  for(let y=-7;y<-1;y+=2){for(let x=-7+(y%4===-3?1:0);x<=6;x+=4)box(straw,x,y,2)}
  box(ochre,-11,-11,22,3);box('#d0a26b',-9,-11,18);box(wood,-9,-8,18)
}

function satchel({box,line,poly}){
  line(wood,-7,-9,-5,-17);line('#b28860',-5,-17,0,-19);line(wood,0,-19,6,-16);line(wood,6,-16,8,-8)
  poly(ink,[[-10,-12],[-7,-14],[7,-14],[10,-11],[10,-3],[7,0],[-7,0],[-10,-3]])
  box('#8e674e',-8,-11,16,9);poly('#aa8060',[[-8,-12],[8,-12],[7,-7],[3,-5],[-6,-6]])
  box(umber,-8,-3,15,2);box(umber,-2,-8,4,6);box(gold,-1,-8,2,3);box(straw,-1,-8)
}

function flower({box,line},_,active,frame){
  const w=frame<2?0:1
  for(const [x,y] of [[-4,-10],[1,-16],[5,-8]]){
    line('#526947',0,-1,x+w,y);line(moss,x,y+4,x+3,y+2);box('#945246',x-2+w,y-1,5,2)
    box('#ce9471',x-1+w,y-2,3,4);box('#d4ad76',x+w,y);box('#849262',x-3,y+3,3)
  }
}
const drawings={tablet,herb,chest,mechanism,mirror,mural,pedestal,lantern,fragment,map:mapArt,campfire,platform,sword,letter,shell,basket,satchel,flower}
const animated = new Set(['herb','mechanism','lantern','fragment','campfire','flower'])

export function drawProp(ctx,kind,x,y,{time=0,active=false,variant=0}={}){
  const draw=drawings[kind]
  if(!draw)return
  const v=(Math.trunc(variant)%3+3)%3
  const frame=animated.has(kind)?Math.floor(Math.max(0,time)*(kind==='campfire'?7:2.5))%4:0
  const key=kind+'/'+v+'/'+Number(!!active)+'/'+frame
  let stamp=stamps.get(key)
  if(!stamp){
    stamp=document.createElement('canvas')
    stamp.width=70;stamp.height=42
    const pixel=stamp.getContext('2d')
    pixel.translate(35,39)
    draw(brush(pixel),v,!!active,frame)
    stamps.set(key,stamp)
  }
  ctx.save()
  ctx.imageSmoothingEnabled=false
  ctx.drawImage(stamp,Math.round(x)-35,Math.round(y)-39)
  ctx.restore()
}
