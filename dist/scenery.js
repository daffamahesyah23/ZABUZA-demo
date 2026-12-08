// All positions are authored against the 640 × 360 virtual stage.
const W = 640, H = 360;
const scenes = {
  title:    { floor: 282, air: 'sunset' },
  bedroom:  { floor: 302, air: 'room' },
  village:  { floor: 305, air: 'village' },
  tree:     { floor: 307, air: 'pond' },
  healer:   { floor: 286, air: 'garden' },
  shop:     { floor: 302, air: 'shop' },
  meadow:   { floor: 277, air: 'field' },
  ridge:    { floor: 277, air: 'field' },
  trail:    { floor: 269, originalX: 375, air: 'field' },
  exterior: { floor: 282, air: 'ruin' },
  sequence: { floor: 288, air: 'stone' },
  light:    { floor: 280, air: 'beam' },
  passage:  { floor: 290, air: 'mural' },
  arena:    { floor: 289, air: 'arena' },
  night:    { floor: 300, air: 'night' }
};

// Parallax plates: each layer is 640 + (world - 640) * rate pixels wide; `front` passes over the actors.
// No map uses them at present; the procedural Campfire Hill set was replaced by the user's painting.
export const layered={}
for(const [key,scene] of Object.entries(layered))scenes[key]=scene
// Kingdom Overlook: the user's painting of the capital (fitted to stage height) slides at .25 of the camera, so the great
// dome is centred where the capital cutscene stops; the walkable terrain from tools/overlook/paint_terrain.py scrolls 1:1.
scenes.overlook={layers:[['bg',.25],['ground',1]],air:'breeze'}
// The user's Chapter II paintings, fitted to stage density by tools/integrate_art.py (dist/assets/backgrounds/ch2).
const painted=(air='field')=>({panorama:true,air})
Object.assign(scenes,{dawn:{...painted(),plate:'ch2/dawn'},ferrybank:{...painted(),plate:'ch2/ferrybank'},everwold:{...painted('ruin'),plate:'ch2/everwold'},
 cave1:{...painted('cave'),plate:'ch2/cave1'},cave2:{...painted('cave'),plate:'ch2/cave2'},cave3:{...painted('cave'),plate:'ch2/cave3'},supplies:{...painted('ruin'),plate:'ch2/supplies'},
 // The user's Arunika village paintings (tools/integrate_art.py).
 arunika:{...painted(),plate:'ch2/arunika'},arunikaHomes:{...painted(),plate:'ch2/arunikaHomes'},arunikaWater:{...painted(),plate:'ch2/arunikaWater'},
 arunikaForge:{...painted(),plate:'ch2/arunikaForge'},arunikaDistrict:{...painted('ruin'),plate:'ch2/arunikaDistrict'},
 heartwoodPath:{...painted(),plate:'ch2/heartwoodPath'},
 // The four Heartwood halls, built with pixelcore (tools/pixelcore/heartwood).
 heartwood:{...painted('cave'),plate:'ch2/heartwood'},heartwoodShrine:{...painted('cave'),plate:'ch2/heartwoodShrine'},heartwoodScales:{...painted('cave'),plate:'ch2/heartwoodScales'},heartwoodWorks:{...painted('cave'),plate:'ch2/heartwoodWorks'},chamber:{...painted('cave'),plate:'ch2/chamber'}})
// The user's Chapter III paintings (dist/assets/backgrounds/ch3), used as they are: no terrain overlay (user, 2026-12-08).
for(const [key,air] of Object.entries({royalroad:'field',sendang:'field',sendangSpring:'field',capitalGate:'field',capitalSquare:'field',capitalHealing:'ruin',
 capitalArchive:'ruin',engineChannels:'cave',engineThreads:'cave',engineSeal:'cave',palaceThrone:'ruin',palacePrison:'cave',capitalNight:'field'}))scenes[key]={...painted(air),plate:'ch3/'+key}
const plates = new Map();
const loading = new Map();
const paintedGround = new Map();
const wrap = (n, period) => (n % period + period) % period;

function loadPlate(key) {
  if (loading.has(key)) return loading.get(key);
  if (!scenes[key] && !key.includes('/')) return Promise.resolve(false);
  if(scenes[key]?.layers){
    const names=[...scenes[key].layers.map(([name])=>name),...scenes[key].front?['front']:[]]
    const promise=Promise.all(names.map(name=>new Promise(resolve=>{const image=new Image();image.onload=()=>resolve([name,image]);image.onerror=()=>resolve(null);image.src=new URL('./assets/backgrounds/ch2/'+key+'-'+name+'.png',import.meta.url)}))).then(list=>{if(list.some(x=>!x)){loading.delete(key);return false}plates.set(key,Object.fromEntries(list));return true})
    loading.set(key,promise);return promise
  }
  const promise = new Promise(resolve => {
    const image = new Image();
    image.onload = () => {
      plates.set(key, image);
      resolve(true);
    };
    // a failed download is forgotten, so the next attempt fetches it again
    image.onerror = () => { loading.delete(key); resolve(false); };
    image.src = new URL('./assets/backgrounds/' + key + '.webp', import.meta.url);
  });
  loading.set(key, promise);
  return promise;
}

// The walkable terrain of every painted map, repainted with pixelcore (tools/pixelcore/terrain): an RGBA strip as wide
// as the map, transparent above the ground and wherever the painting holds an object, drawn 1:1 over the painting.
// The Kingdom Overlook's terrain is its own `ground` layer.
const TERRAIN=new Set(['bedroom','village','tree','healer','shop','meadow','ridge','trail','exterior','sequence','light','passage','arena','night',
 'dawn','ferrybank','everwold','cave1','cave2','cave3','supplies','arunika','arunikaHomes','arunikaWater','arunikaForge','arunikaDistrict','heartwoodPath'])
const terrains=new Map()
function loadTerrain(key){
  if(!TERRAIN.has(key))return Promise.resolve(true)
  if(terrains.has(key))return terrains.get(key)
  const promise=new Promise(resolve=>{const image=new Image();image.onload=()=>{terrains.set(key,image);resolve(true)};image.onerror=()=>{terrains.set(key,false);resolve(true)};image.src=new URL('./assets/backgrounds/terrain/'+key+'.png',import.meta.url)})
  terrains.set(key,promise);return promise
}
const terrainOf=key=>{const t=terrains.get(key);return t instanceof HTMLImageElement?t:null}

export function preloadScenery(keys = Object.keys(scenes)) {
  return Promise.all((typeof keys === 'string' ? [keys] : keys).map(key=>Promise.all([loadPlate(scenes[key]?.plate||key),loadTerrain(key)]).then(([plate])=>plate)));
}

// The pixel arrangements are fixed. Wind, wingbeats and gusts vary over time.
const blades = [
  [8,351,10], [23,357,6], [45,346,7], [58,351,5], [104,355,12],
  [140,350,5], [174,360,8], [278,358,6], [323,358,5], [411,352,7],
  [492,359,10], [540,351,6], [581,353,9], [602,345,5], [632,352,10]
];
const stars = [[72,35],[119,62],[191,13],[256,91],[290,51],[335,37],[385,48],[444,16],[497,46]];
const motes = Array.from({ length:17 }, (_,i) => ({
  x: wrap(71 + i * 113, W), y:wrap(35 + i * 59, 275),
  pace: 1.1 + (i % 4) * .53, phase:i * 1.761
}));

function pixel(c,x,y,width=1,height=1) {
  c.fillRect(Math.round(x), Math.round(y), width, height);
}

function drawGrass(c,t,cam,theme) {
  c.fillStyle = theme === 'night' ? '#173344' : theme === 'sunset' ? '#b27e35' : '#65773d';
  c.globalAlpha = theme === 'field' ? .86 : .58;
  for (const [origin,y,h] of blades) {
    const x = wrap(origin - cam + 12, 668) - 14;
    const wind = Math.sin(t * .92 - origin * .022) + Math.sin(t * .4 + origin);
    const lean = Math.round(wind * 1.1);
    for (let j=0;j<4;j++) {
      const yy=y-h*j/4;
      pixel(c, x+j+lean*j/3, yy, 1, Math.ceil(h/4));
    }
    pixel(c, x+3+lean, y-h, 2, 2);
    pixel(c, x-2, y-3, 1, 4);
    pixel(c, x-3, y-5, 1, 2);
  }
  c.globalAlpha = 1;
}

function flight(c,t,shift,sunset=false) {
  const start = wrap(t * 7.5 - shift * .045 + 260, 915) - 75;
  c.fillStyle = sunset ? '#4c3d39' : '#344744';
  c.globalAlpha = .8;
  for (let i=0;i<4;i++) {
    const x = start - i*8;
    const y = 68 + i*2 + Math.sin(t*.42+i)*2;
    const flap = Math.sin(t*5+i*.84)>0 ? -1 : 1;
    pixel(c,x,y,2); pixel(c,x-2,y+flap,2); pixel(c,x+2,y+flap,2);
  }
  c.globalAlpha=1;
}

function cloudWisps(c,t,cam) {
  c.fillStyle='#fff0d1';
  c.globalAlpha=.24;
  for(let i=0;i<3;i++){
    const x=wrap(72+i*201+t*(.72+i*.13)-cam*.035,700)-25;
    const y=17+i*12;
    pixel(c,x,y,13,1); pixel(c,x+5,y-1,12,1); pixel(c,x+12,y+1,16,1);
  }
  c.globalAlpha=1;
}

function leaves(c,t,cam,theme) {
  const sunset=theme==='sunset';
  const colors=sunset ? ['#a7612d','#d3974d','#bd7438'] : ['#9a944f','#bdab59','#7f8b46'];
  for (let i=0;i<(sunset?7:4);i++) {
    const cycle=wrap(t*(.043+i*.0021)+i*.193,1);
    const x=wrap(620-i*71-cycle*114+Math.sin(cycle*16+i)*13-cam*.095,692)-16;
    const y=-23+cycle*(sunset?357:292);
    const facing=Math.sin(t*1.5+i) > 0 ? 1 : -1;
    c.globalAlpha=Math.min(1,cycle*12,(1-cycle)*9)*.88;
    c.fillStyle=colors[i%3];
    pixel(c,x,y,2,1); pixel(c,x+facing,y-1,2,1);
    if(i%3===0)pixel(c,x+2*facing,y-2);
  }
  c.globalAlpha=1;
}

// Kingdom Overlook: a light evening breeze from the west carries a few leaves across and leaves faint gust streaks.
const leafColors=['#9a4722','#c4672c','#7a6a2a','#d8913a'];
function leaf(c,x,y,flip,big,color) {
  c.fillStyle=color;
  if(big){pixel(c,x,y,4,2);pixel(c,x+flip,y+2,4,1);pixel(c,x+(flip>0?3:-1),y-1,2,1);c.fillStyle='#4e2614';pixel(c,x+(flip>0?-1:4),y+1,1,2)}
  else{pixel(c,x,y,3,2);pixel(c,x+flip,y+2,2,1);c.fillStyle='#5a2c16';pixel(c,x+(flip>0?-1:3),y+1)}
}
function breeze(c,t,cam) {
  for (let i=0;i<9;i++) {
    const cycle=wrap(t*(.05+i*.004)+i*.137,1);
    const x=wrap(cycle*720+i*83-cam*.4,700)-30, y=40+wrap(i*67,190)+cycle*95+Math.sin(t*1.3+i*2.1)*9;
    c.globalAlpha=Math.min(1,cycle*10,(1-cycle)*10)*.95;
    leaf(c,x,y,Math.sin(t*3.1+i)>0?1:-1,false,leafColors[i%4]);
  }
  c.fillStyle='#fff3e0';
  for (let i=0;i<5;i++) {
    const life=wrap(t*.18+i*.21,1), len=22+(i*7)%20;
    const x=wrap(i*157+t*110-cam*.3,W+120)-60, y=60+i*45+Math.sin(t*.6+i)*6;
    c.globalAlpha=Math.sin(life*Math.PI)*.42;
    pixel(c,x,y,len,1); pixel(c,x+len*.4,y-1,Math.round(len*.5),1);
  }
  c.globalAlpha=1;
}
// A few larger leaves pass in front of the walkers, drifting down toward the meadow.
function breezeFront(c,t,cam) {
  for (let i=0;i<3;i++) {
    const cycle=wrap(t*(.07+i*.011)+i*.31,1);
    const x=wrap(cycle*760+i*241-cam*1.1,760)-60, y=150+i*38+cycle*130+Math.sin(t*1.7+i*1.9)*12;
    c.globalAlpha=Math.min(1,cycle*8,(1-cycle)*8);
    leaf(c,x,y,Math.sin(t*2.6+i*2)>0?1:-1,true,leafColors[(i+1)%4]);
  }
  c.globalAlpha=1;
}

function dust(c,t,cam,theme) {
  const dim = ['stone','mural','arena'].includes(theme);
  c.fillStyle=dim?'#cad1ad':'#ffe9b0';
  for (const m of motes.slice(0,7)) {
    const x=wrap(m.x + t*m.pace - cam*.067, W+8)-4;
    const y=wrap(m.y + Math.sin(t*.28+m.phase)*6 + t*m.pace*.23, 305);
    const band = theme === 'room' ? Math.abs(x-(340-y*.4))<102 :
      theme === 'beam' ? Math.abs(x-(120+y*.62))<94 : true;
    if(!band)continue;
    c.globalAlpha=(dim?.18:.4)*Math.max(0,Math.sin(t*.7+m.phase));
    pixel(c,x,y);
  }
  c.globalAlpha=1;
}

function water(c,t,x,y,w,color) {
  c.fillStyle=color;
  for(let i=0;i<10;i++){
    const phase=t*1.25+i*2.31;
    c.globalAlpha=Math.max(0,Math.sin(phase))*.55;
    pixel(c,x + wrap(i*43+Math.sin(phase*.4)*3,w),y+(i*7)%13,2+i%4);
  }
  c.globalAlpha=1;
}

function butterfly(c,t,x,y) {
  const xx=x+Math.cos(t*.65)*9, yy=y+Math.sin(t*.86)*5;
  c.fillStyle='#d8b660'; pixel(c,xx,yy);
  c.fillStyle='#e6cc85'; pixel(c,xx+1,yy+(Math.sin(t*9)>0?-2:0),2,2);
}

function lamp(c,t,x,y) {
  c.fillStyle='#ffd08c'; c.globalAlpha=.18+.15*Math.sin(t*5.2+Math.sin(t*7.3));
  pixel(c,x-2,y,4,2);pixel(c,x-1,y-2,2,5);c.globalAlpha=1;
}

function nightLights(c,t,cam) {
  c.fillStyle='#cce6eb';
  for(const [x,y] of stars){
    c.globalAlpha=Math.max(0,Math.sin(t*.55+x))*.65;pixel(c,x,y);
  }
  for (let i=0;i<8;i++) {
    const x=wrap(i*89+32+Math.sin(t*.5+i)*8-cam*.12,650)-5;
    const y=269+i%4*10+Math.sin(t*.74+i*.7)*5;
    const glow=Math.max(0,Math.sin(t*.8+i*1.55));
    c.fillStyle='#b7bb6f';c.globalAlpha=glow*.17; pixel(c,x-1,y-1,3,3);
    c.fillStyle='#e6d88e';c.globalAlpha=glow*.8; pixel(c,x,y);
  }
  c.globalAlpha=1;
}

// Rasterize the entire registered near plane once. Each camera frame then copies
// integer texels; GPU clipping cannot independently re-round two adjacent crops.
function registeredGround(key,image,width,ground,floor,terrain=null) {
  const prior=paintedGround.get(key);
  if(prior && prior.width===width && prior.ground===ground && prior.terrain===terrain) return prior;
  const sourceWidth=H*image.naturalWidth/image.naturalHeight;
  const scale=Math.max(width/sourceWidth,ground/floor,(H-ground)/(H-floor));
  const left=Math.round((width-sourceWidth*scale)/2), top=Math.round(ground-floor*scale);
  const layer=document.createElement('canvas');
  layer.width=width; layer.height=H;
  const paint=layer.getContext('2d');
  paint.imageSmoothingEnabled=false;
  // Sample large paintings on a common pixel grid. This quiets fine foliage
  // while keeping the silhouettes of doors, landmarks and actors legible.
  const plate=document.createElement('canvas'),ratio=.8;
  plate.width=Math.round(sourceWidth*ratio);plate.height=Math.round(H*ratio);
  const brush=plate.getContext('2d');brush.imageSmoothingQuality='high';
  brush.drawImage(image,0,0,plate.width,plate.height);
  paint.drawImage(plate,left,top,sourceWidth*scale,H*scale);
  // The pixelcore terrain is authored on this registered layer, world px for world px.
  if(terrain)paint.drawImage(terrain,0,0);
  const result={layer,width,ground,scale,left,top,terrain};
  if(paintedGround.size>=3) paintedGround.delete(paintedGround.keys().next().value);
  paintedGround.set(key,result);
  return result;
}

// One world pixel of travel moves both landmarks and actors by one screen pixel.
// Panoramas keep their aspect ratio. Their authored ground line meets the physics
// floor throughout the scene. The renderer applies cinematic zoom to the whole stage.
export function drawScenery(c,key,options={}) {
  const { time=0, camera=0, width=W, ground=294, reducedMotion=false } = options;
  const scene=scenes[key] || scenes.bedroom, terrain=terrainOf(key);
  if(!terrain)loadTerrain(key)
  // Development maps borrow a crop of another plate until their own art exists.
  if(scene.plate)key=scene.plate
  const image=plates.get(key);
  if (!image) {
    loadPlate(key);
    c.fillStyle='#171f20';c.fillRect(0,0,W,H);
    return;
  }
  if(scene.layers){
    c.save();c.imageSmoothingEnabled=false
    for(const [name,rate] of scene.layers){const img=image[name],w=Math.round(img.naturalWidth*H/img.naturalHeight)
      c.drawImage(img,-Math.round(rate==='fit'?camera*Math.max(0,w-W)/Math.max(1,width-W):camera*rate),0,w,H)}
    if(!reducedMotion){if(scene.air==='field'||scene.air==='breeze')flight(c,time,camera);if(scene.air==='breeze')breeze(c,time,camera);else if(['ruin','cave','pond'].includes(scene.air))leaves(c,time,camera,scene.air==='cave'?'ruin':scene.air);else dust(c,time,camera,scene.air)}
    c.restore();return
  }
  if(scene.panorama){
    // Authored adjoining panels have their painted ground registered to collision height.
    const widthOnStage=scene.plateWidth||width
    const scenicCamera=camera+(scene.offset||0)
    c.save();c.imageSmoothingEnabled=false
    c.drawImage(image,-Math.round(scenicCamera),0,widthOnStage,H)
    if(terrain)c.drawImage(terrain,-Math.round(scenicCamera),0)
    if(!reducedMotion){if(scene.air==='cave'||scene.air==='ruin')dust(c,time,camera,scene.air==='cave'?'stone':'ruin');else dust(c,time,camera,'field')}
    c.restore();return
  }
  const worldWidth=Math.max(W,width);
  const plane=registeredGround(key,image,worldWidth,ground,scene.floor,terrain);
  const offset=Math.round(camera), left=plane.left-offset;
  const {top,scale}=plane;
  c.save();
  c.imageSmoothingEnabled=false;
  c.drawImage(plane.layer,-offset,0);
  if(!reducedMotion) {
    // Screen-space wind, insects and distant birds have their own travel rates.
    // Light on stationary fixtures is drawn in the registered art coordinates.
    c.save();
    c.translate(left,top);
    c.scale(scale,scale);
    c.translate(scene.originalX || 0,0);
    if(scene.air==='village') water(c,time,1182,344,118,'#f6e2a0');
    if(scene.air==='pond') water(c,time,70,241,215,'#f3e9aa');
    if(scene.air==='shop'){lamp(c,time,181,78);lamp(c,time,494,109);}
    if(scene.air==='garden') butterfly(c,time,550,252);
    if(scene.air==='pond') butterfly(c,time,83,274);
    if(scene.air==='field') butterfly(c,time,136,253);
    c.restore();
    if(scene.air==='field')flight(c,time,camera);
    if(['pond','garden','ruin'].includes(scene.air)) leaves(c,time,camera,scene.air);
    if(scene.air==='night')nightLights(c,time,camera);
    if(scene.air==='field') drawGrass(c,time,camera,scene.air);
    else dust(c,time,camera,scene.air);
  }
  c.restore();
}

// Foreground parallax passes in front of the actors. Called in screen space.
export function drawForeground(c,key,camera=0,time=0,reducedMotion=false){
  const scene=scenes[key],image=plates.get(key)
  if(scene?.air==='breeze'&&!reducedMotion){c.save();breezeFront(c,time,camera);c.restore()}
  if(!scene?.front||!image?.front)return
  c.save();c.imageSmoothingEnabled=false;c.drawImage(image.front,-Math.round(camera*scene.front),0);c.restore()
}

export function drawTitleAir(c,time=0,reducedMotion=false) {
  const {width:w,height:h}=c.canvas;
  c.clearRect(0,0,w,h);
  const t=reducedMotion?0:time;
  c.save();
  c.translate(w*(.05+.055*Math.sin(t*.16)),h*(-.16+.035*Math.cos(t*.12)));
  c.rotate(-.32+.1*Math.sin(t*.12));
  c.scale(w*.68,h*.99);
  const light=c.createRadialGradient(0,0,0,0,0,1);
  light.addColorStop(0,'rgba(236,196,146,.44)');
  light.addColorStop(.48,'rgba(184,141,104,.16)');
  light.addColorStop(1,'rgba(152,116,94,0)');
  c.fillStyle=light;c.fillRect(-1,-1,2,2);
  c.restore();
}
// The loaded painting for a map, for effects that follow its contents (the river's water mask).
export function plateImage(key){const scene=scenes[key];const image=plates.get(scene?.plate||key);return image instanceof HTMLImageElement?image:null}
