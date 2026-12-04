---
title: "Drive a MOS newsroom from an MCP client"
slug: drive-a-mos-newsroom-from-an-mcp-client
category: "Show Control"
tools: ["MOS", "MCP", "TCP"]
difficulty: Advanced
source_url: https://github.com/medcelerate/MOS-MCP
labels: ["Experimental"]
summary: "mos-mcp speaks MOS Protocol 2.8.5 on TCP 10540, 10541, and 10542. Profile 2 creates a running order. Peers are typed in by hand, because MOS has no discovery."
---

## What it does

mos-mcp is a bridge between the MOS protocol used by broadcast newsroom systems and MCP, so an assistant can query media objects, build and send running orders, search object databases, and feed or read a newsroom computer system. The README says it implements the message set of MOS Protocol 2.8.5. It is a single Go binary for macOS, Linux, and Windows, on amd64 and arm64, with an admin console embedded.

MOS is TCP/XML between an NCS, such as ENPS or iNEWS, and a MOS device such as a video server, graphics device, or prompter. The README names three ports: `10540` for lower port object metadata, `10541` for upper port running orders, and `10542` for query and search. The bridge can be a client that dials peers, a device that listens for an NCS and records what it receives into an inbox, or both at once. Tools are registered only for the MOS profiles you enable.

Profile 0 and connection tools are always available: `mos_status`, `mos_add_peer`, `mos_remove_peer`, `mos_heartbeat`, `mos_request_machine_info` (`reqMachInfo`), `mos_inbox`, and `mos_send_raw`. Profile 1 is objects (`mos_request_object`, `mos_request_all_objects`). Profile 2 is running orders: create, replace, delete, `mos_element_action`, and `mos_ready_to_air`. Profile 3 is `mos_search_objects`. Profile 4 is `mos_send_story` and `mos_request_all_running_orders`.

The README says MOS has no network auto-discovery. There is no broadcast, mDNS, or registry. Peers are host, IDs, and ports, typed in. The only capability query is Profile 0's `reqMachInfo` and `listMachInfo`, sent after connecting. The admin console's Test button uses that to confirm a peer and show which profiles it reports. MOS itself is unauthenticated plaintext. The README says to run it only on a trusted broadcast network. The admin console and the default MCP HTTP endpoint bind to loopback, and there is no built-in authentication.

[Load a Viz Engine scene over TCP](/use-cases/load-a-viz-engine-scene-over-tcp) and [Take Ross XPression items over RossTalk](/use-cases/take-ross-xpression-items-over-rosstalk) are other graphics control paths. This one speaks the newsroom running order instead of the renderer.

## How to set it up

1. Install the binary from the release, or `go install github.com/medcelerate/MOS-MCP/cmd/mos-mcp@latest`. Copy `config.example.yaml` to `config.yaml`.
2. Set `mosID` and `ncsID`. Pick `role`: `client` to dial existing systems, `device` to appear as a MOS device an NCS connects to, or `both` (the default).
3. Set `profiles` to only what you need. The README's example is `[0, 2]` for connection plus running orders. Tools for a profile that is off are not registered.
4. For client or both, list peers. Ports default to 10540, 10541, and 10542. Override `lowerPort`, `upperPort`, and `queryPort` only when a site is non-standard. On the MOS side, point that peer back at this host on the same three ports. The README says MOS connections are mutually and statically configured.
5. Start with `mos-mcp --config config.yaml`. The default transport is stdio. Set `mcp.transport` to `http` or `both` for Streamable HTTP. The default HTTP address is `127.0.0.1:8080`. Open the admin console, confirm the peer, and click Test before an assistant sends a running order. Logs go to stderr so they do not corrupt the stdio stream.

Source project: [medcelerate/MOS-MCP](https://github.com/medcelerate/MOS-MCP).

## FAQ

### Which MOS version does it implement?
The README says the message set of MOS Protocol 2.8.5.

### Why is there no scan for newsroom devices?
The README says MOS has no broadcast, mDNS, or registry. You type the host and IDs. `reqMachInfo` runs only after the connection is up.

### Is the HTTP endpoint authenticated?
No. The README says the admin console and the default MCP HTTP endpoint bind to `127.0.0.1`, and that there is no built-in authentication. MOS on the wire is unauthenticated plaintext.
