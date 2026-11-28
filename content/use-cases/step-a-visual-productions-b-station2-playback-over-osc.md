---
title: "Step a Visual Productions B-Station2 playback over OSC"
slug: step-a-visual-productions-b-station2-playback-over-osc
category: "Lighting"
tools: ["Visual Productions B-Station2", "OSC", "HTTP"]
difficulty: Intermediate
source_url: https://api.visualproductions.nl/api/download/633af468812af574aa0758fc
labels: ["Commercial product"]
summary: "B-Station2 takes OSC on the Settings port. /core/pb/1/go+ steps playback 1. TCP and UDP default to 7000. An HTTP GET for the same go uses port 80."
---

## What it does

The B-Station2 manual's revision history ends at revision 5, dated 5 July 2023. The copyright line on the copy that loaded is ©2026 Visual Productions BV. Appendix D says the unit is pre-programmed so OSC, TCP, UDP, and HTTP can reach its playbacks, and that you can still build a separate OSC, TCP, or UDP implementation on the Show Control page. The API prefix in the addresses below is `core` unless you change it. The Settings chapter says that prefix defaults to `core`, and that a unique label matters when several Visual Productions units share a broadcast.

OSC does not have a port number printed as a factory default. Section 11.7 says equipment sending OSC has to use the number in the Port field. That is the port the B-Station2 listens on. Outgoing OSC goes to up to four Out IP fields, written as `ip address:port`. The manual's example is `192.168.1.11:9000`. An unused field can be `0.0.0.0:0`. A broadcast such as `192.168.1.255` is allowed. The Forward checkbox copies every incoming OSC message out to those addresses. TCP and UDP are separate. Section 11.8 says both of those listening ports default to 7000. The HTTP section says you can send HTTP GET requests to port 80.

The playback table uses playback 1 and says the `1` can be any number from 1 to 6. `/core/pb/1/go+` jumps to the next cue in playback 1. `/core/pb/1/go-` jumps to the previous cue. `/core/pb/1/jump` takes an integer and jumps to a specific cue. `/core/pb/1/release` releases that playback. `/core/pb/1/intensity` takes a float. `/core/pb/release` releases all of them. `/core/pb/intensity` takes a float and sets the master intensity. `/core/pb/blackout` takes a bool. `/core/pb/solo` takes an integer and starts a solo playback. The appendix marks `/core/pb/1/go+` with a footnote: this command does not work when the parameter is off or a 0 value.

The same appendix adds button and LED addresses that are not playback cues. `/core/bu/1` takes a bool and sets that button's state. `/core/ld/1` is listed twice, once for a float LED intensity and once for a colour. The TCP and UDP form of a red LED 3 is the ASCII string `core-ld-3=#ff0000`. `core-ld=#0000ff` sets every LED to blue. `/core/hello`, or the string `core-hello`, is answered with the same hello. The manual says that hello is the poll for the unit being online at the IP address and port you expect.

The HTTP path column for go forward is `/ajax/pbXX/go+`, and the printed example is `http://192.168.1.10/ajax/pb01/go+`. Playback numbers in those paths are two digits, `01` through `06`. Intensity is `/ajax/pb01/int=0.55`, range 0.0 to 1.0. One-playback release is `/ajax/pb01/rel`. Two rows do not match their own examples: the go-back path is `/ajax/pbXX/go-` while the example cell ends in `/ajax/pb01/go`, and the jump path is `/ajax/pbXX/jmp` while the example is `/ajax/pb01/jump=9` with a range of 1 to 32. Release-all is path `/ajax/pb/rel` and example `http://192.168.1.10/ajax/rel`. Blackout is `http://192.168.1.10/ajax/pb/bo=true`. An LED colour example is `http://192.168.1.10/ajax/ld1=#ff0000`. Omitting the index, `http://192.168.1.10/ajax/ld=0.5`, sets every LED.

The TCP and UDP form of go is `core-pb-1-go+`. Feedback of button state, playback intensity, rate, master intensity, active, current cue, and action-list enable goes back to the last four OSC clients and the last four UDP clients. A power cycle clears that client list. `/core/goodbye` or `core-goodbye` removes the sender. The manual warns that two Visual Productions units can loop if each treats the other's feedback as a new command, which is why the API prefix can be relabeled.

Chapter 5 says the factory network mode is DHCP. Holding the reset button for 3 seconds sets the static address to `192.168.1.10` and the subnet mask to `255.255.255.0`, flashes the white LED, and the same paragraph says no other settings are changed. The password paragraph says a long press of that button disables password protection and also returns the static IP to the factory default.

[Step a Visual Productions CueCore2 playback over OSC](/use-cases/step-a-visual-productions-cuecore2-playback-over-osc) is a different product. Its playback addresses use the same `/core/pb/1/go+` shape. This manual is the one that adds the button and LED strings.

## How to set it up

1. Reach the B-Station2 on the address you already set, or hold reset for 3 seconds and use `192.168.1.10` if you want the static default in chapter 5. Open Settings and read the OSC Port field. Leave the API prefix at `core` unless this network has more than one Visual Productions unit.
2. Send OSC to that port. To step playback 1, send `/core/pb/1/go+` with a parameter that is not off and not 0. The appendix says a 0 value does not run that command. Jump with `/core/pb/1/jump` and an integer.
3. Or send HTTP GET to port 80. The manual's go example is `http://192.168.1.10/ajax/pb01/go+`. Set that playback's intensity with `http://192.168.1.10/ajax/pb01/int=0.55`. For go-back and jump, follow the path column (`/ajax/pbXX/go-` and `/ajax/pbXX/jmp`) when it disagrees with the example cell.
4. For a TCP or UDP sender, use port 7000 unless Settings shows another number, and send the text `core-pb-1-go+`. Set LED 3 to red with `core-ld-3=#ff0000`. Poll with `core-hello` and expect the same text back.
5. If password protection is on, the Settings chapter says changes are blocked until you disable it in the web interface or with the long-press reset. That long press also restores the factory static address.

Source: [B-Station2 manual](https://api.visualproductions.nl/api/download/633af468812af574aa0758fc).

## FAQ

### Is the OSC port 7000?
Not from this manual. Section 11.7 says the OSC listen port is whatever is in the Port field. Section 11.8 says the TCP and UDP ports both default to 7000. HTTP GET uses port 80. Read the three fields before you pick a socket.

### Why did go+ get ignored?
The appendix footnote on `/core/pb/1/go+` says the command does not work when the parameter is off or a 0 value. Send a parameter other than 0. Playback numbers in that OSC table run from 1 to 6.

### Do the HTTP examples always match the path column?
No. Go forward, one-playback release, and intensity agree. Go-back, jump, and release-all print a different token in the example cell than in the path column. Use the path column for those three.
