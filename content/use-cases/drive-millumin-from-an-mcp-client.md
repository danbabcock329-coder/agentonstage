---
title: "Drive Millumin from an MCP client"
slug: drive-millumin-from-an-mcp-client
category: "LED/Video"
tools: ["Millumin", "MCP", "OSC"]
difficulty: Intermediate
source_url: https://github.com/jpkelly/millumin-mcp
labels: ["Experimental"]
summary: "millumin-mcp, tested with Millumin 5.14, sends OSC to port 5678. millumin_action runs /action/launchColumn. Quit and save stay blocked unless you set a flag."
---

## What it does

millumin-mcp is an MCP server that lets Claude Code, or any MCP client, drive Millumin on macOS through Millumin's OSC API. It runs locally over stdio, started by the client. It sends OSC to Millumin and can listen for Millumin's feedback. The README says it was tested with Millumin 5.14.

The named tools are `millumin_action`, `millumin_set`, `millumin_master`, `millumin_send_raw`, `millumin_query`, `millumin_ping`, and `millumin_feedback`. `millumin_action` runs `/action/` plus a command and optional arguments. The README's example is `launchColumn` with `[2]`. `millumin_set` sets a property on a target. The default target is `selectedLayer`, and the example is `position/xy` with `[0, 80]`. `millumin_master` sets the `video`, `audio`, or `dmx` master, from 0 to 1. `millumin_send_raw` sends any OSC address. `millumin_query` sends an address ending in `/?` and returns the replies, which needs feedback. `millumin_ping` sends `/ping` and returns the state of every layer, also needing feedback. `millumin_feedback` reads recent feedback, with an optional filter.

The README is explicit about limits. Millumin's OSC API cannot create layers, canvases, outputs, or routings. Those stay in Millumin. `selectedLayer` follows the selection in Millumin's interface, so the README says to target `index:N` when the selection may change. Launching a column that is already playing does not restart it. `goToTime` with `[0]` restarts all media together. Feedback gives layer names in lowercase. `npm test` runs against a fake Millumin on a loopback port, never a real one.

[Cue Millumin columns and layers over OSC](/use-cases/cue-millumin-columns-and-layers-over-osc) is the address dictionary this server sends.

## How to set it up

1. In Millumin's Device manager (Command-K), open the OSC tab. Turn on an OSC listener on input port 5678.
2. For feedback, add an OSC sender to `127.0.0.1` port 5679, with feedback on. Skip this if you do not need replies.
3. Clone the repo. Node 20 or later. Run `npm install` and `npm run build`.
4. Point the MCP client at `node` and the path `dist/server.js`. Set `MILLUMIN_HOST` if Millumin is not on this Mac. The default is `127.0.0.1`. `MILLUMIN_PORT` defaults to `5678`. Set `MILLUMIN_FEEDBACK_PORT` to `5679` to receive feedback. Leaving it unset turns feedback off.
5. Leave `MILLUMIN_ALLOW_DESTRUCTIVE` unset unless you mean it. The README says `/action/quit` and `/action/saveProject` are refused until that variable is `1`.

Source project: [jpkelly/millumin-mcp](https://github.com/jpkelly/millumin-mcp).

## FAQ

### Which Millumin version was it tested with?
The README says Millumin 5.14.

### Which port does it send to?
`MILLUMIN_PORT` defaults to 5678, which is the listener port the setup section asks you to enable in Millumin.

### Can it quit Millumin or save the project?
Not unless `MILLUMIN_ALLOW_DESTRUCTIVE` is `1`. Otherwise those two actions are refused.
