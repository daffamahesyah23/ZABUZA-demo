// Chapter III puzzle rules, shared by the boards and by tests/capital-rules.mjs (CHAPTER_III.md §5).
// 1. Spring Pools (Sendang): three pools hold 8, 5 and 3 measures; the source starts full. A channel pours from one pool
//    into another until the first is empty or the second is full. Bring the source pool down to its carved mark.
export const SPRING={caps:[8,5,3],start:[8,0,0],mark:4}
export function pour(v,from,to,caps=SPRING.caps){
 if(from===to||!v[from]||v[to]>=caps[to])return null
 const n=Math.min(v[from],caps[to]-v[to]),out=v.slice();out[from]-=n;out[to]+=n;return out
}
export const springSolved=v=>v[0]===SPRING.mark
// Breadth-first over every reachable state: the shortest pour sequence, and how many states there are.
export function springSearch(){
 const key=v=>v.join(),seen=new Map([[key(SPRING.start),null]]),queue=[SPRING.start];let goal=null
 while(queue.length){const v=queue.shift();if(!goal&&springSolved(v))goal=v
  for(let a=0;a<3;a++)for(let b=0;b<3;b++){const w=pour(v,a,b);if(w&&!seen.has(key(w))){seen.set(key(w),[key(v),a,b]);queue.push(w)}}}
 const path=[];for(let k=goal&&key(goal);k&&seen.get(k);k=seen.get(k)[0])path.unshift(seen.get(k).slice(1))
 return {states:seen.size,path,goal}
}
