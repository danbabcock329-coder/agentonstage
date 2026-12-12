---
title: "Edit TouchDesigner projects with td-mcp-rs"
slug: edit-touchdesigner-projects-with-td-mcp-rs
category: "TouchDesigner"
tools: ["td-mcp-rs", "TouchDesigner", "MCP"]
difficulty: Intermediate
source_url: https://github.com/Verbalize-public/td-mcp-rs
summary: "td-mcp-rs is a local daemon and bootstrap.tox bridge. Name the TouchDesigner process before an edit. Capture can read a TOP. Federation does not sync playback."
---

## What it does

[td-mcp-rs](https://github.com/Verbalize-public/td-mcp-rs) connects an MCP assistant to the TouchDesigner project you already have open. Three pieces sit in a line: the assistant, a local daemon that also draws a tray icon and a dashboard, and a bridge component inside the `.toe`. You do not write Python to use that path. One daemon can serve more than one assistant and more than one TouchDesigner process. Each project is addressed on its own, and the README says the assistant should confirm which one you mean before it edits.

The quick start's client split is Claude Code, which uses a bundled plugin and the daemon's executable path, or any other MCP client, which launches that same executable with the argument `mcp`. The argument `start` brings the daemon up and does not speak MCP on that connection. After the client reconnects, an empty instance list still means the daemon answered.

In the project, the dashboard action Reveal .tox shows `bootstrap.tox`. Dropping it in creates a component named `tdmcp_rs`. The dashboard should then list that process as connected. The quick start addresses a running process by its PID, so two open files stay distinct. A process that is listed and disconnected still needs the bridge checked.

The README's tool list covers launching TouchDesigner, inspecting operators, wiring, parameters, errors, and shader code, reading the nodes selected in the editor, choosing Palette components, building, running code, and capturing output. Captures can read a TOP, CHOP samples, or SOP point positions. Timed capture can reset an effect, wait a warmup, then step one frame at a time. Recording consecutive TOP frames currently writes a silent qtrle MOV, with size and duration bounds. Edits run in order. If one fails, earlier changes may remain, and the result says where to look. The quick start says not to assume Ctrl+Z or Cmd+Z will undo a scripted change. Save first, and put a new idea in its own COMP.

Closed files can be unpacked with Derivative's official `.toe` and `.tox` tools, edited, checked, and repacked. Installing the bridge into a closed project makes a backup by default. The README says an offline check cannot tell you whether a shader renders. Open a copy for that.

Federation, documented beside the local listener, lets one assistant call TouchDesigner on other computers through a coordinator. The README says it routes calls. It does not synchronize playback, copy media, or fail a show machine over by itself. The default listener is local. Remote tools can run Python and read files, plain HTTP does not encrypt that traffic, and the daemon has no hosted service. The dashboard screenshot in the README is example data, not a live studio.

An [r/TouchDesigner post](https://www.reddit.com/r/TouchDesigner/comments/1w3rogr/tdmcprs/) announced the repo and called the build alpha at tag v0.1.4, with no Windows installer yet. The current [quick start](https://github.com/Verbalize-public/td-mcp-rs/blob/main/docs/QUICKSTART.md) is the install to follow: a Windows x64 installer, macOS DMGs for Apple silicon and Intel, and a Linux archive that runs the daemon natively against a Wine TouchDesigner setup.

[Drive TouchDesigner from coding agents with TDMCP](/use-cases/drive-touchdesigner-from-ai-coding-agents-with-derivative-s-tdmcp) is Derivative's component on `http://127.0.0.1:13316/mcp`. [Edit TouchDesigner operators on the main thread with DCC-MCP](/use-cases/edit-touchdesigner-operators-on-the-main-thread-with-dcc-mcp) is the typed DCC adapter. This page is the Rust daemon and `tdmcp_rs`.

## How to set it up

1. Install TouchDesigner separately. Download the td-mcp-rs release for that computer. On Windows, run the x64 installer and launch it. On Mac, move the matching DMG's app to Applications and open it. If macOS blocks an unsigned app, check the source, then allow it under System Settings, Privacy and Security. On Linux, extract the x86_64 archive and run `./tdmcp-daemon install` then `./tdmcp-daemon ensure`. A portable Windows archive uses `.\tdmcp-daemon.exe install` and `ensure`. `install` prints the executable path.
2. Connect one client. Claude Code follows the plugin page and needs that executable path. Other clients add a stdio server named `touchdesigner`, command set to the executable file, arguments `mcp`. Restart the client's MCP connection.
3. Open a scratch project. From the tray, choose Reveal .tox and drag `bootstrap.tox` in. Save so `tdmcp_rs` is still there next launch. Ask the assistant to list instances and inspect `/project1` without changing anything. If several files are open, name the scratch file and have it confirm the PID.
4. Save again before the first build. Ask for a new Base COMP rather than a write at the root. If a call fails partway, read what remains before you repeat it. The quick start says three identical failures should stop at the logs.

Source: [Verbalize-public/td-mcp-rs](https://github.com/Verbalize-public/td-mcp-rs) and the [quick start](https://github.com/Verbalize-public/td-mcp-rs/blob/main/docs/QUICKSTART.md). Announcement: [r/TouchDesigner](https://www.reddit.com/r/TouchDesigner/comments/1w3rogr/tdmcprs/).

## FAQ

### Does `start` register the assistant?
The quick start says no. `start` runs the daemon. The MCP connection's argument is `mcp`. An empty instance list after that is a live daemon with no bridge yet.

### Will federation keep two show machines in sync?
The README says no. It routes tool calls to the computers you trust, with access keys, on a LAN or VPN. It does not synchronize playback, copy media, or fail over a show machine. Remote calls can run Python and read files, and plain HTTP does not encrypt them.
