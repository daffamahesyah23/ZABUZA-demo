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
// 2. Grain Yard (Puspakencana Gate): carts stand on a 6×6 yard and roll only along their shafts. Slide them until
//    Pak Tarno's cart (index 0, on the gate row) rolls out of the yard's east side to the inner gate.
export const YARD={size:6,row:2,carts:[[2,1,2,1],[2,0,2,0],[0,2,2,0],[5,3,2,1],[4,0,3,1],[3,1,2,1],[1,4,2,1],[4,5,2,0],[2,3,2,0],[5,1,2,1],[4,3,2,1],[2,4,2,0]].map(([r,c,len,h])=>({r,c,len,h:!!h}))}
export const cells=(c,k=0)=>c.h?[c.r,c.c+k]:[c.r+k,c.c]
export function yardGrid(carts,size=YARD.size){const g=Array(size*size).fill(-1)
 carts.forEach((c,i)=>{for(let k=0;k<c.len;k++){const [r,cc]=cells(c,k);g[r*size+cc]=i}});return g}
// How far cart i can roll back (negative) and forward (positive).
export function reach(carts,i,size=YARD.size){const g=yardGrid(carts,size),c=carts[i],at=c.h?c.c:c.r,free=p=>g[c.h?c.r*size+p:p*size+c.c]===-1
 let lo=0,hi=0;while(at+lo-1>=0&&free(at+lo-1))lo--;while(at+c.len+hi<size&&free(at+c.len+hi))hi++;return [lo,hi]}
export function slide(carts,i,d){const [lo,hi]=reach(carts,i);if(!d||d<lo||d>hi)return null
 return carts.map((c,j)=>j!==i?c:c.h?{...c,c:c.c+d}:{...c,r:c.r+d})}
export const yardSolved=(carts,size=YARD.size)=>carts[0].c+carts[0].len===size
// Breadth-first, one move being one cart rolled any distance: the fewest moves and how many yard states there are.
export function yardSearch(start=YARD.carts){
 const key=cs=>cs.map(c=>c.h?c.c:c.r).join(),seen=new Map([[key(start),null]]);let q=[start],goal=null
 while(q.length&&!goal){const next=[];for(const cs of q){if(yardSolved(cs)){goal=cs;break}
  cs.forEach((_,i)=>{const [lo,hi]=reach(cs,i);for(let d=lo;d<=hi;d++){if(!d)continue;const n=slide(cs,i,d),k=key(n);if(!seen.has(k)){seen.set(k,[key(cs),i,d]);next.push(n)}}})}q=next}
 const path=[];for(let k=goal&&key(goal);k&&seen.get(k);k=seen.get(k)[0])path.unshift(seen.get(k).slice(1))
 return {states:seen.size,path,goal}
}
// 3. (The Register Catalogue was removed in the 2026-12-09 revision: the archive's records are found on its shelves.)
// 4. Erased Ink (Royal Archive), the sunbeam desk (simplified in the 2026-12-09 revision). The west window's shutter
//    sets the sun's angle: steep, slanted or low. The beam falls on the desk's rows 0–5: steep light pools over rows
//    0–2, slanted light over rows 2–3, and low light rakes in as one thin streak along row 4. The Engine blueprint
//    slides up and down (top row 0–3) and covers three rows; the scraped name runs along its bottom row. Scratches read
//    only in raking light along their own line; light falling flat on the sheet only glares.
export const INK={angles:['steep','slanted','low'],rows:6,sheets:4,span:3,beam:{steep:[0,1,2],slanted:[2,3],low:[4]},start:{angle:0,sheet:0}}
export const inkName=(sheet,K=INK)=>sheet+K.span-1
export const onPage=(row,sheet,K=INK)=>row>=sheet&&row<sheet+K.span
// what the light does to the sheet: 'name' (it reads), 'rake' (low light across the drawing, not the name),
// 'glare' (flat light on the paper) or 'dark' (the beam misses the sheet)
export function inkLight(angle,sheet,K=INK){const a=K.angles[angle],lit=K.beam[a].filter(r=>onPage(r,sheet,K))
 if(!lit.length)return {lit,end:'dark'}
 if(a!=='low')return {lit,end:'glare'}
 return {lit,end:lit.includes(inkName(sheet,K))?'name':'rake'}}
export const inkSolved=(angle,sheet,K=INK)=>inkLight(angle,sheet,K).end==='name'
export function inkSearch(K=INK){const solutions=[]
 for(let angle=0;angle<K.angles.length;angle++)for(let sheet=0;sheet<K.sheets;sheet++)if(inkSolved(angle,sheet,K))solutions.push({angle,sheet})
 return {configs:K.angles.length*K.sheets,solutions}}
// 5. The Second Seal (the Engine's heart): Empu Sangga's test of truth. Four questions carved round the seal, six
//    things they have seen. Each question takes one; the seal opens only on the true answer to all four.
export const SEAL={questions:['maker','carries','lives','struck'],cards:['portraits','survey','blueprint','dial','receiver','givers'],
 answers:{maker:'blueprint',carries:'receiver',lives:'portraits',struck:'givers'}}
export const sealRight=(placed,K=SEAL)=>K.questions.map((q,i)=>placed[i]===K.answers[q])
export const sealSolved=(placed,K=SEAL)=>sealRight(placed,K).every(Boolean)
export function sealSearch(K=SEAL){let placements=0,solved=0
 const rec=(i,used,placed)=>{if(i===K.questions.length){placements++;if(sealSolved(placed,K))solved++;return}
  for(const c of K.cards)if(!used.has(c)){used.add(c);placed.push(c);rec(i+1,used,placed);placed.pop();used.delete(c)}}
 rec(0,new Set(),[]);return {placements,solved}}
