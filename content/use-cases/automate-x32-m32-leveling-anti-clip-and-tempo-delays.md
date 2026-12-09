---
title: "Automate X32/M32 leveling, anti-clip and tempo delays over OSC"
slug: automate-x32-m32-leveling-anti-clip-and-tempo-delays
category: "Audio"
tools: ["Behringer X32", "Midas M32", "OSC", ".NET"]
difficulty: Advanced
source_url: https://github.com/CristianMoresi/M32LiveConsoleTool
labels: ["Experimental"]
summary: "M32 Live Console Tool is an MIT-licensed app that holds channels at a target level, pulls gain down on confirmed clipping, and syncs delay FX to tempo. A built-in simulator lets you try it with no console."
---

## What it does

M32 Live Console Tool is a mixing-automation app for the Midas M32 and Behringer X32. Its README says it is not a remote control or a backup utility. It talks OSC over UDP (10023 to the console, 10024 back), reads the console's meter bundles, and runs three modules on that history.

- **Auto-leveling:** you set a target for each watched channel or bus. The app compares the moving average with the target and nudges the fader with slew-limited moves. It stays out of the way on muted channels, and it stands down when the engineer touches that fader.
- **Auto anti-clipping:** after confirmed clipping it lowers gain at the source, either the local head amp or the AES50 stage box. It only attenuates and never raises gain on its own. There is a configurable accumulated-reduction limit (default 24 dB).
- **Auto delays:** it detects tempo from a click, a percussive channel or tap tempo. It then sets the console's delay FX slots to a rhythmic figure such as a dotted eighth. It first asks the console which effect sits in each slot.

It also ships a simulator, a terminal dashboard, a panic key that returns full manual control at once, and named presets. The project is new and has no stars yet, so treat it as experimental.

## How to set it up

1. Download the single-file build for Windows, Linux or macOS from the project's latest release page. The binaries are not code-signed, so the first launch needs a one-time OS confirmation.
2. Start it in a terminal and follow the first-run wizard. Run it against the built-in M32 simulator first.
3. Point it at the console's IP, choose which channels and buses to watch, and set targets and per-channel maximum fader levels.
4. Rehearse at soundcheck with the panic key in reach. Leave anti-clip limits conservative, because it moves real preamp gain.

Source: [CristianMoresi/M32LiveConsoleTool](https://github.com/CristianMoresi/M32LiveConsoleTool)

## FAQ

### Can it run without a console?
Yes. The README describes a built-in M32 simulator for running and developing with no hardware.

### Will it fight the engineer?
The README says the leveler detects manual fader moves and stands down, resuming only after the fader settles and real signal returns. The panic key hands back full manual control.

### Does it raise gain after clipping stops?
No. The README says anti-clip only attenuates.
