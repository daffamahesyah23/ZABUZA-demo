import {makeCave,SIGN_NAMES,SIDES,CAVES,GATES} from './cave-rules.js'
import {spawnEnemies} from './combat.js'
import {forestMaps,sequence} from './forest-story.js'
const $=id=>document.getElementById(id)
const LAMPS=[330,382,434]
const tablets={
 cave1:c=>[`A row of carved signs: ${c.row.map(k=>SIGN_NAMES[k][0]).join(' · ')}. Beneath it: “Count the flames that still keep watch. Walk that many signs along the row, and pass beneath the last.”`,`Deretan tanda terukir: ${c.row.map(k=>SIGN_NAMES[k][1]).join(' · ')}. Di bawahnya: “Hitung api yang masih berjaga. Melangkahlah sebanyak itu di sepanjang deretan, lalu lewati tanda terakhir.”`],
 cave2:()=>['“Every root in this hall bows toward the true way. The root that guards it bows to no one.”','“Setiap akar di ruangan ini membungkuk ke arah jalan yang benar. Akar yang menjaganya tak membungkuk pada siapa pun.”'],
 cave3:()=>['“The last door wears the sign the dark has refused twice.”','“Pintu terakhir memakai tanda yang dua kali ditolak kegelapan.”']
}
const help=[
 ['Daffa','Want to try my luck this time?','Kali ini mau coba keberuntunganku?'],
 ['Najwa','Do you even know the way out?','Emangnya kamu tahu jalan keluarnya?'],
 ['Daffa','No. But I think we’ve been in here long enough.','Nggak. Tapi kayaknya kita udah cukup lama di sini.']
]
const outHelped=[
 ['Najwa','Wait... you just picked three right gates. In a row.','Tunggu... kamu barusan milih tiga gerbang yang benar. Berturut-turut.'],
 ['Daffa','Yeah?','Iya?'],
 ['Najwa','Are you sure you were just guessing?','Kamu yakin tadi cuma nebak?'],
 ['Daffa','This is my lucky day, I guess.','This is my lucky day, I guess.']
]
const outNormal=[
 ['Najwa','Daylight... We’re out.','Cahaya matahari... Kita keluar.'],
 ['Daffa','Remind me never to argue with a carving again.','Ingatkan aku buat nggak pernah ngeyel sama ukiran lagi.'],
 ['Najwa','Look over there. Those wagons carry the royal crest.','Lihat ke sana. Kereta-kereta itu berlambang kerajaan.']
]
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
  if(s.cave.mistakes>=10&&!s.cave.helped&&s.scene==='cave1'){f.speak(help,()=>{s.cave.guide=true;g.persist();this.walk()},{focus:g.d.x});return true}
  if(s.scene==='cave1'&&!s.flags.ii_caveIn){f.speak([['Daffa','Three doors. Which one, navigator?','Tiga pintu. Yang mana, penunjuk jalan?'],['Najwa','Fatih said the carvings never say it plainly. Let’s look around first.','Kata Fatih ukirannya nggak pernah terang-terangan. Lihat-lihat dulu.']],()=>g.flag('ii_caveIn'),{focus:g.p.x+40});return true}
  return false
 }
 things(){return this.inCave?forestMaps[this.s.scene].things.filter(o=>o.gate!==undefined||o.caveTablet):[]}
 eligible(o){if(o.caveTablet)return true;return this.pendingCaves&&!this.s.cave.ambush&&!this.s.cave.guide}
 label(o){const tr=this.g.language.enabled
  if(o.caveTablet)return tr?'Baca ukiran':'Read the carving'
  const sign=SIGN_NAMES[this.s.cave.signs[this.index][o.gate]],side=SIDES[o.gate]
  return tr?`Masuk gerbang ${side[1]} · ${sign[1]}`:`Enter the ${side[0]} gate · ${sign[0]}`}
 goal(){const s=this.s;if(!this.pendingCaves)return null
  if(s.cave.ambush)return this.forest.tr('Drive off the creatures','Usir para monster')
  return null}
 interact(o){const f=this.forest,g=this.g
  if(o.caveTablet){const [en,id]=tablets[this.s.scene](this.s.cave);f.speak([['',en,id]],null,{focus:o.x});return}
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
   if(at<2){f.go(CAVES[at+1],80);return}
   if(guided){c.helped=true;c.guide=false}
   f.complete(sequence.flat().find(o=>o.id==='ii_caves'));f.go('supplies',90);return
  }
  c.mistakes++;g.fx('wrong')
  if(Math.random()<.5){c.battles++;c.ambush={map:CAVES[Math.floor(Math.random()*3)],n:c.battles,set:Math.floor(Math.random()*ambushes.length)};g.persist();f.go(c.ambush.map,80);return}
  g.persist();f.go('cave1',80)
 }
 tick(dt){
  const s=this.s,a=s.cave?.ambush;if(!a||a.map!==s.scene)return
  if(this.g.enemies.some(e=>e.id.startsWith('ambush.')&&e.hp>0))return
  if(!this.clear){this.g.notify(this.forest.tr('The passage behind you is clear.','Lorong di belakangmu sudah aman.'))}
  this.clear+=dt;if(this.clear>1.4&&!this.g.cine.running){s.cave.ambush=null;s.kills=s.kills.filter(k=>!k.startsWith('ambush.'));this.clear=0;this.g.persist();this.forest.go('cave1',80)}
 }
 draw(c,t){
  if(!this.inCave||!this.s.cave)return
  const g=this.g,gy=g.level.ground,cave=this.s.cave,at=this.index
  GATES[this.s.scene].forEach((x,i)=>drawGate(c,x,gy,cave.signs[at][i],this.forest.ride?.kind==='gate'&&this.forest.ride.gate===i?this.forest.ride.t:0))
  if(at===0)LAMPS.forEach((x,i)=>drawLamp(c,x,gy,i<cave.lamps,t))
  if(at===1)GATES.cave2.forEach((x,i)=>drawRoot(c,x,gy,cave.roots[i]))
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
// A carved stone doorway about 2.4 m tall (38 px), the same weight as the Chapter I sanctuary gates.
export function drawGate(c,x,gy,sign,open=0){
 const L=x-20,T=gy-58
 px(c,'#262a2a',L-2,gy-2,44,3)
 px(c,'#4c514b',L,T+6,8,52);px(c,'#4c514b',L+32,T+6,8,52)
 px(c,'#666b62',L+1,T+6,3,52);px(c,'#666b62',L+33,T+6,3,52);px(c,'#353a37',L+7,T+6,1,52);px(c,'#353a37',L+39,T+6,1,52)
 for(const y of [T+18,T+31,T+44]){px(c,'#3a3f3b',L,y,8,1);px(c,'#3a3f3b',L+32,y,8,1)}
 px(c,'#15181a',L+8,T+12,24,46);px(c,'#0d0f11',L+10,T+16,20,42)
 if(open>0){const a=Math.sin(Math.min(1,open)*Math.PI);c.fillStyle=`rgba(226,205,150,${(a*.35).toFixed(3)})`;c.fillRect(L+10,T+16,20,42)}
 px(c,'#5a5f57',L-3,T,46,8);px(c,'#757a6e',L-3,T,46,2);px(c,'#3a3f3b',L-3,T+7,46,1);px(c,'#4c514b',L+2,T-3,36,3)
 const rows=glyphs[sign];for(let r=0;r<7;r++)for(let k=0;k<7;k++)if(rows[r][k]==='#')px(c,'#2b302d',x-3+k,T+1+r*1,1,1)
 px(c,'#4d6a3e',L,T+5,5,2);px(c,'#5f7f45',L+34,T+56,6,2);px(c,'#4d6a3e',L+35,T+2,4,1)
}
function drawLamp(c,x,gy,lit,t){
 px(c,'#2f2c27',x,gy-128,1,44)
 px(c,'#3c362d',x-3,gy-84,7,2);px(c,lit?'#f6c76f':'#26231f',x-2,gy-82,5,6);px(c,'#3c362d',x-3,gy-76,7,2)
 if(lit){const f=.18+.04*Math.sin(t*7+x);c.fillStyle=`rgba(255,196,110,${f.toFixed(3)})`;c.beginPath();c.arc(x+.5,gy-79,11,0,Math.PI*2);c.fill();px(c,'#fff0c4',x-1,gy-81,2,3)}
}
// A root hanging from the vault above a gate; `lean` -1 or +1 bows it sideways, 0 hangs straight.
function drawRoot(c,x,gy,lean){
 for(let y=0;y<62;y++){const k=y/62,dx=Math.round(lean*20*k*k),w=k<.7?3:2;px(c,'#4a3a2c',x+dx-1,gy-138+y,w,1);if(y%7===3)px(c,'#6b5440',x+dx,gy-138+y,1,1)}
 px(c,'#5f7f45',x-2,gy-140,5,2)
}
