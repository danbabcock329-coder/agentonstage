---
title: "Run a VERTEX playback over its script API"
slug: run-a-vertex-playback-over-its-script-api
category: "LED/Video"
tools: ["VERTEX", "TCP"]
difficulty: Intermediate
source_url: https://ioversal.com/ManualContent/api.html
labels: ["Commercial product"]
summary: "VERTEX's script server takes ASCII on TCP 50009 and UDP 50019, ended with a carriage return. Playback1.Play starts playback 1. Answers end with CR too."
---

## What it does

ioversal's VERTEX manual describes a script server on every system in the project. TCP is port 50009. UDP is port 50019. You connect to the IP of the system you want to control. The manual says the server accepts the script commands of the assembly you are running, and that each command has to end with a carriage return. VERTEX ends its answers with a carriage return as well. The page lists that as `\r`, CR, ASCII `0x0D`, or decimal 13, depending on the client.

`Playback1.Play` followed by CR starts Playback1. `Playback3.Pause` followed by CR pauses Playback3. `Script1` followed by CR runs Script 1. `ClipContainer1.Opacity.Value = 1` followed by CR sets that clip container's opacity. The manual's heading for a stop says "Stop Playback 3" and the command it prints under that heading is `Playback2.Stop`. Use the command text, and check the playback name in the project before you send a stop.

A read is the word `return`, then the property. `return Playback1.TimeCode.Value` is the manual's example for the playhead. The answer it prints is one JSON object and a carriage return:

```json
{"TimeSpan":"00:00:00","Days":0,"Hours":0,"Minutes":0,"Seconds":0,"Frames":0,"FPS":25.0,"TotalFrames":0}
```

`return ListItems.Playback` asks for the playback names. The example answer is `["Playback1","Playback2"]` and a carriage return.

The same page says a browser cannot open the TCP port, and it prints an HTTP form for a return: `http://` plus a host plus `/VertexScript/return_script1`. The host in that printed example is `192.168.178.666`.

Authentication is off until you turn it on. The Inspector for each system holds the username and password. When it is on, the server runs a script only after a valid line. The syntax is `Authenticate:username,password` and a carriage return, with no spaces. The manual's example is `Authenticate:Admin,1234`.

## How to set it up

1. Pick the VERTEX system you want and open TCP port 50009, or send UDP to port 50019. The manual says each system has its own script server.
2. If authentication is enabled on that system, send `Authenticate:` plus the username, a comma, and the password, then CR. The page says there must be no blank in that line. The example account is the manual's example, not a password for your show.
3. Start a playback with `Playback1.Play` and CR. Pause with `Playback3.Pause` and CR. Read the playhead with `return Playback1.TimeCode.Value` and CR, and wait for the JSON line.
4. List playback names with `return ListItems.Playback` and CR before you send a name you have not checked. The stop heading and the stop command on the manual page do not name the same playback.
5. For a browser, the page says TCP is not available and points at `/VertexScript/` plus the script name on HTTP. Treat the host printed on that line as the manual's example.

Source: [VERTEX Remote Script API](https://ioversal.com/ManualContent/api.html).

## FAQ

### Which port is the script server?
TCP 50009 and UDP 50019. The manual says every VERTEX system in the project has its own server, so the IP is the system you mean to control.

### What ends a command?
A carriage return. The page also says VERTEX terminates answers with a carriage return. The timecode example is a JSON object on that line.

### Does every connection need Authenticate?
Only when you have turned authentication on for that system's script server. The Inspector is where the username and password are set. The line is `Authenticate:username,password` with no spaces, then CR.
