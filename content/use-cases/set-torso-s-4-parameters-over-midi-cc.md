---
title: "Set Torso S-4 parameters over MIDI CC"
slug: set-torso-s-4-parameters-over-midi-cc
category: "Audio"
tools: ["Torso S-4", "MIDI"]
difficulty: Intermediate
source_url: https://docs.torsoelectronics.com/s4/appendix/cc-mapping-and-midi-note-reference/
labels: ["Commercial product"]
summary: "Torso S-4 maps every parameter to MIDI CC when CC CONTROL is on, scaling 0–127 onto that parameter. MIX levels are channel 16, CC 46–49. Track channels default to 1–4."
---

## What it does

Torso’s CC reference says every parameter on the S-4 can be controlled with MIDI CC. The MIDI config page says those values, 0–127, are scaled onto the range of the parameter, and that CC CONTROL in CONFIG, MIDI, has to be on. The same menu’s PROGRAM CHANGE entry enables scene launch from program change. The launching-scenes page says scenes can be launched externally with MIDI program change, and it does not print a program number or a channel. Scene launch is quantized by default. QUANTIZE set to OFF bypasses that quantization and also bypasses chained scenes.

The setup page says each track receives on the channel under CONFIG, TRACK, MIDI CHANNEL, and that the defaults are channels 1, 2, 3, and 4. The CC reference’s opening sentence says track parameters are mapped to MIDI channels 1–4, matching the track number, and the table column for those rows is "Track MIDI Channel". The config reference allows each track channel to be set from 1 to 16. Global views use fixed channels: the CC reference says PERFORM and MIX are always channel 16 in that introductory sentence, then the MIX table itself is channel 16 and the PERFORM table is channel 15.

The CC number depends on which device is loaded on the track. On DISC, SPEED is 46 and LEVEL is 56. On RING, CUTOFF is 78 and RESONANCE is 79. On MIX, channel 16, TRACK 1 LEVEL through TRACK 4 LEVEL are CC 46–49, the four filters are 50–53, the four pans are 54–57, COMPRESS is 58, and MAIN LEVEL is 61. On PERFORM, channel 15, MACRO 1–8 are CC 46–53.

Notes are in the same reference. On channel 16, START/STOP is C0 (24), track mutes are C#0–E0 (25–28), per-track start/stop is F0–G#0 (29–32), MAIN RECORD is C1 (36), and per-track record is C#1–E1 (37–40). On channel 15, PERFORM MACRO 9–12 are C0 through D#0 (24–27).

The modulator section says to use channel 16 for MIX modulators and channel 15 for PERFORM modulators. Each modulator table’s channel column says Track MIDI Channel. WAVE, RANDOM, ADSR, and FOLLOW use CC 14–45, eight CCs per modulator, four modulators.

MIDI clock can come from USB or from the TRS input. The config page says to avoid sending a clock to both the USB port and the MIDI TRS in jack. SYNC IN on means the external clock is the tempo and the S-4’s own tempo edits are ignored. START STOP on means an external device runs playback.

## How to set it up

1. Connect over USB or the MIDI ports. Under CONFIG, MIDI, turn CC CONTROL on. Read each track’s channel. The setup page’s defaults are 1, 2, 3, and 4, and the config reference allows 1–16.
2. Send a parameter CC on that track’s channel, value 0–127. Match the device loaded on the track: RING cutoff is CC 78, RING resonance is CC 79. CC 46 is DISC speed on a track channel and MIX track 1 level on channel 16.
3. Set the four mix levels with CC 46–49 on channel 16. Main level is CC 61 on channel 16. Performance macros 1–8 are CC 46–53 on channel 15.
4. Start or stop the machine with note C0 (24) on channel 16. Mute track 1 with C#0 (25) on channel 16.
5. For scenes, turn PROGRAM CHANGE on under CONFIG, MIDI. The launching-scenes page says an external program change can launch a scene, and scene launches stay quantized unless QUANTIZE is OFF. The pages do not print which program number selects which scene.

Source: [CC Mapping and MIDI Note Reference](https://docs.torsoelectronics.com/s4/appendix/cc-mapping-and-midi-note-reference/), [MIDI Config](https://docs.torsoelectronics.com/s4/midi-and-analog-sync/midi-config/), [Setup with External Gear](https://docs.torsoelectronics.com/s4/connecting-with-the-s4/setup-with-external-gear/), and [Launching Scenes](https://docs.torsoelectronics.com/s4/perform-and-scene/scene-overview/launching-scenes/).

## FAQ

### Which channel is the mix?
The MIX table is channel 16. Track 1–4 levels are CC 46–49, and main level is CC 61. PERFORM macros 1–8 are channel 15, CC 46–53. The reference’s first paragraph also says global PERFORM and MIX views use channel 16.

### Does one CC number cover every device?
On a track channel the number follows the device that is loaded. DISC speed, TAPE speed, and POLY pitch are all CC 46. On channel 16, CC 46 is MIX track 1 level. Read the device block in the CC reference before sending it.

### Where is the program-change number for a scene?
The config page tells you how to enable PROGRAM CHANGE. The launching-scenes page says scenes can be launched with MIDI program change. Neither page prints the program number or the channel.
