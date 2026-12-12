---
title: "Move Calrec Summa faders over CSCP"
slug: move-calrec-summa-faders-over-cscp
category: "Audio"
tools: ["Calrec Summa", "CSCP", "TCP"]
difficulty: Intermediate
source_url: https://calrec.com/wp-content/themes/calrec/pdf/Summa%20Installation%20Manual%20(926-192%20Iss10%20Lo).pdf
labels: ["Commercial product"]
summary: "Summa CSCP uses TCP port 49200. Version 1.0 moves 192 path faders and reads labels, cut, and PFL. Show memories do not store that setting."
---

## What it does

Calrec's Summa installation manual, issue 10 of document 926-192, describes the Calrec Serial Control Protocol as the remote a video switcher or a production-automation system uses on the console. The connection carries serial data over TCP/IP. The default TCP socket port is 49200. Both ends have to use the same port. The manual says to discuss the install with a Calrec representative before delivery, and that a Calrec approved engineer should configure and test it.

A third party with that connection can reach 192 path faders. Counting starts at the lowest numbered fader, usually 1, on layer 1, continues through that layer, then the same numbers on the next layer, and stops at 192.

CSCP V1.0 is fader position, path and port labels, Cut/On, PFL, Main output level and Main PFL, and the console name or ID. Those are control plus read-back, except the labels and the console name, which are read-back only. V2.0 adds routing of those faders to the first 20 auxiliary buses, which the manual says is all 16 on Summa, the levels of those aux buses, and a read of the path type on each fader. V2.1 adds routing to the Main buses, and Left to Both and Right to Both on stereo paths. The manual says a controller that sees a command it does not understand should ignore it, and that Calrec does not guarantee the other vendor will. Every CSCP version is available on Summa.

The plug is an RJ45 labelled Ethernet 1, 2, or 3 on the front of the primary control processor. That is not the Hydra2 master-router port used for H2O, SW-P-08, or Ember. If the sockets are labelled MAC 3, 4, and 5, the manual says to use a front USB port and the D-Link USB-to-Ethernet adapter supplied with the desk. A second console needs its own connection. A controller that supports a redundant secondary path lands on the primary and secondary cards, directly or through a switch. MAC-labelled processors that share a network need a layer-3 switch so the cards do not collide.

Default card addresses in the manual are written as `xxx.yyy.1.0` for the primary and `xxx.yyy.2.0` for the secondary. `xxx.yyy` is unique to that Summa or standalone router core and is read from the Program Updater GUI. A corporate LAN has to put the USB adapter's address in that LAN's range. Once it is commissioned, CSCP is enabled or disabled from the touch screen. The manual says those settings are not part of the show or user memory, so loading another show does not change them.

The systems the same section names as already driving Calrec consoles on air are Ross OverDrive and Ross switchers, Sony ELC, Snell Kahuna, Mosart, and Grass Valley Ignite. A controller that only speaks RS232 or RS422 needs a serial-to-TCP converter. Calrec names the dual-PSU Perle IOLAN SCS8 for that job. The CSCP section lists the controls and the port. It does not print the message bytes.

[Set Fairlight Live channel levels over Ember+](/use-cases/set-fairlight-live-channel-levels-over-ember-plus) is a different broadcast console and a different protocol. This page is Summa's CSCP socket on port 49200.

## How to set it up

1. Ask Calrec, or a Calrec approved engineer, to commission CSCP before you point an automation system at the desk. Tell them the third-party controller, whether you need the secondary card, and whether the path crosses a corporate LAN.
2. Plug the controller into Ethernet 1, 2, or 3 on the primary control processor. If those sockets are labelled MAC 3, 4, and 5, use the supplied D-Link adapter in a front USB port. Read the card address from the Program Updater GUI rather than guessing the `xxx.yyy` prefix.
3. Set the controller to TCP port 49200 unless both sides were given a different socket. Enable CSCP on the Summa touch screen. Loading a show memory does not turn it off and does not turn it on.
4. Match the CSCP version to the controls you need. V1.0 is faders, labels, cut, PFL, and the Main bus. Aux routing and aux levels are V2.0, and on Summa that aux range is 16. Main routing and Left to Both / Right to Both are V2.1. The message bytes are not in this section of the manual.

Source: [Summa Installation Manual, 926-192 issue 10](https://calrec.com/wp-content/themes/calrec/pdf/Summa%20Installation%20Manual%20(926-192%20Iss10%20Lo).pdf), section "Remote control – Calrec Serial Control Protocol".

## FAQ

### Does a show recall clear CSCP?
The manual says no. CSCP enable and its settings are outside show memory and user memory. They stay as commissioned until someone changes them on the touch screen.

### Where is the command list?
This section names the fader, routing, cut, PFL, and bus controls for V1.0, V2.0, and V2.1, the TCP port, and the processor port to use. It does not print message bytes. The version you enable has to be one the other controller already speaks.
