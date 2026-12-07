---
title: "Control Modul8 layers with OSC keywords"
slug: control-modul8-layers-with-osc-keywords
category: "LED/Video"
tools: ["Modul8", "OSC"]
difficulty: Intermediate
source_url: http://www.garagecube.com/documentation/modul8/manual/modul8_manuel_FR.pdf
labels: ["Commercial product"]
summary: "Modul8's OSC global module takes /md8key/ctrl_layer_alpha/1 for layer 1. Use 0 for the selected layer and -1 for every layer. Keywords Browser lists the rest."
---

## What it does

GarageCube's Modul8 user manual, in the TouchOSC section, documents a downloadable module named OSC (global). It is two panels. Keyword Listener receives messages and shows the computer's IP address, which is the address the manual says to enter in the sending app. Turning its active control on changes that control from blue to orange, and Modul8 then answers the sender. Feedback Sender has a Target IP field for the other device. With that side active, moving a layer opacity slider in Modul8 updates the matching control on the sender.

The manual's worked address is `/md8key/ctrl_layer_alpha/1`. That is the Modul8 keyword `ctrl_layer_alpha` for layer 1. For layer control, the manual says -1 affects every layer, 0 is the selected layer, and 1 through 10 are the individual layers. The main-interface parameters are what this module reaches. The same section says it does not assign controls onto other modules, and it points at TouchOSC's MIDI tab for that.

The keyword list is not printed in that section. The manual says to open Modules, Keywords Browser. The list is sorted in columns, and selecting one keyword shows its options at the bottom of the window. It points at chapter 11 for the browser itself.

A later English modules manual describes a second path, added in Modul8 2.9: native OSC from Modul8, Preferences, OSC. Input is announced over Bonjour for TouchOSC, Vezér, and other apps. A module script receives a message when `type == 'OSC'`. The param object then has `address`, `args`, and `timestamp`. `modul8.sendOSC` sends one or more values, and the manual's first example is `modul8.sendOSC("/yourmessage", 4.1)`. If OSC is not enabled in Preferences, the modules manual says those calls do not work. That page does not print the `/md8key/` addresses, and the user manual does not print a port number for the OSC (global) module.

## How to set it up

1. Install the OSC (global) module from GarageCube's online module library, which is where the user manual says it is downloaded. Open Keyword Listener and read the computer's IP. Turn active on and confirm the control goes from blue to orange.
2. In the sending layout, set a fader's address to `/md8key/ctrl_layer_alpha/1` for layer 1. Use `/0` at the end for the selected layer, or `/-1` for every layer. The manual's numbers 1 through 10 are the layer positions.
3. Open Modules, Keywords Browser before inventing a second address. Pick the keyword there, and read the options shown for it.
4. If you also need Modul8 to emit OSC from a module script, that is the 2.9 Preferences path. Enable OSC in Modul8, Preferences, OSC. The modules manual says Bonjour announces the input, and that `modul8.sendOSC` does nothing until that preference is on.
5. Keep the first pass on layer opacity. The user manual says this OSC module covers the main interface, and that other modules are outside that address scheme.

Source: [Modul8 user manual, TouchOSC / OSC (global)](http://www.garagecube.com/documentation/modul8/manual/modul8_manuel_FR.pdf) and [Modules manual, section 42](https://www.garagecube.com/documentation/modul8/modules_manual/).

## FAQ

### Does the user manual print the OSC port?
No. Keyword Listener shows the computer's IP, and the manual tells you to use that address in the sending app. It does not print a port. The 2.9 modules manual says native input is announced over Bonjour and also does not print a port.

### Is `/md8key/ctrl_layer_alpha/0` layer 1?
No. The user manual's example `/md8key/ctrl_layer_alpha/1` is layer 1. For layer control it says 0 is the selected layer, -1 is every layer, and 1 through 10 are the individual layers.

### Will the same address drive a custom module's slider?
The user manual says the OSC module can control the main interface, and that it does not assign TouchOSC controls onto other modules. It points at MIDI for that. Keywords Browser is the list of main-interface keywords.
