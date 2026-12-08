---
title: "Drive ATEM, HyperDeck, Videohub and Ultimatte with bmdctl"
slug: drive-atem-hyperdeck-videohub-and-ultimatte-with-bmdctl
category: "LED/Video"
tools: ["bmdctl", "Blackmagic ATEM", "Blackmagic HyperDeck", "Blackmagic Videohub", "MCP"]
difficulty: Intermediate
source_url: https://github.com/lucas-romanenko/bmdctl
summary: "bmdctl drives ATEM, HyperDeck, Videohub and Ultimatte over their own protocols. Its MCP server has 22 command-group tools, plus list_hosts and wait_for_change. ATEM is UDP 9910."
---

## What it does

bmdctl is one binary for Blackmagic ATEM switchers, HyperDeck recorders, Videohub routers and Ultimatte keyers. The README says it speaks each device's own protocol, UDP 9910 to an ATEM and TCP to the others, with no Blackmagic SDK, driver or ATEM Software Control. A background engine keeps a session open. The same commands are also served over HTTP and to an AI agent over MCP.

`bmdctl mcp` is a stdio server. [docs/AGENTS.md](https://github.com/lucas-romanenko/bmdctl/blob/main/docs/AGENTS.md) describes twenty-two tools, one per command group, plus `list_hosts` and `wait_for_change`. A cut is `atem_switching` with subcommand `cut`. HyperDeck transport is `hyperdeck_transport`. A Videohub route is `videohub_routing`. Ultimatte profile and network calls are `ultimatte_profile` and `ultimatte_network`. A result status is `confirmed`, `sent`, `already` or `rejected`, and `changed` lists each value before and after. The server talks only to the program that started it. That stdio session has no authentication.

Destructive subcommands do nothing unless the call passes `confirm: true`. The page names `atem_system` video-mode, startup save and startup clear; `atem_media` clear and clear-unlocked; `atem_macro` delete; and `atem_profile` restore. Uploading over a used still or macro slot is gated the same way. The README intro says the project has been run on an ATEM, a HyperDeck and an Ultimatte, and that Videohub is ported but not yet run on a router. AGENTS.md says the MCP server has been run against a switcher, and that Claude Desktop has not been tried. Hardware notes live in docs/HARDWARE.md.

## How to set it up

1. Install the binary. The README's macOS and Linux path is the install script, checked against the release `checksums.txt`. Windows uses the Scoop manifest in the repo. Debian, Ubuntu and Fedora use the `.deb` or `.rpm` from the latest release. The Docker image `ghcr.io/lucas-romanenko/bmdctl` runs the engine and the HTTP API. With Go 1.27, `go install github.com/lucas-romanenko/bmdctl/cmd/bmdctl@latest`.
2. Add a device once. `bmdctl connect 192.168.1.20` asks what answers at that address, saves it under its own name, and makes it the default. The engine starts on the first tool call.
3. For Claude Code, the documented line is `claude mcp add --transport stdio bmdctl -- bmdctl mcp`. Claude Desktop needs the binary's full path in `claude_desktop_config.json`, because a desktop app does not see the shell PATH, then a restart.
4. Read status before a cut. The README's sample session uses `bmdctl preview cam3` and `bmdctl cut`. Over MCP that cut is `atem_switching` with subcommand `cut`. Leave `confirm: true` for the destructive subcommands listed above.

Source project: [lucas-romanenko/bmdctl](https://github.com/lucas-romanenko/bmdctl). The same docs are published at [lucas-romanenko.github.io/bmdctl](https://lucas-romanenko.github.io/bmdctl/).

## FAQ

### Does a cut require confirm: true?
The destructive list in docs/AGENTS.md is video-mode, startup save, startup clear, media clear, macro delete and profile restore. `cut` is an `atem_switching` subcommand and is not on that list. The skill shipped beside the server tells the agent to say what is on air before a cut.

### Has Videohub been run on a router?
The README intro says Videohub is ported and not yet run on a router. The same README points hardware results at docs/HARDWARE.md. AGENTS.md says the MCP server has been run against a switcher.
