import {pending,routeLink,actorSpot,forestMaps,currentGroup,placeId,CROWD,ahead} from './forest-story.js'
import {lines} from './forest-lines.js'
import {Workshop} from './forest-puzzles.js'
import {IrrigationBoard} from './irrigation-board.js'
import {RecordsBoard} from './records-board.js'
import {GetekBoard} from './getek-board.js'
import {OfferingsBoard,BalanceBoard,GearsBoard} from './heartwood-boards.js'
import {Rootbound,drawRoots} from './rootbound.js'
import {tonic,count} from './progression.js'
import {sound} from './audio.js'
import {Caves} from './caves.js'
import {Wake,drawCamp,CAMP} from './camp.js'
import {RIVER,drawWater,drawRaft,drawRope,drawPosts,drawJetty,drawLanding,Crossing} from './getek.js'
import {terrain} from './movement.js'
import {drawProp} from './props.js'
import {Training,SEAT} from './training.js'
import {drawSprite} from './arunika-art.js'
import {Unseal,drawSeal} from './heartwood-gate.js'
import {PathRift,Drop,DROP,BACK} from './portal.js'
import {HALL_GATES,gateOpen,drawHallGate} from './hall-gate.js'
import {SealBreak,drawBrokenSeal,DISC} from './seal-break.js'
import {drawCore} from './heart-core.js'
import {Capital} from './capital.js'
import {capitalLines,capitalAmbient,capitalNames} from './capital-lines.js'
const $=id=>document.getElementById(id)
const extra={
 arrive:[['Fatih','Hold on. Strangers? Nobody comes to Arunika anymore. How did you two get here?','Eh, tunggu. Orang asing? Udah lama nggak ada yang datang ke Arunika. Kalian sampai sini lewat mana?'],['Najwa','We crossed the river from Campfire Hill, went through Everwold, then through the caves.','Kami nyebrang sungai dari Campfire Hill, lewat Hutan Everwold, terus tembus gua.'],['Daffa','With a little luck.','Modal sedikit untung.'],['Fatih','Through the caves? Without anyone showing you the way? That cave doesn’t let just anyone through.','Lewat gua? Tanpa ada yang nunjukin jalan? Gua itu nggak sembarangan ngebiarin orang lewat.'],['Fatih','Well, welcome to Arunika. I’m Fatih.','Ya udah, selamat datang di Arunika. Aku Fatih.'],['Fatih','It’s a small village. Farmers and woodcutters, mostly. The spring under the hill used to keep every field green.','Desanya kecil. Kebanyakan petani sama penebang kayu. Dulu mata air di bawah bukit bikin semua ladang hijau.'],['Fatih','Now the water barely runs, and more of us fall sick every season. There are fewer lamps than there used to be.','Sekarang airnya hampir nggak ngalir, dan tiap musim makin banyak yang sakit. Lampunya nggak sebanyak dulu.'],['Najwa','We’re looking for a seal hidden in this forest. And a friend of ours in Teluknaga is sick with the Ashening.','Kami lagi nyari segel yang tersembunyi di hutan ini. Teman kami di Teluknaga juga lagi sakit Ashening.'],['Fatih','The Ashening...? Plenty of us have a grey patch somewhere. Me too, look, on my wrist.','Ashening...? Di sini banyak yang punya bercak abu. Aku juga, nih, di pergelangan.'],['Fatih','Go and see Nek Nada. She has it worst, and she remembers the most. Past the gate, among the houses.','Temui Nek Nada. Dia yang paling parah, dan dia yang paling banyak tahu. Lewat gerbang, di antara rumah-rumah.']],
 sitOut:[['Najwa','You’re not training?','Kamu nggak latihan?'],['Daffa','I’m already good at it.','Aku udah jago.']],
 standUp:[['Daffa','Not bad. Now you’re almost as good as me.','Lumayan. Sekarang kamu hampir sejago aku.']],
 pack:[['Daffa','You take the food. I’ll roll up the blankets. Leave the coals cold.','Kamu beresin makanan, ya. Aku yang gulung selimut. Baranya dimatiin dulu.']],
 write:[['Letter to Suri','Suri,\n\nI haven’t found Zabuza yet, but we’ve managed to break the first seal.','Suri,\n\nAku belum nemu Zabuza, tapi kami berhasil mecahin segel pertama.'],['Letter to Suri','There’s a tree here bigger than all the houses in Teluknaga. I also met a child named Abiyan, who gave me a bracelet. I think you two would get along.','Di sini ada pohon yang lebih gede dari semua rumah di Teluknaga. Aku juga kenalan sama anak namanya Abiyan. Dia ngasih aku gelang. Kayaknya kalian bakal akrab.'],['Letter to Suri','I’ve learned a new sword technique. I’ll show you when I come home. Remember to take your medicine. Wait for us, okay?\n\n— Najwa','Aku belajar jurus pedang baru. Nanti kutunjukin pas udah pulang. Jangan lupa minum obat. Tunggu kami, ya?\n\n— Najwa'],['Letter to Suri','P.S. Najwa can cut down trees now. Be careful.\n\n— Daffa','P.S. Najwa sekarang bisa nebang pohon. Hati-hati, ya.\n\n— Daffa'],...lines.postscript]
}
const additions={
 nada:[['Nada','Those measuring devices on our doors? The king’s men fitted them when I was still young. For decades they did nothing at all.','Alat ukur di pintu-pintu kami itu? Orang-orang raja yang memasangnya, waktu Ibu masih muda. Puluhan tahun alat itu diam saja.'],['Nada','A few years ago royal workers came back to “inspect” them. Months later our fingers started turning to ash. Medicine came at first, then the road closed.','Beberapa tahun lalu, petugas kerajaan datang lagi buat “memeriksanya”. Beberapa bulan kemudian, jari kami mulai jadi abu. Obat sempat datang, lalu jalan ditutup.'],['Najwa','In our village too, the Ashening came in the last few years.','Di kampung kami juga, Ashening datangnya beberapa tahun terakhir ini.'],['Najwa','Daffa… did it start at the same time as in Arunika?','Daffa… jangan-jangan waktunya barengan sama Arunika?'],['Daffa','Feels like it. We’ll need more than a feeling, though.','Rasanya sih iya. Tapi kita butuh lebih dari sekadar firasat.']],
 bayu:[['Bayu','Bring me iron stock and charcoal from the yard. A new blade takes time.','Ambilkan besi dan arang di halaman. Bilah baru butuh waktu.']],
 legend:[['Old Harun','After Darma, the elders sealed the gate. Roots woven across the arch, and a lock stone at their heart.','Setelah Darma, para tetua menyegel gerbang itu. Akar dianyam menutupi lengkungannya, dengan batu kunci di tengahnya.'],
  ['Old Harun','Then they gave the key to me, since I was the one who kept coming back. I’ve carried it forty years.','Lalu kuncinya dititipkan padaku, karena aku yang selalu kembali ke sini. Sudah empat puluh tahun kubawa.'],
  ['Najwa','And you never opened it?','Terus Bapak nggak pernah ngebuka?'],
  ['Old Harun','Every morning I thought about it. Every morning I went home.','Tiap pagi aku memikirkannya. Tiap pagi juga aku pulang.'],
  ['Najwa','Pak, what is behind the gate?','Pak, di balik gerbang itu ada apa?'],
  ['Old Harun','...I don’t remember anymore. Darma told me once, the night before he went in. Forty years wears a story thin.','...Aku sudah tidak ingat. Darma pernah cerita, malam sebelum dia masuk. Empat puluh tahun membuat cerita itu pudar.'],
  ['Najwa','Our map only says the first seal is somewhere in Everwold. Bayu told us this gate is the only place here anyone ever locked.','Peta kami cuma bilang segel pertama ada di suatu tempat di Everwold. Kata Pak Bayu, cuma gerbang ini yang pernah dikunci di sini.'],
  ['Najwa','It’s the only lead we have. We have to go in.','Cuma ini petunjuk yang kami punya. Kami harus masuk.'],
  ['Old Harun','I know nothing about seals. But I know that look. Darma had it too.','Aku tidak tahu apa-apa soal segel. Tapi aku kenal tatapan itu. Darma juga punya.'],
  ['Old Harun','You came through the cave, and you read the carving instead of laughing at it. If anyone should walk through there, it’s you two.','Kalian lolos dari gua, dan kalian membaca ukiran itu, bukan menertawakannya. Kalau ada yang pantas lewat sana, itu kalian berdua.'],
  ['Old Harun','Here. Put it in the lock stone and turn it.','Ini. Masukkan ke batu kunci itu, lalu putar.'],
  ['Daffa','We’ll bring it back. The key, I mean. And ourselves.','Nanti kami balikin. Kuncinya, maksudku. Sama kami juga.'],
  ['Old Harun','Walk out again, both of you. That’s all I ask.','Keluarlah lagi, kalian berdua. Cuma itu permintaanku.']],
 unsealed:[['Daffa','Huh. I expected it to at least creak.','Hah. Kukira paling nggak bakal berderit.'],['Najwa','The path is open. Come on.','Jalannya udah kebuka. Yuk.']]
}
// Short lines for an NPC who has nothing new to say yet.
const ambient={
 trader:['Merchant','Show the cave your resolve. It will let you through in the end.','Tunjukkan tekad kalian ke gua itu. Nanti dia akan memberi jalan.'],
 fatih:['Fatih','If you need anything in Arunika, just shout. Everyone knows me.','Kalau butuh apa-apa di Arunika, panggil aja. Semua orang kenal aku.'],
 nada:['Nada','Rest when you need to. The forest will still be there.','Istirahatlah kalau perlu. Hutannya tidak akan ke mana-mana.'],
 bayu:['Bayu','Mind your edge. A blade remembers how it is used.','Jaga mata pedangmu. Bilah selalu ingat cara ia dipakai.'],
 harun:['Old Harun','I’ll be here. I usually am.','Aku ada di sini. Biasanya juga begitu.']
}
// What each of the crowd at the Heartwood gate says once the gathering is over (forest-story.js `CROWD`).
const parting={
 harun:['Old Harun','I’ll still come by in the mornings. Old habits.','Aku tetap ke sini tiap pagi. Kebiasaan lama.'],
 nada:['Nada','Eat properly on the road. I mean it.','Makan yang benar di jalan. Nenek serius.'],
 bayu:['Bayu','The binding, never the one bound.','Pengikatnya, bukan yang diikat.'],
 fatih:['Fatih','The road east runs straight to the capital. Hard to get lost, even for Daffa.','Jalan ke timur lurus sampai ibu kota. Daffa pun susah nyasar.'],
 abiyan:['Abiyan','When you come back, I’ll be big enough to go in there too.','Nanti kalau Kakak balik, aku udah cukup gede buat masuk ke sana.'],
 sari:['Sari','Take some greens for the road. Go on, take them.','Bawa sayurnya buat bekal. Ambil saja, nggak apa-apa.'],
 danu:['Danu','My dog really is nicer now. Mostly.','Anjingku sekarang beneran sudah jinak. Kebanyakan.'],
 nisa:['Nisa','Next time, bring me a bracelet too.','Lain kali, bawain aku gelang juga, ya.'],
 ilham:['Ilham','Take your time with the letter. My pack isn’t ready yet.','Santai saja menulis suratnya. Barang bawaan saya belum siap.']
}
const sent=['Ilham','Suri, Teluknaga. I won’t forget.','Suri, Teluknaga. Saya tidak akan lupa.']
Object.assign(ambient,capitalAmbient)
const names={trader:['Merchant','Pedagang'],harun:['Old Harun','Pak Harun'],fatih:'Fatih',nada:'Nada',bayu:'Bayu',abiyan:'Abiyan',ilham:'Ilham',sari:['Sari','Bu Sari'],danu:['Danu','Pak Danu'],nisa:'Nisa'}
Object.assign(names,capitalNames)
const pickups={bread:'Travel bread',broken:'Broken sword',abiyan:'Grass bracelet',shipment:'Royal shipment document',legend:'Heartwood key',write:'Letter to Suri',device:'Royal Binding Device'}
const components={
 drive:'Drive gear',transmit:'Transmission gear',rope:'Spare rope',pin:'Locking pin',brake:'Brake lever',
 iron:'Iron stock',fuel:'Forge charcoal',seed:'Seed',waterJar:'Water',flame:'Flame',coin:'Coin',feather:'Feather',pebble:'Stone'
}
// Raft centre while moored at the jetty and after it reaches the far landing.
const RAFT={moored:RIVER.jetty[1]+36,landed:RIVER.dock}
// The stone gate that closes each hall until its puzzle is solved.
const dungeonGates=HALL_GATES
// A soft pulse under the item and a four-point twinkle that crosses it every few seconds.
function glint(c,x,y,t,still){
 const phase=(t*.42+x*.013)%1,pulse=still?.5:.5+.5*Math.sin(t*2.4+x)
 c.globalAlpha=.1+.1*pulse;c.fillStyle='#ffe7a6';c.beginPath();c.ellipse(Math.round(x),y-1,13,3,0,0,7);c.fill()
 if(!still&&phase<.22){const k=phase/.22,size=Math.round(Math.sin(k*Math.PI)*3),sx=Math.round(x-6+k*12),sy=y-16+Math.round(k*4)
  c.globalAlpha=.95;c.fillStyle='#fff6d6';c.fillRect(sx,sy-size,1,size*2+1);c.fillRect(sx-size,sy,size*2+1,1);c.fillStyle='#ffd98a';c.fillRect(sx,sy,1,1)}
 c.globalAlpha=1
}
// A gold diamond with an exclamation, bobbing a pixel, over an NPC the objective names (heights by sprite).
const MARK_LIFT={guard:46,tarno:42,ratna:40,harsa:38,wisesa:40,pranata:40,bayu:44,abiyan:32,nisa:32,gendis:32,sekar:40,trader:42}
function questMark(c,x,y,t,still){
 x=Math.round(x);y=Math.round(y+(still?0:Math.round(Math.sin(t*3.2))))
 c.fillStyle='#2a2318';c.fillRect(x-3,y-6,7,9);c.fillRect(x-4,y-5,9,7);c.fillRect(x-1,y-8,3,13)
 c.fillStyle='#e2bf77';c.fillRect(x-2,y-5,5,7);c.fillRect(x-3,y-4,7,5);c.fillRect(x,y-7,1,11)
 c.fillStyle='#fff1c8';c.fillRect(x-1,y-5,1,2)
 c.fillStyle='#2a2318';c.fillRect(x,y-5,1,4);c.fillRect(x,y,1,1)
}
export function guarantee(s,chest=false){
 if(chest&&!s.flags.ii_stock){s.inventory[tonic]=count(s,tonic)+3;s.flags.ii_stock=true;s.forestReserve=Math.max(5,count(s,tonic))}
 if(s.flags.ii_stock)s.inventory[tonic]=Math.max(5,s.forestReserve||0,count(s,tonic))
}
export class Forest{
 constructor(g){this.g=g;this.king=null;this.training=null;this.ride=null;this.caves=new Caves(this);this.capital=new Capital(this)}
 tr(en,id){return this.g.language.enabled?id:en}
 get active(){return this.g.s?.chapter>=2}
 goal(){const g=this.g,s=g.s;if(s.complete)return ''
  const o=pending(s)[0]||currentGroup(s).find(o=>!s.flags[o.id])
  const lesson=this.capital.goal();if(lesson)return lesson
  if(this.training)return this.training.stage<0?this.tr('Begin the Crescent Lesson','Mulai latihan tebas sabit'):this.training.goal
  if(this.king&&this.king.mode!=='peace'&&this.king.phase>1)return this.king.phase===2?this.tr('Cut both living roots with Crescent Break','Potong kedua akar hidup dengan tebas sabit'):this.tr('Break three bindings during recovery','Patahkan tiga pengikat saat penjaga lengah')
  const cave=this.caves.goal();if(cave)return cave
  if(o)return g.language.enabled?o.indo:o.label
  const l=routeLink(s);if(!l)return ''
  return l.always?this.tr('Head to ','Pergi ke ')+forestMaps[l.to].name:g.language.enabled?l.indo:l.label
 }
 // The map where the current objective is done, named under the instruction in the hint.
 goalPlace(){const g=this.g,s=g.s;if(this.training||this.king||this.capital.lesson||s.complete)return ''
  const o=pending(s)[0]||currentGroup(s).find(o=>!s.flags[o.id]);const key=o?o.maps?(o.maps.includes(s.scene)?s.scene:o.maps[0]):o.map:routeLink(s)?.to
  return key&&forestMaps[key]?(g.language.enabled?placeId[key]:forestMaps[key].name):''
 }
 // NPCs who have finished their part stay where they are and can still be spoken to.
 idle(o){if(o.folk)return this.visible(o);return !!o.actor&&(o.crowd?!!this.g.s.flags.ii_gather:o.actor in ambient)&&!pending(this.g.s).includes(o)&&this.visible(o)}
 eligible(o){
  if(this.training||this.capital.lesson||this.ride||o.virtual||o.fight)return false
  if(o.gate!==undefined||o.caveTablet)return this.caves.eligible(o)
  if(o.cutscene)return false
  // a hall's way on stands at its last gate and shows only once that gate is open
  if(o.link){const gates=dungeonGates[this.g.s.scene];if(gates&&o.x>gates.at(-1)[1]-60&&(this.gateMotion||!gates.every(([k])=>gateOpen(this.g.s.flags,k))))return false
   return o.always&&(!o.needs||!!this.g.s.flags[o.needs])&&!ahead(this.g.s,o.to)||routeLink(this.g.s)===o}
  if(this.idle(o))return true
  // A clue once read stays readable, also while its puzzle is under way.
  if(this.reread(o))return true
  if(o.runIn)return false
  return pending(this.g.s).includes(o)
 }
 reread(o){return (!!o.note||!!o.reread)&&!!this.g.s.flags[o.id]}
 visible(o){const s=this.g.s
  if(o.virtual)return false
  if(o.folk)return !o.hide||!o.hide(s)
  if(o.runIn&&!s.flags[o.id])return this.ride?.o===o||o.id in (this.spot||{})
 // After the seal breaks, Arunika waits at the Heartwood gate: the crowd stands there and nowhere else.
 if(o.crowd)return !!s.flags.ii_back&&s.scene==='arunikaDistrict'
 if(o.actor&&s.flags.ii_back&&o.actor in CROWD)return false
 if(o.actor)return actorSpot(s,o.actor)===o
  // lies at the camp from the start and is gone once Najwa has claimed it
  if(o.claimed)return !s.flags[o.id]
  if(o.link||o.root||o.fight||o.pickup||o.transient)return this.eligible(o)
  return true}
 label(o){if(o.gate!==undefined||o.caveTablet)return this.caves.label(o);const n=o.folk?o.name:names[o.actor];return this.idle(o)?this.tr('Talk to ','Bicara dengan ')+(Array.isArray(n)?this.tr(...n):n):null}
 go(to,arrive){
  const g=this.g,back=forestMaps[to].links.find(l=>l.to===g.s.scene),w=forestMaps[to].width
  g.arriveX=arrive??(back?(back.x<w/2?back.x+60:back.x-60):undefined);g.travel(to)
 }
 say(key,done,opts={}){
  const src=extra[key]||lines[key]||capitalLines[key]||[]
  const pre=key==='legend'?[['Inscription','He forged a blade not to take human lives, but to return the lives that had been taken from them.','Ia menempa bilah untuk mengembalikan hidup yang direnggut dari manusia.'],['Old Harun','The kingdom forbade people from telling this version of the legend.','Kerajaan melarang orang menceritakan versi legenda ini.']]:[]
  this.speak([...pre,...src,...(additions[key]||[])],done,opts)
 }
 speak(rows,done,opts={}){const g=this.g;g.cine.begin(rows.map(([speaker,en,id])=>[g.language.enabled&&speaker==='Letter to Suri'?'Surat untuk Suri':speaker,this.tr(en,id)]),done,opts)}
 enter(){this.sealDone=false
  const g=this.g,s=g.s;this.training=null;this.yard=null;this.ride=null;this.king=null;this.gateMotion=null;this.spot={}
  if(s.scene==='chamber'){if(!s.flags.ii_liberated)guarantee(s);this.king=new Rootbound(g);if(s.flags.ii_liberated){this.king.x=s.forestKingX||820;sound.scene('sealed')}}
  if(s.scene==='heartwoodWorks'&&s.flags.ii_stock&&!s.flags.ii_liberated&&s.x>=1150)guarantee(s)
  if(s.scene==='palaceThrone'&&!s.flags.iii_crown)guarantee(s)
  this.caves.enter();this.capital.enter()
 }
 after(){
  const g=this.g,s=g.s
  if(this.caves.after())return
  if(this.capital.after())return
  // Beyond the gate the path walks itself: the rift takes them to Heartwood. Their first arrival there falls out of it.
  // On the way home the rift on the path throws them back out, facing the gate.
  if(s.scene==='heartwoodPath'&&s.flags.ii_seal){if(!s.flags.ii_back){g.keys.clear();this.ride=Object.assign(new Drop(this,()=>{this.ride=null;g.flag('ii_back')},BACK),{kind:'drop'})}return}
  if(s.scene==='chamber'&&s.flags.ii_seal&&!s.flags.ii_back){this.homeward();return}
  if(s.scene==='arunikaDistrict'&&s.flags.ii_back&&!s.flags.ii_gather){const o=g.level.things.find(o=>o.id==='ii_gather');g.keys.clear();g.p.face=-1;if(g.d.x<g.p.x)g.d.x=g.p.x+26;g.d.face=-1;this.say('gather',()=>this.complete(o),{focus:CROWD.bayu,lead:.6});return}
  if(s.scene==='heartwoodPath'){g.keys.clear();this.ride=Object.assign(new PathRift(this,()=>{this.ride.kind='gone';this.go('heartwood',DROP.najwa)}),{kind:'rift'});return}
  if(s.scene==='heartwood'&&!s.flags.ii_arrived&&!forestMaps.heartwood.things.some(o=>s.flags[o.id])){g.keys.clear();this.ride=Object.assign(new Drop(this,()=>{this.ride=null;g.flag('ii_arrived')}),{kind:'drop'});return}
  if(s.scene==='dawn'&&!s.flags.ii_open){
   // Both wake beside the cold fire before the opening conversation (§3).
   g.p.x=s.x=CAMP.najwa;g.p.face=1;g.d.x=CAMP.daffa;g.d.face=-1;g.keys.clear()
   this.ride={kind:'wake',wake:new Wake(),done:()=>{g.p.face=1;g.d.face=-1;this.say('morning',()=>g.flag('ii_open'),{focus:g.d.x,lead:.2})}}
   // The chapter opens on its title, which fades away to the two sleepers; the wake waits beneath it.
   this.banner(this.tr('CHAPTER II','BAB II'),this.tr('The Forest That Remembers','Hutan yang Mengingat'),null,{fade:true})
  }
  // The Overlook opens on its cutscene: the two walk up to the edge on their own, and the capital comes into view.
  if(s.scene==='overlook'&&!s.flags.ii_capital){const o=pending(s)[0];g.keys.clear();$('prompt').hidden=true;g.p.x=s.x=forestMaps.overlook.start;g.d.x=g.p.x-30;g.p.face=g.d.face=1;g.p.vx=g.d.vx=0;this.ride={kind:'arrive',o};return}
  if(s.scene==='ferrybank'&&!s.flags.ii_bank)this.say('bank',()=>g.flag('ii_bank'),{focus:220})
  if(s.scene==='chamber'&&!s.flags.ii_liberated){g.shake=.2;this.say('king',()=>this.banner('THE ROOTBOUND KING',this.tr('Guardian of the First Seal','Penjaga Segel Pertama')),{lead:.65,focus:this.king.x})}
 }
 // The broken seal opens a rift in the chamber, and it pulls them back to the path beyond the Heartwood gate.
 homeward(){const g=this.g;g.keys.clear();$('prompt').hidden=true
  this.ride=Object.assign(new PathRift(this,()=>{this.ride.kind='gone';this.go('heartwoodPath',BACK.najwa)},{x:1190,lift:44,start:'open',talk:'riftHome'}),{kind:'rift'})}
 banner(a,b,done,{fade=false,after=null}={}){
  const g=this.g;g.ui.screen='forestTitle';g.keys.clear();const host=$('center');host.hidden=false;host.className='forestTitle';host.replaceChildren()
  const card=(a,b,line)=>{const box=document.createElement('div');box.className='forestTitleCard'+(line?' line':'');const title=document.createElement('strong');title.textContent=a;const subtitle=document.createElement('p');subtitle.textContent=b;box.append(...a?[title]:[],subtitle);host.replaceChildren(box)}
  card(a,b)
  const close=()=>{if(g.ui.screen==='forestTitle'){g.ui.close();done?.()}},hold=g.config.reduced?850:fade?3000:2400
  // every title card dissolves to reveal the scene; `fade` makes it an opaque black title that dissolves more slowly
  if(fade)host.classList.add('opening')
  const out=()=>{setTimeout(()=>{if(g.ui.screen==='forestTitle')host.classList.add('fading')},hold);setTimeout(close,hold+(g.config.reduced?0:fade?1100:900))}
  // `after`: a second card on the same black, such as the time that passes before the scene
  if(after)setTimeout(()=>{if(g.ui.screen==='forestTitle'){card(...after,true);out()}},hold+(g.config.reduced?0:400));else out()
 }
 updateHud(){
  const g=this.g,b=this.king,show=this.active&&b&&b.mode!=='peace'&&!g.cine.running&&!g.ui.screen&&!g.busy
  const cr=this.active&&!g.cine.running&&!g.ui.screen&&!g.busy?this.capital.hud():null
  if(this.active){$('bossHud').hidden=!show&&!cr;if(show){$('bossHud').querySelector('span').textContent='The Rootbound King';$('bossHud').querySelector('i').style.width=(100*b.hp/b.max)+'%'}
   else if(cr){$('bossHud').querySelector('span').textContent=cr.title||this.tr('The Crown','Sang Mahkota');$('bossHud').querySelector('i').style.width=(100*cr.hp/cr.max)+'%'}}
  {const r=$('rush');r.hidden=!this.active||!(g.s.flags.iii_rush||this.capital.lesson);r.disabled=(g.p?.rushCool||0)>0||g.s?.stamina<20;const cool=Math.ceil(g.p?.rushCool||0);const name=cool?cool+' s':this.tr('Rush','Terjang');if(!r.hidden&&r.lastElementChild.textContent!==name)r.lastElementChild.textContent=name}
  const btn=$('crescent');btn.hidden=!this.active||!(g.s.flags.ii_training||this.training);btn.disabled=(g.p?.crescentCool||0)>0||g.s?.stamina<25;const cool=Math.ceil(g.p?.crescentCool||0);const name=cool?cool+' s':this.tr('Crescent','Sabit');if(!btn.hidden&&btn.lastElementChild.textContent!==name)btn.lastElementChild.textContent=name
 }
 interact(o){
  const g=this.g,s=g.s,done=()=>this.complete(o)
  if(this.training){g.notify(this.goal());return}
  if(this.capital.interact(o))return
  if(o.link){
   if(!o.always&&g.enemies.some(e=>e.hp>0)){g.notify(this.tr('Make the trail safe before leaving.','Amankan jalurnya sebelum pergi.'));return}
   if(o.to==='chamber'){guarantee(s);g.persist()}
   this.go(o.to,s.scene==='chamber'?forestMaps[o.to].width-80:undefined);return
  }
  if(o.gate!==undefined||o.caveTablet){this.caves.interact(o);return}
  if(o.folk){this.speak(o.after&&s.flags[o.after]&&o.done?o.done:o.lines,null,{focus:this.actorX(o)});return}
  if(this.idle(o)){const [who,en,id]=o.crowd?o.actor==='ilham'&&s.flags.ii_deliverLetter?sent:parting[o.actor]:ambient[o.actor];this.speak([[who,en,id]],null,{focus:o.x});return}
  if(g.enemies.some(e=>e.hp>0&&Math.abs(e.x-o.x)<200)){g.notify(this.tr('Drive the creatures away first.','Usir monster di sekitar sini dulu.'));return}
  if(o.root){g.notify(this.tr('Face the roots and use Crescent Break · L','Hadap ke akar dan gunakan tebas sabit · L'));return}
  if(o.board){const open=()=>o.board==='ferry'?new GetekBoard(g,o,done):o.board==='water'?new IrrigationBoard(g,o,done):o.board==='records'?new RecordsBoard(g,o,done):o.board==='offerings'?new OfferingsBoard(g,o,done):o.board==='balance'?new BalanceBoard(g,o,done):o.board==='gears'?new GearsBoard(g,o,done):new Workshop(g,o,done)
   if(o.board==='balance'&&!s.flags.ii_help)this.say('help',()=>{g.flag('ii_help');open()},{focus:o.x});else open();return}
  if(o.training){$('prompt').hidden=true;g.keys.clear();this.training=new Training(this,o);this.training.intro=true;return}
  if(o.id==='ii_stock'){g.fx('pickup');this.speak([['','Three field tonics, wrapped in dry moss.','Tiga tonik tersimpan dalam lumut kering.']],done,{focus:o.x,lead:.36});return}
  if(o.id==='ii_cross'){this.startCrossing(o);return}
  if(o.unseal){g.keys.clear();$('prompt').hidden=true;this.ride={kind:'unseal',o,unseal:new Unseal(g,()=>{this.ride=null;done();this.say('unsealed',null,{focus:o.x})})};return}
  // a sign once read can be read again: its words alone, without the talk that followed the first time
  if(o.reread&&s.flags[o.id]){this.speak([['',...o.reread]],null,{focus:o.x});return}
  if(o.note){this.speak([['',...o.note]],this.reread(o)?null:done,{focus:o.x});return}
  // Bayu asks for a swing: Najwa shows him three cuts between his two lines, then the lesson goes on.
  if(o.id==='ii_lesson'){this.say('swingAsk',()=>this.startSwing(()=>this.say('lesson',done,{focus:o.x}),o.x),{focus:o.x});return}
  // The device is in her hand before they look at it.
  // the First Seal: Najwa breaks it (seal-break.js), then they read what changed on the map
  if(o.id==='ii_seal'){g.keys.clear();$('prompt').hidden=true;g.p.vx=0;this.ride=Object.assign(new SealBreak(g,()=>{this.ride=null;this.sealDone=true;this.say('seal',done,{focus:DISC.x-40})}),{kind:'sealbreak'});return}
  if(o.pickup&&o.script){done();this.say(o.script,null,{focus:o.x});return}
  if(o.script){this.say(o.script,done,{focus:o.x,lead:o.script==='capital'?.8:0,mode:o.script==='capital'?'overlook':'dialogue'});return}
  done()
 }
 // Najwa and Daffa step onto the raft, cross while they talk, and step off on the far landing.
 startCrossing(o){
  const g=this.g;g.keys.clear();$('prompt').hidden=true;g.fx('step-wood')
  this.ride={kind:'cross',phase:'board',t:0,o,from:g.p.x,dfrom:g.d.x,crossing:new Crossing(RAFT.moored,RAFT.landed),talking:true}
  this.say('cross',()=>{if(this.ride)this.ride.talking=false},{lead:.9})
 }
 // Where an actor stands this moment: scripted entrances move them off their objective spot.
 actorX(o){if(o.folk)return this.capital.folkX(o);return this.ride?.kind==='runin'&&this.ride.o===o?this.ride.x:this.spot?.[o.id]??o.x}
 // Abiyan runs in from the left edge as Najwa nears the Heartwood gate, then says goodbye.
 startRunIn(o){const g=this.g;g.keys.clear();$('prompt').hidden=true;g.p.vx=0;this.ride={kind:'runin',o,x:Math.max(g.render.cam,g.p.x-340)-18,t:0}}
 runIn(dt){const g=this.g,r=this.ride,p=g.p,to=p.x-30;r.t+=dt;p.vx=0;p.state='idle';g.d.vx=0;g.d.state='idle'
  r.x=Math.min(to,r.x+118*dt);if(r.t>.5)p.face=g.d.face=-1
  if(r.x>=to){this.ride=null;this.spot[r.o.id]=r.x;this.say('promise',()=>this.complete(r.o),{focus:r.x,lead:.15})}
  return true}
 arrive(dt){const g=this.g,r=this.ride,p=g.p,d=g.d;p.vx=d.vx=0;p.face=d.face=1
  p.x=Math.min(r.o.x,p.x+70*dt);d.x=p.x-30;p.state=d.state=p.x<r.o.x?'walk':'idle';g.s.x=p.x
  if(p.x>=r.o.x){this.ride=null;this.interact(r.o)}
  return true}
 // She steps clear of Bayu, faces the yard and cuts three times while he watches.
 startSwing(done,from){const g=this.g;g.keys.clear();$('prompt').hidden=true;g.p.vx=0;this.ride={kind:'swing',t:0,n:0,to:Math.max(g.p.x,from+30),done}}
 swing(dt){const g=this.g,r=this.ride,p=g.p;p.vx=0;g.d.vx=0;g.d.state='idle'
  if(Math.abs(p.x-r.to)>1){p.face=Math.sign(r.to-p.x);p.x+=Math.sign(r.to-p.x)*Math.min(Math.abs(r.to-p.x),84*dt);p.state='walk';return true}
  r.t+=dt;p.face=1;p.actionTime+=dt;if(p.action&&p.actionTime>=p.duration)p.action='';p.state=p.action||'idle'
  if(r.n<3&&r.t>=[.25,.73,1.27][r.n]){p.start('light',.35);g.fx('light');r.n++}
  if(r.t>=1.95){p.action='';this.ride=null;r.done()}
  return true}
 startRide(o,kind,done){this.ride={kind,t:0,x:this.g.p.x,y:this.g.p.y,done};this.g.keys.clear();$('prompt').hidden=true;this.g.fx('door')}
 complete(o){
  const g=this.g,s=g.s,id=o.id.slice(3)
  if(s.flags[o.id])return
  if(o.id.startsWith('iii_')){this.capital.complete(o);s.forestStepX=Math.round(g.p.x);g.flag(o.id);g.fx(o.pickup?'pickup':'puzzle');return}
  // Every object Najwa claims answers with the same small sound.
  if(o.pickup||pickups[id]||components[id])g.fx('claim')
  if(pickups[id])s.inventory[pickups[id]]=1
  if(components[id])s.inventory[components[id]]=1
  if(/^gear[0-5]$/.test(id))s.inventory['Loose gate gear']=count(s,'Loose gate gear')+1
  const spent={ferry:['drive','transmit','rope','pin','brake'],repaired:['iron','fuel'],offerings:['seed','waterJar','flame','coin','feather','pebble']}
  for(const key of spent[id]||[])delete s.inventory[components[key]]
  if(id==='gears')delete s.inventory['Loose gate gear']
  if(id==='water')g.fx('water-flow')
  for(const [keys,x] of dungeonGates[s.scene]||[])if(keys.includes(o.id)&&gateOpen(s.flags,keys)){this.gateMotion={id:keys.join(),t:0,x,wait:true};this.speak([['Daffa','Hear that? The gate ahead is giving way.','Denger nggak? Gerbang di depan mulai kebuka.']],null,{focus:x,lead:2.4})}
  if(id==='tonics')s.inventory[tonic]=count(s,tonic)+2
  if(id==='repaired'){delete s.inventory['Broken sword'];s.inventory['Daffa’s repaired sword']=1}
  if(id==='buckets')s.inventory['Water bucket']=2
  if(id==='house1'||id==='house2'){if(--s.inventory['Water bucket']<=0)delete s.inventory['Water bucket']}
  if(id==='deliverLetter')delete s.inventory['Letter to Suri']
  if(id==='gather')delete s.inventory['Heartwood key']
  if(id==='stock'){guarantee(s,true);s.hp=100;s.stamina=100;g.notify(this.tr('Chest: 3 field tonics. Checkpoint restored.','Peti berisi 3 tonik. Perbekalan checkpoint dipulihkan.'))}
  if(id==='rest'){s.hp=100;s.stamina=100;guarantee(s)}
  if(id==='cross'){delete s.inventory['Travel bread'];s.hp=Math.min(100,s.hp+20)}
  if(id==='seal'){s.firstSeal=true;this.banner(this.tr('FIRST SEAL BROKEN','SEGEL PERTAMA PECAH'),this.tr('1 / 3 SEALS','1 / 3 SEGEL'),()=>this.homeward());g.fx('stone-gate')}
  if(id==='capital'){s.complete=true;s.chapter2Complete=true;s.x=g.p.x;this.banner(this.tr('CHAPTER 2 COMPLETED','BAB 2 SELESAI'),'')}
  const got=components[id]||pickups[id];if(got&&o.pickup)g.notify('Acquired · '+got)
  s.forestStepX=Math.round(g.p.x);g.flag(o.id);g.fx(o.pickup||pickups[id]?'pickup':'puzzle')
  if(id==='records')this.say('recordsDone',null,{focus:o.x})
 }
 // who Daffa may strike beside Najwa: the Rootbound King's first phase, the Crown's last (glancing blows only)
 assist(){const k=this.king;if(k&&k.mode!=='peace'&&k.phase===1)return k;const c=this.capital.crown;return c&&c.phase===3&&c.fighting&&!this.g.s.flags.iii_crown?c:null}
 freeKing(){
  const g=this.g;g.s.forestKingX=this.king.x;g.s.exp+=350;g.flag('ii_liberated');g.fx('victory');sound.scene('sealed');this.say('peace',null,{focus:this.king.x,lead:.7})
 }
 tick(dt){
  const g=this.g,p=g.p
  // roots not yet split close the way: Najwa can neither walk nor jump past them
  for(const o of pending(g.s))if(o.root){p.x=p.x<o.x?Math.min(p.x,o.x-18):Math.max(p.x,o.x+18);g.s.x=p.x}
  if(dungeonGates[g.s.scene]){
   // the gate rises once the board has closed and the camera has turned to it, so Najwa sees it open
   const m=this.gateMotion;if(m&&!g.ui.screen){if(m.wait){m.wait=false;g.fx('stone-gate');g.fx('rumble');g.shake=.35}m.t+=dt;if(m.t>=2.8)this.gateMotion=null}
   const closed=dungeonGates[g.s.scene].find(([keys])=>!gateOpen(g.s.flags,keys))
   if(closed){p.x=Math.min(p.x,closed[1]-25);g.s.x=p.x}
  }
  if(g.s.scene==='ferrybank'){
   p.x=g.s.flags.ii_cross?Math.max(RIVER.landing[0]+10,p.x):Math.min(RIVER.jetty[1]-6,p.x);g.s.x=p.x
  }
  this.king?.tick(dt);this.capital.crown?.tick(dt);this.capital.keeper?.tick(dt);this.caves.tick(dt)
  if(g.ui.screen||g.cine.running)return
  if(p.striking&&p.action==='heavy'){
   for(const o of pending(g.s))if(o.root&&Math.abs(o.x-p.x)<75&&(o.x-p.x)*p.face>-14){g.impact(o.x,g.level.ground-19);g.fx('root-split');this.complete(o);if(o.id==='ii_hardened')this.say('roots');break}
  }
  if(this.training)this.lesson(dt);else if(this.yard)this.yard.tick(dt)
  this.capital.tick(dt)
  if(this.standUp>0){this.standUp-=dt;if(this.standUp<=0&&g.s.scene==='arunikaForge')this.say('standUp',null,{focus:g.d.x})}
  const run=pending(g.s).find(o=>o.runIn);if(run&&!this.ride&&p.x>=run.x-30)return this.startRunIn(run)
  const end=pending(g.s)[0];if(end?.id==='ii_capital'&&p.x>=end.x-20)this.interact(end)
 }
 motion(dt){
  if(!this.ride)return false
  // Scripted walks move Daffa directly; his stride is timed by the distance he covers.
  const g=this.g,d=g.d,p=g.p,from=d.x,pfrom=p.x,moved=this.drive(dt);d.distance+=Math.abs(d.x-from)
  // A ride bypasses movement.js, so scripted walks get their footsteps here: one per stride of either walker.
  this.stride=(this.stride||0)+(p.state==='walk'?Math.abs(p.x-pfrom):0)+(d.state==='walk'?Math.abs(d.x-from):0)
  if(this.stride>34){this.stride=0;g.fx(/cave|heartwood(?!Path)|chamber|District/.test(g.s.scene)?'step-stone':g.s.scene==='ferrybank'?'step-wood':'step-grass')}
  return moved
 }
 drive(dt){
  if(this.ride.kind==='wake'){const g=this.g,r=this.ride;r.wake.tick(dt);g.p.x=CAMP.najwa;g.d.x=CAMP.daffa;g.p.vx=g.d.vx=0;if(r.wake.done){this.ride=null;r.done()}return true}
  if(this.ride.kind==='runin')return this.runIn(dt)
  if(this.ride.kind==='arrive')return this.arrive(dt)
  if(this.ride.kind==='swing')return this.swing(dt)
  if(['rift','drop','gone','cart','stage'].includes(this.ride.kind)){if(this.ride.kind!=='gone')this.ride.tick(dt);this.g.s.x=this.g.p.x;return true}
  if(this.ride.kind==='sealbreak'){this.ride.tick(dt);this.g.s.x=this.g.p.x;return true}
  if(this.ride.kind==='unseal'){this.ride.unseal.tick(dt);this.g.s.x=this.g.p.x;return true}
  if(this.caves.motion(dt))return true
  if(this.ride.kind==='cross')return this.crossing(dt)
  return false
 }
 crossing(dt){
  const g=this.g,r=this.ride,p=g.p,d=g.d,c=r.crossing,bob=c.bob(g.time);r.t+=dt
  if(g.cine.running)g.cine.tick(dt)
  const walk=(x0,x1,y0,y1,k)=>[x0+(x1-x0)*k,y0+(y1-y0)*k]
  if(r.phase==='board'){const k=Math.min(1,r.t/.85);[p.x,p.y]=walk(r.from,c.x+9,p.y,RIVER.deck+bob,k);[d.x,d.y]=walk(r.dfrom,c.x-17,d.y,RIVER.deck+bob,k);p.state=d.state=k<1?'walk':'idle';p.face=d.face=1;if(k===1){r.phase='cross';r.t=0}}
  else if(r.phase==='cross'){c.tick(dt);p.x=c.x+9;d.x=c.x-17;p.y=d.y=RIVER.deck+bob;p.state=d.state='idle';if(c.done){r.phase='land';r.t=0;r.px=p.x;r.dx=d.x;g.fx('step-wood')}}
  else if(r.phase==='land'){const k=Math.min(1,r.t/1.1);p.x=r.px+(RIVER.land+24-r.px)*k;d.x=r.dx+(RIVER.land-6-r.dx)*k;const hop=Math.sin(Math.min(1,k*1.6)*Math.PI)*9,dk=Math.max(0,k*1.6-.6),dhop=Math.sin(Math.min(1,dk)*Math.PI)*9;p.y=terrain(g.level,p.x)*Math.min(1,k*1.6)+(RIVER.deck+bob)*(1-Math.min(1,k*1.6))-hop;d.y=terrain(g.level,d.x)*Math.min(1,dk)+(RIVER.deck+bob)*(1-Math.min(1,dk))-dhop;p.state=k*1.6<1?'jump':k<1?'walk':'idle';d.state=dk>0&&dk<1?'jump':k<1?'walk':'idle';if(k===1&&!r.talking){this.ride=null;p.y=terrain(g.level,p.x);d.y=terrain(g.level,d.x);p.vx=d.vx=0;this.complete(r.o)}}
  g.s.x=p.x;return true
 }
 // Daffa walks to the grass by the forge and sits the lesson out; once he is down, Najwa asks him why.
 lesson(dt){const g=this.g,a=this.training,d=g.d
  if(a.daffaX===undefined)a.daffaX=d.x
  const gap=SEAT-a.daffaX;a.daffaX+=Math.sign(gap)*Math.min(Math.abs(gap),78*dt);d.x=a.daffaX;d.vx=0;d.y=g.level.ground
  a.seated=Math.abs(gap)<1;d.state=a.seated?'sit':'walk';d.face=a.seated?1:Math.sign(gap)||1;if(!a.seated)d.distance+=78*dt
  if(a.seated&&a.intro){a.intro=false;this.say('sitOut',()=>this.training?.begin(),{focus:d.x})}
  a.tick(dt)
  if(a.done){this.training=null;sound.scene('arunikaForge');this.complete(a.o);this.banner(this.tr('NEW SWORD ART ACQUIRED','JURUS PEDANG BARU'),'Crescent Break · '+this.tr('Precision breaks what strength cannot.','Ketepatan menembus yang tak bisa dihancurkan tenaga.'));this.yard=a;this.standUp=1.4}
 }
 draw(c,t){
  const g=this.g,gy=g.level.ground
  if(g.s.scene==='chamber')drawCore(c,690,150,g.config.reduced?0:t,{fast:this.king&&this.king.mode!=='peace'&&this.king.phase>1,calm:g.s.flags.ii_liberated})
  if(dungeonGates[g.s.scene]){
   for(const [keys,x] of dungeonGates[g.s.scene]){if(Math.abs(x-g.render.cam-320)>410)continue
    const open=this.gateMotion?.id===keys.join()?Math.max(0,Math.min(1,(this.gateMotion.t-.3)/2)):Number(gateOpen(g.s.flags,keys))
    drawHallGate(c,x,gy,open,t)
   }
  }
  if(g.s.scene==='arunikaDistrict'){if(this.ride?.kind==='unseal')this.ride.unseal.draw(c);else if(!g.s.flags.ii_unlock)drawSeal(c,t,g.config.reduced)}
  if(this.ride?.kind==='rift'||this.ride?.kind==='drop'||this.ride?.kind==='gone')this.ride.draw?.(c)
  if(g.s.scene==='dawn'){drawCamp(c,g,t);if(this.ride?.kind==='wake')this.ride.wake.draw(c,g,t)}
  // the gear the roots hold shows through them until Crescent Break frees it
  for(const o of pending(g.s))if(o.root){if(o.id==='ii_gear2')drawProp(c,'driveGear',o.x,gy,{time:t});drawRoots(c,o.x,gy,53,t)}
  if(g.s.scene==='ferrybank'){
   const r=this.ride?.kind==='cross'?this.ride:null,x=r?r.crossing.x:g.s.flags.ii_cross?RAFT.landed:RAFT.moored,still=g.config.reduced
   drawWater(c,g.render.cam,t,still);drawJetty(c);drawLanding(c);drawPosts(c);drawRope(c)
   r?.crossing.wake.draw(c)
   drawRaft(c,x,RIVER.water+(r?.phase==='cross'?r.crossing.bob(g.time):Math.round(Math.sin(t*1.6))),t,{moving:r?.phase==='cross'?1:0,wheel:(x-RAFT.moored)/4})
  }
  if(g.s.scene==='chamber'){if(this.ride?.kind==='sealbreak')this.ride.draw(c);else if(g.s.firstSeal||this.sealDone)drawBrokenSeal(c)}
  if(g.s.scene==='arunikaForge'){const o=g.level.things.find(o=>o.training);if(this.training)this.training.draw(c,t);else if(this.yard&&g.s.flags.ii_training)this.yard.draw(c,t);else if(o)drawSprite(c,'dummyR0',o.x,gy)}
  // Quest items catch the light now and then, so they read apart from the painting (§7).
  if(!g.cine.running)for(const o of pending(g.s))if(o.pickup&&Math.abs(o.x-g.render.cam-320)<360)glint(c,o.x,(g.level.profile?terrain(g.level,o.x):gy)+(o.dy||0),t,g.config.reduced)
  this.caves.draw(c,t);this.king?.draw(c,t);this.capital.draw(c,t)
  // Whoever the current objective asks Najwa to speak to wears a small gold marker over the head.
  if(!g.cine.running&&!g.ui.screen&&!this.ride)for(const o of pending(g.s))if(o.actor&&!o.runIn&&g.near!==o&&this.visible(o))questMark(c,this.actorX(o),gy-(MARK_LIFT[o.actor]||38),t,g.config.reduced)
 }
}
