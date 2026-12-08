import {basicAttackCooldown} from './movement.js'
import {scenes,route,chapters,objective} from './story.js'
import {activeSlot,selectSlot,load,setSettings,count,tonic} from './progression.js'
export const $=id=>document.getElementById(id)
const audioIcon='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M15 8c3 2 3 6 0 8m3-11c5 4 5 10 0 14"/></svg>'
const muteIcon='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3zM16 9l5 6m0-6-5 6"/></svg>'
const fullIcon='<svg viewBox="0 0 24 24"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/></svg>'
const btn=(act,label,more='')=>'<button data-act="'+act+'" '+more+'>'+label+'</button>'
const descriptions={'Three-Seal Inscription':'A copy of the throne inscription. Three seals in Elaris conceal Zabuza. The first lies in an ancient forest.','Daffa’s Letter':'A folded note inviting Najwa to the old tree.','Field tonic':'Restores up to 35 health.','Rivercloth Ribbon':'A reed flower in gold thread, woven at Rani’s loom.','Cartographer’s Rubbing':'An inked impression of the old coast.','Pilgrim’s Bead':'A small stone worn smooth by pilgrims’ hands.','Village Blade':'A short blade carried east from Teluknaga.','Ancient Iron Sword':'Forged before the sanctuary fell silent. Raises sword damage.','Sanctuary Fragment':'The broken tablet shows the hilt of Zabuza.','Ancient Map':'A faded trail leads toward the first seal.','River Shell':'A blue shell from the bridge. Suri might like it.','Silverleaf':'Cool leaves that soothe the Ashening.','Pressed Wildflower':'A golden flower from the aqueduct trail.','Woven Bookmark':'A keepsake, folded from river grass.'}
export class UI{
 constructor(g){this.g=g;this.screen='';this.origin='';this.selected=0
  for(const canvas of document.querySelectorAll('#abilities canvas')){
   const c=canvas.getContext('2d');c.fillStyle='#e9d6a4'
   if(canvas.dataset.icon==='blade'){c.save();c.translate(14,14);c.rotate(.65);c.fillRect(-2,-12,4,17);c.fillStyle='#b49a60';c.fillRect(-7,4,14,3);c.fillRect(-2,7,4,5);c.restore()}
   else if(canvas.dataset.icon==='tonic'){c.fillStyle='#977955';c.fillRect(10,2,8,4);c.fillStyle='#d5dfc2';c.fillRect(10,6,8,4);c.fillRect(6,10,16,14);c.fillStyle='#995953';c.fillRect(8,15,12,7);c.fillStyle='#f5e6c1';c.fillRect(8,11,2,6)}
   else if(canvas.dataset.icon==='rush'){c.fillStyle='#e8a84a';for(let j=0;j<3;j++)c.fillRect(2+j*2,9+j*4,9-j*2,2);c.fillStyle='#e9d6a4';c.fillRect(11,13,14,3);c.fillStyle='#fff1c8';c.fillRect(22,12,3,5);c.fillStyle='#ffd98a';for(let a=0;a<=12;a++){const t=Math.PI+a/12*Math.PI;c.fillRect(Math.round(14+Math.cos(t)*11),Math.round(24+Math.sin(t)*7),2,1)}}
   else{for(let j=0;j<3;j++){c.fillRect(2,7+j*6,10-j*2,2)}c.beginPath();c.moveTo(13,3);c.lineTo(25,14);c.lineTo(13,25);c.lineTo(18,14);c.closePath();c.fill()}
  }
  $('slotChoice').onclick=()=>this.open('slots');
  $('pouch').onclick=()=>this.open('inventory');$('qte').onclick=()=>{g.unlock();g.respond('tap')}
  $('fullscreen').innerHTML=fullIcon;this.audioIcon()
  $('mute').onclick=()=>{g.unlock();g.config.mute=!g.config.mute;this.applied()}
  $('fullscreen').onclick=()=>this.fullscreen();$('pauseBtn').onclick=()=>this.open('pause')
  document.addEventListener('fullscreenchange',()=>{$('fullscreen').setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Enter fullscreen')})
  $('titleActions').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)this.act(b.dataset.act)}
  for(const b of $('titleActions').querySelectorAll('button'))b.onpointerenter=()=>{if(!b.disabled){this.select([...$('titleActions').children].indexOf(b));g.fx('menu')}}
  $('center').onclick=e=>{const b=e.target.closest('button');if(b?.dataset.act)this.act(b.dataset.act)}
  $('center').oninput=e=>{const key=e.target.dataset.setting;if(!key)return;g.config[key]=e.target.type==='checkbox'?e.target.checked:Number(e.target.value)/100;this.applied();if(e.target.nextElementSibling?.tagName==='OUTPUT')e.target.nextElementSibling.value=Math.round(g.config[key]*100)+'%'}
  $('caption').onclick=()=>g.cine.advance();$('prompt').onclick=()=>g.interact()
 }
 applied(){setSettings(this.g.config);this.g.mix();this.audioIcon()}
 audioIcon(){const b=$('mute');b.innerHTML=this.g.config.mute?muteIcon:audioIcon;const label=this.g.config.mute?'Unmute audio':'Mute audio';b.setAttribute('aria-label',label);b.title=label}
 async fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await $('game').requestFullscreen()}catch{this.g.notify('Fullscreen is unavailable in this browser view.')}}
 showLocation(){
  this.locationAnimation?.cancel()
  const banner=$('sceneBanner'),label=$('location'),game=$('game')
  banner.textContent=label.textContent;banner.hidden=false;game.classList.add('announcing')
  const origin=banner.getBoundingClientRect(),destination=label.getBoundingClientRect()
  const dx=destination.left-origin.left,dy=destination.top-origin.top
  const dock='translate('+dx+'px,'+dy+'px) scale('+Math.min(1,destination.height/origin.height)+')'
  const reduced=this.g.config.reduced||matchMedia('(prefers-reduced-motion:reduce)').matches
  const animation=banner.animate(reduced?[{opacity:1},{opacity:0}]:[
   {opacity:0,transform:'translateY(8px)',offset:0},
   {opacity:1,transform:'none',offset:.17},{opacity:1,transform:'none',offset:.63},
   {opacity:.95,transform:dock,offset:1}
  ],{duration:reduced?750:2200,easing:'ease-in-out',fill:'forwards'})
  this.locationAnimation=animation
  animation.onfinish=()=>{banner.hidden=true;game.classList.remove('announcing');animation.cancel();this.locationAnimation=null}
 }
 select(index){this.selected=index;[...$('titleActions').children].forEach((b,i)=>b.classList.toggle('selected',i===index))}
 menu(){this.close();$('slotChoice').textContent='Slot '+activeSlot()+' / 3';$('qte').hidden=true;$('pouch').hidden=true;$('game').classList.remove('play','cine');$('hud').hidden=true;$('touch').hidden=true;$('bossHud').hidden=true;$('prompt').hidden=true;$('caption').hidden=true;$('notice').classList.remove('show');$('curtain').style.opacity=0;$('titleActions').querySelector('[data-act=continue]').disabled=!load();this.select(0)}
 close(){this.screen='';$('center').className='';$('center').hidden=true;$('center').innerHTML='';this.g.keys.clear()}
 act(key){const g=this.g;g.unlock();if(!key.startsWith('study-'))g.fx('confirm')
  if(key==='new'){if(load())this.open('replace');else g.start(false)}
  else if(key.startsWith('slot-')){selectSlot(Number(key.slice(5)));this.menu()}
  else if(key==='language'){g.config.language=g.config.language==='id'?'en':'id';setSettings(g.config);g.language.refresh();this.open('settings')}
  else if(key==='begin')g.start(false)
  else if(key==='continue')g.start(true)
  else if(key==='back'){if(this.screen==='inventory'&&this.origin!=='pause')this.close();else if(['settings','credits','replace'].includes(this.screen)&&g.mode==='menu')this.close();else if(['settings','inventory','journal','controls'].includes(this.screen))this.open('pause');else this.close()}
  else if(key==='resume')this.close()
  else if(key==='menu'){g.toMenu()}
  else if(key==='retry')g.retry()
  else if(key==='fullscreen')this.fullscreen()
  else if(key.startsWith('equip-')){const name=key.slice(6);if(count(g.s,name)&&['Village Blade','Ancient Iron Sword'].includes(name)){g.s.equipped=name;g.persist()}this.open('inventory')}
  else if(key==='heal'){g.potion();this.open('inventory')}
  else if(key==='camp'){this.close();g.rewardCollected()}
  else this.open(key)
 }
 key(code){const g=this.g
  if(this.screen){
   if(['Escape','KeyI'].includes(code)&&!['ending','defeat','reward'].includes(this.screen)){this.act('back');return true}
   const buttons=[...$('center').querySelectorAll('button:not(:disabled),input')],idx=buttons.indexOf(document.activeElement)
   if(code==='ArrowDown'||code==='ArrowUp'){const k=code==='ArrowDown'?1:-1;buttons[(Math.max(-1,idx)+k+buttons.length)%buttons.length]?.focus();return true}
   if(code==='Enter'||code==='Space'){if(document.activeElement?.tagName==='INPUT')return false;(buttons.includes(document.activeElement)?document.activeElement:buttons[0])?.click();return true}
   return false
  }
  if(g.mode==='menu'){
   if(code==='ArrowDown'||code==='ArrowUp'){let i=this.selected;do{i=(i+(code==='ArrowDown'?1:3))%4}while($('titleActions').children[i].disabled);this.select(i);g.fx('menu');return true}
   if(code==='Enter'||code==='Space'){const active=document.activeElement;if(active?.matches('#menuFooter button,#titleActions button'))active.click();else $('titleActions').children[this.selected].click();return true}
  }
  return false
 }
 open(screen){
  const g=this.g,s=g.s;if(screen==='inventory'&&this.screen!=='inventory')this.origin=this.screen;this.screen=screen;$('center').className=screen;g.keys.clear();$('center').hidden=false;$('prompt').hidden=true
  if(screen==='ending'){$('center').innerHTML='<div class="completionTitle" role="status">CHAPTER 1 COMPLETED</div>';return}
  let title='',eyebrow='Zabuza · Chapter I',body='',back=true
  if(screen==='slots'){title=g.config.language==='id'?'Pilih slot simpan':'Choose save slot';body=[1,2,3].map(n=>{const data=load(n),place=data?(g.config.language==='id'?g.language.text(scenes[data.scene].name):scenes[data.scene].name):(g.config.language==='id'?'Kosong':'Empty');return btn('slot-'+n,'Slot '+n+' · '+place+(n===activeSlot()?' ✓':''))}).join('')}
  if(screen==='settings'){title='Settings';body=['music','ambience','sfx','dialogue'].map((k,i)=>'<label>'+['Music','Ambience','Sound effects','Dialogue sounds'][i]+'<input aria-label="'+k+'" data-setting="'+k+'" type="range" min="0" max="100" value="'+Math.round(g.config[k]*100)+'"><output>'+Math.round(g.config[k]*100)+'%</output></label>').join('')+
   ['instant','reduced','mute'].map((k,i)=>'<label>'+['Instant dialogue text','Reduced motion','Mute all audio'][i]+'<input type="checkbox" data-setting="'+k+'" '+(g.config[k]?'checked':'')+'></label>').join('')+btn('language',g.config.language==='id'?'Bahasa · Indonesia':'Language · English')+btn('fullscreen','Toggle Fullscreen')}
  if(screen==='credits'){title='Credits';body='<p>An original journey through Elaris, created from the ZABUZA chapter brief and Najwa and Daffa’s character references.</p><h3>Art & music</h3><p>Title logo and Najwa–Daffa illustration supplied by the creator. Illustrated landscapes, animated pixel sprites and eight original scores. The closing piano theme is <i>A Promise Beneath the Stars</i>.</p><h3>Typography</h3><p>Pixelify Sans, used under the SIL Open Font License.</p>'}
  if(screen==='credits'&&!globalThis.zabuzaAsset)body+='<p><a class="download" href="downloads/ZABUZA.zip" download>Download game &amp; project files</a></p>'
  if(screen==='replace'){title='Begin again?';body='<p>A new journey will replace the checkpoint in this slot.</p>'+btn('begin','Start New Journey');}
  if(screen==='pause'){title='Journey Paused';eyebrow=scenes[s.scene].name;body=[['resume','Resume Journey'],...(s.complete?[]:[['inventory','Inventory & Equipment'],['journal','Quest Journal'],['controls','Controls']]),['settings','Settings'],['menu','Save & Return to Menu']].map(([a,b])=>btn(a,b)).join('');back=false}
  if(screen==='controls'){title='Controls';body='<p>A / D or ← / → &nbsp; Move</p><p>Space &nbsp; Jump　 Shift &nbsp; Dodge</p><p>J &nbsp; Attack ('+basicAttackCooldown+' s)　 Shift &nbsp; Dash (2 s)</p><p>E &nbsp; Interact / advance dialogue</p><p>Q &nbsp; Drink potion　 I &nbsp; Inventory</p><p>Esc &nbsp; Pause　 R &nbsp; Quest journal</p>'}
  if(screen==='controls'&&s?.chapter>=2)body+='<p>L　Crescent Break</p>'
  if(screen==='inventory'){
   title='Inventory';eyebrow='Najwa’s satchel · '+s.exp+' EXP'
   body='<div class="bagList">'+Object.entries(s.inventory).map(([name,qty])=>{
    const weapon=['Ancient Iron Sword','Village Blade'].includes(name)
    let action=''
    if(weapon)action=s.equipped===name?'<span class="tiny">Equipped</span>':btn('equip-'+name,'Equip')
    if(name===tonic)action=btn('heal','Drink',s.hp>=100?'disabled':'')
    return '<div class="invRow"><div><strong>'+name+(name===tonic||qty>1?' × '+qty:'')+'</strong><p>'+(descriptions[name]||'')+'</p></div>'+action+'</div>'
   }).join('')+'</div>'
  }
  if(screen==='journal'&&s.chapter>=2){title='Quest Journal';eyebrow=s.chapter===3?'The Unwilting Crown':'The Forest That Remembers';body='<h3>'+g.level.name+'</h3><p>'+g.forest.goal()+'</p>'}
  if(screen==='journal'&&s.chapter===1){title='Quest Journal';eyebrow='The legend of Zabuza';const idx=['I','II','III','IV','V','VI','VII'].indexOf(scenes[s.scene].n);body='<h3>'+chapters[idx]+'</h3><p>◆ '+objective(s)+'</p><h3>Journey so far</h3><p>'+chapters.slice(0,idx+1).join(' · ')+'</p><h3>Field notes</h3><p>'+Object.keys(s.flags).filter(k=>['books','bridge','dried','ledger','stone','flowers','shellgift','inscription','muralclue','cache','oldmap','carving'].includes(k)).map(k=>({books:'Mother’s pressed fern',bridge:'A blue river shell',dried:'Unanswered letters',ledger:'An empty ledger',stone:'The road home',flowers:'A pressed wildflower',shellgift:'A gift for Suri',inscription:'The law of giving',muralclue:'The empty hand',cache:'The old satchel',oldmap:'The drowned road',carving:'A boat in the bark'}[k])).join(' · ').replace(/^$/,'Examine objects along the road to collect memories.')+'</p>'}

  if(screen==='defeat'){title='The Light Fades';eyebrow='Najwa has fallen';body='<p>Your journey resumes at the last checkpoint.</p>'+btn('retry','Retry Checkpoint')+btn('menu','Main Menu');back=false}
  if(screen==='reward'){title='Sanctuary Relics';eyebrow='The Hollow Guardian · Defeated';body='<p class="tiny">250 EXP gained</p><h3>Ancient Iron Sword</h3><p>An iron edge, still bright beneath centuries of dust.</p><h3>Ancient Map</h3><p>A path into the ancient forest, where the first of three seals waits.</p>'+btn('camp','Stow the relics');back=false}
  $('center').innerHTML='<div class="panel '+(screen==='inventory'?'wide':'')+'" role="dialog" aria-label="'+title+'"><p class="eyebrow">'+eyebrow+'</p><h2>'+title+'</h2>'+body+(back?btn('back','Back','class="back"'):'')+'</div>'
  if(document.activeElement instanceof HTMLElement)document.activeElement.blur()
 }
}
