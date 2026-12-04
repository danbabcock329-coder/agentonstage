---
title: "Drive VDMX controls over OSC on port 1234"
slug: drive-vdmx-controls-over-osc-on-port-1234
category: "LED/Video"
tools: ["VDMX", "OSC"]
difficulty: Intermediate
source_url: https://docs.vidvox.net/vdmx/vdmx_preferences
labels: ["Commercial product"]
summary: "VDMX6 opens one OSC input on port 1234 and announces it with Bonjour. A control's Receive tab is the address it listens on. Regex matching is off by default."
---

## What it does

VIDVOX's VDMX preferences page, opened from the VDMX6 menu, is where OSC input and output ports are created. The preferences file it names is `/Users/yourusername/Library/Preferences/com.vidvox.VDMX6.plist`.

On the OSC Input Ports tab, VDMX creates a single OSC input that uses port 1234. That input is announced with Bonjour, so other apps that support it can see the port as a destination. Double-click the port to change it. The same tab has buttons to create or delete ports. A separate checkbox, Regex-based wildcard address space, turns regex matching on or off for addresses VDMX receives. The page says the vast majority of users have no use for it, and that it is disabled by default. When it is on, an incoming address that contains a regex string is dispatched to every OSC address in VDMX that satisfies the query. Output Ports is the other direction. VDMX creates OSC outputs automatically for software or hardware on the network that uses Bonjour.

The address a slider or button listens on is not a fixed dictionary. VIDVOX's tutorial on setting a MIDI, OSC, or DMX address says you open the UI Inspector, use the Receive tab, and add a receiver with the plus button. Click the text string and type the address path. The same tutorial says the sub-inspector can invert a slider with Invert Val.

The same preferences page documents Art-Net next to OSC. The ArtNet Network menu picks the network device. Dedicated Input Ports sets how many input universes to receive, each with a SubNet and Universe, and those ports are visible to other Art-Net controllers on the network. Dedicated Out Ports is the send side. The Network Browser lists other devices broadcasting on the Art-Net network, and Auto Setup Inputs and Outputs configures VDMX from what it detects.

[Set Resolume layer opacity over OSC](/use-cases/set-resolume-layer-opacity-over-osc) is a media-server path with fixed addresses. VDMX's addresses are the ones you type onto each control.

## How to set it up

1. Open VDMX Preferences from the VDMX6 menu and select OSC. Confirm an input exists on port 1234, or double-click that row and type the port you will actually send to.
2. Leave Regex-based wildcard address space off unless you mean to fan one incoming address out to every match. The preferences page says it is disabled by default.
3. Inspect the slider or button you want to drive. On the Receive tab, add a receiver and type the OSC address path. Use Invert Val in the sub-inspector if the direction of the control should be flipped.
4. Send OSC to that port and that address from the assistant or cue software. If the sender is another Bonjour app, the preferences page says VDMX announces the input so it can be seen as a destination.
5. For DMX, stay on the same preferences window, open DMX, set the Art-Net network device, and set Dedicated Input Ports or Dedicated Out Ports with the SubNet and Universe for each. The page says those ports are visible to other Art-Net controllers on the network.

Source: [VDMX preferences](https://docs.vidvox.net/vdmx/vdmx_preferences) and [setting an OSC address on a control](https://vdmx.vidvox.net/tutorials/manually-setting-a-midi-osc-or-dmx-address-for-a-slider-or-button).

## FAQ

### What port does a new VDMX project listen on?
The preferences page says VDMX creates a single OSC input on port 1234. Double-click the row to change it.

### Is there a built-in address for opacity or a layer?
Not on this page. You type the address onto the control's Receive tab. The sender has to use that same path.

### What does the regex checkbox do?
When it is on, an incoming address that contains a regex string is delivered to every VDMX address that matches. The page says it is off by default.
