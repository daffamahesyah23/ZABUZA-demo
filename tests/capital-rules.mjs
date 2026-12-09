// Chapter III puzzle validators (CHAPTER_III.md §5): every board is solvable and its rules hold.
import assert from 'node:assert/strict'
import {SPRING,pour,springSolved,springSearch} from '../dist/capital-puzzles.js'
// Spring Pools: water is conserved, no pool overflows, the source can reach its mark, and not in a trivial number of pours.
{const {states,path,goal}=springSearch()
 assert.ok(goal&&springSolved(goal),'the source pool can reach its mark')
 let v=SPRING.start;for(const [a,b] of path){v=pour(v,a,b);assert.ok(v);assert.equal(v.reduce((x,y)=>x+y),8);v.forEach((x,i)=>assert.ok(x>=0&&x<=SPRING.caps[i]))}
 assert.ok(springSolved(v));assert.ok(path.length>=6,'needs at least six pours: '+path.length)
 assert.equal(pour([8,0,0],1,0),null,'an empty pool pours nothing');assert.equal(pour([3,5,0],0,1),null,'a full pool takes nothing')
 assert.ok(!springSolved(SPRING.start))
 console.log('PASS Spring Pools: '+states+' reachable states, shortest solution '+path.length+' pours')}
// Grain Yard: carts never overlap or leave the yard, Tarno's cart can reach the gate, and not in a handful of moves.
import {YARD,yardGrid,reach,slide,yardSolved,yardSearch} from '../dist/capital-puzzles.js'
{const n=YARD.size,used=yardGrid(YARD.carts).filter(x=>x>=0).length
 assert.equal(used,YARD.carts.reduce((a,c)=>a+c.len,0),'no two carts share a cell')
 assert.ok(YARD.carts[0].h&&YARD.carts[0].r===YARD.row,'Tarno’s cart stands on the gate row')
 assert.ok(YARD.carts.slice(1).every(c=>!(c.h&&c.r===YARD.row)),'no other cart can roll out of the gate row')
 const {states,path,goal}=yardSearch()
 assert.ok(goal,'the yard can be cleared')
 let cs=YARD.carts;for(const [i,d] of path){cs=slide(cs,i,d);assert.ok(cs,'each move is legal')
  assert.equal(yardGrid(cs).filter(x=>x>=0).length,used);cs.forEach(c=>{assert.ok(c.r>=0&&c.c>=0&&(c.h?c.c+c.len:c.r+c.len)<=n)})}
 assert.ok(yardSolved(cs));assert.ok(path.length>=10,'at least ten moves: '+path.length)
 assert.equal(slide(YARD.carts,0,1),null,'a blocked cart does not move');assert.deepEqual(reach(YARD.carts,0),[0,0])
 console.log('PASS Grain Yard: '+states+' states explored, shortest solution '+path.length+' moves')}
// Register Catalogue: each slip leads to exactly one shelf on the wheels, the shelves are the ones the story needs,
// and a wrong wheel never answers a slip.
import {CATALOGUE,shelfFor,catalogueFits} from '../dist/capital-puzzles.js'
{const K=CATALOGUE,want=[['7-B','survey',372],['7-C','designation',412],['7-B','register',392]]
 K.slips.forEach((_,i)=>{let hits=[]
  for(let a=0;a<K.lines.length;a++)for(let b=0;b<K.classes.length;b++)for(let c=0;c<K.years.length;c++)if(catalogueFits(i,[a,b,c]).every(Boolean))hits.push([a,b,c])
  assert.equal(hits.length,1,'slip '+(i+1)+' fits exactly one shelf');const s=shelfFor(i)
  assert.deepEqual([s.line,s.class,s.year],want[i],'slip '+(i+1)+' shelf')
  assert.ok(!catalogueFits(i,K.start).every(Boolean),'the wheels do not start on slip '+(i+1)+'’s shelf')})
 assert.equal(shelfFor(0).year,K.now-40,'the survey is forty years old');assert.ok(shelfFor(1).year>shelfFor(0).year)
 console.log('PASS Register Catalogue: 3 slips, each one shelf out of '+K.lines.length*K.classes.length*K.years.length)}
// Erased Ink: of every lamp position and lens setting, only one route of light reads the name; the start does not,
// and the route turns on every lens.
import {INK,inkLight,inkSolved,inkSearch,onPage} from '../dist/capital-puzzles.js'
{const {configs,solutions,routes}=inkSearch()
 assert.equal(routes,1,'one route of light reads the name');assert.ok(solutions.length>=1)
 assert.ok(!inkSolved(INK.start.lamp,INK.start.turns),'the desk does not start solved')
 const {lamp,turns}=solutions[0],path=inkLight(lamp,turns).path
 assert.equal(INK.lenses.filter(([x,y])=>path.some(([a,b])=>a===x&&b===y)).length,INK.lenses.length,'the light passes every lens')
 const moves=(lamp!==INK.start.lamp)+turns.filter((t,i)=>t!==INK.start.turns[i]).length
 assert.ok(moves>=4,'at least four changes from the start: '+moves)
 assert.ok(INK.blocks.every(([x,y])=>!onPage(x,y))&&INK.lenses.every(([x,y])=>!onPage(x,y)),'nothing stands on the page')
 const glare=inkLight(lamp,turns.map((t,i)=>i===1?1-t:t));assert.notEqual(glare.end,'name')
 console.log('PASS Erased Ink: '+configs+' desk settings, '+solutions.length+' read the name, by one route of '+path.length+' squares in '+moves+' changes')}
// Threads of the Flow: exactly one way fills the loom, even letting a thread touch itself; each city valve sits on the
// city side and each receiving line on the far side; a solution passes the rules and a broken one does not.
import {THREADS,threadsSolved,threadsSearch} from '../dist/capital-puzzles.js'
{const K=THREADS,{count,solution}=threadsSearch()
 assert.equal(count,1,'one way to lay the threads');assert.ok(threadsSolved(solution))
 assert.ok(K.pairs.every(([a,b])=>a%K.cols<=1&&b%K.cols>=K.cols-2),'valves on the city side, lines on the far side')
 assert.equal(new Set(K.pairs.flat()).size,K.pairs.length*2)
 assert.ok(!threadsSolved(solution.map((p,i)=>i?p:p.slice(0,-1))),'an unfinished thread does not run the Engine')
 const gap=solution.map(p=>p.slice());gap[0]=[0,1];assert.ok(!threadsSolved(gap))
 console.log('PASS Threads of the Flow: '+K.cols+'×'+K.rows+' loom, '+K.pairs.length+' threads, one way to fill it ('+solution.map(p=>p.length).join('+')+' squares)')}
// Second Seal: of every way to lay four of the six things under the four questions, one answers all four truly.
import {SEAL,sealSolved,sealSearch} from '../dist/capital-puzzles.js'
{const {placements,solved}=sealSearch()
 assert.equal(solved,1,'one true answer');assert.ok(SEAL.questions.every(q=>SEAL.cards.includes(SEAL.answers[q])))
 assert.equal(new Set(Object.values(SEAL.answers)).size,4);assert.ok(sealSolved(SEAL.questions.map(q=>SEAL.answers[q])))
 console.log('PASS Second Seal: '+placements+' placements, '+solved+' true')}
