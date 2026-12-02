---
title: "Cue a Fanous layer and fire a cue over OSC"
slug: cue-a-fanous-layer-and-fire-a-cue-over-osc
category: "LED/Video"
tools: ["Fanous", "OSC"]
difficulty: Intermediate
source_url: https://github.com/Timdebruijn/fanous/blob/main/docs/user/reference/osc.md
labels: ["Experimental"]
summary: "Fanous listens for OSC on UDP and TCP port 8000. /fanous/cue/go fires the next cue. A layer intensity float is 0 to 1. OSC itself carries no login."
---

## What it does

Fanous is an open-source media server for Apple Silicon Macs. Its OSC reference says the listener is on port 8000, both UDP and TCP, on every interface, and that the port is not configurable. TCP uses SLIP framing and OSC 1.1. Port 8001 is reserved and unused. Starting with `--no-network` turns the listener and the feedback off. If 8000 is already taken, the reference says the engine logs that UDP failed and tries again, and that it listens again by itself within 5 seconds of the port or the network coming free.

Addresses are matched literally. There are no wildcards. An unreadable packet, an unknown address, a wrong argument type, or an unknown key is dropped with no reply and no log line. A refused command is logged and not answered. The reference says to leave about 50 ms between messages sent back to back from one socket.

OSC carries no login. Parameter messages bypass the UI roles. The commands below run with a fixed role. A float or double on a parameter is 0 to 1 of that parameter's raw range. An int is the raw value. `T` is the maximum and `F` is 0. Out-of-range values are clamped. Only the first argument counts. `{n}` on a layer is 1 through the project's layer count, 32 at most. Other numbers are ignored.

`/fanous/layer/1/intensity` sets layer 1 intensity. The same shape takes the other layer keys the reference lists, including `playMode`, `speed`, `positionX`, `scaleX`, and `brightness`. `/fanous/layer/1/media` takes two arguments, folder and file. `/fanous/layer/1/retrigger` restarts that layer's media. `/fanous/cue/go` fires the next cue and is refused while the last cue is already current. `/fanous/cue/back` fires the previous cue. `/fanous/cue/goto` takes one number and is refused when no cue has it. `/fanous/cue/3/go` fires cue 3. Those cue commands run as the operator role, and the reference says operator commands still work while the show is locked.

`/fanous/get` with no path answers a short summary, including `/fanous/cue/current`, `/fanous/show/mode`, and `/fanous/engine/fps`. `/fanous/cue/current` is a float, and −1 means no cue is current. Nothing that names a file or a folder on the Mac can be set or read over OSC.

The README calls the build a 1.0.0 release candidate and says it has not yet been tested with a real console for GDTF import and CITP thumbnails. Rehearse before you put it on a show.

## How to set it up

1. Run Fanous on the Mac without `--no-network`. The OSC reference says the listener is then on UDP and TCP port 8000 on every interface.
2. Send `/fanous/get` and read `/fanous/cue/current` and `/fanous/engine/version` in the reply. The reference says answers go back to the address and port the question came from, and over TCP they stay on that connection.
3. Set a layer with `/fanous/layer/1/intensity` and a float from 0 to 1. The project's Who controls setting decides whether that OSC value is what the layer shows.
4. Fire the next cue with `/fanous/cue/go`. Go to a numbered cue with `/fanous/cue/goto` and that number, or with `/fanous/cue/3/go` for cue 3. The reference says `/fanous/cue/go` is refused while the last cue is current.
5. Leave about 50 ms between messages from the same socket. For about the first second after a start, the reference says cue, show, timecode, and project commands are held and then run once the engine can take them.

Source: [Fanous OSC reference](https://github.com/Timdebruijn/fanous/blob/main/docs/user/reference/osc.md) and the [project README](https://github.com/Timdebruijn/fanous).

## FAQ

### Does OSC need a password?
The reference says OSC itself carries no login, and that parameter messages bypass the UI roles. The web UI is a separate path.

### What comes back from an unknown address?
Nothing. The reference says an unknown address, a wrong argument type, or an unknown key is dropped without a reply or a log line. A refused command, such as a go while the last cue is current, is logged and not answered.

### Is the port configurable?
No. The transport table says port 8000 for UDP and TCP, not configurable, and that port 8001 is reserved and unused. `--no-network` is the switch that turns the listener off.
