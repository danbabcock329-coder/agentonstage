---
title: "Select a Barco Pulse input over JSON-RPC"
slug: select-a-barco-pulse-input-over-json-rpc
category: "LED/Video"
tools: ["Barco Pulse", "JSON-RPC"]
difficulty: Intermediate
source_url: https://www.barco.com/manuals/R5916611/din3lcplb2ab.html
labels: ["Commercial product"]
summary: "Barco's F80 Pulse guide selects an input with property.set on image.window.main.source. TCP 9090 was the JSON-RPC default; Pulse 2.10 uses TLS port 9091."
---

## What it does

Barco's current Pulse Prospector user guide, manual R5916611, describes the JSON-RPC port on the projector. The Network connections page says that up until July 2025, TCP on port 9090 was the default way to reach the JSON-RPC API, and that from Pulse 2.10 the default port is 9091, which uses TLS. From Pulse 2.7 an administrator can enable or disable port 9090. The page says that if you want a secure setup, enabling port 9090 is not advised, because the unsecured protocol can expose credentials on the network. The same manual's API configuration topic says those setup calls use a TLS connection on port 9091 and need administrator or service rights. One of its examples turns the raw port on:

```json
{"jsonrpc":"2.0","id":17,"method":"property.set","params":{"property":"protocols.jsonrpc.port-raw.enable","value":true}}
```

The show commands below are from an older Barco document, the F80 "RS232 and Network Command Catalog", Pulse API Reference Guide version 1.7, dated 2019-02-20. That guide says the facade is JSON-RPC 2.0 over TCP, on port 9090, or over RS-232 at 19200 baud, 8 data bits, no parity, 1 stop bit, no flow control. It says normal end-user access can skip authentication. A higher access level sends `authenticate` with a `code`. The guide's example code is `98765`, and the example result is `true`. Its service table marks `id` as optional.

The F80 quick start selects an input with `property.set` on `image.window.main.source`. The value `"DisplayPort 1"` selects that input. The value `"HDMI"` selects HDMI. Power on is `system.poweron`. Power off is `system.poweroff`. The programmers guide says `system.poweron` needs no arguments, a `result` of null is not an error, and the call does nothing if the projector is already on or is changing state. It says to read `system.state` first and to power on from `standby` or `ready`. The states it names include `"on"`, `"standby"`, `"ready"`, and `"deconditioning"`.

`image.source.list` returns the source names. The F80 example result lists `"DVI 1"`, `"DVI 2"`, `"DisplayPort 1"`, `"DisplayPort 2"`, `"Dual DVI"`, `"Dual DisplayPort"`, `"Dual Head DVI"`, `"Dual Head DisplayPort"`, `"HDBaseT"`, `"HDMI"`, and `"SDI"`. The guide says that list varies by projector model. `property.get` on `image.window.main.source` returns the active name. The properties section says to wait for a `property.set` confirmation before setting the same property again.

The F80 guide does not say these property names are unchanged on Pulse 2.10. Read `image.source.list` on the projector you have, and use the port that firmware's security page actually has open.

## How to set it up

1. Read the projector's Pulse version before you pick a port. On Pulse 2.10 and later, R5916611 says the default JSON-RPC port is TLS 9091. Port 9090 is the unsecured port an administrator enables. The F80 1.7 guide documents TCP 9090.
2. For a normal end-user session, the F80 guide says authentication can be skipped. A higher level sends `authenticate` with a `code`. Treat `98765` as the guide's example, not as a password printed for your unit.
3. Ask for the source names with `image.source.list`. Set one with `property.set` on `image.window.main.source`. The quick start's HDMI request uses the value `"HDMI"`.
4. Wait for that `property.set` to return before you send it again. The guide says repeating it without a confirmation can flood the server.
5. Power on with `system.poweron` only after `system.state` is `standby` or `ready`. The programmers guide says a null result is not an error, and that the call does nothing when the projector is already on or in transition.

Source: [Pulse network connections, R5916611](https://www.barco.com/manuals/R5916611/din3lcplb2ab.html), [configuring the device with the API](https://www.barco.com/manuals/R5916611/nb2j4e5calv8.html), and the F80 [Pulse API Reference Guide 1.7](https://www.fullcompass.com/common/files/43626-F80SeriesReferenceGuide.pdf) (Barco end-user reference, 2019-02-20).

## FAQ

### Which port is open on a current Pulse projector?
R5916611 says that until July 2025 the default was TCP 9090, and that Pulse 2.10 and later use TLS port 9091. Port 9090 stays available when an administrator enables unsecured API access. The page advises leaving it off on a secure setup.

### Does a null result from system.poweron mean the call failed?
The F80 programmers guide says null is not an error. The method does not return a result. An error response would contain an `error` member. The call also does nothing if the projector is already on or is between states.

### Are the F80 source names the list on every Pulse model?
The F80 guide says the `image.source.list` result varies by projector model. Read the list from the unit, then send one of those names as the `property.set` value.
