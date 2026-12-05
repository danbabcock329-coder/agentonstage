---
title: "Draft an OSCAR layout without sending OSC"
slug: draft-an-oscar-layout-without-sending-osc
category: "Show Control"
tools: ["OSCAR", "MCP"]
difficulty: Intermediate
source_url: https://github.com/trafalmejo/OSCAR
summary: "A running OSCAR can draft a phone layout over MCP. create_draft is the only write, and no tool sends OSC, MIDI, or DMX until you open the draft."
---

## What it does

OSCAR's README says a running OSCAR is an MCP server. An assistant can read projects, what is published, each widget's settings, the MIDI ports, and recent network activity. It can also draft a whole interface as HTML. The draft is checked by the widgets' own validators and listed under File, Open project or template, with a Draft badge.

The README is explicit about the boundary. No tool touches the wire. Nothing is sent, published, or driven, and no project is changed. A draft does nothing until you open it and decide.

The tools it names are `status`, `list_projects`, `read_project`, `list_published`, `read_published`, `installation_map`, `midi_ports`, `recent_activity`, `describe_widgets`, `validate_draft`, and `create_draft`. `create_draft` is the only one that writes. `installation_map` is built from settings: each OSC destination, MIDI port, and DMX output the published interfaces talk to, plus what this computer has plugged in. The README says that map sends nothing onto the network.

The helper the client starts is `npx -y createwithoscar`. It finds this OSCAR through `~/.oscar/mcp.json`, which the README says is written on every start, and passes each request on. OSCAR's own endpoint is on `127.0.0.1`. The port and the bearer token are in that file. The token is new on every start. The server answers this machine only. The switch behind the MCP pill closes it. `MCP: false` in `lib/features.js` removes the server. If OSCAR is not running, the README says the assistant still sees the tools and is told to ask you to start OSCAR.

[Drive TouchDesigner from a phone with OSCAR](/use-cases/drive-touchdesigner-from-a-phone-with-oscar) is a published rack that sends OSC. This page does not send. Opening the draft is the step that can.

## How to set it up

1. Start OSCAR and confirm the MCP pill in the top bar is green.
2. For Claude Code, the README's command is `claude mcp add oscar -- npx -y createwithoscar`. Claude Desktop uses the `OSCAR.mcpb` bundle from the website. Another MCP client uses command `npx` and arguments `-y createwithoscar`.
3. Ask for `status` and `installation_map` before a draft. The map is the destinations the published pages already have. It does not transmit.
4. Ask for a draft, then open it yourself from File, Open project or template. The README says it is marked Draft. Review the widget addresses before you publish.
5. If the pill is off, or `~/.oscar/mcp.json` is missing because OSCAR has not been started this session, start OSCAR again. The token changes on every start.

Source project: [trafalmejo/OSCAR](https://github.com/trafalmejo/OSCAR).

## FAQ

### Can the assistant fire a cue while it is drafting?
The README says no tool sends, publishes, or drives, and no project is changed. `create_draft` writes a draft you still have to open.

### Where is the port and the token?
In `~/.oscar/mcp.json`, rewritten on every start. The endpoint is on `127.0.0.1` and accepts a bearer token from that file. The README says the server answers this machine only.

### What if OSCAR is closed?
The helper still exposes the tools, and the README says the assistant is told to ask you to start OSCAR. The MCP pill has to be green before a read of the live project can succeed.
