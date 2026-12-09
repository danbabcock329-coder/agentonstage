---
title: "Drive X32, X-Air and WING from one hardened MCP server"
slug: drive-x32-x-air-and-wing-from-one-hardened-mcp-server
category: "Audio"
tools: ["Behringer X32", "Behringer X-Air", "Behringer WING", "MCP", "Python"]
difficulty: Advanced
source_url: https://github.com/nathanrcast/osc-mixer-mcp
labels: ["Experimental"]
summary: "osc-mixer-mcp detects the console family on connect and exposes one tool set for faders, sends, EQ, scenes and RTA. An IP allowlist and per-model OSC deny lists limit what a model can send."
---

## What it does

osc-mixer-mcp is an Apache-2.0 MCP server, forked from darkwings/OSC_MCP. It covers X-Air (XR12, XR16, XR18, X18, MR18) on UDP 10024, X32 and M32 on 10023, and WING on 2223. On connect it probes the ports, identifies the model and loads that model's profile.

The tools work in dB and by name. Examples are `set_channel_fader("Kick", -5)` and `set_channel_send_to_bus("Kick", "Drummer", -10)`. It also covers mutes, pan, gain, phantom power, 4/6-band EQ, DCAs, scene recall, meters and a 100-band RTA capture, plus a `batch` call that applies many changes in one round trip.

The point of the fork is safety. The README lists a network allowlist that rejects IPs outside permitted networks, and per-model allow and deny lists on raw OSC. Network reconfiguration and show-wipe messages are denied on every model. It warns that several WING addresses are unverified, and the server refuses WING scene recall and metering rather than guess.

## How to set it up

1. Clone the repo and run it with `uv`. For Claude Code: `claude mcp add osc-mixer -- uv run --directory /path/to/osc-mixer-mcp osc-mixer-mcp`.
2. Edit the allowed networks in `src/osc_mcp/config.py`, or set `OSC_MCP_ALLOWED_NETWORKS`, to the console's subnet only.
3. Ask the assistant to call `connect_mixer` with the console IP, then `get_mixer_info` to read valid channel, bus and DCA ranges.
4. Try batch changes on a console with no audience first. The test suite runs offline against a loopback UDP console with `uv run pytest`.

Source: [nathanrcast/osc-mixer-mcp](https://github.com/nathanrcast/osc-mixer-mcp)

## FAQ

### How is this different from other X32 MCP servers?
It spans three console families with one vocabulary and gates raw OSC per model. Compare it with the X32-only servers already listed on this site.

### Is WING fully supported?
Not yet. The README marks several WING addresses UNVERIFIED and says scene recall and metering are refused on WING.
