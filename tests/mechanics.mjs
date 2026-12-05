import assert from 'node:assert/strict'
import {Player,Companion} from '../dist/movement.js'
import {spawnEnemies,updateEnemies,spawnBoss,updateBoss} from '../dist/combat.js'
import {fresh} from '../dist/progression.js'
import {scenes} from '../dist/story.js'
const step=1/60,fx=()=>{}
const state=fresh(),level=scenes.ridge,p=new Player(840,level.ground-22)
const keys=new Set(['KeyD'])
const run=n=>{for(let i=0;i<n;i++)p.update(step,keys,state,level,fx)}
run(2)
while(p.onGround)p.update(step,keys,state,level,fx)
assert.ok(p.coyote>0)
p.command('Space',state,fx,true);run(1);assert.ok(p.vy<0,'coyote jump')
keys.clear();run(90)
p.y=level.ground-6;p.onGround=false;p.coyote=0;p.vy=150
p.command('Space',state,fx,true);run(5);assert.ok(p.vy<0,'buffered jump')
run(60)
p.command('ShiftLeft',state,fx,true);assert.ok(p.invincible>0&&state.stamina<100)
run(25);assert.ok(!p.invincible)
state.stamina=2;p.command('KeyK',state,fx,true);assert.equal(p.action,'')
for(const direction of [-1,1]){
 const s=fresh();s.scene='meadow';const level=scenes.meadow,p=new Player(520,level.ground)
 const enemies=spawnEnemies(level,s).slice(0,1),e=enemies[0];e.x=p.x+direction*22;p.face=direction
 const g={s,p,enemies,level,time:0,fx,damage:()=>{},impact:()=>{},persist:()=>{},notify:()=>{}}
 p.command('KeyJ',s,fx,true);p.actionTime=.01;updateEnemies(0,g);assert.equal(e.hp,e.max)
 p.actionTime=.12;updateEnemies(0,g);assert.ok(e.hp<e.max);const hp=e.hp
 updateEnemies(0,g);assert.equal(e.hp,hp,'one impact per swing')
 p.hit.clear();p.face=-direction;updateEnemies(0,g);assert.equal(e.hp,hp,'attack does not hit behind Najwa')
}
const companion=new Companion(100,279),foe={hp:3,x:120,state:'idle'}
companion.update(step,new Player(140,279),scenes.meadow,[foe],fx);assert.equal(foe.hp,1)
const types=new Set(),phases=new Set()
for(const hp of [320,190,88]){
 const boss=spawnBoss();Object.assign(boss,{hp,state:'approach',blocked:true,x:210,timer:0})
 const npc=new Player(251,300)
 const g={boss,p:npc,level:scenes.arena,fx,damage:()=>{},impact:()=>{}}
 for(let i=0;i<1400;i++){updateBoss(step,g);if(boss.state==='windup')types.add(boss.move);phases.add(boss.phase)}
}
assert.deepEqual([...phases],[1,2,3]);assert.deepEqual([...types].sort(),['debris','slam','slash','stomp','wave'])
console.log('PASS coyote time, jump buffer, stamina, invulnerability, sword timing and direction, companion victory limit, all Guardian phases and patterns')
