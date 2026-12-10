---
title: "Teach an agent TouchDesigner workflows with TDMCP Skills"
slug: teach-an-agent-touchdesigner-workflows-with-tdmcp-skills
category: "TouchDesigner"
tools: ["TDMCP Skills", "TDMCP", "TouchDesigner"]
difficulty: Intermediate
source_url: https://github.com/TouchDesigner/TDMCPSkills
summary: "TDMCP Skills 1.4.4, released 3 December 2026, is 19 workflow skills for agents that already use Derivative's TDMCP. td-network-cleanup now lists annotations and deletes only the ones you say to replace."
---

## What it does

TDMCP Skills is a library of agent instructions for building TouchDesigner networks with the [TDMCP](https://github.com/TouchDesigner/TDMCP) server. The README says 19 skills cover TOPs, CHOPs, POPs, SOPs, GLSL, materials, components, UI, and end-to-end workflow. This repository is the skill text. Installation lives in the TDMCP component. The README says there is no installer script here.

The `td-` prefix is reserved. An update removes any `td-*` skill that this installer previously put in place and that the current release no longer ships. A `td-*` folder it did not install is left alone. The README says to author your own skills under another prefix, because a `td-*` name may be replaced or deleted.

Release 1.4.4, dated 3 December 2026, changes `td-network-cleanup`. The changelog says it lists the existing annotations and deletes only the ones you say to replace. Otherwise it keeps them and refits them to the new layout. Before this release it deleted every existing annotation before reorganizing a network.

Installing the skills does not open the MCP connection. TDMCP serves that at `http://127.0.0.1:13316/mcp`, and the README says to start it inside TouchDesigner first. [Drive TouchDesigner from coding agents with TDMCP](/use-cases/drive-touchdesigner-from-ai-coding-agents-with-derivative-s-tdmcp) is that server. This page is the skill text it can install.

Claude Desktop does not read skills from disk. The README says that since TDMCP 1.1.57 the Desktop plugin is `derivative_tdmcp.plugin` from the TDMCP release (`Derivative-TDMCP.plugin` in 1.1.57), which carries these skills and the bridge together. If an older separate TDMCP Skills plugin is still uploaded, remove it, or every skill is listed twice. The same applies when account plugins sync to Claude Code: keep either that plugin or the component's Install Skills copy.

## How to set it up

1. Run TDMCP inside TouchDesigner so `http://127.0.0.1:13316/mcp` is up. The README lists Claude Code, Codex, Antigravity and OpenCode as hosts, and the component's Install For list also names Cursor.
2. On the component's MCP page, set Install For to one agent and Install Scope to `user` (home directory) or `project` (the current project). On the Skills page, leave Skills Source blank to download the published release, or point it at a checkout of this repo. Skills Version blank means latest. A tag such as `1.4.4` pins a release.
3. Pulse Install Skills. Skills Status reports where the files landed. The README's path table puts Claude Code's user copy in `~/.claude/skills/` and its project copy in `.claude/skills/`. Codex uses `~/.codex/skills/` and `.agents/skills/`. It says the home-directory form `~/.agents/skills/` is read by nothing.
4. Claude Code can instead run `/plugin marketplace add TouchDesigner/TDMCPSkills` and `/plugin install tdmcp-skills@touchdesigner`. The README says that install registers the 19 skills and the TDMCP connection together.

Source project: [TouchDesigner/TDMCPSkills](https://github.com/TouchDesigner/TDMCPSkills). 1.4.4 notes: [changelog](https://github.com/TouchDesigner/TDMCPSkills/blob/main/CHANGELOG.md).

## FAQ

### Does 1.4.4 change the TDMCP tools?
The 1.4.4 changelog entry is the annotation question in `td-network-cleanup`. The live create, wire and parameter tools stay on the TDMCP server.

### Do I install the skills zip by hand on Claude Desktop?
The README says no. Desktop gets the skills inside `derivative_tdmcp.plugin` from the TDMCP release. `tdmcp_skills_<version>.zip` is still attached here because the TDMCP build reads it. It is not a file to install yourself.
