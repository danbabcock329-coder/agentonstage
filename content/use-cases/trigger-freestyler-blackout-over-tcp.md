---
title: "Trigger FreeStyler blackout over TCP"
slug: trigger-freestyler-blackout-over-tcp
category: "Lighting"
tools: ["FreeStyler", "TCP"]
difficulty: Intermediate
source_url: https://www.freestylersupport.com/fsforum/download/file.php?id=2438
summary: "FreeStyler 3.5.x takes ASCII on TCP 3332. FSOC002255 toggles blackout, with 255 as button down and 0 as release. The command note is dated 25 January 2013."
---

## What it does

FreeStyler's external-control note, headed for version 3.5.x and last updated 25 January 2013, documents two ways in. SendMessage finds the window titled `FS`. TCP listens on port 3332. The TCP section gives a 9-byte binary form and an ASCII form. The ASCII form is the one an assistant can send as text.

An ASCII command starts with the four characters `FSOC`. The next three characters are the function code, zero-padded. The next three are the argument. Button commands use `255` for a click, which the note also calls button down, and `000` for release, which it also calls button up. Faders use `000` through `255`. Three further characters are optional.

The note's printed ASCII examples are `FSOC002255`, toggle blackout, and `FSOC124025`, gobo 1 at 25. The function table matches blackout to code 2 with argument 255. The same table lists release all as code 24 with argument 255, and toggle freeze as code 123 with argument 255. Fog is code 176, and that row is a press and release: 255 on mouse down, 0 on mouse up, not a toggle.

A second ASCII family asks for captions and status. Those messages start with `FSBC`, then a three-digit request code, then `000`. The printed examples are `FSBC001000` for the 20 captions of the current cue, comma-separated, `FSBC002000` for the 32 override-button captions, and `FSBC003000` for the 16 cuelist captions on the current page. The request table lists 010 as the FreeStyler version, 005 as cue status, and 009 as group status.

The binary form is not the same string. Its first four bytes are `F`, `S`, `O`, `D`, and the code is packed into the following bytes. Send `FSOC` when you are writing text. The note does not describe a password or an enable checkbox for port 3332.

## How to set it up

1. Treat the note as the 3.5.x document it is, dated 25 January 2013. On the FreeStyler you actually run, confirm something is accepting TCP on port 3332 before you depend on it in a show.
2. Connect to that port on the machine running FreeStyler. Send the ASCII string with no extra spaces. `FSOC002255` is the printed blackout toggle.
3. Ask for names before you fire a cue you cannot see. `FSBC001000` is the printed request for the current cue captions. `FSBC003000` asks for the current cuelist page.
4. Match the table's argument. A toggle in the table uses 255. A fader uses 0 to 255. Fog, code 176, needs a down and a following up, 255 then 0.
5. Do not send the binary header `FSOD` from a text client. That is the 9-byte form in the same note.

Source: [External control for FreeStyler 3.5.x](https://www.freestylersupport.com/fsforum/download/file.php?id=2438).

## FAQ

### Which string blacks out the rig?
The note prints `FSOC002255` as toggle blackout. Code 2 is the blackout row. 255 is the click argument.

### How do I read cue names first?
Send `FSBC001000`. The note says the reply is the 20 captions of the current cue, comma-separated.

### Does this apply to every FreeStyler release?
The document titles itself for FreeStyler 3.5.x and dates the last update 25 January 2013. Check port 3332 on the build you have.
