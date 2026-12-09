---
title: "Send a CueSync setlist to grandMA3 and fire cues from the room"
slug: send-a-whole-setlist-from-cuesync-to-grandma3-and-fire-cues-from-the-room
category: "Show Control"
tools: ["CueSync", "grandMA3", "OSC", "Companion"]
difficulty: Intermediate
source_url: https://www.cuesync.live/changelog
labels: ["Commercial product"]
summary: "CueSync's December release notes describe sending every song and its lanes to grandMA3 from one page. Earlier notes add OSC, DMX-in and Companion triggers for cues."
---

## What it does

CueSync is a commercial show-control app for DJs, theatre and production that runs on macOS and Windows 11. Its public changelog is the source for this entry, so check the app itself for exact behavior.

- **v1.1.2 (Dec 7, 2026):** the notes say you can send every song with its lanes to a grandMA3 from one page, press Flash, Temp or Go+ on your designer's own sequences, and see what the desk is running.
- **Nov 6 release:** a DJ cue can fire from an OSC message sent by a tablet or another app, from a DMX input channel on a house desk or wall panel, or a chosen number of bars after another cue.
- **v1.1.0:** faders on the Board page can be ridden from MIDI, a Stream Deck, OSC or Companion.
- **v1.1.1:** new OBS Studio and HTTP request outputs, MIDI Show Control input for GO, LOAD, STOP and RESUME, and a warm spare machine that can take over a show.

## How to set it up

1. Install CueSync and update to the latest build. The notes ask you to open it once online and signed in with nothing playing, so tuned AutoPilot profiles are stored for shows without internet.
2. Build your setlist with its lanes, then use the grandMA3 send page to push it to the desk. Do this outside show time and confirm the sequences on the desk.
3. For room triggers, map an OSC message or a DMX input channel to a DJ cue, and test it from a tablet or a wall panel before doors.
4. Note the v1.1.2 warning: drops now land at their own energy, so re-check any show tuned on earlier levels.

Source: [CueSync release notes](https://www.cuesync.live/changelog)

## FAQ

### Does CueSync cost money?
It is commercial and sold in plans, per its changelog. Check the vendor for pricing.

### Is this tested here?
No. This entry summarizes the vendor's release notes.
