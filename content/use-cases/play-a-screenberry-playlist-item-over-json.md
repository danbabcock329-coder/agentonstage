---
title: "Play a Screenberry playlist item over JSON"
slug: play-a-screenberry-playlist-item-over-json
category: "LED/Video"
tools: ["Screenberry", "HTTP"]
difficulty: Intermediate
source_url: https://help.screenberry.com/en/integration-control/screenberry-json-api
labels: ["Commercial product"]
summary: "Screenberry plays a playlist item with PlayPlaylistItem on the HTTP Listener. POST the JSON to /command. A success reply has cmd set to Success."
---

## What it does

Screenberry's user guide page "Screenberry JSON API" is the external command set for the media server. Requests are JSON objects with a case-sensitive `cmd` string. Successful replies are serialized JSON. The page says HTTP and TCP command-processing errors can be plain text, so a client must not assume every response is valid JSON.

The listeners that accept the API are HTTP Listener, TCP Listener, Serial Input, UDP Listener, and OSC Listener. The Screenberry API parameter is enabled by default on those nodes. The settings panel can turn it off.

On HTTP, the guide's example assumes the server is local and the HTTP Listener port is 8080. A GET is `http://127.0.0.1:8080/request?command=` plus the URL-encoded JSON. A POST goes to `http://127.0.0.1:8080/command` with the JSON object as the body. The printed query is `{"cmd":"GetMediaPlayers"}`. The page's HTTP example answer for that command is `{"mediaPlayers":["Media Player","Media Player 2"]}`.

TCP messages are separated by the delimiter configured on the TCP Listener. The default is `\r\n`. Responses end with that same delimiter. UDP and OSC replies are not automatic: the JSON has to include `replyIp` and `replyPort`. The OSC address is `/jsonApi`. The serialized JSON is the first OSC argument, type tag `,s`, and any further arguments are ignored. The guide's reply example is `127.0.0.1` port `8081`, and it says that pair is only right when the client is running on the server computer.

`GetMediaPlayerStatus` with `mediaPlayer` set to a player name returns `playlistType`, `playlistName`, and `state`. The printed states are `Stopped`, `Playing`, and `Paused`. The playing-playlist example also includes `itemIndex`, `itemName`, `itemId`, and `position`. `position` in that example is `177.924`.

Playback commands in the guide are `Play`, `Pause`, `Stop`, `PlayPlaylistItem`, `PlayTimeline`, `PlayMatrixItem`, and `PlayMatrixColumn`. The Play example is `{"cmd":"Play","mediaPlayer":"Media Player 1"}`. The HTTP success body is `{"cmd":"Success"}`. A TCP or UDP success adds `request` with the original object. Pause and Stop use the same `mediaPlayer` field and, the page says, apply to the currently selected playlist.

`PlayPlaylistItem` adds `playlistId` or `playlistName`, plus `itemId` or the zero-based `itemIndex`. The printed request uses playlist id `2` and item id `1`. The page says the command fails if both item selectors are omitted, and that `"itemIndex": 0` plays the first item. `SetVolume` takes a float: the page says `0.0` is silence and `1.0` is the original level, and its example sends `0.75`.

The same page lists `Exit`, `Restart`, `Shutdown`, and `Reboot`. Those are server commands. Read status and play a named item before an assistant sends one of them.

[Run WATCHOUT 7 timelines over OSC](/use-cases/run-watchout-7-timelines-over-osc) and [Trigger Hippotizer timelines over HippoAPI REST](/use-cases/trigger-hippotizer-timelines-over-hippoapi-rest) are other media-server control pages.

## How to set it up

1. On the Screenberry server, leave the Screenberry API parameter enabled on an HTTP Listener, or turn it back on in that node's settings. Note the port. The guide's worked URLs use port 8080 on `127.0.0.1` only as the example for a listener that is already on that port.
2. POST `{"cmd":"GetMediaPlayers"}` to `/command`. The page's example answer is a `mediaPlayers` array. Then POST `GetMediaPlayerStatus` with the `mediaPlayer` name you got back, and read `state` before you change playback.
3. Play the current selection with `{"cmd":"Play","mediaPlayer":"Media Player 1"}`, using the name from the list. HTTP success is `{"cmd":"Success"}`. If the body is plain text, the page says that can be a command-processing error.
4. Play one playlist item with `PlayPlaylistItem`, a `playlistId` or `playlistName`, and either `itemId` or `itemIndex`. `"itemIndex": 0` is the first item. Omitting both selectors fails.
5. For OSC, send one string argument to `/jsonApi`. Include `replyIp` and `replyPort` in the JSON when you want the reply. Use the client's own address when the client is not on the server.

Source: [Screenberry JSON API](https://help.screenberry.com/en/integration-control/screenberry-json-api).

## FAQ

### Is port 8080 required?
The guide uses 8080 in the example where the HTTP Listener is already on that port and the server is `127.0.0.1`. The port is the one configured on the listener node.

### What does a success look like?
The HTTP examples return `{"cmd":"Success"}`. TCP and UDP add a `request` object that echoes the command. The page also says an error on HTTP or TCP can be plain text rather than JSON.

### How do you address the first item?
`PlayPlaylistItem` needs `itemId` or `itemIndex`. The page says `itemIndex` is zero-based, so `0` is the first item, and the command fails if both selectors are left out.
