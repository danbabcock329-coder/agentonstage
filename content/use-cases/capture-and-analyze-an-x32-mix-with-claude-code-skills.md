---
title: "Capture and analyze an X32 mix with Claude Code scripts"
slug: capture-and-analyze-an-x32-mix-with-claude-code-skills
category: "Audio"
tools: ["Behringer X32", "Claude Code", "Python", "OSC"]
difficulty: Advanced
source_url: https://github.com/calebjedhugo/x32-control
labels: ["Experimental"]
summary: "A small Python toolkit captures the full X32 state, reports EQ, gain-staging and masking issues, and offers a dry-run mode. A Claude Code skill chains the steps into mix passes."
---

## What it does

The x32-control repo is a set of Python scripts that talk to an X32 over OSC. Its main workflow is to capture the whole mixer state (channels, buses, FX, routing, meters), then analyze the capture for EQ issues, gain staging, masking conflicts and livestream routing problems. The analysis prints JSON findings with fix commands, or a human-readable report with `--text`.

Other scripts query any parameter, sample channel levels over time with an optional clip threshold, list and load scenes, and control faders, EQ, compressor threshold and sends. The control script has a `--dry-run` mode that previews changes without sending them. The README also describes a Claude Code skill, `/x32-auto-awesome`, that runs capture, analysis and control scripts together in multiple mix-optimization passes. The repo is brand new with no stars, so check every change on the desk.

## How to set it up

1. Clone the repo and install the requirements (`behringer-mixer` and `python-osc`).
2. Copy `config.example.json` to `config.json` and set `mixer_ip`. Port 10023 is the X32 default.
3. Test with `python scripts/query.py --channel 1`.
4. Run `python scripts/session_capture.py --duration 5`, then `python scripts/analyze.py --text` while the band plays.
5. Apply suggested fixes with `scripts/control.py ... --dry-run` first, then without it. The README notes that EQ values are raw 0.0 to 1.0, where 0.75 on a fader is unity.

Source: [calebjedhugo/x32-control](https://github.com/calebjedhugo/x32-control)

## FAQ

### Does it only read, or can it change the mix?
Both. The query, monitor and capture scripts read. The control script writes, and it has a dry-run preview.

### Is the analysis a substitute for listening?
No. It reports measurable issues from captured data. Check each change in the room.
