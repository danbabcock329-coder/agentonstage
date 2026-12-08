---
title: "Build and check a TouchDesigner patch with TDPilot"
slug: build-and-check-a-touchdesigner-patch-with-tdpilot
category: "TouchDesigner"
tools: ["TDPilot", "TouchDesigner", "MCP"]
difficulty: Intermediate
source_url: https://github.com/dreamrec/TDPilot
summary: "TDPilot's full profile exposes 114 MCP tools to a running TouchDesigner project. The component and server use 127.0.0.1 port 9981 and a shared secret file."
---

## What it does

TDPilot connects an MCP client to a running TouchDesigner project so the client can inspect nodes, edit connections and parameters, and check cooked output. The README says current source on `main` includes TouchDesigner 2025.33500 support. Tagged release v2.6.2 ships a Claude Desktop `.mcpb`, a Claude Code `.plugin`, and `tdpilot.tox`. That same paragraph says the v2.6.2 tag predates the 2025.33500 update.

The default profile, `full`, exposes 114 tools. `TD_MCP_TOOL_PROFILE=inspect` exposes 28 inspection and documentation tools. `build` exposes 50. The README's core loop is inspect, then `td_brain_plan` or `td_brain_ground` followed by `td_brain_propose`, then `td_brain_execute` or `td_transaction_apply`, then `td_get_errors`, `td_cooking_info` and `td_screenshot`. `td_snapshot_scene` and `td_restore_snapshot` save and roll back a milestone. The v2.6.2 notes say a failed typed patch restores and compares affected state, including DAT text and tables, and that automatic undo refuses intervening edits. External file writes, arbitrary callback side effects and process crashes are outside that guarantee. The upgrade section requires Python 3.11 or newer, and both the MCP runtime and the matching component.

## How to set it up

1. For current source, clone the repo and run `uv sync --frozen`. Drag `td_component/tdpilot.tox` from that checkout into TouchDesigner's `/local`.
2. Point the MCP client at `uv run --frozen --directory /absolute/path/to/TDPilot tdpilot`, with the directory in its own argument field. Set `TD_MCP_HOST=127.0.0.1`, `TD_MCP_PORT=9981`, `TD_MCP_REQUIRE_AUTH=1` and `TD_MCP_AUTOGENERATE_SECRET=1`. The component and server share `~/.tdpilot/.tdpilot.env`. The README says to keep that file private and reuse it across clients.
3. Claude Code can use `/plugin marketplace add dreamrec/TDPilot` and `/plugin install tdpilot@dreamrec-TDPilot`, then drag that plugin's tox into `/local`.
4. With TouchDesigner running, `uv run --frozen tdpilot doctor` checks the connection. Restart the MCP client after an update. The README says changing files on disk does not replace Python already loaded in a running server.

Source project: [dreamrec/TDPilot](https://github.com/dreamrec/TDPilot)

## FAQ

### Does the v2.6.2 release include TouchDesigner 2025.33500 support?
The README puts that support on `main`, and says the v2.6.2 tag predates it. The v2.6.2 qualification note names TouchDesigner 2025.33230.

### Where is the shared secret?
With `TD_MCP_AUTOGENERATE_SECRET=1`, the component and server use `~/.tdpilot/.tdpilot.env`. The README says to keep that file private.
