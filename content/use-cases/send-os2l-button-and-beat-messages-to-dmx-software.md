---
title: "Send OS2L button and beat messages to DMX software"
slug: send-os2l-button-and-beat-messages-to-dmx-software
category: "Lighting"
tools: ["OS2L", "TCP"]
difficulty: Intermediate
source_url: https://os2l.org/
summary: "OS2L sends short JSON over TCP. The DMX app advertises _os2l._tcp and chooses the port. A held button is evt btn, the button name, and state on."
---

## What it does

OS2L, Open Sound to Light, is the protocol published at os2l.org for connecting audio software to DMX software. The page gives it two jobs: the DMX software can read the speed and phase of the music, and the person running audio can change lights from that software or from the audio hardware.

The transport is TCP/IP on the local network, or the loopback address when both programs are on one computer. The DMX software is the provider. It registers the DNS-SD service `_os2l._tcp` and listens on a port of its choice. The audio software discovers that service and connects to the TCP address DNS-SD returns. The page does not name a fixed port.

Once connected, the audio side sends short JSON. A button message uses `evt` `btn`, a `name`, an optional `page`, and `state` `on` or `off`. The page's example is `{"evt":"btn","name":"blackout","state":"on"}`. An empty page means the master page. `*` means every page. `-` means the page on screen. A command message uses `evt` `cmd`, an integer `id`, and `param` from 0 to 100 percent. The example is `{"evt":"cmd","id":42,"param":100.0}`. The page says `btn` is for someone who can read the button name on the DMX screen, and `cmd` is the mapped trigger, in the same role as MIDI. Feedback travels the other way, from the DMX software to the audio software, so a latching button can light up. Its `evt` is `feedback`, and the example is `{"evt":"feedback","name":"program1","state":"on"}`.

After the connection is up, the audio software sends a beat on every beat position, including when that beat is not audible. `change` is true when the phase or the bpm changed since the previous beat message. `pos` is the beat number. The page says `pos` modulo 4 is 0 on a 4:4 bar line, and `pos` modulo 16 is 0 on a 16-beat phrase line. `bpm` is a double. `strength` is optional, a percentage against the strongest beat in the song. The example is `{"evt":"beat","change":false,"pos":42,"bpm":120.0}`.

[Drive VirtualDJ decks over OSC](/use-cases/drive-virtualdj-decks-over-osc) is VirtualDJ's OSC path. That entry leaves lighting to the separate `os2l` option in the VirtualDJ options list.

## How to set it up

1. Start the DMX software so it registers `_os2l._tcp` and opens its listener. Read the port it chose. The spec leaves that number to the provider.
2. Let the audio software take the address DNS-SD returns. On one computer, the page also allows the loopback address. Connect TCP to that host and port.
3. For a button whose name is printed in the DMX software, send the `btn` shape with that name. `state` is `on` while the button is held and `off` when it is released. Leave `page` empty to hit the master page.
4. For a control you mapped inside the DMX software, send `cmd` with that integer id and a `param` from 0 to 100. The page's example id is 42 with `param` 100.0.
5. Treat beat messages as the clock, including the beats the page says are sent when nothing audible marks them. A name in a `btn` message activates any button that carries that name. Confirm the name on the DMX screen before a show.

Source: [OS2L](https://os2l.org/).

## FAQ

### Does OS2L have a standard port?
The spec does not print one. The DMX software listens on a port it chooses and advertises the service as `_os2l._tcp`. The audio software uses the TCP address DNS-SD returns.

### Which direction is a feedback message?
`btn`, `cmd`, and `beat` go from the audio software to the DMX software. `feedback` goes back the other way, so the audio side can light or clear a button. The page's example name for that reply is `program1`.
