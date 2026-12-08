// The great gates between the Heartwood trials: a carved stone arch with an iron portcullis that blocks the hall.
// Solving the hall's trial raises the portcullis (forest.js keeps the table, the clamp and the motion). The art is
// painted and lit in pixelcore (tools/pixelcore/boards, ?part=gate): the arch at (4,8) 104×140, the portcullis at
// (120,12) 68×116, in hall-gate.png.
const art=typeof Image==='undefined'?{}:new Image();if(art.src!==undefined)art.src=new URL('./assets/props/hall-gate.png',import.meta.url)
// which flags open each hall's gate, and where it stands (world x of its centre)
export const HALL_GATES={
 heartwood:[[['ii_riddle0','ii_riddle1','ii_riddle2'],1000]],
 heartwoodShrine:[[['ii_offerings'],1000]],
 heartwoodScales:[[['ii_balance'],1000]],
 heartwoodWorks:[[['ii_gears'],1384]]
}
export const gateOpen=(flags,keys)=>keys.every(k=>flags[k])
const ease=t=>t<.5?2*t*t:1-(-2*t+2)**2/2
// open: 0 shut … 1 raised. The bars shudder as they start, then climb in steps like a chain on a winch.
export function drawHallGate(c,x,gy,open,t){
 if(!art.complete||!art.naturalWidth)return
 const X=Math.round(x)-52,Y=gy-140
 c.drawImage(art,4,8,104,140,X,Y,104,140)
 const k=ease(Math.min(1,Math.max(0,open))),lift=Math.round(k*96/2)*2,shudder=open>0&&open<.12?Math.round(Math.sin(t*90)):0
 c.save();c.beginPath();c.moveTo(X+18,gy);c.lineTo(X+18,gy-100);c.arc(X+52,gy-100,34,Math.PI,0);c.lineTo(X+86,gy);c.closePath();c.clip()
 c.drawImage(art,120,12,68,116,X+18+shudder,gy-116-lift,68,116)
 c.restore()
 // once the way is open, the rune channels on the pillars glow
 if(open>.05){c.fillStyle=`rgba(127,232,208,${Math.min(.55,open*.6)*(0.8+0.2*Math.sin(t*3))})`;for(const px of [X+8,X+94])for(let y=gy-92;y<gy-16;y+=9)c.fillRect(px-1,y,3,5)}
}
