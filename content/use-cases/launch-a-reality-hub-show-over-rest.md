---
title: "Launch a Reality Hub show over REST"
slug: launch-a-reality-hub-show-over-rest
category: "LED/Video"
tools: ["Reality Hub", "REST"]
difficulty: Intermediate
source_url: https://docs.zerodensity.io/reality-5.8/reality-hub-developers-guide/rest-api
labels: ["Commercial product"]
summary: "Reality Hub 5.8 launches with PUT /api/rest/v1/launcher/{id}/launch. The example base is http://localhost, with no extra port. Send X-API-Key or get a 401."
---

## What it does

The Reality 5.8 developers guide describes a REST API on the Reality Hub. The base URL is the hub address. The guide's example is `http://localhost`. The OpenAPI file for that release, titled RealityHub REST API version 2.1.0, sets the server URL to `http://127.0.0.1`. Neither document adds a non-default port to that URL.

Every call needs an API key. The OpenAPI security text says to send header `X-API-Key`, or the query parameter `api_key`. The 401 example says the key was missing or invalid, and it tells you to create the key in User Management. A 403 is forbidden.

Launcher control is under `/api/rest/v1/launcher`. `GET /api/rest/v1/launcher/{showId}` reads one show. The path example is show id `1`. Starting it is `PUT /api/rest/v1/launcher/{showId}/launch`. The query parameter `mode` is `live`, `config`, or `offline`. The spec says it defaults to `live` when you omit it. A 200 body in the spec has `success` true and the message `Show started successfully`. A 207 is started with warnings. A 422 example says the show cannot be started and names the channels that have no project assigned.

Engine functions are a different route. `POST /api/rest/v1/engines/{engineId}/nodes/{nodePath}/functions/{functionPath}` is "Call a Node's Function". The spec's engine id example is `3`. The node-path example is `Scenes/LowerThird`. The function-path example is `Scenes/LowerThird/TakeIn`, which the description says is the node path plus the function name. The request-body example is a `Parameters` array. One item has `PropertyPath` `Title` and `Value` `Breaking News`. Another has `PropertyPath` `Duration` and `Value` `5`.

`GET /api/rest/v1/engines/{engineId}` reads an engine. The guide's fetch example asks for engine `1` and shows a JSON object with `id`, `name`, `ip`, `role`, and `status`.

## How to set it up

1. Create an API key in Reality Hub User Management. Send it as `X-API-Key`, or as `api_key` on the query string. The guide's base URL example is `http://localhost`.
2. Read the show you intend to start with `GET /api/rest/v1/launcher/{showId}`. The spec's example id is `1`.
3. Start it with `PUT /api/rest/v1/launcher/{showId}/launch`. Add `mode=live`, `mode=config`, or `mode=offline` when you do not want the default. The spec says the default is `live`.
4. Treat 422 as a setup failure. The spec's example is a show whose channels have no project assigned. A 200 message in the spec is `Show started successfully`.
5. Fire a node function with POST to `/api/rest/v1/engines/{engineId}/nodes/{nodePath}/functions/{functionPath}`. Use the function path the engine lists. The spec's TakeIn example includes the node path in `functionPath` and sends `Parameters` for `Title` and `Duration`.

Source: [Reality Hub REST API](https://docs.zerodensity.io/reality-5.8/reality-hub-developers-guide/rest-api), the [OpenAPI document](https://docs.zerodensity.io/reality-5.8/reality-hub-api.yaml), and [key authentication](https://docs.zerodensity.io/reality-5.8/reality-hub-developers-guide/key-authentication).

## FAQ

### Which HTTP method launches the show?
`PUT` on `/api/rest/v1/launcher/{showId}/launch`. `GET` on `/api/rest/v1/launcher/{showId}` reads the show and does not start it.

### What is the launch mode if the query string is empty?
The OpenAPI parameter says `mode` is not required and defaults to `live`. The other documented values are `config` and `offline`.

### Where does the function path come from?
The spec says a function path is the node path plus the function name. Its example is `Scenes/LowerThird/TakeIn`. `GET` on the node's `functions` collection returns `FunctionPath` and `FunctionName` for that node.
