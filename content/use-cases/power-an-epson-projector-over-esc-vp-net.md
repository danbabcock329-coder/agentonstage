---
title: "Power an Epson projector over ESC/VP.net"
slug: power-an-epson-projector-over-esc-vp-net
category: "LED/Video"
tools: ["Epson", "TCP"]
difficulty: Intermediate
source_url: https://epson.eu/en_EU/faq/KA-01646
labels: ["Commercial product"]
summary: "Epson's ESC/VP.net FAQ opens TCP 3629 and sends a 16-byte handshake. After the reply, PWR? ending in 0x0D reads power. A set command returns a colon."
---

## What it does

Epson Europe's FAQ "How to Send ESC/VP.net Commands to a Projector" is the network session. It tells you to open a TCP client to the projector's IP on port 3629, then send one 16-byte hex block before any command:

`45 53 43 2F 56 50 2E 6E 65 74 10 03 00 00 00 00`

The first ten bytes are the ASCII text `ESC/VP.net`. The FAQ says the projector then responds with `ESC/VP.net`. After that, commands can be ASCII or hex. `PWR?` reads power. The FAQ prints the hex as `50 57 52 3F 0D`. `LAMP?` is `4C 41 4D 50 3F 0D`. Both end in `0x0D`.

The command list the FAQ points at is the ESC/VP21 Command User's Guide. That guide says a set command is the command plus a parameter, and that the projector returns a colon after it runs the command. A get command is the command plus `?`, and the projector returns the parameter. A null command is a bare carriage return (`0x0D`), and the projector returns a colon, which the guide says confirms the projector is operating. An illegal command returns `ERR`, then `0x0D`, then a colon.

The guide's timing section says that when standby is set to network on, the first command can go at any time and later commands should wait until the colon comes back. In the other standby case, it says `PWR ON` can be sent at any time. Once the projector is on, the next command waits for the colon of the previous one. The guide's set words in that section are `PWR ON` and `PWR OFF`.

`SOURCE` changes the input. The details table lists set `SOURCE XX` and get `SOURCE?`, with the parameter column `00` through `FF`, and it points at a source-code list in an attached file rather than printing one number that fits every model. The guide's applicable-models section is a list of EMP-series projectors, and the document's copyright line is 2003–2011. The appendix serial settings for the models it names are 9600 baud, 8 data bits, no parity, 1 stop bit, and no flow control, after RS-232C is selected in the menu. Read `SOURCE?` on the projector you have before an agent sends a source code from that old list.

## How to set it up

1. Open TCP to the projector on port 3629, which is the port in the Epson Europe FAQ. Send the 16 hex bytes above as a binary block. Wait until the projector answers `ESC/VP.net`.
2. Send `PWR?` and a carriage return. The FAQ's hex for that line is `50 57 52 3F 0D`. The guide says a get returns the parameter, and that an illegal command returns `ERR`.
3. Wait for the colon before the next command when the guide's timing section says to. On network-on standby, the first command can go immediately and the ones after it wait for the colon.
4. Power with `PWR ON` or `PWR OFF` as the guide writes those set commands. Confirm with `PWR?` after the colon.
5. Read `SOURCE?` before you send `SOURCE` and a code. The guide's parameter range is `00` to `FF` and the codes live in its attached list. The model list in that guide is the EMP series from the 2003–2011 document.

Source: [How to Send ESC/VP.net Commands to a Projector](https://epson.eu/en_EU/faq/KA-01646) and the [ESC/VP21 Command User's Guide](https://files.support.epson.com/pdf/pl600p/pl600pcm.pdf) linked from that FAQ.

## FAQ

### What has to happen before a power query?
The FAQ sends the 16-byte `ESC/VP.net` handshake on TCP 3629 first, and it says the projector answers `ESC/VP.net`. `PWR?` is the command it shows after that session is open.

### What does a colon mean?
The command guide says a set command returns a colon after the projector runs it, and that a bare carriage return also returns a colon so you can tell the projector is operating. The next command, once the projector is on, waits for that colon.

### Are the EMP source codes the list for a current laser projector?
The guide's applicable-models section is the EMP list in that 2003–2011 document. Query `SOURCE?` on the unit you have, and treat a code from the attached list as something to check against that reply.
