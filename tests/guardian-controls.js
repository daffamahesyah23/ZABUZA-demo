function controls(g){
 const p=g.p,b=g.boss,delta=b.x-p.x,d=Math.abs(delta),dir=Math.sign(delta)||1,st=b.state
 let axis=d>32?dir:0,action='',aim=dir
 if(st==='windup'){
  const wave=['wave','stomp'].includes(b.move)
  if(wave){
   if(b.timer<.19&&p.onGround&&d<67)action='Space'
  }else if(b.move!=='debris'){
   const behind=(p.x-b.x)*b.face<0
   if(behind||d<72){const step=b.x-b.face*33-p.x;axis=Math.abs(step)>3?Math.sign(step):0}
   if(!behind&&d>=72)axis=-dir
   if((p.x-b.x)*b.face>=-12&&d<95&&b.timer<.14&&p.onGround&&p.dashCooldown<=0){axis=dir;action='ShiftLeft'}
  }
 }else if(st==='rain'){
  // Predict where an impact will land and step into the nearest surviving gap.
  let best=-Infinity
  for(const direction of [-1,0,1]){
   let quality=1-Math.abs(direction)
   for(const r of b.splinters){
    if(r.hit||r.y>p.y+3)continue
    const impact=Math.max(0,r.t)+(p.y-16-r.y)/r.speed
    const next=Math.max(18,Math.min(g.level.width-18,p.x+direction*84*Math.max(0,impact)))
    const clearance=Math.abs(next-r.x)
    quality-=Math.max(0,35-clearance)*(1.35-Math.min(1,impact))
   }
   if(quality>best){best=quality;axis=direction}
  }
 }else if(st!=='retreat'&&st!=='strike'&&d<58&&!p.action&&p.attackCooldown<=0)action='KeyJ'
 if(st!=='rain'&&b.waves.some(w=>!w.hit&&(p.x-w.x)*w.v>=0&&Math.abs(p.x-w.x)<Math.abs(w.v)*.27)&&p.onGround)action='Space'
 return {axis,action,aim}
}

function driveGuardian(frames){
 const g=window.observer
 let held=''
 const send=(type,code)=>window.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true,cancelable:true}))
 for(let i=0;i<frames&&!g.encounter.stage&&!g.ui.screen&&!g.s.flags.guardian;i++){
  const {axis,action,aim}=controls(g)
  const direction=axis||(g.p.face!==aim?aim:0),next=direction>0?'KeyD':direction<0?'KeyA':''
  if(held!==next){if(held)send('keyup',held);if(next)send('keydown',next);held=next}
  if(action){send('keydown',action);send('keyup',action)}
  if(g.s.hp<55&&g.s.inventory['Field tonic']){send('keydown','KeyQ');send('keyup','KeyQ')}
  g.update(1/60);g.render.frame(1/60)
 }
 if(held)send('keyup',held)
}
