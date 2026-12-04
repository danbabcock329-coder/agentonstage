---
title: "Stage an NMOS IS-05 receiver over HTTP"
slug: stage-an-nmos-is-05-receiver-over-http
category: "LED/Video"
tools: ["NMOS", "IS-05", "HTTP"]
difficulty: Advanced
source_url: https://specs.amwa.tv/is-05/v1.1.1/APIs/ConnectionAPI.html
summary: "IS-05 v1.1 PATCHes /single/receivers/{id}/staged. activate_immediate returns HTTP 200 only after the receiver has applied the new transport parameters."
---

## What it does

AMWA's IS-05 Connection API, the v1.1 HTML specification, is how an NMOS device exposes management of connections between senders and receivers. The base URL in that document is `http://api.example.com/x-nmos/connection/{version}`, and the version parameter there is v1.1. The device advertises that URL in its Node API controls with type `urn:x-nmos:control:sr-ctrl/{version}`. The spec says the registry then makes it discoverable through the Query API. The document does not assign a fixed TCP port. You use the URL the node advertised.

The API has two interfaces, and both are compulsory: `bulk/` for many senders or receivers, and `single/` for one. A GET of the base returns a two-item array, `bulk/` and `single/`. Responses are JSON, with `Content-Type: application/json`. For HTTP 400 and above, the body is an object with `code`, a string `error`, and `debug`, which may be null. The spec says `code` should match the HTTP status.

A take on one receiver is `PATCH /x-nmos/connection/v1.1/single/receivers/{receiverId}/staged`. The v1.1 example body sets `sender_id` to a UUID, `master_enable` to true, and `activation.mode` to `activate_immediate` with `requested_time` null. `transport_params` is an array. The example's one element sets `interface_ip` to `192.168.200.15`, `multicast_ip` to `232.105.26.177`, `source_ip` to `192.168.200.10`, `destination_port` to 5000, and `rtp_enabled` to true. The spec says `sender_id` is null when the receiver is not configured to receive anything, or when it is receiving from a non-NMOS sender.

Immediate activation is the one that waits. The spec says a 200 is returned when no activation was scheduled, an activation was cancelled, or an immediate activation was requested. For an immediate activation the API should only return once the transport parameters have been applied to the underlying receiver. The response adds `activation_time`, an absolute TAI timestamp of when that activation occurred. If no activation was requested, `activation_time` is null. After the PATCH response has been sent, `mode` returns to null.

Two other modes are in the same example set. `activate_scheduled_relative` uses a `requested_time` such as `2:0`. `activate_scheduled_absolute` uses a TAI timestamp such as `1496677550:20`. A scheduled activation that is accepted returns 202, because it has not been acted on yet. For SMPTE 2022-7, element 0 of `transport_params` is the primary leg and element 1 is the secondary. When 2022-7 is not in use, the array has one element. If one PATCH includes both a transport file and transport parameters, the parameters in the request win.

[Route an AJA KUMO router over its HTTP /config API](/use-cases/route-an-aja-kumo-router-over-its-http-config-api) and [Route a Lightware MX2 matrix over LW3](/use-cases/route-a-lightware-mx2-matrix-over-lw3) are other video takes. This one is the NMOS connection staged on the receiver.

## How to set it up

1. Find the device's Connection API URL from the Node API control of type `urn:x-nmos:control:sr-ctrl/v1.1`, or from the Query API. The spec's sample host is `api.example.com`. Use the host the registry actually listed. Do not assume a port.
2. GET `{base}/single/receivers/` and read the receiver ids. GET `{base}/single/receivers/{receiverId}/staged` before you change anything. The staged object is what a PATCH will edit.
3. PATCH `{base}/single/receivers/{receiverId}/staged` with `Content-Type: application/json`. For an immediate take, send `activation.mode` of `activate_immediate`, `requested_time` null, `master_enable` true, the `sender_id`, and one `transport_params` object when the receiver is not in SMPTE 2022-7 mode.
4. Wait for the body. HTTP 200 on an immediate activation means the spec's rule: the new parameters have been applied, and `activation_time` is the TAI time that happened. HTTP 202 means a scheduled activation was accepted and has not run yet.
5. Read `activation.mode` on the response only as a snapshot. The spec says `mode` returns to null once the server has finished sending the PATCH response.

Source: [IS-05 Connection API v1.1](https://specs.amwa.tv/is-05/v1.1.1/APIs/ConnectionAPI.html).

## FAQ

### Does the spec name a port?
No. The sample base URL has a host and the path `/x-nmos/connection/v1.1`. The device advertises the real URL, and the registry exposes it through the Query API.

### What is the difference between 200 and 202?
A 200 on an immediate activation is returned only after the receiver has applied the parameters. A 202 means a scheduled activation was accepted and has not been acted on yet.

### Which array element is the backup stream?
For SMPTE 2022-7, element 0 is the primary leg and element 1 is the secondary. Otherwise the spec says the array has one element.
