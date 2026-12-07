---
title: "Switch Scaler 3 voicings with MIDI keyswitches"
slug: switch-scaler-3-voicings-with-midi-keyswitches
category: "Audio"
tools: ["Scaler 3", "MIDI"]
difficulty: Intermediate
source_url: https://downloads.scalermusic.com/Scaler-3_User_Guide.pdf
labels: ["Commercial product"]
summary: "Scaler 3 keyswitches start at C1 and toggle a bound section. On Variations, Dynamic is C1 and Drop 3 is G1, in the printed voicing order. Playback settings can turn them off."
---

## What it does

Scaler Music’s Scaler 3 user guide describes keyswitches as MIDI notes that choose which section is bound. On the on-screen keyboard they are green. By default they sit on the lower keys, starting at C1. One key is assigned to each section that can be bound, and the note toggles that section’s BIND button. Section C’s own BIND button is left out of that row. The guide names Colors, Sketch, and Modulation (Progression) as pages with more than one BIND button. On the Variations page of Suggest Mode, the same keys choose a voicing instead.

The voicing row has eight entries, in this order: Dynamic, 1st Inv., 2nd Inv., Open 1, Open 2, Guitar, Drop 2, and Drop 3. The guide says the keys from C1 to G1 are those keyswitches, one key for each, from Dynamic on C1 to Drop 3 on G1. Pressing a key turns that voicing on or off. The voicing section also says only one voicing is active at a time. Keyswitches have to be enabled under Settings, Playback.

The bind range is separate. By default it is the white keys from C2, and Settings, Playback, can move it. If that range is moved down onto the keyswitches, the bind keys take priority. While Edit Chord is open, the voicing keyswitches are off, and C1 through G1 add or remove notes in the chord instead.

Section C binds either the Main Track or one Sketch Lane. The guide says only one of the Main Track and the seven Sketch Lanes can be bound at a time, so binding one unbinds the other. The guide prints key names and does not print MIDI note numbers, so C1 is whichever note the host calls C1.

## How to set it up

1. Load Scaler 3 on a MIDI track and enable Keyswitches under Settings, Playback. Leave the bind range at the default white keys from C2, or keep it clear of the keyswitch keys if you move it.
2. Bind the sections you want on a page that has more than one BIND button. Send the keyswitch that starts at C1 to toggle the first of those sections. Section C’s own BIND button is not one of these keys.
3. On the Variations page, send C1 for Dynamic. The guide places Drop 3 on G1, with the eight voicings in the printed order between those two keys. A press turns that voicing on or off, and only one voicing stays active.
4. Leave Edit Chord before using those keys as voicings. While a chord is being edited, C1 through G1 add or remove notes.
5. If a low note triggers a chord instead of a keyswitch, move the bind range back up. The guide says the bind keys win when the two ranges overlap.

Source: [Scaler 3 User Guide](https://downloads.scalermusic.com/Scaler-3_User_Guide.pdf), Keyswitches and the Variations page.

## FAQ

### Which note is Dynamic?
C1, on the Variations page, with Keyswitches enabled. Drop 3 is G1. The eight voicings run in the order Dynamic, 1st Inv., 2nd Inv., Open 1, Open 2, Guitar, Drop 2, Drop 3. The guide does not print a MIDI note number, so the host’s name for C1 is the note to send.

### What does a keyswitch do off the Variations page?
It toggles the BIND button of one section, starting at C1, one key per section that can be bound. Section C’s BIND button is excluded. The guide names Colors, Sketch, and Modulation (Progression) as pages that have more than one BIND button.

### Why would C1 play a chord?
The bind range wins when it overlaps the keyswitches. The default bind range is the white keys from C2. Edit Chord also takes C1 through G1 and uses them to add or remove notes. Keyswitches can be turned off under Settings, Playback.
