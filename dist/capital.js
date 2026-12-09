// Chapter III runtime (CHAPTER_III.md), driven by Forest: the title, the lessons, rides and boards of the capital
// arc, and its completion. Story data lives in capital-story.js and capital-lines.js.
import {RushLesson} from './capital-lesson.js'
import {SpringBoard,YardBoard,DialBoard,InkBoard} from './capital-boards.js'
import {SecondSeal,drawOpenSeal} from './second-seal.js'
import {drawCapitalProp} from './capital-art.js'
import {Crown,THRONE,STAFF_TIP,drawThread,drawConduit,drawCrownFrame} from './crown.js'
import {Muster} from './muster.js'
import {Keeper} from './seal-keeper.js'
import {drawProp} from './props.js'
import {spawnEnemies} from './combat.js'
const $=id=>document.getElementById(id)
// Pak Tarno's cart at the Puspakencana grain yard, where it stops for the guard, and where they climb out above.
// The cart stops short of the inner gate so Pak Tarno, at its shafts, stands clear of the guard he talks to.
const CART={x:232,gate:790,square:80},HALL={g1:250,g2:282,wisesa:430},DISGUISED=new Set(['capitalSquare','capitalHealing','capitalArchive','engineChannels','engineThreads','engineSeal','palaceThrone','palacePrison']),GATE_GUARD=905,SEAL_FOCUS=500,KEEPER={home:560,aside:660,wake:330}
// The Givers' Prison: the middle cell's open gap (the user's painting), where the Crown kneels, and its new door.
const CELL={x:548,floor:274,gap:514,w:49,top:138},ease=k=>1-(1-Math.min(1,Math.max(0,k)))**3
// a cart wheel turning on its axle: an iron tyre, a felloe and six spokes
function wheel(c,x,y,a){x=Math.round(x);y=Math.round(y)
 c.fillStyle='#1e1812';c.beginPath();c.arc(x,y,7.5,0,7);c.fill();c.fillStyle='#6a4a2e';c.beginPath();c.arc(x,y,6,0,7);c.fill();c.fillStyle='#2a1c12';c.beginPath();c.arc(x,y,4.5,0,7);c.fill()
 c.fillStyle='#8a6540';for(let k=0;k<6;k++){const b=a+k*Math.PI/3;for(let r=1;r<5;r++)c.fillRect(Math.round(x+Math.cos(b)*r),Math.round(y+Math.sin(b)*r),1,1)}
 c.fillStyle='#3a3a3e';c.fillRect(x-1,y-1,2,2)}
export class Capital{
 constructor(f){this.f=f;this.g=f.g;this.lesson=null}
 get s(){return this.g.s}
 enter(){const g=this.g,s=this.s;this.lesson=null;this.cartX=CART.x;this.crown=null;this.camping=false;this.keeper=null
  // the Second Seal's keeper: kneeling before the door until woken; beaten, it kneels aside for good
  if(s.scene==='engineSeal'){const k=this.keeper=new Keeper(g,KEEPER.home)
   if(s.flags.iii_seal){k.x=KEEPER.aside;k.face=-1;k.mode='still'}
   else if(s.flags.iii_sealwake){k.mode='intro';k.wake=1;k.pose=k.to=k.from=k.pose;k.setPose('idle',.01);if(s.flags.iii_sealrage){k.phase=2;k.hp=Math.round(k.max*.5);k.red=1}}}
  if(s.scene==='palaceThrone'&&!s.flags.iii_crown){const c=this.crown=new Crown(g)
   // a retry, or a reload mid-fight, resumes at the phase already reached
   if(s.flags.iii_throne){c.x=THRONE.floor;c.y=g.level.ground}
   if(s.flags.iii_cut){c.phase=3;for(const k of c.conduits)k.live=false}else if(s.flags.iii_drain)c.phase=2}}
 goal(){const f=this.f,c=this.crown
  if(c&&!this.s.flags.iii_crown&&c.mode!=='intro'&&c.mode!=='descend'){if(c.mode==='yield')return f.tr('Land the decisive blow (J)','Daratkan pukulan penentu (J)')
   if(c.phase===2)return f.tr('Cut the lily conduits with Crescent Break','Putus saluran lili dengan Crescent Break')+' · '+(3-c.live.length)+'/3'
   if(c.phase===3)return f.tr('Bring the Crown to his knees','Buat Sang Mahkota berlutut')}
  const k=this.keeper;if(k&&k.fighting&&!this.s.flags.iii_seal)return f.tr('Strike the Keeper’s core when it vents','Serang inti Penjaga saat dia membuang uap')
  return this.lesson?this.lesson.stage<0?f.tr('Spar with Daffa','Latihan tanding sama Daffa'):this.lesson.goal:''}
 after(){const g=this.g,s=this.s,f=this.f
  if(this.keeper&&s.flags.iii_sealwake&&!s.flags.iii_seal){g.keys.clear();g.p.face=1;f.say('iiiKeeperAgain',()=>this.keeper.begin(),{focus:Math.round((g.p.x+this.keeper.x)/2)});return true}
  // the Throne Hall: six of the palace guard stand between them and the steps; the Crown watches from his throne
  if(this.crown){g.keys.clear();if(!s.flags.iii_throne){if(g.enemies.some(e=>e.hp>0))f.say('iiiThroneGuards',null,{focus:620});else this.crownIntro()}else{g.p.face=1;f.say('iiiCrownAgain',()=>this.crown.begin(),{focus:Math.round((g.p.x+this.crown.x)/2)+60})}return true}
  if(s.scene==='palacePrison'&&s.flags.iii_crown&&!s.flags.iii_prison){g.keys.clear();g.p.x=s.x=436;g.d.x=404;g.p.face=g.d.face=1;f.say('iiiPrison',()=>g.flag('iii_prison'),{focus:CELL.x-10});return true}
  // Chapter III opens in Sendang: the title, a black card for the weeks on the road, then they ask where they are
  if(s.scene==='sendang'&&!s.flags.iii_open){g.keys.clear();g.p.face=1;g.d.face=1
   f.banner(f.tr('CHAPTER III','BAB III'),f.tr('The Unwilting Crown','Mahkota yang Tak Layu'),()=>f.say('iiiOpen',()=>g.flag('iii_open'),{focus:g.p.x+40}),{fade:true,after:['',f.tr('Some weeks on the road later…','Beberapa minggu perjalanan kemudian…')]});return true}
  // Puspakencana Gate: the camera runs ahead to the guarded inner gate, comes back, and they talk it over
  if(s.scene==='capitalGate'&&!s.flags.iii_gate){g.keys.clear();this.gatePan();return true}
  // the Upper City: out of the cart by the market while Pak Tarno turns every head in the square
  if(s.scene==='capitalSquare'&&!s.flags.iii_square){g.keys.clear();this.squareArrive();return true}
  // the Hall of Healing: two guards at the door, the uniforms, the frightened healer
  if(s.scene==='capitalHealing'&&!s.flags.iii_healing){g.keys.clear();this.healingArrive();return true}
  // first arrivals: a few words as they walk in
  for(const [scene,flag,key,focus] of [['royalroad','iii_roadin','iiiRoadIn',200],['sendangSpring','iii_spring','iiiSpring',420],['capitalArchive','iii_archive','iiiArchive',220],['engineChannels','iii_engine','iiiChannels',300],['engineThreads','iii_hall','iiiHall',360],['engineSeal','iii_heart','iiiHeart',480]])
   if(s.scene===scene&&!s.flags[flag]){g.keys.clear();f.say(key,()=>g.flag(flag),{focus});return true}
  return false}
 // true when Capital took the interaction
 interact(o){const g=this.g,f=this.f
  if(this.lesson){g.notify(this.goal());return true}
  if(o.link&&this.keeper&&this.s.flags.iii_sealwake&&!this.s.flags.iii_seal){g.notify(f.tr('Not while the Keeper still stands.','Nggak selama Penjaga itu masih berdiri.'));return true}
  if(o.link&&this.crown&&!this.s.flags.iii_crown){g.notify(f.tr('Not while the Crown still stands.','Nggak selama Sang Mahkota masih berdiri.'));return true}
  if(o.id==='iii_lock'){this.lockCell(o);return true}
  if(o.id==='iii_end'){this.openMap(o);return true}
  if(o.board==='spring'){new SpringBoard(g,o,()=>f.complete(o));return true}
  if(o.board==='yard'){new YardBoard(g,o,()=>{f.complete(o);f.say('iiiYardDone',()=>this.startCart(),{focus:CART.x})});return true}
  // the dial is the first clue: once read it opens again as often as she likes, without the talk that followed
  if(o.board==='dial'){const first=!this.s.flags[o.id];new DialBoard(g,o,()=>{if(first){f.complete(o);f.say('iiiDial',null,{focus:o.x})}});return true}
  // the archive's first shelf: the wrong one, and a guard who wonders why one of his own is reading
  if(o.shelf){this.shelfAlarm(o);return true}
  if(o.board==='ink'){new InkBoard(g,o,()=>{f.complete(o);f.say('iiiInk',null,{focus:o.x-60})});return true}
  // the Second Seal: the four answers, then Najwa breaks it (second-seal.js); complete() raises the banner
  if(o.lesson){$('prompt').hidden=true;g.keys.clear();g.p.vx=0;f.say('iiiSpar',()=>{this.lesson=new RushLesson(this,o);this.lesson.begin()},{focus:g.d.x});return true}
  return false}
 // Outside the walls Daffa sits by the fire, as he did the night the journey began.
 camp(){const g=this.g,d=g.d;this.camping=g.s.scene==='capitalNight';if(!this.camping)return false;d.x=352;d.y=g.level.ground;d.vx=0;d.face=-1;d.state='sit';return true}
 tick(dt){const g=this.g,f=this.f,a=this.lesson,s=this.s
  // the road's boars: Daffa sees them first, the moment after the lesson
  if(s.scene==='royalroad'&&s.flags.iii_rush&&!s.flags.iii_boars&&!f.ride&&!g.cine.running&&!g.ui.screen&&(g.p.x>=470||g.enemies.some(e=>e.hp>0&&Math.abs(e.x-g.p.x)<260))&&g.enemies.some(e=>e.hp>0)){g.keys.clear();f.say('iiiBoars',()=>g.flag('iii_boars'),{focus:g.p.x+150});return}
  if(s.scene==='royalroad'&&s.flags.iii_boars&&!s.flags.iii_goodgirl&&!f.ride&&!g.cine.running&&!g.ui.screen&&g.enemies.length&&!g.enemies.some(e=>e.hp>0)){g.keys.clear();f.say('iiiGoodGirl',()=>g.flag('iii_goodgirl'),{focus:Math.round((g.p.x+g.d.x)/2)});return}
  // the archive's guards are down: Daffa hurries her on and the first shelf is done
  if(s.scene==='capitalArchive'&&s.flags.iii_alarm&&!s.flags.iii_shelf1&&!f.ride&&!g.cine.running&&!g.ui.screen&&!g.enemies.some(e=>e.hp>0)){const o=g.level.things.find(t=>t.id==='iii_shelf1');g.keys.clear();f.say('iiiShelf1Done',()=>f.complete(o),{focus:Math.round((g.p.x+g.d.x)/2)});return}
  // the guards down, the Crown rises from his throne
  if(s.scene==='palaceThrone'&&this.crown&&!s.flags.iii_throne&&!f.ride&&!g.cine.running&&!g.ui.screen&&g.enemies.length&&!g.enemies.some(e=>e.hp>0)){g.keys.clear();this.crownIntro();return}
  // the Second Seal's keeper wakes once the palace's guards are down and Najwa walks up to the door
  const k=this.keeper;if(k){if(s.scene==='engineSeal'&&k.mode==='dormant'&&s.flags.iii_heart&&!s.flags.iii_seal&&!f.ride&&!g.cine.running&&!g.ui.screen&&g.p.x>=KEEPER.wake&&!g.enemies.some(e=>e.hp>0)){this.keeperWake();return}}
  if(!a)return
  a.tick(dt)
  // the herd comes out of the long grass only once the lesson is over (combat.js `enemiesAfter`)
  if(a.done){this.lesson=null;g.d.hold=null;f.complete(a.o);if(!g.enemies.length)g.enemies=spawnEnemies(g.level,s)
   f.banner(f.tr('NEW SWORD ART ACQUIRED','JURUS PEDANG BARU'),f.tr('Dawn Rush · Light arrives before the shadow can move.','Terjang Fajar · Cahaya tiba sebelum bayangan sempat bergerak.'),()=>f.say('iiiRushDone',null,{focus:g.d.x}))}
 }
 draw(c,t){const g=this.g,s=this.s,gy=g.level.ground
  for(const o of g.level.things){if(!o.art||Math.abs(o.x-g.render.cam-320)>360)continue
   if(o.art==='plate7c'){drawCapitalProp(c,'plate7c',o.x,gy-52);const k=Math.round(Math.sin(t*7+o.x)*1.2);c.fillStyle='#3a2a1c';c.fillRect(o.x-1+k,gy-57,1,2)}
   else if(o.art==='crate7c')drawCapitalProp(c,'crate7c',o.x,gy+1)
   else if(o.art==='lectern'){drawCapitalProp(c,'lectern',o.x,gy+1);const k=.5+.15*Math.sin(t*9)+.08*Math.sin(t*23),gr=c.createRadialGradient(o.x+3,gy-30,1,o.x+3,gy-30,16)
    gr.addColorStop(0,`rgba(255,220,150,${k})`);gr.addColorStop(1,'rgba(255,220,150,0)');c.fillStyle=gr;c.fillRect(o.x-14,gy-47,34,34)}
   // the one portrait, hung in the recessed panel of the arcade wall (the user's painting)
   else if(o.art==='portrait')drawCapitalProp(c,'portrait',o.x,gy-107)
   else if(o.art==='dial'){drawCapitalProp(c,'dial',o.x,gy+1);const a=.0+Math.sin(t*23)*.05,cx=o.x,cy=gy-23
    c.strokeStyle='#2a1c14';c.beginPath();c.moveTo(cx+.5,cy+.5);c.lineTo(Math.round(cx+Math.sin(a+.6)*5)+.5,Math.round(cy-Math.cos(a+.6)*5)+.5);c.stroke()
    if(Math.floor(t*2.5)%2===0){c.fillStyle='#7ae08a';c.fillRect(cx-2,gy-18,4,2)}}
   // the receiver shows on the bottom of the source pool once its water is down to the mark
   else if(o.art==='receiver'&&s.flags.iii_pools){const y=262;drawCapitalProp(c,'receiver',o.x,y,{alpha:.7})
    c.fillStyle='rgba(60,150,150,.38)';c.fillRect(o.x-12,y-16,24,17)
    for(let i=0;i<3;i++){const w=Math.round(Math.sin(t*2+i*2)*2);c.fillStyle='rgba(220,245,235,.55)';c.fillRect(o.x-9+i*7+w,y-17,4,1)}
    if(!s.flags[o.id]&&Math.floor(t*2.5)%3===0){c.fillStyle='#fff4d6';c.fillRect(o.x+4,y-10,1,3);c.fillRect(o.x+3,y-9,3,1)}}}
  // the queued carts beside their carters (capital-story.js `capitalFolk`)
  for(const o of g.level.things)if(o.folk&&o.cart&&this.f.visible(o)){const x=this.folkX(o),moved=o.after&&s.flags[o.after],[name,dx,flip,dy=0]=moved?[o.cart[0],-40,false]:o.cart
   drawCapitalProp(c,name,x+dx,gy-7+dy,{flip});wheel(c,x+dx,gy-7+dy,(x+dx)/7)}
  // the cart that started the jam: tipped on a lost wheel across the yard road, its wheel lying flat beside it
  if(s.scene==='capitalGate'&&!s.flags.iii_yard){drawCapitalProp(c,'cartCloth',496,gy-4,{rot:.2,flip:true});c.fillStyle='#1e1812';c.fillRect(510,gy-2,15,3);c.fillStyle='#6a4a2e';c.fillRect(511,gy-2,13,1);c.fillStyle='#8a6540';c.fillRect(516,gy-2,3,1)}
  if(s.scene==='capitalSquare'&&this.f.ride?.square){const r=this.f.ride
   if(r.cx<1120){drawCapitalProp(c,'cart',r.cx,gy-7,{});wheel(c,r.cx,gy-7,r.cx/7)}
   g.render.actor('tarno',r.tx,gy,g.cine.running&&g.cine.who==='Pak Tarno'?'talk':r.tstate,r.tface)}
  if(s.scene==='capitalGate'){
   // the second gate guard, and Pak Tarno's cart (it rolls out with them under the tarp); he stays at its shafts
   g.render.actor('guard',985,gy,'idle',-1)
   const r=this.f.ride?.kind==='cart'?this.f.ride:null,x=r?r.cx:this.cartX
   if(x<1120){drawCapitalProp(c,'cart',x,gy-7,{});wheel(c,x,gy-7,x/7)
    if(r)g.render.actor('tarno',x+41,gy,r.phase==='check'?g.cine.running&&g.cine.who==='Pak Tarno'?'talk':'idle':r.phase==='roll'||r.phase==='through'?'walk':'idle',r.phase==='board'||r.phase==='climb'?-1:1)}}
  // the Hall of Healing: the two guards Daffa put down and the healer, where they fell (or standing, before)
  if(s.scene==='capitalHealing'){const r=this.f.ride?.healing?this.f.ride:null,down=k=>r?r.down?.[k]:s.flags.iii_armour&&(k!=='wisesa'||s.flags.iii_healing)?9:null
   for(const [k,x,kind] of [['g1',HALL.g1,'guard'],['g2',HALL.g2,'guard'],['wisesa',HALL.wisesa,'wisesa']]){const t0=down(k)
    if(t0!=null)g.render.actor(kind,x,gy,'defeat',-1,{progress:Math.min(1,t0/.7)})
    else g.render.actor(kind,x,gy,g.cine.running&&g.cine.who===(kind==='guard'?'Guard':'Tabib Wisesa')&&(kind!=='guard'||k==='g1')?'talk':kind==='wisesa'&&r?.afraid?'guard':'idle',-1)}}
  if(s.scene==='palaceThrone'){if(this.crown)this.crown.draw(c,t);else for(const x of [250,560,1010])drawConduit(c,x,gy,t,{live:false})
   // the threads the Crown shows them as he takes the floor: from his staff to each conduit's lily
   const r=this.f.ride;if(r?.threads&&this.crown){const cr=this.crown,[tx,ty]=STAFF_TIP.cast[cr.turnPose?.[0]==='cast'?cr.turnPose[1]:4],sx=cr.x+cr.face*tx,sy=cr.y+ty
   // the staff's lily glows where the threads leave it
   {const gr=c.createRadialGradient(sx+1,sy+1,1,sx+1,sy+1,10);gr.addColorStop(0,`rgba(255,255,255,${.7*Math.min(1,r.threads*3)})`);gr.addColorStop(1,'rgba(255,255,255,0)');c.save();c.globalCompositeOperation='lighter';c.fillStyle=gr;c.fillRect(sx-9,sy-9,20,20);c.restore()}
   for(const [i,k] of cr.conduits.entries()){const a=Math.max(0,Math.min(1,(r.threads-i*.3)/.3));if(!a)continue
    drawThread(c,sx,sy,k.x,gy-82,a,g.time+i*.37)
    if(a<1){const u=a,x=Math.round(sx+(k.x-sx)*u),y=Math.round(sy+(gy-82-sy)*u-Math.sin(Math.PI*u)*30),gr=c.createRadialGradient(x+1,y+1,1,x+1,y+1,12);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');c.save();c.globalCompositeOperation='lighter';c.fillStyle=gr;c.fillRect(x-11,y-11,24,24);c.restore();c.fillStyle='#ffffff';c.fillRect(x-1,y-1,4,4)}}}}
  if(s.scene==='palacePrison'&&s.flags.iii_crown){c.save();c.filter='brightness(0.7) sepia(0.2)';drawCrownFrame(c,'chained',Math.floor(t*2.5)%4,CELL.x,CELL.floor,-1);c.restore()
   const r=this.f.ride,k=r?.door!=null?r.door:s.flags.iii_lock?1:0;if(k>0)this.drawDoor(c,k)}
  if(s.scene==='capitalNight'){drawProp(c,'campfire',330,gy,{time:t,active:true});const k=.3+.06*Math.sin(t*9)+.04*Math.sin(t*23),gr=c.createRadialGradient(330,gy-10,2,330,gy-10,60);gr.addColorStop(0,`rgba(255,170,90,${k})`);gr.addColorStop(1,'rgba(255,170,90,0)');c.save();c.globalCompositeOperation='lighter';c.fillStyle=gr;c.fillRect(270,gy-70,120,80);c.restore()}
  if(s.scene==='engineSeal'){if(this.f.ride instanceof SecondSeal)this.f.ride.draw(c);else if(s.secondSeal||s.flags.iii_seal)drawOpenSeal(c,t);this.keeper?.draw(c,t)}
  this.lesson?.draw(c,t);if(this.f.ride instanceof Muster)this.f.ride.draw(c,t)
 }
 // drawn over the actors: the Crown's falling seals, waves and marks
 front(c,t){this.crown?.front(c,t);this.keeper?.front(c,t);if(this.f.ride instanceof Muster)this.f.ride.front(c,t)
  // a warden left reeling by a rush: three gold sparks circling over its helm
  for(const e of this.g.enemies)if(e.hp>0&&e.dazed>0)for(let i=0;i<3;i++){const a=t*7+i*2.09,x=Math.round(e.x+Math.cos(a)*9),y=Math.round(e.y-50+Math.sin(a)*3);c.fillStyle=Math.sin(a)>0?'#fff0b0':'#c9a24a';c.fillRect(x,y,2,2)}}
 // screen-space, over everything: the living map, and the Crown's flash
 over(c){const r=this.f.ride;if(r?.map)this.drawMap(c,r);const cr=this.crown;if(cr?.flash>0){c.fillStyle=`rgba(255,250,232,${Math.min(.9,cr.flash)})`;c.fillRect(0,0,640,360)}}
 hud(){const k=this.keeper;if(k&&!this.s.flags.iii_seal&&k.fighting)return k
  const c=this.crown;return c&&!this.s.flags.iii_crown&&['approach','chase','warn','attack','recover','drain','stagger','yield'].includes(c.mode)?c:null}
 // The Throne Hall's opening: they walk in; the Crown speaks from the top of his steps; he glides down them and lifts
 // the staff, and threads of light run from it to the three conduits; then his title.
 crownIntro(){const g=this.g,f=this.f,c=this.crown,p=g.p,d=g.d,gy=g.level.ground;$('prompt').hidden=true
  f.ride={kind:'stage',t:0,phase:'walk',tick:dt=>{const r=f.ride;r.t+=dt;p.vx=d.vx=0;p.y=d.y=gy;c.cineTick(dt)
   if(g.cine.running){g.cine.tick(dt);p.state=d.state='idle';return}
   if(r.phase==='walk'){const go=(a,to)=>{const gap=to-a.x;a.x+=Math.sign(gap)*Math.min(Math.abs(gap),74*dt);a.face=Math.abs(gap)>1?Math.sign(gap):1;a.state=Math.abs(gap)>1?'walk':'idle';return Math.abs(gap)<=1}
    const a=go(p,500),b=go(d,468);if(a&&b){r.phase='talk';f.say('iiiCrownMeet',()=>{r.phase='descend';r.t=0;g.fx('whoosh')},{focus:720})}}
   // he rises off the throne into the dome's light, glides down over the steps leaving held afterimages, and the marble rings where he lands
   else if(r.phase==='descend'){const T=2.4,k=Math.min(1,r.t/T),lift=ease(r.t/.55),u=ease((r.t-.55)/(T-.55));c.mode='descend';c.face=-1
    if(!r.col){r.col=1;c.cfx.push({kind:'column',follow:true,age:0,life:T+1.6})}
    c.x=THRONE.x+(THRONE.floor-THRONE.x)*u;c.y=(THRONE.top-9*lift)*(1-u)+gy*u-Math.sin(Math.PI*u)*12;r.focus=c.x-110
    if(u>0&&u<1&&(r.gh=(r.gh||0)+dt)>=.08){r.gh=0;c.ghost()}
    if(Math.random()<dt*18)c.motes(1,c.x,c.y-20,30)
    if(k>=1){r.phase='raise';r.t=0;c.mode='intro';c.y=gy;g.shake=.25;g.fx('thud');c.cfx.push({kind:'ring',x:c.x,age:0,life:.9})
     c.chips(c.x,gy-2,14,['#e8e4d8','#c9a24a','#fff0b0'],{up:50,spread:90,life:.7})}}
   else if(r.phase==='raise'){c.turnPose=['cast',Math.min(6,Math.floor(r.t*7))];r.threads=Math.max(0,r.t-.6)
    if(!r.sig){r.sig=1;c.cfx.push({kind:'sigil',x:c.x,age:0,life:2.8})}
    for(const [i,k] of c.conduits.entries())if(r.t>=.9+i*.3&&!k.shown){k.shown=true;k.lit=1;g.fx('rune');c.cfx.push({kind:'burst',x:k.x,y:gy-82,age:0,life:.7})}
    if(r.t>=2.6){f.ride=null;c.turnPose=null;g.flag('iii_throne');g.shake=.3;g.fx('boss');f.banner(f.tr('THE CROWN','SANG MAHKOTA'),f.tr('He Who Does Not Wilt','Yang Tak Pernah Layu'),()=>c.begin())}}
   p.state=r.phase==='walk'?p.state:'idle';if(r.phase!=='walk')d.state='idle'}}}
 // The Second Seal's keeper: it wakes as they come up to the door (the lamp, the steam, the knees), stands, and asks
 keeperWake(){const g=this.g,f=this.f,k=this.keeper,p=g.p,d=g.d,gy=g.level.ground;g.keys.clear();$('prompt').hidden=true;p.vx=0
  f.ride={kind:'stage',t:0,phase:'look',cinematic:true,focus:Math.round((p.x+k.x)/2)+30,tick:dt=>{const r=f.ride;r.t+=dt;p.vx=d.vx=0;p.y=d.y=gy;k.tick(dt)
   if(g.cine.running){g.cine.tick(dt);p.state=d.state='idle';return}
   p.state=d.state='idle';p.face=1;d.face=1
   if(r.phase==='look'){if(r.t>=.6){r.phase='rise';r.t=0;k.rise();g.fx('portal-hum')}}
   else if(r.phase==='rise'){r.focus=Math.round(k.x-60);if(k.mode==='intro'){r.phase='talk';f.say('iiiKeeperWake',()=>{f.ride=null;g.flag('iii_sealwake');g.shake=.3;g.fx('boss');f.banner(f.tr('THE SEAL KEEPER','PENJAGA SEGEL'),f.tr('Forged by Empu Sangga','Tempaan Empu Sangga'),()=>k.begin())},{focus:Math.round((p.x+k.x)/2)})}}}}}
 // at half strength the lamp burns red
 keeperTurn(){const g=this.g,f=this.f,k=this.keeper;g.keys.clear();g.p.vx=0;g.shake=.4;g.fx('boss')
  f.say('iiiKeeperRage',()=>{k.mode='approach';k.timer=1;k.anim=0;g.flag('iii_sealrage');g.notify(this.goal())},{focus:Math.round((g.p.x+k.x)/2)})}
 // the first vent: Daffa points at the light
 keeperVent(){const g=this.g,f=this.f;if(this.ventTold)return;this.ventTold=true;g.notify(f.tr('Daffa: Its chest is open, hit the light!','Daffa: Dadanya kebuka, serang cahayanya!'))}
 keeperHint(){const g=this.g,f=this.f,t=performance.now();if(t-(this.keeperHinted||0)<6000)return;this.keeperHinted=t
  g.notify(f.tr('Daffa: The brass turns your blade! Crescent Break (L), or wait for it to vent!','Daffa: Kuningannya nangkis pedangmu! Pakai Crescent Break (L), atau tunggu dia buang uap!'))}
 // beaten, it kneels with its hatch open on the hand, speaks the smith's word, and steps aside from the door
 keeperDown(){const g=this.g,f=this.f,k=this.keeper,p=g.p,d=g.d,gy=g.level.ground;g.keys.clear();$('prompt').hidden=true;p.vx=0
  f.ride={kind:'stage',t:0,phase:'fall',cinematic:true,focus:Math.round(k.x-40),tick:dt=>{const r=f.ride;r.t+=dt;p.vx=d.vx=0;p.y=d.y=gy;k.tick(dt)
   if(g.cine.running){g.cine.tick(dt);p.state=d.state='idle';return}
   p.state=d.state='idle';p.face=Math.sign(k.x-p.x)||1;d.face=Math.sign(k.x-d.x)||1
   if(r.phase==='fall'&&r.t>=1.6){r.phase='talk';f.say('iiiKeeperDown',()=>{r.phase='aside';k.mode='walkaside';k.aside=KEEPER.aside;k.wake=.6},{focus:Math.round((p.x+k.x)/2)})}
   else if(r.phase==='aside'&&k.mode==='bow'&&k.anim>=.8){const o=g.level.things.find(o=>o.id==='iii_seal');f.ride=new SecondSeal(g,()=>{f.ride=null;f.complete(o)})}}}}
 // a phase turns: three wounds carried to 7-C (Daffa's warning), or the last conduit cut (the wounds stay)
 crownTurn(n){const g=this.g,f=this.f,c=this.crown;g.keys.clear();g.p.vx=0;c.turnPose=n===2?['drain',3]:['hurt',3];if(n===3){g.shake=.4;g.fx('boss')}
  f.say(n===2?'iiiCrownDrain':'iiiCrownBleeds',()=>{c.turnPose=null;c.phase=n;if(n===3){c.hp=c.max;c.poise=0}c.mode='approach';c.timer=1.2;c.anim=0;g.flag(n===2?'iii_drain':'iii_cut');g.notify(this.goal())},{focus:Math.round((g.p.x+c.x)/2)})}
 conduitHint(phase){const g=this.g,f=this.f,t=performance.now();if(t-(this.hinted||0)<6000)return;this.hinted=t
  g.notify(phase===1?f.tr('The conduit hums and turns the blade aside.','Saluran itu berdengung dan menangkis tebasanmu.'):f.tr('Daffa: Only Crescent Break cuts a conduit! (L)','Daffa: Cuma Crescent Break yang bisa motong saluran! (L)'))}
 // The Royal Muster (half strength, third phase): ten wardens rise around Najwa and wait on a K. Each attempt has it;
 // the words around it come only the first time.
 crownMuster(){const g=this.g,f=this.f,c=this.crown,first=!g.s.flags.iii_muster;g.keys.clear();g.p.vx=0;$('prompt').hidden=true;c.turnPose=['cast',4];c.face=Math.sign(g.p.x-c.x)||-1
  const run=()=>{f.ride=new Muster(g,f,c,()=>{f.ride=null;c.turnPose=null;c.hp=Math.max(2,c.hp-Math.round(c.max*.18));c.mode='stagger';c.timer=2.6;c.anim=0;c.poise=0;c.hurt=.14;g.shake=.5;g.fx('heavy')
   if(first){g.flag('iii_muster');f.say('iiiMusterAfter',null,{focus:g.p.x-60})}})}
  if(first)f.say('iiiMuster',run,{focus:Math.round((g.p.x+c.x)/2)});else run()}
 crownYield(){const g=this.g,f=this.f;g.notify(f.tr('He is down on one knee. Now, Najwa! (J)','Dia berlutut. Sekarang, Najwa! (J)'))}
 // The decisive blow has landed: the shards settle, he speaks from his knee, and the fade takes them down to the cells.
 crownFallen(){const g=this.g,f=this.f,c=this.crown,p=g.p,d=g.d,gy=g.level.ground;g.keys.clear();$('prompt').hidden=true
  f.ride={kind:'stage',t:0,tick:dt=>{const r=f.ride;r.t+=dt;p.vx=d.vx=0;p.y=d.y=gy;c.tick(dt)
   if(g.cine.running){g.cine.tick(dt);return}
   p.actionTime+=dt;if(p.action&&p.actionTime>=p.duration)p.action='';p.state=p.action||'idle'
   if(r.t>=2&&!r.said){r.said=true;p.face=Math.sign(c.x-p.x)||1;d.face=Math.sign(c.x-d.x)||1;f.say('iiiCrownFall',()=>{const o=g.level.things.find(o=>o.id==='iii_crown');f.ride={kind:'gone'};f.complete(o);f.go('palacePrison',436)},{focus:c.x-40})}}}}
 drawDoor(c,k){const x0=Math.round(CELL.gap-CELL.w+CELL.w*k),gy=CELL.floor+6
  for(let x=x0+3;x<x0+CELL.w;x+=8){c.fillStyle='#1e1a18';c.fillRect(x,CELL.top,3,gy-CELL.top);c.fillStyle='#5e564e';c.fillRect(x,CELL.top,1,gy-CELL.top);c.fillStyle='#2e2824';c.fillRect(x+2,CELL.top,1,gy-CELL.top)}
  for(const y of [CELL.top+2,CELL.top+72,gy-4]){c.fillStyle='#2a2420';c.fillRect(x0,y,CELL.w,4);c.fillStyle='#6a6058';c.fillRect(x0,y,CELL.w,1)}
  c.fillStyle='#3a3028';c.fillRect(x0+CELL.w-9,CELL.top+64,8,14);c.fillStyle='#8a7a5a';c.fillRect(x0+CELL.w-8,CELL.top+65,6,1);c.fillStyle='#120e0c';c.fillRect(x0+CELL.w-6,CELL.top+70,2,4)}
 // Najwa slides the cell door shut on him
 lockCell(o){const g=this.g,f=this.f,p=g.p,d=g.d,gy=g.level.ground;g.keys.clear();$('prompt').hidden=true;p.vx=0
  f.ride={kind:'stage',t:0,phase:'walk',door:0,tick:dt=>{const r=f.ride;r.t+=dt;p.vx=d.vx=0;p.y=d.y=gy
   if(g.cine.running){g.cine.tick(dt);return}
   if(r.phase==='walk'){const gap=CELL.gap-14-p.x;p.x+=Math.sign(gap)*Math.min(Math.abs(gap),70*dt);p.face=1;p.state=Math.abs(gap)>1?'walk':'idle';if(Math.abs(gap)<=1){r.phase='slide';r.t=0;g.fx('stone-gate')}}
   else if(r.phase==='slide'){r.door=ease(r.t/1);p.state='idle';if(r.t>=1){r.phase='shut';r.door=1;g.fx('clang');g.shake=.25;g.flag('iii_lock')
     f.say('iiiLocked',()=>{f.ride=null;f.complete(o)},{focus:p.x,lead:.6})}}}}}
 // The Ancient Map, outside the walls: it unfolds, the two dark marks of the broken seals, the third drifting west to
 // the ash lands; then the camera turns to the smoke on the plain, and to the city's lights.
 openMap(o){const g=this.g,f=this.f,p=g.p,d=g.d;g.keys.clear();$('prompt').hidden=true;p.vx=0;g.fx('pickup')
  f.ride={kind:'stage',t:0,phase:'open',map:true,tick:dt=>{const r=f.ride;r.t+=dt;p.vx=d.vx=0;p.state=d.state='idle'
   if(g.cine.running){g.cine.tick(dt);return}
   if(r.phase==='open'&&r.t>=3.4){r.phase='talk';f.say('iiiMap',()=>{r.phase='close';r.t=0;g.fx('rustle')},{lead:.1})}
   else if(r.phase==='close'&&r.t>=.6){r.map=false;r.phase='look';r.t=0;r.focus=200}
   else if(r.phase==='look'&&r.t>=2.2){r.phase='end';f.say('iiiEnd',()=>{f.ride=null;f.complete(o)},{focus:820})}
   if(r.phase==='open'&&r.t>=1.4&&!r.hum){r.hum=true;g.fx('portal-hum')}}}}
 drawMap(c,r){const g=this.g,t=g.time,W=300,H=176,X=170,Y=34
  const k=r.phase==='open'?ease(r.t/.7):r.phase==='close'?1-ease(r.t/.5):1;if(k<=0)return
  c.save();c.fillStyle=`rgba(8,10,16,${.55*k})`;c.fillRect(0,0,640,360)
  const h=Math.max(2,Math.round(H*k)),y0=Math.round(Y+(H-h)/2);c.beginPath();c.rect(X,y0,W,h);c.clip()
  c.fillStyle='#cdb88c';c.fillRect(X,Y,W,H);c.fillStyle='#dcc89c';c.fillRect(X+4,Y+4,W-8,H-8)
  for(let i=0;i<60;i++){const x=X+((i*73)%W),y=Y+((i*41)%H);c.fillStyle='rgba(120,90,50,.12)';c.fillRect(x,y,3,2)}
  c.fillStyle='#7a5a32';c.fillRect(X,Y,W,2);c.fillRect(X,Y+H-2,W,2);c.fillRect(X,Y,2,H);c.fillRect(X+W-2,Y,2,H);c.fillStyle='#a8844e';c.fillRect(X+5,Y+5,W-10,1);c.fillRect(X+5,Y+H-6,W-10,1)
  // the sea to the east, the rivers, the hills
  c.fillStyle='#9eaab0';for(let y=Y+8;y<Y+H-8;y+=3){const e=X+W-48+Math.round(Math.sin(y*.09)*10);c.fillRect(e,y,X+W-8-e,2)}
  c.fillStyle='#7a6a4a';for(let u=0;u<1;u+=.01){c.fillRect(Math.round(X+60+u*170),Math.round(Y+120-u*40+Math.sin(u*9)*8),2,1);c.fillRect(Math.round(X+150+u*80),Math.round(Y+40+u*60+Math.sin(u*7)*5),1,1)}
  for(const [hx,hy] of [[X+100,Y+60],[X+112,Y+66],[X+172,Y+126],[X+183,Y+121]]){c.fillStyle='#8a7650';c.fillRect(hx-4,hy,9,1);c.fillRect(hx-2,hy-2,5,2);c.fillRect(hx,hy-3,1,1)}
  // the ash lands to the west: grey stipple under drifting smoke
  for(let i=0;i<120;i++){const x=X+12+((i*37)%70),y=Y+70+((i*53)%70);c.fillStyle=i%3?'rgba(90,86,80,.55)':'rgba(60,56,52,.6)';c.fillRect(x,y,2,1)}
  for(let i=0;i<5;i++){const x=X+20+i*14+Math.round(Math.sin(t*.8+i)*3),y=Y+64-((t*6+i*9)%20);c.fillStyle='rgba(120,116,110,.35)';c.fillRect(x,y,6,3)}
  // places
  const tr=(en,id)=>this.f.tr(en,id);c.font='8px Pixel';c.textAlign='center';c.fillStyle='#4a3420'
  const place=(x,y,label)=>{c.fillStyle='#4a3420';c.fillRect(x-1,y-1,3,3);c.fillText(label,x,y+10)}
  place(X+236,Y+136,'Teluknaga');place(X+204,Y+104,'Arunika');place(X+150,Y+46,'Puspakencana');c.fillStyle='#5a5048';c.fillText(tr('The Ash Lands','Tanah Abu'),X+48,Y+150)
  c.fillStyle='#6a4a28';c.textAlign='right';c.fillText('Everwold',X+179,Y+78);c.textAlign='center'
  // the two broken seals: dark rings with a crack
  for(const [x,y] of [[X+186,Y+74],[X+150,Y+30]]){c.strokeStyle='#2a1c14';c.beginPath();c.arc(x,y,5,0,Math.PI*2);c.stroke();c.fillStyle='#2a1c14';c.fillRect(x-1,y-4,1,3);c.fillRect(x,y-1,2,1);c.fillRect(x+1,y,1,3)}
  // the third mark: it wakes at the centre and drifts west, leaving a thread of light
  const u=r.phase==='open'?Math.min(1,Math.max(0,(r.t-1.4)/1.8)):1,e=ease(u),sx=X+128,sy=Y+92,ex=X+50,ey=Y+108,mx=Math.round(sx+(ex-sx)*e),my=Math.round(sy+(ey-sy)*e-Math.sin(Math.PI*e)*10)
  if(r.phase!=='open'||r.t>=1.2){for(let v=0;v<e;v+=.02){const x=sx+(ex-sx)*v,y=sy+(ey-sy)*v-Math.sin(Math.PI*v)*10;c.fillStyle='rgba(255,200,120,.75)';c.fillRect(Math.round(x),Math.round(y),1,1)}
   const pulse=.6+.4*Math.sin(t*6),gr=c.createRadialGradient(mx,my,1,mx,my,14);gr.addColorStop(0,`rgba(255,180,100,${.8*pulse})`);gr.addColorStop(1,'rgba(255,180,100,0)');c.fillStyle=gr;c.fillRect(mx-14,my-14,28,28)
   c.fillStyle='#fff0c0';c.fillRect(mx-1,my-1,3,3);c.fillStyle='#c8302a';c.fillRect(mx,my,1,1)}
  c.restore()}
 // Townsfolk (capital-story.js `capitalFolk`): where they stand, look and what they do. A ride may move them (`folk`)
 // or turn every head to one spot (`look`).
 folkX(o){const r=this.f.ride?.folk?.[o.id];return r?.x??(o.after&&this.s.flags[o.after]&&o.at!=null?o.at:o.x)}
 folkFace(o){const g=this.g,x=this.folkX(o),r=this.f.ride,own=r?.folk?.[o.id]
  if(own?.face)return own.face;if(r?.look!=null)return Math.sign(r.look-x)||1
  if(g.near===o||g.cine.running&&g.cine.who===this.folkName(o))return Math.sign(g.p.x-x)||1
  return o.after&&this.s.flags[o.after]&&o.at!=null?1:o.face}
 folkPose(o){const g=this.g,own=this.f.ride?.folk?.[o.id];if(own?.state)return own.state;return g.cine.running&&g.cine.who===this.folkName(o)?'talk':'idle'}
 folkName(o){return o.lines[0][0]}
 // Puspakencana Gate, first sight: the camera runs right to the guards at the inner gate, holds, comes back to the two
 // of them, and they talk it over.
 gatePan(){const g=this.g,f=this.f,p=g.p,d=g.d,gy=g.level.ground;$('prompt').hidden=true;p.face=d.face=1
  const home=p.x+31,far=GATE_GUARD+35
  f.ride={kind:'stage',t:0,cinematic:true,focus:home,tick:dt=>{const r=f.ride;p.vx=d.vx=0;p.y=d.y=gy;p.state=d.state='idle'
   if(g.cine.running){g.cine.tick(dt);return}
   if(r.said)return
   r.t+=dt;const out=ease(Math.min(1,(r.t-.4)/2.2)),back=ease(Math.min(1,Math.max(0,(r.t-4)/1.6)))
   r.focus=Math.round(home+(far-home)*out-(far-home)*back)
   if(r.t>=5.8){r.said=true;f.say('iiiGate',()=>{f.ride=null;g.flag('iii_gate')},{focus:Math.round((p.x+d.x)/2)+40})}}}}
 // The Upper City, by the market: the cart stands with them still under the tarp. Pak Tarno walks out to the middle of
 // the square and shouts; every head turns, the guard comes over, and he jokes his way out of it (he was only following
 // his heart). Meanwhile Najwa and Daffa slip out of the cart. They thank him as he wheels it away to the kitchens.
 squareArrive(){const g=this.g,f=this.f,p=g.p,d=g.d,gy=g.level.ground;$('prompt').hidden=true
  const cart=CART.square,shout=330,guard=g.level.things.find(o=>o.folk&&o.actor==='guard'),gid=guard?.id
  p.x=g.s.x=cart-6;d.x=cart-18;p.face=d.face=1
  const r=f.ride={kind:'stage',t:0,phase:'wait',cinematic:true,focus:cart+60,cx:cart,tx:cart+41,tstate:'idle',tface:1,warp:{najwa:{alpha:0},daffa:{alpha:0}},folk:{},look:null,square:true}
  const walk=(a,to,v,dt)=>{const k=Math.sign(to-a.x);if(Math.abs(to-a.x)<=v*dt){a.x=to;return true}a.x+=k*v*dt;return false}
  r.tick=dt=>{p.vx=d.vx=0;p.y=d.y=gy
   if(g.cine.running){g.cine.tick(dt);if(r.phase==='out')r.out=Math.min(1,(r.out||0)+dt*1.6);return}
   r.t+=dt
   if(r.phase==='wait'&&r.t>.9){r.phase='tarno';r.t=0}
   else if(r.phase==='tarno'){const T={x:r.tx};const done=walk(T,shout,70,dt);r.tx=T.x;r.tstate=done?'idle':'walk';r.tface=1;r.focus=Math.round(r.tx-40)
    if(done){r.phase='shout';r.t=0;r.tstate='talk';g.fx('rune');f.say('iiiTarnoShout',()=>{r.phase='turn';r.t=0;r.look=shout;r.tstate='idle';r.focus=Math.round((cart+shout)/2)+20},{focus:Math.round((cart+shout)/2)+20})}}
   else if(r.phase==='turn'){
    // every head turns to him; the guard comes over; behind them, the two climb out of the cart
    if(gid){const G=r.folk[gid]||(r.folk[gid]={x:guard.x});const done=walk(G,shout+30,96,dt);G.state=done?'idle':'walk';G.face=-1;if(done&&!r.asked){r.asked=true;f.say('iiiTarnoHeart',()=>{r.phase='out';r.t=0;r.tface=-1},{focus:Math.round((cart+shout)/2)+30})}}
    if(r.t>.4){const k=Math.min(1,(r.t-.4)/.6);r.warp={najwa:{alpha:k,dy:-6*(1-k)},daffa:{alpha:Math.max(0,k*1.4-.4),dy:-6*(1-k)}};p.face=d.face=1}
    if(!gid&&r.t>1.5&&!r.asked){r.asked=true;r.phase='out';r.t=0}}
   else if(r.phase==='out'){
    // the guard goes back to his post; Tarno comes back to his cart; the two step aside by the market
    r.warp={};if(gid){const G=r.folk[gid];const back=walk(G,guard.x,80,dt);G.state=back?'idle':'walk';G.face=back?-1:1;if(back)delete r.folk[gid]}
    if(r.t>.5)r.look=null
    const a=walk(p,cart-36,60,dt),b=walk(d,cart-54,60,dt);p.state=a?'idle':'walk';d.state=b?'idle':'walk';p.face=d.face=a&&b?1:-1
    const T={x:r.tx};const home=walk(T,cart+41,70,dt);r.tx=T.x;r.tstate=home?'idle':'walk';r.tface=home?-1:-1;r.focus=Math.round((p.x+r.tx)/2)
    if(a&&b&&home&&!r.thanked){r.thanked=true;p.face=d.face=1;f.say('iiiTarnoThanks',()=>{r.phase='leave';r.t=0},{focus:cart})}}
   else if(r.phase==='leave'){r.tface=1;r.tstate='walk';r.cx+=60*dt;r.tx=r.cx+41;r.focus=Math.max(cart,Math.round(r.cx-120));if(r.t>.3&&Math.floor(r.t*1.6)!==Math.floor((r.t-dt)*1.6))g.fx('cart-roll')
    if(r.cx>760&&!r.said){r.said=true;p.face=d.face=1;f.say('iiiSquare',()=>{f.ride=null;g.flag('iii_square')},{focus:Math.round((p.x+d.x)/2)+60})}}
   if(r.phase!=='out'&&r.phase!=='leave'){p.state=d.state='idle'}}}
 // The Hall of Healing (the user's 2026-12-09 revision): two guards stop them at the door and Daffa puts both down
 // before they can call out. Through a fade the two put on the guards' uniforms (heads bare, flag iii_armour; the
 // atlases are tools/paint_armour.py). The healer saw it all: frightened, he tells them the way to the archive and
 // what the dial is, and Daffa knocks him out too ("he's only unconscious").
 disguised(){return !!this.s.flags.iii_armour&&DISGUISED.has(this.s.scene)}
 healingArrive(){const g=this.g,f=this.f,s=g.s,p=g.p,d=g.d,gy=g.level.ground;$('prompt').hidden=true
  p.x=g.s.x=70;d.x=48;p.face=d.face=1
  const r=f.ride={kind:'stage',t:0,phase:'walk',cinematic:true,focus:250,down:{},healing:true}
  const walk=(a,to,v,dt)=>{const k=Math.sign(to-a.x);if(Math.abs(to-a.x)<=v*dt){a.x=to;return true}a.x+=k*v*dt;return false}
  const curtain=$('curtain')
  // Daffa runs at one target and strikes; the target drops at the blow's middle
  const strike=(dt,x,key,next)=>{if(r.sub!==key){r.sub=key;r.hit=-1}
   if(r.hit<0){d.state='run';d.face=Math.sign(x-d.x)||1;d.distance=(d.distance||0)+150*dt;if(walk(d,x-15,150,dt)){r.hit=0;d.state='light';d.hold=0}return}
   r.hit+=dt;d.hold=Math.min(1,r.hit/.32);if(r.hit>=.16&&r.down[key]==null){r.down[key]=0;g.fx('hit');g.render.burst?.(x,gy-22,'#e7c988',6)}
   if(r.hit>=.45){d.state='idle';d.hold=undefined;r.sub=null;next()}}
  r.tick=dt=>{p.vx=d.vx=0;p.y=d.y=gy;for(const k in r.down)r.down[k]+=dt
   if(g.cine.running){g.cine.tick(dt);return}
   r.t+=dt
   if(r.phase==='walk'){const a=walk(p,200,58,dt),b=walk(d,178,58,dt);p.state=a?'idle':'walk';d.state=b?'idle':'walk';d.distance=(d.distance||0)+58*dt;p.face=d.face=1
    if(a&&b){r.phase='halt';f.say('iiiHallGuard',()=>{r.phase='g1';r.t=0},{focus:240})}}
   else if(r.phase==='g1')strike(dt,HALL.g1,'g1',()=>{r.phase='g2'})
   else if(r.phase==='g2')strike(dt,HALL.g2,'g2',()=>{r.phase='react';d.face=-1;f.say('iiiKnock',()=>{r.phase='dress';r.t=0},{focus:240})})
   else if(r.phase==='dress'){
    // a fade: the buckles, the tabards, the belts; heads stay bare
    if(r.t<.05){curtain.style.transitionDuration=(g.config.reduced?80:450)+'ms';curtain.style.opacity='1'}
    if(r.t>.6&&!s.flags.iii_armour){g.flag('iii_armour');g.fx('rustle');p.x=g.s.x=225;d.x=310;p.face=1;d.face=-1}
    if(r.t>1.3&&curtain.style.opacity!=='0')curtain.style.opacity='0'
    if(r.t>1.9){r.phase='healer';r.afraid=true;f.say('iiiWisesaAfraid',()=>{r.phase='w';r.t=0},{focus:330})}}
   else if(r.phase==='w')strike(dt,HALL.wisesa,'wisesa',()=>{r.afraid=false;r.phase='after';d.face=-1;f.say('iiiWisesaDown',()=>f.say('iiiHealing',()=>{f.ride=null;g.flag('iii_healing')},{focus:380}),{focus:340})})
   if(!['walk','g1','g2','w'].includes(r.phase)){p.state='idle';if(!['g1','g2','w'].includes(r.phase))d.state='idle'}}
}
 // The archive's first shelf (2026-12-09 revision): the wrong one. The guard nearest it walks over: guards guard, they
 // don't read. The alarm (iii_alarm) turns every guard in the hall into a soldier (the map's `enemies`); once they are
 // down, tick() has Daffa hurry her on and completes the shelf.
 shelfAlarm(o){const g=this.g,f=this.f,s=this.s,p=g.p;g.keys.clear();$('prompt').hidden=true;p.vx=g.d.vx=0;p.face=1
  if(s.flags.iii_alarm){f.say('iiiShelf1',null,{focus:o.x});return}
  f.say('iiiShelf1',()=>{const guard=g.level.things.find(t=>t.folk&&t.x===470),gid=guard?.id,to=o.x+34
   const walk=(a,x,v,dt)=>{const k=Math.sign(x-a.x);if(Math.abs(x-a.x)<=v*dt){a.x=x;return true}a.x+=k*v*dt;return false}
   const raise=()=>{f.ride=null;g.flag('iii_alarm');g.enemies=spawnEnemies(g.level,s);g.fx('clang')}
   if(!gid){f.say('iiiSuspect',raise,{focus:to});return}
   f.ride={kind:'stage',t:0,cinematic:true,folk:{[gid]:{x:guard.x,state:'walk',face:-1}},focus:Math.round((o.x+guard.x)/2),tick:dt=>{const r=f.ride;p.vx=g.d.vx=0;p.y=g.d.y=g.level.ground
    if(g.cine.running){g.cine.tick(dt);return}if(r.asked)return
    const G=r.folk[gid],done=walk(G,to,84,dt);G.state=done?'idle':'walk';G.face=-1;p.face=1;r.focus=Math.round((o.x+G.x)/2)
    if(done){r.asked=true;f.say('iiiSuspect',raise,{focus:to-10})}}}},{focus:o.x})}
 // Under the tarp and through the gate: Najwa and Daffa climb in, the cart rolls to the inner gate, the guard waves
 // Pak Tarno on, and the fade carries them up into the city.
 startCart(){const g=this.g,f=this.f;g.keys.clear();g.p.vx=g.d.vx=0;f.spot.iii_tarno=-9999
  f.ride={kind:'cart',phase:'board',t:0,cx:CART.x,warp:{},tick:dt=>this.cartTick(dt)}}
 cartTick(dt){const g=this.g,f=this.f,r=f.ride,p=g.p,d=g.d,gy=g.level.ground;p.vx=d.vx=0
  // a ride outruns main.js, so its dialogue is ticked here (else a line waits for a second press to show)
  if(g.cine.running){g.cine.tick(dt);return}
  r.t+=dt
  const step=(a,to,v)=>{const k=Math.sign(to-a.x);if(Math.abs(to-a.x)<=v*dt){a.x=to;a.state='idle';return true}a.x+=k*v*dt;a.face=k;a.state='walk';return false}
  if(r.phase==='board'){const a=step(p,CART.x-14,70),b=step(d,CART.x-26,70);d.distance=(d.distance||0)+70*dt;if(a&&b){r.phase='climb';r.t=0;g.fx('rustle')}}
  else if(r.phase==='climb'){const k=Math.min(1,r.t/.5);r.warp={najwa:{alpha:1-k,dy:-6*k},daffa:{alpha:1-Math.max(0,k*1.4-.4),dy:-6*k}};if(k>=1){r.warp={najwa:{alpha:0},daffa:{alpha:0}};r.phase='roll';r.t=0;r.rolled=0}}
  else if(r.phase==='roll'||r.phase==='through'){const v=r.phase==='roll'?62:74;r.cx+=v*dt;r.rolled+=v*dt;if(r.rolled>40){r.rolled=0;g.fx('cart-roll')}
   if(r.phase==='roll'&&r.cx>=CART.gate){r.cx=CART.gate;r.phase='check';f.say('iiiCartCheck',()=>{r.phase='through'},{focus:Math.round((CART.gate+41+GATE_GUARD)/2)})}
   if(r.phase==='through'&&r.cx>1040&&!r.gone){r.gone=true;f.go('capitalSquare',CART.square-34)}}
  if(r.phase!=='board'&&r.phase!=='climb'){p.x=Math.min(1060,r.cx);d.x=p.x-1}
  p.y=gy;d.y=gy}
 // Before a close conversation: Daffa walks up to stand at Najwa's side, and they turn to each other.
 beside(then){const g=this.g,f=this.f,p=g.p,d=g.d,gy=g.level.ground;g.keys.clear();p.vx=d.vx=0
  const to=p.x+(p.x>g.level.width-60?-30:30)
  f.ride={kind:'stage',t:0,tick:dt=>{const r=f.ride;r.t+=dt;p.vx=d.vx=0;p.y=d.y=gy;const k=Math.sign(to-d.x)
   if(Math.abs(to-d.x)>1.5&&r.t<2.5){d.x+=k*72*dt;d.face=k;d.state='walk';d.distance=(d.distance||0)+72*dt;p.face=Math.sign(d.x-p.x)||1;p.state='idle';return}
   d.x=to;d.state='idle';d.face=Math.sign(p.x-d.x)||-1;p.face=-d.face;f.ride=null;then()}}}
 // A warden's shield turned the blade: Daffa calls the answer, at most once every few seconds.
 guarded(){const g=this.g,f=this.f,t=performance.now();if(t-(this.guardHinted||0)<6000)return;this.guardHinted=t
  g.notify(f.tr('Daffa: The shield only faces front! Rush through it (K), or split it with Crescent Break (L)!','Daffa: Perisainya cuma di depan! Terjang tembus (K), atau belah pakai Crescent Break (L)!'))}
 // a Dawn Rush carried her through a warden's guard: the first time, Daffa says what it opened
 flanked(){const g=this.g,f=this.f;if(this.flankTold)return;this.flankTold=true;g.notify(f.tr('Daffa: You’re behind it, its back is bare. Cut!','Daffa: Kamu di belakangnya, punggungnya kebuka. Tebas!'))}
 complete(o){const g=this.g,s=this.s,f=this.f,id=o.id.slice(4)
  if(id==='seal'){s.secondSeal=true;g.fx('stone-gate');f.banner(f.tr('SECOND SEAL BROKEN','SEGEL KEDUA PECAH'),f.tr('2 / 3 SEALS','2 / 3 SEGEL'),()=>f.say('iiiSealOpen',null,{focus:SEAL_FOCUS}))}
  if(id==='crown')s.exp+=400
  if(id==='end'){s.complete=true;s.chapter3Complete=true;s.x=Math.round(g.p.x);f.banner(f.tr('CHAPTER 3 COMPLETED','BAB 3 SELESAI'),'')}}
}
