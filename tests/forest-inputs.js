// Runs only in the playtest page. All interactions go through the release controls.
const g=window.observer,{pending,routeLink}=await import('/forest-story.js'),{GATES}=await import('/cave-rules.js')
const tick=n=>{for(let i=0;i<n;i++)g.update(1/60);g.render.frame(.1)}
const key=(code,down)=>window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,bubbles:true,cancelable:true}))
const tap=code=>{key(code,true);key(code,false)}
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const chat=()=>{for(let i=0;g.cine.running&&i<180;i++){if(g.cine.wait)tick(60);else tap('KeyE')}}
const walk=(x,n=8)=>{const code=x>g.p.x?'KeyD':'KeyA';key(code,true);tick(Math.max(1,Math.min(n,Math.ceil(Math.abs(x-g.p.x)/1.35))));key(code,false)}
function fight(e){
 for(let i=0;e.hp>0&&i<1800;i++){
  if(g.ui.screen)throw Error('Encounter: '+g.ui.screen+' '+e.id+' '+g.p.x)
  if(g.s.hp<48&&g.s.inventory['Field tonic'])tap('KeyQ')
  const dx=e.x-g.p.x
  if(Math.abs(dx)>37)walk(e.x,5)
  else if(dx*g.p.face<0)walk(e.x,2)
  else{if(g.s.flags.ii_training)tap('KeyL');tap('KeyJ');tick(3)}
 }
 if(e.hp>0)throw Error('Combat stalled: '+e.id)
}
function at(x){
 for(let i=0;i<3000;i++){
  if(g.cine.running)chat();if(g.ui.screen||g.busy)return
  const e=g.enemies.find(e=>e.hp>0&&Math.abs(e.x-g.p.x)<112)
  if(e){fight(e);continue}
  if(Math.abs(x-g.p.x)<3){tick(4);return}walk(x,15)
 }throw Error('Walking stalled at '+g.p.x+' toward '+x)
}
function click(n){const b=document.querySelector('.mechanic [data-action="'+n+'"]');if(!b)throw Error('Missing board control '+n);b.click()}
// The raft pulley is solved by hand: pointer drags from the shelf and taps on the frame's controls.
async function getek(){
 const cv=document.querySelector('.getekCanvas'),r=cv.getBoundingClientRect(),at=(x,y)=>({clientX:r.left+x*r.width/320,clientY:r.top+y*r.height/204,bubbles:true,pointerId:1,pointerType:'mouse',isPrimary:true})
 const ev=(type,x,y)=>cv.dispatchEvent(new PointerEvent(type,at(x,y)))
 const drag=async([x,y],[u,v])=>{ev('pointerdown',x,y);for(let i=1;i<=6;i++)ev('pointermove',x+(u-x)*i/6,y+(v-y)*i/6);ev('pointerup',u,v);await wait(40)}
 const tapAt=async(x,y)=>{ev('pointerdown',x,y);ev('pointerup',x,y);await wait(40)}
 const test=async()=>{document.querySelector('.mechanic .confirm').click();await wait(60)}
 await test();if(!document.querySelector('.boardFeedback').textContent)throw Error('Missing pulley feedback')
 await wait(900)
 await drag([46,176],[150,92]);await drag([103,176],[119,92]);await drag([160,176],[178,92])
 await tapAt(220,48);await tapAt(262,48);await drag([217,176],[178,120]);await tapAt(190,112)
 await drag([274,176],[208,92]);await tapAt(190,112);await tapAt(74,100)
 await captureForest('board-ferry-rigged');await test()
 for(let i=0;i<60&&g.ui.screen==='forestBoard';i++)await wait(80)
 if(g.ui.screen==='forestBoard')throw Error('Puzzle failed: ferry '+document.querySelector('.boardFeedback')?.textContent)
}
// The spring pipes are turned by hand: pointer taps on each square until it sits at the solver's turn.
async function irrigation(){
 const {irrigationPuzzle,solveIrrigation,irrigate,rot}=await import('/irrigation-board.js'),p=irrigationPuzzle(),cv=document.querySelector('.getekCanvas'),r=cv.getBoundingClientRect()
 const tapAt=i=>{const x=56+(i%8)*26+13,y=24+Math.floor(i/8)*26+13;cv.dispatchEvent(new PointerEvent('pointerdown',{clientX:r.left+x*r.width/320,clientY:r.top+y*r.height/204,bubbles:true,pointerId:1,pointerType:'mouse',isPrimary:true}))}
 const route=solveIrrigation(p);if(!route)throw Error('Irrigation board has no solution')
 // Find, square by square along the route, the turn that joins it to the squares before and after.
 const turns=p.turns.slice(),need=new Map();route.forEach((i,n)=>{const side=j=>j===undefined?null:[[-8,0],[1,1],[8,2],[-1,3]].find(([o])=>i+o===j)[1];let m=0;const a=n?side(route[n-1]):3,b=n<route.length-1?side(route[n+1]):1;m=(1<<a)|(1<<b);need.set(i,m)})
 for(const [i,m] of need){let k=0;while(k<4&&(rot(p.base[i],(turns[i]+k)%4)&m)!==m)k++;for(let j=0;j<k;j++){tapAt(i);await wait(20)};turns[i]=(turns[i]+k)%4}
 if(!irrigate(p,turns).solved)throw Error('Irrigation route did not solve')
 await captureForest('board-water-flowing')
 for(let i=0;i<60&&g.ui.screen==='forestBoard';i++)await wait(80)
 if(g.ui.screen==='forestBoard')throw Error('Puzzle failed: water '+document.querySelector('.boardFeedback')?.textContent)
}
// The archive is solved by hand: drag each document to its slot, tap the tags to the months, pin, then conclude.
async function records(){
 const {SLOT,TAG,HOME,ORDER}=await import('/records-board.js'),cv=document.querySelector('.records canvas'),r=cv.getBoundingClientRect()
 const ev=(type,x,y)=>cv.dispatchEvent(new PointerEvent(type,{clientX:r.left+x*r.width/320,clientY:r.top+y*r.height/204,bubbles:true,pointerId:1,pointerType:'mouse',isPrimary:true}))
 for(const [k,i] of [0,1,2,3,4].entries()){const h=HOME(ORDER.indexOf(i)),q=SLOT(k);ev('pointerdown',h.x+20,h.y+15);for(let s=1;s<=6;s++)ev('pointermove',h.x+20+(q.x+23-h.x-20)*s/6,h.y+15+(q.y+17-h.y-15)*s/6);ev('pointerup',q.x+23,q.y+17);await wait(20)}
 for(const [k,m] of [1,2,4,5,7].entries()){const q=TAG(k);for(let j=1;j<m;j++)ev('pointerdown',q.x+q.w-4,q.y+8)}
 await captureForest('board-records-set')
 document.querySelector('.records footer button').click();await wait(400)
 if(!document.querySelector('.records .conclusions:not([hidden])'))throw Error('Records did not reach the conclusion: '+document.querySelector('.boardFeedback')?.textContent)
 document.querySelector('.records [data-answer="1"]').click()
 for(let i=0;i<60&&g.ui.screen==='forestBoard';i++)await wait(80)
 if(g.ui.screen==='forestBoard')throw Error('Puzzle failed: records '+document.querySelector('.boardFeedback')?.textContent)
}
// The Heartwood trials are dragged by hand: offerings into the bowls, stones onto the pans, gears onto the axles.
async function heartwood(k){
 const H=await import('/heartwood-boards.js'),cv=document.querySelector('.heartwoodBoard canvas'),r=cv.getBoundingClientRect()
 const ev=(type,x,y)=>cv.dispatchEvent(new PointerEvent(type,{clientX:r.left+x*r.width/320,clientY:r.top+y*r.height/204,bubbles:true,pointerId:1,pointerType:'mouse',isPrimary:true}))
 const drag=async([x,y],[u,v])=>{ev('pointerdown',x,y);for(let s=1;s<=6;s++)ev('pointermove',x+(u-x)*s/6,y+(v-y)*s/6);ev('pointerup',u,v);await wait(30)}
 if(k==='offerings')for(const i of [0,1,2])await drag([H.REST(i).x,H.REST(i).y],[H.BOWL[i],92])
 if(k==='balance'){const at=i=>[H.SHELF[i]+H.size(H.WEIGHTS[i])/2,150-(H.size(H.WEIGHTS[i])-2)/2];for(const [i,x] of [[5,56],[0,56],[2,56],[1,264],[3,264],[4,264]])await drag(at(i),[x,130])}
 if(k==='gears')for(const [n,i] of [5,10,12,17,18,23].entries())await drag(H.TRAY(5-n),H.SOCK(i))
 await captureForest('board-'+k+'-set')
 document.querySelector('.heartwoodBoard footer button').click()
 for(let i=0;i<80&&g.ui.screen==='forestBoard';i++)await wait(80)
 if(g.ui.screen==='forestBoard')throw Error('Puzzle failed: '+k+' '+document.querySelector('.boardFeedback')?.textContent)
}
function board(k){
 const test=()=>document.querySelector('.mechanic .confirm').click()
 if(k==='water'){for(const i of [3,7,8,11,12,13,18,19])for(let j=0;j<(4-(i*7+3)%4)%4;j++)click(i);[25,27,28].forEach(click)}
 else if(k==='records'){[2,4,1,3,0].forEach((b,i)=>{click(b);click(5+2*i);for(let j=0;j<[0,1,3,4,6][i];j++)click(6+2*i)});test();click(1)}
 else if(k==='offerings'){[0,1,1,2,2,2].forEach(click)}
 else if(k==='balance'){[0,1,1,2,3,3,4,4,5].forEach(click)}
 else if(k==='gears'){[1,6,12,17,18,19].forEach(click)}
 test();if(g.ui.screen==='forestBoard')throw Error('Puzzle failed: '+k+' '+document.querySelector('.boardFeedback')?.textContent)
}
// Bayu's five stages, played with the release keys: J, a dodge on the arm's flash and a counter, L to break the guard,
// L then J J before it returns, and one L that reaches both dummies.
function train(){
 const a=g.forest.training
 for(let i=0;a===g.forest.training&&i<4000;i++){
  if(g.cine.running){chat();continue}
  if(a.stage<0||a.stage>4){tick(5);continue}
  if(a.stage===1&&a.dodged){const d=a.x-g.p.x;if(Math.abs(d)>34)walk(a.x,3);else if(d*g.p.face<0)walk(a.x,1);else{tap('KeyJ');tick(6)}continue}
  const spot=a.x-(a.stage===4?36:30)
  if(Math.abs(g.p.x-spot)>4){walk(spot,6);continue}
  if(g.p.face<0){walk(a.x,1);continue}
  if(a.stage===1){if(a.arm>.52&&a.arm<.6){tap('ShiftLeft');tick(20)}else tick(1);continue}
  const main=a.dummies[0]
  tap(a.stage===0||a.stage===1||a.stage===3&&!main.shield?'KeyJ':'KeyL');tick(6)
 }if(g.forest.training)throw Error('Training stalled at '+JSON.stringify({stage:a.stage,hits:a.hits,dodged:a.dodged,arm:a.arm,x:a.x,px:g.p.x,face:g.p.face}))
}
function king(){
 const b=g.forest.king
 for(let i=0;i<12000&&b.mode!=='peace';i++){
  if(g.ui.screen)throw Error('King '+g.ui.screen+' phase '+b.phase)
  if(g.cine.running){chat();continue}
  if(g.s.hp<60&&g.s.inventory['Field tonic'])tap('KeyQ')
  const root=b.roots.find(r=>r.live),target=root?.x??b.x,dx=target-g.p.x
  if(Math.abs(dx)>44||dx*g.p.face<0)walk(target,4)
  else if(root||b.phase===3){if(root||b.mode==='recover')tap('KeyL');tick(4)}
  else{tap('KeyL');tap('KeyJ');tick(4)}
  if(b.mode==='warn'&&b.timer<.18&&['slam','sweep'].includes(b.move))tap('Space')
  if(b.hazards.some(h=>h.kind==='root'&&Math.abs(h.x-g.p.x)<19&&h.age>-.18&&h.age<0))tap('Space')
 if(b.hazards.some(h=>h.kind==='wave'&&h.age>=0&&!h.hit&&Math.sign(h.v)*(g.p.x-h.x)>0&&Math.abs(g.p.x-h.x)<26))tap('Space')
 const grasp=b.hazards.find(h=>h.kind==='grasp'&&h.age>=-h.lock-.05&&h.age<.02&&Math.abs(h.x-g.p.x)<30);if(grasp)walk(g.p.x+(g.p.x>grasp.x?44:-44),8)
 const fall=b.hazards.find(h=>(h.kind==='seed'||h.kind==='rock')&&h.age<0&&h.age>-.45&&Math.abs(h.x-g.p.x)<20);if(fall)walk(g.p.x+(g.p.x>fall.x?40:-40),6)
 }if(b.mode!=='peace')throw Error('King stalled')
}
window.forestStep=async()=>{
 while(g.busy||g.ui.screen==='forestTitle')await wait(80)
 if(g.s.flags.ii_back&&!g.s.flags.ii_gather&&g.cine.running&&!window.gatherShot){window.gatherShot=1;tick(40);await captureForest('gather')}
 chat();while(g.busy||g.ui.screen==='forestTitle')await wait(80)
 if(g.s.chapter2Complete)return 'complete'
 if(g.s.scene==='night'){at(602);await captureForest('01-continue');tap('KeyE');return 'onward'}
 // The Overlook opens on its own walk-in; its capital dialogue is captured once, mid-conversation.
 for(let n=0;g.forest.ride&&n<40;n++){tick(60);if(g.cine.running&&g.s.scene==='overlook'&&!window.capitalShot){window.capitalShot=1;tick(30);await captureForest('ii_capital')}chat()}
 while(g.busy||g.ui.screen==='forestTitle')await wait(80)
 if(g.s.chapter2Complete)return 'complete'
 if(g.ui.screen)throw Error('unexpected '+g.ui.screen)
 const o=pending(g.s)[0]
 if(!o){const l=routeLink(g.s);if(!l)throw Error('No objective and no route in '+g.s.scene);at(l.x);tap('KeyE');tick(2);while(g.busy)await wait(60);return 'link '+l.to}
 if(o.id==='ii_caves'){
  if(g.s.cave?.ambush){for(const e of g.enemies.filter(e=>e.hp>0))fight(e);tick(120);while(g.busy)await wait(60);return 'ambush'}
  while(g.busy)await wait(60)
  if(g.forest.ride||g.s.cave.guide){tick(600);while(g.busy)await wait(60);return 'guided'}
  // No clues: take wrong gates (the true way is redrawn each time) until Daffa offers to lead.
  const at0=['cave1','cave2','cave3'].indexOf(g.s.scene),choice=(g.s.cave.pattern[at0]+1)%3,before=g.s.cave.mistakes
  at(GATES[g.s.scene][choice]);if(at0===0&&before===0)await captureForest('cave-gates');tap('KeyE');tick(70);while(g.busy)await wait(60)
  if(g.s.cave.mistakes!==before+1||g.s.scene!=='cave1')throw Error('Wrong gate did not count and send back to Cave I '+JSON.stringify([before,g.s.cave.mistakes,g.s.scene,g.p.x,choice,GATES[g.s.scene]?.[choice],g.forest.ride?.kind,g.cine.running,g.ui.screen,g.near?.id]))
  return 'gate '+choice}
 // The rift home: the chamber's tear pulls them out to the path beyond the gate, which throws them back out.
 if(o.id==='ii_back'){for(let n=0;n<80&&!g.s.flags.ii_back;n++){if(g.forest.ride?.phase==='stare'&&!window.riftShot){window.riftShot=1;await captureForest('rift-home')}
   if(g.s.scene==='heartwoodPath'&&g.cine.running&&!window.backShot){window.backShot=1;await captureForest('back-out')}
   chat();tick(30);while(g.busy)await wait(60)}
  if(!g.s.flags.ii_back)throw Error('Rift home stalled in '+g.s.scene+' '+g.forest.ride?.kind+' '+g.forest.ride?.phase);return 'ii_back'}
 if(o.fight){at(510);await captureForest('14-king');king();chat();return o.id}
 const approach=o.root?o.x-23:o.x;at(approach);if(g.cine.running)chat()
 for(const enemy of g.enemies.filter(e=>e.hp>0&&Math.abs(e.x-o.x)<200)){fight(enemy);at(o.x)}
 if(['ii_trader','ii_bayu','ii_stock','ii_hardened','ii_capital','ii_device','ii_deliverLetter','ii_write'].includes(o.id))await captureForest(o.id)
 if(g.s.flags[o.id]||g.s.complete)return o.id
 if(o.root){if(g.p.face*(o.x-g.p.x)<-12)walk(o.x);tap('KeyL');tick(48);chat();if(!g.s.flags[o.id]){tick(400);tap('KeyL');tick(48);chat()}}
 else{tap('KeyE');chat();if(o.board){await captureForest('board-'+o.board);if(o.board==='ferry')await getek();else if(o.board==='water')await irrigation();else if(o.board==='records')await records();else if(['offerings','balance','gears'].includes(o.board))await heartwood(o.board);else board(o.board)}if(o.training){await captureForest('08-training');train()}if(g.forest.ride){tick(45);await captureForest('ride-'+o.id);for(let n=0;g.forest.ride&&n<40;n++){tick(60);chat()}}}
 if(!o.to&&!g.s.flags[o.id])throw Error('Objective stalled: '+o.id+' at '+g.p.x+' near '+g.near?.id+' ui '+g.ui.screen)
 return o.id
}
