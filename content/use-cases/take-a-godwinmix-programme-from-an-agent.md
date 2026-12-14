---
title: "Take a GodwinMix programme from an agent"
slug: take-a-godwinmix-programme-from-an-agent
category: "LED/Video"
tools: ["GodwinMix", "MCP", "HTTP"]
difficulty: Beginner
source_url: https://github.com/psmux/GodwinMix
summary: "GodwinMix is one binary that is the switcher, the gmx CLI, and the MCP server. With the app open on the same machine, godwinmix mcp needs no address and no token."
---

## What it does

GodwinMix is an open-source live video mixer. The README says one Rust binary is the server, the `gmx` command, and the MCP server, and that the browser UI uses that same public API. With the app already open on this computer, an MCP client does not need an address or a token. Before it acts, the agent is given one labelled still of every source plus the programme output.

The README's worked examples are a lower third, a score bug that reads a local JSON URL, and a cut away from a camera the agent has decided is dead. Studio mode keeps the next shot in preview and the viewers' picture on the programme, with fade, wipe, and dip. NDI and SRT are first-party plugins in the installer. An OBS scene collection can be imported. The project was called LiveboxMix until 0.2. The licence is Apache 2.0, and the README says GodwinMix is not part of the OBS Project.

The same README points at separate how-tos for Companion and Stream Deck, and for OSC and tally. Those pages are where the button and tally wiring lives. This entry stays on the agent connection the README prints in full.

## How to set it up

1. Download the Windows, macOS, or Linux build from the project's releases and open it. The README says there is no account and nothing else to install for that desktop path.
2. Register the server. The Claude Code line is `claude mcp add godwinmix -- godwinmix mcp`. `godwinmix skill install --for claude` is the matching skill install, and the README's comment also names opencode, pi, codex, and gemini. Or skip the shell: Help → Connect an AI agent has a Set up button for Claude Code, opencode, pi, Codex, Gemini CLI, Cursor, and VS Code.
3. Ask for a graphic or a take, and check the programme picture. The README says the agent is supposed to look at that picture before it answers. The same actions exist on the CLI: `gmx ctl status`, `gmx ctl source add`, and `gmx ctl take` with the source name.
4. For a headless trial, the compose example in the README serves the mixer at `http://localhost:8080` and the programme at `http://localhost:8888/live/program`. The published-image example binds port 8080 on `127.0.0.1` and sets `GODWINMIX_TOKEN`. Read `deploy/README.md`, which the README names for the token, TLS, and the firewall, before that port is reachable from another machine.

Source: [psmux/GodwinMix](https://github.com/psmux/GodwinMix)

## FAQ

### Does the agent need a URL on the show laptop?
No, not when GodwinMix is open on that same machine. The README says the agent then needs no address and no token.

### Is the mixer OBS with a new name?
No. The README says GodwinMix is not affiliated with the OBS Project. The OBS name appears because the importer reads an OBS scene collection.
