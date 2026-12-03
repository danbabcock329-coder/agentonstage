---
title: "Route a Just Add Power matrix over JPSW"
slug: route-a-just-add-power-matrix-over-jpsw
category: "LED/Video"
tools: ["Just Add Power", "TCP"]
difficulty: Intermediate
source_url: https://support.justaddpower.com/kb/article/434-how-to-switch-sources-using-jpsw-api-for-established-standardized-systems/
labels: ["Commercial product"]
summary: "JPSW switches an AMP Standardized matrix on TCP port 23. jpsw -r 2 -t 1 routes encoder 1 to decoder 2. Commands are case-sensitive. all needs v1.6.1."
---

## What it does

Just Add Power's support article "How to Switch Sources using JPSW API for Established Standardized Systems," last updated June 30, 2026, is the text protocol for source routing on an AMP Standardized system. Commands go to any Just Add Power device. The article says that once a control system is connected to one device, it can manage every source and display in the system. JPSW is enabled by default on those systems and cannot be disabled.

The session is TCP/IP or Telnet on port 23. The article's connection example is Decoder 1 at `172.27.1.1:23`. Every JPSW command is case-sensitive. The article also says a static route has to be configured on the network, typically on the router, and it points to another article when the on-site router cannot do that.

A take is `jpsw -r` plus a decoder range and `-t` plus one encoder number. The two flags can be written in either order. `-r 2 -t 1` and `-t 1 -r 2` are the article's pair for the same route. A single decoder is a number, such as `2`. A non-sequential list uses commas, such as `1,3,5`. A sequential range uses a hyphen, such as `6-9`. `all` switches every decoder, and the article says that word arrived in JPSW v1.6.1. The encoder flag takes one integer. The command table lists decoder values as `1-3023` or `all`, and encoder values as `1-101`.

The examples section prints `jpsw -r 2 -t 1` for decoder 2 to encoder 1, `jpsw -r all -t 2` for every decoder to encoder 2, and `jpsw -r 10-18 -t 7` for a 3x3 video wall on decoders 10 through 18. The table's compact example is `jpsw -r1,2-20 -t5`, with no space after `-r` or `-t`. The article says a command that names an input or output that is not in the matrix configuration does not run. It also says to confirm encoder and decoder numbers in the report file before sending them.

Read-only flags on the same command are `jpsw -h` for help, `jpsw -v` for the JPSW version, `jpsw -d` for the decoder range across switches, `jpsw -i` for assigned encoder and decoder IP addresses, `jpsw -c` for the layout count, and `jpsw -b` for the local switch banner.

[Route a Kramer matrix over Protocol 3000](/use-cases/route-a-kramer-matrix-over-protocol-3000) and [Tie an Extron DTP CrossPoint over SIS](/use-cases/tie-an-extron-dtp-crosspoint-over-sis) are other matrix text protocols.

## How to set it up

1. Use an AMP Standardized system. The article says JPSW is the protocol for that architecture, that it is already on, and that it cannot be turned off. Configure the static route the article requires before you send a take.
2. Open TCP port 23 to any Just Add Power device in the system. The article's example address is `172.27.1.1`. Treat that as the article's example, and use the address in your report file.
3. Ask the system what it is before you switch. `jpsw -v` prints the JPSW version. `jpsw -d` prints the decoder range. `jpsw -i` prints encoder and decoder IP addresses. Commands are case-sensitive.
4. Route one display with `jpsw -r 2 -t 1` when decoder 2 should show encoder 1. Use a hyphen for a sequential wall, commas for a scattered list, and `all` only on JPSW v1.6.1 or later. Stay inside decoder `1-3023` and encoder `1-101`.
5. If the command does nothing, the article's disclaimer is that the input or output number is not in the matrix configuration. Check the report file and send the command again with those numbers.

Source: [How to Switch Sources using JPSW API](https://support.justaddpower.com/kb/article/434-how-to-switch-sources-using-jpsw-api-for-established-standardized-systems/).

## FAQ

### Which port does JPSW use?
TCP port 23, as Telnet or a raw TCP session, to any Just Add Power device in the AMP Standardized system. The article says one connection can switch the whole system.

### What does `all` require?
The article says `all`, which switches every decoder, was introduced in JPSW v1.6.1. `jpsw -v` is the version query on the same command.

### Can the encoder and decoder flags be swapped?
Yes. The article prints `jpsw -r 2 -t 1` and `jpsw -t 1 -r 2` as the same route. `-r` is the decoder selector and `-t` is the encoder selector.
