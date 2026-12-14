---
title: "Add inactive show outputs in TouchDesigner with TD-Codex"
slug: add-inactive-show-control-outputs-in-touchdesigner-with-td-codex
category: "TouchDesigner"
tools: ["TouchDesigner", "TD-Codex", "MCP", "Art-Net", "sACN", "OSC"]
difficulty: Intermediate
source_url: https://github.com/familienak-tech/Touchdesigner---MCP-server
summary: "TD-Codex serves TouchDesigner MCP on port 5326 and a Node hub on port 3000. Art-Net, sACN, OSC, and MIDI outputs are created inactive unless the call sets active to true."
---

## What it does

TD-Codex Ultimate MCP is a bridge inside TouchDesigner plus a Node hub in front of it. The bridge is a Web Server DAT. Its default address is `http://127.0.0.1:5326/mcp`, and the README counts 68 `td_*` tools for operators, parameters, DATs, and Python. The hub listens on port 3000, forwards those tools, and adds 43 of its own, including show control, a vision read of a TOP, performance metrics, media-server OSC, and LED planning.

The show-control tools build DMX Out, OSC, MIDI, LTC, and Timecode operators under a `parentPath` you pass. The README says those outputs are created inactive unless the call sets `active` to true. The Millumin and Resolume helpers create an OSC Out DAT. The default ports in that line are 5000 for Millumin and 7000 for Resolume. The `td_led_*` tools plan walls, strips, and universe counts (170 RGB pixels or 128 RGBW pixels per universe) and the README marks them `modifiesTouchDesigner: false`. Notch and disguise are called out as unsupported. The licence is MIT.

## How to set it up

1. Use TouchDesigner 2025 or later and Node.js 18 or later. Drag `td-bridge/TD_mcp.tox` into the project. On the COMP's TD_mcp page, set Modules Folder to this repo's `td-bridge/modules` folder. The README says you can leave that blank when the tox is loaded as an external tox from `td-bridge/`, or when `modules` sits next to the `.toe`.
2. Confirm the bridge with `curl http://127.0.0.1:5326/health`. The README's sample body has `"status": "ok"`. If the bridge cannot start, that URL returns the Python traceback. The COMP parameters are Port, default 5326, and Active.
3. From `packages/mcp-server`, run `npm install` and `npm start`. `PORT` defaults to 3000. `TD_MCP_URL` defaults to `http://127.0.0.1:5326/mcp`. The hub still accepts MCP connections while TouchDesigner is down. Calls that need the bridge return an error until it answers.
4. Point the client at the hub. The repo `.mcp.json` names the server `td-codex`, type `http`, url `http://127.0.0.1:3000/mcp`. Claude Code is `claude mcp add --transport http td-codex http://127.0.0.1:3000/mcp`. Have the agent call `td_get_connection_protocol` before it builds. Leave `active` unset when it adds an Art-Net or sACN output so the new operator stays inactive.

Source: [familienak-tech/Touchdesigner---MCP-server](https://github.com/familienak-tech/Touchdesigner---MCP-server)

## FAQ

### Will a new Art-Net operator start sending?
Not unless the tool call passes `active: true`. The README says show-control outputs are created inactive otherwise.

### Do the LED planning tools edit the network?
No. The README marks `td_led_*` as planning helpers and sets `modifiesTouchDesigner` to false. Universe maths and a CSV or JSON channel map stay outside the `.toe`.
