import {papers} from './forest-story.js'
import {drawProp} from './props.js'
const eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i])
const text=(en,id)=>[en,id]
const weights=[2,3,5,7,8,11], liftWeights=[2,3,5,8]
export const sockets={fixed:[0,11,24],blocked:[2,7,13,16,22]}
const source=10,tank=4,well=24,drain=9
// Port bits run clockwise from north. External pipes enter only at the spring.
const pipeBase=[6,3,10,6,8,5,6,6,11,8,2,10,11,12,5,9,5,3,3,12,3,10,9,6,1]
const fixedPipes=[source,tank,well,drain]
const valveCells=[11,7,18,9]
const offsets=[-5,1,5,-1]
function neighbor(i,d){if((d===1&&i%5===4)||(d===3&&i%5===0))return -1;const j=i+offsets[d];return j>=0&&j<25?j:-1}
function rotated(mask,n){return ((mask<<n)|(mask>>(4-n)))&15}
export function flow(state){
 const ports=pipeBase.map((base,i)=>rotated(base,state.turns[i]))
 const open=i=>!valveCells.includes(i)||state.valves[valveCells.indexOf(i)]
 const filled=new Set([source]),queue=[source];let leaks=0
 for(const i of queue)for(let d=0;d<4;d++){
  if(!(ports[i]&(1<<d)))continue
  const j=neighbor(i,d)
  if(j<0||!(ports[j]&(1<<((d+2)%4)))){leaks++;continue}
  if(open(j)&&!filled.has(j)){filled.add(j);queue.push(j)}
 }
 return {ports,filled,leaks,valid:filled.has(tank)&&filled.has(well)&&!filled.has(drain)&&!leaks&&eq(state.valves,[true,true,true,false])}
}
export function gearTrain(gears){
 const occupied=new Set([...sockets.fixed,...gears]),connected=new Map([[0,0]]),queue=[0]
 for(const i of queue)for(let d=0;d<4;d++){const j=neighbor(i,d);if(occupied.has(j)&&!connected.has(j)){connected.set(j,connected.get(i)+1);queue.push(j)}}
 // A connected branch cannot masquerade as a relay. Every installed gear must carry the load.
 const degree=i=>offsets.reduce((n,_,d)=>n+Number(occupied.has(neighbor(i,d))),0)
 const valid=gears.length===6&&occupied.size===9&&connected.size===9&&!gears.some(i=>sockets.blocked.includes(i))&&[...occupied].every(i=>degree(i)===([0,24].includes(i)?1:2))&&connected.get(24)%2===0
 return {connected,valid}
}
const things=['Seed|Benih','Water|Air','Flame|Api','Coin|Koin','Feather|Bulu','Stone|Batu']
const captions={
 ferry:text('The Broken Ferry','Feri yang Rusak'),lift:text('The Broken Lift','Lift Kayu'),water:text('Arunika Waterworks','Irigasi Arunika'),records:text('The Missing Records','Arsip yang Hilang'),offerings:text('The Three Offerings','Tiga Persembahan'),balance:text('The Counterweight','Batu Penyeimbang'),gears:text('The Mechanical Gate','Gerbang Mekanis'),trail:text('The Woodcutter’s Trail','Jalur Penebang')
}
export function initial(k){
 if(k==='ferry')return {gear:0,rope:0,brake:false,pin:false,dir:0}
 if(k==='lift')return {held:[],brake:false,locked:true}
 if(k==='water')return {turns:pipeBase.map((_,i)=>fixedPipes.includes(i)?0:(i*7+3)%4),valves:[false,true,false,true]}
 if(k==='records')return {cards:[-1,-1,-1,-1,-1],months:[1,1,1,1,1],selected:4,deduction:false,answer:-1}
 if(k==='offerings')return {bowls:[-1,-1,-1]}
 if(k==='balance')return {side:weights.map(()=>0)}
 if(k==='gears')return {gears:[]}
 return {path:-1}
}
export function evaluate(k,s){
 const error=(en,id)=>text(en,id)
 if(k.startsWith('trail'))return s.path===[0,1,1,0][+k.slice(-1)]?null:error('The trail bends back to the same blaze.','Jalurnya berputar kembali ke tanda tadi.')
 if(k==='ferry'){
  if(s.gear!==1)return error('The gears do not mesh under load.','Gigi roda selip saat menahan beban.')
  if(s.rope!==2)return error('The rope crosses a guide.','Talinya menyilang di pemandu.')
  if(!s.pin)return error('The tension is unsecured.','Tegangan tali belum terkunci.')
  if(s.brake)return error('The brake is still engaged.','Rem masih terkunci.')
  if(!s.dir)return error('The drum is paying out rope.','Drumnya malah mengulur tali.')
 }
 if(k==='lift'&&(s.held.length!==3||s.held.reduce((a,b)=>a+b,0)!==10||s.brake||s.locked))return error('Check the load, platform lock and brake.','Periksa beban, pengunci pelataran, dan rem.')
 if(k==='water'&&!flow(s).valid)return flow(s).filled.has(drain)?error('Water is escaping into the broken drain.','Air bocor ke pembuangan yang rusak.'):error('Both tanks need pressure. Trace the wet pipes for an open end or closed valve.','Kedua bak butuh tekanan. Telusuri pipa basah dan periksa ujung terbuka atau katup tertutup.')
 if(k==='records'){
  if(!eq(s.cards,[0,1,2,3,4])||!eq(s.months,[1,2,4,5,7]))return error('The intervals in the documents disagree with this timeline.','Jarak waktu dalam arsip belum cocok dengan urutan ini.')
  if(!s.deduction)return 'deduce'
  if(s.answer!==1)return error('The records cannot support that conclusion.','Kesimpulan itu belum didukung bukti.')
 }
 if(k==='offerings'&&!eq(s.bowls,[0,1,2]))return error('The bowls fall silent together. Read the carvings from left to right.','Ketiga mangkuk tetap sunyi. Baca ukiran dari kiri ke kanan.')
 if(k==='balance'&&(![1,2].every(side=>s.side.filter(v=>v===side).length===3&&weights.reduce((sum,w,i)=>sum+(s.side[i]===side?w:0),0)===18)||s.side[5]!==1))return error('The load catches on the stops. Check capacity and reinforcement.','Beban tertahan. Periksa kapasitas dan sisi yang diperkuat.')
 if(k==='gears'&&!gearTrain(s.gears).valid)return error('The axle cannot transmit a continuous load through the relay to the output.','Poros belum meneruskan beban lewat relai sampai keluaran.')
 return null
}
const glyph=['·','╵','╶','└','╷','│','┌','├','╴','┘','─','┴','┐','┤','┬','┼']
export class Workshop{
 constructor(game,o,done){this.g=game;this.o=o;this.k=o.board;this.done=done;this.reset();this.paint()}
 reset(){this.s=initial(this.k);this.msg=null;this.attempts??=this.g.s.flags[this.o.id+'_attempts']||0}
 paint(focus){
  const {g,k,s}=this,lang=g.language.enabled?1:0,tr=(en,id)=>lang?id:en
  const host=document.getElementById('center');host.hidden=false;host.className='forestBoard';g.ui.screen='forestBoard';g.keys.clear();document.getElementById('prompt').hidden=true
  const wrap=document.createElement('section');wrap.className='mechanic';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true')
  const el=(tag,str,parent=wrap)=>{const n=document.createElement(tag);n.textContent=str;parent.append(n);return n}
  el('small',tr('FIELD JOURNAL  /  EVERWOLD','JURNAL PERJALANAN  /  EVERWOLD'));el('h2',(captions[k]||captions.trail)[lang])
  const desc=(en,id)=>el('p',tr(en,id))
  const diagram=(kind)=>{
   const sheet=el('canvas','');sheet.width=260;sheet.height=48;sheet.className='workDiagram';sheet.setAttribute('aria-hidden','true')
   const c=sheet.getContext('2d');c.imageSmoothingEnabled=false;c.fillStyle='#1c2622';c.fillRect(0,0,260,48)
   const line=(x,y,u,v,color)=>{c.strokeStyle=color;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
   if(kind==='ferry'){
    drawProp(c,'winch',37,40,{active:s.pin});if(s.gear)drawProp(c,s.gear===1?'largeCog':'smallCog',75,39,{})
    for(const x of [120,168])drawProp(c,'smallCog',x,24,{})
    const high=s.rope===2?12:30;line(45,22,120,high,'#d7bd86');line(120,high,168,s.rope===1?32:high,'#d7bd86');line(168,high,226,38,'#d7bd86')
    if(s.brake)drawProp(c,'lever',56,30,{});if(s.pin)drawProp(c,'pin',53,32,{})
   }else if(kind==='lift'){
    line(34,8,220,8,'#ad9875');line(34,8,34,38,'#ad9875');line(220,8,220,33,'#ad9875')
    drawProp(c,'platform',41,47,{});drawProp(c,'smallCog',220,15,{})
    for(let i=0;i<3;i++){c.fillStyle='#675b48';c.fillRect(96+i*30,24,24,18);if(s.held[i]){c.fillStyle='#e6d7a8';c.font='14px Pixel';c.fillText(s.held[i],104+i*30,38)}}
   }else if(kind==='offerings'){
    for(let i=0;i<3;i++){const x=40+i*88;drawProp(c,'pedestal',x,47,{});if(s.bowls[i]>=0)drawProp(c,['seedPod','ampoule','lantern','coin','feather','markerStone'][s.bowls[i]],x,20,{})}
   }
  }
  const grid=()=>{const n=el('div','');n.className='socketGrid';return n}
  const btn=(label,fn,parent=wrap,cls='')=>{const n=el('button',label,parent);n.type='button';n.className=cls;n.dataset.action=String(wrap.querySelectorAll('button').length-1);n.onclick=e=>{e.stopPropagation();this.msg=null;g.fx(k==='water'?'valve':k==='ferry'||k==='gears'?'gear-click':'stone');fn();if(g.ui.screen==='forestBoard')this.paint(n.dataset.action)};return n}
  const msg=(en,id)=>this.msg=text(en,id)
  if(k==='ferry'){
   desc('The broad wheel carries the load. Reach both outside guides. The pin seats under braking tension. Haul toward the landing.','Roda besar menahan beban. Lewati kedua pemandu luar. Pasak masuk saat rem menahan tegangan. Tarik ke dermaga.')
   diagram('ferry');const lock=()=>msg('Unload the pin before changing the rig.','Lepas pasak sebelum mengatur derek.')
   btn(tr('Input shaft','Poros masuk')+'  ⚙  '+[tr('Empty','Kosong'),tr('Large → small','Besar → kecil'),tr('Small → large','Kecil → besar')][s.gear],()=>s.pin?lock():s.gear=(s.gear+1)%3)
   btn(tr('Pulley route','Jalur katrol')+'  '+['╲╱','╳','∪  ∪'][s.rope],()=>s.pin?lock():s.rope=(s.rope+1)%3)
   btn(tr('Brake','Rem')+'  '+(s.brake?'●':'○'),()=>s.brake=!s.brake)
   btn(tr('Locking pin','Pasak')+'  '+(s.pin?'●':'○'),()=>{if(s.brake)s.pin=!s.pin;else msg('Hold the load with the brake first.','Tahan beban dengan rem dulu.')})
   btn(tr('Winding direction','Arah putar')+'  '+(s.dir?'↶':'↷'),()=>s.dir=1-s.dir)
  }else if(k.startsWith('trail')){
   const clue=g.level.things.find(o=>o.id==='ii_mark'+k.slice(-1));el('p',clue.note[lang])
   for(const [i,l] of [tr('Upper trail','Jalur atas'),tr('Lower trail','Jalur bawah')].entries())btn((s.path===i?'◆ ':'◇ ')+l,()=>s.path=i)
  }else if(k==='lift'){
   desc('Three pockets. Rated load: ten. Adjust under braking tension. Unlock a balanced platform before releasing the brake.','Tiga slot. Beban kerja sepuluh. Atur beban saat rem terkunci. Buka pengunci pelataran saat seimbang, baru lepas rem.')
   diagram('lift');for(const w of liftWeights)btn((s.held.includes(w)?'◆ ':'◇ ')+w,()=>{if(!s.brake||!s.locked)msg('Secure the brake and platform to move weights.','Kunci rem dan pelataran untuk memindah beban.');else if(s.held.includes(w))s.held=s.held.filter(n=>n!==w);else if(s.held.length<3)s.held.push(w)})
   btn(tr('Brake','Rem')+' '+(s.brake?'●':'○'),()=>s.brake=!s.brake)
   btn(tr('Platform lock','Pengunci pelataran')+' '+(s.locked?'●':'○'),()=>{if(s.brake&&s.held.length===3&&s.held.reduce((a,b)=>a+b,0)===10)s.locked=!s.locked;else msg('The tension jams the lock.','Tekanan beban menjepit pengunci.')})
  }else if(k==='water'){
   desc('Turn each joint. Blue means flowing. Feed the tank (T) and well (W). Isolate the cracked drain (×). Brass rings are valves.','Putar sambungan. Biru menandakan aliran. Isi bak (T) dan sumur (W), tutup aliran ke pembuangan (×). Lingkaran kuningan menandai katup.')
   const nw=flow(s),box=grid()
   nw.ports.forEach((p,i)=>{const label=({10:'S',4:'T',24:'W',9:'×'})[i]||glyph[p];const n=btn(label,()=>{if(!fixedPipes.includes(i))s.turns[i]=(s.turns[i]+1)%4},box,'socket '+(nw.filled.has(i)?'wet ':'')+(valveCells.includes(i)?'valved':''));n.disabled=fixedPipes.includes(i);n.title=tr('Pipe','Pipa')+' '+(1+Math.floor(i/5))+','+(1+i%5);if(valveCells.includes(i))n.dataset.tag=String(1+valveCells.indexOf(i))})
   s.valves.forEach((v,i)=>btn(tr('Valve','Katup')+' '+(i+1)+' '+(v?'●':'○'),()=>s.valves[i]=!v))
  }else if(k==='records'){
   if(!s.deduction){
    desc('Select a document, place it in a slot, then set its month. Submit the entire timeline.','Pilih arsip, letakkan di slot, lalu atur bulannya. Kirim seluruh urutan sekaligus.')
    for(const i of [4,2,0,3,1])btn((s.selected===i?'◆ ':'')+papers[i][lang],()=>s.selected=i)
    el('p',papers[s.selected][2+lang])
    for(let i=0;i<5;i++){const row=el('div','');row.className='recordRow';btn((i+1)+' · '+(papers[s.cards[i]]?.[lang]||'—'),()=>{s.cards=s.cards.map(x=>x===s.selected?-1:x);s.cards[i]=s.selected},row);btn(tr('Month ','Bulan ')+s.months[i],()=>s.months[i]=s.months[i]%8+1,row)}
   }else{desc('Which conclusion do these records support?','Kesimpulan mana yang didukung dokumen ini?')
    const answers=[text('Ashening predates the kingdom’s arrival.','Ashening sudah ada sebelum kerajaan datang.'),text('The inspection and the medicine preceded the first recorded case.','Pemeriksaan alat dan persiapan obat mendahului kasus pertama yang tercatat.'),text('The forest was proven to cause Ashening.','Hutan terbukti menyebabkan Ashening.'),text('Zabuza caused the disease.','Zabuza menyebabkan penyakit ini.')]
    answers.forEach((a,i)=>btn((s.answer===i?'◆ ':'◇ ')+a[lang],()=>s.answer=i))
   }
  }else if(k==='offerings'){
   desc('The first prepares what has not yet grown. Its neighbor sustains what lives. The last returns the old to the earth.','Yang pertama menyiapkan yang belum tumbuh. Tetangganya menjaga yang hidup. Yang terakhir mengembalikan yang tua ke tanah.')
   diagram('offerings');const names=things.map(a=>a.split('|')[lang]);s.bowls.forEach((v,i)=>btn(['Ⅰ','Ⅱ','Ⅲ'][i]+'   ◡   '+(names[v]||'—'),()=>s.bowls[i]=(v+2)%7-1))
  }else if(k==='balance'){
   desc('Two pans, eighteen units each. Three stones per pan. Only the left pan is reinforced for the heaviest load.','Dua pelataran, masing-masing delapan belas satuan. Tiga batu per sisi. Hanya sisi kiri diperkuat untuk beban terberat.')
   const totals=[1,2].map(side=>weights.reduce((v,w,i)=>v+(s.side[i]===side?w:0),0))
   const scale=el('div',totals[0]+'     ⚖     '+totals[1]);scale.className='scaleBeam';scale.animate([{transform:'rotate('+ (this.tilt||0)+'deg)'},{transform:'rotate('+Math.max(-10,Math.min(10,(totals[1]-totals[0])*.4))+'deg)'}],{duration:g.config.reduced?0:260,fill:'forwards'});this.tilt=Math.max(-10,Math.min(10,(totals[1]-totals[0])*.4))
   weights.forEach((w,i)=>btn(w+'   '+['·','◀','▶'][s.side[i]],()=>{s.side[i]=(s.side[i]+1)%3;if(w===11)msg('Daffa steadies the largest weight.','Daffa ikut mengangkat batu terberat.')}))
  }else if(k==='gears'){
   desc('Six loose gears. Carry rotation from S through R to the gate G, clockwise like the source. No idle branches.','Enam roda lepas. Teruskan putaran dari S lewat R ke gerbang G, searah jarum jam. Semua roda harus meneruskan beban.')
   const engine=gearTrain(s.gears),box=grid();for(let i=0;i<25;i++){const isFixed=sockets.fixed.includes(i),blocked=sockets.blocked.includes(i),held=s.gears.includes(i),n=btn(blocked?'╳':isFixed?({0:'S',11:'R',24:'G'})[i]:held?'⚙':'·',()=>{if(held)s.gears=s.gears.filter(v=>v!==i);else if(s.gears.length<6)s.gears.push(i);else msg('No loose gears left.','Semua roda sudah dipakai.')},box,'socket '+(engine.connected.has(i)?'engaged ':'')+(blocked?'broken':''));if(held||isFixed){const wheel=document.createElement('i');wheel.textContent='⚙';wheel.className='gearWheel';wheel.setAttribute('aria-hidden','true');if((engine.connected.get(i)||0)%2)wheel.style.animationDirection='reverse';if(held)n.textContent='';n.append(wheel)}
   n.disabled=isFixed||blocked;n.title=(1+Math.floor(i/5))+','+(1+i%5)}
   el('small',tr('Loose gears  ','Sisa roda  ')+(6-s.gears.length))
  }
  if(this.msg){const n=el('p',this.msg[lang]);n.setAttribute('role','status');n.className='boardFeedback'}
  const actions=el('footer','');btn(tr('Test mechanism','Uji susunan'),()=>{const result=evaluate(k,s);if(result==='deduce'){s.deduction=true;g.fx('puzzle')}else if(result){this.attempts++;this.msg=result;g.fx('wrong');if(this.attempts>=2&&k.startsWith('trail'))this.msg=this.attempts===2?text('Daffa: Two marks lead home. Three lead toward Arunika.','Daffa: Dua garis menuju pulang. Tiga ke Arunika.'):text('Daffa: Look under the marks. Which supports were cut recently?','Daffa: Lihat di bawah tandanya. Penyangga mana yang baru dipotong?');if(k.startsWith('trail')){g.s.flags[this.o.id+'_attempts']=this.attempts;const hint=this.msg[lang];g.ui.close();g.notify(hint);g.forest.startRide(this.o,'loop',()=>g.persist());return}
   if(this.attempts>=3&&k==='offerings')this.msg=text('Daffa: What is left after a forest burns? Start from the last bowl.','Daffa: Apa yang tersisa setelah hutan terbakar? Coba pikirkan mangkuk terakhir.') }else{g.ui.close();g.fx('puzzle');this.done()}},actions,'confirm');btn(tr('Reset','Ulangi'),()=>this.reset(),actions);btn(tr('Step away','Tinggalkan'),()=>g.ui.close(),actions)
  host.replaceChildren(wrap);const target=focus&&wrap.querySelector('[data-action="'+focus+'"]');target?.focus({preventScroll:true})
 }
}
