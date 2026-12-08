---
title: "Search official ChamSys docs from an assistant"
slug: search-official-chamsys-docs-from-an-assistant
category: "Lighting"
tools: ["chamsys-ai-kit", "ChamSys MagicQ", "MCP"]
difficulty: Intermediate
source_url: https://github.com/FoxyCTG21/chamsys-ai-kit
summary: "chamsys-ai-kit builds a local SQLite index of official ChamSys manuals and serves it over MCP. The repo does not include the manuals. Sync downloads them for reference."
---

## What it does

chamsys-ai-kit is an unofficial local search kit for the ChamSys products named in the README: MagicQ, QuickQ, MediaMaster, GeNetix, MagicVis, MagicHD, 10Scene, TouchScene and SnakeSys. `chamsys_kb` downloads the official documentation, converts it to Markdown, and builds a SQLite FTS5 index. The README says that index has no cloud dependencies and no embeddings. The MCP tools it names are `chamsys_search`, `chamsys_get_page` and `chamsys_list_products`.

The manuals are not in the git repository. The README says ChamSys documentation is copyright ChamSys Ltd, cites the site policy `search=yes, ai-train=no, use=reference`, and tells each user to download the pages into a gitignored `data/` folder for reference, always citing the official URL. The English summary says the code is MIT and the docs remain copyright ChamSys. Searches run in English because the manuals are in English. The first `sync` is described as about 600 pages and about 15 to 30 minutes.

Console playback is a different project. [Run ChamSys MagicQ playbacks from an assistant](/use-cases/run-chamsys-magicq-playbacks-from-an-assistant) sends ChamSys remote Ethernet commands to a desk.

## How to set it up

1. Install Python 3.10 or newer. Clone the repo, create a virtualenv, and install `requirements.txt`.
2. Run `python -m chamsys_kb sync`. The README says sync is resumable, `--refresh` forces an update, and `--component magicq` limits the download to one product.
3. Try the index from the shell: `python -m chamsys_kb search "cue stack tracking" -c magicq`, or `python -m chamsys_kb get magicq/1.9.9.x/manual/busking`.
4. Register the server. The Windows Claude example runs the venv's `python.exe` as `python -m chamsys_kb serve`. From another folder, the README also sets `CHAMSYS_KB_DATA` to the `data` folder and `PYTHONPATH` to the repo. Linux and macOS use `.venv/bin/python`. Other MCP clients use `mcp/mcp.example.json`.

Source project: [FoxyCTG21/chamsys-ai-kit](https://github.com/FoxyCTG21/chamsys-ai-kit). Official manuals: [docs.chamsys.co.uk](https://docs.chamsys.co.uk/chamsys-docs/index.html).

## FAQ

### Are the ChamSys manuals stored in the repository?
No. The README says the repository does not contain the manuals. `python -m chamsys_kb sync` downloads them into `data/`, and that folder is gitignored.

### Which products does the index cover?
The README names MagicQ, QuickQ, MediaMaster, GeNetix, MagicVis, MagicHD, 10Scene, TouchScene and SnakeSys. `--component` limits a sync to one product. The example search passes `-c magicq`.
