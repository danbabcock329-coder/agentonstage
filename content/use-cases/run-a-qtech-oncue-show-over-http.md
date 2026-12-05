---
title: "Run a Qtech OnCue show over HTTP"
slug: run-a-qtech-oncue-show-over-http
category: "Show Control"
tools: ["Qtech OnCue", "HTTP", "OSC"]
difficulty: Intermediate
labels: ["Commercial product"]
source_url: https://qtechoncue.com/manual/
summary: "OnCue's HTTP API on port 8080 answers JSON for GO, named cues, and panic. OSC on UDP 8000 maps the same paths. A show PIN is required off the show PC."
---

## What it does

Qtech OnCue's manual puts the operator console at `http://<show-pc>:8080/`. The same port serves an HTTP API. `GET` or `POST` to `http://<show-pc>:8080/api/<path>` returns JSON: `{"ok":true, …}` or `{"ok":false,"error":"…"}`. The manual's example error is that there is no cue 12. `GET /api` with no further path returns the app, the version, the show name, whether this PC is a backup, and every action that edition exposes, with a description. The route reference says that list is what the app publishes, and the manual prints 209 routes for the full set.

`go` fires the next cue. On an animated slide, the manual says that is the next animation first. `go/skip` skips animations left on the slide. `back` steps back one cue. `panic` stops everything. `ftb` fades to black and back. `cue/<n>` jumps to cue n and goes. `cue/name/<name>` does that by name. The manual says numbers are the numbers in the list, so moving cues changes them, and `cue/name/` is the path that keeps hitting the same cue. `next/<n>` only moves the NEXT pointer. `/api/state` is the read of what is happening now. `/api/cues` lists cues. `/api/events` is a server-sent stream.

If the show has a PIN, calls from other computers add `?pin=` or an `X-Pin` header. The manual says calls from the show PC itself never need the PIN. The Companion window's switch, Allow control over HTTP, turns the API off. That is `"httpApi": false` in the settings file.

OSC is the same action list, not a second dictionary. The manual's OSC in section, marked 1.0.80, says to turn it on under the lighting desk: Setup, DMX & settings, OSC in. The UDP port defaults to 8000. The reply port for feedback defaults to 9000. `/oncue/` plus an action runs that HTTP path, and OSC arguments are added to the path. The printed examples are `/oncue/go`, `/oncue/cue/12/go`, and `/oncue/lx/bpm 128`. A float from 0 to 1 on a path that ends in `level` is treated as 0 to 100 percent.

Editions do not all answer the same paths. The manual says a command for a part the edition does not include is refused, and the Timer edition's reply names the full Qtech OnCue. `GET /api` lists only that edition's actions. The Lite notes say MIDI and OSC in are outside Lite.

## How to set it up

1. Start the OnCue show on the show PC. Read the Join chip for the address. The settings reference says `port` defaults to 8080, and if that port is taken the next free port is used, up to 10 tries.
2. On the show PC, open `http://127.0.0.1:8080/api` and confirm the edition and the action list. Then `GET /api/state` before you send a cue.
3. Fire a rehearsal cue with `GET /api/go` or `GET /api/cue/name/` plus the cue name. Use `cue/name/` when the list may be reordered.
4. From another computer, add the show PIN as `?pin=` or `X-Pin`. Leave "Allow control over HTTP" on. The troubleshooting table says Windows Firewall needs the OnCue rules for TCP 8080–8089.
5. For OSC, enable OSC in under Setup, DMX & settings. Send `/oncue/go` to UDP 8000 unless you changed that port. Do not expect OSC in on OnCue Lite. The manual lists it as outside Lite.

Source: [Qtech OnCue manual](https://qtechoncue.com/manual/).

## FAQ

### Does the show PC need the PIN?
The manual says calls from the show PC itself never need it. Calls from other computers do, when the show has a PIN.

### What does panic do?
`panic`, and `/oncue/panic`, is the manual's "stop everything" action. Try it on a rehearsal file before you map it to a button.

### Why did a path return an edition error?
`GET /api` lists the actions for the edition that is running. The manual says a Timer-edition command for another part answers that it needs the full Qtech OnCue.
