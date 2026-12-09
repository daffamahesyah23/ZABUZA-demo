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
    # ---- Chapter II: every scene has its own cue; none reuses a Chapter I loop. ----
    # Campfire Hill and the river crossing: a reed over a rolling lute in F lydian, a clear new morning.
    "hillside": (84, 3, "reed", "lute",
        ["F2/A3 C4 E4 G4", "G2/B3 D4 E4 G4", "A2/A3 C4 E4 G4", "D3/A3 C4 D4 F4",
         "Bb2/F3 A3 D4 F4", "C3/G3 Bb3 C4 E4", "F2/A3 C4 F4 G4", "C3/G3 C4 D4 E4"],
        ["C5:1 F5:1 G5:1", "B4:1.5 D5:.5 G5:1", "E5:2 C5:1", "D5:1 F5:.5 E5:.5 D5:1",
         "D5:1.5 C5:.5 A4:1", "Bb4:1 G4:1 C5:1", "A4:1 C5:1 F5:1", "E5:2 r:1"]),
    # Everwold Forest: a flute in E dorian over a lute that never stops walking.
    "everwold": (96, 4, "flute", "lute",
        ["E2/B3 D4 E4 G4", "A2/G3 A3 C#4 E4", "C3/G3 B3 D4 E4", "D3/A3 D4 F#4 A4",
         "E2/G3 B3 D4 F#4", "G2/B3 D4 F#4 A4", "A2/E3 G3 C#4 E4", "B2/F#3 A3 B3 D4"],
        ["E5:1 G5:.5 F#5:.5 E5:1 B4:1", "C#5:2 A4:1 E5:1", "D5:1.5 B4:.5 G4:2", "F#4:1 A4:1 D5:2",
         "E5:.5 F#5:.5 G5:1 B5:1 A5:1", "F#5:2 D5:1 B4:1", "C#5:1 E5:1 A4:1 C#5:1", "B4:3 r:1"]),
    # Everwold Caves: a low cello line in C# minor, marimba drops and falling water.
    "caves": (56, 4, "cello", "marimba",
        ["C#2/G#3 B3 C#4 E4", "A1/E3 G#3 B3 C#4", "F#2/A3 C#4 E4 F#4", "G#1/G#3 C4 D#4 F#4",
         "C#2/E3 G#3 B3 D#4", "A1/E3 A3 B3 E4", "D2/F#3 A3 C#4 E4", "G#1/F#3 G#3 C4 D#4"],
        ["r:1 G#3:2 B3:1", "C#4:3 r:1", "r:1 A3:1.5 G#3:.5 F#3:1", "G#3:3 r:1",
         "r:2 E4:1 D#4:1", "C#4:2 B3:2", "A3:1 C#4:1 E4:2", "D#4:3 r:1"]),
    # Abandoned Royal Supplies: a muted horn in A phrygian over a distant side drum, an empty royal road.
    "supplies": (84, 4, "horn", "marimba",
        ["A2/E3 A3 C4 E4", "Bb2/F3 Bb3 D4 F4", "A2/E3 G3 C4 E4", "G2/D3 G3 Bb3 D4",
         "F2/A3 C4 E4 F4", "Bb2/F3 A3 D4 F4", "D3/A3 C4 D4 F4", "E2/G#3 B3 D4 E4"],
        ["A4:1.5 C5:.5 E5:1 D5:1", "C5:1 Bb4:1 A4:2", "r:1 E5:1 G5:1 E5:1", "D5:2 Bb4:1 G4:1",
         "A4:1 C5:1 F5:1.5 E5:.5", "D5:1.5 C5:.5 Bb4:2", "A4:1 D5:1 F5:1 E5:1", "E5:3 r:1"]),
    # Bayu's training: bright strings in D mixolydian with the anvil keeping time.
    "forge": (112, 4, "strings", "lute",
        ["D2/A3 D4 F#4 A4", "C3/G3 C4 E4 G4", "G2/B3 D4 G4 B4", "D2/A3 C4 F#4 A4",
         "Bb2/F3 Bb3 D4 F4", "C3/G3 C4 E4 G4", "G2/G3 B3 D4 E4", "A2/G3 A3 C#4 E4"],
        ["D5:.5 E5:.5 F#5:1 A5:1 F#5:1", "E5:1 C5:.5 D5:.5 E5:1 G5:1", "D5:1.5 B4:.5 G4:1 B4:1", "A4:2 r:1 A4:.5 C5:.5",
         "D5:1 F5:1 Bb5:1 A5:.5 F5:.5", "G5:1.5 E5:.5 C5:1 E5:1", "D5:1 B4:1 G4:.5 A4:.5 B4:1", "A4:2 C#5:1 E5:1"]),
    # Heartwood: long string lines in B dorian over a flowing harp, a forest older than the kingdom.
    "heartwood": (62, 4, "strings", "harp",
        ["B1/F#3 A3 C#4 D4", "G2/F#3 A3 B3 D4", "E2/G3 B3 C#4 D4", "F#2/E3 F#3 A3 C#4",
         "B1/F#3 B3 D4 E4", "D2/F#3 A3 C#4 E4", "G2/F#3 B3 D4 E4", "A2/E3 G#3 A3 C#4"],
        ["F#5:3 E5:1", "D5:2 B4:2", "C#5:1.5 D5:.5 E5:2", "F#5:3 r:1",
         "B5:2 A5:1 F#5:1", "E5:3 C#5:1", "D5:1 E5:1 F#5:1 B4:1", "C#5:3 r:1"]),
    # Beneath the Heartwood, past the portal: a breathy flute in D over bells, harmony that slides by chromatic mediants
    # (D minor, B flat lydian, F sharp, C augmented), a pedal that breathes, and every phrase answered a beat and a half late.
    "underroot": (54, 4, "bottle", "bell",
        ["D2/A3 D4 E4 F4", "Bb1/F3 Bb3 D4 E4", "F#2/A#3 C#4 E4 F#4", "D2/A3 C4 E4 F4",
         "G2/Bb3 D4 E4 F4", "Eb2/G3 Bb3 D4 F4", "C2/E3 G#3 B3 D4", "A1/G3 A3 C#4 E4"],
        ["r:1 A4:2 E5:1", "D5:3 r:1", "r:1 C#5:1.5 A#4:.5 F#4:1", "E4:3 r:1",
         "r:2 D5:1 F5:1", "Eb5:2 D5:1 Bb4:1", "r:1 G#4:2 B4:1", "C#5:3 r:1"]),
    # The Rootbound King: a snarling reed in E phrygian, driving marimba and low drums.
    "rootbound": (136, 4, "reed", "marimba",
        ["E2/B3 D4 E4 G4", "F2/A3 C4 E4 F4", "E2/G#3 B3 D4 E4", "D2/A3 C4 D4 F4",
         "C2/G3 C4 E4 G4", "F2/A3 C4 D4 F4", "G2/B3 D4 F4 G4", "E2/G#3 B3 D4 F4"],
        ["E5:.5 E5:.5 B4:.5 E5:.5 F5:1 E5:1", "C5:1.5 A4:.5 F5:1 E5:1", "G#4:.5 B4:.5 D5:.5 E5:.5 F5:1.5 E5:.5", "D5:2 A4:1 C5:1",
         "E5:.75 G5:.25 C6:1 B5:.5 G5:.5 E5:1", "F5:1.5 E5:.5 D5:1 C5:1", "B4:.5 D5:.5 G5:1 F5:1 D5:1", "E5:3 r:1"]),
    # The guardian at rest and the First Seal broken: a flute and bells in A flat, three-four.
    "first-seal": (58, 3, "flute", "bell",
        ["Ab2/Eb3 Ab3 C4 Eb4", "Db3/F3 Ab3 C4 Eb4", "F2/F3 Ab3 C4 Eb4", "Eb3/G3 Bb3 Db4 Eb4",
         "Ab2/Eb3 G3 C4 Eb4", "Bb2/F3 Ab3 C4 Db4", "Db3/F3 Ab3 C4 F4", "Eb3/G3 Bb3 C4 Eb4"],
        ["Eb5:2 C5:1", "Db5:1 F5:1 Ab5:1", "G5:2 Eb5:1", "Eb5:3",
         "C5:1 Eb5:1 G5:1", "F5:2 Db5:1", "C5:1.5 Db5:.5 F5:1", "Eb5:2 r:1"]),
    # Kingdom Overlook: broad strings in B flat that borrow G flat, the capital beautiful and wrong.
    "overlook": (72, 4, "strings", "piano",
        ["Bb1/F3 Bb3 D4 F4", "F2/F3 A3 C4 F4", "G2/G3 Bb3 D4 F4", "Eb2/G3 Bb3 Eb4 G4",
         "Gb2/Gb3 Bb3 Db4 F4", "Ab2/Ab3 C4 Eb4 F4", "Eb2/G3 Bb3 C4 Eb4", "F2/F3 A3 C4 Eb4"],
        ["F4:1 Bb4:1 D5:2", "C5:1.5 A4:.5 F4:2", "G4:1 Bb4:1 D5:1 F5:1", "Eb5:3 r:1",
         "Db5:1.5 Bb4:.5 F5:2", "Eb5:1 C5:1 Ab4:2", "Bb4:1 C5:1 Eb5:1 G5:1", "F5:3 r:1"]),
    # ---- Chapter III: The Unwilting Crown ----
    # The Old Royal Road: a horn in A mixolydian over a walking lute, two travellers with somewhere to be.
    "royalroad": (100, 4, "horn", "lute",
        ["A2/E3 A3 C#4 E4", "G2/D3 G3 B3 D4", "D3/F#3 A3 D4 E4", "A2/E3 G3 C#4 E4",
         "F#2/A3 C#4 E4 F#4", "D3/F#3 A3 C#4 E4", "G2/B3 D4 E4 G4", "E2/G#3 B3 D4 E4"],
        ["E4:1 A4:1 C#5:1.5 B4:.5", "D5:2 B4:1 G4:1", "A4:1 D5:1 F#5:1 E5:1", "E5:2 r:1 C#5:1",
         "C#5:1.5 E5:.5 F#5:1 E5:1", "D5:1 C#5:1 A4:2", "B4:1 D5:1 G5:1 E5:1", "E5:3 r:1"]),
    # Sendang: a flute and harp in E aeolian, three-four; the spring village that now pays for the city.
    "sendang": (76, 3, "flute", "harp",
        ["E2/B3 E4 F#4 G4", "C3/G3 C4 E4 G4", "A2/A3 C4 E4 G4", "B2/F#3 A3 B3 D#4",
         "E2/G3 B3 D4 E4", "G2/G3 B3 D4 F#4", "A2/E3 A3 C4 E4", "B2/F#3 A3 B3 D#4"],
        ["B4:1.5 G4:.5 E5:1", "E5:2 D5:1", "C5:1 E5:1 A4:1", "B4:2 r:1",
         "G5:1.5 F#5:.5 E5:1", "D5:1 B4:2", "C5:1 A4:1 E5:1", "D#5:2 r:1"]),
    # Puspakencana: a gilded court waltz in E flat that keeps turning to C flat, the capital beautiful and wrong.
    "capital": (88, 3, "strings", "harp",
        ["Eb2/G3 Bb3 D4 Eb4", "Ab2/Ab3 C4 Eb4 G4", "Bb2/F3 Bb3 D4 F4", "Eb2/G3 Bb3 Eb4 G4",
         "Cb3/Gb3 Cb4 Eb4 Gb4", "Ab2/Ab3 C4 Eb4 F4", "F2/A3 C4 Eb4 F4", "Bb2/F3 Ab3 Bb3 D4"],
        ["G5:1 Bb5:1 G5:1", "Eb5:2 C5:1", "D5:1 F5:1 Bb5:1", "G5:2 r:1",
         "Gb5:1 Eb5:1 Cb5:1", "C5:2 Ab4:1", "A4:1 C5:1 Eb5:1", "D5:2 r:1"]),
    # The Royal Archive: a breathy vessel flute in D dorian over sparse marimba and a clock that never stops.
    "archive": (66, 4, "bottle", "marimba",
        ["D2/A3 C4 E4 F4", "G2/A3 B3 D4 F4", "C3/G3 C4 E4 G4", "A2/G3 A3 C4 E4",
         "Bb2/F3 A3 D4 F4", "G2/F3 Bb3 D4 E4", "E2/G#3 B3 D4 E4", "A2/G3 A3 C#4 E4"],
        ["r:1 A4:1 C5:1 D5:1", "B4:3 r:1", "r:1 E5:1 D5:1 C5:1", "A4:3 r:1",
         "r:1 F5:1.5 E5:.5 D5:1", "D5:2 Bb4:2", "G#4:1 B4:1 D5:1 E5:1", "C#5:3 r:1"]),
    # The Engine: a low cello in F sharp phrygian over a marimba ostinato that runs like a mill, toms and ticks.
    "engine": (104, 4, "cello", "marimba",
        ["F#2/C#3 F#3 A3 C#4", "G2/D3 G3 B3 D4", "F#2/C#3 F#3 A3 C#4", "E2/B2 E3 G3 B3",
         "D2/A2 D3 F#3 A3", "E2/B2 E3 G3 B3", "G2/D3 G3 B3 D4", "C#2/G#2 C#3 E#3 G#3"],
        ["F#3:1.5 G3:.5 A3:1 F#3:1", "G3:2 B3:1 D4:1", "C#4:1.5 B3:.5 A3:1 G3:1", "F#3:3 r:1",
         "A3:1 D4:1 F#4:1.5 E4:.5", "E4:2 G3:2", "B3:1 D4:1 G4:1 F#4:1", "E#4:3 r:1"]),
    # The Crown: a horn in C minor that turns the capital's waltz into a march, kettledrums, toms and a driving bass.
    "crown": (132, 4, "horn", "strings",
        ["C2/G3 C4 Eb4 G4", "Ab1/Ab3 C4 Eb4 G4", "Bb1/F3 Bb3 D4 F4", "G1/G3 B3 D4 F4",
         "C2/G3 C4 Eb4 G4", "Db2/Ab3 Db4 F4 Ab4", "Ab1/Ab3 C4 Eb4 F4", "G1/G3 B3 D4 F4"],
        ["G4:.5 C5:.5 Eb5:1 D5:.5 C5:.5 G4:1", "Ab4:1.5 C5:.5 Eb5:1 G5:1", "F5:1 D5:.5 Bb4:.5 F5:1 D5:1", "B4:2 G4:1 D5:1",
         "Eb5:.5 G5:.5 C6:1 Bb5:.5 G5:.5 Eb5:1", "Db5:1.5 F5:.5 Ab5:2", "G5:.75 F5:.25 Eb5:1 C5:1 Eb5:1", "D5:2 B4:1 r:1"]),
    # The Givers' Prison: a cello lament in B flat minor over bells, three-four, for the ones who were struck out.
    "givers": (56, 3, "cello", "bell",
        ["Bb1/F3 Bb3 Db4 F4", "Gb2/Gb3 Bb3 Db4 F4", "Eb2/Gb3 Bb3 Db4 Eb4", "F2/F3 A3 C4 Eb4",
         "Bb1/F3 Bb3 Db4 F4", "Db2/F3 Ab3 Db4 F4", "Gb2/Gb3 Bb3 Eb4 F4", "F2/F3 A3 C4 F4"],
        ["F4:2 Db4:1", "Bb3:2 r:1", "Eb4:1 Gb4:1 F4:1", "A3:2 r:1",
         "F4:1 Bb4:1.5 Ab4:.5", "F4:3", "Gb4:1 F4:1 Eb4:1", "C4:2 r:1"]),
}

CHAPTER_TWO = ('hillside','everwold','caves','supplies','forge','heartwood','underroot','rootbound','first-seal','overlook')
CHAPTER_THREE = ('royalroad','sendang','capital','archive','engine','crown','givers')
# Sustained string pads under the Chapter II cues.
PADS = {'everwold':.024,'caves':.03,'supplies':.034,'forge':.03,'heartwood':.042,'underroot':.03,'rootbound':.036,'first-seal':.03,'overlook':.05,
        'royalroad':.026,'sendang':.03,'capital':.04,'archive':.026,'engine':.03,'crown':.04,'givers':.036}
# Struck percussion: (beat offset, velocity, kind) for every bar.
PERCUSSION = {
    'supplies':[(0,.1,'snare'),(.75,.04,'snare'),(1,.06,'snare'),(2,.09,'snare'),(2.75,.04,'snare'),(3,.06,'snare')],
    'forge':[(0,.17,'anvil'),(1.5,.09,'anvil'),(2,.14,'anvil'),(3,.07,'anvil'),(0,.13,'tom'),(2,.1,'tom')],
    'rootbound':[(0,.32,'tom'),(.75,.14,'tom'),(1.5,.22,'tom'),(2,.3,'tom'),(2.75,.14,'tom'),(3,.18,'tom'),(3.5,.12,'tom'),(1,.07,'snare'),(3,.09,'snare')],
    'overlook':[(0,.12,'timpani')],
    'caves':[],
    'royalroad':[(0,.07,'tom'),(2,.05,'tom')],
    'capital':[(0,.09,'timpani')],
    'archive':[(0,.05,'tick'),(1,.035,'tick'),(2,.045,'tick'),(3,.035,'tick')],
    'engine':[(0,.16,'tom'),(1.5,.1,'tom'),(2,.13,'tom'),(1,.05,'tick'),(3,.05,'tick'),(3.5,.03,'tick')],
    'crown':[(0,.2,'timpani'),(0,.26,'tom'),(.75,.12,'tom'),(1.5,.2,'tom'),(2,.26,'tom'),(2.75,.12,'tom'),(3.5,.14,'tom'),(1,.08,'snare'),(3,.1,'snare')],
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

    def strike(when, velocity, kind):
        t = np.arange(int(RATE*(1.2 if kind in ('anvil','timpani') else .6)))/RATE
        if kind == 'tom':
            hit = np.sin(TAU*(72*t+2.2*(1-np.exp(-t*15))))*np.exp(-t*9)+.14*rng.normal(size=len(t))*np.exp(-t*50)
        elif kind == 'snare':
            hit = sosfilt(butter(2,[900,5200],fs=RATE,btype='band',output='sos'),rng.normal(size=len(t)))*np.exp(-t*26)*1.6
            hit += .3*np.sin(TAU*190*t)*np.exp(-t*30)
        elif kind == 'tick':
            hit = sosfilt(butter(2,[2400,6000],fs=RATE,btype='band',output='sos'),rng.normal(size=len(t)))*np.exp(-t*90)*2.2
            hit += .5*np.sin(TAU*1650*t)*np.exp(-t*70)
        elif kind == 'anvil':
            hit = sum(a*np.sin(TAU*f*t)*np.exp(-t*d) for f,a,d in ((1870,1,6),(2710,.6,8),(4130,.35,11),(5590,.2,15),(980,.25,5)))
        else:
            hit = np.sin(TAU*(58*t+1.5*(1-np.exp(-t*6))))*np.exp(-t*2.6)*(1-np.exp(-t*60))
        hit *= 1-np.exp(-t*520)
        idx = round(when*beat*RATE)
        limit = min(len(t), len(mix)-idx)
        mix[idx:idx+limit] += hit[:limit,None]*velocity

    for i in range(bars):
        n = i % len(chords)
        base = i*meter
        bass, chord = chords[n].split('/')
        harmony = chord.split()
        dynamics = .87+.13*np.sin(np.pi*(i+.5)/bars)
        play(base, 'piano' if key == 'hillside' else 'cello' if key in {'ash','legend','sanctuary','guardian','meadow','abandoned','arunika',*CHAPTER_TWO,*CHAPTER_THREE} else 'piano',bass, meter*.86,.135*dynamics,-.15)
        if key in ('rootbound','crown'):
            for off in (0,.5,1,1.5,2,2.5,3,3.5):
                play(base+off,'cello',note_number(bass)+12,.3,.09,-.4)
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
        if key in PADS:
            for j,p in enumerate(harmony[:3]):
                play(base+.05+j*.023, 'strings', p, meter*.96, PADS[key], -.65+j*.61)
        for off,velocity,kind in PERCUSSION.get(key,[]):
            strike(base+off,velocity,kind)
        if key == 'underroot':
            # the roots breathing: a low pedal on the bass that swells over each bar and sinks back
            t = np.arange(int(RATE*meter*beat))/RATE
            f = 440*2**((note_number(bass)-12-69)/12)
            swell = (.45+.55*np.sin(np.pi*t/(meter*beat))**2)*(1-np.exp(-t*30))*(1-np.exp(-(meter*beat-t)*30))
            hum = (np.sin(TAU*f*t)+.35*np.sin(TAU*f*2.003*t)+.12*np.sin(TAU*f*3.01*t))*swell*.035
            idx = round(base*beat*RATE)
            mix[idx:idx+len(t)] += hum[:,None]*np.array([.9,1.0])
            # light with no sun: one or two high glints a bar, off the beat, far to one side
            for _ in range(rng.integers(1,3)):
                when = base+rng.uniform(.2,meter-.4)
                play(when,'bell',note_number(harmony[rng.integers(0,4)])+24,.6,.016,rng.choice([-.85,.85]))

            # water falling somewhere in the dark: two or three high drops a bar, never on the beat
            for _ in range(rng.integers(2,4)):
                when = base+rng.uniform(.1,meter-.2)
                t = np.arange(int(RATE*.35))/RATE
                f = rng.uniform(1300,2300)
                drop = np.sin(TAU*(f*t+f*.9*(1-np.exp(-t*30))/30))*np.exp(-t*22)*(1-np.exp(-t*900))
                idx = round(when*beat*RATE)
                pan = rng.uniform(-.8,.8)
                mix[idx:idx+len(t)] += drop[:,None]*np.array([1-pan,1+pan])*.022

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
            'abandoned':[(0,0),(.75,1),(1.5,0),(2.25,1),(3,0),(3.5,3)],
            'hillside':[(0,0),(.5,2),(1,1),(1.5,3),(2,2),(2.5,1)],
            'everwold':[(0,0),(.5,1),(1,2),(1.5,3),(2,1),(2.5,2),(3,3),(3.5,2)],
            'caves':[(.5,3),(2.25,2),(3.5,3)] if n%2==0 else [(1.25,1),(3,3)],
            'supplies':[(0,0),(1,1),(1.5,2),(2,0),(3,1),(3.5,2)],
            'forge':[(0,0),(.5,2),(1,1),(1.5,3),(2,0),(2.5,2),(3,1),(3.5,3)],
            'heartwood':[(0,0),(.5,1),(1,2),(1.5,3),(2,2),(2.5,1),(3,0),(3.5,1)],
            'underroot':[(0,3),(2.5,1)] if n%2==0 else [(1,2),(3,0)],
            'rootbound':[(0,0),(.5,1),(1,2),(1.5,1),(2,3),(2.5,2),(3,1),(3.5,2)],
            'first-seal':[(0,3),(1.5,1)] if n%2==0 else [(1,2)],
            'overlook':[(0,0),(1,1),(1.5,2),(2,3),(3,2)],
            'royalroad':[(0,0),(.5,2),(1,1),(1.5,3),(2,0),(2.5,2),(3,1),(3.5,2)],
            'sendang':[(0,0),(.5,2),(1,1),(1.5,3),(2,2),(2.5,1)],
            'capital':[(1,1),(1,2),(2,1),(2,3)] if n%2==0 else [(1,0),(1,2),(2,1),(2,2),(2.5,3)],
            'archive':[(0,0),(1,2),(2,1),(3,3)] if n%2==0 else [(.5,1),(2,3)],
            'engine':[(0,0),(.5,2),(1,1),(1.5,2),(2,0),(2.5,2),(3,1),(3.5,3)],
            'crown':[(0,1),(.75,0),(1.5,2),(2,0),(3,2),(3.5,1)],
            'givers':[(0,3),(1.5,1)] if n%2==0 else [(1,2)]
        }[key]
        for off,j in figures:
            play(base+off,comp,harmony[j],.67 if comp!='bell' else 1.2, .10 if key in ('guardian','rootbound','crown') else .06 if key in ('caves','first-seal','givers','archive') else .083, -.38+j*.20)

        pos = 0
        for event in lines[n].split():
            pitch, span = event.split(':')
            span = float(span)
            if pitch != 'r':
                play(base+pos,lead,pitch,span*(.83 if key=='lonely-minutes' else .91),.21*dynamics,-.06)
                if key == 'underroot':
                    # every sound comes back a little late: the phrase again, a beat and a half behind, far away
                    play(base+pos+1.5,lead,pitch,span*.8,.06*dynamics,.7)
                    play(base+pos+3,lead,pitch,span*.6,.025*dynamics,-.7)
                if i>=len(chords) and key in ('meadow','guardian','legend','heartwood','overlook','everwold','royalroad','capital','crown') and span>=1:
                    play(base+pos+.035,'flute',note_number(pitch)+12,span*.8,.049,.32)
            pos += span
        assert abs(pos-meter) < .01, (key, n, pos)
        if i>=len(chords) and key in ('morning','lonely-minutes','promise','ash','arunika','hillside','first-seal','sendang','givers'):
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
