---
title: "Launch Ableton Live Session View clips over OSC"
slug: launch-ableton-live-session-clips-over-osc
category: "Audio"
tools: ["Ableton Live", "OSC", "AbletonOSC"]
difficulty: Intermediate
source_url: https://github.com/ideoforms/AbletonOSC
labels: ["Experimental"]
summary: "AbletonOSC listens on port 11000 and replies on 11001. /live/clip/fire takes a track and a clip. /live/scene/fire takes a scene. Requires Live 11 or newer."
---

## What it does

AbletonOSC is a MIDI remote script that exposes Ableton Live's Live Object Model over OSC. The README requires Live 11 or above, and it labels the project stability-beta. After Live restarts and AbletonOSC is chosen as a control surface, Live shows "AbletonOSC: Listening for OSC on port 11000". The listener takes OSC on port 11000. Replies go out on port 11001, to the same IP as the message that asked. A property query can use an OSC wildcard. The README's example, `/live/clip/get/* 0 0`, asks for every property of track 0, clip 0.

Session transport is on the song object. `/live/song/start_playing` starts session playback. `/live/song/continue_playing` resumes it. `/live/song/stop_playing` stops it. `/live/song/stop_all_clips` stops every clip. `/live/song/trigger_session_record` triggers record in session mode. `/live/song/get/is_playing` reports whether the song is playing. `/live/track/stop_all_clips` takes a track id and stops the clips on that track.

A scene is one row. `/live/scene/fire` takes a scene id and triggers that scene. `/live/scene/fire_as_selected` triggers the scene and selects the next scene. `/live/scene/fire_selected` triggers the selected scene and selects the next one. The view API numbers the first scene as 0 and the first track as 0. `/live/view/set/selected_scene` and `/live/view/set/selected_track` use those indexes.

A clip address takes a track id and a clip id. `/live/clip/fire` starts clip playback. `/live/clip/stop` stops that clip. `/live/clip_slot/fire` is the play/pause of that slot, which the clip-slot table lists separately from `/live/clip/fire`. `/live/clip_slot/get/has_clip` returns the track index, the clip index, and whether the slot has a clip. `/live/clip/get/is_playing` returns whether that clip is playing.

Launch mode on `/live/clip/set/launch_mode` is 0 for Trigger, 1 for Gate, 2 for Toggle, and 3 for Repeat. Launch quantization on `/live/clip/set/launch_quantization` is 0 for Global, 1 for None, then the bar and beat values the clip table lists, through 14 for 1/32. Color index is 0–69. Velocity amount is 0.0–1.0.

[Ableton Live control over OSC through MCP](/use-cases/ableton-live-control-over-osc-through-mcp) turns these addresses into MCP tools. [Let an LLM build tracks and clips in Ableton Live](/use-cases/let-an-llm-build-tracks-and-clips-in-ableton-live-for-playback-rigs) uses a different remote script. This page is the OSC listener on port 11000.

## How to set it up

1. Download the repository zip, unzip it, and rename the folder to `AbletonOSC`. Copy that folder to the User Library Remote Scripts directory: on Windows, `\Users\[username]\Documents\Ableton\User Library\Remote Scripts`; on macOS, `Macintosh HD/Users/[username]/Music/Ableton/User Library/Remote Scripts`.
2. Restart Live. Under Preferences, Link / Tempo / MIDI, choose AbletonOSC in the Control Surface dropdown. Wait for the status line that names port 11000.
3. Send `/live/test`. The README says the reply is `ok`, and that Live also shows a confirmation.
4. Read the slot before firing it. `/live/clip_slot/get/has_clip` with the track index and the clip index returns whether a clip is there. The README's property example uses track 0, clip 0.
5. Launch one clip with `/live/clip/fire` and those two indexes, or a whole row with `/live/scene/fire` and a scene id. The view API's first scene is 0. Stop that clip with `/live/clip/stop`, or stop the set with `/live/song/stop_all_clips`.

Source: [ideoforms/AbletonOSC](https://github.com/ideoforms/AbletonOSC).

## FAQ

### Where do replies go?
The README says AbletonOSC listens on port 11000 and sends replies on port 11001, to the same IP as the originating message. `/live/startup` arrives when the script starts. `/live/error` carries an error message, and the log file is `logs/abletonosc.log`.

### What is the difference between clip fire and clip-slot fire?
`/live/clip/fire` is "Start clip playback". `/live/clip_slot/fire` is "Fire play/pause of the specified clip slot". Both take a track index and a clip index. `/live/scene/fire` takes only a scene id.

### Which Live versions can load the script?
The README requires Ableton Live 11 or above. The log level defaults to `info`. `/live/api/set/log_level` accepts `debug`, `info`, `warning`, `error`, or `critical`.
