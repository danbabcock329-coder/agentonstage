---
title: "Drive OBS on several PCs from one assistant"
slug: drive-obs-on-several-pcs-from-one-assistant
category: "LED/Video"
tools: ["OBS Studio", "obs-websocket", "MCP"]
difficulty: Intermediate
source_url: https://github.com/sid-fou/obs-stream-mcp
summary: "obs-stream-mcp drives OBS over WebSocket v5 on port 4455. Call obs_connect first. Another PC is an SSE node on port 8765. Stop stream needs confirmed true."
---

## What it does

[obs-stream-mcp](https://github.com/sid-fou/obs-stream-mcp) is an MCP server for OBS Studio over WebSocket v5. The README's tool list covers scenes, sources, transforms, visibility, stream start and stop, stream settings for YouTube, Twitch, Kick, or a custom RTMP URL, and two scene builders, `build_gaming_scene` and `build_starting_soon_scene`, which the README says roll back on failure. `obs_connect` has to be called first. Responses are JSON with `success` and either `data` or an `error` plus a `code`.

[Agent control of OBS Studio scenes and sources](/use-cases/agent-control-of-obs-studio-scenes-and-sources) is `ironystock/agentic-obs`. [Preflight an OBS recording before an assistant rolls it](/use-cases/preflight-an-obs-recording-before-an-assistant-rolls-it) is `Tom-R-Main/OBS-MCP`. This repository is `sid-fou/obs-stream-mcp`. GitHub lists it as its own repository, not a fork. The README adds a cluster mode: each machine keeps a `cluster_config.json` whose `cluster_nodes` point at the other machines, and an SSE server starts on port `8765` beside the stdio MCP server. Remote tools are registered with the node name as a prefix, and the README's example is `streaming_pc__obs_connect`. `remote_execute` runs any MCP tool on a named node.

The README says Windows is required for the UI automation features. Those features are the obs-multi-rtmp tools and the OBS Teleport tools, and they need `pywinauto` plus the matching OBS plugin. `obs_stop_stream`, `obs_remove_scene`, and `obs_remove_rtmp_target` require `confirmed=true`. The error code `STREAM_GUARD` means a scene change was refused while a stream is running, and the README says `force=true` is the override. Stream keys are redacted in tool responses. The password comes from `OBS_PASSWORD`.

## How to set it up

1. Use Python 3.11 or newer and OBS Studio with WebSocket v5 enabled under Settings, Tools, WebSocket Server Settings. The README's defaults are `OBS_HOST` `localhost`, `OBS_PORT` `4455`, and an empty `OBS_PASSWORD`.
2. Clone `https://github.com/sid-fou/obs-stream-mcp.git`, change into that directory, and run `pip install -e .`. For the multi-RTMP and Teleport tools, also run `pip install pywinauto`. The README says those UI features require Windows.
3. Register the stdio server with the MCP client. The README's Claude Desktop block uses command `obs-stream-mcp` and puts `OBS_PASSWORD` in `env`. The file it names is `%APPDATA%\Claude\claude_desktop_config.json`. Call `obs_connect` before any other OBS tool. `obs_switch_scene` changes the program scene. `obs_get_scene_list` returns the scenes and the active one.
4. To stop a stream, call `obs_stop_stream` with `confirmed=true`. `obs_remove_scene` and `obs_remove_rtmp_target` use the same flag. A scene edit while a stream is up returns `STREAM_GUARD` unless the call sets `force=true`. `obs_set_stream_settings` can take the preset `youtube`, `twitch`, or `kick`, or a custom RTMP service. `OBS_STREAM_KEY` is the key that tool uses.
5. For a second PC, put a `cluster_config.json` in the project root on each machine. The README's sample node is `"name": "streaming-pc"`, `"host": "192.168.1.65"`, `"port": 8765`, and it says each file points at the other machines. The prefixed tool `streaming_pc__obs_connect` is the remote connect. `cluster_status` checks reachability. `setup_dual_pc_teleport` is the README's orchestration tool for an OBS Teleport sender and receiver, and it needs the Teleport plugin.

Source: [sid-fou/obs-stream-mcp](https://github.com/sid-fou/obs-stream-mcp) README on the default branch.

## FAQ

### Is this the same server as agentic-obs?
This page is `sid-fou/obs-stream-mcp`. [Agent control of OBS Studio scenes and sources](/use-cases/agent-control-of-obs-studio-scenes-and-sources) is `ironystock/agentic-obs`, and [Preflight an OBS recording before an assistant rolls it](/use-cases/preflight-an-obs-recording-before-an-assistant-rolls-it) is `Tom-R-Main/OBS-MCP`. All three speak OBS WebSocket v5. The port this README defaults is `4455`. The piece that belongs to this repository is the SSE cluster on port `8765` and the `confirmed=true` guard on stop, scene removal, and RTMP-target removal.

### Will a stop or a scene delete run on the first call?
`obs_stop_stream`, `obs_remove_scene`, and `obs_remove_rtmp_target` return `CONFIRMATION_REQUIRED` until the call passes `confirmed=true`. `STREAM_GUARD` is the separate refusal while a stream is already running. The README says `force=true` is what gets past that guard.

### Does the second PC need the same install?
The README says each machine has its own `cluster_config.json` aimed at the other machines, and that the SSE server listens on port `8765`. UI automation for obs-multi-rtmp and OBS Teleport is the part the README marks as Windows, and those tools need `pywinauto` and the plugin they drive. `obs_connect` and the scene tools go over the OBS WebSocket.
