---
title: "Trigger a ProVideoPlayer cue from Companion"
slug: trigger-a-provideoplayer-cue-from-companion
category: "LED/Video"
tools: ["ProVideoPlayer", "Bitfocus Companion", "HTTP"]
difficulty: Intermediate
source_url: https://bitfocus.io/connections/renewedvision-pvp
labels: ["Commercial product"]
summary: "Companion drives PVP 3.1 and later once the network API is on. A layer name is case-sensitive. Index 0 is the first layer. Playlist -1 is Live Video."
---

## What it does

Bitfocus Companion's Renewed Vision PVP 3 connection says it supports PVP 3.1 and later. In PVP you open Preferences, switch to the Network tab, and enable network API support. Companion then needs the host, the port, whether Use HTTPS Connection is checked, and the Authentication Token only if Require Authentication is checked. Renewed Vision's PVP 3.1 release notes are the vendor line for that API: they list "HTTP REST API to control PVP" and "ArtNet Control of PVP". The Companion page does not print the HTTP paths or an Art-Net channel map. It does print an error table and says that table is from the PVP API documentation: 400 bad request, 401 unauthorized, 403 forbidden, 404 not found, 405 method not allowed, 500 internal server error, and 503 service unavailable.

A layer id or a playlist id is either the full name, which the page says is case-sensitive, or an index. The first layer is index 0. A number is always read as an index, even when a layer or playlist has a numeric name. Playlist id `-1` is the Live Video playlist. Trigger Cue fires a cue by its id in the selected playlist. Trigger Playlist fires the first cue in a playlist. Trigger Cue in Playlist on Layer places that cue's media on a layer.

Clear Layer removes the media on one layer. Clear Workspace clears every layer. Mute, unmute, hide, and unhide exist for a layer and for the workspace. Layer Opacity is a whole number from 0 to 100, and a leading `+` or `-` is a relative change. Go to Layer Offset takes seconds: `5` is five seconds from the start, `-5` is five seconds from the end, `0` is the start, and `-0` is the end. Skip Media in Layer uses the same sign, and `-1.5` skips back one and a half seconds. Pause Layer and Play Layer cover transport.

The transition-duration note says any layer or workspace still on the Default transition shares one duration. Changing it on one of them changes the others. The page says to give a layer its own transition, such as Dissolve, when the durations must be independent. Track Matte is marked PVP 3.3 and later, and it cannot be used on the base layer. PVP's 3.3 notes list alpha, luminance, and text matte blending. The 3.2 notes say the API can set a transition by name or UUID, can clear effects and effects presets on the workspace, and can select the live video playlist. The same 3.2 notes add automatic network triggering for backup instances of PVP.

Companion can mirror every action to a second PVP. The page says to leave those backup fields empty for a single machine. If you fill them in, it says to turn off PVP's own Network Backup Trigger, because that 3.2 mode keeps instances in sync from the PVP interface and is the wrong tool when the master is driven from outside and then fails. Relative layer opacity, with a backup filled in, is relative to each instance's own opacity.

## How to set it up

1. On PVP 3.1 or later, open Preferences, Network, and enable the network API. Copy the port, the HTTPS checkbox, and the token if Require Authentication is on. The 3.1 notes are where Renewed Vision names this HTTP REST API.
2. In Companion, set PVP Host and Port from that screen. Check Use HTTPS only when PVP's Use HTTPS Connection is checked. Paste the token only when PVP requires authentication.
3. Trigger a cue by name or by index in the selected playlist. Remember that a numeric id is an index, so a playlist named `1` is not what the number `1` selects. Use `-1` for the Live Video playlist.
4. Set opacity as a whole number from 0 to 100. Use a `+` or `-` prefix only for a relative nudge. If a backup host is filled in, that relative nudge is applied separately on each machine.
5. Leave the backup fields empty unless a second PVP should receive the same actions. If you use them, disable PVP's Network Backup Trigger, which the Companion page and the 3.2 notes both describe.

Source: [Companion, Renewed Vision PVP 3](https://bitfocus.io/connections/renewedvision-pvp) and [PVP 3 release notes](http://www.renewedvision.com/update/notes/PVP3Notes3.7.html).

## FAQ

### Does this page list the HTTP path for Trigger Cue?
No. The Companion page tells you to enable the network API and to enter host, port, HTTPS, and the token. It prints the actions and the API error codes. It does not print the request paths. Those stay in PVP's own API reference.

### Is layer `1` the first layer?
The page says the first layer's index is 0. A number is always an index, even if some layer is named with that number. The name match is the full name, and it is case-sensitive. Playlist `-1` is Live Video, not the last playlist.

### Should PVP's network backup stay on while Companion mirrors a backup host?
The Companion page says no: disable PVP's Network Backup Trigger when you use the module's backup fields. The 3.2 notes are where that automatic network triggering was added. Relative opacity still moves each machine from its own current value.
