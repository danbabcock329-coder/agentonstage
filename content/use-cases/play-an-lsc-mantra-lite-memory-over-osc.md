---
title: "Play an LSC Mantra Lite memory over OSC"
slug: play-an-lsc-mantra-lite-memory-over-osc
category: "Lighting"
tools: ["LSC Mantra Lite", "OSC"]
difficulty: Intermediate
labels: ["Commercial product"]
source_url: https://www.lsccontrol.com.au/uploads/downloads/Mantra%20Lite%20User%20Manual%20v4.01%20April%202026.pdf
summary: "Mantra Lite v4.01 plays a cue from one saved OSC trigger. The example is /PlayMemory/Page=1/Memory=2/Cue=3/Level=100/Fade=4000. You choose the port."
---

## What it does

The Mantra Lite user manual v4.01 (April 2026), section 16, says the desk can take remote triggers on the rear Ethernet jack. OSC is one of the three message types, with UDP and TCP. OSC can Play Memory, advance to Next Cue, send All Cues Off, or enable or disable Override. You create the trigger in the Remote Trigger Editor, name it, pick OSC, and type the port the sender will use. The manual says that if the sender has no fixed port, you pick any port from 1 to 65535 and enter the same number on both sides. It does not print a factory OSC port.

Play Memory is the path an agent can fill in. The editor shows the template `/PlayMemory/Page=$p/Memory=$m/Cue=$c/Level=$l/Fade=$t`. The manual's worked example, page 1 memory 2 cue 3 at 100% in 4 seconds, is `/PlayMemory/Page=1/Memory=2/Cue=3/Level=100/Fade=4000`. Fade is milliseconds. Level is 0 to 100, and a later send with `Level=0` fades that cue down. Page is 1 to 10. Memory is 1 to 10. Only one OSC Play Memory trigger may be saved. After it is saved, the manual says the desk listens for every Play Memory message, and the message itself carries the page, memory, cue, level, and fade.

That fade is the virtual red playback fader moving to the level in the message, not the cue's recorded fade in and fade out. The manual says to set the cue's own fades to 0 if you want only the OSC time, or set the OSC fade to 0 if you want only the cue's times. Next Cue does not take a fade time. The manual says the editor shows the exact OSC string for Next Cue, All Cues Off, and Override, and you copy that string. If the memory is down, Next Cue advances and fades up to 100%. If it is already up, Next Cue advances and keeps the current level. All Cues Off fades out every active cue.

OSC still uses the original numbers after a rename. The manual's examples: a cue renamed Blue Wash is still Cue 3 in the message, and a memory renamed Act1 is still P1-M1. Remote triggers and the red faders are latest-takes-precedence. A trigger can leave the physical fader off the level that is on stage until you move that fader through its range. [Fire ChamSys QuickQ playbacks over OSC](/use-cases/fire-chamsys-quickq-playbacks-over-osc) is another small-desk OSC map, with its own addresses.

## How to set it up

1. Connect the cue machine to the Mantra Lite Ethernet port. On Windows, the manual says the network profile for that adapter has to be Private. Give the desk an address on that network.
2. In the Remote Trigger Editor, add one OSC trigger, action Play Memory, and set the port to the port your sender will use. Save it. The manual says a second OSC Play Memory trigger is not how you target another cue. One saved trigger hears every `/PlayMemory/...` message.
3. Send the manual's example, `/PlayMemory/Page=1/Memory=2/Cue=3/Level=100/Fade=4000`, only after page 1 memory 2 cue 3 is a cue you can afford to see. Then send the same path with `Level=0` to fade it down.
4. If the cue's recorded fade and the OSC fade both fight, set one of them to 0, using the manual's rule: OSC fade is the virtual red fader, cue fade is the recorded in and out.
5. For Next Cue or All Cues Off, copy the string the editor prints for that action. Do not rename your way out of a number. The message keeps the original cue and memory numbers.

Source: [Mantra Lite user manual v4.01](https://www.lsccontrol.com.au/uploads/downloads/Mantra%20Lite%20User%20Manual%20v4.01%20April%202026.pdf).

## FAQ

### Is there a default OSC port?
The v4.01 manual does not print one. You type a port from 1 to 65535 in the trigger, and the sender uses that same port.

### Why did a renamed cue ignore the new name?
OSC uses the original numbers. The manual says a cue renamed Blue Wash is still addressed as Cue 3, and a memory renamed Act1 is still P1-M1.

### What does the fade number move?
The Play Memory fade, in milliseconds, moves the virtual red fader to the level in the message. It is not the cue's recorded fade in or fade out. Next Cue does not take a fade time.
