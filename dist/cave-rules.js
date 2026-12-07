// Everwold caves: three gates per cave, one true gate each (CHAPTER_II_REVISION.md §11).
// The true gates are kept in `s.cave` so a reload resumes the same maze.
export const SIGNS=['sun','moon','leaf','water','flame','stone']
export const SIGN_NAMES={sun:['sun','matahari'],moon:['moon','bulan'],leaf:['leaf','daun'],water:['water','air'],flame:['flame','api'],stone:['stone','batu']}
export const SIDES=[['left','kiri'],['middle','tengah'],['right','kanan']]
export const CAVES=['cave1','cave2','cave3']
// Gate centres (left, middle, right) in each cave.
export const GATES={cave1:[540,690,840],cave2:[430,640,850],cave3:[520,700,880]}
// The caves carry no clue (the user's 2026-12-07 revision): the true gates are drawn at random, and drawn
// again after every wrong gate, so luck alone rarely gets through and Daffa's guide is what ends the maze.
const draw=(rand)=>[0,1,2].map(()=>Math.floor(rand()*3))
export function makeCave(rand=Math.random){
 const int=n=>Math.floor(rand()*n),shuffle=list=>{const a=list.slice();for(let i=a.length-1;i>0;i--){const j=int(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 // Each gate wears a carved sign; the signs are only the caves' look and say nothing about the way.
 const signs=CAVES.map(()=>shuffle([0,1,2,3,4,5]).slice(0,3).map(k=>SIGNS[k]))
 return {pattern:draw(rand),signs,mistakes:0,helped:false,guide:false,ambush:null,battles:0}
}
// A wrong gate: the count of mistakes never resets, and the true way moves.
export function mistake(cave,rand=Math.random){cave.mistakes++;cave.pattern=draw(rand);return cave}
// Walking into a cave draws its true gate afresh, so a cave is never the same twice; a reload keeps it.
export function arrive(cave,index,rand=Math.random){cave.pattern[index]=Math.floor(rand()*3);return cave}
// Daffa steps in once the total, not a streak, reaches this.
export const HELP_AFTER=10
