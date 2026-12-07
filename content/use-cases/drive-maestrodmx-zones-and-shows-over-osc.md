---
title: "Drive MaestroDMX zones and shows over OSC"
slug: drive-maestrodmx-zones-and-shows-over-osc
category: "Lighting"
tools: ["MaestroDMX", "OSC"]
difficulty: Intermediate
source_url: https://maestrodmx.freshdesk.com/support/solutions/articles/153000224681-open-sound-control-osc-specification
labels: ["Commercial product"]
summary: "MaestroDMX listens for OSC on UDP 7672. /live/1/brightness is a 0 to 1 float. /show/play starts the loaded show. /triggers/reset does not turn fog off."
---

## What it does

MaestroDMX's OSC specification says the software listens for OSC over UDP on port 7672. A separate TouchOSC article lists default network values and says they can be changed in the Wi-Fi and Network controls: Ethernet `10.0.0.200`, Wi-Fi `192.168.37.1`, hostname `maestro.local`, and the same port 7672. Confirm the address on the unit before sending.

Zone numbers start at 1. The notes say the default range is 1 to 10, and that zones were called Groups in earlier versions. `/global/brightness` is a float from 0.0 to 1.0 for every light. `/live/N/brightness` is that float for one zone, so `/live/1/brightness` sets zone 1. The same `/live/N/` prefix covers pattern, palette, and FX palette, either by id string or by index. A pattern index runs from 0 through one less than the number of patterns, and an out-of-range index selects the nearest valid pattern. An FX palette index of 0 clears the FX palette. `/live/N/blackout` is a boolean for that zone.

Show transport is separate from live zones. `/show` with a string loads a show by id. `/show/name` loads by saved name, and the spec says the first match wins when names collide. `/show/index` is 0-based. `/show/play`, `/show/pause`, `/show/play_pause`, and `/show/stop` run the loaded show. `/show/cue/index` starts a cue with 1 as the first cue. `/show/cue` is the same list with 0 as the first cue.

`/triggers/blackout` is momentary: true turns it on, false releases it. `/triggers/blackout/depth` uses 1 for fully black. `/triggers/strobe/rate` is a float from 0.0 to 1.0, and the note maps that range to 0.5 through 10 Hz. `/triggers/reset` clears strobe, blinder, blackout, and effects, and the spec says it does not turn fog off. Effect and fader numbers run from 0 to 7, and 0 is the built-in control. A number with nothing assigned does nothing.

Booleans accept an OSC true or false, a float (0.0 is false and anything else is true, which is what the spec says TouchOSC sends), or an int 0 or 1. A "string or int" setting accepts the lowercase name in the range column, such as `chase`, or its number counting from 0 in the order listed. The zone, effect, or fader number can be an OSC pattern: `/live/*/brightness` for every zone, `/live/{1,3}/brightness` for zones 1 and 3, `/live/[1-4]/brightness` for zones 1 to 4. The spec says wildcards are not accepted anywhere else in an address. A message with the wrong data type, or an unknown address, is ignored. Strobe and blinder safety limits cannot be changed over OSC.

## How to set it up

1. Read the address and port from the MaestroDMX network controls. The TouchOSC article's defaults are Ethernet `10.0.0.200`, Wi-Fi `192.168.37.1`, and UDP 7672, and it says those values are modifiable.
2. Send one OSC message per change. `/live/1/brightness` with a float from 0.0 to 1.0 sets zone 1. Use `/live/*/brightness` only when every zone should move together.
3. Load a show with `/show/name` or `/show/index`, then `/show/play`. Jump with `/show/cue/index` if you are counting from 1, or `/show/cue` if you are counting from 0.
4. Release a momentary trigger with false, or send `/triggers/reset` to clear strobe, blinder, blackout, and effects. The spec says that reset leaves fog running.
5. Do not send safety-limit changes for strobe or blinder. The spec says those limits cannot be changed over OSC.

Source: [MaestroDMX OSC specification](https://maestrodmx.freshdesk.com/support/solutions/articles/153000224681-open-sound-control-osc-specification) and [Using TouchOSC to control MaestroDMX](https://maestrodmx.freshdesk.com/support/solutions/articles/153000224682-using-touchosc-to-control-maestrodmx).

## FAQ

### Is `/show/cue` the same number as `/show/cue/index`?
No. The spec says `/show/cue/index` starts at 1 for the first cue, and `/show/cue` starts at 0 for the first cue.

### Will `/triggers/reset` stop the fog?
The spec says reset clears strobe, blinder, blackout, and effects, and that it does not turn fog off.

### Can one address hit zones 1 through 4?
Yes. The spec allows `/live/[1-4]/brightness`, `/live/{1,3}/brightness`, and `/live/*/brightness`. It says a wildcard is not accepted anywhere else in the address.
