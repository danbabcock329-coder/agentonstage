---
title: "Jump an AbleSet setlist over OSC"
slug: jump-an-ableset-setlist-over-osc
category: "Show Control"
tools: ["AbleSet", "Ableton Live", "OSC"]
difficulty: Intermediate
labels: ["Commercial product"]
source_url: https://ableset.com/docs/osc
summary: "AbleSet Standard and Pro listens on UDP 39051. /setlist/jumpToSong and /global/play run the set, and /subscribe returns playhead and song names."
---

## What it does

AbleSet's OSC page says Standard and Pro listen for OSC on port 39051. The server is announced with Bonjour as `_osc._udp`, with a TXT record `server=ableset`, so a client can pick AbleSet out when other OSC servers are on the same network. TouchOSC can find that announcement with Browse.

Transport is under `/global`. `/global/play` starts playback. `/global/pause` pauses. `/global/stop` stops. `/global/playPause` toggles between play and pause. `/global/tempo` sets a tempo and overrides automation. `/global/tempo/reset` returns to the project's automation.

Setlist jumps are under `/setlist`. `/setlist/jumpToSong` takes a number, a name, or `RANDOM`. The page's examples: `2` is the second song, `-2` is the second-to-last, a string jumps to the first song with that name, and `RANDOM` picks one. `/setlist/jumpBySongs 1` goes to the next song. `/setlist/jumpBySongs -1` goes to the previous song, or to the start of the current song when the playhead is not already there. The page says adding `force=true` ignores that playhead check. `/setlist/jumpToSection Chorus` jumps to the first section named Chorus. A second argument `true` matches a section whose name includes the word. `/setlist/go` depends on state: stopped at the end of a song, it jumps to the next song; stopped at the beginning, it starts playback; playing inside a loop, it escapes the loop; playing with a song or section queued, it jumps there immediately.

`/setlist/jumpByMeasures` needs a Measure track and, the page says, only works while playback is stopped. While playing, the page points you at `/setlist/jumpByBars`.

Feedback is a separate subscription. `/subscribe 8000 TouchOSC` registers the client. Omit the IP, or send `auto`, and AbleSet uses the address the request came from. A following `true` turns on fine updates, which the page says are sent up to 100 times a second. A number in that position is a throttle in milliseconds. The example is `/subscribe 8000 TouchOSC 250`. Extra address arguments filter what you receive. `/unsubscribe` drops the client. `/getValues` asks for the current values. A `/heartbeat` arrives every 2 seconds, and `/getHeartbeat` asks for one.

On an AbleNet rig the page says commands are forwarded to the other computers. Append `ableNet=false` to keep a command local. A `uuid=` string on a command makes duplicates collapse to the first one received.

[Control Ableton Live over OSC through MCP](/use-cases/ableton-live-control-over-osc-through-mcp) talks to Live itself. This page is AbleSet's setlist listener on port 39051.

## How to set it up

1. Run Ableton Live with AbleSet Standard or Pro. The OSC page attributes the listener to those editions, on port 39051.
2. From the cue machine, send UDP to that port. To find the host, browse Bonjour for `_osc._udp` and the TXT value `server=ableset`.
3. Confirm transport with `/global/play`, then `/global/stop`. Jump with `/setlist/jumpToSong` and a song number you can see in the setlist, then with the song's name.
4. Send `/subscribe` with your listen port before you trust a display. Leave the fine-update flag off on a small controller. The page says those updates can run at 100 messages a second.
5. On a multi-computer AbleNet setup, put a fresh `uuid=` on each command if the same message may arrive more than once. Use `ableNet=false` when a jump should stay on one machine.

Source: [Controlling AbleSet via OSC](https://ableset.com/docs/osc).

## FAQ

### Which AbleSet editions listen?
The OSC page says AbleSet Standard and Pro listen on port 39051.

### Why did jump-back land at the start of the current song?
`/setlist/jumpBySongs -1` does that when the playhead is not at the start. The page says `force=true` skips that check and goes to the previous song.

### How do I see the current song without guessing?
Subscribe, then read the values AbleSet sends, or call `/getValues`. `/heartbeat` every 2 seconds tells you the subscription is still up.
