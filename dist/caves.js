import {makeCave,mistake,arrive,HELP_AFTER,SIGN_NAMES,SIDES,CAVES,GATES} from './cave-rules.js'
import {spawnEnemies} from './combat.js'
import {forestMaps,sequence} from './forest-story.js'
const $=id=>document.getElementById(id)
const help=[
 ['Daffa','Want to try my luck this time?','Kali ini mau coba keberuntunganku?'],
 ['Najwa','Do you even know the way out?','Emangnya kamu tahu jalan keluarnya?'],
 ['Daffa','No. But I think we’ve been in here long enough.','Nggak. Tapi kayaknya kita udah cukup lama di sini.']
]
const outHelped=[
 ['Najwa','Wait... you just picked three right gates. In a row.','Tunggu... kamu barusan milih tiga gerbang yang benar. Berturut-turut.'],
 ['Daffa','Yeah?','Iya?'],
 ['Najwa','Next time, you go first from the start.','Lain kali kamu saja yang jalan duluan dari awal.'],
 ['Daffa','This is my lucky day, I guess.','Hari ini aku lagi hoki, kayaknya.']
]
const outNormal=[
 ['Najwa','Daylight... We’re out.','Cahaya matahari... Kita keluar.'],
 ['Daffa','So that’s what showing your resolve looks like. Mostly walking in circles.','Jadi begitu ya rasanya menunjukkan tekad. Kebanyakan sih jalan muter-muter.'],
 ['Najwa','Look over there. Those wagons carry the royal crest.','Lihat ke sana. Kereta-kereta itu berlambang kerajaan.']
]
// Ambushes wait in Cave I, where a wrong gate always leads back; they stand between Najwa and the gates.
const ambushes=[[['wolf',420],['wisp',610]],[['bark',460],['wolf',700]],[['wisp',380],['wolf',560],['wisp',760]],[['bark',400],['wisp',640]]]
export class Caves{
 constructor(forest){this.forest=forest;this.g=forest.g;this.clear=0}
 get s(){return this.g.s}
 get index(){return CAVES.indexOf(this.s.scene)}
 get inCave(){return this.index>=0}
 get pendingCaves(){return !this.s.flags.ii_caves&&this.inCave}
 enter(){
  const s=this.s;this.clear=0
  if(!this.inCave)return
  s.cave??=makeCave()
  const a=s.cave.ambush;if(a?.map===s.scene)this.g.enemies.push(...spawnEnemies({enemies:ambushes[a.set],ground:this.g.level.ground},{kills:s.kills,scene:'ambush.'+a.n}))
 }
 after(){
  const s=this.s,f=this.forest,g=this.g
  if(s.scene==='supplies'&&s.flags.ii_caves&&!s.flags.ii_caveExit){f.speak(s.cave?.helped?outHelped:outNormal,()=>g.flag('ii_caveExit'),{focus:g.p.x+80});return true}
  if(!this.pendingCaves||s.cave.ambush)return false
  if(s.cave.guide){this.walk();return true}
  if(s.cave.mistakes>=HELP_AFTER&&!s.cave.helped&&s.scene==='cave1'){f.speak(help,()=>{s.cave.guide=true;g.persist();this.walk()},{focus:g.d.x});return true}
  if(s.scene==='cave1'&&!s.flags.ii_caveIn){f.speak([['Daffa','Three doors. Which one, navigator?','Tiga pintu. Yang mana, penunjuk jalan?'],['Najwa','The carvings are worn smooth. Nothing here says which way.','Ukirannya sudah aus. Nggak ada yang nunjukin jalannya.'],['Daffa','Then we pick one and keep walking.','Ya udah, pilih satu terus jalan aja.']],()=>g.flag('ii_caveIn'),{focus:g.p.x+40});return true}
  return false
 }
 things(){return this.inCave?forestMaps[this.s.scene].things.filter(o=>o.gate!==undefined):[]}
 eligible(o){return this.pendingCaves&&!this.s.cave.ambush&&!this.s.cave.guide}
 label(o){const tr=this.g.language.enabled
  const sign=SIGN_NAMES[this.s.cave.signs[this.index][o.gate]],side=SIDES[o.gate]
  return tr?`Masuk gerbang ${side[1]} · ${sign[1]}`:`Enter the ${side[0]} gate · ${sign[0]}`}
 goal(){const s=this.s;if(!this.pendingCaves)return null
  if(s.cave.ambush)return this.forest.tr('Drive off the creatures','Usir para monster')
  return null}
 interact(o){const f=this.forest,g=this.g
  g.keys.clear();$('prompt').hidden=true;g.fx('stone-gate');f.ride={kind:'gate',gate:o.gate,x:o.x,t:0,from:g.p.x}
 }
 // Daffa leads Najwa to the true gate of the cave they are in.
 walk(){const g=this.g,x=GATES[this.s.scene][this.s.cave.pattern[this.index]];g.keys.clear();$('prompt').hidden=true;this.forest.ride={kind:'guide',x,t:0,wait:0}}
 motion(dt){
  const f=this.forest,g=this.g,r=f.ride,p=g.p,d=g.d
  if(r.kind==='gate'){r.t=Math.min(1,r.t+dt/.9);const k=Math.min(1,r.t/.7);p.x=r.from+(r.x-r.from)*k*k*(3-2*k);p.state=k<1?'walk':'idle';p.face=Math.sign(r.x-r.from)||1;d.x=p.x-22;d.state=p.state;d.face=p.face;this.s.x=p.x
   if(r.t===1){f.ride=null;this.pass(r.gate)}return true}
  if(r.kind==='guide'){const dx=r.x-d.x
   if(Math.abs(dx)>1.5){d.x+=Math.sign(dx)*Math.min(Math.abs(dx),54*dt);d.state='walk';d.face=Math.sign(dx)}else{d.state='idle';r.wait+=dt}
   const target=d.x-Math.sign(dx||1)*24,px=target-p.x;if(Math.abs(px)>2){p.x+=Math.sign(px)*Math.min(Math.abs(px),58*dt);p.state='walk';p.face=Math.sign(px)}else p.state='idle'
   this.s.x=p.x;if(r.wait>.6){g.fx('stone-gate');f.ride=null;this.pass(this.s.cave.pattern[this.index],true)}return true}
  return false
 }
 pass(gate,guided=false){
  const s=this.s,c=s.cave,g=this.g,f=this.forest,at=this.index
  if(gate===c.pattern[at]){
   if(at<2){if(!guided)arrive(c,at+1);g.persist();f.go(CAVES[at+1],80);return}
   if(guided){c.helped=true;c.guide=false}
   f.complete(sequence.flat().find(o=>o.id==='ii_caves'));f.go('supplies',90);return
  }
  mistake(c);g.fx('wrong')
  if(Math.random()<.5){c.battles++;c.ambush={map:'cave1',n:c.battles,set:Math.floor(Math.random()*ambushes.length)}}
  g.persist();f.go('cave1',80)
 }
 tick(dt){
  const s=this.s,a=s.cave?.ambush;if(!a||a.map!==s.scene)return
  if(this.g.enemies.some(e=>e.id.startsWith('ambush.')&&e.hp>0))return
  if(!this.clear){this.g.notify(this.forest.tr('The passage behind you is clear.','Lorong di belakangmu sudah aman.'))}
  // Najwa stays where she fought: the gates open to her again, and the maze goes on from here.
  this.clear+=dt;if(this.clear>1.4&&!this.g.cine.running){s.cave.ambush=null;s.kills=s.kills.filter(k=>!k.startsWith('ambush.'));this.clear=0;this.g.persist();this.after()}
 }
 draw(c,t){
  if(!this.inCave||!this.s.cave)return
  const g=this.g,gy=g.level.ground,cave=this.s.cave,at=this.index
  const xs=GATES[this.s.scene];for(const [i,x] of [xs[0]-150,(xs[0]+xs[1])/2,(xs[1]+xs[2])/2,xs[2]+140].entries())drawLamp(c,Math.round(x),gy,t,[118,104,112,96][i])
  xs.forEach((x,i)=>drawGate(c,x,gy,cave.signs[at][i],this.forest.ride?.kind==='gate'&&this.forest.ride.gate===i?this.forest.ride.t:0))
 }
}
// 7×7 carvings above each gate's lintel.
const glyphs={
 sun:['..#.#..','...#...','#.###.#','.#####.','#.###.#','...#...','..#.#..'],
 moon:['..###..','.##....','##.....','##.....','##.....','.##....','..###..'],
 leaf:['....##.','...###.','..####.','.####..','.###...','.#.....','#......'],
 water:['.......','.#..#..','#.##.#.','.......','.#..#..','#.##.##','.......'],
 flame:['...#...','..##...','..###..','.####..','.#####.','.##.##.','..###..'],
 stone:['.......','..###..','.#####.','######.','#######','.#####.','.......']
}
function px(c,color,x,y,w=1,h=1){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
// Weathered cave stone, a four-step ramp lit from the upper left, with ink mortar; moss and roots grow on it.
const STONE=['#2a2e2d','#454b47','#5f665e','#7c8378','#9da394'],INK='#141716',MOSS=['#2f4a26','#4b6e33','#6f9447']
const DEEP=['#07090a','#0b0e10','#10151a','#16202a']
const gateArt=new Map()
// A carved stone archway about 2.6 m tall (64 px): voussoirs around a round head, coursed jambs, a keystone
// carrying the gate's carving, a worn threshold step. Painted once per carving, then stamped.
function gateStamp(sign){
 if(gateArt.has(sign))return gateArt.get(sign)
 const W=52,H=68,cx=26,cy=24,cv=document.createElement('canvas');cv.width=W;cv.height=H
 const c=cv.getContext('2d'),R0=11,R1=20,set=(col,x,y,w=1,h=1)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 // Which stone a pixel belongs to: -1 opening, -2 outside, else a stone id. Ring stones by angle; jamb courses by row.
 const stone=(x,y)=>{
  const dx=x+.5-cx,dy=y+.5-cy,d=Math.hypot(dx,dy)
  if(y<cy){if(d<R0)return -1;if(d>R1)return -2;const a=Math.atan2(-dy,dx);return Math.min(8,Math.floor(a/Math.PI*9))}
  if(y>=H-4)return -2
  if(Math.abs(dx)<R0)return -1
  if(Math.abs(dx)>R1)return -2
  return 20+(dx<0?0:50)+Math.floor((y-cy+((dx<0)?0:4))/9)
 }
 // The opening: a dark throat that deepens upward, a cool breath of air near the floor.
 for(let y=0;y<H-4;y++)for(let x=0;x<W;x++)if(stone(x,y)===-1){const k=(y-(cy-R0))/(H-4-(cy-R0));set(DEEP[Math.min(3,Math.floor(k*k*4.2))],x,y)}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const id=stone(x,y);if(id<0)continue
  const edge=[[1,0],[-1,0],[0,1],[0,-1]].some(([u,v])=>{const o=stone(x+u,y+v);return o!==id&&o!==-2})
  const out=[[1,0],[-1,0],[0,1],[0,-1]].some(([u,v])=>stone(x+u,y+v)===-2||x+u<0||x+u>=W)
  if(out||edge){set(INK,x,y);continue}
  // Light from the upper left: a stone's lit top-left rim, its shaded lower-right rim, a mid face.
  const lit=stone(x-1,y-1)!==id||stone(x-1,y)!==id,shade=stone(x+1,y+1)!==id||stone(x+1,y)!==id
  const base=(id*7)%3===0?2:(id*5)%4===0?1:2
  set(STONE[lit?base+2:shade?base-1:base],x,y)
  if(((x*13+y*7+id*3)%23)===0)set(STONE[base-1],x,y)
 }
 // Keystone, proud of the ring, with the carving cut into it.
 set(INK,cx-6,cy-R1-3,13,14);set(STONE[3],cx-5,cy-R1-2,11,12);set(STONE[4],cx-5,cy-R1-2,11,1);set(STONE[4],cx-5,cy-R1-2,1,12);set(STONE[1],cx+5,cy-R1-1,1,11);set(STONE[1],cx-4,cy-R1+9,10,1)
 const rows=glyphs[sign];for(let r=0;r<7;r++)for(let k=0;k<7;k++)if(rows[r][k]==='#'){set('#262b28',cx-3+k,cy-R1+r);if(r<6&&rows[r+1][k]!=='#')set(STONE[4],cx-3+k,cy-R1+r+1)}
 // Threshold step and sill.
 set(INK,cx-24,H-5,48,5);set(STONE[2],cx-23,H-4,46,3);set(STONE[4],cx-23,H-4,46,1);set(STONE[1],cx-23,H-2,46,1)
 // Moss on the shoulders and along the step; roots creeping over the right of the arch.
 for(const [x,y,w] of [[cx-19,cy-9,6],[cx-17,cy-12,4],[cx+11,cy-15,5],[cx-24,H-5,7],[cx+15,H-5,9],[cx-20,cy+30,2]]){set(MOSS[1],x,y,w,2);set(MOSS[2],x+1,y,w-2,1)}
 for(let i=0;i<14;i++){const x=cx+13+Math.round(Math.sin(i*.6)*1.5),y=cy-17+i*2;set('#3f2f22',x,y,2,2);if(i%3===0)set('#6b5440',x,y,1,1)}
 set(MOSS[2],cx+13,cy+12,2,2)
 gateArt.set(sign,cv);return cv
}
// Drawn with its threshold at the cave floor; `open` (0…1) lets lamplight spill from the passage as Najwa steps through.
export function drawGate(c,x,gy,sign,open=0){
 const art=gateStamp(sign),L=Math.round(x-26),T=gy-64
 c.fillStyle='#10151566';c.fillRect(L+2,gy,48,2)
 c.drawImage(art,L,T)
 if(open>0){const a=Math.sin(Math.min(1,open)*Math.PI);c.fillStyle=`rgba(226,205,150,${(a*.4).toFixed(3)})`;c.fillRect(L+15,T+15,22,45)}
}
// An iron lamp hung from the vault on a chain: a warm pool on the rock, a flame that breathes.
function drawLamp(c,x,gy,t,len){
 const y=gy-len,f=.5+.5*Math.sin(t*5.3+x*.7)
 const halo=c.createRadialGradient(x+.5,y+6,1,x+.5,y+6,34);halo.addColorStop(0,`rgba(255,196,110,${(.2+.05*f).toFixed(3)})`);halo.addColorStop(1,'rgba(255,196,110,0)')
 c.fillStyle=halo;c.fillRect(x-34,y-28,69,68)
 for(let k=0;k<y-2;k+=3){px(c,'#2b2a27',x,k,1,2);px(c,'#4b4740',x,k,1,1)}
 px(c,INK,x-4,y-1,9,2);px(c,'#4c463c',x-3,y-1,7,1)
 px(c,INK,x-3,y+1,7,9);px(c,'#3a352e',x-3,y+1,1,9);px(c,'#3a352e',x+3,y+1,1,9);px(c,'#3a352e',x-1,y+1,1,9)
 px(c,'#f6c76f',x-2,y+3,1,5);px(c,'#f6c76f',x+2,y+3,1,5);px(c,'#ffe7a6',x,y+3+(f>.6?0:1),1,5-(f>.6?0:1));px(c,'#fff6d8',x,y+5,1,2)
 px(c,INK,x-4,y+10,9,2);px(c,'#4c463c',x-3,y+10,7,1);px(c,INK,x,y+12,1,2)
}
