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
// Dawn Rush (Chapter III, K): one call plays wind-up, a ~48 px dash and a wide cut that lands on both sides.
{const s=fresh();s.scene='meadow';const level=scenes.meadow,p=new Player(400,level.ground);p.face=1
 const enemies=spawnEnemies(level,s).slice(0,2);enemies[0].x=p.x+30;enemies[1].x=p.x+48+16
 const g={s,p,enemies,level,time:0,fx,damage:()=>{},impact:()=>{},persist:()=>{},notify:()=>{}}
 const hp=enemies.map(e=>e.hp),sounds=[],note=k=>sounds.push(k)
 assert.ok(p.rush(s,note));assert.equal(s.stamina,80);assert.ok(!p.rush(s,note),'one rush at a time')
 for(let i=0;i<40;i++){p.update(step,new Set(),s,level,note);updateEnemies(0,g)}
 assert.equal(p.action,'');assert.ok(Math.abs(p.x-448)<=2,'dash covers about 48 px: '+p.x)
 assert.ok(enemies.every((e,i)=>e.hp<hp[i]),'both foes in the path and behind the landing are cut')
 assert.deepEqual(sounds.filter(k=>k.startsWith('rush')),['rush-charge','rush'])
 assert.ok(p.rushCool>3&&!p.rush(s,note),'five-second cooldown');p.rushCool=0;s.stamina=10;assert.ok(!p.rush(s,note),'needs 20 stamina')
 p.command('KeyK',s,fx,true);assert.equal(p.action,'','K stays free in Player.command; main.js routes it')}
const companion=new Companion(100,279),foe={hp:3,x:120,y:279,state:'idle'}
for(let i=0;i<20;i++)companion.update(step,new Player(140,279),scenes.meadow,[foe],fx);assert.equal(foe.hp,2)
for(let i=0;i<100;i++)companion.update(step,new Player(140,279),scenes.meadow,[foe],fx);assert.equal(foe.hp,1)
const types=new Set(),phases=new Set()
for(const hp of [1400,800,300]){
 const boss=spawnBoss();Object.assign(boss,{hp,state:'approach',blocked:true,x:210,timer:0})
 const npc=new Player(251,300)
 const g={boss,p:npc,level:scenes.arena,fx,damage:()=>{},impact:()=>{}}
 for(let i=0;i<1400;i++){updateBoss(step,g);if(boss.state==='windup')types.add(boss.move);phases.add(boss.phase)}
}
assert.deepEqual([...phases],[1,2,3]);assert.deepEqual([...types].sort(),['charge','debris','slam','slash','stomp','wave'])
console.log('PASS coyote time, jump buffer, stamina, invulnerability, sword timing and direction, companion victory limit, all Guardian phases and patterns')
const {restore,count,item,consume,tonic}=await import('../dist/progression.js')
const migrated=restore({version:1,scene:'sequence',inventory:['Village Blade','River Shell'],potions:2,flags:{letter:true},sequence:2})
assert.equal(migrated.version,3);assert.deepEqual(migrated.seedTrial,['seed','rain'])
assert.equal(count(migrated,tonic),2);item(migrated,tonic,2);assert.equal(count(migrated,tonic),4)
assert.equal(consume(migrated,tonic),true);assert.equal(count(migrated,tonic),3)
assert.equal(consume(migrated,tonic,3),true);assert.ok(!(tonic in migrated.inventory));assert.equal(consume(migrated,tonic),false)
assert.ok(!migrated.inventory['Daffa’s Letter'])
const {Sanctuary,lightPath,lightStops,linkedTurn,scrambledMirrors}=await import('../dist/sanctuary.js')
const ss=fresh();ss.scene='sequence';const sounds=[],sg={s:ss,level:scenes.sequence,fx:k=>sounds.push(k),persist(){},flag(k){ss.flags[k]=true},cine:{begin(){}}}
const stones=new Sanctuary(sg)
stones.press('rain');stones.press('rain');assert.deepEqual(ss.seedTrial,['rain']);stones.press('seed');assert.equal(stones.failure,0);assert.ok(!sounds.includes('seed-fail'))
stones.press('sun');assert.ok(stones.failure>0);assert.ok(!ss.flags.sequence);stones.tick(1)
for(const stone of ['seed','rain','sun'])stones.press(stone)
assert.ok(ss.flags.sequence);stones.tick(.6);assert.ok(stones.gate>0&&stones.gate<1);stones.tick(1);assert.equal(stones.gate,1)
function solveMirrors(initial){
 const queue=[[initial,[]]],seen=new Set([initial.join('')])
 for(const [stops,moves] of queue){
  if(lightPath(scenes.light,stops.map(value=>({value}))).reached)return moves
  for(let i=0;i<4;i++){
   const next=linkedTurn(stops,i),key=next.join('')
   if(!seen.has(key)){seen.add(key);queue.push([next,[...moves,i]])}
  }
 }
}
assert.notDeepEqual(linkedTurn(linkedTurn(lightStops,0),1),linkedTurn(linkedTurn(lightStops,1),0))
const opticalSolutions=[]
for(let n=0;n<256;n++){
 const stops=[0,2,4,6].map(shift=>(n>>shift)&3)
 if(lightPath(scenes.light,stops.map(value=>({value}))).reached)opticalSolutions.push(stops)
}
assert.deepEqual(opticalSolutions,[lightStops])
const tested=new Set()
for(let n=0;n<256;n++){
 const initial=scrambledMirrors(()=>n/256),key=initial.join('')
 if(tested.has(key))continue
 tested.add(key)
 const moves=solveMirrors(initial)
 assert.ok(moves?.length>=5)
 ss.scene='light';ss.flags={};ss.mirrorStart=initial;ss.mirrors=initial.slice();sg.level=scenes.light
 const mirrors=new Sanctuary(sg)
 mirrors.turn(moves[0]);mirrors.tick(.16)
 assert.notDeepEqual(ss.mirrors,initial)
 assert.notDeepEqual(mirrors.turns.map(t=>t.value),ss.mirrors)
 mirrors.reset()
 assert.deepEqual(ss.mirrors,initial)
 assert.deepEqual(mirrors.turns.map(t=>t.value),initial)
 for(const [step,index] of moves.entries()){
  mirrors.turn(index);mirrors.tick(.36)
  assert.equal(!!ss.flags.light,step===moves.length-1)
 }
 assert.equal(lightPath(sg.level,mirrors.turns).ray.length,6)
}
assert.equal(tested.size,29)
const legacyLight=restore({version:3,scene:'light',flags:{light:true},mirrors:[2,1,1]})
assert.deepEqual(new Sanctuary({s:legacyLight}).turns.map(t=>t.value),lightStops)
for(const kind of ['wolf','wisp']){
 const s=fresh(),level=scenes.trail,p=new Player(540,level.ground),e=spawnEnemies(level,{...s,scene:'trail'}).find(e=>e.kind===kind)
 e.x=550;e.timer=0;const states=new Set(),g={p,s,level,fx,time:0,enemies:[e],damage(){},impact(){},persist(){},notify(){}}
 for(let n=0;n<570;n++){g.time+=step;updateEnemies(step,g);states.add(e.state)}
 for(const expected of kind==='wolf'?['backhop','charge','strike']:['glide','hover','strike'])assert.ok(states.has(expected),kind+' '+expected)
}
console.log('PASS legacy save migration, consumable stacks, deferred three-stone evaluation, animated mirrors and gates, wolf countercharges and butterfly hover windows')

const air=new Player(20,200),airSave=fresh();air.onGround=false;air.command('ShiftLeft',airSave,fx,true);assert.equal(air.action,'')
air.onGround=true;air.command('ShiftLeft',airSave,fx,true);assert.equal(air.dashCooldown,2)
air.action='';air.command('KeyK',airSave,fx,true);assert.equal(air.action,'')
air.command('KeyJ',airSave,fx,true);assert.equal(air.attackCooldown,.35);air.action='';air.command('KeyJ',airSave,fx,true);assert.equal(air.action,'')
const {terrain}=await import('../dist/movement.js');assert.deepEqual([1080,1106,1120,1235,1376,1390,1410].map(x=>terrain(scenes.village,x)),[305,301,297,297,297,301,305])
console.log('PASS grounded dash, exact cooldown starts, removed heavy input, bridge terrain')

const ration=fresh();assert.equal(count(ration,tonic),0)
item(ration,tonic,2);consume(ration,tonic);item(ration,tonic,9);assert.equal(ration.tonicsFound,5)
const continued=restore(JSON.parse(JSON.stringify(ration)));consume(continued,tonic,4);assert.equal(item(continued,tonic),0)
const storm=spawnBoss(),runner=new Player(360,scenes.arena.ground)
Object.assign(storm,{hp:730,state:'approach',timer:0,turn:3,x:400,blocked:true})
const arenaGame={boss:storm,p:runner,level:scenes.arena,fx,damage(){},impact(){}}
let rainFrames=0,retreat=false,stomped=false,maxRocks=0
for(let i=0;i<650;i++){
 updateBoss(step,arenaGame)
 if(storm.state==='retreat')retreat=true
 if(storm.state==='rain'){assert.equal(storm.x,scenes.arena.width-48);rainFrames++;maxRocks=Math.max(maxRocks,storm.splinters.length);stomped||=arenaGame.shake>=.6}
}
assert.ok(retreat&&stomped&&maxRocks>=6&&Math.abs(rainFrames-300)<3)
console.log('PASS finite chapter supplies, save persistence, far-right stomp and five-second moving rockfall')

const rapid=new Player(100,279),duelist=fresh()
rapid.command('KeyJ',duelist,fx,true)
for(let i=0;i<20;i++)rapid.update(step,new Set(),duelist,scenes.meadow,fx)
rapid.command('KeyJ',duelist,fx,true);assert.equal(duelist.stamina>90,true)
rapid.update(step,new Set(),duelist,scenes.meadow,fx);rapid.command('KeyJ',duelist,fx,true)
assert.equal(rapid.actionTime,0);assert.equal(rapid.attackCooldown,.35)
const {receiveGuardianTonics,guardianRetryState}=await import('../dist/progression.js')
for(const carried of [0,3,5]){
 const s=fresh();item(s,tonic,carried);receiveGuardianTonics(s)
 assert.equal(count(s,tonic),carried+3);consume(s,tonic,2)
 const resumed=restore(JSON.parse(JSON.stringify(s)));receiveGuardianTonics(resumed)
 assert.equal(count(resumed,tonic),carried+1)
 const retry=guardianRetryState(resumed);assert.equal(count(retry,tonic),carried+1)
 assert.equal(count(guardianRetryState(retry),tonic),carried+1)
}
console.log('PASS consecutive 0.35-second attacks and Guardian gift, save and retry with 0, 3 or 5 carried tonics')

const oldArena=fresh();oldArena.scene='arena';oldArena.inventory[tonic]=7;oldArena.guardianTonicStock=8
const updatedSave=restore(oldArena);assert.equal(count(updatedSave,tonic),5)
receiveGuardianTonics(updatedSave);assert.equal(count(updatedSave,tonic),5);assert.equal(count(restore(updatedSave),tonic),5)

for(const [held,bonus] of [[0,3],[1,3],[2,2],[3,1],[4,0],[6,0]]){
 const s=fresh();s.inventory[tonic]=held;assert.equal(guardianRetryState(s).respawnGift,bonus)
}
