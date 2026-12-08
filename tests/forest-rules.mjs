import assert from 'node:assert/strict'
import {flow,gearTrain,evaluate,initial,sockets} from '../dist/forest-puzzles.js'
import {fresh,count,consume,tonic,restore} from '../dist/progression.js'
import {pending,forestMaps,sequence,routeLink,targetMap,actorSpot} from '../dist/forest-story.js'
import {makeCave,mistake,arrive,HELP_AFTER} from '../dist/cave-rules.js'
import {irrigationPuzzle,irrigate,solveIrrigation,rot} from '../dist/irrigation-board.js'
import {getekCheck,getekInitial} from '../dist/getek-board.js'
globalThis.Image=class {decode(){return Promise.resolve()}}
const {guarantee}=await import('../dist/forest.js')
for(const [start,total] of [[0,5],[1,5],[2,5],[4,7],[8,11]]){
 const s=fresh();s.chapter=2;s.scene='heartwoodWorks';s.inventory[tonic]=start
 for(const o of sequence.flat()){if(o.id==='ii_stock')break;s.flags[o.id]=true}
 assert.deepEqual(pending(s).map(o=>o.id),['ii_stock'])
 guarantee(s,true);assert.equal(count(s,tonic),total)
 guarantee(s,true);assert.equal(count(s,tonic),total)
 for(let i=0;i<3;i++){while(consume(s,tonic)){};guarantee(s);assert.equal(count(s,tonic),total)}
 const loaded=restore(JSON.parse(JSON.stringify(s)));guarantee(loaded)
 assert.equal(count(loaded,tonic),total)
 assert(!pending(loaded).some(o=>o.id==='ii_stock'))
}
const ids=['ferry','trail0','trail1','trail2','trail3','lift','water','records','offerings','balance','gears']
for(const k of ids)assert(evaluate(k,initial(k)),k+' starts unsolved')
let w=initial('water');w.turns.fill(0);w.valves=[true,true,true,false]
assert.equal(flow(w).valid,true);assert.equal(flow(w).leaks,0)
for(let mask=0;mask<16;mask++){w.valves=[0,1,2,3].map(i=>!!(mask&(1<<i)));assert.equal(flow(w).valid,mask===7)}
const available=Array.from({length:25},(_,i)=>i).filter(i=>!sockets.fixed.includes(i)&&!sockets.blocked.includes(i))
let solutions=0,checked=0
function enumerate(pool,start){if(pool.length===6){checked++;if(gearTrain(pool).valid)solutions++;return}
 for(let k=start;k<available.length;k++)enumerate([...pool,available[k]],k+1)
}
enumerate([],0);assert(solutions>0);assert.equal(gearTrain([1,6,12,17,18,19]).valid,true)
assert.equal(evaluate('lift',{held:[2,3,5],brake:false,locked:false}),null)
assert(evaluate('lift',{held:[2,8],brake:false,locked:false}))
assert.equal(evaluate('records',{cards:[0,1,2,3,4],months:[1,2,4,5,7],deduction:true,answer:1}),null)
assert.equal(evaluate('balance',{side:[1,2,1,2,2,1]}),null)
assert(evaluate('balance',{side:[2,1,2,1,1,2]}))
assert.equal(evaluate('offerings',{bowls:[0,1,2]}),null)
// The raft pulley board: every reachable rig is judged, and exactly one hauls the raft.
let rigs=0,hauls=[]
{const shafts=[null,'s1','s2','s3']
 for(const drive of shafts)for(const transmit of shafts){if(drive&&drive===transmit)continue
  for(const rope of [null,'drum'])for(const brake of [null,'mount'])for(const pin of [null,'h1','h2'])for(const g0 of [0,1])for(const g1 of [0,1])for(const braked of [false,true])for(const crank of [-1,1]){
   const s={at:{drive,transmit,rope,brake,pin},guides:[g0,g1],braked,crank};rigs++;const fault=getekCheck(s)
   if(!fault)hauls.push(s);else assert(fault.en&&fault.id&&fault.part,'every fault names a part in both languages')}}
 assert.equal(hauls.length,1);assert.deepEqual(hauls[0],{at:{drive:'s2',transmit:'s1',rope:'drum',brake:'mount',pin:'h1'},guides:[1,1],braked:false,crank:1})
 assert(getekCheck(getekInitial()))}
// Caves: no clues; every one of the 27 gate patterns occurs, a wrong gate redraws the way and counts toward Daffa's help.
{let seed=7;const rand=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648},patterns=new Set()
 for(let i=0;i<3000;i++){const c=makeCave(rand);patterns.add(c.pattern.join(''));for(const signs of c.signs)assert.equal(new Set(signs).size,3)
  const restored=restore(JSON.parse(JSON.stringify({...fresh(),cave:c})));assert.deepEqual(restored.cave,c)}
 const c=makeCave(rand),seen=new Set();for(let i=0;i<HELP_AFTER;i++){mistake(c,rand);seen.add(c.pattern.join(''))}
 assert.equal(c.mistakes,HELP_AFTER);assert(seen.size>3,'the way moves after wrong gates')
 assert.equal(patterns.size,27)}
// The whole chapter routes map to map in story order, and NPCs never stand in two places or vanish between their scenes.
{const s={...fresh(),chapter:2,scene:'dawn',flags:{}},order=[]
 for(let n=0;n<200&&targetMap(s);n++){const goal=targetMap(s)
  if(goal==='supplies'&&s.scene.startsWith('cave'))s.scene='cave3'
  // The broken seal's rift carries them from the chamber to the path beyond the gate (portal.js `HomeRift`).
  if(s.scene==='chamber'&&s.flags.ii_back)s.scene='heartwoodPath'
  // Chapter III starts from the Overlook's Continue Journey arrow (main.js `onward`), not from a map link.
  if(s.scene==='overlook'&&s.flags.ii_capital)s.scene='royalroad'
  for(let hop=0;s.scene!==goal&&!(goal==='cave1'&&s.scene.startsWith('cave'));hop++){const l=routeLink(s);assert(l,'no route from '+s.scene+' to '+goal);assert(hop<14);s.scene=l.to}
  const p=pending(s);assert(p.length,'empty objective in '+s.scene);order.push(...p.map(o=>o.id))
  for(const actor of ['trader','fatih','nada','bayu','abiyan','ilham'])assert(actorSpot(s,actor),actor+' has no place')
  for(const o of p)s.flags[o.id]=true}
 assert.equal(order.length,sequence.flat().length);assert(order.includes('ii_capital'));assert.equal(order.at(-1),'iii_end')
 assert(!order.some(id=>/trail|lift/.test(id)),'removed puzzles must not return')
 assert(order.indexOf('ii_caves')<order.indexOf('ii_wagon')&&order.indexOf('ii_water')<order.indexOf('ii_abiyan')&&order.indexOf('ii_training')<order.indexOf('ii_records'))}
// Saves from the old walk back through Arunika rejoin at the gathering; one already at the Overlook keeps its place.
{const old=(scene,flags)=>restore(JSON.parse(JSON.stringify({...fresh(),chapter:2,scene,flags:Object.fromEntries(['ii_device','ii_seal',...flags].map(k=>[k,true])),inventory:{'Letter to Suri':1}})))
 const mid=old('arunika',['ii_returnNada','ii_returnBayu','ii_letterRoad','ii_write']);assert(mid.flags.ii_back&&!mid.flags.ii_write&&!mid.inventory['Letter to Suri'])
 assert.equal(targetMap(mid),'arunikaDistrict');assert(routeLink(mid),'old save finds the gate')
 const end=old('overlook',['ii_returnNada','ii_write','ii_deliverLetter','ii_goodbye']);assert(end.flags.ii_gather&&end.flags.ii_deliverLetter);assert.equal(pending(end)[0].id,'ii_capital')
 const inChamber=old('chamber',[]);assert(!inChamber.flags.ii_back,'the chamber rift still plays')}
// Nada stays where she last spoke until her next scene, through a reload.
{const s={...fresh(),chapter:2,scene:'arunikaHomes',flags:{}};for(const o of sequence.flat()){s.flags[o.id]=true;if(o.id==='ii_nada')break}
 for(const id of ['ii_water','ii_abiyan','ii_repaired']){s.flags[id]=true;const spot=actorSpot(restore(JSON.parse(JSON.stringify(s))),'nada');assert.equal(spot.id,'ii_nada')}}
// Arunika spring pipes: the authored board is unsolved as dealt, its reference turns solve it, and an
// exhaustive route search finds no way to the tank shorter than the winding intended path.
{const p=irrigationPuzzle();assert.equal(p.base.length,48);assert(!irrigate(p,p.turns).solved,'dealt solved')
 assert(irrigate(p,p.solution).solved,'reference turns fail');const route=solveIrrigation(p);assert(route&&route.length>=25,'short cut through the decoys: '+route?.length)
 const again=irrigationPuzzle();assert.deepEqual(again.turns,p.turns)
 let taps=0;for(const i of p.path)taps+=(p.solution[i]-p.turns[i]+4)%4;assert(taps>=30,'too few turns: '+taps)
 // Arriving in a cave redraws only that cave's true gate.
 const c=makeCave(()=>0);c.pattern=[0,0,0];arrive(c,1,()=>.99);assert.deepEqual(c.pattern,[0,2,0])}
console.log('PASS global objective sequence and routing, NPC persistence, 27 clueless cave patterns redrawn after mistakes and saved state, objective gates, relic counts 0/1/2/4/8, repeated deaths, chest revisits, save reload, '+rigs+' raft pulley rigs (1 solution), the 8×6 spring-pipe board (no short cut, reference turns solve it), cave arrival redraws, all valve configurations and '+checked+' gear configurations ('+solutions+' solutions)')
