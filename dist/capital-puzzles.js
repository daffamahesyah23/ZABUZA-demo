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
// 3. Register Catalogue (Royal Archive): every record is shelved LINE · CLASS · YEAR. The line is the dispatch line of
//    the village the record concerns (a place with no plate goes under its nearest village); the class is the record's
//    kind; the year is the realm's count, and this is the year 412. Three request slips; each names its record only by
//    what it is about, and the board's three wheels must be set to its shelf before the drawer is pulled.
export const CATALOGUE={now:412,
 lines:['6-D','7-A','7-B','7-C','8-A','8-B'],classes:['survey','works','designation','register'],years:[352,362,372,382,392,402,412],
 // what the dispatch dial in the Hall of Healing and the road have shown: which village is on which line
 villages:{arunika:'7-B',teluknaga:'7-B',sendang:'7-C'},nearest:{heartwood:'arunika'},rerouted:{'7-B':'7-C'},
 slips:[{place:'heartwood',class:'survey',ago:40},{takes:'7-B',class:'designation',ago:0},{sameLineAs:0,class:'register',after:{slip:0,years:20}}],
 start:[0,0,0]}
const lineOf=place=>CATALOGUE.villages[place]??CATALOGUE.villages[CATALOGUE.nearest[place]]
// The one shelf a slip's description leads to, worked out from the rules (not looked up).
export function shelfFor(i,K=CATALOGUE){const s=K.slips[i]
 const line=s.place?lineOf(s.place):s.takes?K.rerouted[s.takes]:shelfFor(s.sameLineAs,K).line
 const year=s.after?shelfFor(s.after.slip,K).year+s.after.years:K.now-s.ago
 return {line,class:s.class,year}}
// wheel indices [line, class, year] → shelf, and whether that shelf answers slip i
export const shelfAt=([a,b,c],K=CATALOGUE)=>({line:K.lines[a],class:K.classes[b],year:K.years[c]})
export const catalogueFits=(i,wheels,K=CATALOGUE)=>{const want=shelfFor(i,K),got=shelfAt(wheels,K);return [want.line===got.line,want.class===got.class,want.year===got.year]}
// 4. Erased Ink (Royal Archive): a desk of 8×5 squares. The reading lamp slides along the west rail (rows 0–4) and
//    shines east. Each lens stand turns between / and \ and bends the light a quarter turn. Ink and books stop it.
//    The scraped name runs along the foot of the blueprint (row 3, from column 5): it reads only in raking light that
//    comes in low from the west along that row. Light falling anywhere else on the page only glares off it.
export const INK={cols:8,rows:5,page:{x:5,y:0,w:3,h:4},name:{x:5,y:3},
 lenses:[[1,4],[4,3],[2,1],[1,2],[4,1],[2,4]],blocks:[[5,4],[0,4]],start:{lamp:0,turns:[0,0,1,0,0,1]}}
export const onPage=(x,y,K=INK)=>x>=K.page.x&&x<K.page.x+K.page.w&&y>=K.page.y&&y<K.page.y+K.page.h
// Follow the lamp's light square by square: the squares it crosses, and how it ends (name, glare, block, edge).
export function inkLight(lamp,turns,K=INK){let x=0,y=lamp,dx=1,dy=0;const path=[],seen=new Set()
 for(let n=0;n<80;n++){if(x<0||y<0||x>=K.cols||y>=K.rows)return {path,end:'edge'}
  const k=x+','+y+','+dx+','+dy;if(seen.has(k))return {path,end:'loop'};seen.add(k);path.push([x,y,dx,dy])
  if(onPage(x,y,K))return {path,end:x===K.name.x&&y===K.name.y&&dx===1&&dy===0?'name':'glare'}
  if(K.blocks.some(([bx,by])=>bx===x&&by===y))return {path,end:'block'}
  const i=K.lenses.findIndex(([lx,ly])=>lx===x&&ly===y);if(i>=0)[dx,dy]=turns[i]?[dy,dx]:[-dy,-dx]
  x+=dx;y+=dy}
 return {path,end:'loop'}}
export const inkSolved=(lamp,turns,K=INK)=>inkLight(lamp,turns,K).end==='name'
// Every lamp position and every lens setting: the settings that read the name, and the distinct routes they take.
export function inkSearch(K=INK){const n=K.lenses.length,solutions=[],routes=new Set()
 for(let lamp=0;lamp<K.rows;lamp++)for(let m=0;m<1<<n;m++){const turns=[...Array(n)].map((_,i)=>m>>i&1)
  if(inkSolved(lamp,turns,K)){solutions.push({lamp,turns});routes.add(JSON.stringify(inkLight(lamp,turns,K).path))}}
 return {configs:K.rows<<n,solutions,routes:routes.size}}
// 5. Threads of the Flow (the Engine's Hall of Threads): the great loom's channels, 7×5 squares. Four valves on the
//    city side, each to be joined to its receiving line by one thread through neighbouring squares. Threads cannot
//    share a square, and the Engine runs only when every square carries a thread. Cells are numbered row by row.
//    Pairs: the Crown → 7-C, the Hall of Healing → 8-A, the court mages → 6-D, the Upper City → 8-B.
export const THREADS={cols:7,rows:5,pairs:[[0,26],[8,33],[15,12],[22,19]]}
export const threadNear=(a,b,K=THREADS)=>Math.abs(a%K.cols-b%K.cols)+Math.abs(Math.floor(a/K.cols)-Math.floor(b/K.cols))===1
export const threadLinked=(path,k,K=THREADS)=>{const [a,b]=K.pairs[k];return path.length>1&&((path[0]===a&&path[path.length-1]===b)||(path[0]===b&&path[path.length-1]===a))&&path.every((v,i)=>!i||threadNear(path[i-1],v,K))}
export function threadsSolved(paths,K=THREADS){const seen=new Set()
 for(let k=0;k<K.pairs.length;k++){if(!threadLinked(paths[k]||[],k,K))return false;for(const v of paths[k]){if(seen.has(v))return false;seen.add(v)}}
 return seen.size===K.cols*K.rows}
// Every way of laying the threads that fills the loom (paths may touch themselves): the count, up to `limit`.
export function threadsSearch(K=THREADS,limit=3){const N=K.cols*K.rows,own=new Array(N).fill(-1),P=K.pairs.length,paths=K.pairs.map(p=>[p[0]]);let count=0,first=null
 K.pairs.forEach(([a,b],k)=>{own[a]=k;own[b]=k})
 const nb=i=>{const x=i%K.cols,o=[];if(x>0)o.push(i-1);if(x<K.cols-1)o.push(i+1);if(i>=K.cols)o.push(i-K.cols);if(i<N-K.cols)o.push(i+K.cols);return o}
 const rec=k=>{if(count>=limit)return;if(k===P){if(own.every(v=>v>=0)){count++;first=first||paths.map(p=>p.slice())}return}
  const h=paths[k][paths[k].length-1],end=K.pairs[k][1]
  for(const j of nb(h)){if(j===end){paths[k].push(j);rec(k+1);paths[k].pop();continue}
   if(own[j]!==-1)continue;own[j]=k;paths[k].push(j);rec(k);paths[k].pop();own[j]=-1}}
 rec(0);return {count,solution:first}}
// 6. The Second Seal (the Engine's heart): Empu Sangga's test of truth. Four questions carved round the seal, six
//    things they have seen. Each question takes one; the seal opens only on the true answer to all four.
export const SEAL={questions:['maker','carries','lives','struck'],cards:['portraits','survey','blueprint','dial','receiver','givers'],
 answers:{maker:'blueprint',carries:'receiver',lives:'portraits',struck:'givers'}}
export const sealRight=(placed,K=SEAL)=>K.questions.map((q,i)=>placed[i]===K.answers[q])
export const sealSolved=(placed,K=SEAL)=>sealRight(placed,K).every(Boolean)
export function sealSearch(K=SEAL){let placements=0,solved=0
 const rec=(i,used,placed)=>{if(i===K.questions.length){placements++;if(sealSolved(placed,K))solved++;return}
  for(const c of K.cards)if(!used.has(c)){used.add(c);placed.push(c);rec(i+1,used,placed);placed.pop();used.delete(c)}}
 rec(0,new Set(),[]);return {placements,solved}}
