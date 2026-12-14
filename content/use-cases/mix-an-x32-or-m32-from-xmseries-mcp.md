---
title: "Mix an X32 or M32 from XMSeries-MCP"
slug: mix-an-x32-or-m32-from-xmseries-mcp
category: "Audio"
tools: ["XMSeries-MCP", "Behringer X32", "Midas M32", "OSC", "MCP"]
difficulty: Advanced
source_url: https://github.com/infrafast/XMSeries-MCP
summary: "XMSeries-MCP is an MCP server for X32 and M32 OSC, with a partial OSCXR mode for XAir and XR. The mixer port defaults to UDP 10023. HTTP mode listens on port 8787."
---

## What it does

XMSeries-MCP exposes typed OSC tools to an MCP client. The default map, `OSCX32M32`, targets a Behringer X32 or a Midas M32. `OSCXR` is a partial map for XAir and XR-style addressing, limited to the families in `PROTOCOL.md`. The README describes the project as a rewrite of [anteriovieira/osc-mcp-server](https://github.com/anteriovieira/osc-mcp-server), which is the server behind [Control a Behringer X32 or Midas M32 from an AI assistant](/use-cases/control-a-behringer-x32-or-midas-m32-from-an-ai-assistant). It also says this repo does not include the later `/node` schema, meter snapshot, scene-audit, or FX-algorithm schema from some other forks.

Reads and writes are dedicated tools. Raw OSC writes are not offered. Routing tools are not in this profile. FX algorithm parameters are not exposed. The README says an FX slot has no `/on` address, so `osc_set_effect_on` mutes that slot's return. Level helpers can take dB. On the X32/M32 table the README cites, `0.7500` is 0 dB and `1.0000` is +10 dB. Fades and delayed moves go through the `osc_automation_*` tools so the model is not stepping the fade itself. In `OSCXR` mode, a command that is still X32-only comes back as `Unsupported for OSCXR:` instead of waiting for an OSC reply. The README says some bug fixes were checked on live hardware at firmware 2.07 or newer.

## How to set it up

1. Use Node.js 18 or newer, with OSC enabled on the mixer. On an X32 the README points at Setup → Network for the address. Clone the repo, then `npm install` and `npm run build`.
2. For stdio, launch `node` on `dist/index.js`. Set `OSC_HOST` to the mixer. `OSC_PORT` defaults to UDP port 10023. `OSC_PROTOCOL` defaults to `OSCX32M32`. The env table's default `OSC_HOST` is `192.168.1.17`, so replace it before you connect a client.
3. Match the scan counts to the desk. The env defaults are 32 channels, 16 buses, 8 FX, and 8 DCAs. The README's validated XR16 profile is 16 channels, 4 buses, 4 FX, and 4 DCAs. On a compact OSCXR mixer, a range copied from the X32 defaults makes name resolution ask for indexes that mixer does not expose. `osc_set_mixer_counts` changes the counts without reconnecting. `osc_configure_mixer` applies a new host, port, or protocol and reconnects.
4. HTTP mode is `HTTP_PORT=8787` and `npm run start:http`. The MCP path is `/mcp` and health is `/health`. The default bind is `0.0.0.0`. The README says not to put that on the public internet, and to set `MCP_AUTH_TOKEN` so clients send `Authorization: Bearer`. Start a live question with `osc_get_mixer_status` rather than a remembered level.

Source: [infrafast/XMSeries-MCP](https://github.com/infrafast/XMSeries-MCP)

## FAQ

### Will an X32-only command be sent to an XR?
No. With `OSC_PROTOCOL` set to `OSCXR`, the README says unmapped commands return `Unsupported for OSCXR:` instead of being translated into a lossy write or left to time out.

### Can the agent type an arbitrary OSC address?
No. The README says this profile only exposes typed tools for the operations it supports, and that custom OSC writes are intentionally absent. FX parameter numbers are in that absent set.
