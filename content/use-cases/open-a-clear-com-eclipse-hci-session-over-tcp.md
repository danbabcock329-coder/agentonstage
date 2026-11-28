---
title: "Open a Clear-Com Eclipse HCI session over TCP"
slug: open-a-clear-com-eclipse-hci-session-over-tcp
category: "Audio"
tools: ["Clear-Com Eclipse HX", "TCP"]
difficulty: Advanced
source_url: https://docs.lawo.com/vsm-ip-broadcast-control-system/vsm-interface-driver-and-application-details/driver-supported-protocol-driver/clearcom-eclipse-hx
labels: ["Commercial product"]
summary: "Lawo's Eclipse HX driver opens HCI on TCP, port 2049+ for version 1.0 and 52001+ for 2.0. Command 0x11 requests conference actions. Reply 0x14 is status."
---

## What it does

Lawo's VSM driver page for Clear-Com Eclipse HX documents the Host Control Interface implementation used by vsmGadgetServer, not a Clear-Com packet manual. The page marks the driver Approved. The component is GADGETSERVER, release vsmGadgetserver 5.4.x or later, implementation revision 1.0. The third-party API line is Host Control Interface HCI, versions EHX 11.1, EHX 12.0, and EHX 12.1 (Q4/2020). The additional note says it was tested with Eclipse.

The connection type is TCP/IP. The default port line is `2049+` for HCI 1.0 and `52001+` for HCI 2.0. The page says vsmGadgetServer.Net supports both HCI 1.0 and HCI 2.0, and that not all features available in HCI 2.0 work with HCI 1.0. It does not print the bytes that surround a command ID.

The supported-command table includes conference, keys, forced listen, aliases, IFB, and levels. `0x11` is Request Conference Actions and `0x14` is Reply Conference Status. `0x13` is Request Conference Status and also replies `0x14`. `0xEB` is Request Remote Key Actions and `0xEC` is the reply. `0xE1` is Request Forced Listen Actions. `0x3D` is Request Ifb Status and `0x3E` is Reply Ifb Status. `0x3F` is Request Ifb Edit, also answered by `0x3E`. `0x20` is Request Input Level Actions and `0x22` is Reply Input Level Status. `0x26` is Request Crosspoint Level Actions and `0x28` is Reply Crosspoint Level Status. `0x82` is Request Alias Add. `0x07` is Request CMAPS File and `0x08` is the reply.

Inside one system's source range, the page maps ports `0–799` inclusive, conferences `1-400`, groups `0-1023`, and IFBs `1-199`. The known-issues section says the limit for target keys per panel is 200. It also says a group alias can't be set by VSM. A separate issue says that if a setup is operated in EHX 12.0 or earlier and VSM GS 5.6.1.117 or earlier, a buffer overrun in the Clear-Com frame is possible because of faulty port numbers sent from VSM GS. That issue is fixed in GS 5.6.1.117, and the page says Clear-Com improved handling of invalid port addresses from 12.1 onwards.

[Talk a Green-GO channel over OSC](/use-cases/talk-a-green-go-channel-over-osc) is a different intercom and a text OSC path. [Route a Riedel Artist intercom from Companion over RRCS](/use-cases/route-a-riedel-artist-intercom-from-companion-over-rrcs) is a different matrix protocol.

## How to set it up

1. Treat this page as Lawo's list of HCI commands its VSM driver sends to an Eclipse HX frame. It names EHX 11.1, 12.0, and 12.1, and it says the driver was tested with Eclipse. It does not print a login or a checksum.
2. Open TCP to the frame. Use the port line as written: `2049+` for HCI 1.0 and `52001+` for HCI 2.0. Do not assume an HCI 2.0 feature works on an HCI 1.0 port. The page says not all of them do.
3. For conference membership, the command ID in the table is `0x11`, Request Conference Actions, and the reply ID is `0x14`. A status read is `0x13`, with the same reply ID. The page does not print the bytes before or after that ID, so this is not enough to build the packet.
4. For a crosspoint level, the table lists `0x26` Request Crosspoint Level Actions and `0x28` Reply Crosspoint Level Status. Input level is `0x20` with reply `0x22`. Stay inside the printed source map: ports `0–799`, conferences `1-400`, groups `0-1023`, IFBs `1-199`.
5. On EHX 12.0 or older, use a VSM GS build at or after 5.6.1.117. The page says older GS builds could overrun a buffer with a bad port number, and that EHX 12.1 improved handling of invalid port addresses. Do not expect a group alias write. The page says VSM cannot set one.

Source: [Lawo VSM, Clear-Com Eclipse HX HCI driver](https://docs.lawo.com/vsm-ip-broadcast-control-system/vsm-interface-driver-and-application-details/driver-supported-protocol-driver/clearcom-eclipse-hx).

## FAQ

### Is this Clear-Com's own packet manual?
No. It is Lawo's published note for the HCI commands its VSM driver uses, including the TCP ports and the command IDs. The surrounding frame is not printed, so the IDs alone are not a complete message.

### Which port is HCI 2.0?
The default-port line says `52001+` for HCI 2.0 and `2049+` for HCI 1.0. The page also says not every HCI 2.0 feature works with HCI 1.0.

### What is command 0x14?
In this table `0x14` is Reply Conference Status. Both `0x11` Request Conference Actions and `0x13` Request Conference Status are listed with that reply.
