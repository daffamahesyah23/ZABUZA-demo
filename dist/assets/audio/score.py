"""Render the original Elaris loops (pass cue names to render only those). Requires numpy, scipy, and ffmpeg.
Run from this directory. Score data uses sounding pitches and durations in beats.
"""
from pathlib import Path
import re
import subprocess
import tempfile
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io.wavfile import write

RATE = 32000
TAU = np.pi * 2
PITCH_CLASS = dict(zip("CDEFGAB", [0, 2, 4, 5, 7, 9, 11]))

# Each chord is voiced explicitly; a leading pitch is the independent bass.
# Blank portions of each measure remain silent in the melody.
SCORES = {
    "morning": (82, 4, "flute", "piano",
        ["D3/A3 D4 E4 F#4", "B2/A3 C#4 D4 F#4", "G2/A3 B3 D4 F#4", "A2/G3 A3 C#4 E4",
         "F#2/A3 C#4 E4 A4", "G2/B3 D4 E4 G4", "E3/G3 B3 D4 F#4", "A2/A3 B3 D4 E4"],
        ["r:1 F#5:1 E5:.5 D5:1.5", "A4:2 D5:1 F#5:1", "E5:1.5 D5:.5 B4:2", "r:2 A4:.5 B4:.5 C#5:1",
         "E5:1 A5:1 F#5:2", "G5:1.5 E5:.5 D5:2", "B4:1 D5:1 E5:1 B4:1", "A4:2 r:2"]),
    "lonely-minutes": (109, 3, "lute", "marimba",
        ["G2/B3 D4 E4 G4", "D3/A3 D4 F#4 A4", "E3/G3 B3 D4 E4", "C3/G3 B3 C4 E4",
         "B2/A3 B3 D4 F#4", "C3/G3 C4 E4 A4", "A2/G3 A3 C4 E4", "D3/A3 C4 D4 F#4"],
        ["B4:.5 D5:.5 G5:1 r:.5 E5:.5", "F#5:.75 A4:.25 D5:1 r:1", "G4:.5 B4:.5 E5:.5 G5:1 E5:.5",
         "D5:1.5 C5:1 r:.5", "r:.5 B4:.5 D5:.5 F#5:.5 A5:1", "G5:1 E5:1 C5:1",
         "E5:.75 C5:.25 B4:.5 A4:.5 C5:1", "D5:1.5 r:1.5"]),
    "ash": (64, 4, "cello", "piano",
        ["E2/B3 D4 E4 G4", "C3/G3 B3 D4 E4", "G2/A3 B3 D4 F#4", "D3/A3 C4 D4 F#4",
         "E2/G3 B3 D4 F#4", "A2/G3 A3 C4 E4", "C3/G3 B3 D4 G4", "B2/F#3 A3 B3 E4"],
        ["B3:3 A3:1", "G3:2 r:1 E4:1", "D4:2.5 B3:1.5", "A3:3 r:1",
         "G3:1 B3:1 F#4:2", "E4:2 C4:2", "D4:1 G3:2 r:1", "B3:3 r:1"]),
    "legend": (74, 4, "reed", "harp",
        ["D3/A3 D4 E4 F4", "Eb3/Bb3 D4 F4 G4", "C3/G3 C4 D4 F4", "G2/Bb3 D4 F4 A4",
         "Bb2/F3 A3 C4 D4", "F3/A3 C4 E4 G4", "Eb3/G3 Bb3 D4 G4", "A2/A3 Bb3 E4 G4"],
        ["r:1 A4:1 E5:1 F5:1", "G5:2 F5:1 D5:1", "E5:1.5 G4:.5 C5:2", "D5:3 r:1",
         "F5:1 D5:1 A4:1 C5:1", "E5:2 G5:1 A5:1", "G5:1 Bb4:1 D5:2", "E5:2 r:2"]),
    "meadow": (102, 4, "horn", "harp",
        ["A2/E3 A3 B3 C#4", "E3/G#3 B3 D#4 F#4", "F#2/A3 C#4 E4 F#4", "D3/A3 B3 D4 F#4",
         "A2/A3 C#4 E4 A4", "B2/A3 B3 D4 F#4", "D3/F#3 A3 C#4 E4", "E3/B3 D4 E4 G#4"],
        ["E4:1 A4:1 C#5:1 B4:.5 A4:.5", "B4:2 G#4:1 E4:1", "C#5:1.5 E5:.5 F#5:1 E5:1", "D5:2 A4:2",
         "E5:1.5 C#5:.5 A4:1 B4:1", "F#5:2 D5:1 C#5:1", "A4:1 B4:1 E5:2", "B4:2 r:2"]),
    "sanctuary": (58, 4, "bottle", "bell",
        ["D2/A3 C4 D4 E4", "D2/G3 A3 D4 F4", "Eb2/G3 Bb3 D4 F4", "C2/G3 Bb3 D4 E4",
         "D2/A3 C4 E4 A4", "G2/G3 Bb3 D4 E4", "Eb2/G3 Bb3 D4 G4", "A2/G3 A3 C4 E4"],
        ["r:2 A4:1 D5:1", "E5:3 r:1", "F5:1 Bb4:1 r:2", "G4:2 r:2",
         "A4:2 E5:2", "G5:1 D5:2 r:1", "Bb4:2 F5:1 G4:1", "A4:2 r:2"]),
    "guardian": (124, 4, "horn", "strings",
        ["D2/A3 C4 D4 F4", "Bb1/F3 A3 C4 D4", "G1/G3 Bb3 D4 F4", "A1/G3 A3 Bb3 E4",
         "D2/A3 D4 F4 A4", "F2/A3 C4 D4 E4", "Eb2/G3 Bb3 D4 F4", "A1/G3 A3 C#4 E4"],
        ["D4:.75 A4:.25 D5:1 r:.5 C5:.5 A4:1", "Bb4:1.5 F4:.5 A4:1 F4:1", "G4:.5 Bb4:.5 D5:1 F5:1 D5:1",
         "E5:2 A4:1 C#5:1", "F5:1 E5:.5 D5:.5 A4:1 D5:1", "A5:1.5 E5:.5 F5:2",
         "G5:.75 D5:.25 Bb4:1 G4:.5 Bb4:.5 D5:1", "C#5:2 A4:1 r:1"]),
    "promise": (67, 3, "piano", "piano",
        ["F3/A3 C4 E4 G4", "C3/G3 C4 D4 E4", "D3/A3 C4 D4 F4", "Bb2/F3 A3 C4 D4",
         "G2/G3 Bb3 D4 F4", "F3/A3 C4 D4 F4", "Bb2/F3 A3 C4 F4", "C3/G3 Bb3 C4 E4"],
        ["r:.5 A4:.5 C5:1.5 G4:.5", "E4:2 r:1", "F4:.5 A4:.5 D5:1.5 C5:.5", "A4:2 r:1",
         "D5:1 F5:1.5 D5:.5", "C5:1 A4:2", "F4:1 C5:1 Bb4:1", "G4:2 r:1"]),
    # Arunika: a bamboo-flute tune over marimba in G pentatonic, a village that still sings to itself.
    "arunika": (92, 4, "flute", "marimba",
        ["G2/D4 G4 A4 B4", "E3/G3 B3 D4 E4", "C3/G3 C4 D4 E4", "D3/A3 D4 E4 F#4",
         "G2/B3 D4 E4 G4", "A2/G3 A3 C4 E4", "C3/G3 B3 D4 E4", "D3/A3 C4 D4 E4"],
        ["D5:1 E5:.5 G5:.5 E5:1 D5:1", "B4:1.5 D5:.5 E5:2", "G5:1 E5:.5 D5:.5 B4:1 A4:1", "A4:2 r:1 D5:1",
         "E5:.5 G5:.5 A5:1 G5:1 E5:1", "D5:1.5 B4:.5 A4:2", "B4:1 D5:1 E5:.5 D5:.5 B4:1", "A4:1 G4:2 r:1"]),
    # The Abandoned District: D minor leaning on E flat, a harp ostinato and a slow pulse under a sparse reed.
    "abandoned": (70, 4, "reed", "harp",
        ["D2/A3 C4 D4 F4", "Eb2/G3 Bb3 D4 F4", "D2/A3 C4 F4 G4", "C2/G3 Bb3 Eb4 F4",
         "Bb1/F3 A3 D4 F4", "Eb2/G3 Bb3 C4 Eb4", "G1/G3 Bb3 D4 Eb4", "A1/G3 A3 C#4 E4"],
        ["r:1 A4:2 Bb4:1", "A4:3 r:1", "r:2 F4:1 G4:1", "Eb4:3 r:1",
         "r:1 D5:1.5 C5:.5 A4:1", "Bb4:3 r:1", "G4:1 A4:1 Bb4:1 D5:1", "C#5:3 r:1"]),
}


def note_number(name):
    letter, accident, octave = re.fullmatch(r"([A-G])([#b]?)([0-8])", name).groups()
    return 12 * (int(octave) + 1) + PITCH_CLASS[letter] + {"#":1, "b":-1, "":0}[accident]


def voice(name, note, length, rng):
    f = 440 * 2 ** ((note - 69) / 12)
    soft = name in {"piano", "lute", "harp", "bell", "marimba"}
    tail = .9 if soft else .35
    t = np.arange(max(2, int((length + tail) * RATE))) / RATE
    attack = {"cello":.21,"strings":.16,"horn":.09,"reed":.08,"flute":.095,"bottle":.13}.get(name, .004)
    envelope = (1-np.exp(-t/attack)) * np.exp(-np.maximum(0,t-length)/(tail/5))
    phase = TAU * f * t
    vibrato = .022 * f / 6 * np.minimum(1,t*2.5) * np.sin(TAU*5.48*t)
    if name in {"piano","lute","harp","marimba"}:
        partials = {"piano":[1,.58,.34,.14,.093,.045,.027],"lute":[1,.72,.42,.17,.09,.067],
                    "harp":[1,.5,.24,.115,.061],"marimba":[1,.08,.05,.56,.019,.03,.12]}[name]
        decay = {"piano":1.85,"harp":1.14,"marimba":.69,"lute":.72}[name]
        v = np.zeros_like(t)
        for h, share in enumerate(partials,1):
            p = phase * h * (1 + .00010*h*h)
            v += share * np.exp(-t*(.85+.36*h)/decay) * (.71*np.sin(p)+.29*np.sin(p*1.0015))
        if name == 'lute':
            v += .12 * rng.normal(0,1,len(t)) * np.exp(-t*300)
    elif name in {"flute","bottle","reed"}:
        p = phase + vibrato
        v = np.sin(p) + (.10 if name == "bottle" else .22)*np.sin(2*p) + (.28 if name == "reed" else .04)*np.sin(3*p)
        v *= .92+.08*np.sin(TAU*4*t)
        v += .035*sosfilt(butter(2,2600,fs=RATE,btype='low',output='sos'),rng.normal(0,1,len(t)))
    elif name == "bell":
        v = sum(a * np.sin(phase*h) * np.exp(-t*d) for h,a,d in [(1,1,1.85),(2.01,.45,2.6),(2.71,.11,3.2),(3.98,.24,2.8),(5.13,.065,4.8)])
    else:
        p = phase + vibrato*.66
        richness = {"cello":.68,"strings":.59,"horn":.49}[name]
        v = sum((richness**(h-1))*np.sin(p*h+.08*h) for h in range(1,8))
        if name == "strings":
            v = .58*v + .21*np.sin(p*1.004+.8) + .21*np.sin(p*.997+1.6)
    return (v * envelope).astype('float32')


def render(key, spec, folder):
    bpm, meter, lead, comp, chords, lines = spec
    beat = 60/bpm
    bars = len(chords)*2
    seconds = beat*bars*meter
    boundary = round(RATE*seconds)
    mix = np.zeros((boundary+RATE*5,2),'float32')
    rng = np.random.default_rng(list(SCORES).index(key)+961)

    def play(when, tone, pitch, duration, amplitude, pan):
        start = max(0, round((when*beat + rng.uniform(0,.012))*RATE))
        samples = voice(tone, pitch if isinstance(pitch,int) else note_number(pitch),duration*beat,rng)
        limit = min(len(samples), len(mix)-start)
        pan_pair = np.array([np.cos((pan+1)*np.pi/4), np.sin((pan+1)*np.pi/4)])
        mix[start:start+limit] += samples[:limit,None]*pan_pair*amplitude*rng.uniform(.93,1.04)

    for i in range(bars):
        n = i % len(chords)
        base = i*meter
        bass, chord = chords[n].split('/')
        harmony = chord.split()
        dynamics = .87+.13*np.sin(np.pi*(i+.5)/bars)
        play(base, 'cello' if key in {'ash','legend','sanctuary','guardian','meadow','abandoned','arunika'} else 'piano',bass, meter*.86,.135*dynamics,-.15)
        if key == 'guardian':
            for off in (0,.75,1.5,2,2.5,3.5):
                play(base+off,"strings",note_number(bass)+12,.34,.15,-.45)
            for off,velocity in ((0,.34),(1.5,.12),(2,.23),(3.5,.16)):
                t = np.arange(int(RATE*.7))/RATE
                drum = np.sin(TAU*(55*t+1.8*(1-np.exp(-t*17))))*np.exp(-t*8)
                drum += .18*rng.normal(size=len(t))*np.exp(-t*45)
                drum *= 1-np.exp(-t*520)
                idx = round((base+off)*beat*RATE)
                mix[idx:idx+len(t)] += drum[:,None]*velocity
        if key in {'ash','sanctuary','legend','meadow','guardian','abandoned','arunika'}:
            for j,p in enumerate(harmony[:3]):
                play(base+.05+j*.023, 'strings', p, meter*.96, .025 if key in ('sanctuary','arunika') else .047, -.65+j*.61)
        if key == 'abandoned':
            # a muffled heartbeat on one and the and of one, quieter on the half bar
            for off,velocity in ((0,.16),(.42,.1),(2,.08),(2.42,.05)):
                t = np.arange(int(RATE*.5))/RATE
                drum = np.sin(TAU*(46*t+1.2*(1-np.exp(-t*14))))*np.exp(-t*10)*(1-np.exp(-t*400))
                idx = round((base+off)*beat*RATE)
                mix[idx:idx+len(t)] += drum[:,None]*velocity

        figures = {
            'morning':[(0,0),(.75,2),(1.5,1),(2.5,3),(3,2)],
            'lonely-minutes':[(.5,1),(1,3),(1.5,0),(2,2),(2.5,1)],
            'ash':[(.5,1),(2.5,3)],
            'legend':[(0,0),(.5,2),(1,3),(2,1),(2.5,3),(3.5,2)],
            'meadow':[(0,0),(.5,1),(1,2),(1.5,3),(2.5,1),(3,3),(3.5,2)],
            'sanctuary':[(1.5,1),(3,3)] if n%2==0 else [(2,2)],
            'guardian':[(0,1),(.75,0),(1.5,2),(2,0),(3,2),(3.5,1)],
            'promise':[(0,0),(.75,1),(1.5,3),(2.25,2)] if n%2==0 else [(0,0),(1,1),(2,2)],
            'arunika':[(0,0),(.5,2),(1,1),(1.5,3),(2.5,2),(3,1),(3.5,3)],
            'abandoned':[(0,0),(.75,1),(1.5,0),(2.25,1),(3,0),(3.5,3)]
        }[key]
        for off,j in figures:
            play(base+off,comp,harmony[j],.67 if comp!='bell' else 1.2, .10 if key=='guardian' else .083, -.38+j*.20)

        pos = 0
        for event in lines[n].split():
            pitch, span = event.split(':')
            span = float(span)
            if pitch != 'r':
                play(base+pos,lead,pitch,span*(.83 if key=='lonely-minutes' else .91),.21*dynamics,-.06)
                if i>=len(chords) and key in ('meadow','guardian','legend') and span>=1:
                    play(base+pos+.035,'flute',note_number(pitch)+12,span*.8,.049,.32)
            pos += span
        assert abs(pos-meter) < .01, (key, n, pos)
        if i>=len(chords) and key in ('morning','lonely-minutes','promise','ash','arunika'):
            play(base+meter-.5,'harp',harmony[(n+1)%4],.4,.065,.66)

    # Circular early reflections preserve the tail over the exact loop boundary.
    tail_length = len(mix)-boundary
    mix[:tail_length] += mix[boundary:]
    dry = mix[:boundary].copy()
    for delay, strength in ((.059,.100),(.103,.088),(.183,.066),(.286,.052),(.431,.045),(.659,.029),(.814,.019),(.977,.013)):
        mix[:boundary] += np.roll(dry[:,::-1],round(RATE*delay),axis=0)*strength
    result = mix[:boundary]
    result *= .78/max(.62,np.max(np.abs(result)))
    pcm = (np.tanh(result*1.06)*30000).astype('<i2')
    with tempfile.TemporaryDirectory() as temp:
        wav = Path(temp)/'loop.wav'
        write(wav,RATE,pcm)
        subprocess.run(['ffmpeg','-v','error','-y','-i',str(wav),'-c:a','libvorbis','-q:a','3','-map_metadata','-1',str(folder/(key+'.ogg'))],check=True)
    print(key,round(seconds,2),'seconds',flush=True)


if __name__=='__main__':
    import sys
    for cue, score in SCORES.items():
        if len(sys.argv) < 2 or cue in sys.argv[1:]:
            render(cue, score, Path(__file__).parent)
