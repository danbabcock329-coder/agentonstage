---
title: "Press QLC+ 5 buttons over the native server"
slug: press-qlc-plus-5-buttons-over-the-native-server
category: "Lighting"
tools: ["QLC+", "MCP", "TCP", "HTTP"]
difficulty: Intermediate
source_url: https://github.com/infrafast/QLCPlus-MCP
summary: "QLC+ 5 native TCP listens on port 9998. QLCPlus-MCP on 127.0.0.1 port 8788 presses a button only when the full caption matches, apart from case."
---

## What it does

[QLCPlus-MCP](https://github.com/infrafast/QLCPlus-MCP) is an MIT-licensed MCP server for QLC+ 5's native network protocol. It connects, gets through the authorization step, downloads the open project, and keeps an inventory of Virtual Console buttons and sliders. OSC, WebSocket, `/vc.json`, a static widgets file, and QLC+ 4 are outside the runtime it documents.

QLC+ itself defines that port. In `qmlui/tardis/networkmanager.cpp` on the QLC+ master branch, `DEFAULT_TCP_PORT` is 9998, and `startServerType` for the native server calls `listen` on `QHostAddress::Any` with that port. A December 2025 forum thread records the same port: with the Network server running, `netstat` showed 9998. The maintainer's reply on that thread points at the 5.0.1 note that the web-interface documentation is missing. It does not publish a command list. `.env.example` in QLCPlus-MCP sets `QLC_NATIVE_HOST` to `127.0.0.1` and `QLC_NATIVE_PORT` to 9998. The MCP HTTP side defaults to `127.0.0.1` port 8788, path `/mcp`. Health is `http://127.0.0.1:8788/health`.

`qlc_get_state` is the lifecycle. The README says only `ready` means the current project was authorized and the inventory is usable. `qlc_list_widgets` lists what that download found. Numeric widget IDs are for the session. They can change after a reload. `qlc_button_press` takes the full caption. Matching ignores case and nothing else: spaces, accents, punctuation, underscores, and hyphens stay part of the name. The README's pair is `Blue Speed` matching `blue speed`, and `blue speed` not matching `blue_speed` or `bluespeed`. The caption is checked against the inventory before a packet goes out. A flash button is sent as press and release. A normal toggle button is press only. `QLC_DRY_RUN=true` opens no QLC+ socket and sends no action.

QLC+ can show an authorization dialog for the client name `QLCPlus-MCP`. The server is not ready until that is approved, when QLC+ asks. If HTTP is bound to `0.0.0.0`, the README says to set `MCP_AUTH_MODE=bearer` and a long `MCP_AUTH_TOKEN`. Loopback is the default, with `MCP_AUTH_MODE=none`. Node.js has to be at least 20.20.0. The README also wants a QLC+ build that behaves like upstream commit `984f0e7` for grouped native Virtual Console actions.

[Drive QLC+ from Claude Desktop over WebSocket](/use-cases/drive-qlc-from-claude-desktop-over-websocket) is a different server, aimed at `qlcplus -w` and port 9999. This page is QLC+ 5 native TCP on port 9998.

## How to set it up

1. Use QLC+ 5 and turn the native Network server on. On the same computer, leave it reachable at `127.0.0.1`. QLC+'s listener in the source above binds every interface on TCP port 9998 once that server is running, so the port is not loopback-only on the QLC+ side.
2. Clone `https://github.com/infrafast/QLCPlus-MCP`, run `npm ci` and `npm run build`, and copy `.env.example` to `.env`. Leave `QLC_NATIVE_HOST` at `127.0.0.1` and `QLC_NATIVE_PORT` at 9998. For a local client, `npm run start:http` serves MCP at `http://127.0.0.1:8788/mcp`.
3. Approve `QLCPlus-MCP` if QLC+ opens an authorization dialog. Call `qlc_get_state`, or open `/health`, and wait until the state is `ready`. A project that is still downloading is not a cue to press a button.
4. Call `qlc_list_widgets` and press with the caption it returns. Change only the letter case. Set `QLC_DRY_RUN=true` when the process should not open a socket. If you bind HTTP beyond loopback, turn bearer auth on before the port faces a shared network.

Source: [infrafast/QLCPlus-MCP](https://github.com/infrafast/QLCPlus-MCP) and `.env.example`. The port in QLC+ is [`networkmanager.cpp`](https://github.com/mcallegari/qlcplus/blob/master/qmlui/tardis/networkmanager.cpp). The forum note is [Networking in v5](https://qlcplus.org/forum/viewtopic.php?t=18987).

## FAQ

### Does a partial name press the button?
`qlc_button_press` wants the complete caption. Case can differ. A missing space, an underscore, or a hyphen is a different name, and the tool returns before it sends. `qlc_list_widgets` is how you see the caption the project actually stored. A search hit is not itself a press.

### What does ready mean?
The README says `ready` is the state after authorization and after the current project inventory has been checked. Until then the tools are not operating on a live show. Restarting QLC+ drops the old inventory. The server reconnects and downloads again, and IDs from the previous session are not reused.
