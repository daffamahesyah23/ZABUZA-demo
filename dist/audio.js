// The score loops are pre-rendered stereo performances; ambience and short foley
// are synthesized here so dialogue, weather, footsteps, and music can mix separately.
const cues = {
  forge:'forge',dawn:'hillside',ferrybank:'hillside',everwold:'everwold',cave1:'caves',cave2:'caves',cave3:'caves',supplies:'supplies',arunika:'arunika',arunikaHomes:'arunika',arunikaWater:'arunika',arunikaForge:'arunika',arunikaDistrict:'abandoned',heartwood:'underroot',heartwoodShrine:'underroot',heartwoodScales:'underroot',heartwoodWorks:'underroot',heartwoodPath:'heartwood',chamber:'rootbound',sealed:'first-seal',overlook:'overlook',
  // Chapter III has its own score; the night outside the walls returns to the campfire theme of the first night.
  royalroad:'royalroad',sendang:'sendang',sendangSpring:'sendang',capitalGate:'capital',capitalSquare:'capital',capitalHealing:'capital',capitalArchive:'archive',engineChannels:'engine',engineThreads:'engine',engineSeal:'engine',palaceThrone:'crown',palacePrison:'givers',capitalNight:'promise',
  menu: 'promise', title: 'promise', bedroom: 'morning', village: 'morning',
  tree: 'lonely-minutes', healer: 'ash', shop: 'legend', meadow: 'meadow', ridge: 'meadow', trail: 'meadow',
  exterior: 'sanctuary', sequence: 'sanctuary', light: 'sanctuary', passage: 'sanctuary',
  arena: 'guardian', boss: 'guardian', night: 'promise', ending: 'promise', complete: 'promise'
};
const defaults = { music: .64, ambience: .62, sfx: .78, dialogue: .48 };
const levels = { ...defaults };
let ctx, buses, noiseBuffer, activeTrack, trackRequest = 0, pendingCue;
let location = 'menu', bed, ambienceTimer, ambienceVariation = 0;
let lastTalk = -1;
const unit = v => Math.max(0, Math.min(1, v));
const rand = (low, high) => low + Math.random() * (high - low);
const midi = n => 440 * 2 ** ((n - 69) / 12);

function disconnectAfter(source, ...nodes) {
  source.onended = () => {
    source.disconnect();
    for (const node of nodes) node.disconnect();
  };
}

function tone(hz, endHz, duration, amp, type = 'sine', bus = 'sfx', delay = 0, attack = .006) {
  const start = ctx.currentTime + .004 + delay;
  const oscillator = ctx.createOscillator();
  const envelope = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(hz, start);
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, endHz), start + duration);
  envelope.gain.setValueAtTime(.00003, start);
  envelope.gain.exponentialRampToValueAtTime(Math.max(.00004, amp), start + Math.min(attack, duration*.4));
  envelope.gain.exponentialRampToValueAtTime(.00003, start + duration);
  oscillator.connect(envelope).connect(buses[bus]);
  disconnectAfter(oscillator, envelope);
  oscillator.start(start);
  oscillator.stop(start + duration + .01);
}

function noise(duration, amp, frequency, endFrequency, resonance = .7, bus = 'sfx', delay = 0) {
  const start = ctx.currentTime + delay + .004;
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = noiseBuffer;
  source.loop = true;
  filter.type = 'bandpass';
  filter.Q.value = resonance;
  filter.frequency.setValueAtTime(frequency, start);
  filter.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
  gain.gain.setValueAtTime(.00003, start);
  gain.gain.exponentialRampToValueAtTime(amp, start + Math.min(.014, duration*.2));
  gain.gain.exponentialRampToValueAtTime(.00003, start + duration);
  source.connect(filter).connect(gain).connect(buses[bus]);
  disconnectAfter(source, filter, gain);
  source.start(start, rand(0, 1.5));
  source.stop(start + duration + .015);
}

function chime(notes, bus, amp, spacing = .082) {
  notes.forEach((n, i) => {
    const f = midi(n);
    tone(f, f*.999, .53, amp, 'sine', bus, i*spacing);
    tone(2.012*f, 2*f, .19, amp*.33, 'sine', bus, i*spacing);
  });
}

function stoneKnock(delay, strength = 1) {
  noise(.069, .43*strength, 1280, 230, .69, 'sfx', delay);
  tone(145, 67, .155, .22*strength, 'triangle', 'sfx', delay);
}

function sealSlide() {
  // Grit catches twice in the slide, then the plinth settles into its socket.
  noise(.31, .42, 1010, 420, .85);
  noise(.28, .25, 1510, 570, 1.15, 'sfx', .11);
  tone(93, 70, .38, .11, 'triangle');
  stoneKnock(.34, .83);
}

function stoneGate() {
  stoneKnock(0, .94);
  tone(62, 38, 1.55, .36, 'sine', 'sfx', .07, .15);
  for (const [delay, pitch] of [[.10, 305], [.37, 410], [.62, 326], [.95, 238]]) {
    noise(.46, .39, pitch*2, pitch, .66, 'sfx', delay);
  }
  stoneKnock(1.38, 1.04);
  stoneKnock(1.54, .42);
}

function mirrorTurn() {
  noise(.17, .24, 2350, 1490, 2.8);
  tone(780, 962, .17, .053, 'triangle', 'sfx', .014, .027);
  noise(.036, .35, 3950, 1820, .91, 'sfx', .165);
  tone(1355, 1310, .18, .105, 'sine', 'sfx', .17);
  tone(3216, 3170, .093, .035, 'sine', 'sfx', .17);
}

function sunDoor() {
  // A struck bronze disk blooms slowly into two sympathetic overtones.
  noise(.054, .30, 2300, 710);
  for (const [hz, amp, length, delay] of [
    [294, .24, 2.40, 0], [608, .10, 1.75, 0], [832, .074, 1.26, 0],
    [1174, .084, 1.62, .13], [1480, .051, 1.29, .26]
  ]) {
    tone(hz*1.006, hz, length, amp, 'sine', 'sfx', delay, .017);
  }
}

function guardianDissolve() {
  tone(112, 34, 1.49, .38, 'triangle', 'sfx', 0, .04);
  noise(.75, .58, 920, 120, .53);
  for (const [delay, strength] of [[.21, .83], [.39, .74], [.61, .55], [.94, .39], [1.35, .26]]) {
    stoneKnock(delay, strength);
  }
  for (const [delay, hz] of [[.63, 523], [.88, 784], [1.16, 1047], [1.43, 1319]]) {
    tone(hz*1.008, hz, .91, .071, 'sine', 'sfx', delay, .095);
  }
}

function bladeClash(delay = 0) {
  // A hard edge strike excites several inharmonic steel modes. The closest
  // pair beats audibly as the initial high-frequency contact dies away.
  noise(.048, .73, 5100, 1650, .78, 'sfx', delay);
  tone(184, 83, .14, .23, 'triangle', 'sfx', delay);
  for (const [hz, gain, decay] of [
    [583, .20, .53], [936, .18, .48], [946, .078, .42],
    [1628, .12, .37], [2492, .086, .26], [3981, .052, .16]
  ]) {
    tone(hz*1.012, hz, decay, gain, 'sine', 'sfx', delay, .002);
  }
  tone(955, 943, .31, .055, 'sine', 'sfx', delay+.073);
}

function bladeFracture(delay = 0) {
  // A brittle two-stage snap leads into uneven slivers skittering on stone.
  noise(.044, .79, 4290, 970, .70, 'sfx', delay);
  tone(822, 317, .066, .25, 'triangle', 'sfx', delay, .002);
  noise(.071, .54, 2680, 520, .88, 'sfx', delay+.043);
  tone(235, 75, .14, .22, 'triangle', 'sfx', delay+.046);
  for (const [offset, hz, gain] of [
    [.114, 2420, .14], [.181, 1735, .12], [.288, 2675, .088],
    [.414, 1338, .084], [.57, 1894, .062], [.765, 1162, .042]
  ]) {
    noise(.029, gain*1.6, hz*1.35, hz*.72, 1.2, 'sfx', delay+offset);
    tone(hz*1.027, hz, .18, gain, 'sine', 'sfx', delay+offset, .002);
    tone(hz*1.50, hz*1.47, .10, gain*.32, 'sine', 'sfx', delay+offset);
  }
}

function volumeSettings(values = {}) {
  for (const bus of Object.keys(defaults)) {
    const value = values[bus];
    if (typeof value === 'number' && Number.isFinite(value)) levels[bus] = unit(value);
    if (ctx) buses[bus].gain.setTargetAtTime(levels[bus], ctx.currentTime, .022);
  }
}

function fadeTrack(track, seconds) {
  if (!track) return;
  const now = ctx.currentTime;
  const gain = track.fade.gain;
  if (typeof gain.cancelAndHoldAtTime === 'function') gain.cancelAndHoldAtTime(now);
  else {
    const current = gain.value;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(current, now);
  }
  gain.linearRampToValueAtTime(0, now + seconds);
  track.source.stop(now + seconds + .05);
}

async function playCurrentCue() {
  if (!ctx || ctx.state !== 'running') return;
  const cue = cues[location] || 'morning';
  if (cue === pendingCue) return;
  const id = ++trackRequest;
  pendingCue = cue;
  if (activeTrack?.cue === cue) return;
  try {
    const response = await fetch(new URL('./assets/audio/' + cue + '.ogg', import.meta.url));
    if (!response.ok) throw new Error('Missing score ' + cue);
    const bytes = await response.arrayBuffer();
    if (id !== trackRequest) return;
    const buffer = await ctx.decodeAudioData(bytes);
    if (id !== trackRequest) return;
    const source = ctx.createBufferSource();
    const fade = ctx.createGain();
    source.buffer = buffer;
    source.loop = true;
    const now = ctx.currentTime;
    fade.gain.setValueAtTime(0, now);
    fade.gain.linearRampToValueAtTime(.72, now + 1.32);
    source.connect(fade).connect(buses.music);
    disconnectAfter(source, fade);
    fadeTrack(activeTrack, 1.18);
    activeTrack = { cue, source, fade };
    source.start(now);
  } catch (error) {
    if (id === trackRequest) pendingCue = undefined;
    console.warn('Score playback unavailable.', error);
  }
}

function ambienceKind() {
  if (['bedroom','village','tree','meadow','ridge','trail','healer','exterior','menu','title','dawn','ferrybank','arunika','arunikaHomes','arunikaWater','arunikaForge','arunikaDistrict','everwold','overlook','supplies','forge','heartwoodPath','royalroad','sendang','sendangSpring','capitalGate','capitalSquare','capitalNight'].includes(location)) return 'outdoor';
  if (['night','ending','complete'].includes(location)) return 'night';
  if (location === 'shop') return 'shop';
  return 'cavern';
}

function scatterAmbience() {
  if (!ctx || ctx.state !== 'running' || document.hidden) return;
  const kind = ambienceKind();
  const beat = ambienceVariation++;
  if (kind === 'outdoor') {
    if (beat % 3 !== 1) {
      const f = rand(1700, 2750);
      tone(f, f*1.32, .10, .032, 'sine', 'ambience', .02, .027);
      tone(f*1.38, f*.91, .13, .025, 'sine', 'ambience', .14, .03);
      if (beat%4===2) tone(f*.83, f*1.04, .095, .024, 'sine', 'ambience', .39);
    } else noise(1.1, .075, 800, 280, .5, 'ambience');
    if (location === 'village' && beat%4===3) chime([76, 72], 'ambience', .015, .22);
    // The Overlook's evening breeze: a soft gust that rises and falls.
    if (location === 'overlook' && beat%2===0) { noise(2.2, .035, 380, 620, .5, 'ambience'); noise(1.8, .028, 620, 300, .5, 'ambience', .6); }
  } else if (kind === 'night') {
    for (let i=0; i<4; i++) {
      const freq = rand(3370,3460);
      tone(freq, freq*.99, .077, .015, 'sine', 'ambience', i*.15);
    }
    noise(.044, .13, 2400, 440, .65, 'ambience', rand(.08,.9));
  } else if (kind === 'cavern') {
    const f = rand(580, 740);
    tone(f*.75,f,.11,.034,'sine','ambience');
    tone(f*.75,f,.12,.009,'sine','ambience',.19);
  } else noise(.46, .034, 310, 125,.55,'ambience');
}

function setAmbience() {
  if (!ctx) return;
  clearTimeout(ambienceTimer);
  const kind = ambienceKind();
  const bandwidth = {outdoor:410, night:600, cavern:175, shop:260}[kind];
  const amp = {outdoor:.10,night:.051,cavern:.13,shop:.045}[kind];
  bed.filter.frequency.setTargetAtTime(bandwidth,ctx.currentTime,.8);
  bed.gain.gain.setTargetAtTime(amp,ctx.currentTime,.6);
  const recur = () => {
    scatterAmbience();
    ambienceTimer = setTimeout(recur, rand(kind==='night'?850:2100,kind==='night'?2150:5200));
  };
  ambienceTimer = setTimeout(recur, 680);
}

async function unlock() {
  if (!ctx) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try { ctx = new Audio(); } catch { return; }
    buses = {};
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -12;
    limiter.knee.value = 9;
    limiter.ratio.value = 4;
    limiter.connect(ctx.destination);
    for (const name of Object.keys(defaults)) {
      buses[name] = ctx.createGain();
      buses[name].gain.value = levels[name];
      buses[name].connect(limiter);
    }
    noiseBuffer = ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
    const samples = noiseBuffer.getChannelData(0);
    for (let i=0; i<samples.length; i++) samples[i] = Math.random()*2-1;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    gain.gain.value = 0;
    source.loop = true;
    source.buffer = noiseBuffer;
    filter.type = 'lowpass';
    filter.Q.value = .44;
    source.connect(filter).connect(gain).connect(buses.ambience);
    source.start();
    bed = { source, filter, gain };
    setAmbience();
  }
  if (ctx.state === 'suspended') {
    try { await ctx.resume(); } catch { return; }
  }
  await playCurrentCue();
}

function scene(key) {
  if (key === location) return;
  location = key;
  setAmbience();
  void playCurrentCue();
}

function fx(key = '') {
  if (!ctx || ctx.state !== 'running') return;
  const k = String(key).toLowerCase();
  if (k.startsWith('talk') || k.startsWith('dialog')) {
    if (ctx.currentTime-lastTalk < .078) return;
    lastTalk = ctx.currentTime;
    const f = k.includes('daffa')?168:k.includes('wiryo')?142:k.includes('guard')?128:k.includes('tarno')?150:k.includes('harsa')?132:k.includes('ratna')?228:k.includes('wisesa')?176:k.includes('pranata')?146:k.includes('karta')?138:k.includes('sumi')?196:k.includes('ayu')?248:k.includes('sekar')?205:k.includes('gendis')?300:k.includes('edrin')?122:k.includes('healer')?185:235;
    tone(f*rand(.96,1.04),f*.91,.058,.072,'triangle','dialogue');
    return;
  }
  if (k.startsWith('step') || k === 'footstep') {
    const [low,high] = k.includes('stone')?[610,2000]:k.includes('wood')?[155,980]:[320,3800];
    noise(.095,.28,high,low,.54);
    tone(low*.68,low*.36,.052,.082,'sine');
    return;
  }
  switch (k) {
    case 'gear-click': tone(210,115,.065,.11,'triangle');noise(.055,.13,2300,750,.66);break;
    // The records board: a sheet slid across the desk, a brass tack pressed into cork, the wax seal coming down.
    case 'paper': noise(.17,.16,3200,5600,.45);noise(.09,.08,1800,2600,.5,'sfx',.07);break;
    case 'pin': tone(1320,1040,.035,.06,'square');noise(.04,.1,4200,2400,.6);break;
    case 'stamp': noise(.14,.38,620,160,.9);tone(118,66,.16,.17,'triangle');break;
    case 'valve': noise(.22,.23,1500,490,.85);tone(340,175,.15,.065,'triangle');break;
    // A pipe section clunks a quarter turn in its collar; water finding a new run gurgles through it.
    case 'pipe-turn': tone(260,190,.05,.09,'square','sfx',.0);noise(.06,.16,1800,900,.7);tone(520,470,.035,.05,'triangle','sfx',.03);break;
    case 'pipe-fill': noise(.34,.2,900,1700,.6);tone(420,620,.12,.04,'sine','sfx',.05);tone(560,780,.1,.035,'sine','sfx',.14);break;
    case 'water-flow': noise(.92,.35,1950,460,.58);noise(.68,.23,2400,860,.5);break;
    case 'lift-start': stoneKnock(0,.6);stoneKnock(.22,.38);tone(94,158,.76,.11,'triangle');break;
    case 'root-split': noise(.17,.45,3200,410,.9);tone(120,55,.18,.13,'triangle');break;
    case 'binding-break': noise(.15,.54,3400,600,.95);tone(940,570,.22,.14,'triangle');break;
    case 'rush-charge': tone(220,440,.22,.07,'triangle');tone(660,990,.2,.04,'sine');break;
    case 'rush': noise(.16,.5,900,5200,.7);tone(520,260,.18,.1,'sawtooth');tone(990,1480,.12,.05,'triangle');break;
    case 'crescent': noise(.23,.48,620,3600,.8);tone(380,165,.24,.12,'triangle');break;
    case 'stone': stoneKnock(0,.6);break;
    // The rift beyond the Heartwood gate: the ground growls, the air tears open, it drags, it spits them out below.
    case 'rumble': noise(1.5,.55,190,55,.7);tone(48,36,1.4,.32,'sine');break;
    case 'portal-open': noise(1.1,.42,320,2600,.6);tone(110,230,1,.14,'triangle');tone(660,990,.8,.05,'sine','sfx',.3);break;
    case 'portal-pull': noise(1.7,.5,600,3900,.5);tone(220,880,1.6,.1,'sine');tone(330,1320,1.2,.05,'triangle','sfx',.35);break;
    case 'portal-out': noise(.6,.42,2600,380,.7);tone(880,300,.5,.09,'triangle');break;
    case 'portal-hum': tone(82,80,1.3,.07,'sine');tone(164,167,1.3,.03,'triangle');noise(1.2,.07,900,1150,.9);break;
    case 'portal-close': tone(900,200,.4,.08,'sine');noise(.35,.3,3000,300,.7);tone(140,70,.18,.18,'triangle','sfx',.32);break;
    // Swallowed by the rift: a sucking rush that drops away, a deep thump as the light closes over them.
    case 'portal-enter': noise(.9,.55,4200,240,.8);tone(740,90,.75,.12,'sawtooth');tone(55,38,.6,.22,'sine','sfx',.18);tone(1320,2400,.35,.04,'sine','sfx',.05);break;
    // The passage itself: a long rising tunnel of wind and two drifting tones that never quite agree.
    case 'portal-travel': noise(2.2,.4,300,5200,.6);tone(98,196,2.1,.09,'triangle');tone(103,207,2.1,.07,'sine');chime([74,81,86,93],'sfx',.05,.22);break;
    // Another place: a low hum that wavers, a glassy shimmer far off, the sound of air that is not quite air.
    case 'otherworld': tone(61,58,3.2,.09,'sine','sfx',0,.6);tone(122,119,3.2,.04,'triangle','sfx',.2,.8);tone(1975,1940,2.4,.012,'sine','sfx',.4,.9);noise(3,.06,700,820,.95,'sfx',.3);break;
    case 'portal-flash': noise(.5,.3,1800,6000,.5);chime([86,93,98],'sfx',.07,.05);break;
    case 'whoosh': noise(.45,.36,500,3600,.6);tone(300,900,.35,.06,'sine');break;
    case 'cart-roll': noise(.32,.22,380,160,.9);tone(70,58,.28,.12,'triangle');tone(410,520,.09,.025,'sawtooth','sfx',.16);break;
    case 'thud': noise(.2,.5,600,90,.8);tone(90,45,.2,.26,'triangle');break;
    // A lily warden's shield turning a blade: a bright ring of brass over a dull knock, then the plate shattering under Crescent Break.
    case 'clang': tone(1180,1140,.32,.07,'triangle');tone(1770,1720,.22,.035,'sine','sfx',.01);noise(.09,.3,3400,1600,.9);tone(160,110,.08,.12,'triangle');break;
    case 'shield-break': noise(.32,.55,3600,500,.9);tone(1320,420,.3,.1,'triangle');tone(880,300,.26,.07,'sawtooth','sfx',.05);stoneKnock(.12,.45);break;
    case 'rustle': noise(.8,.15,2500,4200,.5);noise(.5,.1,3200,2200,.6,'sfx',.3);break;
    // Harun's key: the bit scraping into the lock, the wards giving, the root lattice creaking and burning away.
    case 'key-insert': noise(.2,.3,3200,1500,.8);tone(1400,1100,.08,.05,'square','sfx',.12);break;
    case 'key-turn': stoneKnock(0,.5);tone(620,420,.06,.09,'square');tone(480,360,.06,.08,'square','sfx',.16);break;
    case 'root-creak': tone(88,142,.7,.08,'sawtooth');tone(120,96,.5,.05,'sawtooth','sfx',.3);noise(.6,.12,700,1400,.8);break;
    case 'ember': noise(.5,.2,4200,6400,.4);noise(.3,.12,5200,3800,.5,'sfx',.22);break;
    case 'blade-break':
      noise(.083,.57,4200,950,1.1);tone(2050,690,.16,.19,'triangle');
      tone(1310,1230,.4,.105,'sine','sfx',.046);tone(954,774,.21,.09,'triangle','sfx',.14);
      tone(1110,1070,.18,.07,'sine','sfx',.55);break;
    case 'menu': case 'move': case 'select': tone(540,700,.054,.086,'sine'); break;
    case 'confirm': case 'interact': chime([68,75], 'sfx', .092); break;
    case 'cancel': case 'back': tone(520,310,.12,.093); break;
    case 'jump': noise(.11,.20,700,1450,.65); break;
    case 'land': noise(.13,.32,960,180); tone(135,78,.095,.12); break;
    case 'light': case 'attack': case 'slash': noise(.18,.49,550,3000,1.05); break;
    case 'heavy': noise(.29,.63,360,2600,.8); tone(155,73,.25,.15,'triangle'); break;
    case 'dodge': noise(.22,.37,1650,440,.47); break;
    case 'hit': case 'hurt': case 'damage': noise(.14,.50,2200,170,.67); tone(141,49,.155,.30,'triangle'); break;
    case 'block': tone(285,122,.43,.22,'triangle'); tone(681,653,.42,.16); tone(1026,991,.22,.102); noise(.23,.48,2800,240,.6); break;
    case 'blade-clash': bladeClash(); break;
    case 'blade-fracture': bladeFracture(); break;
    case 'boss': case 'slam': case 'stomp': noise(.83,.97,790,42,.54); tone(102,32,.81,.55); break;
    case 'puzzle': case 'rune': chime([62,69,76], 'sfx', .16,.115); break;
    case 'wrong': case 'locked': tone(142,109,.23,.14,'triangle'); break;
    case 'seal-slide': sealSlide(); break;
    case 'seed-complete': chime([62, 69, 74], 'sfx', .12, .116); break;
    case 'seed-fail':
      // The failed planting sequence drops back through three hollow sockets.
      for (const [delay, hz] of [[0, 244], [.115, 185], [.25, 124]]) {
        tone(hz, hz*.83, .21, .14, 'triangle', 'sfx', delay);
        noise(.058, .18, 670, 260, .85, 'sfx', delay);
      }
      break;
    case 'stone-gate': stoneGate(); break;
    case 'mirror-turn': mirrorTurn(); break;
    case 'sun-door': sunDoor(); break;
    case 'qte-cue':
      tone(392, 415, .15, .19, 'triangle');
      tone(587, 622, .22, .22, 'triangle', 'sfx', .14);
      break;
    case 'qte-success':
      noise(.20, .45, 920, 3800, .8);
      chime([74, 81, 86], 'sfx', .18, .071);
      tone(1760, 1752, .68, .076, 'sine', 'sfx', .14);
      break;
    case 'boss-dissolve': guardianDissolve(); break;
    case 'pickup': case 'item': case 'reward': chime([69,76,79,83], 'sfx', .145,.079); break;
    case 'claim':
      // Claiming a quest object: a cloth-and-hand rustle, a soft wooden knock, then a rising sparkle.
      noise(.09, .16, 1200, 3400, .9);
      tone(196, 140, .09, .16, 'triangle', 'sfx', .03);
      chime([76, 83, 88], 'sfx', .11, .058);
      tone(2637, 2620, .42, .035, 'sine', 'sfx', .2);
      break;
    case 'potion': chime([64,67,74], 'sfx', .12,.057); noise(.21,.09,740,1430); break;
    case 'door': noise(.43,.25,450,160,2.1); tone(189,91,.25,.095,'triangle'); break;
    case 'save': chime([69,76], 'sfx', .054,.073); break;
    case 'victory': case 'win': chime([62,69,73,76,81], 'sfx', .205,.135); break;
    case 'defeat': chime([62,57,55,50], 'sfx', .124,.15); break;
    default: break;
  }
}

export const sound = { unlock, scene, fx, volumes: volumeSettings };
