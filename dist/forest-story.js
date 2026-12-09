import {propFor} from './forest-art.js'
import {MANUAL} from './getek-board.js'
import {GATES} from './cave-rules.js'
import {capitalSequence,capitalMaps,capitalPlaces,capitalFolk,ONWARD} from './capital-story.js'
// Chapter II runs as one ordered sequence of objective groups across all its maps (CHAPTER_II_REVISION.md §21).
// Objects within a group may be done in any order. Each object belongs to one map (`map`), or to several (`maps`).
const obj=(id,x,label,indo,prop,extra={})=>({id:'ii_'+id,x,label,indo,prop,...extra})
const talk=(id,x,label,indo,actor,script=id,extra={})=>obj(id,x,label,indo,null,{actor,script,...extra})
const read=(id,x,label,indo,prop,english,bahasa)=>obj(id,x,label,indo,prop,{note:[english,bahasa]})
const take=(id,x,en,idn,prop='satchel')=>obj(id,x,en,idn,prop,{pickup:true})
const board=(id,x,en,idn,prop)=>obj(id,x,en,idn,prop,{board:id})
const clue=(id,x,en,idn)=>read(id,x,'Read the carving','Baca ukiran','tablet',en,idn)
const on=(map,...groups)=>groups.map(group=>group.map(o=>({...o,map})))
// Links between maps. `always` links stay open (the Arunika areas); the others open when the story needs that road.
// The villagers who gather at the Heartwood gate once the seal breaks, and where each stands.
export const CROWD={danu:548,nisa:574,sari:598,ilham:628,fatih:656,bayu:684,nada:710,abiyan:736,harun:762}
const link=(to,x,en,idn,always=false)=>({id:'link_'+to,x,label:en,indo:idn,marker:'travelArrow',to,link:true,always})
export const papers=[
 ['Inspection order','Perintah pemeriksaan','Inspect and recalibrate the old measuring devices in the first month of the year.','Periksa dan setel ulang alat ukur lama pada bulan pertama tahun ini.'],
 ['First medical shipment','Kiriman obat pertama','Dispatch the first medicine one month after the inspection.','Kirim obat pertama sebulan setelah pemeriksaan.'],
 ['Physician’s report','Catatan tabib','First recorded case: three months after the inspection.','Kasus pertama tercatat tiga bulan setelah pemeriksaan.'],
 ['Final petition','Permohonan terakhir','Another appeal for aid, one month after the first case.','Permohonan bantuan lagi, sebulan setelah kasus pertama.'],
 ['Road closure','Penutupan jalan','Close the road two months after the final petition.','Tutup jalan dua bulan setelah permohonan terakhir.']
]
export const sequence=[
 ...on('dawn',
  [talk('pack',372,'Talk to Daffa','Bicara dengan Daffa',null)],
  [take('bread',262,'Pack the bread','Kemasi roti','basket'),take('tonics',420,'Collect the travel tonics','Ambil tonik perjalanan')],
  [obj('broken',535,'Retrieve the broken sword','Ambil pedang yang patah','sword',{script:'broken',claimed:true})],
  [talk('farewell',700,'Look toward Teluknaga with Daffa','Pandang Teluknaga bersama Daffa',null)]),
 ...on('ferrybank',
  [read('manual',222,'Read the notice board','Baca papan pengumuman',null,MANUAL.en,MANUAL.id)],
  [take('drive',128,'Recover the drive gear','Ambil roda penggerak','mechanism'),take('transmit',262,'Recover the small gear','Ambil roda kecil','mechanism'),
   take('rope',178,'Uncoil the spare rope','Ambil tali cadangan','basket'),take('pin',360,'Find the locking pin','Cari pasak pengunci','chest'),take('brake',312,'Recover the brake lever','Ambil tuas rem','sword')],
  [board('ferry',386,'Repair the raft pulley','Perbaiki katrol perahu getek','mechanism')],
  [obj('cross',410,'Board the raft','Naik perahu getek',null,{script:'cross'})]),
 ...on('everwold',
  [talk('trader',520,'Help the stranded merchant','Tolong pedagang yang terjebak','trader','trader')]),
 // The three caves are one objective: three correct gates in a row (forest.js, `s.cave`).
 [obj('caves',0,'Find the way through the caves','Cari jalan keluar dari gua',null,{maps:['cave1','cave2','cave3'],virtual:true})],
 ...on('supplies',
  [read('bottles',372,'Inspect the medicine bottles','Periksa botol obat','basket','Each bottle bears the royal dispensary stamp. All are empty.','Semua botol bercap apotek kerajaan. Isinya sudah habis.'),
   read('crates',488,'Open the medicine crates','Buka peti obat','chest','Straw packing for forty doses, stamped for Arunika. Every slot is empty.','Jerami pembungkus untuk empat puluh dosis, bercap Arunika. Semua tempatnya kosong.'),
   read('shipment',596,'Read the shipping document','Baca dokumen pengiriman','letters','Medical supplies for Arunika. The last receipt is years old. The final entry reads: “Deliveries suspended until further notice. Road to be closed.”','Obat untuk Arunika. Tanda terima terakhir sudah berumur bertahun-tahun. Catatan paling akhirnya: “Pengiriman dihentikan sampai ada pemberitahuan. Jalan akan ditutup.”'),
   read('banner',905,'Examine the torn banner','Periksa panji yang robek','fragment','The gold thread matches the stamp on the crates.','Benang emasnya cocok dengan cap di peti.')],
  [obj('wagon',770,'Compare the wagon evidence','Cocokkan bukti dari kereta',null,{script:'wagon'})]),
 ...on('arunika',
  [talk('arrive',212,'Talk to Fatih','Bicara dengan Fatih','fatih')]),
 ...on('arunikaHomes',
  [talk('nada',300,'Meet Nada','Temui Nada','nada')],
  [talk('abiyanAsk',460,'Talk to Abiyan','Bicara dengan Abiyan','abiyan')]),
 ...on('arunikaWater',
  [read('diagram',330,'Read the irrigation diagram','Baca denah irigasi','roadMap','An old drawing of the waterworks: the spring on the left feeds the village tank on the right through one unbroken line of pipes. Water only passes where two openings meet.','Gambar lama saluran air: mata air di kiri mengalir ke tangki desa di kanan lewat satu jalur pipa yang tak terputus. Air cuma lewat kalau dua lubang pipa bertemu.'),
   read('reservoir',150,'Inspect the reservoir','Periksa bak penampung','pedestal','The intake still holds water, but the pipes below it are turned every which way.','Saluran masuk masih terisi air, tapi pipa-pipa di bawahnya berantakan.')],
  [board('water',722,'Restore Arunika Waterworks','Perbaiki irigasi Arunika','mechanism')],
  [take('buckets',958,'Fill two buckets at the well','Isi dua ember di sumur','basket')]),
 ...on('arunikaHomes',
  [obj('house1',748,'Pour water into the first house’s jar','Tuang air ke tempayan rumah pertama','basket',{pour:true}),obj('house2',1086,'Pour water into the second house’s jar','Tuang air ke tempayan rumah kedua','basket',{pour:true})],
  [talk('abiyan',460,'Tell Abiyan the jars are full','Kabari Abiyan tempayannya sudah penuh','abiyan')]),
 ...on('arunikaForge',
  [talk('bayu',372,'Talk to Bayu','Bicara dengan Bayu','bayu')],
  [take('iron',506,'Gather iron stock','Ambil besi','fragment'),take('fuel',226,'Gather fuel for the forge','Ambil arang','basket')],
  [talk('lesson',372,'Train with Bayu','Berlatih bersama Bayu','bayu')],
  [obj('training',783,'Begin the Crescent Lesson','Mulai latihan tebas sabit',null,{training:true,promptHeight:46})],
  [talk('repaired',372,'Retrieve Daffa’s repaired sword','Ambil pedang baru Daffa','bayu')]),
 ...on('arunikaDistrict',
  papers.map(([en,idn,a,b],i)=>read('doc'+i,[112,206,300,394,488][i],en,idn,'letters',a,b)),
  [board('records',600,'Reconstruct the missing records','Susun catatan yang hilang','roadMap')],
  [obj('classification',606,'Read the royal register on the lectern','Baca register kerajaan di mimbar',null,{script:'classification'})],
  [talk('harun',760,'Talk to the old man at the gate','Bicara dengan pak tua di gerbang','harun')],
  [obj('legend',820,'Examine the forbidden carving','Baca ukiran yang dilarang','mural',{script:'legend'})],
  [talk('promise',858,'Head through the Heartwood gate','Masuk lewat gerbang Heartwood','abiyan',undefined,{runIn:true})],
  // Harun's key opens the root seal across the arch (heartwood-gate.js).
  [obj('unlock',880,'Unseal the Heartwood gate with Harun’s key','Buka segel gerbang Heartwood dengan kunci Pak Harun',null,{unseal:true,promptHeight:92})]),
 // Heartwood is four halls under the tree (tools/pixelcore/heartwood): the hollow they fall into, the Hall of Offerings,
 // the Hall of Scales and the Gearworks. The six gears lie across the last two, one group done in any order.
 ...on('heartwood',
  [obj('hardened',300,'Cut the hardened roots · L','Potong akar keras · L','rootWall',{root:true})],
  [clue('riddle0',470,'I carry a forest within me, though I have neither branch nor leaf.','Aku menyimpan hutan, tapi aku tak berdaun atau bercabang.'),clue('riddle1',660,'I possess no roots, yet every root searches for me. I am neither born nor buried.','Aku tak berakar, tapi semua akar mencariku. Aku tak lahir ataupun dikubur.'),clue('riddle2',850,'I consume what once stood tall. What remains of my feast returns to the earth.','Kulalap yang dulu berdiri tinggi. Sisa santapanku kembali ke tanah.')]),
 ...on('heartwoodShrine',
  [take('seed',130,'Seed','Benih','herb'),take('coin',230,'Coin','Koin','fragment'),take('waterJar',330,'Water','Air','basket'),take('feather',430,'Feather','Bulu','flower'),take('flame',530,'Flame','Api','lantern'),take('pebble',630,'Stone','Batu','tablet')],
  [board('offerings',800,'Fill the three stone bowls','Isi tiga mangkuk batu','offeringSign')]),
 ...on('heartwoodScales',[{...board('balance',420,'Balance the stone platforms','Seimbangkan dua pelataran','mechanism'),promptHeight:46}]),
 [...on('heartwoodScales',[take('gear0',700,'Pick up the fallen gear','Ambil roda yang terjatuh','chest'),take('gear1',880,'Recover the buried gear','Ambil roda yang tertimbun','mechanism')])[0],
  ...on('heartwoodWorks',[obj('gear2',160,'Split the roots around the gear · L','Belah akar di roda · L','rootWall',{root:true}),take('gear3',380,'Recover the sentry’s gear','Ambil roda di pos jaga','chest'),take('gear4',580,'Free the gear from its ratchet','Lepas roda dari pengancingnya','mechanism'),take('gear5',760,'Pick up the cracked gear','Ambil roda yang retak','chest')])[0]],
 ...on('heartwoodWorks',
  [board('gears',960,'Engage the mechanical gate','Aktifkan gerbang mekanis','mechanism')],
  [obj('stock',1180,'Open the checkpoint chest','Buka peti perbekalan','chest')],
  [obj('rest',1290,'Rest with Daffa','Istirahat bersama Daffa','lantern',{script:'rest'})]),
 ...on('chamber',
  [obj('liberated',690,'Free the Rootbound King','Bebaskan Raja Akar',null,{fight:true})],
  // Picked up, then examined on the spot (`device` in forest-lines.js).
  [{...take('device',800,'Recover the Royal Binding Device','Ambil alat pengikat kerajaan',null),script:'device',promptHeight:44}],
  [obj('seal',1070,'Break the First Seal','Pecahkan segel pertama','pedestal',{script:'seal'})]),
 // A rift takes them back out to the path beyond the gate (portal.js `HomeRift`, `Drop`); they walk back to the gate,
 // where all of Arunika has gathered after the tremor. Ilham, a merchant bound for Teluknaga, carries the letter to Suri.
 [obj('back',452,'Return through the rift','Kembali lewat celah',null,{maps:['chamber','heartwoodPath'],virtual:true})],
 ...on('arunikaDistrict',
  [obj('gather',792,'Talk with the villagers','Bicara dengan warga',null,{script:'gather',promptHeight:52})],
  [obj('write',806,'Write to Suri','Tulis surat untuk Suri','letter',{script:'write',transient:true})],
  [talk('deliverLetter',CROWD.ilham,'Give Ilham the letter','Titipkan surat ke Ilham','ilham',undefined,{crowd:true})]),
 ...on('overlook',[obj('capital',1690,'Look toward the capital','Pandang ibu kota',null,{script:'capital',virtual:true})]),
 // Chapter III continues the same sequence (capital-story.js).
 ...capitalSequence
]
// Map names as the objective hint gives them (English names are the maps' own).
export const placeId={dawn:'Bukit Api Unggun — Pagi',ferrybank:'Gerbang Everwold',everwold:'Hutan Everwold',cave1:'Gua Everwold I',cave2:'Gua Everwold II',cave3:'Gua Everwold III',
 supplies:'Gudang Kerajaan Terbengkalai',arunika:'Gerbang Arunika',arunikaHomes:'Permukiman Arunika',arunikaWater:'Saluran Air Arunika',arunikaForge:'Bengkel Bayu',
 arunikaDistrict:'Kawasan Terbengkalai Arunika',heartwoodPath:'Di Balik Gerbang Heartwood',heartwood:'Rongga Heartwood',heartwoodShrine:'Balai Persembahan',heartwoodScales:'Balai Timbangan',heartwoodWorks:'Ruang Mesin Heartwood',chamber:'Ruang Heartwood',overlook:'Puncak Pandang Kerajaan',...capitalPlaces}
const map=(name,place,width,ground,links,extra={})=>({n:'II',name,place,width,ground,links,...extra})
export const forestMaps={
 // Widths and foot lines follow the user's paintings (tools/integrate_art.py), drawn 1:1 on the stage.
 dawn:map('Campfire Hill — Morning','Teluknaga',900,305,[link('ferrybank',872,'Leave the campsite','Tinggalkan perkemahan')],{start:300}),
 // The left bank path, the jetty deck and the stone landing across the river sit at different heights.
 ferrybank:map('Everwold Entrance','The river crossing',1080,312,[link('everwold',1050,'Enter Everwold Forest','Masuk Hutan Everwold')],{combat:true,start:40,enemies:[['wolf',236],['wisp',318]],profile:[[0,312],[258,312],[298,300],[420,300],[784,292],[1080,292]]}),
 everwold:map('Everwold Forest','The old forest',1080,306,[link('cave1',896,'Enter the cave','Masuk ke gua')],{combat:true,start:40,enemies:[['wolf',330],['wisp',610],['bark',724]]}),
 cave1:map('Everwold Cave I','The outer cave',1080,297,[],{combat:true,start:80}),
 cave2:map('Everwold Cave II','The sunken ruins',1080,297,[],{combat:true,start:80}),
 cave3:map('Everwold Cave III','The deep hall',1080,297,[link('supplies',1030,'Leave the caves','Keluar dari gua')],{combat:true,start:80}),
 supplies:map('Abandoned Royal Supplies','The old royal road',1080,294,[link('arunika',1052,'Follow the road to Arunika','Ikuti jalan ke Arunika')],{combat:true,start:96,enemies:[['wolf',300],['bark',990]]}),
 // The user's entrance painting is one screen wide: the village gate in the middle, the residential road to the right.
 arunika:map('Arunika Entrance','Arunika Village',640,306,[link('arunikaHomes',612,'Residential Area','Permukiman',true)],{combat:true,start:48}),
 arunikaHomes:map('Arunika Residential Area','Arunika Village',1688,318,[link('arunika',30,'Village Entrance','Gerbang desa',true),link('arunikaWater',1658,'Waterworks','Saluran air',true)],{combat:true}),
 arunikaWater:map('Arunika Waterworks','Arunika Village',1080,310,[link('arunikaHomes',30,'Residential Area','Permukiman',true),{...link('arunikaForge',1050,'Bayu’s Workshop','Bengkel Bayu',true),needs:'ii_abiyan'}],{combat:true}),
 arunikaForge:map('Bayu’s Workshop','Arunika Village',1080,314,[link('arunikaWater',30,'Waterworks','Saluran air',true),link('arunikaDistrict',1050,'Abandoned District','Kawasan terbengkalai',true)],{combat:true}),
 arunikaDistrict:map('Arunika Abandoned District','Arunika Village',1080,315,[link('arunikaForge',30,'Bayu’s Workshop','Bengkel Bayu',true),link('heartwoodPath',880,'Enter Heartwood','Masuk ke Heartwood'),link('overlook',1050,'To the capital','Ke ibu kota')],{combat:true}),
 // Beyond the gate: the user's forest painting, one screen. Its only way on is the rift (portal.js), never an arrow;
 // on the way home the arrow back to the gate is its only way out.
 heartwoodPath:map('Beyond the Heartwood Gate','Heartwood',640,291,[{...link('heartwood',452,'',''),cutscene:true},link('arunikaDistrict',22,'Return to the Heartwood gate','Kembali ke gerbang Heartwood')],{start:18}),
 heartwood:map('Heartwood Hollow','Heartwood',1080,300,[link('heartwoodShrine',1000,'Hall of Offerings','Balai Persembahan',true)],{combat:true,start:150,enemies:[['bark',580],['wisp',780]]}),
 heartwoodShrine:map('Hall of Offerings','Heartwood',1080,300,[link('heartwood',30,'Heartwood Hollow','Rongga Heartwood',true),link('heartwoodScales',1000,'Hall of Scales','Balai Timbangan',true)],{combat:true,enemies:[['bark',700]]}),
 heartwoodScales:map('Hall of Scales','Heartwood',1080,300,[link('heartwoodShrine',30,'Hall of Offerings','Balai Persembahan',true),link('heartwoodWorks',1000,'The Gearworks','Ruang Mesin',true)],{combat:true,enemies:[['wolf',860]]}),
 heartwoodWorks:map('The Gearworks','Heartwood',1440,300,[link('heartwoodScales',30,'Hall of Scales','Balai Timbangan',true),link('chamber',1384,'Enter the Heartwood Chamber','Masuk ke Ruang Heartwood')],{combat:true,enemies:[['wolf',380],['bark',620]]}),
 chamber:map('Heartwood Chamber','Guardian of the First Seal',1350,300,[],{combat:true}),
 overlook:map('Kingdom Overlook','The capital road',2120,300,[],{start:1480}),
 ...capitalMaps
}
// The rest of the crowd at the gate (Ilham stands at his own objective).
const crowd=Object.entries(CROWD).filter(([actor])=>actor!=='ilham').map(([actor,x])=>({id:'ii_crowd_'+actor,x,actor,map:'arunikaDistrict',crowd:true,label:'',indo:''}))
// An NPC rests here after finishing an objective marked `rest`, until their next objective comes up.
const presence=[]
for(const group of sequence)for(const o of group)if(o.rest){const [mapKey,x]=o.rest;presence.push({id:'ii_presence_'+o.actor,x,actor:o.actor,map:mapKey,presence:true,label:'',indo:''})}
export const sequenceIndex=new Map(sequence.flatMap((group,i)=>group.map(o=>[o.id,i])))
for(const [key,xs] of Object.entries(GATES))forestMaps[key].fixtures=[...xs.map((x,gate)=>({id:'gate'+gate,x,gate,label:'',indo:'',promptHeight:56}))]
for(const [key,level] of Object.entries(forestMaps)){
 level.art=key
 level.groups=sequence.map(group=>group.filter(o=>o.map===key)).filter(group=>group.length)
 level.things=[...level.groups.flat(),...presence.filter(o=>o.map===key),...level.links,...level.fixtures||[],...key==='arunikaDistrict'?crowd:[],...capitalFolk.filter(o=>o.map===key),...key==='overlook'?[ONWARD]:[]]
 for(const o of level.things)if(propFor[o.id])o.prop=propFor[o.id]
}
export const onMap=(o,key)=>o.maps?o.maps.includes(key):o.map===key
// Progress is the group after the last one with anything done, so saves from older layouts resume where they were.
// Chapter III: a map is ahead while none of its objectives has come due; its door stays shut until then (the user's
// rule: no map opens before the one before it is done).
export function ahead(s,key){if(!(key in capitalMaps))return false;const i=sequence.findIndex(group=>group.some(o=>onMap(o,key)));return i>progress(s)}
export function progress(s){
 let last=-1;sequence.forEach((group,i)=>{if(group.some(o=>s.flags[o.id]))last=i})
 return last<0?0:sequence[last].every(o=>s.flags[o.id])?last+1:last
}
export const currentGroup=s=>sequence[progress(s)]||[]
export function targetMap(s){const o=currentGroup(s).find(o=>!s.flags[o.id]);return o?o.maps?o.maps[0]:o.map:null}
export function forestGroups(s){return forestMaps[s.scene]?.groups||[]}
export function pending(s){return currentGroup(s).filter(o=>!s.flags[o.id]&&onMap(o,s.scene))}
// The first link on the way from this map to the map that holds the next objective.
export function routeLink(s){
 const goal=targetMap(s);if(!goal||onMap(currentGroup(s).find(o=>!s.flags[o.id]),s.scene))return null
 const seen=new Map([[s.scene,null]]),queue=[s.scene]
 while(queue.length){const key=queue.shift()
  for(const l of forestMaps[key]?.links||[]){if(seen.has(l.to))continue;seen.set(l.to,key===s.scene?l:seen.get(key));if(l.to===goal)return seen.get(l.to);queue.push(l.to)}
 }
 return null
}
// Where an NPC stands now: at their current objective, else where they last finished one, else where they first appear.
export function actorSpot(s,actor){
 const at=progress(s),group=sequence[at]||[]
 const now=group.find(o=>o.actor===actor&&!s.flags[o.id]);if(now)return now
 let last=null;for(let i=0;i<=at&&i<sequence.length;i++)for(const o of sequence[i])if(o.actor===actor&&s.flags[o.id])last=o
 if(last)return last.rest?presence.find(p=>p.actor===actor):last
 return sequence.flat().find(o=>o.actor===actor)
}
