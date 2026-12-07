---
title: "Fire a Luminair scene over OSC"
slug: fire-a-luminair-scene-over-osc
category: "Lighting"
tools: ["Luminair", "OSC"]
difficulty: Intermediate
source_url: https://support.luminair.app/hc/en-us/article_attachments/4411741402388
labels: ["Commercial product"]
summary: "Enable OSC Input in Luminair and read the port on that screen. /scenes/1 with int 1 toggles scene 1. An optional float sets a fade of 0 to 60 seconds."
---

## What it does

The Luminair 4 user manual says OSC input stays off until you enable it under Settings, OSC Input. You pick the port Luminair receives on. Luminair publishes that service over Bonjour, and the same view shows the IP address and port at the bottom. The manual does not print one factory port.

`/parameters/[i]/fader` takes a float from 0.0 to 1.0 and sets the fader at that index. Color-changer parameters use `/parameters/[i]/scolor/r`, `/scolor/g`, and `/scolor/b` for the start color, and `/ecolor/r`, `/ecolor/g`, and `/ecolor/b` for the end color, each a float from 0.0 to 1.0. `/parameters/[i]/xy` takes two floats, x and y, each from 0.0 to 1.0, and the manual limits that to XY Control parameters. `/parameters/[i]/so` with int 1 toggles solo for that parameter.

`/scenes/[i]` with int 1 toggles that scene. The manual says an optional extra float, from 0.0 to 60.0, is a custom fade time. Sequence commands in the same table are marked for full-screen Sequences mode only. `/sequences/[sequence number]/scenes/[i]/go` with int 1 goes to that scene on the default fade. `/sequences/[sequence number]/scenes/[i]/go/fadetime` takes a float from 0.0 to 60.0. `/sequences/[sequence number]/activate` with int 1 activates the sequence. The playback fader is printed with a singular path, `/sequence/[sequence number]/playfader`, a float from 0.0 to 1.0.

`/command/mode` is int 0 for Controls or int 1 for Sequences. `/command/blackout` with int 1 toggles the master blackout. `/command/masterlevel` is a float from 0.0 to 1.0. `/command/play` is int 0 or 1 and starts full-screen sequence playback. `/command/stop` with int 1 stops it. `/command/next` and `/command/previous` step scenes. `/command/setplaymode` is an int from 0 to 4: Loop Sequence, Play-Thru, Play to Next, Infinity, and Play-Thru All.

The same manual's URL-scheme section is for another app on the same device, and it says the scheme follows the OSC methods. The worked example is `luminair:///parameters/1/fader?1.0`, which sets the first fader parameter to full. The Pro section, further on, says Luminair Pro can output up to 4 universes, 2048 DMX channels, over Art-Net, sACN, and KiNET. That section is the output path, not the OSC table.

## How to set it up

1. In Luminair open Settings, OSC Input, and enable it. Choose the receive port. Read the IP and port printed at the bottom of that view, or use the Bonjour service the manual says Luminair publishes.
2. Send `/parameters/1/fader` with a float from 0.0 to 1.0 to move the first parameter fader. The index is the parameter's index in the project, not a DMX address.
3. Toggle scene 1 with `/scenes/1` and int 1. Add a float from 0.0 to 60.0 when that scene should use a custom fade instead of the fade stored on the scene.
4. For a sequence, switch mode with `/command/mode` and int 1, then `/sequences/1/activate` with int 1. The manual marks `/sequences/.../go` for full-screen Sequences mode only.
5. Treat `/command/blackout` with int 1 as a toggle of the master blackout, which is the wording in the command table, and read the output back on the DMX monitor before it faces an audience.

Source: [Luminair 4 user manual](https://support.luminair.app/hc/en-us/article_attachments/4411741402388), OSC Input and URL Scheme.

## FAQ

### Does the manual name a default OSC port?
No. It says you select the port under Settings, OSC Input, and that the IP and port are shown at the bottom of that view. Bonjour is how it publishes the service.

### Does `/scenes/1` with int 1 force the scene on?
The manual says int 1 toggles the enabled status of that scene. A second int 1 toggles it again. The optional float is a fade from 0.0 to 60.0 seconds, not a second on/off flag.

### Why is the playback fader `/sequence/` and not `/sequences/`?
That is how the command table prints it. Activate, go, and go/fadetime use `/sequences/[sequence number]/...`. The playback-position fader is `/sequence/[sequence number]/playfader`.
