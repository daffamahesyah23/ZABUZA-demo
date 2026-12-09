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
// Erased Ink, the sunbeam desk: of every shutter angle and sheet position, exactly one reads the name; the start does
// not; low light that misses the name's line only rakes the drawing, and steep or slanted light on the paper glares.
import {INK,inkLight,inkSolved,inkSearch,inkName} from '../dist/capital-puzzles.js'
{const {configs,solutions}=inkSearch()
 assert.equal(solutions.length,1,'one setting reads the name');const {angle,sheet}=solutions[0]
 assert.equal(INK.angles[angle],'low','only low, raking sun reads it');assert.ok(!inkSolved(INK.start.angle,INK.start.sheet),'the desk does not start solved')
 assert.ok(INK.beam.low.includes(inkName(sheet)),'the streak runs along the name')
 for(let a=0;a<INK.angles.length;a++)for(let k=0;k<INK.sheets;k++){const {end}=inkLight(a,k);if(INK.angles[a]!=='low')assert.ok(end==='glare'||end==='dark')}
 assert.ok([...Array(INK.sheets).keys()].some(k=>inkLight(angle,k).end==='rake'),'low light can miss the name and rake the drawing')
 const moves=(angle!==INK.start.angle)+Math.abs(sheet-INK.start.sheet);assert.ok(moves>=3,'a few changes from the start: '+moves)
 console.log('PASS Erased Ink: '+configs+' desk settings, 1 reads the name (low sun, sheet '+sheet+'), '+moves+' moves from the start')}
// Second Seal: of every way to lay four of the six things under the four questions, one answers all four truly.
import {SEAL,sealSolved,sealSearch} from '../dist/capital-puzzles.js'
{const {placements,solved}=sealSearch()
 assert.equal(solved,1,'one true answer');assert.ok(SEAL.questions.every(q=>SEAL.cards.includes(SEAL.answers[q])))
 assert.equal(new Set(Object.values(SEAL.answers)).size,4);assert.ok(sealSolved(SEAL.questions.map(q=>SEAL.answers[q])))
 console.log('PASS Second Seal: '+placements+' placements, '+solved+' true')}
