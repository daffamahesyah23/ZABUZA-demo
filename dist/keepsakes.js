import {item} from './progression.js'
// Optional, resumable village crafts and sanctuary studies. Each has a different
// physical rule. Progress lives beside the main quest so leaving a table is safe.
const cloth=[
 [0,1,0,1,0],[1,1,1,1,1],[0,1,1,1,0],[0,0,1,0,0],[0,1,1,1,0]
]
const groups=row=>row.join('').split('0').filter(Boolean).map(s=>s.length).join(' ')||'0'
const cap=[8,5,3], bowls=['Spring','Basin','Cup']
const key=(action,label,attrs='')=>'<button data-act="study-'+action+'" '+attrs+'>'+label+'</button>'
const studies={
 loom:{title:"Rani’s river loom",intro:"Weave the reed flower. The numbers count each unbroken run of gold stitches in a row or column. Leave a gap between runs.",reward:"Rivercloth Ribbon",finish:"Rani winds the finished ribbon around Najwa’s wrist. “The river bends a hundred times and still gets home.”"},
 tablet:{title:"The cartographer’s seal",intro:"Slide a tile beside the empty space. Restore the three rows of the old seal, from I to VIII, with the empty corner last.",reward:"Cartographer’s Rubbing",finish:"The seal prints a line of tiny islands. Edrin wraps the rubbing in oilcloth. “If you ever find the coast, see if they’re still there.”"},
 basin:{title:"The equal offering",intro:"Divide the spring water equally between the two largest vessels. Choose a source, then a vessel to fill. Water flows until one empties or the other fills.",reward:"Pilgrim’s Bead",finish:"Four measures on either side. A single stone bead rolls into the offering tray. Neither vessel has lost a drop."}
}
export const studyTitles={loom:'Rivercloth Ribbon',tablet:'Cartographer’s Rubbing',basin:'Pilgrim’s Bead'}
export function openStudy(g,id){
 const def=studies[id];if(!def)return
 const s=g.s;s.studies??={};s.studies[id]??={cells:id==='loom'?Array(25).fill(0):id==='tablet'?[4,1,3,7,0,5,8,2,6]:[8,0,0],moves:0}
 const a=s.studies[id],u=g.ui;u.study=id;u.screen='study';g.keys.clear()
 const center=document.getElementById('center');center.className='study';center.hidden=false;document.getElementById('prompt').hidden=true
 let body=''
 if(s.flags['study_'+id])body='<p>'+def.finish+'</p><p class="studyReward">Acquired · '+def.reward+'</p>'
 else{
  if(id==='loom'){
   body='<div class="weave"><span></span>'+cloth[0].map((_,i)=>'<span>'+groups(cloth.map(row=>row[i])).replaceAll(' ','<br>')+'</span>').join('')
   for(let r=0;r<5;r++){body+='<span>'+groups(cloth[r])+'</span>';for(let c=0;c<5;c++){const i=5*r+c;body+=key(i,a.cells[i]?'✦':'·','class="'+(a.cells[i]?'woven':'thread')+'" aria-label="Row '+(r+1)+' column '+(c+1)+'" aria-pressed="'+!!a.cells[i]+'"')}}
   body+='</div>'
  }else if(id==='tablet'){
   const roman=['','I','II','III','IV','V','VI','VII','VIII']
   body='<div class="sealBed"><div class="tiles">'+a.cells.map((n,i)=>{
    if(!n)return '<span class="sealVoid" aria-hidden="true"></span>'
    const col=(n-1)%3,row=Math.floor((n-1)/3)
    return key(i,'<span>'+roman[n]+'</span>','class="tile" data-number="'+n+'" style="background-position:'+col*50+'% '+row*50+'%" aria-label="Tile '+roman[n]+'"')
   }).join('')+'</div></div>'

  }else{
   body='<div class="vessels">'+a.cells.map((n,i)=>key(i,'<span class="water"><i style="height:'+100*n/cap[i]+'%"></i></span><strong>'+bowls[i]+'</strong><span>'+n+' / '+cap[i]+'</span>','aria-pressed="'+(u.source===i)+'"')).join('')+'</div>'
  }
  body='<p>'+def.intro+'</p>'+body+'<p class="studyHint">'+(u.studyHint||'')+'</p>'
 }
 center.innerHTML='<div class="panel studyPanel" role="dialog" aria-label="'+def.title+'"><p class="eyebrow">Field journal · Optional study</p><h2>'+def.title+'</h2>'+body+key('leave','Return to Journey','class="back"')+'</div>'
}
export function studyMove(g,act){
 const u=g.ui,id=u.study,s=g.s,a=s.studies[id],cells=a.cells;u.studyHint=''
 if(act==='leave'){u.source=null;u.study=null;u.close();g.persist();return}
 const i=Number(act);if(!Number.isInteger(i)||i<0||i>=cells.length||s.flags['study_'+id])return
 let won=false
 if(id==='loom'){cells[i]=1-cells[i];won=cloth.every((row,r)=>groups(row)===groups(cells.slice(r*5,r*5+5)))&&cloth[0].every((_,c)=>groups(cloth.map(row=>row[c]))===groups(cloth.map((row,r)=>cells[r*5+c])))}
 if(id==='tablet'){
  const hole=cells.indexOf(0)
  if(Math.abs(i%3-hole%3)+Math.abs(Math.floor(i/3)-Math.floor(hole/3))!==1){
   document.querySelector('.studyHint').textContent='Only a tile touching the empty space can slide.';return
  }
  if(u.sliding)return
  const tile=document.querySelector('[data-act="study-'+i+'"]'),bed=tile.parentElement,slot=bed.children[hole]
  const dx=slot.offsetLeft-tile.offsetLeft,dy=slot.offsetTop-tile.offsetTop
  const value=cells[i];[cells[i],cells[hole]]=[0,value];a.moves++
  won=cells.join(',')==='1,2,3,4,5,6,7,8,0'
  if(won){s.flags.study_tablet=true;item(s,studies.tablet.reward);s.exp+=20}
  g.persist();g.fx('seal-slide')
  u.sliding=true;tile.style.zIndex=2
  const motion=tile.animate([{transform:'translate(0,0)'},{transform:'translate('+dx+'px,'+dy+'px)'}],{duration:g.config.reduced?1:270,easing:'cubic-bezier(.24,.74,.35,1)',fill:'forwards'})
  motion.finished.then(()=>{u.sliding=false;if(u.screen!=='study'||u.study!==id||!tile.isConnected)return;if(won)g.fx('puzzle');openStudy(g,id);document.querySelector('[data-act="study-'+hole+'"]')?.focus({preventScroll:true})}).catch(()=>{u.sliding=false})
  return
 }
 if(id==='basin'){
  if(u.source==null){if(cells[i]){u.source=i;u.studyHint='Now choose the vessel to fill.'}else u.studyHint='This vessel is empty.'}
  else{const from=u.source;u.source=null;if(from!==i){const amount=Math.min(cells[from],cap[i]-cells[i]);cells[i]+=amount;cells[from]-=amount;if(!amount)u.studyHint='The receiving vessel is full.'}}
  won=cells[0]===4&&cells[1]===4
 }
 a.moves++
 if(won){s.flags['study_'+id]=true;item(s,studies[id].reward);s.exp+=20;g.fx('puzzle')}else g.fx('menu')
 g.persist();openStudy(g,id);document.querySelector('[data-act="study-'+i+'"]')?.focus({preventScroll:true})
}
