---
title: "Switch a Kontakt bank with program change"
slug: switch-a-kontakt-bank-with-program-change
category: "Audio"
tools: ["Kontakt", "MIDI"]
difficulty: Intermediate
source_url: https://docs.native-instruments.com/pdf-guides/kontakt/Kontakt-7-8-manual-english.pdf
labels: ["Commercial product"]
summary: "A Kontakt instrument bank holds up to 128 instruments on one MIDI channel. The manual's example switches instruments with program change 2. CC 7 and CC 10 need the Controller option on."
---

## What it does

The Kontakt 7.8 manual’s instrument-bank chapter is the program-change map. A bank holds up to 128 instruments in one rack slot. One instrument in the bank is active. All of them share the bank header’s MIDI channel, output, maximum note count, output level, pan, and aux sends. A program change on that channel switches the active instrument. The slot list is 128 rows. The number you type in the slot field is the program change that selects that instrument. In the manual’s example, notes on the bank channel play the instrument in slot 001, and program change 2 selects the instrument the figure names Innocent Lead. That instrument stays active until the next program change. Clicking a name in the bank selects it without MIDI.

The header’s MIDI channel control can be Omni, which the manual says responds on any channel, or one channel of a port. The same paragraph limits a plug-in instance to 16 distinct MIDI channels and the stand-alone application to 64. A Multi, which is a different container, holds up to 64 instruments and is saved as `.nkm`. A bank file is `.nkb`.

Volume and pan have a switch on the instrument’s Controller tab. "Accept standard controllers for Volume and Pan", when activated, maps CC 7 to output volume and CC 10 to pan. The CC 7 range menu applies when that option is on. Its default is negative infinity to 0 dB: value 0 mutes, and value 127 is unity gain. CC 64 is the sustain pedal, with three interpretations on that tab: pedal plus controller, sustain without exposing the controller, or controller only.

Other knobs are assigned rather than fixed. MIDI Learn is a right-click on the knob, then Learn MIDI CC# Automation, then a move on the controller. The manual says more than one CC can be added to the same knob, and more than one knob can share a CC. On the Automation tab, From % and To % scale the assignment, and Soft Takeover holds the parameter until an incoming value matches the current value. The same chapter notes that modulation wheels usually send CC 1 and volume controls usually send CC 7.

## How to set it up

1. In Kontakt, choose New instrument bank from the Files menu. Open the slot list with the wrench on the bank header. Drag each `.nki` into a slot, and set that slot’s number to the program change that should select it.
2. Set the bank header’s MIDI channel. In a plug-in the manual’s ceiling is 16 distinct channels. Stand-alone allows 64. Omni listens on every channel.
3. Send the program change on that channel. The manual’s example value 2 selects the instrument stored against that number. Notes that follow play the newly active instrument, still on the bank channel.
4. For level, open the Controller tab and activate Accept standard controllers for Volume and Pan. CC 7 then follows the range menu. The default endpoints are mute at 0 and unity at 127. CC 10 is pan once that option is on.
5. For a knob that has no standard CC, right-click it, choose Learn MIDI CC# Automation, and move the controller. Remove MIDI Automation: CC# on that menu clears the assignment.

Source: [Kontakt 7.8 manual](https://docs.native-instruments.com/pdf-guides/kontakt/Kontakt-7-8-manual-english.pdf), Loading and Creating Instrument Banks, the Controller tab, and MIDI Learn.

## FAQ

### Is program change 2 always the second slot?
The slot field is the program change number, and you set it. The manual’s figure shows slot 001 receiving notes, and program change 2 selecting a different instrument. The list has 128 slots. One instrument in the bank is active at a time.

### When does CC 7 change the volume?
When Accept standard controllers for Volume and Pan is activated on the Controller tab. The default CC 7 range is negative infinity to 0 dB, so value 0 mutes and value 127 is unity. CC 10 is pan under the same option. The manual does not describe that option as already on.

### How many MIDI channels can one instance use?
The header chapter says 16 distinct channels in the plug-in and 64 in stand-alone. A bank uses one of those channels for every instrument it contains. Omni on that header responds on any channel.
