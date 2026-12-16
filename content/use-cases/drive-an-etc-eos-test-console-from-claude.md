---
title: "Drive an ETC Eos test console from Claude"
slug: drive-an-etc-eos-test-console-from-claude
category: "Lighting"
tools: ["ETC Eos", "OSC", "MCP"]
difficulty: Advanced
source_url: https://github.com/ReynoldsProductions/ETC-EOS-MCP
summary: "This Eos MCP sends OSC to port 8000 and listens on 8001 as user 99. The README builds it for a test system. Record and raw commands need confirm true."
---

## What it does

[ETC-EOS-MCP](https://github.com/ReynoldsProductions/ETC-EOS-MCP) is an MCP server the README names `eos-mcp-server`. Claude talks to the server, the server sends OSC over UDP to an Eos-family console or a Nomad Puck, and Eos remains the show. The README says the server never writes DMX or sACN itself. It also says the project was built for a test system, not a live rig.

The tools the README lists are `eos_fire_cue`, `eos_go`, `eos_select_cue`, `eos_record_cue`, `eos_set_channel_level`, `eos_select_channel`, `eos_set_parameter`, `eos_nudge_wheel`, `eos_set_fader`, `eos_configure_fader_bank`, `eos_fire_macro`, `eos_send_raw_command`, and `eos_get_status`. `eos_record_cue` and `eos_send_raw_command` overwrite show data. The README says OSC carries no undo prompt for that, and both tools do nothing to the console unless the call includes `confirm: true`. Without it they return a preview. The README also rate-limits those two calls to one per few seconds per action.

The server claims its own OSC user so its command line stays off the operator's line. `EOS_USER_ID` defaults to `99`. Values `1` through `99` are virtual users. `-1` is whoever is at the desk, and the README says that warns at startup because a command can land in the middle of the operator's typing. `0` is the background user, and the README says it is rejected because `eos_record_cue` and `eos_send_raw_command` would do nothing. A blank show has no cue list 1 yet. Recording into a missing list returns `Cue List Does Not Exist`. The README's workaround on that show is the bare `Record Enter` command, which it says targets cue list 1, cue 1, after which numbered records into that list work.

[Agent control of ETC Eos and Nomad over OSC](/use-cases/agent-control-of-etc-eos-and-nomad-over-osc) is Nairolf138's server, with read-only and strict modes. [Read Eos live status while an assistant drives it](/use-cases/read-eos-live-status-while-an-assistant-drives-it) is MaybeItsAdam's `eos-mcp`, which mirrors the status Eos pushes. [Fire ETC Eos cues over the OSC dictionary](/use-cases/fire-etc-eos-cues-over-the-osc-dictionary) is the `/eos` address list. This page is ReynoldsProductions' server, the user-id claim, and the `confirm: true` gate. The README also says colour arguments on the hardware it tried are 0–100, where ETC's published OSC note says 0–1, and it points that finding at `docs/eos-osc-findings.md`.

## How to set it up

1. On Eos, open Setup, System, Show Control, OSC. Enable OSC RX on port `8000`. Enable OSC TX on port `8001`, and set the TX IP address to the machine running this server. The README says a TX address aimed at the console still lets commands through and returns no status. Also enable UDP Strings & OSC for that interface under Setup, System, Network, Interface Protocols.
2. In the repo, run `npm install` and `npm run build`. `EOS_HOST` is required. `EOS_SEND_PORT` defaults to `8000` and `EOS_LISTEN_PORT` defaults to `8001`. A port that is empty or not a whole number from 1 to 65535 is rejected at startup. Leave `EOS_USER_ID` at `99` unless you mean to pick another virtual user in `1`–`99`.
3. Point the MCP client at `node` and the absolute path of `dist/index.js`. The README's Claude Desktop example names the server `eos` and sets `EOS_HOST` to `192.168.1.50`. `eos_get_status` reads recent OSC feedback, including the active cue and the command-line echo, once the console's TX IP is this machine.
4. Keep the first show file a test file. `eos_record_cue` and `eos_send_raw_command` need `confirm: true` or they only return a preview. On a blank show, create the cue list on the console first, or record the first cue with `Record Enter`, which the README says lands on cue list 1, cue 1. A later `Record Cue <list>/<number>` into a list that still does not exist returns `Cue List Does Not Exist`.
5. The README's hardware probe is `npm run build` and then `EOS_HOST=10.0.0.5 node tools/diagnostics/probe.mjs`. OSC over UDP has no login. The README's instruction is to keep that network isolated the same way the DMX and sACN network already is.

Source: [ReynoldsProductions/ETC-EOS-MCP](https://github.com/ReynoldsProductions/ETC-EOS-MCP) README on the default branch.

## FAQ

### Can this point at a show that has an audience?
The README says it was built for a test system, not a live rig. `eos_record_cue` and `eos_send_raw_command` can overwrite show data, OSC gives no undo prompt, and both stay as a preview until `confirm: true`. Calls to those two tools are rate-limited to one per few seconds per action. UDP OSC has no authentication.

### Why would commands work and status stay empty?
OSC TX on the console has to use port `8001`, and the TX IP has to be the machine running this server. The README says commands still run when that address is wrong, and feedback does not arrive. `EOS_USER_ID` `0` is rejected. `-1` shares the desk user's command line and warns at startup.

### How does this relate to the other Eos pages?
[Agent control of ETC Eos and Nomad over OSC](/use-cases/agent-control-of-etc-eos-and-nomad-over-osc) is the server with read-only and strict modes. [Read Eos live status while an assistant drives it](/use-cases/read-eos-live-status-while-an-assistant-drives-it) is the push-status mirror. [Fire ETC Eos cues over the OSC dictionary](/use-cases/fire-etc-eos-cues-over-the-osc-dictionary) is the address list. This server claims OSC user `99` by default and gates record and raw text on `confirm: true`. The README's colour note, from `docs/eos-osc-findings.md`, is that colour arguments it checked on hardware are 0–100.
