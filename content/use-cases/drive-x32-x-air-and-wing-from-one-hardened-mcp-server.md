---
title: "Drive X32, X-Air and WING from one hardened MCP server"
slug: drive-x32-x-air-and-wing-from-one-hardened-mcp-server
category: "Audio"
tools: ["Behringer X32", "Behringer X-Air", "Behringer WING", "MCP", "Python"]
difficulty: Advanced
source_url: https://github.com/nathanrcast/osc-mixer-mcp
summary: "osc-mixer-mcp detects the console family on connect and exposes one tool set for faders, sends, EQ, scenes and RTA. An IP allowlist and per-model OSC deny lists limit what a model can send."
---

## What it does

osc-mixer-mcp is an Apache-2.0 MCP server. The README says it is forked from [darkwings/OSC_MCP](https://github.com/darkwings/OSC_MCP). It covers X-Air (XR12, XR16, XR18, X18, MR18) on UDP 10024, X32 and M32 on 10023, and WING on 2223. On connect it probes those ports, identifies the model and loads that model's profile.

The tools work in dB and by name. Examples in the README are `set_channel_fader("Kick", -5)` and `set_channel_send_to_bus("Kick", "Drummer", -10)`. It also covers mutes, pan, gain, phantom power, 4/6-band EQ, DCAs, scene recall, meters and a 100-band RTA capture, plus a `batch` call that applies many changes in one round trip.

The README lists a network allowlist that rejects IPs outside permitted networks, and per-model allow and deny lists on raw OSC. Network reconfiguration, show-wipe, `/node` pass-through and WING's `/#hash` form are denied on every model. Several WING addresses are marked UNVERIFIED, and the server refuses WING scene recall and metering rather than guess.

## How to set it up

1. Clone the repo and run it with `uv`. For Claude Code the README's line is `claude mcp add osc-mixer -- uv run --directory /path/to/osc-mixer-mcp osc-mixer-mcp`.
2. The built-in allowlist is `192.168.1.0/24`. If the console is on another network, set `OSC_MCP_ALLOWED_NETWORKS` or edit `ALLOWED_NETWORKS` in `src/osc_mcp/config.py`.
3. Ask the assistant to call `connect_mixer` with the console IP, then `get_mixer_info` to read valid channel, bus and DCA ranges.
4. The README's suite runs offline against a loopback UDP console: `uv run pytest`.

Source project: [nathanrcast/osc-mixer-mcp](https://github.com/nathanrcast/osc-mixer-mcp)

## FAQ

### How is this different from other X32 MCP servers?
The README describes one vocabulary for three console families, and it gates raw OSC per model. Compare it with the X32-only servers already listed on this site.

### Is WING fully supported?
Not yet. The README marks several WING addresses UNVERIFIED and says scene recall and metering are refused on WING.
