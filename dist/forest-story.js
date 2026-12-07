import {propFor} from './forest-art.js'
// Each inner array is one objective. Objects within it may be visited in any order.
const obj=(id,x,label,indo,prop,extra={})=>({id:'ii_'+id,x,label,indo,prop,...extra})
const talk=(id,x,label,indo,actor,script=id)=>obj(id,x,label,indo,null,{actor,script})
const read=(id,x,label,indo,prop,english,bahasa)=>obj(id,x,label,indo,prop,{note:[english,bahasa]})
const take=(id,x,en,idn,prop='satchel')=>obj(id,x,en,idn,prop,{pickup:true})
const board=(id,x,en,idn,prop)=>obj(id,x,en,idn,prop,{board:id})
const exit=(x,to,en,idn)=>obj('to_'+to,x,en,idn,null,{marker:'travelArrow',to})
const map=(name,place,width,ground,groups,extra={})=>({n:'II',name,place,width,ground,groups,things:groups.flat(),...extra})
const clue=(id,x,en,idn)=>read(id,x,'Read the carving','Baca ukiran','tablet',en,idn)
const trailSigns=[
 ['Three cuts above a fork. The upper beam has fresh sap. The lower beam has split.','Tiga guratan di atas cabang. Balok atas masih bergetah. Balok bawah retak.'],
 ['Three strokes on both sides. The upper arrow was crossed out. A new arrow sits beneath the lower mark.','Dua tanda bergaris tiga. Panah atas dicoret. Ada panah baru di bawah tanda bawah.'],
 ['Under the moss: a circle on the rise. Three straight cuts descend toward the water.','Di balik lumut ada lingkaran di tanjakan. Tiga garis lurus turun ke air.'],
 ['The lower rail bears two strokes. Above, three strokes face away from you; the arrow beneath points up the fresh-cut steps.','Rel bawah bergaris dua. Di atas ada tiga garis menghadap balik, tapi panah kecil menunjuk anak tangga baru.']
]
export const papers=[
 ['Installation order','Perintah pemasangan','Install the measuring devices in the first month of the year.','Pasang alat ukur pada bulan pertama tahun ini.'],
 ['First medical shipment','Kiriman obat pertama','Dispatch the first medicine one month after installation.','Kirim obat pertama sebulan setelah pemasangan.'],
 ['Physician’s report','Catatan tabib','First recorded case: three months after installation.','Kasus pertama tercatat tiga bulan setelah pemasangan.'],
 ['Final petition','Permohonan terakhir','Another appeal for aid, one month after the first case.','Permohonan bantuan lagi, sebulan setelah kasus pertama.'],
 ['Road closure','Penutupan jalan','Close the road two months after the final petition.','Tutup jalan dua bulan setelah permohonan terakhir.']
]
export const returning=[
 [talk('returnNada',720,'Tell Nada about the guardian','Ceritakan penjaganya ke Nada','nada')],
 [talk('returnBayu',1060,'Say goodbye to Bayu','Pamit ke Bayu','bayu')],
 [talk('letterRoad',1480,'Ask Fatih about the road','Tanya Fatih soal jalan','fatih')],
 [obj('write',1610,'Write to Suri','Tulis surat untuk Suri','letter',{script:'write'})],
 [talk('deliverLetter',1480,'Give Fatih the letter','Titipkan surat ke Fatih','fatih')],
 [talk('goodbye',1840,'Keep your promise to Abiyan','Temui Abiyan sesuai janji','abiyan')],
 [exit(2140,'overlook','Take the ridge road','Lewati jalan bukit')]
]
export const forestMaps={
 dawn:map('Campfire Hill — Morning','Teluknaga',640,290,[
 [talk('pack',90,'Talk to Daffa','Bicara dengan Daffa',null)],
 [take('bread',200,'Pack the bread','Kemasi roti','basket'),take('tonics',300,'Collect the travel tonics','Ambil tonik perjalanan')],
 [obj('broken',415,'Retrieve the broken sword','Ambil pedang yang patah','sword',{script:'broken'})],
 [talk('farewell',508,'Look toward Teluknaga with Daffa','Pandang Teluknaga bersama Daffa',null)],
 [exit(596,'ferrybank','Leave the campsite','Tinggalkan perkemahan')]]),
 ferrybank:map('Everwold Entrance','The broken ferry',3450,303,[
 [read('manual',190,'Read the winch manual','Baca petunjuk derek','letters','The broad gear takes the load. The rope runs around the outside of both guides. Seat the pin under braking tension; turn toward the bank.','Roda besar menahan beban. Tali lewat sisi luar kedua pemandu. Pasang pasak saat rem menahan beban. Putar ke arah tepi sungai.')],
 [take('drive',540,'Recover the drive gear','Ambil roda penggerak','mechanism'),take('transmit',960,'Recover the small gear','Ambil roda kecil','mechanism'),
 take('rope',1375,'Uncoil the spare rope','Ambil tali cadangan','basket'),take('pin',1830,'Find the locking pin','Cari pasak pengunci','chest'),take('brake',2230,'Recover the brake lever','Ambil tuas rem','sword')],
 [board('ferry',2610,'Repair the ferry winch','Perbaiki derek feri','mechanism')],
 [obj('cross',2860,'Board the ferry','Naik feri','platform',{script:'cross'})],
 [exit(3375,'everwold','Enter Everwold Forest','Masuk Hutan Everwold')]],{combat:true,enemies:[['wolf',907],['wisp',1770]],platforms:[[1295,-16],[1375,-32]]}),
 everwold:map('Everwold Forest','Woodcutters’ trail',5890,299,[
 [talk('fatih',775,'Rescue the stranded merchant','Tolong pedagang yang terjebak','fatih')],
 ...trailSigns.flatMap(([a,b],i)=>[[read('mark'+i,1120+i*685,i===2?'Clean the moss':'Inspect the trail marks',i===2?'Bersihkan lumut':'Periksa tanda jalan','milestone',a,b)],[board('trail'+i,1430+i*685,'Choose a trail','Pilih jalur','offeringSign')]]),
 [board('lift',4140,'Repair the logging lift','Perbaiki lift kayu','mechanism')],
 [read('bottles',4690,'Inspect the medicine bottles','Periksa botol obat','basket','Each bottle bears the royal dispensary stamp. All are empty.','Semua botol bercap apotek kerajaan. Isinya sudah habis.'),
 read('shipment',5000,'Read the shipping document','Baca dokumen pengiriman','letters','Medical supplies for Arunika. The last receipt is years old.','Obat untuk Arunika. Tanda terima terakhir sudah berumur bertahun-tahun.'),
 read('banner',5310,'Examine the torn banner','Periksa panji yang robek','fragment','The gold thread matches the stamp on the crates.','Benang emasnya cocok dengan cap di peti.')],
 [obj('wagon',5550,'Compare the wagon evidence','Cocokkan bukti dari kereta','roadMap',{script:'wagon'})],
 [exit(5810,'arunika','Follow Fatih to Arunika','Ikuti Fatih ke Arunika')]],{combat:true,enemies:[['wolf',580],['wisp',735],['bark',2600],['wolf',3900]],platforms:[[1410,-22],[2770,-22],[4160,-23],[4220,-43],[4280,-23]]}),
 arunika:map('Arunika Village','Everwold',5240,302,[
 [talk('nada',260,'Meet Nada','Temui Nada','nada')],
 [read('diagram',510,'Find the irrigation diagram','Cari denah irigasi','roadMap','One spring fed two outlets. The red overflow has cracked.','Satu mata air mengisi dua saluran. Pembuangan merah sudah retak.')],
 [read('reservoir',790,'Inspect the reservoir','Periksa bak penampung','pedestal','The intake still holds water. Four old valves regulate pressure downstream.','Saluran masuk masih terisi air. Empat katup mengatur tekanan di hilir.')],
 [take('channel1',920,'Clear the upper channel','Bersihkan saluran atas','herb'),take('channel2',1140,'Clear the lower channel','Bersihkan saluran bawah','herb'),read('drain',1260,'Inspect the broken drain','Periksa pembuangan yang rusak','tablet','The spillway empties into a collapsed culvert. Isolate it.','Air pembuangan mengalir ke gorong-gorong yang ambruk. Tutup alirannya.')],
 [board('water',1420,'Restore Arunika Waterworks','Perbaiki irigasi Arunika','mechanism')],
 [take('buckets',1570,'Fill two buckets','Isi dua ember','basket')],[take('house1',1720,'Bring water to the first house','Antar air ke rumah pertama','basket'),take('house2',1940,'Bring water to the second house','Antar air ke rumah kedua','basket')],
 [talk('abiyan',2110,'Speak to Abiyan at the well','Temui Abiyan di sumur','abiyan')],
 [talk('bayu',2460,'Show Bayu the broken sword','Tunjukkan pedang patah ke Bayu','bayu')],
 [take('iron',2630,'Gather iron stock','Ambil besi','fragment'),take('fuel',2840,'Gather fuel for the forge','Ambil arang','basket')],
 [talk('lesson',3050,'Train with Bayu','Berlatih bersama Bayu','bayu')],
 [obj('training',3230,'Begin the Crescent Lesson','Mulai latihan tebas sabit','pedestal',{training:true})],
 [talk('repaired',3390,'Retrieve Daffa’s repaired sword','Ambil pedang baru Daffa','bayu')],
 papers.map(([en,idn,a,b],i)=>read('doc'+i,[4050,3580,4370,3750,4210][i],en,idn,'letters',a,b)),
 [board('records',4480,'Reconstruct the missing records','Susun catatan yang hilang','roadMap')],
 [talk('classification',4600,'Compare the royal records','Bandingkan arsip kerajaan','nada')],
 [obj('legend',4770,'Examine the forbidden carving','Baca ukiran yang dilarang','mural',{script:'legend'})],
 [talk('promise',4950,'Say goodbye to Abiyan','Pamit ke Abiyan','abiyan')],
 [exit(5165,'heartwood','Unlock Heartwood','Buka Heartwood')]],{combat:true}),
 heartwood:map('Heartwood','The sanctuary within',6500,301,[
 [obj('hardened',220,'Cut the hardened roots · L','Potong akar keras · L','rootWall',{root:true})],
 [clue('riddle0',550,'I carry a forest within me, though I have neither branch nor leaf.','Aku menyimpan hutan, tapi aku tak berdaun atau bercabang.'),clue('riddle1',900,'I possess no roots, yet every root searches for me. I am neither born nor buried.','Aku tak berakar, tapi semua akar mencariku. Aku tak lahir ataupun dikubur.'),clue('riddle2',1210,'I consume what once stood tall. What remains of my feast returns to the earth.','Kulalap yang dulu berdiri tinggi. Sisa santapanku kembali ke tanah.')],
 [take('seed',1510,'Seed','Benih','herb'),take('coin',1700,'Coin','Koin','fragment'),take('waterJar',1880,'Water','Air','basket'),take('feather',2070,'Feather','Bulu','flower'),take('flame',2310,'Flame','Api','lantern'),take('pebble',2520,'Stone','Batu','tablet')],
 [board('offerings',2770,'Fill the three stone bowls','Isi tiga mangkuk batu','offeringSign')],
 [board('balance',3310,'Balance the stone platforms','Seimbangkan dua pelataran','mechanism')],
 [take('gear0',3660,'Search the equipment locker','Periksa lemari mesin','chest'),take('gear1',4020,'Recover the buried gear','Ambil roda yang tertimbun','mechanism'),obj('gear2',4380,'Split the roots around the gear · L','Belah akar di roda · L','rootWall',{root:true}),take('gear3',4710,'Recover the sentry’s gear','Ambil roda di pos jaga','chest'),take('gear4',5070,'Release the ratchet','Lepas pengunci roda','mechanism'),take('gear5',5380,'Empty the tool bin','Periksa kotak alat','chest')],
 [board('gears',5620,'Engage the mechanical gate','Aktifkan gerbang mekanis','mechanism')],
 [obj('stock',5960,'Open the checkpoint chest','Buka peti perbekalan','chest')],
 [obj('rest',6120,'Rest with Daffa','Istirahat bersama Daffa','lantern',{script:'rest'})],
 [exit(6420,'chamber','Enter the Heartwood Chamber','Masuk ke Ruang Heartwood')]],{combat:true,enemies:[['bark',822],['wisp',1900],['bark',3590],['wolf',4680],['bark',5090]]}),
 chamber:map('Heartwood Chamber','Guardian of the First Seal',1350,301,[
 [obj('liberated',690,'Free the Rootbound King','Bebaskan Raja Akar',null,{fight:true})],
 [take('device',800,'Recover the Royal Binding Device','Ambil alat pengikat kerajaan','fragment')],
 [read('inspectDevice',900,'Examine the device','Periksa alat pengikat','tablet','The same royal insignia. The same classification code as the documents from Arunika.','Lambang kerajaan yang sama. Kode klasifikasinya juga sama dengan arsip Arunika.')],
 [obj('seal',1070,'Break the First Seal','Pecahkan segel pertama','pedestal',{script:'seal'})],
 [exit(1280,'return','Take the old road to Arunika','Kembali ke Arunika')]],{combat:true}),
 overlook:map('Kingdom Overlook','The capital road',2120,300,[[obj('capital',1730,'Look toward the capital','Pandang ibu kota','binoculars',{script:'capital'})]])
}
for(const [key,level] of Object.entries(forestMaps)){level.art=key;for(const o of level.things)if(propFor[o.id])o.prop=propFor[o.id]}
forestMaps.arunika.things.push(...returning.flat())
export function forestGroups(s){return s.scene==='arunika'&&s.flags.ii_seal?returning:forestMaps[s.scene]?.groups||[]}
export function pending(s){return (forestGroups(s).find(group=>group.some(o=>!s.flags[o.id]))||[]).filter(o=>!s.flags[o.id])}
