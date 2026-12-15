---
title: "Run LumiNode Play cues from Companion"
slug: run-luminode-play-cues-from-companion
category: "Lighting"
tools: ["Luminex LumiNode", "Luminex LumiCore", "Bitfocus Companion"]
difficulty: Intermediate
source_url: https://github.com/bitfocus/companion-module-luminex-luminode/blob/main/companion/HELP.md
summary: "Companion module LumiNode 2.0.0 reaches a LumiNode or LumiCore on firmware 2.5.0 or later. Play Go takes the next cue. The current snapshot feedback is red, and the next cue is orange."
---

## What it does

The help file for Bitfocus Companion module `LumiNode`, version `2.0.0` in `package.json` on the repository's main branch, controls Luminex LumiNode and LumiCore processors. It says the module should work with all models of either family. Firmware 2.5.0 and later should work. Some actions or feedbacks may not work on earlier firmware. The node has to be reachable on the Companion network. Configuration is the IP address of the device's web interface, plus the password when authentication is enabled on the device.

Play Control sends `go`, `forward`, `back`, and `reset`. The preset text spells the same four out: Play Go plays the next cue, Play Forward moves the next cue forward, Play Back moves the next cue back, and Play Reset resets players to the first cue. Play Snapshot plays one snapshot. Record snapshot records one snapshot for a show. Recall a profile is a separate general action.

Playing Cue feedback uses a red background when `snapshot_id` is the current snapshot. Next Cue uses an orange background when `snapshot_id` is the next snapshot. Variables include `current_snapshot`, `next_snapshot`, and `active_profile_name`, along with `short_name`, `long_name`, `serial`, `mac_address`, `device_type`, `nr_dmx_ports`, `nr_processblocks`, `current_version`, and `alternate_version`.

DMX actions acknowledge a stream-loss indication on one port or on all ports, and they trigger RDM discovery the same way. The global DMX feedback is red if at least one port has stopped transmitting. If none have stopped and at least one port is in the orange state, the feedback is orange. Process-block selected-input feedback shows the selected input, or N/A when none is selected. The help says that feedback is only useful in BACKUP and SWITCH merge modes. Firmware 2.7.1 and newer adds process-block name, color, and mode variables. Firmware 2.8.0 and newer adds the selected-input and per-source variables, plus a stream-activity variable per DMX port.

The help says process-block variables can update often, and that many process engines updating variables can slow Companion, so the connection can limit how many engines get variables. Identify, Reboot, and Reset are general actions, separate from Play.

## How to set it up

1. Use firmware 2.5.0 or later. In the Companion connection, enter an IP address that opens the node's web interface. If authentication is on, enter that password.
2. Read `active_profile_name`, `current_snapshot`, and `next_snapshot` before a take. Recall a profile from the profile-slot presets when the show is stored as a profile.
3. Play Go takes the next cue. Play Snapshot takes the snapshot you name. That button is red while the snapshot is the current one and orange while it is the next cue. Play Back and Play Forward move which cue is next. Play Reset returns the players to the first cue.
4. If process-block variables are on, cap how many engines the connection tracks. The help gives that cap because the updates can load Companion. Use selected-input feedback for BACKUP and SWITCH modes. Keep Reboot and Reset off the playback page. They are listed as their own general actions.

Source: [companion-module-luminex-luminode HELP.md](https://github.com/bitfocus/companion-module-luminex-luminode/blob/main/companion/HELP.md), main branch, package `LumiNode` `2.0.0`.

## FAQ

### Does Play Go recall snapshot 3?
Play Go plays the next cue. Play Snapshot plays the snapshot you choose. Red feedback means that `snapshot_id` is the current snapshot. Orange feedback means it is the next one. `current_snapshot` and `next_snapshot` are the variables for those two.

### Which firmware adds process-block names?
The help says 2.5.0 and later should work, and that some actions may be missing before that. Process-block name, color, and mode variables are listed for 2.7.1 and newer. Selected-input and per-source variables are listed for 2.8.0 and newer.
