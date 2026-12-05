// The score loops are pre-rendered stereo performances; ambience and short foley
// are synthesized here so dialogue, weather, footsteps, and music can mix separately.
const cues = {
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
  if (['bedroom','village','tree','meadow','ridge','trail','healer','exterior','menu','title'].includes(location)) return 'outdoor';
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
    const f = k.includes('daffa')?168:k.includes('edrin')?122:k.includes('healer')?185:235;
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
    case 'boss': case 'slam': case 'stomp': noise(.83,.97,790,42,.54); tone(102,32,.81,.55); break;
    case 'puzzle': case 'rune': chime([62,69,76], 'sfx', .16,.115); break;
    case 'wrong': case 'locked': tone(142,109,.23,.14,'triangle'); break;
    case 'pickup': case 'item': case 'reward': chime([69,76,79,83], 'sfx', .145,.079); break;
    case 'potion': chime([64,67,74], 'sfx', .12,.057); noise(.21,.09,740,1430); break;
    case 'door': noise(.43,.25,450,160,2.1); tone(189,91,.25,.095,'triangle'); break;
    case 'save': chime([69,76], 'sfx', .054,.073); break;
    case 'victory': case 'win': chime([62,69,73,76,81], 'sfx', .205,.135); break;
    case 'defeat': chime([62,57,55,50], 'sfx', .124,.15); break;
    default: break;
  }
}

export const sound = { unlock, scene, fx, volumes: volumeSettings };
