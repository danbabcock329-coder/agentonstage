---
title: "Drive grandMA3 from a PIN-gated plugin"
slug: drive-grandma3-from-a-pin-gated-plugin
category: "Lighting"
tools: ["grandMA3", "MCP", "HTTP"]
difficulty: Advanced
source_url: https://github.com/upipibi/MA3-MCP
labels: ["Experimental"]
summary: "MA3 MCP is a grandMA3 plugin. HTTP MCP is on port 9800 with a bearer PIN. It ships turned off, the PIN is outside the show file, and there is no TLS."
---

## What it does

[MA3 MCP](https://github.com/upipibi/MA3-MCP) is an MIT-licensed grandMA3 plugin that is the MCP server. The console or onPC listens for HTTP on its production-network address. Nothing else has to stay running to forward the calls. The README marks it alpha. The install note targets grandMA3 light and onPC on software 2.5.1.x, and says the live check was onPC 2.5.1.1 on macOS. The plugin speaks the 2026-07-28 stateless MCP flow and the older `initialize` flow. That check used Claude Code 2.1.295.

The install guide says the plugin listens on port 9800 of that address only. After `Plugin "MA3 MCP"`, the command-line history should show `MA3 MCP v0.1.0: listening on <console-ip>:9800`. If a console prints `listening on 127.0.0.1`, it did not find the production address. `Plugin "MA3 MCP" "bind <console-ip>"`, then stop and start, is the fix in that guide. A port argument, `"<port>"`, and the bind take effect at the next start.

The client sends `Authorization: Bearer <PIN>`. The PIN is on the plugin window. Regenerate makes a new one, and clients have to be pointed at it again. The README's security note is plain HTTP with that PIN on the production VLAN, because the console's Lua has no TLS. Five wrong PINs in a minute lock that machine out for five minutes. The troubleshooting table says an editor Authenticate button counts as another wrong PIN, because the plugin has no sign-in page. A 401 is a missing or wrong PIN. A dialog left open on the console shows STALLED in the window, and the tool call can time out until the dialog is cleared.

Reads cover the showfile: an object by address, bulk patch, groups, sequences, pages, presets, and macros, plus live playbacks, universes, ports, the programmer, and masters. `ma3_command` and `ma3_commands` go through the console command line. `ma3_set` changes properties. Writes are wrapped so one Oops reverts the group. `ma3_backup` saves a copy whose name starts with the first 16 characters of the show name, then `_mcp_`, then a timestamp, and saves the show again under its own name. The plugin does not delete show files. Lua execution is a separate switch. On a console it is off at every start and lasts only for that session. On onPC the switch is remembered.

Since alpha.6 the console path only touches classes the README lists as proven there, caps requests at 8 a second, journals every call, and keeps refusing a call the console stopped during. Since alpha.8 it also refuses a bare `Geometry` keyword. The README says that address froze a console in 2026. `ma3_user`, `ma3_selection`, `ma3_dmx`, and `ma3_values` need `console_ok` for a first supervised call on hardware. Settings, including the PIN, live in `gma3_library/ma3_mcp_settings.json` next to the installation, not in the show file. The plugin ships off. After every show load it has to be started again.

[Program a grandMA3 onPC show with gma3-mcp](/use-cases/program-a-grandma3-onpc-show-with-gma3-mcp) is a Node server plus a Lua bridge on `127.0.0.1` port 9800. That port is a local TCP bridge, not this plugin's HTTP MCP server. Same number, different program.

## How to set it up

1. On software 2.5.1.x, copy `MA3 MCP.lua` and `MA3 MCP.xml` from the release zip to a USB stick at `grandMA3/gma3_library/datapools/plugins/`. As an Admin user, import into an empty plugin pool slot. The guide's example is `Import Plugin Library "MA3 MCP.xml" At Plugin 91`. A slot that is already used fails the import. Save the show.
2. Start it from the pool or with `Plugin "MA3 MCP"`. Read the PIN from the window. The startup line should name the console IP and port 9800. If it names `127.0.0.1` on a console, run the bind command from the install guide and start it again.
3. On a machine on that production network, the guide's Claude Code line is `claude mcp add --transport http ma3 http://<console-ip>:9800/mcp --header "Authorization: Bearer <PIN>" --scope user`. Ask for `ma3_status`. The install note says that returns the show name.
4. For a job that changes the show, read the current playback and programmer first. The README's housekeeping skill tells the model to show a plan, wait, run `ma3_backup`, send the commands in one undo group, and read the result back. Leave Allow Lua off unless that job needs it. On a console it turns off again at the next start.

Source: [upipibi/MA3-MCP](https://github.com/upipibi/MA3-MCP) and [docs/INSTALL-CONSOLE.md](https://github.com/upipibi/MA3-MCP/blob/main/docs/INSTALL-CONSOLE.md).

## FAQ

### Is port 9800 the same socket as gma3-mcp?
No. gma3-mcp's Lua bridge listens on `127.0.0.1` port 9800 and speaks its own TCP protocol to a Node process. This plugin's MCP URL is `http://<console-ip>:9800/mcp` with a bearer PIN. Do not point one client's config at the other server.

### Where does the PIN go when the show is saved?
The install guide says the PIN and the other settings are in `gma3_library/ma3_mcp_settings.json` beside the installation, not in the show file. The plugin code can be stored in the show. The PIN is not. Loading another show does not remove the settings file, and it also does not start the server. Start the plugin again after the load.
