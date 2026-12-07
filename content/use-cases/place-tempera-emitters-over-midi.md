---
title: "Place Beetlecrab Tempera emitters over MIDI"
slug: place-tempera-emitters-over-midi
category: "Audio"
tools: ["Beetlecrab Tempera", "MIDI"]
difficulty: Intermediate
source_url: https://docs.beetlecrab.audio/tempera/midi.html
labels: ["Commercial product"]
summary: "Tempera places an emitter with CC 10, then CC 11 values 0–63. CC 12 value 64 clears every emitter. Program change 0–127 loads a canvas from the current folder."
---

## What it does

Beetlecrab’s Tempera owner’s manual, released June 23, 2026 for firmware 2.3, publishes the MIDI implementation. The table recognizes channels 1–16, notes 1–127, pitch bend, channel pressure, poly aftertouch, CC 0–119, program change 0–127, and MIDI clock, start, and stop. Settings sets the receive channel to any of 1–16 or All. Pitch-bend size in that menu is 0–12 semitones. Clock source can send or receive at 24 PPQN, or stay internal. TRS wiring is Type A or Type B.

Emitter placement with CC uses three controllers. CC 10 with a value from 0 to 3 selects the active emitter. 0 is the first emitter, which the page calls blue. CC 11 with a value from 0 to 63 places that emitter. Cells are numbered from the top left, column by column: the first track is 0–7, the second is 8–15, the third is 16–23, and so on. CC 12 with a value from 0 to 63 removes the emitter on that cell. CC 12 with value 64 clears every placed emitter. The page’s place example is CC 10 value 0, then CC 11 value 0, which puts emitter 1 on the first cell of the first track. The remove example is CC 10 value 1, then CC 12 value 9, which takes emitter 2 off the second cell of the second track.

The same actions exist as notes when Control MIDI channel is enabled and set to receive. Note on 96–99 selects the emitter. 96, which the page also calls C7, is the first emitter. Note on 0–91 places it. The left column runs from note 0 (C-1) at the top cell to note 7 (G-1) at the bottom, and each next column starts 12 notes higher. Note off removes. The page’s note example places emitter 1 with note 96 on, then note 0 on, and removes emitter 2 with note 97 on, then note 13 off. Notes 100–107 arm tracks for recording. Note 100 (E7) is track 1 and note 107 (B7) is track 8. Recording on an armed track starts when the input crosses the threshold, or immediately when Cue rec is the setting.

Program change 0–127 loads a canvas from the folder that holds the canvas already loaded. The program number follows the canvas names in alphabetical order. Loading a canvas from another folder in the Load and save menu is how the folder changes.

Track volumes are not one continuous CC block. Track 1 is CC 30 and track 2 is CC 31. CC 32 is blank. Tracks 3–7 are CC 33–37. CC 38 is blank. Track 8 is CC 39. CC 64 is the damper pedal, between emitter 2’s tune spread (CC 63) and emitter 2’s octave (CC 65). CC 1 is the mod wheel. The rest of the CC list on the MIDI page covers the envelope, the effects, and emitters 1–4.

## How to set it up

1. In Settings, set the MIDI channel to the channel you will send, or to All. For note placement and track arming, enable Control MIDI channel and set it to receive on the channel those notes use.
2. Place emitter 1 on the first cell with CC 10 value 0, then CC 11 value 0. Remove one cell with CC 12 and the cell number, 0–63. Clear the grid with CC 12 value 64.
3. On the Control MIDI channel, the note form of that place is note 96 on, then note 0 on. Note 13 off, after note 97 on, removes emitter 2 from the second cell of the second track.
4. Arm track 1 with note 100 (E7) on the Control MIDI channel. Arm track 8 with note 107 (B7). The manual says recording then waits for the threshold, unless Cue rec is selected.
5. Change canvas with program change 0–127. The number picks a name in alphabetical order inside the folder of the canvas that is already loaded.

Source: [MIDI input](https://docs.beetlecrab.audio/tempera/midi.html) and [Settings](https://docs.beetlecrab.audio/tempera/settings.html), owner’s manual for firmware 2.3, released June 23, 2026.

## FAQ

### Which value clears the emitters?
CC 12 value 64. Values 0–63 on CC 12 remove the emitter on that one cell. CC 10 value 0–3 chooses which emitter a later CC 11 or CC 12 refers to, and 0 is the blue emitter.

### Do track volumes sit on CC 30 through CC 37?
Track 1 is CC 30 and track 2 is CC 31. CC 32 is empty. Tracks 3–7 are CC 33–37. CC 38 is empty, and track 8 is CC 39. The implementation table recognizes CC 0–119, and several numbers in that list are blank.

### How does a program change pick a canvas?
Program change 0–127 loads a canvas from the folder of the canvas that is already open, using alphabetical order of the canvas names. Another folder becomes current when you load a canvas from it in the Load and save menu.
