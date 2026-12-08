// Chapter III, The Unwilting Crown (CHAPTER_III.md). Its maps and objective groups continue Chapter II's sequence
// (forest-story.js appends them), so the same controller, hint, links and saves carry the chapter. Flags use `iii_`.
const obj=(id,x,label,indo,prop,extra={})=>({id:'iii_'+id,x,label,indo,prop,...extra})
const on=(map,...groups)=>groups.map(group=>group.map(o=>({...o,map})))
const link=(to,x,en,idn,always=false)=>({id:'link_'+to,x,label:en,indo:idn,marker:'travelArrow',to,link:true,always})
const map=(name,place,ground,links,extra={})=>({n:'III',name,place,width:1080,ground,links,...extra})
// The Overlook's way on, once Chapter II is complete (main.js `onward`).
export const ONWARD={id:'onward',x:2084,label:'Continue Journey',indo:'Lanjutkan perjalanan',marker:'travelArrow',chapter:2}
export const capitalSequence=[
 ...on('royalroad',[obj('rush',300,'Spar with Daffa','Latihan tanding sama Daffa',null,{lesson:true})],[obj('road',922,'Read the lily milestone','Baca patok jarak berlambang lili',null,{script:'iiiRoad'})]),
 ...on('capitalNight',[obj('end',540,'Rest outside the walls','Beristirahat di luar tembok',null,{script:'iiiEnd'})])
]
export const capitalPlaces={royalroad:'Jalan Kerajaan Lama',sendang:'Desa Sendang',sendangSpring:'Mata Air Sendang',capitalGate:'Gerbang Puspakencana',capitalSquare:'Kota Atas',
 capitalHealing:'Balai Waras',capitalArchive:'Arsip Kerajaan',engineChannels:'Engine: Saluran Air',engineThreads:'Engine: Aula Benang',engineSeal:'Engine: Segel Kedua',
 palaceThrone:'Ruang Takhta',palacePrison:'Penjara Para Pemberi',capitalNight:'Di Luar Tembok'}
// Foot lines follow the user's paintings (dist/assets/backgrounds/ch3), drawn 1:1.
export const capitalMaps={
 royalroad:map('The Old Royal Road','Toward Puspakencana',296,[link('sendang',1050,'Walk on to Sendang','Lanjut ke Sendang')],{combat:true,start:60}),
 sendang:map('Sendang Village','Sendang',298,[link('sendangSpring',30,'Sendang Spring','Mata Air Sendang',true),link('capitalGate',1050,'Take the road to the capital','Ambil jalan ke ibu kota')],{combat:true,start:120}),
 sendangSpring:map('Sendang Spring','Sendang',312,[link('sendang',1050,'Sendang Village','Desa Sendang',true)],{combat:true,start:1000}),
 capitalGate:map('Puspakencana Gate','Puspakencana',312,[link('capitalSquare',1050,'Through the inner gate','Lewat gerbang dalam')],{start:60}),
 capitalSquare:map('The Upper City','Puspakencana',312,[link('capitalHealing',1050,'Hall of Healing','Balai Waras',true),link('capitalArchive',30,'The Royal Archive','Arsip Kerajaan',true)],{start:540}),
 capitalHealing:map('Hall of Healing','Puspakencana',310,[link('capitalSquare',30,'The Upper City','Kota Atas',true)],{start:60}),
 capitalArchive:map('The Royal Archive','Puspakencana',310,[link('capitalSquare',1050,'The Upper City','Kota Atas',true),link('engineChannels',30,'Take the service stair down','Turuni tangga servis')],{start:1000}),
 engineChannels:map('The Engine: Waterworks','Beneath Puspakencana',312,[link('engineThreads',1050,'Go deeper','Masuk lebih dalam')],{combat:true,start:60}),
 engineThreads:map('The Engine: Hall of Threads','Beneath Puspakencana',312,[link('engineSeal',1050,'Go deeper','Masuk lebih dalam')],{combat:true,start:60}),
 engineSeal:map('The Engine: Second Seal','Beneath Puspakencana',312,[link('palaceThrone',1050,'Climb the conduit stair','Naiki tangga saluran')],{combat:true,start:60}),
 palaceThrone:map('The Throne Hall','The Palace',312,[link('palacePrison',30,'Down to the old cells','Turun ke sel lama')],{combat:true,start:60}),
 palacePrison:map('The Givers’ Prison','The Palace',312,[link('capitalNight',1050,'Leave the city','Tinggalkan kota')],{start:60}),
 capitalNight:map('Outside the Walls','Night',308,[],{start:120})
}
