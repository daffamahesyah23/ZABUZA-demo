import {scenes} from './story.js'
const slot='zabuza.chapter1.v1', prefs='zabuza.settings.v1'
export const defaults={music:.55,ambience:.45,sfx:.65,dialogue:.36,instant:false,reduced:false,mute:false}
function read(key){try{return JSON.parse(localStorage.getItem(key))}catch{return null}}
export function settings(){return {...defaults,...read(prefs)}}
export function setSettings(value){try{localStorage.setItem(prefs,JSON.stringify(value))}catch{}}
export function fresh(){return {version:1,chapter:1,scene:'bedroom',checkpoint:'bedroom',x:122,hp:100,stamina:100,potions:3,exp:0,equipped:'Village Blade',inventory:['Village Blade'],flags:{},kills:[],sequence:0,mirrors:[0,0],complete:false}}
export function load(){const data=read(slot);if(!data||data.version!==1||!scenes[data.scene])return null;return {...fresh(),...data}}
export function save(s){try{localStorage.setItem(slot,JSON.stringify({...s,settings:settings()}));return true}catch{return false}}
export function item(s,name){if(!s.inventory.includes(name))s.inventory.push(name)}
export function consume(s,name){s.inventory=s.inventory.filter(i=>i!==name)}
