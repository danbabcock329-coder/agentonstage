---
title: "Mix a console through Mixing Station from an assistant"
slug: mix-a-console-through-mixing-station-from-an-assistant
category: "Audio"
tools: ["Mixing Station", "MCP"]
difficulty: Intermediate
source_url: https://github.com/destitutemusic/MsMcp
summary: "MsMcp 0.1.0 lets an MCP client drive a console through Mixing Station Desktop. Tools come from that mixer. The default API address is 127.0.0.1:8080."
---

## What it does

MsMcp is an MCP server for Mixing Station Desktop. The README says an MCP client controls the console through Mixing Station's REST and WebSocket API. At startup the server discovers every available parameter and exposes those parameters as tools, so the tool list follows the mixer Mixing Station is connected to. The server identifies itself as `MsMcp` version `0.1.0` in the `initialize` response.

The package does not include a language model. The README says it has no API keys and makes no outbound calls except to the Mixing Station instance on your machine. Mixing Station Desktop has to be running, connected to the mixer, with its HTTP REST API enabled. The assumed address is `127.0.0.1` port `8080`. `--host` and `--port` point elsewhere. Node.js 20 or newer is required. The licence is Apache-2.0. The README says the package vendors modules from ConsoleMCP, Copyright 2026 Code Pro Quo Ltd trading as Sonus Immersivus, and that it is not affiliated with Mixing Station or those companies.

## How to set it up

1. Run Mixing Station Desktop, connect it to the console, and enable the HTTP REST API. The README says nothing works until that API is listening, and that this is the usual first failure.
2. Register a stdio server. The Claude Desktop example uses command `npx` and args `-y`, `msmcp`, `--host`, `127.0.0.1`, `--port`, `8080`. `npm install -g msmcp` makes the command `msmcp` with the same flags.
3. Restart the client and ask it to list tools. The README says a fixed tool table would be wrong, because the tools are generated from the connected mixer.
4. Without a console, the repo's mocks are `node mock/mock-mixing-station.cjs` for REST on port 8081 and `node mock/mock-mixing-station-ws.cjs` for WebSocket. From a clone, `npm ci`, `npm run build`, then `node dist/src/main.js --host 127.0.0.1 --port 8080`.

Source project: [destitutemusic/MsMcp](https://github.com/destitutemusic/MsMcp)

## FAQ

### Does MsMcp include the model?
No. The README says the package does not include an AI model, and that the sibling MixingStationCopilot project is the one that bundles a copilot. MsMcp only talks to Mixing Station.

### Are the tools the same on every desk?
No. They are generated from the mixer Mixing Station is connected to. The README says to call `tools/list`, or to ask the client in words, to see the live set.
