---
title: "Automate X32/M32 leveling, anti-clip and tempo delays over OSC"
slug: automate-x32-m32-leveling-anti-clip-and-tempo-delays
category: "Audio"
tools: ["Behringer X32", "Midas M32", "OSC", ".NET"]
difficulty: Advanced
source_url: https://github.com/CristianMoresi/M32LiveConsoleTool
summary: "M32 Live Console Tool is an MIT-licensed app that holds channels at a target level, pulls gain down on confirmed clipping, and syncs delay FX to tempo. A built-in simulator lets you try it with no console."
---

## What it does

M32 Live Console Tool is a mixing-automation app for the Midas M32 and Behringer X32. Its README says it is not a remote control or a backup utility. It talks OSC over UDP (10023 to the console, 10024 back), reads the console's meter bundles, and runs three modules on that history.

- **Auto-leveling:** you set a target for each watched channel or bus. The app compares the moving average with the target and nudges the fader with slew-limited moves. It stays out of the way on muted channels, and it stands down when the engineer moves that fader.
- **Auto anti-clipping:** after confirmed clipping it lowers gain at the source, either the local head amp or the AES50 stage box. It only attenuates and never raises gain on its own. There is a configurable accumulated-reduction limit (default 24 dB).
- **Auto delays:** it detects tempo from a click, a percussive channel or tap tempo. It then sets the console's delay FX slots to a rhythmic figure such as a dotted eighth. It first asks the console which effect sits in each slot.

It also ships a simulator, a terminal dashboard, a panic key (F12) that returns full manual control at once, and named presets. The README says clip protection reacts to metering and is not an audio limiter, and that a particular firmware, AES50 stage box or stereo link still needs a supervised session on the hardware.

## How to set it up

1. Download the single-file build for Windows x64, Linux x64 or macOS (Apple Silicon or Intel) from the project's latest release page. The binaries are not code-signed. Windows may ask you to confirm through SmartScreen, and macOS needs the quarantine flag cleared with `xattr -d com.apple.quarantine M32LiveConsoleTool`.
2. Start it in a terminal. The first launch runs a short wizard for the mixer IP, the OSC ports, and which channels and buses to watch. At startup it also asks whether to use the built-in M32 simulator.
3. Point it at the console's IP, choose which channels and buses to watch, and set a target and a maximum fader level on each one.
4. F12 is the panic key and returns full manual control. Anti-clip changes real preamp gain, and it only attenuates.

Source project: [CristianMoresi/M32LiveConsoleTool](https://github.com/CristianMoresi/M32LiveConsoleTool)

## FAQ

### Can it run without a console?
Yes. The README describes a built-in M32 simulator for running and developing with no hardware.

### Will it fight the engineer?
The README says the leveler detects manual fader moves and stands down, resuming only after the fader settles and real signal returns. The panic key hands back full manual control.

### Does it raise gain after clipping stops?
No. The README says anti-clip only attenuates.
