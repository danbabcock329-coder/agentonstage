---
title: "Run an Atlona Velocity macro over TCP"
slug: run-an-atlona-velocity-macro-over-tcp
category: "Show Control"
tools: ["Atlona Velocity", "TCP"]
difficulty: Intermediate
source_url: https://ts.atlona.com/pdf/Velocity_API.pdf
labels: ["Commercial product"]
summary: "Atlona Velocity listens on TCP 23 once its API is enabled. Send MACRO LIST, then MACRO RUN and a carriage return. Wait 500 ms between commands."
---

## What it does

Atlona's Velocity API PDF, version 1 in its version table with the note "Initial release" and the date 10/18, is the text protocol for firing macros and video-wall presets from an external control system. The API is off until you enable it. The getting-started steps are Server Settings, Networks in the top navigation, API in the Networks menu, then the Enabled slider. The slider is green when the API is on. The port field is optional. The default port is 23. After that, Tools, then Restart Velocity in the Velocity tools box. The PDF says the system is available to a control system once Velocity has restarted.

Every command ends with a carriage return, written `{0D}`. The PDF requires 500 milliseconds between commands. Every feedback line ends with a carriage return and a line feed, `{0D}` then `{0A}`. Inside a feedback row, `{09}` is a tab between fields.

`MACRO LIST` followed by the carriage return returns every macro. Each row is a macro id, a tab, and a macro name, and the list ends with `END MACRO LIST`. The PDF's sample rows include names such as `Projector_On`, `Open_Room`, and `Wakey_Wakey`. `MACRO RUN` plus a macro id or a macro name runs that macro. The syntax table's parameter is `X`, range "Macro ID or Macro Name." The worked examples are `MACRO RUN Wakey_Wakey` and `MACRO RUN` plus the id `5ba28b2cac1a457380894f4e`, each ending in `{0D}`. Feedback echoes the command, then a line that starts with `END MACRO RUN` and the same id or name.

The macros section says an alias is what `MACRO LIST` shows, that the alias should contain no spaces, and that an underscore can stand in for a space. It also says each alias has to be unique in Velocity because the name is how the list tells macros apart. The id for a macro is under the colon icon next to the macro command, then View Id.

`VIDEOWALL LIST` returns video wall id, alias, room id, building id, and site id. `VIDEOWALL PRESETS LIST` returns an index, a preset name, and those same ids. The command table describes `VIDEOWALL RUN` as running the specified video wall preset. The syntax is `VIDEOWALL RUN X Y`, where `X` is the video wall id and `Y` is the index number. The PDF's example is `VIDEOWALL RUN 5baa3c94ac1a456e576aadb7 0`. The video-wall setup note says presets are indexed in the order they are created, starting at 0. Those ids and names are the PDF's examples, not ids on your server. Read `MACRO LIST` or `VIDEOWALL PRESETS LIST` on the Velocity you are talking to.

[Run a Crestron 4-Series room from an assistant](/use-cases/run-a-crestron-4-series-room-from-an-assistant) is another room-control API.

## How to set it up

1. In Velocity open Server Settings, Networks, API, and turn the Enabled slider green. Leave the port at 23 unless you set another one. Restart Velocity from Tools. The PDF says control is available after that restart.
2. Open a TCP session to that port. Send `MACRO LIST` and a carriage return (`0x0D`). Wait for `END MACRO LIST`. Rows are split by a tab (`0x09`).
3. Wait 500 ms, which is the delay the PDF requires between commands. Send `MACRO RUN` plus the macro name or the macro id from that list, then a carriage return. The name form in the PDF is `MACRO RUN Wakey_Wakey`. Use a name that exists in your list. Aliases in the PDF's setup steps have no spaces.
4. Read the feedback. A finished run is a line that starts with `END MACRO RUN` and repeats the id or name you sent. Feedback ends with carriage return plus line feed.
5. For a video wall, send `VIDEOWALL PRESETS LIST`, note the wall id and the index, wait 500 ms, and send `VIDEOWALL RUN` plus that id, a space, and the index. The setup note says the first preset created is index 0.

Source: [Velocity API](https://ts.atlona.com/pdf/Velocity_API.pdf).

## FAQ

### What has to be on before port 23 answers?
The PDF says the API is enabled in Server Settings, Networks, API, and that Velocity is restarted from Tools afterward. The default port is 23. You can set a different port in that same screen.

### How does a command end?
With one carriage return, byte `0x0D`. Feedback ends with carriage return and line feed. The PDF says to wait 500 ms before the next command.

### Is the macro name the same as the id?
No. `MACRO RUN` accepts either. `MACRO LIST` prints the id, a tab, then the name. The setup section says the alias should be unique and should not contain spaces.
