---
title: "Run a Lights Pi show from an MCP client"
slug: run-a-lights-pi-show-from-an-mcp-client
category: "Lighting"
tools: ["Lights Pi", "QLC+", "MCP"]
difficulty: Advanced
source_url: https://github.com/gfargo/lights-pi/blob/main/docs/MCP_SERVER.md
summary: "Lights Pi serves 99 MCP tools at http://lights.local:5001/mcp. That process posts to Flask on port 5000, which owns the QLC+ WebSocket on port 9999. The Operator preset cannot write raw DMX."
---

## What it does

Lights Pi keeps QLC+ as the lighting engine and puts an MCP server in front of its own control app. The README's software table names QLC+ 4.14, the Flask service `lighting-control`, and the FastMCP service `lighting-mcp`. The MCP architecture page says the MCP process does not open a QLC+ connection. It calls Flask over HTTP at `localhost:5000`, and that control server is the only writer on the persistent WebSocket. The port table lists `qlcplus-web.service` on 9999, `lighting-control.service` on 5000, and `lighting-mcp.service` on 5001. The client URL in that page is `http://lights.local:5001/mcp`. The catalog is 99 tools, defined in `mcp-server/server.py`, plus the resource `lights://workspace`.

Chat and an MCP client share the catalog. Settings, then Chat tools, or `GET` and `PUT /api/chat/tools`, chooses the set. Operator is the default. It can read, and it can run scenes, cue lists, cue stacks, chases, effects, palettes, and audio, plus the pre-show check and snapshot saving. It cannot delete, create or update show structure, switch workspaces, or write raw DMX. Show builder is all 99 tools. With `LIGHTS_PASSWORD` set, Chat still cannot call `set_channel`, `batch_action`, `load_workspace`, `delete_workspace`, `restore_show_snapshot`, or `get_logs`. The page says MCP clients still have those tools, because they hold the password themselves.

Chat has a flash limit the MCP path does not. Over 3 flashes a second, a person has to allow the action in the Chat tab. The page says MCP requests count as local, so they have no such limit. `load_workspace` restarts QLC+, and the tool table says the lights blink. `generate_scene` can apply a described scene live, or, with `apply` false, return the XML and levels without touching the rig. `blackout` zeros every channel on the fixtures it is aimed at.

The README's hardware table names a Raspberry Pi 3B, 3B+, 4, or 5, and an ENTTEC DMX USB Pro. It says a Pi 3 runs a full show, and that Pi 5 support is new and not yet tested on hardware. The reference image is Raspberry Pi OS Lite, Bookworm or Trixie.

[Drive QLC+ from Claude Desktop over WebSocket](/use-cases/drive-qlc-from-claude-desktop-over-websocket) talks to QLC+ 4's own web socket. [Press QLC+ 5 buttons over the native server](/use-cases/press-qlc-plus-5-buttons-over-the-native-server) uses QLC+ 5's native server. Lights Pi is the Pi app in front of QLC+ 4.14.

## How to set it up

1. Follow the README quick start on the Pi. Raspberry Pi Imager, Raspberry Pi OS Lite, hostname `lights` so it matches `PI_HOSTNAME`, SSH on, username `pi`. Copy `.env.example` to `.env`, then run `./lightsctl.sh setup-full`, `./lightsctl.sh doctor`, and `./lightsctl.sh test-dmx`.
2. Install both services from that same quick start: `./lightsctl.sh control-install` for the UI on port 5000, then `./lightsctl.sh mcp-install` for MCP on port 5001. Open `http://lights.local:5000` from a machine on that network.
3. Point the MCP client at `http://lights.local:5001/mcp`. The architecture page's Claude Desktop and Cursor example names the server `qlc-lights` and sets `url` to that address. `npx @modelcontextprotocol/inspector http://lights.local:5001/mcp` is the inspector line on the same page.
4. If the show network is not trusted, set the same `LIGHTS_PASSWORD` in `~/control-server/.env` and `~/mcp-server/.env`. The page says `./lightsctl.sh set-password` writes both and restarts both. Clients then send `Authorization: Bearer` with that value. A missing or wrong token gets `401`. A `Host` the server does not allow gets `421` before the token is checked. If the control server has a password and the MCP server does not, every tool returns `success: false` with `status_code: 401`.
5. Start a session with `get_status` or `lights://workspace`. For a client that should run looks and not rebuild the show, leave Chat, and the agent's instructions, on the Operator preset. Call `generate_scene` with `apply` false when the rig should stay as it is. `load_workspace` restarts QLC+.

Source: [Lights Pi MCP server](https://github.com/gfargo/lights-pi/blob/main/docs/MCP_SERVER.md) and the [project README](https://github.com/gfargo/lights-pi) quick start and hardware table.

## FAQ

### Does the MCP process open the QLC+ socket?
No. The architecture page says the MCP server holds no QLC+ connection. It posts to Flask on `localhost:5000`, and `lighting-control.service` owns the WebSocket on port 9999. Restarting the MCP service does not drop that socket.

### Can the Operator preset set a DMX channel?
No. Operator excludes raw DMX, deletes, show-structure edits, and workspace changes. Show builder includes all 99 tools. With a password set, Chat also loses `set_channel` even if the preset is changed. The page says an MCP client that holds the password still has that tool.
