---
title: "Run Oil in Smode Compose from an assistant"
slug: run-oil-in-smode-compose-from-an-assistant
category: "LED/Video"
tools: ["Smode", "MCP", "HTTP"]
difficulty: Advanced
source_url: https://github.com/gyomh/smode-mcp
labels: ["Experimental"]
summary: "An experimental bridge runs Oil on the Smode main thread. It listens on 127.0.0.1 port 8891 with no login. Launch Mode must be At Every Update."
---

## What it does

[smode-mcp](https://github.com/gyomh/smode-mcp) is a local bridge that lets an MCP client run Python inside a Smode Compose project. Smode Tech has not published this API. The repo says the calls were worked out with `Oil.docMe()`, `dir()`, and the example scripts that ship with Smode, and that the bridge is not a Smode Tech product.

Two pieces sit on one machine. `smode_bridge.py` is pasted into a Smode Script. In the bridge source the HTTP server is created with `HTTPServer(("127.0.0.1", p), ...)` and the Script parameter `port` defaults to 8891. `smode_mcp_server.py` is the stdio MCP server. It exposes one tool, `smode_execute`, which posts the code and returns `print()` output, a `result` value, or the error.

The HTTP thread is not allowed to run the Oil. The bridge file says a first version executed the request on that thread and the process deadlocked: connections sat in `CLOSE_WAIT` and nothing answered. The HTTP handler now only queues the request and waits up to 15 seconds. The Script, set to Launch Mode **At Every Update**, drains the queue on Smode's main thread. If that wait expires, the handler answers 504. Manual launch mode never drains the queue.

The handler accepts three shapes, in this order: a JSON body `{"code": "..."}`, a form body `code=...` (the shape the file says Chataigne's HTTP module actually sends), or a `?code=` query string. A body with no `code` in any of those places is 400. `run_script("name")` finds a project Script with that label and calls `execute.trig()` on it. The file says that Script should stay on Manual so it runs only when something asks.

There is no password. Anything on that computer can post to port 8891 while the Script is running. The README says to leave it off a shared machine and not to treat it as a show-control path. A checkbox named `restartServer` ticks itself off, drops functions that are no longer in the bridge source, and restarts the HTTP server. That also clears functions defined earlier through `smode_execute`. An exception that escapes an At Every Update Script stops the Script, and later requests then get 504. The file says `getUniqueIdentifier()` raises `TypeError` from Python because `juce::Uuid` is not convertible.

[Run Smode scenes and timelines from Companion](/use-cases/run-smode-scenes-and-timelines-from-companion) is the official Companion module, talking to Smode's HTTP server. On Compose that server switches off while ON AIR. This page is the local exec bridge on port 8891.

## How to set it up

1. Use Python 3.10 or newer and `pip install mcp`. In a Smode project, add a Script, paste `smode_bridge.py` into it, and set Launch Mode to At Every Update. Compile. The console line the script prints is `[smode_bridge] demarre sur 127.0.0.1:` plus the port.
2. Point the MCP client at `smode_mcp_server.py` over stdio. Claude Code uses `.mcp.json`. Claude Desktop uses `claude_desktop_config.json`. The command is `python` and the argument is the path to that file. Restart the client and confirm `smode_execute` is listed.
3. Ask for a read first, such as printing the class of the current scene. If the call returns 504, the Script is not on At Every Update, or an earlier exception stopped it. Wrap per-frame code in `try/except` so one error does not kill the bridge.
4. Keep the bind on `127.0.0.1`. To fire a prepared Script from a Stream Deck through Chataigne, leave that Script on Manual and POST `code=run_script("the-label")` to `http://127.0.0.1:8891/`. After you paste a new bridge, tick `restartServer` once so the old handler is not the one still listening.

Source: [gyomh/smode-mcp](https://github.com/gyomh/smode-mcp), including `smode_bridge.py`.

## FAQ

### Will Companion's Smode connection do this job?
Companion talks to Smode's own HTTP server. The Companion guide says Compose turns that server off while ON AIR. This bridge is a Script inside the project, on port 8891, and it runs whatever code arrives. The README says that is a bench tool, not a show path.

### Does a 504 mean the code was rejected?
The bridge answers 504 when the main thread does not finish the request within 15 seconds. The usual cause in the script comment is Launch Mode left on Manual, so the queue is never drained. A Script that has already stopped on an exception fails the same way until you compile it again.
