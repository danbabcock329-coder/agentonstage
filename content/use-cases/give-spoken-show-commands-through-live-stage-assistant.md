---
title: "Give spoken show commands through Live Stage Assistant"
slug: give-spoken-show-commands-through-live-stage-assistant
category: "Show Control"
tools: ["Live Stage Assistant", "MCP", "Whisper"]
difficulty: Advanced
source_url: https://github.com/infrafast/LiveStageAssistant
summary: "Live Stage Assistant takes typed or spoken commands and hands them to MCP servers such as XMSeries-MCP and QLCPlus-MCP. Local mode uses Whisper and Piper and does not run a local LLM. The monitor listens on port 8765."
---

## What it does

Live Stage Assistant is a voice and text front end for stage MCP servers. The README's usual targets are [XMSeries-MCP](/use-cases/mix-an-x32-or-m32-from-xmseries-mcp) for Behringer X32 and XAir-style mixers, and [QLCPlus-MCP](/use-cases/press-qlc-plus-5-buttons-over-the-native-server) for QLC+ lighting. Speech in is OpenAI Whisper or local Whisper. Speech out is OpenAI, ElevenLabs, local Piper, the browser, the machine's own audio, or silence. Cloud engines are Classic, OpenAI Realtime, and Gemini Live.

Local mode is local Whisper, Piper, and the MCP command gateways. The README says that path does not need a local LLM, and that Ollama was removed after the deterministic local path was in place. The sample online profile sets `STT_LANGUAGE` to `fr`. The installer downloads the French Piper voice `fr_FR-siwis-medium`.

The operator page is the web monitor. Startup prints an address like `http://127.0.0.1:8765`, and the sample env sets `WEB_MONITOR_PORT` to 8765. If that page is reachable on a LAN or a NAS, the README says to set `WEB_PASSWORD`. A wake word is optional. The example value is `regie`. When startup finishes, a spoken line reports how many MCP tools actually connected. The README's example, if every server answered, is a French sentence that says 95 tools are available. If none connected, the line says `aucun MCP connecté`.

## How to set it up

1. Install Python 3.11 or newer, `uv`, and Node.js when the mixer or lighting server runs as a local stdio process. Clone the repo and run `./scripts/install.sh`, or `.\scripts\install.ps1` on Windows. The script creates the environment, installs Piper, and downloads `fr_FR-siwis-medium` into `data/piper`.
2. Store cloud keys only if you use them. The README's pattern is a local `OPENAI_API_KEY.txt` and `ELEVENLABS_API_KEY.txt`, and it says not to commit real keys. The selected `.env` profile points at those files.
3. Build each stage server before you start the assistant, then point `MCP_CONFIG` at them. The sample profile uses `mcp_servers.json`. The Raspberry Pi layout in the README is `/home/pi/LiveStageAssistant` next to `/home/pi/XMSeries-MCP` and `/home/pi/QLCPlus-MCP`, with `npm ci` and `npm run build` in each MCP repo.
4. Start `.venv/bin/python -m voice_assistant.runtime --env-file auto`, or pass `.env.online` or `.env.offline`. On Windows the binary is `.venv\Scripts\python.exe`. Open the monitor address it prints. For a show that must stay offline, the README's command is `--env-file .env.offline`, with `VOICE_ENGINE=local`, `STT_PROVIDER=local-whisper`, and `LOCAL_WHISPER_MODEL=base`. The README names `base` as the Pi local baseline and says the `small` Whisper model's measured Pi latency was too high for that live-control target.

Source: [infrafast/LiveStageAssistant](https://github.com/infrafast/LiveStageAssistant)

## FAQ

### Does local mode pick commands with a model on the machine?
No. The README says the deterministic parser passes the meaning of the phrase to the MCP command gateways, and that the web UI has no local generative model to choose. Ollama is not part of the current setup.

### What if the mixer server is down?
The monitor stays up. The README says the ready message names the servers it could not reach, or says `aucun MCP connecté` when no MCP tools are available.
