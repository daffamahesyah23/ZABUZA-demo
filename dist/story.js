import {forestMaps,pending} from './forest-story.js'
// All coordinates are world pixels measured from the left edge of a location.
const N='Najwa', D='Daffa', H='Healer', E='Raihan', G='Suri'
const o=(id,x,label,extra={})=>({id,x,label,...extra})
export const scripts={
 wake:[[N,"Why am I crying?"],[N,"I had a nightmare. I know I did. But what was it about?"],[N,"It's gone. All I remember is how scared I felt."]],
 letter:[["Daffa’s Letter","Meet me near the old tree.\n\nDon't take forever this time.\n\n— Daffa"],[N,"He'll say I'm late even if I run."]],
 books:[[N,"Mother pressed a fern between these pages. The green has gone, but every vein is still there."]],
 memento:[[N,"Two heights cut into the doorpost. He stood on his toes for that last one."]],
 market:[['Tsuraya',"Good morning, Najwa! You’re out before the market bell."],[N,"Good morning, Tsuraya. Daffa is waiting by the old tree."],['Tsuraya',"Then follow the river and cross the wooden bridge. He passed here with enough questions for three people."],[N,"Has he been asking about the ruins again?"],['Tsuraya',"Raihan brought a stone tablet back yesterday. He thinks the marks belong to an old sanctuary east of the meadow."],[N,"Everyone’s talking about it."],['Tsuraya',"People need something to hope for. Suri’s mother came for rice this morning. The healer stayed with her all night."],[N,"Is the Ashening getting worse?"],['Tsuraya',"The kingdom used to send physicians along this road. Now our letters go out and nothing comes back."],[N,"I’ll stop at the healer’s after I find Daffa."],['Tsuraya',"Take care of each other. Beyond the village, watch the wolves’ shoulders. And rest at the drover’s shelter before the sanctuary."]],
 washer:[[N,"Rani always hangs the small blue shirt at this end. Suri can see it from her window."]],
 bridge:[[N,"Under the bridge a blue shell catches the light. There's still a little river sand inside."]],
 tree:[[D,"You're late."],[N,"By five minutes."],[D,"Five very lonely minutes."],[N,"Dramatic."],[D,"You like it."],[D,"Raihan found something near the ruins. He covered it with his best tablecloth, so it's either ancient or lunch."],[N,"Then we'd better go before he eats it."]],
 carving:[[N,"We carved a boat here the summer the pond dried up."],[D,"You carved a boat. I carved something we agreed to call a boat."]],
 sick:[[H,"I've tried everything. Nothing seems to stop it."],[N,"Will she be alright?"],[H,"I wish I could tell you that."],[H,"And she isn't the only one. Mak Sumi, Pak Karta, Ayu… every few weeks another house along the river."],[D,"Has the kingdom sent anyone?"],[H,"They stopped answering our letters."],[G,"I can hear you, you know."],[N,"What would help, just now?"],[H,"Silverleaf. The cool stems ease the burning. There's a patch beyond the washing stones."]],
 herb:[[N,"Silver on the underside. This is the one."]],
 give:[[H,"Hold the leaf by its stem, Suri. Like the handle of a little parasol."],[G,"It's cold."],[H,"It buys her a little comfort. I wish it bought us time."],[N,"Then we'll look for something that does."],[H,"Take this tonic with you. Drink it if the trail gets rough."]],
 shellgift:[[N,"Listen to this. The river sent you a message."],[G,"That's just my ear."],[D,"Then your ear knows what the river sounds like."],[G,"Can I keep it?"]],
 dried:[['Healer',"We used to send the same letter twice. One by road, one by boat. I kept the receipts."]],
 shop:[[E,"Have you ever heard the name Zabuza?"],[N,"Zabuza?"],[E,"A blade that could cut what no blade should touch."],[N,"Even a curse?"],[E,"If the legends are true, even a binding no one can see."],[E,"See the marks below the hilt? They break off at the edge. The rest of the inscription lies in the old sanctuary."],[N,"If the Ashening is some kind of curse… maybe a blade like that could cut it."],[D,"Well, what are we waiting for?"],[N,"You make it sound easy."],[D,"Everything's easier when there's two of us."]],
 ledger:[[E,"An old customs ledger. Twenty carts of grain to the capital. On the return page: twenty empty spaces."],[N,"Empty carts?"],[E,"Empty spaces. A ledger is very particular about the difference."]],
 bell:[[D,"A bell with no clapper."],[E,"The clapper is in the drawer. I sell antiques. I also value quiet."]],
 hill:[[D,"There's the roof of your house. Look between the two palms."],[N,"From here I can cover the whole village with my thumb."],[D,"Keep it there a minute. Let the village get a little shade."]],
 banter:[[D,"Not bad."],[N,"I know."],[D,"I was going to say impressive, actually."],[N,"Too late."]],
 stone:[[N,"A milestone. Someone scratched out the distance to the capital and carved the distance home."]],
 flowers:[[D,"Raihan once paid me to collect these. Turned out he just wanted me out of the shop for an afternoon."],[N,"Did he pay well?"],[D,"I brought him an enormous bunch."]],
 shelter:[[N,"Old drovers tied their ponies here. There's still room under the stone to rest."],[D,"And an excellent view for anyone supervising the resting."]],
 exterior:[[N,"The road goes right through the roots."],[D,"Looks like the trees found this place long before Raihan did."]],
 inscription:[['Inscription',"What is given freely must be received with an open hand."],[N,"There's no name beneath it."],[D,"Maybe they expected everyone to know who wrote it."]],
 seedclue:[['Stone Inscription',"I sleep beneath the soil with tomorrow folded inside me. What falls from above wakes me. Only then do I reach for the warmth I could not see."]],
 lucky:[[D,"Try the notch beneath the rim. There."],[N,"How did you know that?"],[D,"The stone's worn smooth right there. Everyone before us pressed the same spot."]],
 lightclue:[[D,"Follow the beam from the opening above. The polished face reflects it. The copper back stops it."],[N,"Each turn is a quarter turn. The gear alternates between turning the mirror on its right forward and the one on its left backward. The ends of the row are linked too."]],
 muralclue:[[N,"The first carving gives a leaf. The second gives water. But the empty hand is the only one that can receive."],[D,"Look where its shadow falls. There's a seam in the wall."]],
 tabletclue:[[N,"The stone is worn smooth where people once laid their hands. Nothing grows in the outline of the palm."]],
 gate:[[D,"Whatever is behind that door, we go in together."]],
 guardianGift:[[D,"Najwa, hold out your hand. Three field tonics. I've been keeping them wrapped so the glass wouldn't knock together."],[N,"Three? And here I thought your bag was full of rocks."],[D,"Only the other pocket. Here, tuck them beside yours. I'll stay close."]],
 guardian:[['','Watch the red marks on the floor. Shift dodges a charging sword. Jump with Space when a low sweep or wave reaches you.'],['','J strikes once, then you need a moment to recover. Q drinks a tonic. Wait for its sword to settle before you move in.'],['','When the Guardian retreats, watch the ground. Keep moving between the red impact marks until the rockfall stops.']],
 block:[[D,"Najwa! Now!"]],
 rewards:[[N,"Help me with the back of the throne. There’s a hollow in the stone."],[D,"A map. The ink is still blue under the fold."],[N,"There’s writing beneath it. Hold the light here."],['Inscription',"Three seals, set apart across Elaris, bind the place where Zabuza rests. Only when all three are broken shall the way be known."],[D,"Three marks on the margin. Only the first has a road drawn to it."],[N,"Through the ancient forest. See the same mark carved beside the roots?"],[D,"I see it."],[N,"We’ll take a rubbing of the inscription. Tonight we rest. Tomorrow we follow this road."]],
 night:[[D,"Your hands are still shaking."],[N,"I thought if I kept folding the map you wouldn’t see."],[D,"Here. Give me one corner. We can fold it crooked together."],[N,"When that sword came down, all I could think was that I’d left my window open."],[D,"The one that sticks? I checked it before we left."],[N,"You walked all the way back?"],[D,"You worry about your books when it rains."],[N,"I was afraid today, Daffa. Even before we left Suri’s house."],[D,"So was I. I kept talking because when I stopped, I could hear how hard I was breathing."],[N,"I liked hearing you. I knew where you were without looking."],[D,"Then tomorrow you get the whole story about the goose that stole Raihan’s lunch."],[N,"Half. Save me something for the way home."],[N,"What if we actually find it?"],[D,"The sword?"],[N,"We could save everyone."],[D,"Maybe we could change everything."],[N,"When we get back, will you meet me at the tree again? Even if I take forever?"],[D,"I’ll bring breakfast this time. Two portions."],[N,"Promise we’ll come back together?"],[D,"I promise."]],
 sumi:[['Mak Sumi',"Najwa, dear. Don't come too close. The wind likes to carry the flakes."],[N,"Mak Sumi, it doesn't spread. The healer said so."],['Mak Sumi',"I know. The children don't. Let them keep running past my door, the way they always did."]],
 karta:[['Pak Karta',"Morning, Najwa. Buy your fish at the market today. Tomorrow too, I think."],[N,"Your hands…"],['Pak Karta',"Grey past the wrist now. I can't feel the net, so it slips. Thirty years on this river, and it slips."],['Pak Karta',"Suri's mother asked if anyone upriver has it. Nobody does. It's all down here, along the water."]],
 ayu:[['Ayu',"Najwa! Up early too? Don't mind the sleeve. It's only my arm."],[N,"Ayu… it's gone higher, hasn't it?"],['Ayu',"Past the elbow now. It started at my wrist, right after the rains."],['Ayu',"I still carry water for Mak Sumi every morning. Her hands are worse than mine. Somebody has to."]],
 well:[['Toma',"Years ago the well rope was twice this long. Water must be coming closer to the surface."],[N,"Or the bottom is coming up to meet us."],['Toma',"That's a thought I'd rather not take to bed."]],
 offering:[[N,"A little bowl of rice. Fresh enough that the birds haven't found it yet."],[D,"I like that someone still walks all the way out here."]],
 loom:[['Rani',"One thread through, one thread back. My mother said every piece of cloth has two journeys inside it."]],
 arch:[[D,"The arch has no keystone."],[N,"Then what's keeping it up?"],[D,"Let's finish looking from the other side."]],
 oldmap:[[N,"Under Raihan's newer ink, an earlier map shows a road running straight through the reservoir."],[E,"My grandfather walked it as a boy. The water is younger than it looks."]],
}
export const scenes={
 bedroom:{n:'I',name:"Najwa's Room",place:'Teluknaga',art:'bedroom',width:640,ground:309,start:122,things:[o('books',286,'Inspect the bookshelf'),o('letter',216,"Read Daffa’s letter",{prop:'letter'}),o('memento',550,'Look at the doorpost'),o('exit',581,'Step outside')]},
 village:{n:'II',name:'Teluknaga',place:'The riverside',art:'village',width:1480,ground:305,things:[o('market',115,'Talk to Tsuraya',{actor:'mina'}),o('well',280,'Talk to Toma',{actor:'edrin'}),o('sumi',452,'Talk to Mak Sumi',{actor:'sumi'}),o('loom',636,'Watch Rani at the loom',{actor:'rani'}),o('ayu',790,'Talk to Ayu',{actor:'ayu'}),o('washer',927,'Inspect the washing line',{prop:'basket'}),o('karta',1086,'Talk to Pak Karta',{actor:'karta'}),o('bridge',1235,'Pick up the river shell',{prop:'shell',dy:-8,once:true}),o('exit',1410,'Follow the pond path')]},
 tree:{n:'II',name:'The Old Tree',place:'Teluknaga',art:'tree',width:700,ground:305,things:[o('tree',466,'Talk to Daffa',{actor:'daffa'}),o('carving',534,'Inspect the old carving'),o('exit',654,'Walk to the upper village')]},
 healer:{n:'III',name:"The Healer’s Garden",place:'Teluknaga',art:'healer',width:990,ground:302,things:[o('sick',242,'Speak to the healer',{actor:'healer'}),o('shellgift',290,'Visit Suri',{actor:'suri'}),o('dried',460,'Read the unanswered letters',{prop:'letters',artY:0}),o('herb',778,'Gather silverleaf',{prop:'herb',once:true}),o('exit',938,'Visit the antique shop')]},
 shop:{n:'IV',name:"Raihan’s Antiques",place:'Teluknaga',art:'shop',width:640,ground:306,things:[o('bell',367,'Ring the small bell',{prop:'shopBell',artY:-44,promptHeight:22}),o('ledger',193,'Inspect the ledger',{artY:-47,promptHeight:11}),o('oldmap',229,'Examine the old road map',{prop:'roadMap',artY:-44,promptHeight:16}),o('shop',445,'Ask Raihan about the tablet',{actor:'edrin'}),o('exit',594,'Set out for the meadow')]},
 meadow:{n:'V',name:'Beyond the Village',place:'Sunward meadow',art:'meadow',width:1450,ground:279,combat:true,things:[o('stone',196,'Read the milestone',{prop:'milestone'}),o('hill',430,'Look back at Teluknaga',{prop:'binoculars'}),o('chest1',1075,'Open the drover’s chest',{prop:'chest'}),o('exit',1380,'Cross the old aqueduct')],enemies:[['slime',590],['slime',790],['wolf',980],['wisp',1140],['wisp',1280]]},
 ridge:{n:'V',name:'The Fallen Aqueduct',place:'Sunward meadow',art:'ridge',width:1570,ground:279,combat:true,things:[o('arch',565,'Study the broken arch'),o('cache',934,'Search the hidden satchel',{prop:'satchel',dy:-46}),o('exit',1495,'Follow the river trail')],platforms:[[840,-22],[932,-46],[1020,-22]],enemies:[['wolf',426],['wisp',720],['slime',1120],['wolf',1270],['wisp',1380]]},
 trail:{n:'V',name:'Waterfall Trail',place:'Sunward meadow',art:'trail',width:1380,ground:279,combat:true,things:[o('shelter',1260,'Rest in the drover’s shelter'),o('offering',200,'Look at the offering',{prop:'basket'}),o('exit',1340,'Approach the sanctuary')],enemies:[['wolf',526],['wisp',647],['wolf',932],['wisp',1130],['wisp',1200]]},
 exterior:{n:'VI',name:'The Forgotten Sanctuary',place:'The eastern threshold',art:'exterior',width:850,ground:293,things:[o('inscription',445,'Read the inscription',{prop:'pedestal'}),o('exit',785,'Enter the sanctuary')]},
 sequence:{n:'VI',name:'The Seed Gallery',place:'Forgotten Sanctuary',art:'sequence',width:920,ground:291,things:[o('seedclue',155,'Read the inscription on the stone',{prop:'tablet',variant:1,marker:'friezeMark',promptHeight:62}),o('sun',320,'Press the sun stone',{prop:'mechanism',variant:2}),o('seed',483,'Press the seed stone',{prop:'mechanism',variant:0}),o('rain',665,'Press the rain stone',{prop:'mechanism',variant:1}),o('exit',860,'Pass the stone gate',{prop:'stoneGate'})]},
 light:{n:'VI',name:'The Chamber of Light',place:'Forgotten Sanctuary',art:'light',width:735,ground:293,things:[o('lightclue',145,'Trace the copper inlay'),o('lightReset',82,'Reset the mirrors',{marker:'resetArrow'}),o('mirror0',245,'Rotate the lower mirror',{prop:'mirror'}),o('mirror1',399,'Rotate the high mirror',{prop:'mirror',dy:-28}),o('mirror2',515,'Rotate the third mirror',{prop:'mirror'}),o('mirror3',598,'Rotate the final mirror',{prop:'mirror',dy:-18}),o('exit',674,'Pass the sun door',{prop:'sunDoor'})],platforms:[[399,-28]]},
 passage:{n:'VI',name:'Hall of the Givers',place:'Forgotten Sanctuary',art:'passage',width:940,ground:292,things:[o('muralclue',135,'Read the three offerings',{prop:'offeringSign'}),o('leaf',438,'Touch the leaf carving',{prop:'mural',variant:0}),o('river',581,'Touch the river carving',{prop:'mural',variant:1}),o('hand',712,'Touch the open hand',{prop:'mural',variant:2}),o('exit',872,'Enter the hidden passage',{prop:'stoneGate'})]},
 arena:{n:'VI',name:'The Hollow Throne',place:'Forgotten Sanctuary',art:'arena',width:800,ground:300,combat:true,things:[o('reward',403,'Slide the carved stone',{prop:'slidingStone'}),o('exit',738,'Return to the hill')]},
 night:{n:'VII',name:'A Promise Beneath the Stars',place:'Teluknaga overlook',art:'night',width:640,ground:290,things:[]}
}
export const route=Object.keys(scenes)
Object.assign(scenes,forestMaps)
scenes.night.things.push({id:'onward',x:602,label:'Continue Journey',marker:'travelArrow'})
export const chapters=['A Morning in Teluknaga','The Boy Beneath the Tree','Something Is Wrong',"The Merchant’s Tale",'Beyond the Village','The Forgotten Sanctuary','A Promise Beneath the Stars']
export function objective(s){
 if(s.chapter>=2)return pending(s)[0]?.label||''
 const f=s.flags
 switch(s.scene){
 case 'bedroom':return f.letter?'Meet Daffa near the old tree':'Read the letter by the window'
 case 'village':return 'Follow the river to the old tree'
 case 'tree':return f.tree?'Walk with Daffa to the upper village':'Find Daffa beneath the old tree'
 case 'healer':return !f.sick?'Speak with the village healer':!f.herb?'Gather silverleaf in the garden':!f.give?'Bring the silverleaf to the healer':'Visit Raihan’s antique shop'
 case 'shop':return f.shop?'Set out for the sanctuary':'Ask Raihan about his discovery'
 case 'meadow':case 'ridge':case 'trail':return 'Follow the eastern trail to the sanctuary'
 case 'exterior':return f.inscription?'Enter the ancient gallery':'Read the threshold inscription'
 case 'sequence':return f.sequence?'Pass through the stone gate':'Read the stone and deduce the order of the symbols'
 case 'light':return f.light?'Enter the Hall of the Givers':'Guide the light into the sun door'
 case 'passage':return f.passage?'Enter the hidden passage':'Find the carving that receives a gift'
 case 'arena':return !f.guardian?'Defeat the Hollow Guardian':!f.reward?'Search behind the throne for the map and inscription':'Return to the hill with Daffa'
 default:return 'Sit beside the fire'
 }}
