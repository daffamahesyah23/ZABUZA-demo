import assert from 'node:assert/strict'
import {flow,gearTrain,evaluate,initial,sockets} from '../dist/forest-puzzles.js'
import {fresh,count,consume,tonic,restore} from '../dist/progression.js'
import {pending,forestMaps} from '../dist/forest-story.js'
globalThis.Image=class {}
const {guarantee}=await import('../dist/forest.js')
for(const [start,total] of [[0,5],[1,5],[2,5],[4,7],[8,11]]){
 const s=fresh();s.chapter=2;s.scene='heartwood';s.inventory[tonic]=start
 const throughChest=forestMaps.heartwood.groups.slice(0,-2).flat()
 throughChest.filter(o=>o.id!=='ii_stock').forEach(o=>s.flags[o.id]=true)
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
console.log('PASS seven-map objective gates, relic counts 0/1/2/4/8, repeated deaths, chest revisits, save reload, all valve configurations and '+checked+' gear configurations ('+solutions+' solutions)')
