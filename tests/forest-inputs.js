// Runs only in the playtest page. All interactions go through the release controls.
const g=window.observer,{pending,routeLink}=await import('/forest-story.js'),{solve,GATES}=await import('/cave-rules.js')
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
function board(k){
 const test=()=>document.querySelector('.mechanic .confirm').click()
 if(k==='ferry'){test();if(!document.querySelector('.boardFeedback'))throw Error('Missing tension feedback');click(0);document.querySelectorAll('.mechanic footer button')[1].click();[0,1,1,2,3,2,4].forEach(click)}
 else if(k==='water'){for(const i of [3,7,8,11,12,13,18,19])for(let j=0;j<(4-(i*7+3)%4)%4;j++)click(i);[25,27,28].forEach(click)}
 else if(k==='records'){[2,4,1,3,0].forEach((b,i)=>{click(b);click(5+2*i);for(let j=0;j<[0,1,3,4,6][i];j++)click(6+2*i)});test();click(1)}
 else if(k==='offerings'){[0,1,1,2,2,2].forEach(click)}
 else if(k==='balance'){[0,1,1,2,3,3,4,4,5].forEach(click)}
 else if(k==='gears'){[1,6,12,17,18,19].forEach(click)}
 test();if(g.ui.screen==='forestBoard')throw Error('Puzzle failed: '+k+' '+document.querySelector('.boardFeedback')?.textContent)
}
function train(){
 const a=g.forest.training
 for(let i=0;a===g.forest.training&&i<3500;i++){
  if(a.stage===1&&!a.dodged){if(a.t%2.4>1.32&&a.t%2.4<1.51&&Math.abs(g.p.x-a.x)<55){tap('ShiftLeft');tick(22)}else{walk(a.x-28);tick(2)}}
  else if(Math.abs(g.p.x-(a.x-23))>4)walk(a.x-23)
  else if(g.p.face<0)walk(a.x,2)
  else{tap(a.stage===0||a.stage===1||a.stage===3&&a.guard?'KeyJ':'KeyL');tick(5)}
 }if(g.forest.training)throw Error('Training stalled at '+a.stage)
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
 }if(b.mode!=='peace')throw Error('King stalled')
}
window.forestStep=async()=>{
 while(g.busy||g.ui.screen==='forestTitle')await wait(80)
 chat();while(g.busy||g.ui.screen==='forestTitle')await wait(80)
 if(g.s.chapter2Complete)return 'complete'
 if(g.s.scene==='night'){at(602);await captureForest('01-continue');tap('KeyE');return 'onward'}
 for(let n=0;g.forest.ride&&n<40;n++){tick(60);chat()}
 if(g.ui.screen)throw Error('unexpected '+g.ui.screen)
 const o=pending(g.s)[0]
 if(!o){const l=routeLink(g.s);if(!l)throw Error('No objective and no route in '+g.s.scene);at(l.x);tap('KeyE');tick(2);while(g.busy)await wait(60);return 'link '+l.to}
 if(o.id==='ii_caves'){
  if(g.s.cave?.ambush){for(const e of g.enemies.filter(e=>e.hp>0))fight(e);tick(120);while(g.busy)await wait(60);return 'ambush'}
  if(g.forest.ride){tick(600);while(g.busy)await wait(60);return 'guided'}
  const at0=['cave1','cave2','cave3'].indexOf(g.s.scene),truth=solve(g.s.cave)[at0]
  if(truth!==g.s.cave.pattern[at0])throw Error('Cave clues disagree with the pattern')
  // Take one wrong gate on the first visit to prove the streak breaks.
  const choice=g.s.cave.mistakes===0&&at0===1?(truth+1)%3:truth
  if(at0===0&&!g.s.flags.ii_caveTablet0){at(250);tap('KeyE');chat();g.s.flags.ii_caveTablet0=true;await captureForest('cave-tablet')}
  at(GATES[g.s.scene][choice]);if(at0===0)await captureForest('cave-gates');tap('KeyE');tick(70);while(g.busy)await wait(60)
  if(choice!==truth&&!['cave1'].includes(g.s.scene)&&!g.s.cave.ambush)throw Error('Wrong gate did not send back or ambush')
  return 'gate '+choice}
 if(o.fight){at(510);await captureForest('14-king');king();chat();return o.id}
 const approach=o.id==='ii_hardened'?o.x-23:o.x;at(approach);if(g.cine.running)chat()
 for(const enemy of g.enemies.filter(e=>e.hp>0&&Math.abs(e.x-o.x)<200)){fight(enemy);at(o.x)}
 if(['ii_fatih','ii_bayu','ii_stock','ii_hardened','ii_capital'].includes(o.id))await captureForest(o.id)
 if(g.s.flags[o.id]||g.s.complete)return o.id
 if(o.root){if(g.p.face*(o.x-g.p.x)<-12)walk(o.x);tap('KeyL');tick(48);chat();if(!g.s.flags[o.id]){tick(400);tap('KeyL');tick(48);chat()}}
 else{tap('KeyE');chat();if(o.board){await captureForest('board-'+o.board);board(o.board)}if(o.training){await captureForest('08-training');train()}if(g.forest.ride){tick(45);await captureForest('ride-'+o.id);for(let n=0;g.forest.ride&&n<40;n++){tick(60);chat()}}}
 if(!o.to&&!g.s.flags[o.id])throw Error('Objective stalled: '+o.id+' at '+g.p.x+' near '+g.near?.id+' ui '+g.ui.screen)
 return o.id
}
