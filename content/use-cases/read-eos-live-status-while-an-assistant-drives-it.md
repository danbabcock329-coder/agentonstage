---
title: "Read Eos live status while an assistant drives it"
slug: read-eos-live-status-while-an-assistant-drives-it
category: "Lighting"
tools: ["eos-mcp", "ETC Eos", "OSC", "MCP", "UDP"]
difficulty: Advanced
source_url: https://github.com/MaybeItsAdam/eos-mcp
summary: "eos-mcp sends to the console's OSC UDP RX on port 8000 and listens on port 8001. Status is only what Eos pushes. A TX address of 127.0.0.1 sends to nobody."
---

## What it does

[eos-mcp](https://github.com/MaybeItsAdam/eos-mcp) is an MIT-licensed MCP server for Eos, Gio, Ion, and ETCnomad. It sends OSC commands at the console and keeps a mirror of the status the console pushes back, so a later tool can read what just happened. The README points at ETC's "Using OSC with Eos" for the address map. Commands take effect on whatever that console is driving. The README's instruction is to point it at ETCnomad offline, or a console in Blind, until you trust it.

Two UDP paths stay independent. Commands go to `EOS_PORT_TX`, which must match the console's OSC UDP RX Port. The default is port 8000. Status arrives on `EOS_PORT_RX`, which must match the console's OSC UDP TX Port. The default is port 8001. The names are from the console's point of view, so they look crossed. Nothing is polled. `sync_state` asks Eos to publish the current state. Until that reply lands, queries say no data has been reported.

The setup failure the README calls the most common one is the TX address. OSC UDP TX IP Address has to be a real interface address on the machine running the server. Eos does not bind its transmit socket to loopback, so `127.0.0.1` in that field sends to nobody even when Nomad and the server are the same computer. Commands to `127.0.0.1` still land. The console can show TX enabled while every query stays empty. These fields live in the show file. Loading another show, including an incoming company's file, puts them back, and they have to be set again.

Every tool returns `ok`. `ok: false` means the packet never left, and `error` says why. `ok: true` only means the packet left this machine. UDP does not confirm that Eos acted. `get_connection_health` separates a dead send, a bind error on the listen port, and a console that is not answering. `command_line` can do anything the console can, including destructive work. Record, Update, and Delete have undo through `press_key("undo")`. Replacing an occupied target does not. `list_show_targets` and `get_show_inventory` are the check before a record. `audit_show` reports duplicate labels, labels that differ only by case, and targets with no label.

`get_channel_parameters` is the live parameter list, which is how the README says you tell a running effect from one that was stored and is doing nothing. `fire_cue` accepts point cues. Loading a fader is not the command-line text `Fader 6 Sub 5`, which the README calls a syntax error. `load_to_fader` puts the target on the command line and presses that fader's Load. `get_faders` stays empty until a bank exists. `sync_state` creates a default bank of ten. Argument ranges are in the tool schema and are rejected before a packet is sent.

There is no read-only switch on this page. A second copy of the server is the usual cause of a bind error on port 8001. Tests run without a console. They build real OSC datagrams and bind an ephemeral listen port. The suite also forbids writing to stdout, because stdout carries the MCP frames.

[Agent control of ETC Eos and Nomad over OSC](/use-cases/agent-control-of-etc-eos-and-nomad-over-osc) is Nairolf138's server, with read-only and strict modes. [Fire ETC Eos cues over the OSC dictionary](/use-cases/fire-etc-eos-cues-over-the-osc-dictionary) is the `/eos` address list itself. This page is the push-status mirror and the TX-address trap above.

## How to set it up

1. On the console or Nomad open Browser, then Setup, System Settings, System, Show Control, OSC. Enable OSC RX and OSC TX. Set OSC UDP RX Port to 8000 and OSC UDP TX Port to 8001, unless you change both sides together. Set OSC UDP TX IP Address to the LAN address of the machine running the server. On the same Mac, `ipconfig getifaddr en0`. Do not use `127.0.0.1` there.
2. Add a stdio server. Claude Desktop's block is command `uvx`, args `--from`, `git+https://github.com/MaybeItsAdam/eos-mcp`, and `eos-mcp`, with `EOS_IP`, `EOS_PORT_TX`, and `EOS_PORT_RX`. `uvx` fetches the server. Restart the client. Pin a commit by appending `@<sha>` to the git URL. `EOS_IP` defaults to `127.0.0.1`, which is the right send address for Nomad on that machine.
3. Call `sync_state`, then `get_connection_health` and `get_live_blind_state`. An empty mirror after a command that visibly landed is the TX address, TX disabled, or the TX port. Both directions are UDP. On Windows, allow Eos and the Python interpreter through the firewall.
4. Read `get_show_inventory` before a record. Use ETCnomad offline or Blind until a cue is boring. `EOS_LOG_LEVEL=DEBUG` prints every OSC message to stderr. The client may hide stderr.

Source: [MaybeItsAdam/eos-mcp](https://github.com/MaybeItsAdam/eos-mcp). The address map it implements is ETC's [Using OSC with Eos](https://www.etcconnect.com/WebDocs/Controls/EosFamilyOnlineHelp/en/Content/23_Show_Control/08_OSC/Using_OSC_with_Eos/OSC_Eos_Control.htm).

## FAQ

### Why do commands work while every query is empty?
The README says the two UDP paths are independent. A TX IP of `127.0.0.1`, a blank TX address, OSC TX off, or a TX port other than `EOS_PORT_RX` leaves the mirror empty while commands still arrive. Call `sync_state`. If it reports no reply, fix the console's TX field. Loading another show file puts those fields back.

### Does `ok: true` mean the cue fired?
No. The README says a successful send only means the packet left the machine. Check OSC RX, the RX port, and `get_live_blind_state`. Out-of-range arguments are rejected in the tool schema before they are sent.
