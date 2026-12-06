---
title: "Set Pixilab Blocks properties over TCP"
slug: set-pixilab-blocks-properties-over-tcp
category: "Show Control"
tools: ["Pixilab Blocks", "TCP"]
difficulty: Intermediate
labels: ["Commercial product"]
source_url: https://pixilab.se/docs/blocks/api/tcp
summary: "Pixilab Blocks TCPProtocol listens on port 3041. One JSON line sets a property path, 4096 characters max. With no config file, every property can be set."
---

## What it does

Pixilab's raw TCP socket API is a user script named TCPProtocol. The wiki says you install and configure that script on the Blocks server before anything else will answer. It is not a built-in listener. Once it is running, the page says you connect to port 3041. The printed try-it line is `telnet 10.1.0.10 3041`, and the page says to replace that address with the Blocks server.

Commands are JSON, one string, with a newline only at the end. Do not put newlines inside the JSON. The page says the maximum length of that string is 4096 characters, and you split a longer change across more lines. A set is `{"type":"set","path":"Artnet.aurora.Red.value","value":0.2}`. Paths are the same property paths Blocks uses in a button binding. `add` adds to the current value, and the page says a negative value subtracts. `subscribe` reports later changes. `unsubscribe` ends that. Several commands go in one JSON array, still as a single line. The page's example subscribes to `Artnet.aurora.Red.value` and `Artnet.aurora.Green.value` together.

There is no login on the socket. The page says a plain TCP connection provides no security, so a white-list or black-list belongs in `script/files/TCPProtocol.json`. That file limits which properties may be set. The page says it does not currently limit which properties can be subscribed to. If the file is missing, the protocol can set every property, and the server log says so. [Bridge DMX, Art-Net and sACN with OLA](/use-cases/bridge-dmx-art-net-and-sacn-with-open-lighting-architecture) is a different Art-Net path. The Blocks example above is a property inside a Blocks project, not an Art-Net packet you send yourself.

## How to set it up

1. Install the TCPProtocol user script on the Blocks server and configure it the way the wiki describes. The page says the port 3041 listener is that script, not a stock Blocks service.
2. From the show network, open TCP to the server on port 3041. The manual's telnet example uses `10.1.0.10`. Use the server's address.
3. Send one line, the set example, at a property you can see change, such as the Art-Net color path in the manual if that block exists in the project. End the line with a newline and put none inside the JSON.
4. Add `script/files/TCPProtocol.json` before the socket is reachable from anything but the cue machine. The page says that without this file every property can be set. The list does not restrict subscribe.
5. Keep each line at or under 4096 characters. The page says to split a larger batch into more lines. An array of subscribe objects is still one line.

Source: [Pixilab Blocks raw TCP socket API](https://pixilab.se/docs/blocks/api/tcp).

## FAQ

### What port does the script use?
The wiki says port 3041, after TCPProtocol is installed and configured. The `10.1.0.10` address in the telnet line is the page's example, not a factory default you should assume.

### What does add do with a negative number?
The page says `add` adds to the property, and a negative value subtracts. `set` writes the value you pass.

### What if TCPProtocol.json is missing?
The page says the protocol then provides access to all properties, and a log message says so. The allow or deny list, when present, limits set. It does not currently limit subscribe.
