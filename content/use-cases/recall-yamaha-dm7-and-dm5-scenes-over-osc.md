---
title: "Recall Yamaha DM7 and DM5 scenes over OSC"
slug: recall-yamaha-dm7-and-dm5-scenes-over-osc
category: "Audio"
tools: ["Yamaha DM7", "Yamaha DM5", "OSC", "UDP"]
difficulty: Intermediate
source_url: https://download.yamaha.com/files/tcm:39-2234295
labels: ["Commercial product"]
summary: "DM Series OSC spec 2.0.0, for DM7 and DM5 at V2.0.0, uses UDP port 49900. ssrecallt_ex scene_a 4.00 recalls list A. Fader value 0 is 0.00 dB."
---

## What it does

Yamaha's DM Series OSC Specifications, version 2.0.0, dated September 30, 2026, is the remote-control list for the DM7 series and the DM5 series. The cover line for applicable products is DM7 Series/DM5 Series V2.0.0. The revision history says 2.0.0 changed the title from the DM7-only spec, added the DM5, and added input-channel parameters. Version 1.0.0 was November 1, 2023. Version 1.1.0, July 1, 2025, added the configuration examples, corrected PEQ band gain, and added cue, monitor, and 5.1 surround parameters.

The controller sends OSC to the For Mixer Control address on UDP port 49900. That address is the same one Editor and StageMix use. On the desk, open the NETWORK window from SETUP in the menu bar and select For Mixer Control. The plug is the Network port on the rear panel, which the spec calls the Network PC terminal. Up to four OSC remote controllers can connect to one console. The static-address steps are to select Static IP, then enter the address and the subnet mask.

Scene recall in the example section is `/yosc:req/ssrecallt_ex scene_a "4.00"`. The row beside that command runs from 1.00 to 499.99. The note says a scene number has to be written `x.xx` for QLab or Companion, and that Touch OSC should drop the quotes. The format box on the previous page spells that controller "Toush OSC" and says the same thing about the quotes. `scene_a` is list A. `scene_b` is list B, and the parameter list marks scene B as split mode for the DM7 series only. Stepping the current list is `/yosc:req/event` plus a parameter id. The Inc example is `MIXER:Lib/Scene/RecallInc scene_a`. The Dec example command prints `Recalldec`, while the address table prints `RecallDec`. QLab does not require type tags. Another controller might.

Fader level for an input is `MIXER:Current/InCh/Fader/Level`, integer, minimum -32768, maximum 1000, scaling 100. Table 1 maps -32768 to "-∞", 0 to "0.00", -2000 to "-20.00", and 1000 to "10.00". The worked commands for channel 61 omit a Y index: `.../Fader/Level/61 0` for 0 dB, `.../61 -2000` for -20 dB, and `.../61 -32768` for -inf. Channel 1 on is `.../Fader/On/1 1` and off is `.../Fader/On/1 0`. A channel name is at most 8 characters. The heading for channel 25 says Lead Vox, and the command sends `LeadVox` with no space. The next heading says channel 66 and the command on that line still uses `/25`. Use the number in the address.

Input digital gain is `MIXER:Current/InCh/DigitalGain`, integer -9600 to 2400, scaling 100, with the comment -96.0 dB to +24.0 dB. Phase is `MIXER:Current/InCh/Phase`, 0 off and 1 on. The spec does not print a full example line for those two. The Y column on those rows is a dash, which is the same shape as the fader commands that carry only the channel index.

[Recall Yamaha DM3 scenes over OSC](/use-cases/recall-yamaha-dm3-scenes-over-osc) is the DM3 list: `ssrecall_ex` and an integer scene on the same UDP port. [Yamaha DM5 and DM7 Assist for gain, names and faders](/use-cases/yamaha-dm5-and-dm7-assist-for-gain-names-compression-and-faders) is the Assist screens on the console, not this OSC socket.

## How to set it up

1. Confirm the desk is on the version this PDF names, DM7 or DM5 at V2.0.0. Yamaha's V1.53 known-issues page says the OSC command for scene recall does not function correctly. The V1.60 fixed-bugs list says that problem was solved. A console still on V1.53 will not follow the scene example below.
2. On NETWORK, For Mixer Control, select Static IP and set the address and subnet mask. Send UDP to that address on port 49900. The spec allows four OSC controllers on one console. The printed examples omit type tags because they are written for QLab.
3. Recall list A scene 4.00 with `/yosc:req/ssrecallt_ex scene_a "4.00"`. Keep the quoted `x.xx` form for QLab and Companion. The example row's range is 1.00 to 499.99. For Touch OSC, the note says to remove the quotes. `scene_b` is the split-mode list, and the parameter page limits that note to the DM7 series.
4. Set channel 61 to unity with `/yosc:req/set/MIXER:Current/InCh/Fader/Level/61 0`. Table 1 is the value list: 0 is 0.00 dB, -2000 is -20.00 dB, -32768 is -inf, and 1000 is +10.00 dB. Mute with `/yosc:req/set/MIXER:Current/InCh/Fader/On/1 0` on the channel you mean. Names are 8 characters, and the number that matters is the one in the command, not a mismatched heading.

Source: [DM Series OSC Specifications, version 2.0.0](https://download.yamaha.com/files/tcm:39-2234295). Scene-recall behavior on older firmware: [DM7 V1.53](https://usa.yamaha.com/support/updates/dm7-firm-v153.html) and [DM7 V1.60](https://in.yamaha.com/en/support/updates/dm7-firm-v160.html).

## FAQ

### Is the DM3 scene command the same string?
The DM3 spec's recall action is `ssrecall_ex`, with `scene_a` and an integer. This DM7 and DM5 spec's example is `ssrecallt_ex`, with `scene_a` and a quoted scene such as `"4.00"`. Both documents use UDP port 49900 and the For Mixer Control address. The action name and the scene argument are not the same string.

### Why would list A ignore ssrecallt_ex?
Yamaha's V1.53 page lists that as a known issue: the OSC command for scene recall does not function correctly. V1.60's fixed bugs say the problem was solved. This PDF's applicable line is V2.0.0. A desk below the V1.60 fix is outside the behavior the 2.0.0 examples describe. The Dec example also prints `Recalldec` in the command and `RecallDec` in the address table, so a step-down that fails is worth sending the spelling from the table.
