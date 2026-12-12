---
title: "Program a Daslight 5 show from an assistant"
slug: program-a-daslight-5-show-from-an-assistant
category: "Lighting"
tools: ["Daslight 5", "MCP", "OSC"]
difficulty: Intermediate
source_url: https://github.com/Jasper-r24/daslight-5-mcp
labels: ["Experimental"]
summary: "Unofficial MCP edits Daslight 5 .dvc files and backs up first. /dl/1/3 fires bank 1 scene 3 on the IncomingPort, or port 7000 if that key is missing."
---

## What it does

[daslight-5-mcp](https://github.com/Jasper-r24/daslight-5-mcp) is an MIT-licensed MCP server that lets Claude Code or another stdio client read and edit Daslight 5 project files, then trigger scenes in the running app over OSC. The README says it is not from Nicolaudie. The `.dvc` layout was worked out by trying files, a backup is written before each change, and the author says you use it at your own risk. Live control needs Daslight running. Editing the file does not.

The server looks for projects in Documents\Daslight 5, the Desktop (including OneDrive copies of those folders), Daslight's recent-file list, and any extra folders in `DASLIGHT_PROJECT_DIRS`. `DASLIGHT_DIR` overrides the install location when the registry search misses `Daslight 5.exe`. `DASLIGHT_OSC_HOST` defaults to `127.0.0.1`. The OSC port is IncomingPort in `_global.ini`. If that key is missing, the send uses `DASLIGHT_OSC_PORT`, which defaults to port 7000.

`map_scenes_to_osc` writes one OSC mapping per scene, `/dl/<bank>/<scene>`, numbered from 1. The tool's own example is `/dl/1/3` for bank 1, scene 3. The stored event is that address plus `:1`. Existing mappings under the same prefix are replaced. `trigger_scene` sends the stored address only after that mapping exists and the project has been reloaded. Scenes in one bank are mutually exclusive, which is Daslight's own rule. `press_go` sends `/dl/go` as 1.0 and then 0.0 when `/dl/go:1` is already stored. If that mapping is missing, the tool writes it and tells you to reload, then call `press_go` again.

Scene values take a fixture as `#3`, a range `#3-6`, a universe.address such as `1.25`, a group name, a fixture name, or `*`. A channel is the Daslight name or an alias such as `dimmer`, `pan`, or `color`. A value is `0` to `255`, a percent, a preset name, or `off` to remove that channel from the scene. Setting a dimmer opens the shutter. Scenes loop unless you say otherwise. A scene or bank whose name contains `strob` becomes a flash button.

The README's hard limit on effects is specific. Only generator IDs from `fx_catalog` are safe. A wrong effect ID can crash Daslight while the file loads. `create_step_scene` with `go_cues=true` builds a cue list that advances on GO. A comment in the server, dated 10 November 2026, says a scene left in Edit Blind does not answer GO.

`delete_bank`, `delete_scene`, `remove_fixture`, `remove_mappings`, `restore_backup`, and `reload_in_daslight` return a description and wait until the call passes `confirm=true`. Reload closes Daslight without saving and opens the file again. The README says a later save inside Daslight overwrites the file the server just wrote, so the sequence is save the operator's unsaved work, edit, reload, then screenshot. Do not save over the reloaded file from inside Daslight.

[Map Daslight 5 scenes from OSC](/use-cases/map-daslight-5-scenes-from-osc) is the v1.4 manual: you learn whatever message you send onto a button. This page writes `/dl/<bank>/<scene>` into the project file.

## How to set it up

1. Use Windows 10 or 11 with Daslight 5 for live triggers, and Python 3.10 or newer. File edits work with Daslight closed. In Daslight, turn OSC input on under Settings, then OSC.
2. Clone the repo and run `.\setup.ps1`. That creates `.venv`, installs the packages, registers the server with Claude Code for your user (`claude mcp add -s user daslight …`), and checks that Daslight can be found. Restart Claude Code. `.\update.ps1` pulls and reinstalls. Pass `-DaslightDir` or `-ProjectDirs` when the defaults miss the show folder.
3. For another stdio client, point the command at `.venv\Scripts\python.exe` and the args at `run_server.py`, with `PYTHONIOENCODING` set to `utf-8`.
4. Ask for a project overview before any write. After an edit, call `reload_in_daslight` with `confirm=true`, then `screenshot_daslight`. Call `map_scenes_to_osc` before `trigger_scene`. `list_backups` and `restore_backup` are the way back. Restore also waits for `confirm=true`.

Source: [Jasper-r24/daslight-5-mcp](https://github.com/Jasper-r24/daslight-5-mcp), including `map_scenes_to_osc` and `trigger_scene` in `daslight_mcp/server.py`.

## FAQ

### Does a scene fire before it has an OSC mapping?
`trigger_scene` says no. It looks up a type-3 shortcut on that scene and, if none is stored, tells you to run `map_scenes_to_osc` and reload. The address it sends is the one stored on the scene, not a guess.

### Will the wrong effect crash Daslight?
The README says yes, on load, if the effect ID is not one `fx_catalog` returned. Read the catalog, then `create_fx_scene` or `add_fx_to_scene`. Steps are the path it names for exact cue choreography.
