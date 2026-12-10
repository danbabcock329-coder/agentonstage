---
title: "Test show protocols with Signal Lab from an assistant"
slug: test-show-protocols-with-signal-lab-from-an-assistant
category: "Show Control"
tools: ["Signal Lab", "OSC", "MCP"]
difficulty: Intermediate
source_url: https://github.com/ProAnima/SignalLab
summary: "Signal Lab's signallab mcp command lets an assistant send one OSC, UDP, HTTP, WebSocket or MQTT message, listen on a port, and run a checked experiment. The bundled templates point at 127.0.0.1."
---

## What it does

Signal Lab is an MIT-licensed desktop app for Windows and Linux, plus a server you open in a browser, including a Docker image. The README says it is for bringing up shows, installations and networked devices before the rest of the system exists. One window holds an OSC sender and monitor, a UDP/TCP terminal, HTTP and WebSocket clients, an MQTT 3.1.1 client and broker, mock servers, a network impairment relay, a load tester and a CI test runner.

`signallab mcp` is a stdio MCP server. The [assistants page](https://proanima.github.io/SignalLab/automation/mcp.html) says the client starts it. The assistant can write an experiment, check it, run it, and read why a step failed. It can send one OSC message, UDP datagram, HTTP request, WebSocket message or MQTT publish, and listen on a UDP port. It can fire a signal from the library and start an emulator: an HTTP API, an OSC, UDP or TCP device, or an MQTT broker. Those actions use the same engine commands as the app, so a run the assistant makes is the run the app would make.

Tools that only read are marked read-only. Tools that send, listen or start something are marked so a client can ask first. The page says none is marked destructive. `send_osc` takes `target` as `host:port`, plus `address` and `args`. Whole numbers become int32, or int64 past that range. Other numbers become float32.

The same page says sends, runs and emulators put real traffic on the network, and the bundled templates point at `127.0.0.1`. The README says Storm, Scanner and Broadcast send real traffic to real hosts. Every default unicast target is on loopback. Broadcast, multicast and sweep modes start on the local segment (`255.255.255.255`, `239.1.1.1`, `192.168.1.0/24`). The engine limits a sweep to 1024 hosts and a beacon to 50,000 packets a second. The README calls those guard rails, not permission.

[Send and receive arbitrary OSC from Companion buttons](/use-cases/send-and-receive-arbitrary-osc-from-companion-buttons) is a button that sends an address you type. This page is the lab: one message, a listen, or a whole experiment with a report.

## How to set it up

1. Install the desktop app from the [latest release](https://github.com/ProAnima/SignalLab/releases/latest). Windows builds are `Signal.Lab_<version>_x64-setup.exe` or the `.msi`. The README says the installers are not code-signed, so SmartScreen may ask you to choose More info, then Run anyway. Linux builds are `.deb`, `.rpm` or `.AppImage`. `signallab` is on `PATH` after the Windows installers, the `.deb` and the `.rpm`. It is not in the AppImage.
2. Print the client entry. `signallab mcp --print-config claude-code` prints a `claude mcp add` line. `cursor` prints the `mcpServers` entry for `mcp.json`. The assistants page's Claude Code example is `claude mcp add signallab -- "C:\Program Files\Signal Lab\signallab.exe" mcp`.
3. The client starts `signallab mcp` over stdin and stdout. The page says you do not run that command by hand. For a lab server, add `--server URL`. The printed configuration then includes the URL and a placeholder for the token.
4. Tell the assistant which devices it may talk to. Runs keep their reports in the app's data folder, `Documents/SignalLab`, unless you pass `--data-dir`. `--data-dir` is not used together with `--server`.

Source: [ProAnima/SignalLab](https://github.com/ProAnima/SignalLab). MCP: [Assistants](https://proanima.github.io/SignalLab/automation/mcp.html).

## FAQ

### Does the assistant only send OSC?
The MCP page also names `send_udp`, `send_http`, `send_mqtt`, `send_ws` and `listen`. The README's protocol list is OSC, UDP, TCP, HTTP, WebSocket and MQTT 3.1.1.

### Will a failed experiment look like a crashed tool?
The MCP page says a run that fails is a normal answer. The steps say why. It is not a failed tool call.
