---
title: "Send Art-Net and sACN looks from an assistant with LuxDMX"
slug: send-art-net-and-sacn-looks-from-an-assistant-with-luxdmx
category: "Lighting"
tools: ["LuxDMX", "Art-Net", "sACN", "MCP"]
difficulty: Intermediate
labels: ["Commercial product", "Experimental"]
source_url: https://github.com/raydeoliveira/luxdmx
summary: "LuxDMX is a macOS and Linux CLI and stdio MCP server for Art-Net 4 on UDP 6454 and sACN on UDP 5568. Raw channel writes are free. Gel and multi-universe scene writes are the $29 Pro tier."
---

## What it does

LuxDMX discovers and controls fixtures that speak Art-Net 4 on UDP port 6454 or ANSI E1.31 sACN on UDP port 5568. `luxdmx mcp` starts a stdio MCP server. The README's free column includes `probe`, the fixture and gel lists (10 cinema profiles and 16 Lee/Rosco gels), `solve` for gel and CCT math, a raw-channel or two-channel CCT and dimmer apply on one universe, dry-run, `watch`, `restore`, read-only and dry-run MCP tools, and live raw-channel `apply_dmx` plus `restore_universe` when the call passes `confirm: true`. Live apply with a gel, a duv tint, or a multi-emitter fixture, a multi-universe scene file, and the Pro MCP write tools are marked Pro at $29.

Release binaries are macOS Apple Silicon on macOS 14 or newer, and Linux x86_64 with glibc 2.35 or newer. The hardware note says physical third-party Art-Net and sACN fixtures have not been attached to that host. The checks it describes, including `luxdmx mcp` stdio JSON-RPC, run on loopback. It says to test a live universe with `--dry-run` and `probe` first. A live apply without `--yes` re-sends the look during a confirm window, 15 seconds by default, then keeps or reverts it. `--yes`, and MCP `confirm: true`, skip that window, so there is no auto-revert. A non-interactive stdin refuses live output unless `--yes` or `--dry-run` is passed.

The commercial binary is Free Core plus Pro. `LUXDMX_EDITION=oss` is a source build the README describes as having no license code and no network calls. On the commercial edition, the only traffic that leaves the LAN is the Pro license check to `api.polar.sh`.

## How to set it up

1. Install with `brew install raydeoliveira/tap/luxdmx`, or unpack the v0.2.1 release tarball and check `SHA256SUMS.txt`. `luxdmx --version` confirms the binary.
2. `luxdmx probe --timeout-ms 300 --json` lists interfaces and any Art-Net nodes that answer. `luxdmx solve --gel L201 --dim 80 --fixture aputure-600c-rgbww --json` computes slot values and sends no UDP.
3. Preview with `luxdmx apply --proto sacn --universe 1 --cct 4600 --dim 50 --dry-run --json`. A live raw write in the README is `luxdmx apply --proto sacn --universe 1 --channels 1=255,2=128 --confirm-timeout 15 --json`.
4. Start the MCP server with `luxdmx mcp`. The README names Claude Code, Codex, Cursor and Antigravity as stdio clients for that process.

Source project: [raydeoliveira/luxdmx](https://github.com/raydeoliveira/luxdmx)

## FAQ

### Has LuxDMX been run on a real fixture?
The README says physical third-party Art-Net and sACN fixtures have not been attached to that host, and that the automated tests run on loopback. It says to use `--dry-run` and `probe` before a live universe.

### What does the $29 Pro tier add?
The capability table marks live gel, duv and multi-emitter fixture applies, multi-universe scene files, and the Pro MCP write tools as Pro. Raw-channel apply, dry-run, solve, probe and restore stay in the free column.
