---
title: "Cut a RØDECaster Video scene from Companion"
slug: cut-a-rodecaster-video-scene-from-companion
category: "LED/Video"
tools: ["RØDECaster Video", "Bitfocus Companion", "OSC", "TCP"]
difficulty: Intermediate
source_url: https://github.com/bitfocus/companion-module-rode-rcv/blob/main/companion/HELP.md
summary: "Companion module rode-rcv 1.8.0 needs Companion 4.1.0 or newer. It opens TCP port 10024. A cut is /actionCut with argument 1, and communications start off."
---

## What it does

Bitfocus Companion module `rode-rcv`, version `1.8.0` in `package.json` on the repository's main branch, controls a RØDECaster Video. The README says Companion v4.1.0 or higher is required. The help file lists actions for control buttons, input sources, scene sources, media sources, overlay sources, audio level gain and mute, master audio delay, transition type and time, auto switching, the logo watermark, frame rate, keying on inputs, video outputs, media overlay and input banks, switching mode, and system commands that include shutdown and reboot.

The connection fields in `src/modules/config.ts` are an IP address, default `127.0.0.1`, and an Enable Communications checkbox that defaults to off. `createClient` in `src/modules/oscController.ts` opens a TCP socket. The port argument defaults to `10024`. Each message is a 4-byte little-endian length followed by an OSC packet. When the socket connects, the callback calls `getRCVInfo`, then sends `/show` and `/remote`. About 1.5 seconds later, `sendInitCommands` sends `/device/refresh`, `/show`, and `/device` if the socket is still up. A 10-second timer repeats `/device/refresh` and `/device`.

Control Buttons is the action whose choices include Button Cut and Button Auto. Button Cut is wired to `CUT_BUTTON_DIRECT`, which is `/actionCut` with argument `1`. Button Auto is `/actionAuto` with argument `1`. The same command file also defines `/device/button` with `105` and `1`, and `/device/button` with `106` and `1`. Those are `CUT_BUTTON` and `AUTO_BUTTON`. The Control Buttons choices use the direct addresses, not those button-id messages.

Scene Buttons lists Scene A through Scene G. Scene A sends `/device/scene` with `1`. Scene G sends `/device/scene` with `7`. The variable field on that action says the number must be from 1 to 7, and the callback returns without sending when the number is outside that range. `buttonList_Models` is a blacklist. Models `RCVS` and `RCVC` drop scenes 6 and 7, inputs 5 and 6, and the matching media and overlay buttons. Model `RCV` has an empty blacklist.

The Transitions action can change the transition or the time. Fade is `/show/transition` with the string `fade`. Change Time is labeled in milliseconds. A value below 0 is sent as 0, and a value above 60000 is sent as 60000, on `/show/transition_time`. The Frame Rate action labels its choices 23.98, 24, 25, 29.97, 30, 50, 59.94, and 60. The arguments `frameRateList` sends on `/show/frameRate` for those choices are `23`, `24`, `25`, `29`, `30`, `50`, `59`, and `60`. System Commands offers Refresh State, Shutdown, and Reboot. Shutdown and Reboot show the text `WARNING: Running this action will immediately execute the command on the device!` Shutdown sends `/shutdown` with `153246`. Reboot sends `/reboot` with `153246`.

The help file's feedbacks are booleans, so they can drive triggers. Control, input, scene, media, and overlay feedback include PGM, PVW, Idle, and Unavailable. Name variables run `$(RCV:input_1_name)` through `$(RCV:input_6_name)`, and `$(RCV:scene_A_name)` through `$(RCV:scene_G_name)`, with the same A–G pattern for media and overlay. Show variables include `$(RCV:show_name)`, `$(RCV:stream_timecode)`, `$(RCV:record_timecode)`, and `$(RCV:transition_time)`. The help file prints `$(RCV:master_live_L` and `$(RCV:master_live_R` without a closing parenthesis.

## How to set it up

1. Use Companion v4.1.0 or higher. In the Modules menu, search for RCV and install the version you want. The README's pre-4.0 path is a `companion-plugins` folder, the release zip extracted to `companion-module-rode-rcv`, and the launch-window developer modules path pointed at `companion-plugins`. Package `rode-rcv` on main is `1.8.0`.
2. In the connection, enter the switcher's IP address. The field default in `config.ts` is `127.0.0.1`. Check Enable Communications. That checkbox defaults to off, and `setupOscClient` opens the socket only when communications are enabled and the IP passes the module's IP check. An empty or invalid IP sets the status to Bad Config.
3. The client connects with TCP to port `10024`. Wait until the instance status is Ok. The connect log line is `Connected to OSC server at <ip>:10024`. The connect callback calls `getRCVInfo`, then sends `/show` and `/remote`.
4. Add a Control Buttons action and choose Button Cut. That choice sends `/actionCut` with argument `1`. Add a Scene Buttons action and choose Scene A. That choice sends `/device/scene` with `1`. Scene G is `7`. On models `RCVS` and `RCVC` the blacklist removes Scene F and Scene G. A Transitions action set to Change Time sends milliseconds on `/show/transition_time`, clamped to 0 through 60000.
5. System Commands includes Shutdown and Reboot. Both show `WARNING: Running this action will immediately execute the command on the device!` The shutdown message is `/shutdown` with `153246`. Reboot is `/reboot` with `153246`. Refresh State sends `/show` and `/device/refresh`.

Source: [companion-module-rode-rcv HELP.md](https://github.com/bitfocus/companion-module-rode-rcv/blob/main/companion/HELP.md) and the [README](https://github.com/bitfocus/companion-module-rode-rcv/blob/main/README.md), main branch, package `rode-rcv` `1.8.0`. The port, action labels, and addresses above are from [`src/modules/oscController.ts`](https://github.com/bitfocus/companion-module-rode-rcv/blob/main/src/modules/oscController.ts), [`src/modules/config.ts`](https://github.com/bitfocus/companion-module-rode-rcv/blob/main/src/modules/config.ts), [`src/modules/commands.ts`](https://github.com/bitfocus/companion-module-rode-rcv/blob/main/src/modules/commands.ts), [`src/actions/actions.ts`](https://github.com/bitfocus/companion-module-rode-rcv/blob/main/src/actions/actions.ts), and [`src/modules/constants.ts`](https://github.com/bitfocus/companion-module-rode-rcv/blob/main/src/modules/constants.ts).

## FAQ

### Does the help file name the port?
The help file lists actions, feedbacks, and variables. It does not print a port. `createClient` defaults the TCP port to `10024`, and the connection fields are the IP address and Enable Communications.

### What does Button Cut send?
The Control Buttons choice titled Button Cut uses `CUT_BUTTON_DIRECT`: `/actionCut` with argument `1`. Button Auto uses `/actionAuto` with argument `1`. `commands.ts` also defines `/device/button` with `105` and `1`, and the Button Cut entry's id is `105`. The action sends the direct address. Scene A sends `/device/scene` with `1`.

### Why do two meter variables look unfinished?
The help file prints `$(RCV:master_live_L` and `$(RCV:master_live_R` with no closing parenthesis, each tagged `(db)`. The channel pattern on the next lines is `$(RCV:<channel>-<mix>_setlevel)`.
