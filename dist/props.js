import {forestProps} from './forest-art.js'
import {drawArunika} from './arunika-art.js'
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

function tablet({box,line,poly},variant){
  poly(ink,[[-12,-24],[-9,-28],[8,-28],[12,-25],[12,-8],[10,-6],[10,-2],[7,0],[-10,0],[-13,-4]])
  poly('#6e7968',[[-11,-24],[-8,-27],[7,-27],[10,-24],[10,-8],[8,-5],[8,-2],[-9,-2],[-11,-5]])
  box('#505d52',-9,-23,17,19);box('#8c9480',-7,-26,13)
  line(chalk,-11,-23,-8,-26);line('#49584d',-10,-3,6,-3);box('#bbc0a1',-8,-25,4)
  if(variant===1){
    for(const [y,left,right] of [[-21,-6,5],[-17,-6,3],[-13,-5,6],[-9,-6,2]]){
      box('#a7af93',left,y,3)
      box('#a7af93',left+5,y,right-left-4)
    }
    return
  }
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

function mechanism(p,v,active,frame,failure){
  const {box,line,poly}=p
  poly(ink,[[-12,0],[-12,-4],[-10,-6],[-9,-26],[-5,-31],[2,-33],[8,-28],[10,-23],[10,-6],[13,-4],[13,0]])
  poly(stone,[[-9,-5],[-8,-25],[-4,-30],[2,-31],[7,-27],[8,-23],[8,-5]])
  poly(grey,[[-8,-24],[-4,-29],[1,-30],[5,-27],[-5,-26],[-6,-7],[-8,-6]])
  box(shade,-6,-25,13,19);box('#6b7768',-5,-24,11,17)
  const flicker = Math.round(failure*12)%3
  const faceColor = failure>0 ? (flicker===1?'#ffc28e':'#bc725d') : active ? (frame===1?gleam:teal) : '#a59873'
  rune(p,v,failure>0.2 ? flicker-1 : 0,-17,faceColor,failure>0 ? '#574d42' : '#46544c')
  if(failure>0){
    line('#a76553',-8,-24+flicker,-6,-21+flicker)
    box('#dd9672',6,-16-flicker,2)
  }
  box(bronze,-5,-8,11);line('#a39672',-3,-7,4,-7)
  poly('#59675b',[[-9,-6],[8,-6],[11,-3],[11,-1],[-11,-1],[-11,-3]])
  box(grey,-9,-5,17);box(moss,-8,-3,3);box('#9eaa82',-8,-26,2)
  if(active){box(teal,-7,-11,1,5);box('#a3cdb0',-7,-11)}
}

function mirror({box,line,poly},v,active){
  poly(ink,[[-10,0],[-9,-4],[-4,-5],[-3,-17],[-1,-20],[3,-18],[3,-5],[9,-3],[10,0]])
  box(copper,-2,-18,4,14);box(straw,-2,-15,1,9);box(bronze,-8,-3,16,2);box(gold,-6,-4,12)
  box(ink,-3,-23,6,9);box(bronze,-2,-23,4,8);box(straw,-2,-21,1,4)
  // Each detent sits on the same spindle. Rotate towards the next detent even across the final wrap.
  const radians=v
  const rx=Math.round(Math.cos(radians)*11), ry=Math.round(Math.sin(radians)*11)
  const x=-rx,y=-22-ry,ex=rx,ey=-22+ry
  for(let i=-2;i<=2;i++){line(ink,x+i,y,ex+i,ey);line(ink,x,y+i,ex,ey+i)}
  const frontX=Math.round(2*Math.sin(radians)),frontY=-Math.round(2*Math.cos(radians))
  line(copper,x-frontX,y-frontY,ex-frontX,ey-frontY)
  line('#759592',x,y,ex,ey)
  line(active?gleam:'#d4e9da',x+frontX,y+frontY,ex+frontX,ey+frontY)
  for(const [a,b] of [[x,y],[ex,ey]]){box(bronze,a-2,b-1,5,3);box(straw,a-2,b-2,4,2)}
  box(bronze,-2,-23,4,3);box(straw,-1,-23,2);box(gold,-2,-18,4,4);box(ink,-1,-17)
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
// Unsent royal correspondence: folded packets tied with faded red cord, and a loose duplicate.
function letters({box,line,poly}){
  poly(umber,[[-17,-7],[-3,-12],[15,-9],[17,-3],[9,0],[-7,-1],[-17,-3]])
  poly('#b59c78',[[-16,-7],[-4,-11],[14,-8],[15,-4],[8,-2],[-7,-3]])
  line('#ecd2a5',-13,-6,-3,-9);line('#877960',-4,-4,11,-6)
  for(let i=0;i<3;i++){
    const x=[-2,1,-1][i], y=-5-i*3
    poly('#685642',[[x-12,y-4],[x+7,y-7],[x+12,y-4],[x+11,y],[x-10,y+2]])
    poly(i===2?'#ddc59a':'#bba37e',[[x-11,y-4],[x+7,y-6],[x+10,y-4],[x+10,y-1],[x-9,y+1]])
    line('#e1cba3',x-10,y,x+7,y-3)
  }
  line('#9b7760',-10,-14,0,-12);line('#9b7760',0,-12,6,-16)
  line('#955d50',-3,-16,0,-8);line('#b27561',-2,-17,1,-9);line('#754c40',1,-8,2,-5)
  box('#905b4d',-2,-13,4,3);box('#e3bd92',-1,-13)
  line('#857862',-6,-15,-4,-15);box('#81745d',4,-15,3)
}

// The gates are stored at integer-pixel poses. The shutter is drawn behind the fixed stone courses.
const gateFrame = ['#293936','#4b5d51','#72816c','#94a18a']
const sunFrame = ['#333c37','#5e6857','#849078','#a9ae91']
function masonry(p,x,y,w,h,palette,chip=0){
  const [shadow,base,face,highlight]=palette
  p.box(shadow,x,y,w,h)
  p.poly(base,[[x+1,y+1],[x+w-2,y+1],[x+w-1,y+3],[x+w-2,y+h-1],[x+2,y+h-1],[x+1,y+h-3]])
  p.box(face,x+2,y+1,w-4,2);p.box(highlight,x+3,y+1,Math.max(2,Math.floor(w*.36)))
  p.box(face,x+1,y+3,1,Math.max(1,h-6))
  if(chip){p.line(shadow,x+w-4,y+1,x+w-6,y+3);p.box(face,x+3,y+h-3,2)}
}
function ring(p,cx,cy,r,outer,inner){
  for(let y=-r;y<=r;y++){
    const edge=Math.floor(Math.sqrt(r*r-y*y))
    p.box(outer,cx-edge,cy+y,edge*2+1)
  }
  if(r>2){
    for(let y=2-r;y<=r-2;y++){
      const edge=Math.floor(Math.sqrt((r-2)*(r-2)-y*y))
      p.box(inner,cx-edge,cy+y,edge*2+1)
    }
  }
}
function entryShadow(p,half,height){
  const {box,line,poly}=p
  box('#131f1f',-half,-height,half*2,height)
  // Receding shoulders and worn steps remain visible when the slab has retracted.
  poly('#253832',[[-half,-height],[-half+5,-height+4],[-half+5,-9],[-half,-3]])
  poly('#293b34',[[half-5,-height+4],[half,-height],[half,-3],[half-5,-9]])
  for(const [dx,y] of [[0,-4],[4,-7],[7,-10]]){
    box('#35483e',-half+dx,y,(half-dx)*2);line('#4d5847',-half+dx,y,-half+dx+4,y)
  }
}
// Draw directly into the clipped cavity, where the slab can travel behind the pilaster and lintel.
function movingSlab(ctx,p,half,height,open,isSun){
  const travel=Math.round(open*height)
  ctx.save();ctx.beginPath();ctx.rect(-half,-height,half*2,height);ctx.clip();ctx.translate(0,-travel)
  const {box,line,poly}=p, block=isSun?'#657262':'#526658',edge=isSun?'#93977a':'#819079'
  box('#253830',-half,-height,half*2,height)
  poly(block,[[-half+1,-height+2],[half-2,-height+2],[half-1,-3],[half-3,-1],[-half+3,-1],[-half+1,-4]])
  box('#374c40',half-5,-height+2,3,height-5);box(edge,-half+2,-height+4,2,height-9)
  // Nested inset surround and low stone lip give the shutter its own depth.
  box('#364b3f',-half+6,-height+6,half*2-12,height-15)
  box(isSun?'#59665a':'#506154',-half+7,-height+8,half*2-15,height-18)
  box(edge,-half+6,-8,half*2-12);box('#293a31',-half+2,-3,half*2-4,2)
  if(isSun){
    const cy=-Math.floor(height*.60)
    ring(p,0,cy,11,'#313e34','#929374');ring(p,0,cy,7,'#b9a275','#706e54')
    for(const [dx,dy] of [[0,-15],[9,-10],[13,-3],[12,7],[6,13],[0,16],[-7,12],[-12,6],[-13,-3],[-8,-11]]){
      line('#c1a67a',Math.round(dx*.8),cy+Math.round(dy*.8),dx,cy+dy)
    }
    box('#cbb585',-1,cy-3,3,6);box('#9daa87',-half+7,-12,4)
  }else{
    line('#32493c',-half+6,-16,-half+10,-20);line('#7e8b73',-half+10,-20,-half+11,-21)
  }
  ctx.restore()
}
function stoneGate(ctx,p,open,active){
  const {box,line,poly}=p, middle=20, height=58
  entryShadow(p,middle,height);movingSlab(ctx,p,middle,height,open,false)
  for(const side of [-1,1]){
    const x=side<0?-34:20
    for(let i=0;i<5;i++)masonry(p,x,-61+i*11,14,11,gateFrame,(i+(side+1)/2)%2)
    masonry(p,x-2,-6,18,5,gateFrame)
    const track=side*37, travel=Math.round(open*33), weightY=-56+travel
    box('#283c34',track-2,-62,4,56);box('#655e49',track-1,-59,2,49)
    for(let y=-58;y<weightY;y+=3)box('#b19b74',track-1,y,2,1)
    poly('#293c32',[[track-4,weightY],[track-2,weightY-2],[track+2,weightY-2],[track+4,weightY],[track+3,weightY+9],[track-3,weightY+9]])
    box('#7a8066',track-2,weightY,5,7);box('#a1a183',track-2,weightY,2)
    ring(p,track,-60,4,'#354339','#8a8163');box('#b7a276',track-1,-61,2,2)
  }
  masonry(p,-38,-66,76,8,gateFrame,1)
  masonry(p,-33,-73,66,8,gateFrame)
  poly('#3d5145',[[-30,-73],[-24,-79],[-13,-79],[-10,-82],[9,-82],[12,-80],[24,-79],[30,-73]])
  box('#8b987c',-23,-79,11);box('#a3aa88',-9,-82,15)
  box('#344b3e',-28,-71,56,4)
  for(let i=0;i<9;i++){
    const x=-24+i*6;line('#73846a',x,-68,x+2,-70);line('#849071',x+2,-70,x+4,-68)
  }
  poly('#465b4b',[[-5,-80],[5,-80],[6,-74],[0,-70],[-6,-75]])
  box(active?'#bad1a6':'#a1a780',-1,-78,3,4)
  for(const [x,y,w] of [[-28,-76,6],[-20,-79,4],[-37,-65,9],[20,-72,6],[-31,-28,3]])box('#809065',x,y,w,2)
  line('#627755',-32,-65,-34,-58);line('#8b966a',-34,-59,-32,-55)
  box('#39493c',-40,-1,80);box('#89927b',-19,-1,37)
}
function sunDoor(ctx,p,open,active){
  const {box,line,poly}=p, middle=22,height=66
  entryShadow(p,middle,height);movingSlab(ctx,p,middle,height,open,true)
  // Handcut voussoirs form an arch over the reveal, each with its own bevel.
  for(let i=0;i<11;i++){
    const a=-Math.PI+i*Math.PI/11,b=a+Math.PI/11
    const chart=(angle,r)=>[Math.round(Math.cos(angle)*r),-62+Math.round(Math.sin(angle)*r)]
    const radii=i===5?[36,21]:[33,22]
    const q=[chart(a,radii[0]),chart(b,radii[0]),chart(b,radii[1]),chart(a,radii[1])]
    poly(i===5?'#a39d7d':i%3===0?'#87937c':'#73816d',q)
    line('#acaf91',...q[0],...q[1]);line('#34483f',...q[1],...q[2]);line('#435747',...q[2],...q[3])
  }
  // The arched tympanum supports the lintel and carries the channel into the sun disk.
  for(let y=-84;y<-64;y++){
    const span=Math.floor(Math.sqrt(Math.max(0,22*22-(y+62)*(y+62))))
    box('#3e5145',-span,y,span*2+1)
  }
  ring(p,0,-73,8,'#9c8965','#5c6755');ring(p,0,-73,5,'#c5ac77',active?'#a7c3a0':'#8c8768')
  box(active?'#e1d7a3':'#c1aa75',-1,-75,3,4)
  for(const side of [-1,1]){
    const x=side<0?-36:22
    masonry(p,x-2,-65,18,7,sunFrame)
    for(let i=0;i<4;i++)masonry(p,x,-58+i*13,14,13,sunFrame,i%2)
    masonry(p,x-3,-7,20,6,sunFrame)
    const axis=x+7
    for(const y of [-49,-36,-23]){
      line('#65765e',axis-4,y,axis,y-4);line('#a1a280',axis,y-4,axis+3,y-1);box('#b6a67d',axis-1,y-2,2)
    }
    // Exposed pins slide down the vertical channel as the bronze-faced seal rises.
    const shaft=side*39+1,weightY=-52+Math.round(open*32)
    box('#354137',shaft-1,-55,3,45)
    box('#8d8060',shaft,-55,1,55+weightY);box('#c2a571',shaft-2,weightY,5,3)
    box('#766f53',shaft-2,weightY+3,5,7);box('#a79a6f',shaft-2,weightY+3,1,6)
  }
  masonry(p,-23,-66,46,4,sunFrame);box('#c7ad77',-18,-64,34)
  for(const [x,y,w] of [[-26,-84,5],[-29,-78,3],[29,-62,4],[-34,-19,3]])box('#899372',x,y,w)
  box('#3c483c',-40,-1,81);box('#a3a48a',-20,-1,40)
}
// A roadside marker. Its worn crown still bears the old road, with a newer home arrow below.
function milestone({box,line,poly}){
  poly('#293831',[[-14,-1],[-13,-5],[-11,-7],[-10,-30],[-7,-36],[1,-39],[7,-36],[10,-32],[11,-7],[14,-4],[15,0]])
  poly('#687466',[[-11,-4],[-9,-29],[-7,-34],[0,-37],[6,-34],[8,-31],[9,-5],[5,-3],[-4,-2]])
  poly('#89907a',[[-9,-26],[-8,-31],[-6,-34],[0,-36],[3,-34],[-4,-32],[-6,-27],[-6,-6],[-9,-5]])
  poly('#4d6053',[[6,-33],[9,-29],[9,-6],[5,-4],[4,-9],[5,-15]])
  box('#526155',-5,-28,10,9);line('#9fa58c',-4,-26,3,-26)
  line('#445447',-4,-22,3,-27);line('#b1a991',-5,-21,4,-26)
  // Deeply incised arrow, deliberately angled toward home.
  line('#394d44',-7,-15,5,-15);line('#394d44',-7,-15,-3,-19);line('#394d44',-7,-15,-3,-11)
  line('#c8bd93',-6,-14,5,-14);line('#b8b493',-6,-15,-3,-18);line('#a1a88a',-6,-14,-3,-11)
  for(const x of [-4,-1,2])box('#405147',x,-9,1,3)
  box('#9ca37f',-5,-32,4);line('#89956e',-11,-5,-6,-6)
  for(const [x,y,z] of [[-15,-2,-6],[-13,-2,-9],[9,0,-4],[10,0,-7]])line('#78875d',x,y,x+2,z)
  box('#626f52',-13,-2,6);box('#9aa47b',7,-5,3)
}

function binoculars({box,line,poly},v,active,frame){
  const dy=[0,-1,-2,-1][frame]
  for(const side of [-1,1]){
    const x=side<0?-9:3
    // The eyecups turn inward, while both objective lenses project down and out.
    const shift=side<0?3:-3
    poly('#293a37',[[x+shift,dy-17],[x+shift+5,dy-17],[x+6,dy-7],[x+6,dy-2],[x+4,dy],[x-1,dy],[x-3,dy-2],[x-3,dy-5]])
    poly('#a18b60',[[x+shift+1,dy-15],[x+shift+4,dy-15],[x+4,dy-7],[x+5,dy-3],[x+3,dy-2],[x,dy-2],[x-1,dy-5]])
    box('#d5bb85',x+shift,dy-16,5,2);box('#4c625b',x,dy-6,4,3)
    box('#d5b780',x-2,dy-5,8,2);box('#607b74',x-1,dy-3,6,2);box('#c5d4b2',x,dy-3,3)
  }
  box('#4b4f41',-3,dy-11,6,3);box('#cfb281',-3,dy-12,6,2)
  box('#dbbd87',10,dy-15,3);box('#e2c997',11,dy-16,1,3)
}

function offeringSign(p,v,active){
  const {box,line,poly}=p
  // A triptych of relief panels on a pair of small carved posts.
  for(const x of [-17,11]){
    masonry(p,x,-18,7,16,gateFrame);box('#35463d',x-1,-3,9,3);box('#7d896e',x,-3,7)
  }
  poly('#283932',[[-24,-13],[-25,-30],[-22,-35],[-10,-36],[-6,-38],[4,-38],[7,-35],[21,-35],[25,-32],[24,-16],[20,-13]])
  poly('#697963',[[-23,-29],[-21,-33],[-10,-34],[-6,-36],[3,-36],[8,-33],[20,-33],[22,-31],[22,-17],[18,-15],[-20,-15]])
  box('#9ba58c',-20,-33,10);box('#b2b291',-5,-36,8);box('#4b5e50',-20,-30,40,13)
  box('#849177',-7,-30,1,13);box('#849177',7,-30,1,13)
  const tone=active?'#d5cd9f':'#b6b495'
  // Veined leaf, drop on a ripple, and the open palm.
  poly('#889b75',[[-18,-21],[-18,-25],[-15,-28],[-10,-28],[-11,-23],[-14,-20]])
  line(tone,-18,-20,-11,-27);line(tone,-15,-23,-16,-25)
  poly('#839f94',[[-3,-23],[0,-29],[3,-23],[2,-21],[-1,-20]])
  line(tone,0,-26,-1,-23);line('#a5b7a5',-4,-19,3,-19)
  box(tone,11,-24,6,4);box(tone,12,-21,4,2);line(tone,11,-23,9,-25)
  for(const [x,y] of [[12,-27],[14,-28],[16,-27],[18,-26]])box(tone,x,y,1,-22-y)
  for(const x of [-12,0,13])box('#a3956d',x,-16,3)
  for(const [x,y,w] of [[-22,-30,3],[-21,-33,3],[17,-33,3]])box('#8e9c75',x,y,w)
}

function unknownSword({poly,box,line},v,active,frame){
  // A silhouette read from both blade edges. Only the recessed pixels around it catch light.
  const rim=frame===1?'#8c977f':'#788b7c',dark='#152321'
  poly('#546e61',[[-5,-2],[-4,-12],[-2,-14],[-2,-19],[-11,-20],[-14,-25],[-12,-27],[-6,-24],[-1,-25],[2,-40],[8,-57],[12,-64],[12,-54],[10,-45],[6,-30],[4,-24],[10,-25],[14,-28],[14,-24],[11,-20],[4,-18],[1,-13],[1,-4],[-1,0]])
  poly(rim,[[-12,-25],[-8,-23],[-2,-23],[3,-42],[10,-60],[10,-51],[5,-30],[3,-22],[9,-23],[12,-25],[10,-21],[2,-19],[-1,-12],[-1,-4],[-3,-2],[-3,-13],[-1,-19],[-8,-21]])
  poly(dark,[[-4,-3],[-3,-13],[-1,-16],[0,-21],[-8,-22],[-12,-25],[-8,-24],[-1,-24],[3,-39],[9,-55],[11,-61],[10,-51],[7,-39],[3,-23],[9,-24],[13,-26],[11,-22],[3,-20],[0,-12],[0,-4],[-2,-1]])
  box('#283b34',-3,-11,2);box('#31433a',-3,-7,2)
  if(frame===2){line('#abb59c',8,-52,9,-55);box('#b1b9a1',9,-55)}
}

function slidingStone(ctx,p,open){
  const {box,line,poly}=p
  // A socket hewn into the plinth; stone feet, beveled lip and narrow track keep the lid grounded.
  poly('#293b33',[[-31,0],[-32,-4],[-29,-8],[-25,-9],[-25,-33],[-21,-36],[18,-36],[23,-32],[24,-9],[34,-7],[39,-3],[39,0]])
  masonry(p,-27,-35,51,30,gateFrame,1)
  box('#283930',-22,-31,40,24);box('#192923',-20,-29,36,20)
  box('#435342',-19,-10,34,2);line('#667466',-17,-11,13,-11)
  // A folded, blue-inked route and the edge of the sanctuary tablet sit behind the stone.
  poly('#716e53',[[-17,-12],[-14,-17],[-7,-16],[-3,-18],[3,-17],[4,-12],[-2,-10]])
  poly('#c7b48b',[[-15,-13],[-13,-16],[-7,-15],[-3,-17],[2,-16],[2,-13],[-3,-12],[-8,-13]])
  line('#778f89',-12,-15,-9,-14);box('#718982',-5,-15,3)
  masonry(p,7,-18,7,7,gateFrame,1);box('#a0a386',9,-16,3)
  poly('#576554',[[-31,-6],[-26,-8],[30,-8],[37,-5],[38,-2],[-31,-2]])
  box('#8c947c',-27,-7,59);box('#314437',-25,-3,58);box('#65735d',-27,-2,63)
  // The lid rides to the right on low bronze shoes. Show its full mass throughout the movement.
  const move=Math.round(open*38)
  ctx.save();ctx.translate(move,0)
  poly('#293b32',[[-23,-8],[-24,-29],[-20,-33],[12,-33],[16,-30],[17,-10],[13,-7]])
  poly('#6b7866',[[-22,-28],[-19,-31],[11,-31],[14,-29],[15,-11],[12,-9],[-21,-9]])
  poly('#84917b',[[-22,-28],[-19,-31],[11,-31],[13,-29],[-18,-28],[-19,-10],[-21,-10]])
  box('#475c4d',-16,-26,27,13);box('#5b6d5b',-15,-25,25,11)
  for(const [x,r] of [[-10,3],[-2,4],[6,3]]){
    ring(p,x,-20,r,'#9a9e7e','#536655')
    box('#b3b08b',x,-21,1,3)
  }
  line('#8b9478',-17,-12,9,-12);box('#455a49',11,-28,2,15)
  line('#435746',-14,-31,-11,-28);box('#93977b',-13,-29,2)
  box('#806e4e',-20,-9,6,2);box('#9b8661',7,-9,6,2)
  ctx.restore()
}
function shopBell({box,line,poly}){
 const brass='#caa158',shadow='#55412b'
 box(shadow,-2,-18,4,6);box('#e6ce88',-1,-18,2,5)
 poly(shadow,[[-9,-2],[-7,-5],[-5,-12],[-2,-14],[3,-14],[6,-11],[7,-5],[9,-2],[9,0],[-9,0]])
 poly(brass,[[-7,-3],[-5,-6],[-4,-10],[-1,-12],[2,-12],[4,-9],[6,-4],[7,-3]])
 line('#f7dfa1',-4,-6,-2,-11);box('#9b743e',-8,-3,16,2);box('#efce82',-8,-2,16,1)
}
function roadMap({box,line,poly}){
 poly('#73533b',[[-18,0],[-15,-12],[13,-12],[18,0]])
 poly('#e1c38b',[[-16,-1],[-14,-11],[12,-11],[16,-1]])
 line('#7d9698',-11,-10,-3,-7);line('#7d9698',-3,-7,1,-3);line('#7d9698',1,-3,8,-2)
 line('#955642',-12,-4,-5,-5);line('#955642',-5,-5,1,-8);line('#955642',1,-8,9,-7)
 box('#694733',8,-9,2,3);box('#694733',7,-8,4,1)
}
function friezeMark({box,poly}){
 poly('#3e3429',[[-5,-16],[4,-16],[5,-14],[4,-6],[2,-4],[-3,-4],[-5,-6]])
 box('#e9bd68',-2,-14,4,8);box('#fff0b8',-2,-14,1,6)
 box('#3e3429',-3,-3,6,5);box('#ffe19b',-2,-2,4,3)
}
function resetArrow({poly}){
 const curve=[[5,-8],[4,-5],[1,-3],[-3,-3],[-6,-6],[-6,-10],[-3,-13],[3,-13]]
 const arrowhead=[[1,-17],[8,-12],[1,-8]]
 poly('#49392b',[[9,-9],[8,-4],[4,0],[-4,0],[-9,-4],[-9,-12],[-4,-16],[-1,-16],[-1,-19],[10,-12]])
 poly('#ffdd95',[...curve,[3,-11],[-2,-11],[-4,-9],[-4,-7],[-2,-5],[1,-5],[3,-7],[3,-8]])
 poly('#ffdd95',arrowhead)
}
function travelArrow({poly},variant){
 // variant 1 points left, variant 2 up a stair (the arrow turned a quarter about its middle)
 const face=variant===1?-1:1
 const turn=points=>variant===2?points.map(([x,y])=>[1+(y+7),-7-(x-1)]):points.map(([x,y])=>[x*face,y])
 poly('#49392b',turn([[-7,-9],[0,-9],[0,-14],[9,-7],[0,0],[0,-5],[-7,-5]]))
 poly('#ffdd95',turn([[-6,-8],[2,-8],[2,-11],[7,-7],[2,-3],[2,-6],[-6,-6]]))
}
const drawings={...forestProps,travelArrow,resetArrow,shopBell,roadMap,friezeMark,milestone,binoculars,offeringSign,unknownSword,tablet,herb,chest,mechanism,mirror,mural,pedestal,lantern,fragment,map:mapArt,campfire,platform,sword,letter,letters,shell,basket,satchel,flower}
const animated = new Set(['winch','jettyWinch','oldBanner','springCistern','pipeManifold','binoculars','unknownSword','herb','mechanism','lantern','fragment','campfire','flower','flameBowl'])

export function drawProp(ctx,kind,x,y,{time=0,active=false,variant=0,open=active?1:0,failure=0}={}){
  if(typeof kind==='string'&&kind.startsWith('ar:'))return drawArunika(ctx,kind.slice(3),x,y,{active,time})
  const isGate=kind==='stoneGate'||kind==='sunDoor'
  const isCover=kind==='slidingStone'||kind==='throneCover'
  const draw=drawings[kind]
  if(!draw && !isGate && !isCover)return
  const wrapped=((Number(variant)||0)%3+3)%3
  const v=kind==='mirror' ? Math.round(((variant%(Math.PI*2)+Math.PI*2)%(Math.PI*2))*50)/50 : Math.floor(wrapped)
  const frame=animated.has(kind)?Math.floor(Math.max(0,time)*(kind==='campfire'||kind==='flameBowl'?7:2.5))%4:0
  const travel=(isGate||isCover)?Math.round(Math.max(0,Math.min(1,open))*64):0
  const fault=kind==='mechanism'?Math.round(Math.max(0,Math.min(1,failure))*12):0
  const key=[kind,v,Number(!!active),frame,travel,fault].join('/')
  const ox=isGate?43:isCover?58:35,oy=isGate?99:kind==='unknownSword'?67:39
  let stamp=stamps.get(key)
  if(!stamp){
    stamp=document.createElement('canvas')
    stamp.width=ox*2;stamp.height=oy+3
    const pixel=stamp.getContext('2d')
    pixel.translate(ox,oy)
    const p=brush(pixel)
    if(isGate){
      const gate=kind==='stoneGate'?stoneGate:sunDoor
      gate(pixel,p,travel/64,!!active)
    }else if(isCover)slidingStone(pixel,p,travel/64)
    else draw(p,v,!!active,frame,fault/12)
    stamps.set(key,stamp)
  }
  ctx.save()
  ctx.imageSmoothingEnabled=false
  if(kind==='travelArrow')ctx.globalAlpha=.55+.4*Math.sin(time*1.8)
  ctx.drawImage(stamp,Math.round(x)-ox,Math.round(y)-oy+(['friezeMark','resetArrow'].includes(kind)?Math.round(Math.sin(time*3)*2):0))
  ctx.restore()
}
