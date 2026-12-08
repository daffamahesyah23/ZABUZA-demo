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
