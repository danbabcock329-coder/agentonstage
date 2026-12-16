---
title: "Cut a FOR-A Hanabi switcher from Companion"
slug: cut-a-for-a-hanabi-switcher-from-companion
category: "LED/Video"
tools: ["FOR-A Hanabi", "Bitfocus Companion", "WebSocket"]
difficulty: Intermediate
source_url: https://github.com/bitfocus/companion-module-fora-hvs/blob/master/companion/HELP.md
summary: "Companion module fora-hvs 2.0.0 opens a websocket on port 8621 for HVS 100, 390, and 2000. An HVS 100 cut is SET.ME_XPT_ME1_BKGD_TRS_AUTO_STAT:3."
---

## What it does

Bitfocus Companion module `fora-hvs`, version `2.0.0` in `package.json` on the repository's master branch, controls a FOR-A Hanabi switcher over the websocket protocol the help file calls undocumented. The help file says the official remote control is the `BVS-3000/DVS` or `GVG-100` protocol over the serial port, and that a FOR-A software update could break this path. The tested models in the help file are HVS 100/110, HVS 2000, and HVS 390 (ME1 and ME2).

[Take a FOR-A HVS-30ED crosspoint over UDP](/use-cases/take-a-for-a-hvs-30ed-crosspoint-over-udp) is the HVS-30ED editor interface, version 1.00.8, UDP port 8740, one client, with byte commands such as `03 01 80 01`. The HVS-30ED is not in this module's tested-model list. This module's connection fields are a model dropdown, default `HVS100`, and a Target IP. `initWebSocket` in `index.js` opens `ws://` plus that IP plus `:8621`. On open it sends the model's `get_state` command. For the HVS 100 and HVS 390 that string is `GET.ALLDATA_ME_XPT`. For the HVS 2000 it is `GET.PNL_ALLDATA`. A host that fails the IPv4 check sets the status to Bad Config with `WS URL is not defined or invalid`. A close schedules another connect 5 seconds later while the instance is still initialized.

The help file's current features, for every tested model, are ME source changes, AUX source changes, cut and auto on an ME and on MELite, cut and auto on KEY, DSK, and FlexKey, macro recall by id, reboot, a custom command, and variables for Key On Air and Last Recalled Event. Event recall by id is listed for the HVS 100/110 only. MELite source changes are listed for the HVS 2000 only. In `actions.js`, the MELite and Flex Key actions are added only when `config.model` is `HVS2000`. Feedbacks, tally, and pulling source names from the switcher are under Planned / Coming Soon.

On the HVS 100 and HVS 390, a cut of ME 1 is `SET.ME_XPT_ME1_BKGD_TRS_AUTO_STAT:3`. Auto uses `:1` in that same string. Program source 1 on ME 1 is `SET.ME_XPT_ME1_BKGD_A:1`. Preview uses layer `B`. Source id `0` is labeled Black. In `protocol_hvs390.js`, Still 3 is id `29` and Still 4 is id `30`, the same ids as Still 1 and Still 2. An AUX take is `SET.ME_XPT_AUX1:1` for AUX 1, source 1. A macro is `CMD.04058100` plus a 2-digit hex id. On the HVS 2000 the strings differ: a cut of ME 1 is `SET.M1BG_TRANSITION:CUT`, auto is `SET.M1BG_TRANSITION:AUTO`, program is `SET.M1BG_XPT_PGM:` plus the source id, and a macro is `SET.MACRO_PLAY:` plus the decimal macro number plus `=0`. An HVS 2000 MELite 1 cut is `SET.MEL1_TRANSITION:CUT`. The HVS 2000 protocol file comments out reboot and event recall and marks reboot "Not supported on HVS2000".

The Recall Event action reads a number from 0 to 99, adds 1, and sends that as 2-digit hex. The comment in `actions.js` says the switcher labels events from 0 and recalls them 1-based. Event number `0` therefore goes out as `01`. The help file says a custom command the switcher does not understand may drop the connection.

## How to set it up

1. Add the `fora-hvs` connection in Companion. Choose the model. The dropdown default is `HVS100`, labeled HVS 100/110. The other choices in `index.js` are `HVS390` and `HVS2000`. Enter the switcher's IPv4 address in Target IP.
2. Wait for the websocket. The URL the module logs is `ws://` plus that address plus `:8621`. A matching open sends `GET.ALLDATA_ME_XPT` on an HVS 100 or HVS 390, and `GET.PNL_ALLDATA` on an HVS 2000. If the socket closes, the module tries again after 5 seconds.
3. On an HVS 100 or HVS 390, cut ME 1 with Transition ME, type Cut. The command that builds is `SET.ME_XPT_ME1_BKGD_TRS_AUTO_STAT:3`. Put source 1 on program with Set ME, layer A / PGM, which sends `SET.ME_XPT_ME1_BKGD_A:1`. Source `0` is Black in that model's source list.
4. On an HVS 2000, the cut string is `SET.M1BG_TRANSITION:CUT`. MELite 1 cut is `SET.MEL1_TRANSITION:CUT`. Macro recall uses the decimal form `SET.MACRO_PLAY:0=0` for macro 0. The protocol file leaves reboot and event recall commented out.
5. For a custom command, send only a string you already know the switcher accepts. The help file says a command the switcher does not understand may drop the connection. The Reconnect action in `actions.js` has the tooltip `If the switcher drops the connection, this action will reconnect.`

Source: [companion-module-fora-hvs HELP.md](https://github.com/bitfocus/companion-module-fora-hvs/blob/master/companion/HELP.md), master branch, package `fora-hvs` `2.0.0`. The port and command strings are from [`index.js`](https://github.com/bitfocus/companion-module-fora-hvs/blob/master/index.js), [`actions.js`](https://github.com/bitfocus/companion-module-fora-hvs/blob/master/actions.js), [`protocol_hvs100.js`](https://github.com/bitfocus/companion-module-fora-hvs/blob/master/protocol_hvs100.js), [`protocol_hvs390.js`](https://github.com/bitfocus/companion-module-fora-hvs/blob/master/protocol_hvs390.js), and [`protocol_hvs2000.js`](https://github.com/bitfocus/companion-module-fora-hvs/blob/master/protocol_hvs2000.js).

## FAQ

### How is this different from the HVS-30ED UDP page?
This module opens `ws://<ip>:8621` and speaks text commands such as `SET.ME_XPT_ME1_BKGD_TRS_AUTO_STAT:3`. The help file's tested models are HVS 100/110, HVS 2000, and HVS 390. [Take a FOR-A HVS-30ED crosspoint over UDP](/use-cases/take-a-for-a-hvs-30ed-crosspoint-over-udp) is editor protocol 1.00.8 on UDP port 8740, and its sample take is the four bytes `03 01 80 01`.

### Does event 0 recall the event labeled 0?
The Recall Event action adds 1, then formats 2-digit hex. Number `0` is sent as `01`. The help file limits event recall to the HVS 100/110. The HVS 2000 protocol file comments that command out. The HVS 100 macro string is hex, `CMD.04058100` plus the id. The HVS 2000 macro string keeps the decimal id, `SET.MACRO_PLAY:0=0` for macro 0.

### What happens if a custom command is wrong?
The help file says a command the switcher does not understand may drop the connection. The module's Reconnect action is the documented way to open the socket again. Tally feedback is listed under Planned / Coming Soon, so this version's variables are the Key On Air and Last Recalled Event values the help file names.
