---
title: "Select Elektron Tonverk patterns over MIDI"
slug: select-elektron-tonverk-patterns-over-midi
category: "Audio"
tools: ["Elektron Tonverk", "MIDI"]
difficulty: Intermediate
source_url: https://www.elektron.se/wp-content/uploads/2026/09/Tonverk-User-Manual_ENG_OS1.4.1_260923.pdf
labels: ["Commercial product"]
summary: "Tonverk OS 1.4.1 selects pattern 1–128 with program change 0–127 when PROG CH RECEIVE is on. CC 95 sets track level once RECEIVE CC/NRPN is on."
---

## What it does

Elektron’s Tonverk user manual for OS 1.4.1, updated September 23, 2026, is the MIDI map. Section 8.4 says a keyboard or computer connected by a MIDI or USB cable can play the machine. Notes 0–127 play the active track’s preset chromatically. The eight subtracks use notes 60, 62, 64, 65, 67, 69, 71, and 72. Program change 0–127 selects pattern 1–128, which the manual writes as A01–H16.

Program change arrives only when PROG CH RECEIVE is active under SETTINGS, MIDI CONFIG, SYNC. The channel is PROGRAM CHG IN CH under CHANNELS. Setting that channel to AUTO uses the AUTO channel. PROG CH SEND is the matching output when a pattern changes on the machine. The channel note in that menu says the AUTO channel is only the AUTO channel: a track assigned to the same channel does not listen to MIDI.

CC and NRPN arrive only when RECEIVE CC/NRPN is active under PORT CONFIG. INPUT FROM chooses the socket: MIDI is the MIDI IN port, USB is the USB port, MIDI+USB is both, and DISABLED ignores incoming MIDI. OUTPUT TO is the same set of choices for messages Tonverk sends. Each track, bus, send, and the mix track has a TRACK/BUS/SEND/MIX CHANNEL. OFF on that parameter means the track neither receives nor sends parameter data.

Appendix D prints the CC table. On audio, bus, FX send, and mix tracks, CC 3 is TRIG note, CC 4 is TRIG velocity, and CC 5 is TRIG note length. CC 10 is AMP pan on the audio column. CC 89 is AMP volume. CC 94 is Global mute and CC 95 is Track level, and both of those rows are filled for audio, bus, FX send, and mix. SRC and filter knob rows are marked machine dependent. CC 16–23 are SRC 1 data-entry knobs A–H on an audio track. The printed row for CC 31 is also labeled "SRC 1 Data entry knob H", the same words as CC 23, after the SRC 2 knobs that occupy CC 24–30.

Appendix D.2 is NRPN for audio tracks, with MSB 0. LSB 1 is VOICE LFO1 speed. The appendix asterisk says several Subtracks SRC parameters use NRPN (the manual prints "NPRN"). For those machines, MSB 1–8 selects the subtrack and LSB 16 is SRC tune.

## How to set it up

1. Connect the computer to Tonverk’s MIDI IN, its USB port, or both. Under SETTINGS, MIDI CONFIG, PORT CONFIG, set INPUT FROM to MIDI, USB, or MIDI+USB. DISABLED ignores incoming MIDI.
2. Turn RECEIVE CC/NRPN on before sending a CC. Turn PROG CH RECEIVE on before sending a program change. Set PROGRAM CHG IN CH, or leave it on AUTO to use the AUTO channel.
3. Give the track a channel under CHANNELS, or leave the track on OFF when it should ignore parameter data. Keep that channel different from the AUTO channel. The manual says a track on the AUTO channel does not listen.
4. Select a pattern with program change 0–127. Value 0 is pattern 1 (A01). Value 127 is pattern 128 (H16).
5. Set level with CC 95 on that track’s channel. Use Appendix D for the knob CCs, and read the machine name on the row before sending a SRC or filter CC. For a subtrack parameter that the asterisk marks as NRPN, send MSB 1–8 for the subtrack and the LSB from appendix D.3.

Source: [Tonverk User Manual, OS 1.4.1, September 23, 2026](https://www.elektron.se/wp-content/uploads/2026/09/Tonverk-User-Manual_ENG_OS1.4.1_260923.pdf), sections 8.4, 17.2, and Appendix D.

## FAQ

### Which channel selects the pattern?
PROGRAM CHG IN CH. AUTO on that parameter means the AUTO channel. PROG CH RECEIVE has to be active. The pattern map is program change 0–127 for patterns 1–128 (A01–H16).

### Why would CC 95 do nothing?
RECEIVE CC/NRPN has to be on, INPUT FROM has to include the socket you are using, and the track channel has to be a channel rather than OFF. A track that shares the AUTO channel does not listen, which is the channel note in section 17.2.3.

### What does CC 31 control?
The printed D.1 row says "SRC 1 Data entry knob H". CC 23 has that same label, and CC 24–30 are SRC 2 knobs A–G. The manual also marks those SRC rows machine dependent.
