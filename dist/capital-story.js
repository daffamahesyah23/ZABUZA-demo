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
 // Puspakencana Gate: turned back as 7-B, then in under Pak Tarno's tarp once his cart is out of the jam.
 ...on('capitalGate',[obj('guards',905,'Ask the guards to let you through','Minta izin lewat ke penjaga',null,{actor:'guard',script:'iiiGuards'})],
  [obj('tarno',285,'Talk to the carter','Bicara dengan kusir gerobak',null,{actor:'tarno',script:'iiiTarno'})],
  [obj('yard',150,'Untangle the grain yard','Urai kemacetan halaman lumbung',null,{board:'yard',promptHeight:44})]),
 // The Upper City: abundance, a crown that never ages, and the people who are proud of both.
 ...on('capitalSquare',[obj('ratna',165,'Talk to the fruit seller','Bicara dengan penjual buah',null,{actor:'ratna',script:'iiiRatna'}),
   obj('harsa',880,'Talk to the old gentleman','Bicara dengan bapak tua',null,{actor:'harsa',script:'iiiHarsa'}),
   obj('portraits',960,'Look at the portraits of the Crown','Lihat lukisan Sang Mahkota',null,{art:'portraits',promptHeight:126,script:'iiiPortraits'})]),
 // Balai Waras: the healer who has never asked where a fever goes, and the dial that says.
 ...on('capitalHealing',[obj('wisesa',420,'Talk to the healer','Bicara dengan tabib',null,{actor:'wisesa',script:'iiiWisesa'})],
  [obj('dial',540,'Read the dispatch dial','Baca piringan pengirim',null,{art:'dial',board:'dial',promptHeight:58})]),
 // The Royal Archive: the archivist who believes in order, three shelves, a mother's line, and a name scraped off.
 ...on('capitalArchive',[obj('pranata',860,'Talk to the archivist','Bicara dengan juru tulis',null,{actor:'pranata',script:'iiiPranata'})],
  [obj('catalogue',640,'Find the three files in the catalogue','Cari tiga berkas di katalog',null,{art:'catalogue',board:'catalogue',promptHeight:44})],
  [obj('ink',290,'Read the scraped blueprint','Baca cetak biru yang dikerok',null,{art:'lectern',board:'ink',promptHeight:42})]),
 // The Engine: the waterworks under the archive, the Hall of Threads, and the Second Seal at its heart.
 ...on('engineChannels',[obj('sluice',488,'Read the marks on the outflows','Baca tanda di pintu-pintu buang',null,{script:'iiiSluice',promptHeight:56})]),
 ...on('engineThreads',[obj('loom',300,'Follow the threads','Telusuri benang-benangnya',null,{script:'iiiThreads',promptHeight:66})]),
 ...on('engineSeal',[obj('seal',540,'Answer the Second Seal','Jawab Segel Kedua',null,{board:'seal',promptHeight:70})]),
 // The Throne Hall: the Crown (crown.js). The Givers' Prison: the cell door. Outside the walls: Harun's letter, the map.
 ...on('palaceThrone',[obj('crown',720,'Bring down the Crown','Jatuhkan Sang Mahkota',null,{fight:true})]),
 ...on('palacePrison',[obj('lock',522,'Close the cell door','Tutup pintu sel',null,{promptHeight:92})]),
 ...on('capitalNight',[obj('letter',372,'Write to Pak Harun','Tulis surat untuk Pak Harun','letter',{script:'iiiLetter',transient:true})],
  [obj('end',600,'Open the Ancient Map','Buka Peta Kuno',null,{promptHeight:40})])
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
 capitalSquare:map('The Upper City','Puspakencana',312,[link('capitalHealing',1050,'Hall of Healing','Balai Waras',true),link('capitalArchive',30,'The Royal Archive','Arsip Kerajaan',true)],{start:540}),
 capitalHealing:map('Hall of Healing','Puspakencana',310,[link('capitalSquare',30,'The Upper City','Kota Atas',true)],{start:60}),
 capitalArchive:map('The Royal Archive','Puspakencana',310,[link('capitalSquare',1050,'The Upper City','Kota Atas',true),link('engineChannels',30,'Take the service stair down','Turuni tangga servis')],{start:1000}),
 engineChannels:map('The Engine: Waterworks','Beneath Puspakencana',312,[link('engineThreads',1050,'Go deeper','Masuk lebih dalam')],{combat:true,start:60,enemies:[['shade',360],['shade',620],['warden',820]]}),
 engineThreads:map('The Engine: Hall of Threads','Beneath Puspakencana',312,[link('engineSeal',1050,'Go deeper','Masuk lebih dalam')],{combat:true,start:60,enemies:[['warden',640],['shade',820],['shade',930]]}),
 engineSeal:map('The Engine: Second Seal','Beneath Puspakencana',312,[link('palaceThrone',1050,'Follow the Crown’s thread up','Ikuti benang Sang Mahkota ke atas')],{combat:true,start:60,enemies:[['shade',400],['warden',700]]}),
 palaceThrone:map('The Throne Hall','The Palace',312,[link('palacePrison',30,'Down to the old cells','Turun ke sel lama')],{combat:true,start:60}),
 palacePrison:map('The Givers’ Prison','The Palace',312,[link('capitalNight',1050,'Leave the city','Tinggalkan kota')],{start:60}),
 capitalNight:map('Outside the Walls','Night',308,[],{start:120})
}
