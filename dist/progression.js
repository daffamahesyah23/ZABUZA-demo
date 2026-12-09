import {scenes} from './story.js'
// The Chapter III page (bab3/) keeps its own three slots, apart from the full journey's.
export const edition=globalThis.document?.documentElement?.dataset.edition||''
const slot=edition==='chapter3'?'zabuza.chapter3.v1':'zabuza.chapter1.v1', prefs='zabuza.settings.v1', chosen=edition==='chapter3'?'zabuza.chapter3.selectedSlot':'zabuza.selectedSlot'
let selected=1
try{const saved=Number(localStorage.getItem(chosen));if([1,2,3].includes(saved))selected=saved}catch{}
export function activeSlot(){return selected}
export function selectSlot(n){if(![1,2,3].includes(n))return;selected=n;try{localStorage.setItem(chosen,String(n))}catch{}}
const keyFor=n=>n===1?slot:slot+'.'+n
export const tonic='Field tonic'
export const seedOrder=['seed','rain','sun']
export const defaults={music:.55,ambience:.45,sfx:.65,dialogue:.36,instant:false,reduced:false,mute:false}
function read(key){try{return JSON.parse(localStorage.getItem(key))}catch{return null}}
export function settings(){return {...defaults,...read(prefs)}}
export function setSettings(value){try{localStorage.setItem(prefs,JSON.stringify(value))}catch{}}
export function fresh(){return {version:3,chapter:1,scene:'bedroom',checkpoint:'bedroom',x:122,hp:100,stamina:100,exp:0,equipped:'Village Blade',inventory:{'Village Blade':1},tonicsFound:0,flags:{},kills:[],seedTrial:[],mirrors:[0,0,0,0],complete:false}}
export function restore(data){
 if(!data||![1,2,3].includes(data.version)||!scenes[data.scene])return null
 const s={...fresh(),...data,version:3,flags:{...data.flags}}
 if(data.version>=2)s.inventory={...s.inventory}
 if(data.version===1){
  s.inventory=Object.fromEntries((data.inventory||[]).map(name=>[name,1]))
  if(data.potions>0)s.inventory[tonic]=data.potions
  if(s.flags.reward)s.inventory['Three-Seal Inscription']=1
  if(s.flags.guardian)s.flags.brokenSword=true
  if(s.flags.letter)s.inventory["Daffa’s Letter"]=1
  s.seedTrial=s.flags.sequence?[]:seedOrder.slice(0,Math.min(2,data.sequence||0))
  delete s.potions;delete s.sequence
 }
 for(const name of ['Daffa’s Letter','Woven Bookmark','Pressed Wildflower','Rivercloth Ribbon','Cartographer’s Rubbing','Pilgrim’s Bead','Sanctuary Fragment'])delete s.inventory[name]
 if(data.version<3){
  const held=Math.min(5,count(s,tonic))
  if(held)s.inventory[tonic]=held
  s.tonicsFound=Math.min(5,Math.max(held,3+(s.flags.chest1?2:0)+(s.flags.cache?2:0)+Math.floor(s.kills.length/3)))
 }
 // Older arena checkpoints included two extra gift tonics.
 if(s.guardianTonicStock!=null){
  if(!s.flags.guardian){const qty=Math.max(0,count(s,tonic)-2);if(qty)s.inventory[tonic]=qty;else delete s.inventory[tonic]}
  s.flags.guardianTonicsGiven=true;delete s.guardianTonicStock
 }
 // The Everwold rescue was Fatih's until the 2026-12-07 revision gave it to a travelling merchant.
 if(s.flags.ii_fatih){s.flags.ii_trader=true;delete s.flags.ii_fatih}
 // 2026-12-08: after the First Seal a rift takes them back to the gate, where Arunika gathers and Ilham takes the letter.
 // The old walk back through the village is gone; a save part-way along it rejoins at the gathering.
 if(s.flags.ii_seal&&!s.chapter2Complete&&!s.flags.ii_gather){
  if(!['chamber','heartwoodPath'].includes(s.scene))s.flags.ii_back=true
  if(s.scene==='overlook')Object.assign(s.flags,{ii_gather:true,ii_write:true,ii_deliverLetter:true})
  else{delete s.flags.ii_write;delete s.flags.ii_deliverLetter}
  delete s.inventory['Letter to Suri']
 }
 // 2026-12-08: Najwa keeps Harun's key after the gate and hands it back to him at the gathering.
 if(s.flags.ii_unlock&&!s.flags.ii_gather&&!s.chapter2Complete)s.inventory['Heartwood key']=1
 return s
}
export function load(n=selected){return restore(read(keyFor(n)))}
export function save(s){try{localStorage.setItem(keyFor(selected),JSON.stringify({...s,settings:settings()}));return true}catch{return false}}
export function count(s,name){return s.inventory[name]||0}
export function item(s,name,amount=1){if(name!==tonic){s.inventory[name]=1;return 1}
 const grant=Math.max(0,Math.min(amount,5-s.tonicsFound))
 if(grant){s.inventory[name]=count(s,name)+grant;s.tonicsFound+=grant}
 return grant}
// Daffa's reserve is separate from the five tonics found along the road.
export function receiveGuardianTonics(s){
 if(s.flags.guardianTonicsGiven)return
 s.inventory[tonic]=count(s,tonic)+3
 s.flags.guardianTonicsGiven=true
}
export function guardianRetryState(s){
 const remaining=count(s,tonic)
 return {...s,respawnGift:remaining<=3?(remaining===0?3:4-remaining):0,hp:100,stamina:100,x:scenes.arena.start||43,inventory:{...s.inventory}}
}
export function consume(s,name,amount=1){const qty=count(s,name);if(qty<amount)return false;if(qty===amount)delete s.inventory[name];else s.inventory[name]=qty-amount;return true}
