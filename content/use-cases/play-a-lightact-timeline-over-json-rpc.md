---
title: "Play a LightAct timeline over JSON-RPC"
slug: play-a-lightact-timeline-over-json-rpc
category: "LED/Video"
tools: ["LightAct", "JSON-RPC"]
difficulty: Intermediate
source_url: https://docs.lightact.com/api/lightact-api
labels: ["Commercial product"]
summary: "LightAct 4.18 and later takes JSON-RPC 2.0 on port 9899. timeline.play starts a timeline. timeline.stop rewinds the playhead to 0.0 seconds."
---

## What it does

LightAct's public API manual says the API is available in LightAct 4.18 and higher. The protocol is JSON-RPC 2.0. The default port is 9899. The same page lists three transports, all aimed at `127.0.0.1` in the examples:

| Transport | Address in the manual |
| --- | --- |
| WebSocket | `ws://127.0.0.1:9899/api`. The page recommends this for plugins, the Python SDK, and WebUI. |
| Raw TCP | `127.0.0.1:9899`. The page names Hercules Setup Utility, Telnet, Crestron, and Q-Sys. |
| HTTP POST | `http://127.0.0.1:9899/api`. The page names Postman, curl, and web fetch. |

A request is one JSON object: `jsonrpc` is `"2.0"`, `method` is `domain.action`, and `params` holds the arguments. The manual says batch and array execution is currently deferred, so one call is one object. A success returns `result`. An error returns `error` with a `code` and a `message`. The invalid-parameters example uses code `-32602`.

`timeline.list` returns the timelines. The manual's example result is an array of objects with `id`, `name`, `duration`, `state`, and `time`. `timeline.play` starts playback. `id` is optional and is the timeline id. Omit it and the manual says the active timeline is used. `timeline.pause` pauses that timeline. `timeline.stop` stops playback and rewinds the playhead to `0.0` seconds. `timeline.seek` takes a required `time` in seconds. The example in the parameter table is `24.5`.

`section.trigger` jumps to a cue section by `id` or by `name`. The name search is case-insensitive. `play` defaults to `true`, which the manual says resumes playback from the section start. The manual's example that fires a section by name is `section.trigger` with `name` `"Chorus"` and `play` true.

The Hercules section of the same page walks a raw TCP client: TCP Client tab, module IP `127.0.0.1` or `localhost`, port `9899`, then a JSON-RPC command. It says there is no HTTP framing and no WebSocket handshake on that path. The first example it prints is `system.hello` with required `apiVersion` `1` and a `client` string.

## How to set it up

1. Confirm the install is LightAct 4.18 or higher. The API page says the feature starts there. Point the client at that machine on port 9899. The manual's URLs use `127.0.0.1`.
2. Send one JSON-RPC object per call. HTTP POST goes to `http://127.0.0.1:9899/api`. Raw TCP is the same port with no HTTP framing. Do not send a JSON array. The page says batch execution is deferred.
3. Read timelines with `timeline.list`. Start one with `timeline.play` and an `id` from that list. The manual's example is `{"jsonrpc":"2.0","id":7,"method":"timeline.play","params":{"id":1}}`.
4. Jump to a cue with `section.trigger`. Pass `name` or `id`. Leave `play` at its default, or set it, using the manual's rule that the default is `true`.
5. Stop with `timeline.stop`. The page says that call rewinds the playhead to `0.0` seconds.

Source: [LightAct 4 public API](https://docs.lightact.com/api/lightact-api).

## FAQ

### Does timeline.play require an id?
The parameter table says `id` is optional. When it is omitted, playback starts on the active timeline.

### What does a stop do to the playhead?
`timeline.stop` stops playback and rewinds the playhead to `0.0` seconds. `timeline.pause` pauses and does not describe a rewind.

### Can I send several methods in one JSON array?
The conventions section says batch and array execution is currently deferred. Each call is a single JSON-RPC object.
