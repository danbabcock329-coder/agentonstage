---
title: "Edit TouchDesigner operators on the main thread with DCC-MCP"
slug: edit-touchdesigner-operators-on-the-main-thread-with-dcc-mcp
category: "TouchDesigner"
tools: ["dcc-mcp-touchdesigner", "TouchDesigner"]
difficulty: Intermediate
source_url: https://github.com/dcc-mcp/dcc-mcp-touchdesigner
labels: ["Experimental"]
summary: "dcc-mcp-touchdesigner 0.1.5 runs 19 typed tools on TouchDesigner's main thread and binds to loopback. It rejects root deletion and has no arbitrary Python tool."
---

## What it does

[dcc-mcp-touchdesigner](https://github.com/dcc-mcp/dcc-mcp-touchdesigner) 0.1.5 is the TouchDesigner adapter in the DCC-MCP catalog. The README says it embeds an HTTP runtime in TouchDesigner, registers the instance with a local gateway, and runs TouchDesigner API work through `td.run()` on the main thread. TouchDesigner objects are not sent to background threads. `pyproject.toml` lists the package version as 0.1.5. [install.md](https://github.com/dcc-mcp/dcc-mcp-touchdesigner/blob/main/install.md) requires `dcc-mcp-core` 0.22.2 or newer.

The README's tool table has 19 calls. Reads include `get_project_info`, `list_operators`, `inspect_operator`, `inspect_connections`, `get_op_parameters`, `get_dat_content`, and `get_timeline_state`. Mutations include `create_operator`, `connect_operators`, `disconnect_operator_input`, `set_op_parameter`, `pulse_op_parameter`, `set_operator_flags`, `set_operator_layout`, `set_dat_content`, and `set_timeline_state`. `capture_top` writes one TOP to an explicit PNG path. `save_project` writes the project to an explicit `.toe` path. `delete_operator` is marked destructive. File writes need an absolute path and refuse to overwrite unless `overwrite=true`. Root deletion and executable-DAT mutation are always rejected. The catalog has no arbitrary Python or expression-evaluation tool.

DAT writes can take a SHA-256 so a stale write is refused, and they only target Text and Table DATs. The adapter binds to loopback by default. The README says not to expose that per-instance port on an untrusted network, and to use the DCC-MCP gateway when you have several instances or need a session you can attribute. `start_server()` picks an OS-assigned loopback port, prints `server.mcp_url`, and advertises the instance to a gateway that is already running. The README says gateway failover is on by default. The switch is `DCC_MCP_TOUCHDESIGNER_ENABLE_GATEWAY_FAILOVER`.

install.md limits the host. Windows and macOS, TouchDesigner 2025, Python 3.11. Linux is listed as planning and package development only, because TouchDesigner is not available for Linux. The installer rejects an older host, a Python that is not 3.11, an older Core, or an adapter the target interpreter cannot import. Unit tests use a fake TouchDesigner API. The README says a release also needs a real TouchDesigner process: six readiness checks, discovery of all 19 tools, and a create, connect, layout, set, pulse, DAT, timeline, capture, save, and delete chain. Simulation alone is not release evidence.

[Drive TouchDesigner from coding agents with TDMCP](/use-cases/drive-touchdesigner-from-ai-coding-agents-with-derivative-s-tdmcp) is Derivative's component on `http://127.0.0.1:13316/mcp`, with undo inside TouchDesigner. This page is the DCC adapter, version 0.1.5, with the typed tool list above. [Look up TouchDesigner 2025 operators from a local docs server](/use-cases/look-up-touchdesigner-2025-operators-from-a-local-docs-server) only reads documentation.

## How to set it up

1. Use an official TouchDesigner 2025 build on Windows or macOS. In the textport, read `app.pythonExecutable` and `sys.version`, and install into that Python 3.11. Do not replace TouchDesigner's bundled NumPy or OpenCV unless the project owns those binaries.
2. From that interpreter run `python -m pip install --upgrade dcc-mcp-touchdesigner`, then `dcc-mcp-touchdesigner install --dry-run --json`, then `dcc-mcp-touchdesigner install --yes --json`. Pass `--dcc-path` and `--python` when discovery picks the wrong app. A first install returns exit code 50, `requires_restart`, and one `file_edit`. Apply that edit so the project has the named Execute DAT with Start and Exit callbacks, save, and restart TouchDesigner.
3. After restart, run `dcc-mcp-touchdesigner status --json` and `dcc-mcp-touchdesigner verify --json`. install.md says verify passes only when the receipt matches, both packages import, Core readiness checks pass, and the read-only probe `touchdesigner_scripting__get_project_info` succeeds.
4. From the textport, `import dcc_mcp_touchdesigner` and `server = dcc_mcp_touchdesigner.start_server()`, then print `server.mcp_url`. Keep that URL on loopback. Use the gateway for more than one instance. Call `stop_server()` when the project tears down. `delete_operator` removes a non-root operator. There is no undo promise on this page. Save a copy of the `.toe` before the first write.

Source: [dcc-mcp/dcc-mcp-touchdesigner](https://github.com/dcc-mcp/dcc-mcp-touchdesigner) 0.1.5 and [install.md](https://github.com/dcc-mcp/dcc-mcp-touchdesigner/blob/main/install.md).

## FAQ

### Can the assistant run arbitrary Python in TouchDesigner?
The README says no. The public contract is typed tools only. Root deletion and executable-DAT mutation are rejected. A parameter write returns the evaluated value.

### Does verify mean a full show file was tested?
install.md says verify checks the receipt, the imports, Core readiness, and one read-only project-info probe. The README separates that from the release chain, which needs a real TouchDesigner process and all 19 tools.
