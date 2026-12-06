---
title: "Fire a BlinderKitten cuelist over OSC"
slug: fire-a-blinderkitten-cuelist-over-osc
category: "Lighting"
tools: ["BlinderKitten", "OSC"]
difficulty: Intermediate
source_url: https://norbertrostaing.gitbook.io/blinderkitten/annexes/osc-remote
summary: "Enable OSC Remote in BlinderKitten. /cuelist/{id}/go runs that list, and a cue id jumps. Flash is 1 on press and 0 on release. Levels are floats from 0 to 1."
---

## What it does

BlinderKitten's OSC Remote page says input is off until you enable it under File, Preferences, OSC Remote control. Addresses name the object. For a cuelist you replace `{id}` with that cuelist's id.

`/cuelist/{id}/go` fires the list. The page says a cue id can be added, `/cuelist/{id}/go/{cueId}`, to jump to that cue. `/cuelist/{id}/goback` steps back. `/cuelist/{id}/off` and `/cuelist/{id}/kill` release the list. `/cuelist/{id}/toggle` toggles it. `/cuelist/{id}/load` and `/cuelist/{id}/loadandgo` take an optional cue id. Without one, the page says the command opens the load-cue window. `/cuelist/{id}/flash` and `/cuelist/{id}/swop` take an int: 1 is press, 0 is release. `/cuelist/{id}/htplevel`, `/cuelist/{id}/ltplevel`, and `/cuelist/{id}/flashlevel` take a float from 0 to 1.

Effects, carousels, and mappers use the same `{id}` pattern. `/effect/{id}/start` and `/effect/{id}/stop` run an effect. `/effect/{id}/taptempo` taps it. `/effect/{id}/size` is a float from 0 to 1. `/effect/{id}/speed` is a float in cycles per minute. Carousels use the same start, stop, tap, size, and speed paths under `/carousel/{id}`. Mappers have start, stop, and size, and the page does not list tap tempo or speed for them.

Virtual buttons, rotaries, and faders can include a page. The page says that when the page is left off, the current page is used. `/grandmaster` takes a float from 0 to 1. The OSC Remote page does not print a UDP port. [Drive QLC+ from Claude Desktop over WebSocket](/use-cases/drive-qlc-from-claude-desktop-over-websocket) is a different free desk, with a port the QLC+ server documents.

## How to set it up

1. Turn on OSC Remote control under File, Preferences. The OSC Remote page says input stays disabled until that preference is on.
2. Read the cuelist id in BlinderKitten before you send anything. The OSC Remote page says the address is `/cuelist/` plus that id.
3. From a cue machine, send `/cuelist/{id}/go` with no arguments to advance, then `/cuelist/{id}/go/{cueId}` for a cue you can see. The page does not name the port, so use the input you already pointed at this app and confirm the list moves before you store the address.
4. Send flash and swop as a pair. The page says 1 is press and 0 is release. Send the 0 when the button releases.
5. Scale levels to 0–1, not 0–100. That includes `/grandmaster` and the cuelist `htplevel`, `ltplevel`, and `flashlevel` paths. Effect speed is in cycles per minute, not a 0–1 fraction.

Source: [BlinderKitten OSC Remote](https://norbertrostaing.gitbook.io/blinderkitten/annexes/osc-remote).

## FAQ

### Does the manual give a default port?
No. The OSC Remote page only says to enable OSC Remote control in preferences, then lists addresses. Confirm the port on the input you are sending to before a show.

### What does a flash message need?
`/cuelist/{id}/flash` takes an int. The page says 1 is press and 0 is release. `/cuelist/{id}/swop` uses the same pair.

### What if I omit the page on a virtual fader?
The page says that when page is not specified, the current page is used. `/virtfader/{col}` is that form. `/virtfader/{page}/{col}` names the page.
