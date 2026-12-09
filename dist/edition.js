// The Chapter III page: a new journey begins on the royal road, as if Chapters I and II had been played through
// (the sword, the map, the first seal broken, Crescent Break learned, Daffa's sword repaired).
import {fresh} from './progression.js'
import {sequence} from './forest-story.js'
export function chapterThree(){const s=fresh()
 Object.assign(s,{chapter:3,scene:'royalroad',checkpoint:'royalroad',x:60,complete:false,chapter2Complete:true,firstSeal:true,exp:900,equipped:'Ancient Iron Sword',forestReserve:5,tonicsFound:5})
 Object.assign(s.flags,{tree:true,reward:true,guardian:true,night:true,chapter1Complete:true})
 for(const o of sequence.flat())if(o.id.startsWith('ii_'))s.flags[o.id]=true
 s.inventory={'Ancient Map':1,'Ancient Iron Sword':1,'Village Blade':1,'Three-Seal Inscription':1,'Field tonic':5,'Royal Binding Device':1,'Grass bracelet':1}
 return s}
