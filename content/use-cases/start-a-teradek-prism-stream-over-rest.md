---
title: "Start a Teradek Prism stream over REST"
slug: start-a-teradek-prism-stream-over-rest
category: "LED/Video"
tools: ["Teradek", "HTTP"]
difficulty: Intermediate
source_url: https://teradekdev.com/docs/api-reference
labels: ["Commercial product"]
summary: "Teradek Prism on Apollo OS 2.25+ takes a Bearer token. POST /api/v1/streams/{id}/start goes live on Bond or RTMP. A TS or SRT start returns 400."
---

## What it does

Teradek's developer site documents a REST API for live encoding and streaming. The home page says the API is on Prism Jetpack, Prism Flex, Prism Mobile, and Prism Rack, and the quick reference says firmware is Apollo OS 2.25 or later. The base URL is `https://` plus the device IP plus `/api/v1`. Bodies are JSON. The same table lists a rate limit of 60 requests per 60 seconds.

Authentication is a separate page. `POST https://<device-ip>/oauth/token` with `Content-Type: application/x-www-form-urlencoded` and the body `grant_type=password&password=` plus the device admin password returns `token_type` `Bearer`, `expires_in` `3600`, an `access_token`, and a `refresh_token`. Later calls send `Authorization: Bearer` plus the access token. The page says the access token lasts 1 hour and the refresh token lasts 1 week. A refresh is the same path with `grant_type=refresh_token`. Changing the device password invalidates every token. OAuth itself is limited to 30 requests per 60 seconds. API calls that pass the limit return HTTP 429. The response headers named on that page are `X-RateLimit-Limit`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset`.

`GET /api/v1/system/info` returns device info. The current reference's example `settings` object has `Device Model` `Prism-855`, a `Serial`, and a `Firmware Version`, with top-level `status` `ok`. The current reference says endpoints marked 2.26+ are not answered by a unit still on 2.25. Its 2.25 page says that firmware answers as one encoder, encoder 0, streams 0 to 4, and one decoder.

`GET /api/v1/streams` is marked 2.26+. It lists each stream's `id`, `name`, `mode`, `state`, and `owner`. The page says stream 1 is id 0, and that ids can have gaps after a stream is deleted. `POST /api/v1/streams/{sid}/start` is how a client tells a stream to go live. The device picks the action from the mode: `publish` for RTMP, Twitch, Wowza, Facebook, DolbyIO, PhenixRTS, and WHIP; `broadcast` for YouTubeLive; `start` for other modes, and the page names Bond as that case. TS, SRT, RTSP, RTP, RIST, HLS, DASH, and WHEP run whenever their pipeline runs, so start returns 400. The example message is `Invalid: start is not available for a TS stream in its current state`. Stop uses `/api/v1/streams/{sid}/stop`, with `unpublish`, `halt`, or `stop` chosen the same way, and the same 400 for those always-on modes.

A POST with no body still has to send `Content-Length: 0`. The authentication page says HTTP 504 means the device did not confirm a write or an action in time, and that the change may already have been applied, so read the setting back before retrying. `POST /api/v1/encoders/{id}/record/start` starts a recording and returns `Started`, or `Unable to record` when recording cannot start. The page's example of that failure is no input signal.

[Start a Matrox Monarch HDX encoder over HTTP](/use-cases/start-a-matrox-monarch-hdx-encoder-over-http) and [Start a Blackmagic Streaming Encoder over Ethernet](/use-cases/start-a-blackmagic-streaming-encoder-over-ethernet) are other encoder control pages.

## How to set it up

1. Confirm the unit is one of the Prism models on the developer home page, on Apollo OS 2.25 or later. POST the password grant to `https://<device-ip>/oauth/token` and keep the `access_token`. Send it as a Bearer token. Refresh it before the hour is up.
2. GET `/api/v1/system/info` and read `Device Model` and `Firmware Version`. If the version is still 2.25, use the 2.25 reference: one encoder at id 0 and streams 0 through 4. On 2.26 or later, GET `/api/v1/streams` and use the `id` and `mode` from that list.
3. Start a Bond, RTMP, or other publish-style stream with POST `/api/v1/streams/{sid}/start` and an empty body (`Content-Length: 0`). Read `mode` first. The reference says a TS or SRT stream returns 400 because start is not available while the pipeline is what runs it.
4. Read `/api/v1/streams/{sid}/info` after a 504 before you send start again. The authentication page says the action may already have landed.
5. To record instead of publishing, POST `/api/v1/encoders/{id}/record/start`. `Started` is the success string. `Unable to record` is the error the page prints when there is no input signal.

Source: [Teradek API reference](https://teradekdev.com/docs/api-reference) and [Authentication](https://teradekdev.com/docs/authentication).

## FAQ

### Which streams accept start?
The reference says start publishes RTMP and the platforms it lists, broadcasts YouTubeLive, and starts other modes such as Bond. TS, SRT, RTSP, RTP, RIST, HLS, DASH, and WHEP return 400 because they follow the pipeline.

### How long is the token?
The authentication page says the access token expires in 1 hour (`expires_in` 3600) and the refresh token lasts 1 week. A password change invalidates both.

### What is different on firmware 2.25?
The current reference says a 2.26+ path is not answered by a 2.25 unit. The 2.25 reference describes one encoder, encoder 0, streams 0 to 4, and one decoder. `GET /api/v1/system/info` is in the set the current page says did not change.
