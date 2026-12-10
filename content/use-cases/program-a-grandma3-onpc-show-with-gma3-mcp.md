---
title: "Program a grandMA3 onPC show with gma3-mcp"
slug: program-a-grandma3-onpc-show-with-gma3-mcp
category: "Lighting"
tools: ["gma3-mcp", "grandMA3", "MCP"]
difficulty: Advanced
source_url: https://github.com/bdstark/gma3-mcp
summary: "gma3-mcp is a Node.js MCP server plus a Lua bridge inside grandMA3 onPC. The bridge listens on 127.0.0.1 port 9800. The documented live check is onPC 2.5.1.0 on macOS."
---

## What it does

gma3-mcp connects an MCP client to grandMA3 onPC so the client can inspect the show, patch fixtures, store cues, run playback and search the manual that is installed with onPC. The README's path is the MCP client, then stdio, then the Node.js server, then a local TCP bridge, then onPC. The Lua plugin listens on `127.0.0.1:9800`. Both parts are required for show inspection and the workflow tools.

The documented live verification baseline is grandMA3 onPC 2.5.1.0 on macOS. The README says Windows instructions are included, and that those instructions do not establish the same live validation on Windows or on other onPC versions.

The capability table covers show inspection, fixture programming, cue create/merge/overwrite, playback and faders, groups and MAtricks, presets, phasers, and recipes. Workflow tools report the command outcome and the read-back separately. The README says an uncertain outcome means you inspect the console before trying the command again, and that some console data is unavailable through the API and is reported as a limitation.

`gma3_command` can also send write-only OSC when OSC input is turned on in onPC. Automatic fallback happens only if the bridge cannot be reached before the command is sent. A command whose result is uncertain is never replayed on its own. OSC is optional for the normal bridge setup, and an SSH tunnel does not forward it. Arbitrary Lua is a separate opt-in. The README says it is off by default, and that its execution budget is best effort, not a sandbox.

The bridge has no authentication. It accepts loopback connections only. Input from the console keyboard or a Quickey bank is off until the operator enables it for that start. While any client owns input, the bridge refuses commands, property changes, playback, faders and Lua from every client, and returns `[busy]`.

[Control a grandMA3 console with an AI assistant](/use-cases/control-a-grandma3-console-with-an-ai-assistant) is a different plugin. That page's source calls itself a prototype. This page is the Node server and the bridge on port 9800. [Move grandMA3 executor faders over OSC](/use-cases/move-grandma3-executor-faders-over-osc) is the OSC menu in the 2.5 help. OSC on this page is the optional write path above.

## How to set it up

1. Install grandMA3 onPC, Git, and Node.js 24 or newer. The macOS guide says this project's CI and Docker image use Node.js 24, and the package requires 24 or newer. Launch onPC once so it creates its resource folders.
2. Clone the repo, then `npm ci` and `npm run build`. `npm run install-plugin` copies the plugin files into `~/MALightingTechnology/gma3_library/datapools/plugins/`. A custom library means copying `plugin/gma3_mcp_bridge.lua`, `plugin/gma3_mcp_hardkeys.lua`, `plugin/gma3_mcp_feedback.lua` and `plugin/gma3_mcp_bridge.xml` into that library's `datapools/plugins/` folder yourself.
3. In the onPC command line, with Admin or Setup rights, import into a free plugin slot and start it. The guide's slot 1 lines are `Import Plugin Library "gma3_mcp_bridge.xml" At Plugin 1` and `Plugin "gma3_mcp_bridge"`. Look for `MCP Bridge: listening on 127.0.0.1:9800`. Save the show. Start the plugin again each time you load the show.
4. For Claude Code, `sh scripts/mcp-config.sh` writes `.mcp.json`. The guide says that replaces the whole file. `sh scripts/mcp-config.sh --print` prints the `gma3` entry so you can merge it. Other clients use stdio: command `node`, argument the absolute path of `dist/index.js`. Then `node scripts/bridge-cli.mjs ping`, and ask the client for `gma3_status` and a sequence list. Those two calls only read.

Source project: [bdstark/gma3-mcp](https://github.com/bdstark/gma3-mcp). macOS steps: [docs/setup/macos.md](https://github.com/bdstark/gma3-mcp/blob/main/docs/setup/macos.md).

## FAQ

### Will it change a live show?
Yes. The README says the tools can change the programmer, playback and stored data, and that commands and enabled Lua can also touch files. It says to start with a disposable show and read-only queries.

### Is Lua on by default?
No. The macOS guide says arbitrary Lua stays disabled, and that the normal tools work without enabling it.
