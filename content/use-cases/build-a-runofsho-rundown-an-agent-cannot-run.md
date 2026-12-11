---
title: "Build a runofsho rundown an agent cannot run"
slug: build-a-runofsho-rundown-an-agent-cannot-run
category: "Production Ops"
tools: ["runofsho", "MCP"]
difficulty: Intermediate
source_url: https://runofsho.com/mcp/
labels: ["Commercial product"]
summary: "runofsho MCP 1.1.0 is hosted at api.runofsho.com/mcp. Edits to existing rows preview first and wait for confirm. Version 1 cannot start, pause, or stop a timer."
---

## What it does

runofsho publishes a hosted MCP server for its run-of-show app. The [docs repository](https://github.com/miketwalker/runofsho-mcp) says version 1.1.0 speaks Streamable HTTP at `https://api.runofsho.com/mcp`, that there is nothing in that repo to install, and that the application source is private. The product page was updated 24 November 2026.

Five tools only read: `list_events`, `get_rundown`, `get_room_status`, `get_timing_report`, and `search_library`. `get_rundown` returns a timed table and flags gaps, overlaps, and over-target rows. `get_room_status` reports the current cue, the time left, and whether a room is on air. The README says `get_timing_report` needs the Studio plan.

Five plan tools change rundowns: `create_event`, `import_rundown`, `edit_rows`, `set_service_times`, and `duplicate_rundown`. A tool that changes existing rows returns a preview and a `preview_token` and writes nothing until a second call sends `confirm: true` with that token. If someone edits the rundown between the two calls, the apply is refused. Creating and duplicating take an `idempotency_key`, so a retry does not make a second copy.

The README's limit for version 1 is specific. The server cannot start, pause, skip, or stop a timer, cue the next row, or message the stage. [AGENTS.md](https://github.com/miketwalker/runofsho-mcp/blob/main/AGENTS.md) tells an assistant that is asked for those to say so and point at the controller in runofsho. Playback stays with the show caller, and with integrations built on the API. The same file says there is no scope for playback, and that output tokens, guest tokens, and runofsho app session tokens are refused.

Sign-in from claude.ai or ChatGPT on the web opens a runofsho page. You pick one team. The tick "Also plan and edit rundowns" is what allows writes. Without it, the assistant can only read. Editing needs the Owner or Producer role in that team. The README's example of the history line is "Claude via MCP (Dana)". Disconnect is under Account, then Connected assistants, and the assistant loses access within 20 minutes.

An API key is the path for Cursor, VS Code, Claude Code, and the other header clients. Send `Authorization: Bearer rd_live_…`. Scope `read` looks. Scope `manage` creates and edits. Name the key after the assistant, because that name is what the rundown history shows. The product page says a gateway that cannot add the word Bearer can send the raw key in `Authorization` or `X-API-Key`.

Tool calls count against that key or that sign-in connection: 60 requests a minute on Free, 600 on Pro and Studio, 3,000 with API Plus. The README says they never use the separate budget for playback commands. Free rundowns hold 10 rows. Spreadsheet import, `import_rundown` with `content`, needs Pro or higher.

The docs include one worked email. After confirm, `get_rundown` flags a gap of 17 minutes 30 seconds before a hard start at 11:00. The page says that table is the server's real output for that email, trimmed to fit.

[Build an Ontime rundown an agent cannot run](/use-cases/build-an-ontime-rundown-with-an-agent-that-cannot-run-the-timers) is Ontime's server beside your own install. This page is runofsho's hosted endpoint. The runofsho FAQ also names Cuez Storydesk as an MCP option in its newsroom product.

## How to set it up

1. Add `https://api.runofsho.com/mcp` as a custom connector in claude.ai or as a custom MCP server with OAuth in ChatGPT on the web. Sign in, pick one team, and leave "Also plan and edit rundowns" unticked until you want writes. Editing needs Owner or Producer.
2. For Cursor, put the same URL in `~/.cursor/mcp.json` or `.cursor/mcp.json` with header `Authorization: Bearer rd_live_your_key`. Claude Code is `claude mcp add --transport http runofsho https://api.runofsho.com/mcp --header "Authorization: Bearer rd_live_your_key"`. Create the key in the app, scope `read` or `manage`, and name it after the assistant.
3. Ask for a rundown from a pasted email or a saved template. Read the preview. Apply only with `confirm: true` and the `preview_token`. A later edit by someone else refuses the apply.
4. Leave timers, cues, and stage messages on the runofsho controller. Version 1 has no tool for them. Disconnect under Account, then Connected assistants, when the assistant should stop. Access ends within 20 minutes.

Source: [runofsho MCP](https://runofsho.com/mcp/) and the [docs repository](https://github.com/miketwalker/runofsho-mcp), version 1.1.0.

## FAQ

### Can the assistant start the show timer?
The product FAQ says no. Version 1 can read room status, build and edit rundowns, and read timing reports. It cannot start, pause, skip, or stop a timer, or send stage messages.

### Does the MCP cost extra?
The FAQ says the server costs nothing extra. It uses the runofsho API, which is on every plan, including Free, at the per-minute budgets above. Free rundowns hold 10 rows, and timing reports need Studio.
