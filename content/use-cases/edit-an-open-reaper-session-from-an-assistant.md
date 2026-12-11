---
title: "Edit an open REAPER session from an assistant"
slug: edit-an-open-reaper-session-from-an-assistant
category: "Audio"
tools: ["reaper-mcp", "REAPER"]
difficulty: Intermediate
source_url: https://github.com/mthines/reaper-mcp
summary: "reaper-mcp edits the open REAPER project over a Lua bridge. Read-only mode still allows play and stop. Quit, close, and a new project are refused."
---

## What it does

[reaper-mcp](https://github.com/mthines/reaper-mcp) is an MIT-licensed MCP server that talks to the REAPER project you already have open. The README asks for REAPER 6 or newer, with 7 recommended, plus Node.js 20 or newer. A Lua bridge inside REAPER receives the calls. The [safety page](https://github.com/mthines/reaper-mcp/blob/main/docs/SAFETY.md) says each edit runs in one undo block labelled `MCP: …`, so one undo reverts that edit. A multi-step edit that fails halfway is undone only when its own block is the top undo entry.

[docs/TOOLS.md](https://github.com/mthines/reaper-mcp/blob/main/docs/TOOLS.md) groups the tools. Track calls read and set volume in dB, pan, mute, solo, record arm, and phase. FX calls add, remove, bypass, and set a parameter from 0.0 to 1.0, and they can list the installed VST, VST3, JS, CLAP, and AU plugins. Transport calls are `play`, `stop`, `record`, and cursor moves. Marker, region, and tempo-map calls edit those lists. `render_project` renders with the current settings and returns each file's length, LUFS-I, and true peak. It refuses to overwrite an existing file unless asked. Meter calls read peak, RMS, spectrum, LUFS, correlation, and crest factor. A `trackIndex` of `-1` is the master track, except on the media-item, MIDI, template, and `analyze_track_aesthetics` tools.

`detect_transients` finds hits in a track or a file and tags them kick, snare, or hats. `create_transient_automation` turns those hits into flash pulses on an envelope. The tools page's example is a lighting plugin's brightness following the kick and snare. That write stays on a REAPER envelope.

The safety page is the limit list. Read-only mode, a switch in the bridge window, allows `get_*`, `list_*`, `read_*`, `analyze_*`, `search_*`, `measure_*`, `snapshot_list`, renders to a temp file, `play`, `stop`, and cursor and time-selection moves. Everything else, including `record`, is refused. Pause fails every command until you resume, and it resets when REAPER restarts. Read-only mode persists across restarts. Quit, close, open, a new project, and project tabs are always refused, including inside a `Custom:` macro. `delete_track` refuses the master track. An action whose name ends in `...` is refused unless `allowDialog` is true, because a modal would freeze REAPER and the bridge.

Snapshots are not automatic. The mix skills save one before and after a task, and `run_plan` has an optional `snapshotBefore`. A raw tool call from another client does not get one. `snapshot_delete`, a render overwritten with `overwrite: true`, the metronome and repeat toggles, and a save over the project file are outside undo. Saving after a bad edit drops that undo history when the project is reopened. The page also says the server sends opt-out usage telemetry, and that track names, FX settings, and file paths go to whichever model the client uses.

The README's client table says Claude Code is tested daily, and that the installer pre-approves the REAPER tools there so it does not ask for every knob. Claude Desktop, Cursor, and VS Code are listed as not tested. The tools work from any client that can start a local stdio server. The skills load only where the client reads `SKILL.md` files.

[Drive REAPER playback over OSC](/use-cases/drive-reaper-playback-over-osc) is REAPER's own OSC pattern file, `/play` and `/track/3/mute`. This page is the Lua bridge and the tool list above.

## How to set it up

1. Install REAPER 6 or newer and Node.js 20 or newer. The README's one-line install is `git clone https://github.com/mthines/reaper-mcp.git && cd reaper-mcp && ./scripts/install.sh`. That copies the bridge into REAPER, turns on the web interface for the status window, and registers the server with Claude Code for your user.
2. Restart REAPER so the bridge starts, or load `mcp_bridge.lua` from Actions, then Show action list, then Load ReaScript, and click Run. Running it again stops the bridge. The status window is the log. Settings, then Start with REAPER, is the switch if you do not want it on every launch.
3. For a show file or a virtual-soundcheck session, save a copy first. `save_project` with a path writes a copy and leaves the open project where it is. Turn on read-only mode in the bridge window when the assistant should measure and advise. `run_plan` with `dryRun: true` lists a big edit without writing it.
4. Ask Claude Code from the project folder. The README's example is `/mixer Please gain stage my tracks`. Keep the bridge window open. Pause is one click. Other stdio clients can run the tools. The README says those clients are not the tested ones, and they do not load the skills unless they read `SKILL.md`.

Source: [mthines/reaper-mcp](https://github.com/mthines/reaper-mcp), [SAFETY.md](https://github.com/mthines/reaper-mcp/blob/main/docs/SAFETY.md), and [TOOLS.md](https://github.com/mthines/reaper-mcp/blob/main/docs/TOOLS.md).

## FAQ

### Will read-only mode still start playback?
The safety page says yes. `play`, `stop`, cursor moves, and time-selection moves still pass. `record` and the other writes are refused, with an error that tells the agent to ask you.

### Does every edit get a snapshot?
The safety page says no. The mix skills snapshot before and after a task. The bridge does not snapshot a raw tool call on its own. Ask for one, or turn on read-only mode, before you let another client write.
