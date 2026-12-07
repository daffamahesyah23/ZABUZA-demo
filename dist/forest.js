import {forestGroups,pending} from './forest-story.js'
import {lines} from './forest-lines.js'
import {Workshop} from './forest-puzzles.js'
import {Rootbound,drawRoots} from './rootbound.js'
import {tonic,count} from './progression.js'
import {sound} from './audio.js'
import {dock} from './forest-art.js'
import {drawProp} from './props.js'
const $=id=>document.getElementById(id)
const extra={
 pack:[['Daffa','You take the food. I’ll roll up the blankets. Leave the coals cold.','Kamu kemasi makanan, ya. Biar aku gulung selimut. Baranya harus padam dulu.']],
 returnBayu:[['Bayu','Three cuts in the binding and not one in the guardian. That’s how I know you learned the lesson.','Tiga tebasan ke pengikat, tak satu pun ke penjaganya. Kamu sudah paham pelajarannya.']],
 letterRoad:[['Fatih','I’m taking the medicine road toward Teluknaga. Anything I can carry?','Aku mau lewat jalur obat ke Teluknaga. Ada yang mau dititipkan?']],
 deliverLetter:[['Fatih','For Suri. I’ll put it into her own hands.','Untuk Suri. Akan kusampaikan langsung ke tangannya.']],
 write:[['Letter to Suri','Suri,\n\nI haven’t found Zabuza yet, but we’ve managed to break the first seal.','Suri,\n\nAku belum menemukan Zabuza, tapi kami berhasil memecahkan segel pertama.'],['Letter to Suri','There’s a tree here bigger than all the houses in Teluknaga. I also met a child named Abiyan, who gave me a bracelet. I think you two would get along.','Di sini ada pohon yang lebih besar dari semua rumah di Teluknaga. Aku juga kenal anak bernama Abiyan. Dia memberiku gelang. Kayaknya kalian bakal akrab.'],['Letter to Suri','I’ve learned a new sword technique. I’ll show you when I come home. Remember to take your medicine. Wait for us, okay?\n\n— Najwa','Aku belajar jurus pedang baru. Nanti kutunjukkan kalau sudah pulang. Jangan lupa minum obat. Tunggu kami, ya?\n\n— Najwa'],['Letter to Suri','P.S. Najwa can cut down trees now. Be careful.\n\n— Daffa','P.S. Sekarang Najwa bisa menebang pohon. Hati-hati.\n\n— Daffa'],...lines.postscript]
}
const additions={
 fatih:[['Fatih','Two vertical cuts lead home. Three lead to Arunika. A circle means danger. Check the arrow beneath each mark.','Dua guratan tegak menuju pulang. Tiga menuju Arunika. Lingkaran berarti bahaya. Periksa juga panah di bawahnya.']],
 nada:[['Nada','Royal workers installed measuring devices here. Months later our fingers started turning to ash. Medicine came at first, then the road closed. Now even the well is dry.','Petugas kerajaan memasang alat ukur di sini. Beberapa bulan kemudian, jari kami mulai jadi abu. Obat sempat datang, lalu jalan ditutup. Sekarang sumur pun kering.']],
 abiyan:[['Abiyan','Here. I braided it myself, by the well.','Ini buat Kakak. Aku sendiri yang menganyamnya di sumur.']],
 bayu:[['Bayu','Bring iron stock and fuel. While the new blade heats, I can show you what left those nicks in yours.','Ambil besi dan arang. Sambil menunggu bilah baru panas, akan kutunjukkan kenapa pedangmu penuh takik.']],
 legend:[['Nada','The first seal rests inside Heartwood. Take this key.','Segel pertama ada di dalam Heartwood. Bawa kunci ini.']]
}
const ferrySprite=new Image()
ferrySprite.src=new URL('./assets/props/forest-ferry.png',import.meta.url)
const pickups={bread:'Travel bread',broken:'Broken sword',abiyan:'Grass bracelet',shipment:'Royal shipment document',legend:'Heartwood key',write:'Letter to Suri',device:'Royal Binding Device'}
const components={
 drive:'Drive gear',transmit:'Transmission gear',rope:'Spare rope',pin:'Locking pin',brake:'Brake lever',
 iron:'Iron stock',fuel:'Forge charcoal',seed:'Seed',waterJar:'Water',flame:'Flame',coin:'Coin',feather:'Feather',pebble:'Stone'
}
const dungeonGates=[['ii_offerings',2930],['ii_balance',3450],['ii_gears',5750]]
const trainingText=[
 ['Strike the practice post three times · J','Tebas tiang latihan tiga kali · J'],
 ['Dodge the swinging arm on its flash, then counter · Shift, J','Hindari lengan saat berkilat, lalu balas · Shift, J'],
 ['Break the reinforced shield · L','Hancurkan perisai keras · L'],
 ['Break the guard, then land two light strikes · L, J, J','Patahkan pertahanan, lalu tebas dua kali · L, J, J'],
 ['Catch both marked posts in one crescent · L','Kenai dua tiang dengan satu tebas sabit · L']
]
export function guarantee(s,chest=false){
 if(chest&&!s.flags.ii_stock){s.inventory[tonic]=count(s,tonic)+3;s.flags.ii_stock=true;s.forestReserve=Math.max(5,count(s,tonic))}
 if(s.flags.ii_stock)s.inventory[tonic]=Math.max(5,s.forestReserve||0,count(s,tonic))
}
export class Forest{
 constructor(g){this.g=g;this.king=null;this.training=null;this.ride=null}
 tr(en,id){return this.g.language.enabled?id:en}
 get active(){return this.g.s?.chapter===2}
 goal(){const g=this.g,s=g.s,o=pending(s)[0]
  if(this.training)return trainingText[this.training.stage][+g.language.enabled]
  if(this.king&&this.king.mode!=='peace'&&this.king.phase>1)return this.king.phase===2?this.tr('Cut both living roots with Crescent Break','Potong kedua akar hidup dengan tebas sabit'):this.tr('Break three bindings during recovery','Patahkan tiga pengikat saat penjaga lengah')
  return o?(g.language.enabled?o.indo:o.label):''
 }
 eligible(o){return !this.training&&!this.ride&&pending(this.g.s).includes(o)&&!o.fight}
 visible(o){const s=this.g.s;if(o.actor){
   const actors=forestGroups(s).flat().filter(n=>n.actor===o.actor)
   const current=actors.find(n=>!s.flags[n.id])||actors.at(-1)
   return current===o
  }
  if(o.root||o.to||o.fight||o.pickup)return this.eligible(o);return !o.id.startsWith('ii_return')&&(!s.flags.ii_seal||s.scene!=='arunika'||this.eligible(o))}
 say(key,done,opts={}){
  const src=extra[key]||lines[key]||[]
  const pre=key==='legend'?[['Inscription','He forged a blade not to take human lives, but to return the lives that had been taken from them.','Ia menempa bilah untuk mengembalikan hidup yang direnggut dari manusia.'],['Nada','The kingdom forbade people from telling this version of the legend.','Kerajaan melarang orang menceritakan versi legenda ini.']]:[]
  this.speak([...pre,...src,...(additions[key]||[])],done,opts)
 }
 speak(rows,done,opts={}){const g=this.g;g.cine.begin(rows.map(([speaker,en,id])=>[g.language.enabled&&speaker==='Letter to Suri'?'Surat untuk Suri':speaker,this.tr(en,id)]),done,opts)}
 enter(){
  const g=this.g,s=g.s;this.training=null;this.ride=null;this.king=null;this.gateMotion=null
  if(s.scene==='chamber'){if(!s.flags.ii_liberated)guarantee(s);this.king=new Rootbound(g);if(s.flags.ii_liberated){this.king.x=s.forestKingX||820;sound.scene('passage')}}
  if(s.scene==='heartwood'&&s.flags.ii_stock&&!s.flags.ii_liberated&&s.x>=5900)guarantee(s)
 }
 after(){
  const g=this.g,s=g.s
  if(s.scene==='dawn'&&!s.flags.ii_open)this.say('morning',()=>g.flag('ii_open'),{focus:g.d.x,lead:.6})
  if(s.scene==='ferrybank'&&!s.flags.ii_bank)this.banner('CHAPTER II',this.tr('The Forest That Remembers','Hutan yang Mengingat'),()=>this.say('bank',()=>g.flag('ii_bank'),{focus:220}))
  if(s.scene==='chamber'&&!s.flags.ii_liberated){g.shake=.2;this.say('king',()=>this.banner('THE ROOTBOUND KING',this.tr('Guardian of the First Seal','Penjaga Segel Pertama')),{lead:.65,focus:this.king.x})}
 }
 banner(a,b,done){
  const g=this.g;g.ui.screen='forestTitle';g.keys.clear();const host=$('center');host.hidden=false;host.className='forestTitle';host.replaceChildren()
  const box=document.createElement('div');box.className='forestTitleCard';const title=document.createElement('strong');title.textContent=a;const subtitle=document.createElement('p');subtitle.textContent=b;box.append(title,subtitle);host.append(box)
  setTimeout(()=>{if(g.ui.screen==='forestTitle'){g.ui.close();done?.()}},g.config.reduced?850:2400)
 }
 updateHud(){
  const g=this.g,b=this.king,show=this.active&&b&&b.mode!=='peace'&&!g.cine.running&&!g.ui.screen&&!g.busy
  if(this.active){$('bossHud').hidden=!show;if(show){$('bossHud').querySelector('span').textContent='The Rootbound King';$('bossHud').querySelector('i').style.width=(100*b.hp/b.max)+'%'}}
  const btn=$('crescent');btn.hidden=!this.active||!(g.s.flags.ii_training||this.training);btn.disabled=(g.p?.crescentCool||0)>0||g.s?.stamina<25;const cool=Math.ceil(g.p?.crescentCool||0);const name=cool?cool+' s':this.tr('Crescent','Sabit');if(!btn.hidden&&btn.lastElementChild.textContent!==name)btn.lastElementChild.textContent=name
 }
 interact(o){
  const g=this.g,s=g.s,done=()=>this.complete(o)
  if(this.training){g.notify(this.goal());return}
  if(o.to){
   if(g.enemies.some(e=>e.hp>0)){g.notify(this.tr('Make the trail safe before leaving.','Amankan jalurnya sebelum pergi.'));return}
   if(o.to==='chamber'){guarantee(s);g.persist()}
   if(o.to==='return'){g.travel('arunika');return}
   if(o.to==='heartwood')delete s.inventory['Heartwood key']
   g.travel(o.to);return
  }
  if(g.enemies.some(e=>e.hp>0&&Math.abs(e.x-o.x)<200)){g.notify(this.tr('Drive the creatures away first.','Usir monster di sekitar sini dulu.'));return}
  if(o.root){g.notify(this.tr('Face the roots and use Crescent Break · L','Hadap ke akar dan gunakan tebas sabit · L'));return}
  if(o.board){const open=()=>new Workshop(g,o,()=>{if(o.board==='lift')this.startRide(o,'lift',done);else{if(o.board.startsWith('trail')){this.startRide(o,'trail'+o.board.slice(-1),done);return}done()}})
   if(o.board==='balance'&&!s.flags.ii_help)this.say('help',()=>{g.flag('ii_help');open()},{focus:o.x});else open();return}
  if(o.training){sound.scene('forge');$('prompt').hidden=true;this.training={stage:0,hits:0,guard:false,dodged:false,t:0,x:o.x+23,o};g.notify(this.goal());return}
  if(o.id==='ii_stock'){g.fx('pickup');this.speak([['','Three field tonics, wrapped in dry moss.','Tiga tonik tersimpan dalam lumut kering.']],done,{focus:o.x,lead:.36});return}
  if(o.id==='ii_cross'){this.startRide(o,'cross',()=>this.say('cross',done));return}
  if(o.note){this.speak([['',...o.note]],done,{focus:o.x});return}
  if(o.script){this.say(o.script,done,{focus:o.x,lead:o.script==='capital'?.8:0,mode:o.script==='capital'?'overlook':'dialogue'});return}
  done()
 }
 startRide(o,kind,done){this.ride={kind,t:0,x:this.g.p.x,y:this.g.p.y,done};this.g.keys.clear();$('prompt').hidden=true;this.g.fx(kind==='lift'?'lift-start':'door')}
 complete(o){
  const g=this.g,s=g.s,id=o.id.slice(3)
  if(s.flags[o.id])return
  if(pickups[id])s.inventory[pickups[id]]=1
  if(components[id])s.inventory[components[id]]=1
  if(/^gear[0-5]$/.test(id))s.inventory['Loose gate gear']=count(s,'Loose gate gear')+1
  const spent={ferry:['drive','transmit','rope','pin','brake'],repaired:['iron','fuel'],offerings:['seed','waterJar','flame','coin','feather','pebble']}
  for(const key of spent[id]||[])delete s.inventory[components[key]]
  if(id==='gears')delete s.inventory['Loose gate gear']
  if(id==='water')g.fx('water-flow')
  if(['gears','offerings','balance'].includes(id)){g.fx('stone-gate');this.gateMotion={id:o.id,t:0}}
  if(id==='tonics')s.inventory[tonic]=count(s,tonic)+2
  if(id==='repaired'){delete s.inventory['Broken sword'];s.inventory['Daffa’s repaired sword']=1}
  if(id==='buckets')s.inventory['Water bucket']=2
  if(id==='house1'||id==='house2'){if(--s.inventory['Water bucket']<=0)delete s.inventory['Water bucket']}
  if(id==='deliverLetter')delete s.inventory['Letter to Suri']
  if(id==='stock'){guarantee(s,true);s.hp=100;s.stamina=100;g.notify(this.tr('Chest: 3 field tonics. Checkpoint restored.','Peti berisi 3 tonik. Perbekalan checkpoint dipulihkan.'))}
  if(id==='rest'){s.hp=100;s.stamina=100;guarantee(s)}
  if(id==='cross'){delete s.inventory['Travel bread'];s.hp=Math.min(100,s.hp+20)}
  if(id==='seal'){s.firstSeal=true;this.banner(this.tr('FIRST SEAL BROKEN','SEGEL PERTAMA PECAH'),this.tr('1 / 3 SEALS','1 / 3 SEGEL'));g.fx('stone-gate')}
  if(id==='capital'){s.complete=true;s.chapter2Complete=true;s.x=g.p.x;this.banner(this.tr('CHAPTER 2 COMPLETED','BAB 2 SELESAI'),this.tr('The Forest That Remembers · “The road was long, but neither walked alone.”','Hutan yang Mengingat · “Jalannya panjang, tapi mereka tak pernah berjalan sendirian.”'))}
  s.forestStepX=Math.round(g.p.x);g.flag(o.id);g.fx(o.pickup||pickups[id]?'pickup':'puzzle')
 }
 freeKing(){
  const g=this.g;g.s.forestKingX=this.king.x;g.s.exp+=350;g.flag('ii_liberated');g.fx('victory');sound.scene('passage');this.say('peace',null,{focus:this.king.x,lead:.7})
 }
 tick(dt){
  const g=this.g,p=g.p
  if(g.s.scene==='heartwood'){
   if(this.gateMotion){this.gateMotion.t+=dt;if(this.gateMotion.t>=1.4)this.gateMotion=null}
   const closed=dungeonGates.find(([key])=>!g.s.flags[key])
   const wall=!g.s.flags.ii_hardened?204:closed?closed[1]-25:g.level.width
   p.x=Math.min(p.x,wall);g.s.x=p.x
  }
  if(g.s.scene==='ferrybank'){
   p.x=g.s.flags.ii_cross?Math.max(3176,p.x):Math.min(2868,p.x);g.s.x=p.x
  }
  this.king?.tick(dt)
  if(g.ui.screen||g.cine.running)return
  if(p.striking&&p.action==='heavy'){
   for(const o of pending(g.s))if(o.root&&Math.abs(o.x-p.x)<75&&(o.x-p.x)*p.face>-14){g.impact(o.x,g.level.ground-19);g.fx('root-split');this.complete(o);if(o.id==='ii_hardened')this.say('roots');break}
  }
  if(this.training)this.train(dt)
  const end=pending(g.s)[0];if(end?.id==='ii_capital'&&p.x>=end.x-20)this.interact(end)
 }
 motion(dt){
  if(!this.ride)return false
  const g=this.g,r=this.ride;r.t=Math.min(1,r.t+dt/(r.kind==='cross'?3.8:r.kind==='loop'?1.25:1.6));const k=r.t*r.t*(3-2*r.t)
  const raised=['trail0','trail3','loop'].includes(r.kind)
  g.p.x=r.x+(r.kind==='loop'?Math.sin(k*Math.PI)*78:k*(r.kind==='cross'?335:r.kind==='lift'?80:130))
  g.p.y=r.y-(r.kind==='lift'?42*k:raised?Math.sin(Math.PI*k)*20:0);g.d.x=g.p.x-24;g.d.y=g.p.y;g.p.state=g.d.state=r.kind.startsWith('trail')||r.kind==='loop'?'walk':'idle';g.s.x=g.p.x
  if(r.t===1){this.ride=null;r.done()}return true
 }
 train(dt){
  const g=this.g,p=g.p,a=this.training;a.t+=dt
  const dx=a.x-p.x,front=dx*p.face>-12&&Math.abs(dx)<(p.action==='heavy'?72:47)
  if(a.stage===1){
   const phase=a.t%2.4
   if(phase<.4)a.contact=false
   if(phase>1.35&&phase<1.75&&Math.abs(dx)<72&&p.action==='dodge')a.dodged=true
   if(phase>1.58&&phase<1.77&&!a.dodged&&!a.contact&&Math.abs(dx)<38&&p.onGround){a.contact=true;p.x+=Math.sign(p.x-a.x||-1)*12;p.start('hurt',.19);g.fx('step-wood')}
  }
  if(!front||!p.striking||p.hit.has('dummy'))return
  p.hit.add('dummy');const heavy=p.action==='heavy';let pass=false
  if(a.stage===0&&!heavy)pass=++a.hits>=3
  if(a.stage===1&&!heavy&&a.dodged)pass=true
  if(a.stage===2&&heavy)pass=true
  if(a.stage===3){if(heavy)a.guard=true;else if(a.guard)pass=++a.hits>=2}
  if(a.stage===4&&heavy&&Math.abs(a.x+22-p.x)<74&&(a.x+22-p.x)*p.face>=-12)pass=true
  g.impact(a.x,p.y-22)
  if(pass){a.stage++;a.hits=0;a.t=0
   if(a.stage===5){this.training=null;sound.scene('arunika');this.complete(a.o);this.banner(this.tr('NEW SWORD ART ACQUIRED','JURUS PEDANG BARU'),'Crescent Break · '+this.tr('Precision breaks what strength cannot.','Ketepatan menembus yang tak bisa dihancurkan tenaga.'))}
   else g.notify(this.goal())
  }
 }
 draw(c,t){
  const g=this.g,gy=g.level.ground
  if(g.s.scene==='heartwood'){
   for(const [key,x] of dungeonGates){if(Math.abs(x-g.render.cam-320)>410)continue
    const open=this.gateMotion?.id===key?Math.min(1,this.gateMotion.t/1.4):Number(!!g.s.flags[key])
    drawProp(c,'stoneGate',x,gy,{active:!!g.s.flags[key],open})
   }
  }
  if(g.s.scene==='dawn')drawProp(c,'ashRing',335,gy,{})
  if(g.s.scene==='ferrybank'){dock(c,1530,2875,gy,g.render.cam);dock(c,3170,3450,gy,g.render.cam)}
  for(const o of pending(g.s))if(o.root)drawRoots(c,o.x,gy,53,t)
  if(g.s.scene==='ferrybank'&&ferrySprite.naturalWidth){
   const x=this.ride?.kind==='cross'?g.p.x:g.s.flags.ii_cross?3190:g.s.flags.ii_ferry?2860:3190
   c.drawImage(ferrySprite,Math.round(x-62),gy-42,130,50)
  }
  if(g.s.scene==='everwold'){
   for(const [i,takeUpper] of [true,false,false,true].entries()){
    const x=1430+i*685
    if(Math.abs(g.render.cam+320-x)>480)continue
    for(let j=0;j<=10;j++){const rise=4+Math.round(Math.sin(j*Math.PI/10)*19)
     c.fillStyle=takeUpper?'#917553':'#6a5c45';c.fillRect(x+j*12,gy-rise,14,4)
     if(j%3===0){c.fillStyle='#5f4b33';c.fillRect(x+j*12+2,gy-rise+4,3,rise-2)}
    }
   }
  }
  if(this.ride?.kind==='lift'){const y=g.p.y+2,x=g.p.x;c.fillStyle='#3e3026';c.beginPath();c.moveTo(x-51,y-4);c.lineTo(x+31,y-4);c.lineTo(x+23,y+6);c.lineTo(x-43,y+6);c.fill();c.fillStyle='#c5a576';c.fillRect(x-48,y-3,76,3)}
  if(g.s.scene==='chamber'&&g.s.firstSeal){c.strokeStyle='#e8d799';c.beginPath();c.moveTo(1066,gy-30);c.lineTo(1071,gy-23);c.lineTo(1067,gy-15);c.stroke()}
  const a=this.training;if(a){for(const x of a.stage===4?[a.x,a.x+22]:[a.x]){c.fillStyle='#59402d';c.fillRect(x-3,gy-33,6,33);c.fillStyle='#a17a4e';c.fillRect(x-13,gy-28,26,5);c.fillStyle=a.stage===1&&a.t%2.4>1.05&&a.t%2.4<1.75?'#ffbf78':'#d0a66e';c.fillRect(x-5,gy-37,10,9);if(a.stage===2||a.stage===3&&!a.guard){c.fillStyle='#7e8370';c.fillRect(x-8,gy-27,16,17)}}}
  if(a?.stage===1){const phase=a.t%2.4,swing=phase>1.35&&phase<1.9?Math.sin((phase-1.35)*Math.PI/.55):0;c.save();c.translate(a.x,gy-23);c.rotate(swing*.95-.4);c.fillStyle='#5b4a37';c.fillRect(-35,-3,40,5);c.fillStyle=phase>1.05&&phase<1.55?'#efb77b':'#bea270';c.fillRect(-35,-4,9,7);c.restore()}
  this.king?.draw(c,t)
  const p=g.p;if(p.action==='heavy'){const k=p.actionTime/p.duration;if(k>.23&&k<.8){c.save();c.translate(p.x,p.y-20);c.scale(p.face,1);c.strokeStyle='#eddba7';c.lineWidth=3;c.beginPath();c.ellipse(10,-4,54,26,0,-1.35+k,.9+k);c.stroke();c.restore()}}
 }
}
