---
title: "Edit a live TouchDesigner patch with TWOZERO"
slug: edit-a-live-touchdesigner-patch-with-twozero
category: "TouchDesigner"
tools: ["TouchDesigner", "TWOZERO", "MCP"]
difficulty: Intermediate
source_url: https://github.com/twozero-team/twozero-td-mcp
summary: "TWOZERO runs an MCP server inside TouchDesigner on port 40404. It reads the open patch, creates operators, and runs Python. Each edit is one undo step."
---

## What it does

TWOZERO's TouchDesigner plugin runs an MCP server inside the open project. The README requires TouchDesigner `2025.32280` or newer and the twozero plugin. It says the best results come from Claude 4.6 or newer, or GPT-5.5 or newer. The docs describe the path as the agent, then the MCP request, then the twozero server inside TouchDesigner, then the live project.

The client URL in the README is `http://localhost:40404/mcp`. The base port is the twozero setting `MCP default port`. Several TouchDesigner processes register with that one server. The docs say the agent lists them and asks which one to act on, and that the server accepts connections from this machine only.

The agent-tools page says there are 29 tools, and that the agent reads `td_get_hints` before its first step in TouchDesigner. Finding tools include `td_list_instances`, `td_get_focus`, `td_find_op`, `td_search`, and `td_get_network`. Inspection includes `td_get_operators_info`, `td_get_errors`, `td_get_perf`, and `td_get_screenshot`. Changes go through `td_create_operator`, `td_execute_python`, and `td_write_dat`. `td_hub` reads the cloud library. `td_hub_write` is the separate tool for upload, delete, share, and a public link. The docs say a write sent to `td_hub` is refused and pointed at `td_hub_write`.

The docs say Ctrl or Cmd+Z undoes one agent action, and that every editing call is one step on TouchDesigner's undo list. Text the agent wrote into a DAT from Python, and files on disk, are not undone. A failed `td_execute_python` keeps the edits it already made unless you ask for `on_error='rollback'`. The reply says so when they stay.

`*here` means the network you are looking at. `*this` means the operator or operators you have selected. The README's opening prompt is to ask what the agent can see in the project before you ask it to change anything.

What the docs say leaves the machine is the conversation your language-model provider sees, anonymous plugin statistics with no account, email, or IP address, and anonymous crash reports of the plugin. Those reports are on by default under Settings, PLUGIN, Crash reporting. A session trace is separate: the docs say the agent shows a preview and nothing leaves until you agree.

[Drive TouchDesigner from coding agents with TDMCP](/use-cases/drive-touchdesigner-from-ai-coding-agents-with-derivative-s-tdmcp) is Derivative's server. [Use Embody as a full MCP toolkit for TouchDesigner projects](/use-cases/use-embody-as-a-full-mcp-toolkit-for-touchdesigner-projects) is Envoy. This page is TWOZERO's server on port 40404.

## How to set it up

1. Use TouchDesigner 2025.32280 or newer. Drop `twozero.tox` from the README's install link into the project and choose Install.
2. Turn MCP on in the plugin. Leave the port at 40404 unless you changed `MCP default port`.
3. For Claude Code, the README's command is `claude mcp add --transport http --scope user twozero_td http://localhost:40404/mcp`. Cursor uses that same URL under the `twozero_td` key in `~/.cursor/mcp.json`.
4. Start the chat with a look, not an edit. The README's example is to ask what the agent can see in the TD project. Then point with `*here` or `*this`.
5. Ask for a plan before edits on a show file. After a change, undo with Ctrl or Cmd+Z if the step is wrong. Set the client to confirm `td_hub_write` before a cloud upload.

Source: [twozero-team/twozero-td-mcp](https://github.com/twozero-team/twozero-td-mcp). Tool list: [Agent tools](https://twozero.ai/docs/agent-tools). Behavior: [TouchDesigner MCP](https://twozero.ai/docs/mcp).

## FAQ

### Which port do I put in the client?
The README's URL is `http://localhost:40404/mcp`. The setting that moves it is `MCP default port`. Add one client entry. The docs say extra TouchDesigner instances register on that server and the agent asks which one to use.

### Does undo cover everything the agent did?
The docs say one keypress undoes one editing call. They also say text written into a DAT from Python, and files on disk, are not on that undo step.

### Can the agent upload to TWOZERO Cloud on its own?
Reading goes through `td_hub`. The docs say upload, delete, share, and a public link go through `td_hub_write`, and that a write sent to `td_hub` is refused.
