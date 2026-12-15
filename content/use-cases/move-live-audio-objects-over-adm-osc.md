---
title: "Move live audio objects over ADM-OSC"
slug: move-live-audio-objects-over-adm-osc
category: "Audio"
tools: ["ADM-OSC", "OSC"]
difficulty: Intermediate
source_url: https://immersive-audio-live.github.io/ADM-OSC/
summary: "ADM-OSC 1.0 sends object position as OSC over UDP port 4001, and query replies use port 4002. /adm/obj/1/xyz is normalized x, y, z. A message with no arguments is a query."
---

## What it does

ADM-OSC is the living standard published at immersive-audio-live.github.io, dated 16 October 2026, for Audio Definition Model object metadata over OSC. The page says version 1.0 was announced at the AES Show in 2024. The editors named there are Mathieu Delquignies of d&b audiotechnik and Michael Zbyszyński of L-Acoustics. The introduction describes the grammar as a basic layer between object editors and object renderers, and says it is not aimed at replacing a manufacturer's fuller protocol.

Section 4.3 says ADM-OSC typically uses UDP. It recommends port 4001 for one-way traffic, the default for senders and receivers, and port 4002 for return messages. Both ports should be editable.

Object numbers are positive integers starting at 1. Addresses have the form `/adm/obj/` plus that number. Packed Cartesian position is `/adm/obj/n/xyz`, three floats. The coordinate section says `x = 1.0` is right, `y = 1.0` is forward, and `z = 1.0` is up, each normalized from -1.0 to 1.0. Packed polar position is `/adm/obj/n/aed`: azimuth, elevation, then distance. Azimuth 0° is straight ahead, positive azimuth is to the left, and the page's front-left example is +30°. Elevation +90° is straight up. Azimuth runs from -180 to 180, elevation from -90 to 90, and normalized distance from 0.0 to 1.0, default 1.0. The minimum sender implements at least one of `xyz` or `aed` and uses the packed message for position updates. The minimum receiver listens on port 4001, handles at least one of those two, and clamps an out-of-range value instead of failing the message.

`/adm/obj/n/gain` is a linear gain. If it is absent, the gain section says to assume 1.0. That section sets no maximum and tells the receiver to clamp to its own limit. `/adm/obj/n/mute` is an integer, 1 for muted and 0 for active, default 0. `/adm/obj/n/name` is a string of up to 128 characters. `/adm/env/change` is a string, also up to 128 characters, for a scene or program change. Listener position is `/adm/lis/xyz`. Listener orientation is `/adm/lis/ypr`, yaw then pitch then roll.

A message with no arguments is a query. The page's example sends `/adm/obj/1/gain` and shows a reply such as `/adm/obj/1/gain 0.75`. The receiver answers the sender's IP on the return port, default 4002. Any address in the specification can be queried that way. The rate section says position is often sent quickly, and it cites S-ADM at about one message every 20 ms, or 50 Hz. Interpolation messages are not part of ADM-OSC 1.0.

[Move SPAT Revolution sources over OSC](/use-cases/move-spat-revolution-sources-over-osc) documents FLUX's own `/source` grammar. That entry notes ADM-OSC as a separate connection preset. [Move d&b Soundscape objects on a DS100 over OSC](/use-cases/move-d-and-b-soundscape-objects-on-a-ds100-over-osc) and [Place L-ISA sources and fire snapshots over OSC](/use-cases/place-l-isa-sources-and-fire-snapshots-over-osc) are those products' own maps.

## How to set it up

1. Send UDP to port 4001 unless the receiver is set somewhere else. Section 4.3 says the ports should be user editable. Listen on port 4002 when you want query replies.
2. Number the first object 1. Move it with `/adm/obj/1/xyz` and three floats in the range -1 to 1, with positive x to the right, positive y forward, and positive z up. Or send `/adm/obj/1/aed` as azimuth, elevation, then distance. Keep position updates on one of those packed forms.
3. Set level with `/adm/obj/1/gain` and a linear float. The spec's assumed value, when gain is omitted, is 1.0, and it publishes no maximum. Mute with `/adm/obj/1/mute` and the integer 1. Send 0 for active.
4. Query by sending the same address with no arguments. The spec's gain example comes back as `/adm/obj/1/gain` plus a float, to the sender's IP on port 4002.
5. Send a scene label with `/adm/env/change` and a string of at most 128 characters. The spec's example is `/adm/env/change day`. Use the product's own map for parameters this grammar does not list.

Source: [ADM-OSC living standard, 16 October 2026](https://immersive-audio-live.github.io/ADM-OSC/).

## FAQ

### Is x = 1 the left side of the room?
The coordinate section says `x = 1.0` is right, `y = 1.0` is forward, and `z = 1.0` is up. In polar, 0° azimuth is straight ahead and positive azimuth is to the left. The page's front-left speaker is +30°.

### Does mute 1 mean muted?
Yes. The object table says 1 means muted and 0 means active, and the default is 0. Gain is a separate linear float. The spec assumes 1.0 when gain is omitted, and it does not publish a maximum.
