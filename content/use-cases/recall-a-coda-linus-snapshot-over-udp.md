---
title: "Recall a CODA LINUS snapshot over UDP"
slug: recall-a-coda-linus-snapshot-over-udp
category: "Audio"
tools: ["CODA LINUS", "UDP"]
difficulty: Intermediate
source_url: https://codaaudio.com/docs/manuals/linus-control/third_party_control.html
labels: ["Commercial product"]
summary: "LINUS14, 12C, 10-C, 5-C and CON take ASCII on UDP 3000. *LOADSNAPSHOT=3 loads snapshot 3 and sends no ack. LINUS6.4 takes JSON on UDP 6791 from firmware 1.5."
---

## What it does

CODA publishes two third-party control documents, and they do not share a port or a payload. The ASCII document covers LINUS14, LINUS12C, LINUS10-C, LINUS5-C, and LINUS CON. Those amplifiers take one ASCII command per UDP datagram on port 3000. Every message starts with `*`. SET commands are not acknowledged. GET replies go back to the IP of the host that sent the message, not to the broadcast address. The same page says an amplifier should be controlled by LINUS Control or by this protocol, not both. The worked example is a system commissioned in LINUS Control, stored as snapshots, then left for a wall remote that sends UDP.

`*GETDEVINFO`, usually to the subnet broadcast, asks who is present. The reply is `*DEVINFO_X_Y`, and the example `*DEVINFO_LINUS10_001555F01234` is a LINUS10 whose MAC is `00:15:55:F0:12:34`. `*LOADSNAPSHOT=3` loads snapshot 3. The validation line says the number is an integer from 1 to 20. The same section says loading snapshot 21 recalls the previous state from when LINUS Control was last connected. There is no reply. `*GET_ACT_SNAPSHOT` replies `*ACT_SNAPSHOT=X,Y`, and the example `*ACT_SNAPSHOT = 3,Daytime` is snapshot 3 named Daytime, with the name limited to 16 characters.

`*SET_MUTE=2,1` mutes channel 2. Channels are 1 through 4, and Y is 1 for muted or 0 for unmuted. `*GET_MUTE=3` replies `*MUTE=0` or `*MUTE=1` without the channel number in that reply. `*SET_GAIN=1,0,-98` sets channel 1 to -9.8 dB. The middle field must be 0. The gain field is tenths of a dB, from -990 to 150. `*SET_DELAY=1,0,480` is the manual's example for 5 ms, counted in samples at 96 kHz. Z runs from 0 to 96000, except on LINUS 5-C and LINUS 10-C, where the manual limits a channel to 200 ms and Z to 0 through 19200.

`*SET_POWER=1,3` turns a capable amplifier on after 3 seconds. The delay is ignored when going to standby, and the manual says you still send the second field, as 0. The delay is a positive integer up to 30. Standby is listed for LINUS14, LINUS 14D, LINUS12C, LINUS5-C, and LINUS10-C. In that same section the page says LINUS 10 and LINUS CON cannot be remotely controlled, because of the hardware. `*CLEARGROUP` clears tuning filters and EQ and leaves speaker files, routing, gain, and delay.

LINUS6.4 is the other document. Commands are one JSON object per UDP datagram on port 6791, and the page says they apply from firmware v1.5. SET commands are acknowledged. GET replies go to the sender's IP and to the originating UDP port. The "not both" rule is repeated. `{"command":"set_channel_mute","channel":3,"enable":true}` is the mute example. `{"command":"set_channel_gain","channel":1,"gain":0.0}` writes gain in dB, not in tenths. Snapshots are files in folders. The path starts with the slot, a slash, the slot again, one space, then the name padded to 20 characters with blanks, and those blanks must not be trimmed. The example path is `20/20 Test` plus the padding spaces. The 21st folder is the live state set from LINUS Control. A bad path comes back as `"response":"unknown snapshot"` with `"status":"Error"`.

## How to set it up

1. Read the model first. LINUS14, LINUS12C, LINUS10-C, LINUS5-C, and LINUS CON use ASCII on UDP 3000. LINUS6.4 uses JSON on UDP 6791, from firmware v1.5. Do not send the ASCII strings to 6791.
2. Commission and save snapshots in LINUS Control, then take LINUS Control off the amplifiers. Both documents say not to run LINUS Control and the third-party protocol at the same time.
3. On the ASCII models, send `*LOADSNAPSHOT=3` to one amplifier's IP, or to the subnet broadcast if the whole system should load it. The page's broadcast examples are `192.168.1.255` on a `255.255.255.0` subnet and `192.168.255.255` on a `255.255.0.0` subnet. There is no acknowledgement. Read it back with `*GET_ACT_SNAPSHOT`.
4. Mute or trim with `*SET_MUTE=2,1` and `*SET_GAIN=1,0,-98`. Keep the gain's middle field at 0, and remember the third field is tenths of a dB. On LINUS6.4, send `set_channel_mute` or `set_channel_gain` and wait for `"status":"OK"`.
5. Leave `*CLEARGROUP` and `set_group_clear` off a tuned system. The ASCII page says that command zeroes filters and EQ. Leave `*CHANGEIP` for a maintenance window: the new IP must be 15 characters, so `192.168.1.1` is sent as `192.168.001.001`.

Source: [3rd Party Control Protocol](https://codaaudio.com/docs/manuals/linus-control/third_party_control.html) and [3rd Party Control Protocol for LINUS6.4](https://www.codaaudio.com/docs/manuals/linus-control/third_party_linus64.html).

## FAQ

### Does `*SET_MUTE` get an answer?
No. The ASCII document says SET commands are not acknowledged. `*GET_MUTE=3` does get a reply, and that reply is `*MUTE=0` or `*MUTE=1` with no channel number in it. LINUS6.4 is the other document: SET commands there are acknowledged, and a mute reply includes `"status":"OK"`.

### Can LINUS Control stay connected while the UDP remote runs?
The ASCII page and the LINUS6.4 page both say the amplifiers should be controlled by LINUS Control or by the third-party protocol, not both.

### Is the LINUS6.4 gain field in tenths of a dB?
No. The LINUS6.4 example sends `"gain":0.0` as dB. Tenths of a dB are the ASCII document's `*SET_GAIN` third field, where `-98` means -9.8 dB.
