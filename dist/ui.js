import {studyMove,studyTitles} from './keepsakes.js'
import {scenes,route,chapters,objective} from './story.js'
import {load,setSettings} from './progression.js'
export const $=id=>document.getElementById(id)
const audioIcon='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M15 8c3 2 3 6 0 8m3-11c5 4 5 10 0 14"/></svg>'
const muteIcon='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3zM16 9l5 6m0-6-5 6"/></svg>'
const fullIcon='<svg viewBox="0 0 24 24"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/></svg>'
const btn=(act,label,more='')=>'<button data-act="'+act+'" '+more+'>'+label+'</button>'
const descriptions={'Village Blade':'A short blade carried east from Teluknaga.','Ancient Iron Sword':'Forged before the sanctuary fell silent. Raises sword damage.','Sanctuary Fragment':'The broken tablet shows the hilt of Zabuza.','Ancient Map':'A faded trail leads toward the first seal.','River Shell':'A blue shell from the bridge. Suri might like it.','Silverleaf':'Cool leaves that soothe the Ashening.','Pressed Wildflower':'A golden flower from the aqueduct trail.','Woven Bookmark':'A keepsake, folded from river grass.'}
export class UI{
 constructor(g){this.g=g;this.screen='';this.origin='';this.selected=0
  $('fullscreen').innerHTML=fullIcon;this.audioIcon()
  $('mute').onclick=()=>{g.unlock();g.config.mute=!g.config.mute;this.applied()}
  $('fullscreen').onclick=()=>this.fullscreen();$('pauseBtn').onclick=()=>this.open('pause')
  document.addEventListener('fullscreenchange',()=>{$('fullscreen').setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Enter fullscreen')})
  $('titleActions').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)this.act(b.dataset.act)}
  for(const b of $('titleActions').querySelectorAll('button'))b.onpointerenter=()=>{if(!b.disabled){this.select([...$('titleActions').children].indexOf(b));g.fx('menu')}}
  $('center').onclick=e=>{const b=e.target.closest('button');if(b)this.act(b.dataset.act)}
  $('center').oninput=e=>{const key=e.target.dataset.setting;if(!key)return;g.config[key]=e.target.type==='checkbox'?e.target.checked:Number(e.target.value)/100;this.applied();if(e.target.nextElementSibling?.tagName==='OUTPUT')e.target.nextElementSibling.value=Math.round(g.config[key]*100)+'%'}
  $('caption').onclick=()=>g.cine.advance();$('prompt').onclick=()=>g.interact()
 }
 applied(){setSettings(this.g.config);this.g.mix();this.audioIcon()}
 audioIcon(){const b=$('mute');b.innerHTML=this.g.config.mute?muteIcon:audioIcon;const label=this.g.config.mute?'Unmute audio':'Mute audio';b.setAttribute('aria-label',label);b.title=label}
 async fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await $('game').requestFullscreen()}catch{this.g.notify('Fullscreen is unavailable in this browser view.')}}
 select(index){this.selected=index;[...$('titleActions').children].forEach((b,i)=>b.classList.toggle('selected',i===index))}
 menu(){this.close();$('game').classList.remove('play','cine');$('hud').hidden=true;$('touch').hidden=true;$('bossHud').hidden=true;$('prompt').hidden=true;$('caption').hidden=true;$('notice').classList.remove('show');$('curtain').style.opacity=0;$('titleActions').querySelector('[data-act=continue]').disabled=!load();this.select(0)}
 close(){this.screen='';$('center').hidden=true;$('center').innerHTML='';this.g.keys.clear()}
 act(key){const g=this.g;g.unlock();g.fx('confirm')
  if(key.startsWith('study-')){studyMove(g,key.slice(6));return}
  if(key==='new'){if(load())this.open('replace');else g.start(false)}
  else if(key==='begin')g.start(false)
  else if(key==='continue')g.start(true)
  else if(key==='back'){if(['settings','credits','replace'].includes(this.screen)&&g.mode==='menu')this.close();else if(['settings','inventory','journal','controls'].includes(this.screen))this.open('pause');else this.close()}
  else if(key==='resume')this.close()
  else if(key==='menu'){g.toMenu()}
  else if(key==='retry')g.retry()
  else if(key==='fullscreen')this.fullscreen()
  else if(key==='equip'){g.s.equipped=g.s.equipped==='Village Blade'?'Ancient Iron Sword':'Village Blade';g.persist();this.open('inventory')}
  else if(key==='heal'){g.potion();this.open('inventory')}
  else if(key==='camp'){this.close();g.rewardCollected()}
  else this.open(key)
 }
 key(code){const g=this.g
  if(this.screen){
   if(this.screen==='study'&&code==='Escape'){studyMove(g,'leave');return true}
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
  const g=this.g,s=g.s;this.screen=screen;g.keys.clear();$('center').hidden=false;$('prompt').hidden=true
  if(screen==='ending'){$('center').innerHTML='<div class="chapterEnd"><p class="eyebrow">Chapter I complete</p><h2>Beyond the Horizon</h2><p><i>“And so, their journey began.”</i></p><p class="next">Next chapter<br>The Forest That Remembers</p>'+btn('menu','Return to Main Menu')+'</div>';return}
  let title='',eyebrow='Zabuza · Chapter I',body='',back=true
  if(screen==='settings'){title='Settings';body=['music','ambience','sfx','dialogue'].map((k,i)=>'<label>'+['Music','Ambience','Sound effects','Dialogue sounds'][i]+'<input aria-label="'+k+'" data-setting="'+k+'" type="range" min="0" max="100" value="'+Math.round(g.config[k]*100)+'"><output>'+Math.round(g.config[k]*100)+'%</output></label>').join('')+
   ['instant','reduced','mute'].map((k,i)=>'<label>'+['Instant dialogue text','Reduced motion','Mute all audio'][i]+'<input type="checkbox" data-setting="'+k+'" '+(g.config[k]?'checked':'')+'></label>').join('')+btn('fullscreen','Toggle Fullscreen')}
  if(screen==='credits'){title='Credits';body='<p>An original journey through Elaris, created from the ZABUZA chapter brief and Najwa and Daffa’s character references.</p><h3>Art & music</h3><p>Original illustrated landscapes, animated pixel sprites and eight original scores. The closing piano theme is <i>A Promise Beneath the Stars</i>.</p><h3>Typography</h3><p>Pixelify Sans and Cinzel, used under the SIL Open Font License.</p>'}
  if(screen==='credits'&&!globalThis.zabuzaAsset)body+='<p><a class="download" href="downloads/ZABUZA-Chapter-I.zip" download>Download game &amp; project files</a></p>'
  if(screen==='replace'){title='Begin again?';body='<p>A new journey will replace the saved checkpoint on this browser.</p>'+btn('begin','Start New Journey');}
  if(screen==='pause'){title='Journey Paused';eyebrow=scenes[s.scene].name;body=[['resume','Resume Journey'],['inventory','Inventory & Equipment'],['journal','Quest Journal'],['controls','Controls'],['settings','Settings'],['menu','Save & Return to Menu']].map(([a,b])=>btn(a,b)).join('');back=false}
  if(screen==='controls'){title='Controls';body='<p>A / D or ← / → &nbsp; Move</p><p>Space &nbsp; Jump　 Shift &nbsp; Dodge</p><p>J &nbsp; Light attack　 K &nbsp; Heavy attack</p><p>E &nbsp; Interact / advance dialogue</p><p>Q &nbsp; Drink potion　 I &nbsp; Inventory</p><p>Esc &nbsp; Pause　 R &nbsp; Quest journal</p>'}
  if(screen==='inventory'){title='Inventory';eyebrow=s.exp+' EXP · Equipment';body='<div class="invRow"><span>Field tonic × '+s.potions+'</span>'+btn('heal','Drink',s.hp>=100||s.potions===0?'disabled':'')+'</div>'+s.inventory.map(i=>'<div class="invRow"><div><strong>'+i+'</strong><p>'+ (descriptions[i]||'')+'</p></div>'+(i.includes('Blade')||i.includes('Sword')?(s.equipped===i?'<span class="tiny">Equipped</span>':btn('equip','Equip')):'')+'</div>').join('')}
  if(screen==='journal'){title='Quest Journal';eyebrow='The legend of Zabuza';const idx=['I','II','III','IV','V','VI','VII'].indexOf(scenes[s.scene].n);body='<h3>'+chapters[idx]+'</h3><p>◆ '+objective(s)+'</p><h3>Journey so far</h3><p>'+chapters.slice(0,idx+1).join(' · ')+'</p><h3>Field notes</h3><p>'+Object.keys(s.flags).filter(k=>['books','bridge','dried','ledger','stone','flowers','shellgift','inscription','muralclue','cache','oldmap','carving'].includes(k)).map(k=>({books:'Mother’s pressed fern',bridge:'A blue river shell',dried:'Unanswered letters',ledger:'An empty ledger',stone:'The road home',flowers:'A pressed wildflower',shellgift:'A gift for Suri',inscription:'The law of giving',muralclue:'The empty hand',cache:'The old satchel',oldmap:'The drowned road',carving:'A boat in the bark'}[k])).join(' · ').replace(/^$/,'Examine objects along the road to collect memories.')+'</p>'}
  if(screen==='journal'){const owned=Object.values(studyTitles).filter(i=>s.inventory.includes(i));body+='<h3>Local keepsakes</h3><p>'+owned.length+' / 3  ·  '+(owned.join(' · ')||'Explore the river loom, the antique shop and the pilgrims’ offering.')+'</p>'}
  if(screen==='defeat'){title='The Light Fades';eyebrow='Najwa has fallen';body='<p>Your journey resumes at the last checkpoint.</p>'+btn('retry','Retry Checkpoint')+btn('menu','Main Menu');back=false}
  if(screen==='reward'){title='Sanctuary Relics';eyebrow='The Hollow Guardian · Defeated';body='<p class="tiny">250 EXP gained</p><h3>Ancient Iron Sword</h3><p>An iron edge, still bright beneath centuries of dust.</p><h3>Sanctuary Fragment</h3><p>The missing half of Edrin’s tablet.</p><h3>Ancient Map</h3><p>A path toward the first seal of Zabuza.</p>'+btn('camp','Stow the relics');back=false}
  $('center').innerHTML='<div class="panel '+(screen==='inventory'?'wide':'')+'" role="dialog" aria-label="'+title+'"><p class="eyebrow">'+eyebrow+'</p><h2>'+title+'</h2>'+body+(back?btn('back','Back','class="back"'):'')+'</div>'
  if(document.activeElement instanceof HTMLElement)document.activeElement.blur()
 }
}
