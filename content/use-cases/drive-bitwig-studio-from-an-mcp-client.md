---
title: "Drive Bitwig Studio from an MCP client"
slug: drive-bitwig-studio-from-an-mcp-client
category: "Audio"
tools: ["Bitwig Studio", "MCP"]
difficulty: Intermediate
source_url: https://github.com/sorinirimies/bitwig-mcp-rs
summary: "bitwig-mcp-rs drives Bitwig through a bridge on TCP 8417. It names 64 main tracks. OSC mode uses DrivenByMoss on send port 8000 and listen port 9000."
---

## What it does

`bitwig-mcp-rs` is an MCP server that controls Bitwig Studio from a client such as Claude or Cursor. The README's default path is a bridge extension inside Bitwig. The server talks to that extension over TCP JSON. The controller listens on TCP port 8417, which you can change in the controller settings. The server's `--host` defaults to `127.0.0.1`, and `--bridge-port` / `BITWIG_BRIDGE_PORT` defaults to 8417.

The bridge backend is the one the README recommends for a playback rig. It sees the first 64 main tracks, 16 effect tracks, the master, 64 scenes, and 16 devices per track, and it addresses tracks by name. `transport` and `set_transport` run the song. `clip_action` and `scene_action` launch clips and scenes. `set_track` sets volume (including `volume_db`), pan, mute, solo, arm, and sends. `get_meters` reads levels. `history` undoes. `list_actions` plus `invoke_action` reach Bitwig menu commands.

Clips the bridge writes are launcher clips. The README says the Bitwig API cannot place clips in the arrangement, so `record_arrangement` records the launcher scenes into the arranger in order. Editing a clip or device moves Bitwig's selection to it.

An optional `--backend osc` uses DrivenByMoss "Open Sound Control" instead of the bridge. The README's OSC defaults are send port 8000 and listen port 9000, with `--bank-size` 8. That backend sees a window of 8 tracks by bank position, and clip notes are recorded live only. The README counts about 55 tools on the bridge and about 100 low-level tools on OSC.

The README is not affiliated with Bitwig GmbH. [Let an LLM build tracks and clips in Ableton Live](/use-cases/let-an-llm-build-tracks-and-clips-in-ableton-live-for-playback-rigs) is the same idea on Live's remote script, not this bridge.

## How to set it up

1. Install the server with `cargo install bitwig-mcp-rs`, or take the binary for your platform from the GitHub releases. Run `bitwig-mcp-rs install-extension` if you do not want the server to write the extension itself on start.
2. Confirm the extension landed in `~/Documents/Bitwig Studio/Extensions` on macOS or Windows, or `~/Bitwig Studio/Extensions` on Linux. In Bitwig, open Settings, Controllers, Add Controller, then bitwig-mcp-rs, MCP bridge. Restart Bitwig if the controller is not listed yet.
3. Point the MCP client at the command `bitwig-mcp-rs`. Leave the host at `127.0.0.1` when the client and Bitwig are on the same machine. Set `--host` to the Bitwig machine only when you have confirmed the controller is reachable on 8417.
4. Ask for `status` and `get_project` before any launch. Fire one scene with `scene_action` on a spare project, then `history` to undo, before you map transport or record tools to a show.
5. Use the OSC backend only when you already run DrivenByMoss. The README's ports for that mode are send 8000 and listen 9000. Track control there is a bank of 8, not the named 64-track list.

Source: [sorinirimies/bitwig-mcp-rs](https://github.com/sorinirimies/bitwig-mcp-rs).

## FAQ

### Which port does the bridge use?
The README says the MCP bridge controller listens on TCP 8417, changeable in the controller settings and with `BITWIG_BRIDGE_PORT`. The server looks for it on `127.0.0.1` unless you set `--host`.

### Can it drop a clip straight onto the arranger?
The README says no. Launcher clips are what the bridge writes. `record_arrangement` records those scenes into the arranger in order.

### What happens to the selection when the agent edits?
The README says editing a clip or device moves Bitwig's selection to that clip or device. `history` is the undo.
