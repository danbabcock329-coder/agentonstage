---
title: "Program a StageLight show in preview, then arm Art-Net"
slug: program-a-stagelight-show-in-preview-then-arm-art-net
category: "Lighting"
tools: ["StageLight", "Art-Net", "OSC", "MCP"]
difficulty: Intermediate
source_url: https://github.com/crownemmanuel/stagelight
summary: "StageLight starts with Art-Net disarmed. An MCP agent patches fixtures and records cues in the 3D preview. UDP 6454 transmits only after a person arms output in the app."
---

## What it does

StageLight is a lighting desk with a 3D preview and a local MCP server. The README splits the work: the agent patches fixtures, places them, and records cues, and a person presses GO. Physical output is off every time the app starts. Until someone arms it, the show stays in the preview.

The engine listens on port 1460, loopback only. The MCP process talks to that address through `LIGHTS_URL`. Other programs can fire a GO or a named trigger over OSC on UDP port 1461, which the README limits to loopback or to devices on the show network that you have allow-listed. Art-Net goes out on UDP 6454, and only while output is armed. The README says Art-Net does not acknowledge, so the app can report what it sent and cannot report that a fixture answered.

Agents are instructed never to call `lights_output_arm` unless you ask. The built-in assistant, the one that uses an Anthropic or OpenAI key from the Assistant button, is not given that command at all. Patching, Art-Net routing, and show import are refused while output is armed. A fixture with no verified profile stays preview-only and is not transmitted.

## How to set it up

1. Install a release build. The macOS Apple silicon file is `StageLight_<version>_aarch64.dmg`. The app is not notarized, so the README's one-time command is `xattr -cr /Applications/StageLight.app`. Windows x64 is `StageLight_<version>_x64-setup.exe`. The app brings its own Node.js and engine. Output is disarmed when the desk opens.
2. Use ☰ → Connect an agent. The dialog fills in the paths for Claude Code, Claude Desktop, Cursor, Codex, or another local MCP client, and it changes to Connected when the agent first speaks to StageLight. The macOS Claude Code line in the README is `claude mcp add stagelight -s user -e LIGHTS_URL=http://127.0.0.1:1460 -- /Applications/StageLight.app/Contents/MacOS/node /Applications/StageLight.app/Contents/Resources/app/mcp/server.mjs`.
3. Describe the console, the universes, and the hang, and hand over a patch photo or a DMX chart. The README's example is a Hog 4 sending Art-Net. The agent is expected to read `lights_status` and `lights_patch_report`, patch with `lights_fixture_patch`, and group with `lights_group_save`. It is told not to invent a channel map. Verified profiles named in the README include the Chauvet Rogue R3 Beam in 16-channel mode and the Martin RUSH MH 7 Hybrid.
4. Preview with `lights_fx_preview` and `lights_preview_cue`, then record with `lights_cue_record` when the preview is the look you want. Arm output from Output off → Arm physical output, switch to Show, and press GO or Space. From a source checkout, Node.js 22 or newer, `npm start` serves the desk at `http://127.0.0.1:1460` and `npm run mcp` is the stdio server once that engine is up.

Source: [crownemmanuel/stagelight](https://github.com/crownemmanuel/stagelight)

## FAQ

### Can the agent turn the outputs on?
Only if you ask it to. The README says agents are told never to call `lights_output_arm` unless you ask, and that the built-in assistant cannot call it. Arming is a control in the app.

### Does a sent Art-Net frame mean the light moved?
No. The README says Art-Net has no acknowledgment. StageLight reports the frame it sent.
