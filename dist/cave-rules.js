// Everwold caves: three gates per cave, one true gate each (CHAPTER_II_REVISION.md §11).
// The pattern is drawn once per save and kept in `s.cave`; every clue is derived from it.
export const SIGNS=['sun','moon','leaf','water','flame','stone']
export const SIGN_NAMES={sun:['sun','matahari'],moon:['moon','bulan'],leaf:['leaf','daun'],water:['water','air'],flame:['flame','api'],stone:['stone','batu']}
export const SIDES=[['left','kiri'],['middle','tengah'],['right','kanan']]
export const CAVES=['cave1','cave2','cave3']
// Gate centres (left, middle, right) and the carved tablet in each cave.
export const GATES={cave1:[540,690,840],cave2:[430,640,850],cave3:[520,700,880]}
export const TABLETS={cave1:250,cave2:240,cave3:330}
export function makeCave(rand=Math.random){
 const int=n=>Math.floor(rand()*n),shuffle=list=>{const a=list.slice();for(let i=a.length-1;i>0;i--){const j=int(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 const pattern=[int(3),int(3),int(3)],twice=int(6)
 // Cave I and Cave II both carry `twice` over a false gate, and share no other false sign, so Cave III has one answer.
 const place=(truth,trueSign,falseSigns)=>{const signs=[0,0,0],wrong=shuffle([0,1,2].filter(i=>i!==truth));signs[truth]=trueSign;signs[wrong[0]]=falseSigns[0];signs[wrong[1]]=falseSigns[1];return signs}
 const a=shuffle([0,1,2,3,4,5].filter(k=>k!==twice))
 const first=place(pattern[0],a[0],shuffle([twice,a[1]]))
 const b=shuffle([0,1,2,3,4,5].filter(k=>k!==twice&&k!==a[1]))
 const second=place(pattern[1],b[0],shuffle([twice,b[1]]))
 const c=shuffle([0,1,2,3,4,5].filter(k=>k!==twice))
 const third=place(pattern[2],twice,[c[0],c[1]])
 // Cave I: lit lanterns count along a carved row of the three signs.
 const lamps=1+int(3),row=Array(3),rest=shuffle(first.filter((_,i)=>i!==pattern[0]))
 row[lamps-1]=first[pattern[0]];for(let i=0,k=0;i<3;i++)if(row[i]===undefined)row[i]=rest[k++]
 // Cave II: every root bows toward the true gate; the root above it hangs straight.
 const roots=[0,1,2].map(i=>Math.sign(pattern[1]-i))
 return {pattern,signs:[first,second,third].map(list=>list.map(k=>SIGNS[k])),lamps,row:row.map(k=>SIGNS[k]),roots,mistakes:0,helped:false,guide:false,ambush:null,battles:0}
}
// What a careful player can work out from each cave's clues alone.
export function solve(cave){
 const one=cave.signs[0].indexOf(cave.row[cave.lamps-1])
 const two=cave.roots.indexOf(0)
 const falseIn=k=>cave.signs[k].filter((_,i)=>i!==[one,two][k])
 const refused=cave.signs[2].map(sign=>falseIn(0).includes(sign)&&falseIn(1).includes(sign))
 return [one,two,refused.indexOf(true)+(refused.filter(Boolean).length===1?0:-99)]
}
