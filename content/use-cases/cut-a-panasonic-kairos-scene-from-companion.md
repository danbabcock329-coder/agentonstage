---
title: "Cut a Panasonic KAIROS scene from Companion"
slug: cut-a-panasonic-kairos-scene-from-companion
category: "LED/Video"
tools: ["Panasonic KAIROS", "Bitfocus Companion", "TCP"]
difficulty: Intermediate
source_url: https://github.com/bitfocus/companion-module-panasonic-kairos/blob/main/companion/HELP.md
summary: "Companion module panasonic-kairos 5.0.0-beta.1 needs TCP port 3005 and REST port 1234 together. The help file's raw cut example is SCENES.Main.cut."
---

## What it does

The help file for Bitfocus Companion module `panasonic-kairos`, version `5.0.0-beta.1` in `package.json` on the repository's main branch, controls a Panasonic KAIROS. It opens two connections and says it needs both. TCP, default port 3005, lists scenes, layers, sources, AUXes, snapshots, and macros, and it carries almost every action and all live state. REST, default port 1234, covers scene actions and multiviewers, which the help says TCP does not offer, and it recognizes buttons saved by older module versions. The defaults table is host `192.168.10.10`, TCP port 3005, REST port 1234, username `Kairos`, and an empty password. In KAIROS Creator the REST API mode is Basic, with the same username and password entered in the module. The connection turns green once both sides are up, and the action lists fill in a few seconds later. Edits made on the KAIROS update the connection.

Scenes - Cut and Scenes - Auto Transition cut or auto-transition a scene. The advanced action sends a raw TCP command. The help's examples are `SCENES.Main.cut` and `SCENES.Main.Layers.Background.sourceA=IP1`. Layers - Set Source sets source A or B of a layer. AUX - Set Source sets an AUX. The help says the source list includes every AUX's sources, but each AUX accepts only its own, and the mixer refuses any other. An AUX is stored by a fixed name such as `NDI-AUX1`, which still works if that AUX is renamed. Snapshots - Recall recalls a scene snapshot. Multiviewers - Recall Preset recalls a multiviewer preset. The macro actions play, stop, record, or stop recording a global, scene, or panel macro. Players - Control covers RAM recorders `RR1`–`RR8`, clip players `CP1`–`CP2`, and audio players `AP1`–`AP16`. Audio - Mute Master and Audio - Mute Channel cover the master and channels 1–16.

Names match exactly, including case. Inputs, AUXes, and multiviewers are stored by fixed name (`IP1`, `NDI1`, `NDI-AUX1`, `MV1`–`MV4`). Scenes, layers, macros, and snapshots are stored by name, so the help says the same buttons keep working on a main and a backup that run the same show after the connection address changes. Renaming an input, AUX, or multiviewer leaves the button alone. Renaming anything else breaks the buttons that use it, until that item is chosen again. Buttons saved before version 5.0 stored internal ids. On upgrade, those options become expressions that still hold the old id.

[Cut a Panasonic AV-HS6000 over its external interface](/use-cases/cut-a-panasonic-av-hs6000-over-its-external-interface) and [Cut a Panasonic AV-UHS500 over its external interface](/use-cases/cut-a-panasonic-av-uhs500-over-its-external-interface) are different switchers and different command sets.

## How to set it up

1. In KAIROS Creator, set the REST API mode to Basic. In the Companion connection, enter that username and password. The help's defaults, if the frame is still on them, are host `192.168.10.10`, TCP port 3005, REST port 1234, username `Kairos`, and an empty password.
2. Wait until the connection is green. The help says the action lists fill in a few seconds after both sockets are up. A scene, layer, macro, or still added on the KAIROS shows up in those lists without a reconnect.
3. Cut the scene named Main with Scenes - Cut, or send the raw command `SCENES.Main.cut`. The help's source example is `SCENES.Main.Layers.Background.sourceA=IP1`. For an AUX, pick a source that AUX accepts. The help says the mixer refuses any other source.
4. Address a player as `RR1`–`RR8`, `CP1`–`CP2`, or `AP1`–`AP16`. Mute the master, or a channel stored as `Channel 1` through `Channel 16`. In an expression, a scene is `Folder/Scene`, such as `Main` or `Templates/2Box`, with the same characters and the same case the list shows.

Source: [companion-module-panasonic-kairos HELP.md](https://github.com/bitfocus/companion-module-panasonic-kairos/blob/main/companion/HELP.md), main branch, package `panasonic-kairos` `5.0.0-beta.1`.

## FAQ

### Is TCP port 3005 enough to cut a scene?
The help says scene actions and multiviewers are on the REST API, and that TCP does not offer them. The module needs both sockets. The connection turns green only after both are connected. REST defaults to port 1234.

### Does renaming a camera input break the button?
The help says an input, an AUX, and a multiviewer are stored by fixed name, so renaming the label leaves the button in place. Renaming a scene, layer, macro, or snapshot breaks the buttons that used that name, until the item is chosen again. The name match includes case.
