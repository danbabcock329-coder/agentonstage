---
title: "Drive a Pixera server from an MCP bridge"
slug: drive-a-pixera-server-from-an-mcp-bridge
category: "LED/Video"
tools: ["Pixera", "MCP", "TCP", "JSON-RPC"]
difficulty: Intermediate
source_url: https://github.com/medcelerate/pixera-mcp
summary: "A Go bridge calls Pixera JSON-RPC on port 1400. MCP is on port 8095, admin on port 8096, every interface, and no built-in authentication."
---

## What it does

[pixera-mcp](https://github.com/medcelerate/pixera-mcp) is a GPL-3.0 bridge from AV Stumpfl's Pixera Native API to an MCP client. Pixera is the TCP server. The API is JSON-RPC 2.0 with the `0xPX` framing Pixera calls TCP(dl). The example config uses host `127.0.0.1` and port 1400, with a 15 second timeout. The README says to turn the API on under Settings, then API, and to read the TCP(dl) port there, because it can differ by version.

One binary, with the admin console embedded, is built for Windows, macOS, and Linux on amd64 and arm64. Default HTTP MCP listens on `0.0.0.0:8095`. The admin console listens on `0.0.0.0:8096`. From that page you can see whether Pixera answers, read the live API revision, and repoint the host and port without restarting the bridge.

Curated tools cover status, repoint, API revision, and discovery, plus timeline play, pause, stop, transport by index, the first timeline, current mode and time, a goto in seconds, cue by number or name, and layer opacity. Scene tools list screens, save or save-as, load a project, move a layer, assign a resource, and get or set a parameter. Those calls use Pixera's name and index methods, so they do not need handles. `pixera_call` sends any other method name with a JSON params object. The README puts the whole Native API at about 250 methods. Every tool carries a read-only or write annotation.

Discovery is off in the example config. Pixera can advertise its API port and address in a UDP JSON heartbeat, default port 1500, once a second. With discovery enabled, `pixera_discover` and the console's Discover button find that heartbeat. `autoApply: true` repoints the bridge when the heartbeat changes. Set `multicastGroup` when Pixera multicasts.

The README's security note is the limit. MCP and the admin console bind every interface because the bridge is meant to sit on a show network, and there is no built-in authentication. Run it on a trusted, isolated network, or set both bind addresses to `127.0.0.1`. A remote Claude or ChatGPT connector is described as HTTP behind TLS and auth if you expose it. The privacy note says the process talks only to the Pixera you configure and sends no telemetry.

[Set up and inspect a Pixera show from an assistant](/use-cases/set-up-and-inspect-an-av-stumpfl-pixera-show-from-an-assistant) is the Python server that also recommends marker positions and reads warp grids from an `.avp` file. This page is the Go bridge: transport, screens, and `pixera_call` on port 8095.

## How to set it up

1. In Pixera, open Settings, then API, and note the TCP(dl) port. On the Pixera machine the Windows install is `irm https://raw.githubusercontent.com/medcelerate/pixera-mcp/main/scripts/install.ps1 | iex`. macOS and Linux use the `install.sh` URL in the README. A release binary or `go install github.com/medcelerate/pixera-mcp/cmd/pixera-mcp@latest` is the other path.
2. Copy `config.example.yaml` to `config.yaml`. Set `pixera.host` and `pixera.port`. Leave `mcp.transport` at `http` for a networked client, or set `stdio` for a desktop client that launches `pixera-mcp --config` with the config path. Logs go to stderr so they stay off the stdio stream.
3. Run `pixera-mcp --config config.yaml`. Point the MCP client at `http://<host>:8095`. Open the admin console on port 8096 and confirm the API revision before the first write.
4. Bind `mcp.http.addr` and `web.addr` to `127.0.0.1` when the bridge and the client are the same computer. Leave discovery off until you want the heartbeat on UDP port 1500 to move the target.

Source: [medcelerate/pixera-mcp](https://github.com/medcelerate/pixera-mcp) and [config.example.yaml](https://github.com/medcelerate/pixera-mcp/blob/main/config.example.yaml).

## FAQ

### Does the bridge log into Pixera?
The README says there is no built-in authentication. Anyone who can open port 8095 on that machine can call the tools, including `pixera_call`. Restrict the bind address, or put TLS and auth in front, before the port faces a shared network.

### Do I need a handle for play and cue?
The curated timeline and screen tools use Pixera's name and index methods. Handles are for the methods you send yourself through `pixera_call`, with the fully qualified method name and a JSON params object.
