---
title: "Cue an MXWendler playlist over OSC"
slug: cue-an-mxwendler-playlist-over-osc
category: "LED/Video"
tools: ["MXWendler", "OSC"]
difficulty: Intermediate
source_url: https://wiki.mxwendler.net/index.php?title=OSC_command_reference
labels: ["Commercial product"]
summary: "MXWendler receives OSC once Receive OSC is enabled. The wiki recommends port 7000. /mxw/playlist/play with 0 plays the active item. Logging is marked (r)."
---

## What it does

The MXWendler wiki page "Controlling MXW through OSC" says OSC is turned on in Settings, Input and Output (Ctrl+1), on the OSC tab. Check Receive OSC, then set the port. The page says 7000 is recommended as an OSC standard. It does not say the port is fixed. Log received data writes incoming commands to the Error and Log window (Ctrl+Shift+L). The same paragraph says logging has a performance impact, so turn it off when you are not using it, and that this option is marked `(r)`, so restart the software before the change takes effect.

The command reference is a separate wiki page. A token in quotes is appended to the address. Its worked example is address `/mxw/set` with tokens `"play"` and `"name_of_patch"`, which it writes as `/mxw/set play patch_one` for a patch named `patch_one`. A single number in the range column means that one value is the argument. Playlist transport uses `0`.

| Address | What the command page says | Argument |
| --- | --- | --- |
| `/mxw/playlist/play` | Play the active item | `0` |
| `/mxw/playlist/pause` | Pause the active clip | `0` |
| `/mxw/playlist/gotonext` | Go to the next cue | `0` |
| `/mxw/playlist/gotoprev` | Go to the previous cue | `0` |
| `/mxw/playlist/gotocue` | Go to a cue | `0` through the max row |
| `/mxw/playlist/gotocueandplay` | Go to that cue and play | `0` through the max row |
| `/mxw/playlist/gotostart` | Stop and go to the first track | `0` |
| `/mxw/set` | Play a patch by name | `play` then the patch name |

The footnote on `gotostart` says it matches the playlist button and has to be sent twice to reset the playlist to its original state. The footnote on `/mxw/set/play` with argument `0` says that button plays the following patch on each send, the same way the playlist play button does. That row is a different address from `/mxw/set` plus the `play` token.

Replies are a separate switch. The control page says many commands can ask for information, including playlist playback status, and that the OSC reply channel has to be active before MXW answers. The command page's info row is `/mxw/playlist info` with the token `"info"`.

## How to set it up

1. Open Settings, Input and Output, OSC tab. Enable Receive OSC and set the port. The wiki recommends 7000. If you turn on Log received data, restart. The page marks that option `(r)` and says logging costs performance, so turn the log off after you have seen the messages.
2. Send `/mxw/playlist/play` with argument `0` to play the active item. Pause is `/mxw/playlist/pause` with `0`. Next and previous are `/mxw/playlist/gotonext` and `/mxw/playlist/gotoprev`, each with `0`.
3. Jump with `/mxw/playlist/gotocue` and a row index from `0` up to the last row. `/mxw/playlist/gotocueandplay` uses the same range and plays.
4. Play a named patch with `/mxw/set play` and the patch name. The page's example is `/mxw/set play patch_one`.
5. Send `/mxw/playlist/gotostart` with `0` twice when you want the reset the footnote describes. Enable the OSC reply channel before you send `/mxw/playlist info`.

Source: [OSC command reference](https://wiki.mxwendler.net/index.php?title=OSC_command_reference) and [Controlling MXW through OSC](https://wiki.mxwendler.net/index.php?title=Controlling_MXW_through_OSC).

## FAQ

### Is port 7000 required?
The control page says to set the port, and that 7000 is recommended as an OSC standard. It does not describe 7000 as the only port the software will open.

### Why send gotostart twice?
The command page's footnote says `gotostart` matches the playlist button, and that the command has to be sent twice to reset the playlist to its original state.

### Does play with a patch name use the same address as playlist play?
No. Playlist play is `/mxw/playlist/play` with argument `0`. A patch name is `/mxw/set` with the tokens `play` and the name, as in `/mxw/set play patch_one`.
