---
title: "Feed a zactrack actor position over OSC"
slug: feed-a-zactrack-actor-position-over-osc
category: "Lighting"
tools: ["zactrack", "OSC"]
difficulty: Intermediate
source_url: https://manual.zactrack.com/3.25.4/en/system-overview/communication-protocols/open-sound-control--osc-.html
labels: ["Commercial product"]
summary: "zactrack 3.25.4 takes /zactrack/tracker/5/position/xyz as three floats. Enable OSC input first. The packet is unicast to an IP and port you choose."
---

## What it does

The zactrack manual for 3.25.4 documents OSC as both an input and an output. As an output it can send coordinates or trigger commands, through OSC fixture types you build or pick from presets. As an input it can assign fixtures or change settings, and it can accept a position that becomes an actor.

The virtual-tracker input is the address the page prints in full. A controller sends an address of the form `/zactrack/tracker/%EUI%/position/%AXES%`. The axis values are OSC arguments of type float. EUI is the ID of the position. The number of axes in the address has to match the number of arguments. The page's example for all three axes with EUI 5 is `/zactrack/tracker/5/position/xyz`, sending three float numbers. Once that input is received, the virtual tracker appears in the Actor list and can be added to a new or existing actor.

The networking section says OSC commonly uses unicast, so a destination IP and a port number are required. Its example is zactrack sending to 192.168.0.100 from an interface at 192.168.0.99 with netmask 255.255.255.0. OSC input and output have to be turned on in System Settings, on compatible addresses and subnets. The virtual-tracker section does not print a default port for that input.

The same page says basic system status can be sent over OSC at a fixed rate of 1 Hz, independent of fixture-type OSC output, and turned on in System Settings. That status reports how many actors, anchors, and trackers are currently online. Show Settings can also take a control input of DMX or OSC for scene and terrain. The manual's show-control table lists scene selection and terrain selection. The OSC page says fixture, actor, and show-control syntax are in the manual's tables. This entry uses only the virtual-tracker address, which the page writes out as text.

[Follow BlackTrax beacons over RTTrPM](/use-cases/follow-blacktrax-beacons-over-rttrpm) and [Read PosiStageNet tracker positions](/use-cases/read-posistagenet-tracker-positions) are other tracking feeds. This one is the path into zactrack.

## How to set it up

1. In zactrack System Settings, turn OSC input on. Put the sender on a subnet zactrack can use. The manual's unicast example is a zactrack interface at 192.168.0.99, netmask 255.255.255.0, sending to 192.168.0.100.
2. Send the virtual-tracker message to the zactrack machine. The OSC page does not name a default port for this input. It does say the transport it describes is unicast, and that OSC input has to be enabled before a tracker appears.
3. Use `/zactrack/tracker/5/position/xyz` with three float arguments when the position ID is 5 and you are sending x, y, and z. Change the EUI and the axis letters together, and keep the argument count equal to the number of axes named in the address.
4. In the Actor list, add the virtual tracker that appears to a new or existing actor.
5. If you also want a slow health signal out of zactrack, turn on the system-status OSC output in System Settings. The page says that output is 1 Hz and reports online actors, anchors, and trackers.

Source: [zactrack OSC, manual 3.25.4](https://manual.zactrack.com/3.25.4/en/system-overview/communication-protocols/open-sound-control--osc-.html).

## FAQ

### What does the example address send?
`/zactrack/tracker/5/position/xyz` with three floats. The 5 is the position ID. The page says the number of axes has to match the number of float arguments.

### Is there a default port?
The OSC page does not print one for this input. It says OSC here is unicast, so you set the destination IP and port, and you enable OSC input in System Settings.

### Does the 1 Hz status replace fixture OSC?
No. The page says the status output works independently from fixture-type OSC output, and that it is activated in System Settings.
