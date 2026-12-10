---
title: "Build live visuals in penumbra from an assistant"
slug: build-live-visuals-in-penumbra-from-an-assistant
category: "LED/Video"
tools: ["penumbra", "MCP", "Art-Net", "sACN", "OSC"]
difficulty: Intermediate
source_url: https://github.com/alexanderalber/penumbra
labels: ["Experimental"]
summary: "penumbra is a Rust live-visuals app. penumbra-cli mcp drives the running app over TCP 127.0.0.1 port 9880. The dj-visuals example follows Pro DJ Link, or the microphone when that link is absent."
---

## What it does

penumbra is a node-based app for projection mapping, camera tracking and installations driven by sound, DMX or OSC. The README says it is written in Rust on egui and wgpu, licensed MIT or Apache-2.0, and used for real installations. It also says the project is work in progress and there will be breaking changes before 1.0. It does not open TouchDesigner files: no `.toe`, no `.tox`, and no TouchDesigner Python API. The add dialog can find a node by the name of the TouchDesigner operator whose job it does. The README counts about 160 node types.

The inputs-and-outputs table lists Art-Net and sACN in both directions, OSC in both directions, DDP out for pixel controllers such as WLED, and Enttec Open DMX USB as one universe, output only. NDI needs the NDI runtime. Spout shares textures with other programs on the same machine. OSC learn binds a parameter to the next address that arrives.

Every UI action is also a command on a JSON control channel: TCP on `127.0.0.1`, port 9880, loopback only. [`docs/control.md`](https://github.com/alexanderalber/penumbra/blob/main/docs/control.md) says `penumbra-cli mcp` is a stdio MCP server that turns each tool call into requests on that channel. The tools it names are `command_list`, `command_run`, `command_batch`, `doc_inspect`, `render_preview`, `ui_screenshot`, `ui_inspect`, `ui_elements`, `ui_click`, `ui_drag`, `ui_key`, `ui_type` and `ui_control`. An edit waits until the user has not edited for 3 seconds. `history.undo` undoes one. In show mode, `show.lock` refuses editing commands until `show.unlock`. Commands that only look, `cook.play`, and OSC or DMX keep working. `chan.press` and `node.set` can still set the value of a control shown on the show screen. That reply says `"history": "none_in_show_mode"`.

The [dj-visuals example](https://github.com/alexanderalber/penumbra/blob/main/examples/dj-visuals/README.md) plays the music-synthwave show to a DJ. The beat comes from Pioneer and AlphaTheta players and mixers over Pro DJ Link when penumbra hears them on the network, and from the microphone when it does not. The switch happens by itself. Without DJ gear, `prolink.simulate {players: 2, bpm: 124}` on the control channel or the MCP server makes `/status` read "beat from the DJ gear". `prolink.simulate {players: 0}` returns the beat to the microphone. The example says a change lands every 16 bars, following bars counted from the start, not the drops of the tracks.

[Drive TouchDesigner from coding agents with TDMCP](/use-cases/drive-touchdesigner-from-ai-coding-agents-with-derivative-s-tdmcp) edits a TouchDesigner project. This page is a separate app. [Send DMX from TouchDesigner with the DMX Out CHOP](/use-cases/send-dmx-from-touchdesigner-with-the-dmx-out-chop) is the CHOP inside TouchDesigner. penumbra's USB output is the Enttec Open DMX device in the table above.

## How to set it up

1. On Windows, the README asks for a graphics card with DirectX 12 or Vulkan. Download `penumbra-...-windows-x64.zip` from the [latest release](https://github.com/alexanderalber/penumbra/releases/latest), unpack it, and start `penumbra.exe`. The program is not signed. Windows may show "Windows protected your PC": More info, then Run anyway. The first start opens a demo project.
2. Script nodes need Python 3.12 or newer, and numpy. The two NDI nodes need the NDI runtime. The README says everything else runs without them.
3. With the app running, the control doc's Claude Code line is `claude mcp add penumbra -- penumbra-cli mcp`. Another port is `claude mcp add penumbra -- C:\penumbra\penumbra-cli.exe --port 9881 mcp`. The server uses port 9880 unless `--port` or `PENUMBRA_PORT` says otherwise.
4. A build from source needs Rust 1.95 or newer. `cargo run -p penumbra` opens the app. `cargo xtask mcp` builds `penumbra-cli` in release and copies it to `target/mcp/`, so a Claude Code session does not lock the build output. Run that again after a change to `penumbra-cli`. Sessions already open keep the old server until they reconnect.

Source project: [alexanderalber/penumbra](https://github.com/alexanderalber/penumbra). Control channel: [docs/control.md](https://github.com/alexanderalber/penumbra/blob/main/docs/control.md). DJ example: [dj-visuals](https://github.com/alexanderalber/penumbra/blob/main/examples/dj-visuals/README.md).

## FAQ

### Can it open a .toe file?
The README says no. A Claude Code skill in the repo can rebuild a `.toe` as a penumbra network after `toeexpand`. That is a new project, not the TouchDesigner file.

### What does show mode still allow?
The control doc says `show.lock` refuses editing commands, writes into the project folder, project switches, and `gpu.simulate_loss`, until `show.unlock`. Looking, `cook.play`, and OSC or DMX keep working. A control shown on the show screen can still be set, and that change has no undo step.
