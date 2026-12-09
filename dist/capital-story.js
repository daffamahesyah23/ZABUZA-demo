// Chapter III, The Unwilting Crown (CHAPTER_III.md). Its maps and objective groups continue Chapter II's sequence
// (forest-story.js appends them), so the same controller, hint, links and saves carry the chapter. Flags use `iii_`.
const obj=(id,x,label,indo,prop,extra={})=>({id:'iii_'+id,x,label,indo,prop,...extra})
const on=(map,...groups)=>groups.map(group=>group.map(o=>({...o,map})))
const link=(to,x,en,idn,always=false,extra={})=>({id:'link_'+to,x,label:en,indo:idn,marker:'travelArrow',to,link:true,always,...extra})
const map=(name,place,ground,links,extra={})=>({n:'III',name,place,width:1080,ground,links,...extra})
// The Overlook's way on, once Chapter II is complete (main.js `onward`).
export const ONWARD={id:'onward',x:2084,label:'Continue Journey',indo:'Lanjutkan perjalanan',marker:'travelArrow',chapter:2}
export const capitalSequence=[
  // Sendang (7-C): Suri's reply at the waystation, then the village's new sickness, then what lies in its spring.
 ...on('sendang',[obj('keeper',178,'Ask at the waystation for letters','Tanya surat di pos singgah',null,{actor:'wiryo',script:'iiiKeeper'})],
  [obj('gendis',640,'Talk to the girl by the washing lines','Bicara dengan anak di dekat jemuran',null,{actor:'gendis',script:'iiiGendis'}),
   obj('sekar',410,'Talk to the jamu seller','Bicara dengan penjual jamu',null,{actor:'sekar',script:'iiiSekar'}),
   obj('plate',500,'Read the plate by the door','Baca pelat di samping pintu',null,{art:'plate7c',promptHeight:86,script:'iiiPlate',reread:['“Water measure 7-C. Installed for the good of Sendang, by grace of the Crown.”','“Alat ukur air 7-C. Dipasang demi kebaikan Sendang, atas kemurahan Mahkota.”']}),
   obj('crate',872,'Look at the royal crate','Periksa peti kerajaan',null,{art:'crate7c',promptHeight:30,script:'iiiCrate',reread:['“7-C. Reserve stores, a gift of the capital to its neighbours.”','“7-C. Persediaan cadangan, hadiah ibu kota untuk tetangganya.”']})],
  // before the spring: Najwa asks Mbok Sekar, by the stone stair, if they may look round the village
  [obj('springask',410,'Ask Mbok Sekar if you may look around','Tanya Mbok Sekar boleh lihat-lihat desa',null,{actor:'sekar',script:'iiiSpringAsk'})]),
 ...on('sendangSpring',[obj('pools',648,'Lower the source pool','Turunkan air kolam sumber',null,{board:'spring',promptHeight:40})],
  [obj('receiver',282,'Look into the source pool','Lihat ke dasar kolam sumber',null,{art:'receiver',promptHeight:26,script:'iiiReceiver'})]),
 // The old royal road east of Sendang: Daffa's Dawn Rush lesson, the boars it is for, and the last milestone.
 ...on('royalroad',[obj('rush',300,'Spar with Daffa','Latihan tanding sama Daffa',null,{lesson:true})],[obj('road',922,'Read the lily milestone','Baca patok jarak berlambang lili',null,{script:'iiiRoad'})]),
 // Puspakencana Gate: guarded, so they need a way in; Pak Tarno of Sendang has a kitchen cart, once it is out of the jam.
 ...on('capitalGate',[obj('tarno',285,'Talk to the carter','Bicara dengan kusir gerobak',null,{actor:'tarno',script:'iiiTarno'})],
  [obj('yard',494,'Untangle the jam in front of Pak Tarno','Urai kemacetan di depan Pak Tarno',null,{board:'yard',promptHeight:44})]),
 // The Upper City: abundance, a crown that never ages, and the people who are proud of both. Ki Harsa stands looking
 // up at the Crown's portrait (`look`); once he has spoken, the portrait itself, and the idea of the archive.
 ...on('capitalSquare',[obj('ratna',172,'Talk to the fruit seller','Bicara dengan penjual buah',null,{actor:'ratna',script:'iiiRatna'}),
   obj('harsa',905,'Talk to the old gentleman','Bicara dengan bapak tua',null,{actor:'harsa',script:'iiiHarsa',look:951})],
  [obj('portraits',951,'Look at the portrait of the Crown','Lihat lukisan Sang Mahkota',null,{art:'portrait',promptHeight:160,script:'iiiPortraits',reread:['“The Crown, in the first year of his reign.”','“Sang Mahkota, pada tahun pertama pemerintahannya.”']})]),
 // Balai Waras: the arrival is a cutscene (capital.js `healingArrive`: two guards, the uniforms, the frightened healer);
 // then the dial that says where a fever goes. It is the first clue and stays readable.
 ...on('capitalHealing',[obj('dial',540,'Read the dispatch dial','Baca piringan pengirim',null,{art:'dial',board:'dial',promptHeight:58,reread:['The needle does not move from 7-C.','Jarumnya nggak bergeser dari 7-C.']})]),
 // The Royal Archive (the user's 2026-12-09 revision): no archivist, only guards, and in their uniforms the two pass
 // unremarked. Three shelves in turn (an amber "!" each): the first is wrong and a guard grows suspicious (a fight,
 // capital.js `shelfAlarm`), the second is wrong, the third holds the registers. Then the scraped blueprint.
 ...on('capitalArchive',[obj('shelf1',330,'Search the shelves for the line records','Cari berkas jalur di rak',null,{shelf:1,promptHeight:72})],
  [obj('shelf2',600,'Search the next shelf','Periksa rak berikutnya',null,{script:'iiiShelf2',promptHeight:72})],
  [obj('shelf3',870,'Search the far shelf','Periksa rak paling ujung',null,{script:'iiiShelf3',promptHeight:72})],
  [obj('ink',960,'Read the scraped blueprint','Baca cetak biru yang dikerok',null,{art:'lectern',board:'ink',promptHeight:42})]),
 // The Engine: the waterworks under the archive, the Hall of Threads, and the Second Seal at its heart.
 ...on('engineChannels',[obj('sluice',488,'Read the marks on the outflows','Baca tanda di pintu-pintu buang',null,{script:'iiiSluice',promptHeight:56})]),
 ...on('engineThreads',[obj('loom',300,'Follow the threads','Telusuri benang-benangnya',null,{script:'iiiThreads',promptHeight:66})]),
 ...on('engineSeal',[obj('seal',540,'Get past the Second Seal’s keeper','Lewati penjaga Segel Kedua',null,{fight:true})]),
 // The Throne Hall: the Crown (crown.js). The Givers' Prison: the cell door. Outside the walls: Harun's letter, the map.
 ...on('palaceThrone',[obj('crown',720,'Bring down the Crown','Jatuhkan Sang Mahkota',null,{fight:true})]),
 ...on('palacePrison',[obj('lock',522,'Close the cell door','Tutup pintu sel',null,{promptHeight:92})]),
 ...on('capitalNight',[obj('letter',372,'Write to Pak Harun','Tulis surat untuk Pak Harun','letter',{script:'iiiLetter',transient:true})],
  [obj('end',600,'Open the Ancient Map','Buka Peta Kuno',null,{promptHeight:40})])
]
// Townsfolk (the user's 2026-12-09 revision): optional people who make Puspakencana busy. None is an objective; each
// has a word or two (`lines`; `done` once `after` is flagged). `face` is where they look while Najwa is not beside them;
// `cart` a queued cart beside a carter ([load, dx, flip, dy]); `at` where they stand once `after` is flagged.
const folk=(map,actor,x,face,name,lines,extra={})=>({id:'iii_folk_'+actor+'_'+x,map,actor,x,face,name,lines,folk:true,label:'',indo:'',...extra})
export const capitalFolk=[
 // the jam in front of Pak Tarno: three carters whose carts have locked wheels across the yard road
 folk('capitalGate','jaka',360,-1,'Jaka',[['Jaka','It wasn’t my fault! The ox just stopped. …I don’t even have an ox.','Bukan salahku! Sapinya tiba-tiba berhenti. …Padahal aku nggak punya sapi.']],
  {cart:['cartJars',26,true,-2],after:'iii_yard',at:640,done:[['Jaka','I’m going round the long way next time. The very long way.','Lain kali aku lewat jalan muter. Yang muter banget.']]}),
 folk('capitalGate','darto',446,1,'Pak Darto',[['Pak Darto','Outside folk like us can sell in this yard and no further. Only carts with a palace kitchen seal go up the hill.','Orang luar kayak kita cuma boleh jualan di halaman ini, nggak boleh lebih jauh. Cuma gerobak bersegel dapur istana yang boleh naik ke bukit.'],['Pak Darto','Tarno’s got one. Lucky devil. If he could ever get to it.','Tarno punya segelnya. Untung banget dia. Kalau aja dia bisa nyampe ke gerobaknya.']],
  {cart:['cartFruit',-40,false,1],after:'iii_yard',at:560,done:[['Pak Darto','Untangled at last. Whoever sorted that out, I owe them a mango.','Akhirnya keurai juga. Siapa pun yang beresin, aku utang mangga.']]}),
 // the inner gate's guard: kitchen carts only
 folk('capitalGate','guard',905,-1,['the guard','penjaga'],[['Guard','Only carts with a kitchen seal go through this gate. Move along.','Cuma gerobak bersegel dapur yang boleh lewat gerbang ini. Minggir.']]),
 folk('capitalGate','lastri',540,-1,'Mbak Lastri',[['Mbak Lastri','Jaka backed into Darto, Darto backed into me, and now nobody can turn round. Since dawn!','Jaka mundur nabrak Darto, Darto mundur nabrak aku, sekarang nggak ada yang bisa muter. Dari subuh!']],
  {cart:['cartCloth',30,true,-1],after:'iii_yard',at:470,done:[['Mbak Lastri','Cloth from the coast, Mbak. Not that anyone up the hill lets me sell it to them.','Kain dari pesisir, Mbak. Walaupun orang-orang di atas nggak pernah ngebolehin aku jualan ke mereka.']]})
,
 // the Upper City: nobody suspects a thing; to them the two are just more citizens on a fine morning
 folk('capitalSquare','sastro',250,1,'Pak Sastro',[['Pak Sastro','Silk from the coast, cotton from the hills. Everything comes up the hill to Puspakencana, Mas. Nothing ever goes back down.','Sutra dari pesisir, katun dari perbukitan. Semuanya naik ke Puspakencana, Mas. Nggak ada yang pernah turun lagi.']]),
 folk('capitalSquare','ningrum',440,-1,'Bu Ningrum',[['Bu Ningrum','Have you been to the Hall of Healing yet, dear? I went in with a fever this morning and came out humming.','Udah ke Balai Waras belum, Nak? Tadi pagi aku masuk lagi demam, keluarnya udah bisa nyanyi.']]),
 folk('capitalSquare','bagus',620,1,'Mas Bagus',[['Mas Bagus','Morning! Lovely day for it. Mind you, every day’s a lovely day up here.','Pagi! Cuacanya enak ya. Ya, di atas sini sih tiap hari cuacanya enak.']]),
 folk('capitalSquare','kinan',690,-1,'Kinan',[['Kinan','I’ve never been sick. Not once! Mama says that’s what the Crown is for.','Aku belum pernah sakit. Sekali pun nggak! Kata Mama, itu gunanya Sang Mahkota.']]),
 folk('capitalSquare','guard',790,-1,['the guard','penjaga'],[['Guard','Keep moving, citizens. No crowding round the fountain.','Jalan terus, warga. Jangan berkerumun di dekat air mancur.']]),
 // the Royal Archive: guards between the rows. In uniform the two are just more of them, until one of them reads.
 // Once the alarm is raised (iii_alarm) they come at Najwa as soldiers (capital.js ARCHIVE_GUARDS) and are gone.
 ...[[190,1,'Quiet shift. Nobody reads anything up here but the dust.','Jaga yang sepi. Di sini nggak ada yang baca apa-apa selain debu.'],
  [280,-1,'Third bell and the lamps still aren’t trimmed. Don’t tell the captain.','Udah lonceng ketiga, lampunya belum juga dirapiin. Jangan bilang kapten.'],
  [470,-1,'Don’t touch the shelves. Not our job, not our business.','Jangan sentuh raknya. Bukan tugas kita, bukan urusan kita.'],
  [560,1,'Eyes front. The archivist counts the books twice a day.','Mata ke depan. Juru arsipnya ngitung bukunya dua kali sehari.'],
  [660,-1,'Keep your voice down. Every whisper carries under these arches.','Pelanin suaramu. Bisik-bisik aja kedengeran di bawah lengkungan ini.'],
  [740,1,'Morning. Relief’s early today.','Pagi. Gantian jaganya cepet hari ini.'],
  [900,1,'The far shelves are sealed registers. Even we don’t open those.','Rak paling ujung itu register bersegel. Kita aja nggak pernah buka.'],
  [1010,-1,'The service stair’s behind me. Nobody goes down there but the Engine’s own wardens.','Tangga servis ada di belakangku. Nggak ada yang turun ke sana selain penjaga Engine sendiri.']]
  .map(([x,face,en,id])=>folk('capitalArchive','guard',x,face,['the guard','penjaga'],[['Guard',en,id]],{hide:s=>!!s.flags.iii_alarm}))
]
export const capitalPlaces={royalroad:'Jalan Kerajaan Lama',sendang:'Desa Sendang',sendangSpring:'Mata Air Sendang',capitalGate:'Gerbang Puspakencana',capitalSquare:'Kota Atas',
 capitalHealing:'Balai Waras',capitalArchive:'Arsip Kerajaan',engineChannels:'Engine: Saluran Air',engineThreads:'Engine: Aula Benang',engineSeal:'Engine: Segel Kedua',
 palaceThrone:'Ruang Takhta',palacePrison:'Penjara Para Pemberi',capitalNight:'Di Luar Tembok'}
// Foot lines follow the user's paintings (dist/assets/backgrounds/ch3), drawn 1:1.
export const capitalMaps={
 // The spring's way in is the stone stair in the middle of the village, under the banyan (an up arrow).
 sendang:map('Sendang Village','Sendang',298,[link('sendangSpring',352,'Climb to Sendang Spring','Naik ke Mata Air Sendang',true,{up:true}),link('royalroad',1050,'Take the road to the capital','Ambil jalan ke ibu kota')],{combat:true,start:120}),
 // The boar herd comes out only once the lesson is done (combat.js `spawnEnemies`, `enemiesAfter`).
 royalroad:map('The Old Royal Road','Toward Puspakencana',296,[link('sendang',30,'Sendang Village','Desa Sendang',true),link('capitalGate',1050,'Walk on to Puspakencana','Lanjut ke Puspakencana')],{combat:true,start:60,enemiesAfter:'iii_rush',enemies:[['boar',760],['boar',778],['boar',796]]}),
 sendangSpring:map('Sendang Spring','Sendang',312,[link('sendang',1050,'Down to Sendang Village','Turun ke Desa Sendang',true)],{combat:true,start:1000}),
 capitalGate:map('Puspakencana Gate','Puspakencana',312,[link('capitalSquare',1050,'Through the inner gate','Lewat gerbang dalam')],{start:60}),
 capitalSquare:map('The Upper City','Puspakencana',312,[link('capitalHealing',1050,'Hall of Healing','Balai Waras',true)],{start:540}),
 capitalHealing:map('Hall of Healing','Puspakencana',310,[link('capitalSquare',30,'The Upper City','Kota Atas',true),link('capitalArchive',1050,'The records corridor','Lorong catatan')],{start:60}),
 capitalArchive:map('The Royal Archive','Puspakencana',310,[link('capitalHealing',30,'Hall of Healing','Balai Waras',true),link('engineChannels',1050,'Take the service stair down','Turuni tangga servis')],{start:60,combat:true,enemiesAfter:'iii_alarm',enemies:[['soldier',364],['soldier',190],['soldier',280],['soldier',560],['soldier',660],['soldier',740],['soldier',900],['soldier',1010]]}),
 engineChannels:map('The Engine: Waterworks','Beneath Puspakencana',312,[link('engineThreads',1050,'Go deeper','Masuk lebih dalam')],{combat:true,start:60,enemies:[['shade',360],['soldier',560],['shade',620],['warden',820],['soldier',900]]}),
 engineThreads:map('The Engine: Hall of Threads','Beneath Puspakencana',312,[link('engineSeal',1050,'Go deeper','Masuk lebih dalam')],{combat:true,start:60,enemies:[['soldier',460],['warden',640],['soldier',760],['shade',820],['shade',930]]}),
 engineSeal:map('The Engine: Second Seal','Beneath Puspakencana',312,[link('palaceThrone',1050,'Follow the Crown’s thread up','Ikuti benang Sang Mahkota ke atas')],{combat:true,start:60,enemies:[['soldier',220],['shade',270],['soldier',300]]}),
 palaceThrone:map('The Throne Hall','The Palace',312,[link('palacePrison',30,'Down to the old cells','Turun ke sel lama')],{combat:true,start:60,enemies:[['soldier',250],['soldier',320],['soldier',390],['soldier',560],['soldier',630],['soldier',700]]}),
 palacePrison:map('The Givers’ Prison','The Palace',312,[link('capitalNight',1050,'Leave the city','Tinggalkan kota')],{start:60}),
 capitalNight:map('Outside the Walls','Night',308,[],{start:120})
}
