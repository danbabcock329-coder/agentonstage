---
title: "Talk to a grandMA3 from Show Constructor"
slug: talk-to-a-grandma3-from-show-constructor
category: "Lighting"
tools: ["Show Constructor", "grandMA3", "OSC"]
difficulty: Intermediate
source_url: https://www.constructorsuite.com/en/
labels: ["Commercial product"]
summary: "Show Constructor, out on Mac and Windows on 1 December 2026, turns a spoken or typed sentence into grandMA3 commands. A store waits for yes unless expert mode is on. The page's test desk is grandMA3 2.4.2."
---

## What it does

Show Constructor is the Constructor Suite app that talks to a grandMA3. The product page says it shipped on Mac and Windows on 1 December 2026, and that each new version is tested on onPC, then on a console, before it is announced. The release section says it was tested on grandMA3 2.4.2. The requirements answer says supported versions are listed with each update, and that the copy it discusses was tested on 2.4.

You type or say a sentence, in English or in French. The page's example is "Colorados at 50%": Show Constructor finds that group in the show, writes the command, checks it and sends it. "FOH at 80, then sequence 12 go" is two orders, carried out in order. If a named preset is missing, the page says the app tells you instead of making one up.

The safeguard section splits commands three ways. A level, a selection or a Go goes right away. The page's example is `Group 1 At 50`. A store waits for yes, unless expert mode is on. The example is `Store Sequence 28`. An unknown form is refused. The example is `Colorado Thru 100`. Show mode is one gesture that locks sends to the console, except the Panic button. Unlocking is a hold of three seconds. Panic takes two presses. On lock, the page lists a check of the network, whether the console is listening, AutoSave, and the Panic sequence. AutoSave turns off for the show, so a save does not land in the middle of a cue, then returns to the previous setting. Questions such as "what is playing?" stay allowed and send nothing.

The optional SC CONNECT plugin is one tap on the console: it picks the network port, starts the session and sets up OSC. The page does not print an OSC port. It does print the kind of network warning the app gives: "your computer is on 10.0.0.217, it needs a 10.10.6.x address". "Find my console" spots the desk. A banner shows which console the commands go to. The page says Show Constructor talks to a console on the network, or to grandMA3 onPC on the same computer.

A lighting-plot PDF is read for the legend, the fixture count and the accessories. Nothing is written until you approve the table. The Prepare page is three steps, each read back from the console: a basic 3D venue, the plot on the pipes, then groups, positions, presets and a layout.

An engine on the computer translates sentences while offline. Voice is transcribed on the computer. The page says the show file, the plans and the voice recording never leave the computer. Internet is used for the licence and, if you leave it on, for the online assistant. With that assistant on, the app sends the sentence, the names taken from the show, and the computer's code. The service forwards the request, without that code, to a language-processing provider in the United States. The app runs for up to 30 days without internet and needs one licence check inside that window. The page says voice and suggested commands are not 100% accurate. Direct sending of safe commands is on at first. Turning it off makes every command wait for a click.

TC Constructor is the other app. The page describes dropping in a song, separating vocals, drums and instruments, and exporting grandMA3 timecode plus LTC audio for QLab or Reaper, with a TC ASSIGN plugin. The same page says the email for that release is 19 January 2027.

[Send a CueSync setlist to grandMA3](/use-cases/send-a-whole-setlist-from-cuesync-to-grandma3-and-fire-cues-from-the-room) is CueSync's 7 December 2026 setlist page. This page is sentences, a plot PDF, and the safeguard above. [Move grandMA3 executor faders over OSC](/use-cases/move-grandma3-executor-faders-over-osc) is the OSC menu in the 2.5 help. This page does not print those addresses.

## How to set it up

1. The requirements answer asks for a Mac with Apple silicon (M1 or newer), 16 GB of memory, macOS 14 Sonoma or later, and 6 GB free. It says Intel Macs are not supported. Windows is 10 or 11, 64-bit, an Intel or AMD processor, 16 GB, and 6 GB free. The same answer says the first trial start checks the computer and says whether it is suitable.
2. Connect with the optional SC CONNECT plugin: one tap on the console picks the port, starts the session and sets up OSC. If the computer is on the wrong subnet, the app states both addresses. Confirm the banner names the console you mean.
3. Drop the lighting-plot PDF. Approve the table before anything is written. The page says presets are read in the show before they are written, and an existing preset is not overwritten.
4. For the show, lock sends. Panic stays available and takes two presses. Hold the unlock control for three seconds.

Source: [Constructor Suite for grandMA3](https://www.constructorsuite.com/en/).

## FAQ

### Does it cost money?
The page's price answer says the applications are a yearly subscription. Show Constructor Standard is CA$249 per year for 2 computers. It says the plugin bundle is fifteen plugins at CA$169, once. The opening of the same page says sixteen plugins. The free trial of the applications is 14 days. That answer says the plugins have no trial. Launch pricing on that page was for a waiting list joined by 30 November 2026, 11:59 p.m. Eastern, and a subscription taken by 31 December 2026.

### Does the online assistant upload the show?
The page says no. With the assistant on, it sends the sentence, the names taken from the show, and the computer's code. The show file, the plans and the voice stay on the computer. The switch is labeled "Online assistant".
