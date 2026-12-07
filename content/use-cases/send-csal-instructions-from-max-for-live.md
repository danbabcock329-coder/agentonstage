---
title: "Send CSAL instructions from Max for Live"
slug: send-csal-instructions-from-max-for-live
category: "Show Control"
tools: ["CSAL", "Max for Live", "Ableton Live"]
difficulty: Intermediate
source_url: https://connorshafran.com/csal-remote-devices
labels: ["Commercial product"]
summary: "CSAL, Connor Shafran's Max for Live device, runs clip text such as < arm vox >. A remote device sends that text to [send toCSALdevice], without brackets. Needs Live 12.2 and Max 9."
---

## What it does

CSAL (pronounced "Sal") is Connor Shafran's Max for Live device for controlling Ableton Live from text. The product page calls those strings Instructions. The published example is a clip named `< arm vox >`, which arms the track named vox for the duration of that clip. Instruction clips work in Session View and in Arrangement View. The page says quotes are required only when a track or scene name contains spaces, commas are unnecessary, and an action can be written before its target or after it. A clip CSAL cannot parse flashes red and black.

The same page requires Live 12.2 or later, because CSAL uses Max 9. Max for Live 9 or later ships with Ableton Suite 12.2 or later. Live Standard needs a separate Max license. A note last updated Nov. 23, 2026 says the author expects the same behavior on Live 13 after checking Beta v26, and places Live 13's official release in early 2027. A note last updated Nov. 8, 2026 leaves Push 3 Standalone unofficial.

Performance Mode is the show setting on the product page. Refresh the device once before the show so the instructions already in the set are calculated, and background scanning stays paused. The page says recording, playing, or deleting 50 or more clips at once can make Live's interface lag for a moment.

Other Max for Live devices in the same set reach CSAL through a send object. The remote-devices page says to send the instruction to the inlet of `[send toCSALdevice]`. Remote instructions omit brackets, because a remote message has no clip edges to measure. Length-aware clips, which the page abbreviates LA, are unavailable on that path.

The free Drum Rack Trigger device writes an instruction into a Drum Rack pad name and fires it from the MIDI note for that pad. Place it to the left of the Drum Rack. It scans pad names when it loads. Notes have to pass through the device, so clicking the pad's play button in the rack does not fire the instruction. After a pad name changes, turn the device off and on so it scans again.

[Launch Ableton Live Session View clips over OSC](/use-cases/launch-ableton-live-session-clips-over-osc) is Live's OSC listener. CSAL is the text instruction layer inside the set.

## How to set it up

1. Run Ableton Live 12.2 or later with Max for Live 9. Suite includes Max. Standard needs a separate Max license. Load CSAL in the set.
2. For a clip instruction, name the clip with the instruction. The published example `< arm vox >` arms the track vox for that clip's duration. Quote a name that contains a space. Leave the commas out.
3. Before a show, put CSAL in Performance Mode and refresh once, so the instructions already in the set are calculated and background scanning stays paused.
4. From another Max for Live device, send the instruction text into `[send toCSALdevice]`. Leave the brackets off. Skip length-aware clip syntax on this path.
5. To fire instructions from notes, put CSAL Remote Drum Rack Trigger to the left of a Drum Rack, put the instruction in the pad name, and send the note through the device. Turn the device off and on after you rename a pad.

Source: [CSAL](https://connorshafran.com/csal) and [CSAL Remote Devices](https://connorshafran.com/csal-remote-devices).

## FAQ

### What does `< arm vox >` do?
The product page says that clip arms the track named vox for the clip's duration. Quotes wrap a track or scene name only when the name contains spaces. The public pages print this one instruction; the rest of the language is in the user guide sold with the device.

### Why does a remote message drop the brackets?
The remote-devices page says a remote instruction has no clip edges, so the brackets stay off, and length-aware clips are unavailable. The send object is `[send toCSALdevice]`.

### Can this run on Push 3 Standalone?
The note dated Nov. 8, 2026 leaves Push 3 Standalone unofficial. The version requirement on the product page is Live 12.2 or later and Max 9 or later.
