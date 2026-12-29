# AgentOnStage Dante QuickStart

Quick Setup Guide for the free Windows preflight utility that gets a laptop ready for Dante Controller.

Official page and download: **https://agentonstage.com/downloads/dante-quickstart**

Independent utility by AgentOnStage; not affiliated with or endorsed by Audinate.

## What Dante QuickStart fixes automatically

- **Tailscale `/32` conflict.** Tailscale and similar VPN tunnel adapters often use a `255.255.255.255` (`/32`) mask. Dante Controller can then show: *Invalid Address Configuration. A local non Dante interface has an ip address in same subnet as a Dante interface*. QuickStart detects those adapters and, when `disconnectTailscale` is true, runs `tailscale down`.
- **Multi-IP NICs.** The Dante Ethernet adapter should be link-up and hold one clean IPv4 address. Extra addresses on that NIC cause routing and discovery trouble. If `mode` is `"static"`, QuickStart applies the configured IP and prefix.
- **Bonjour firewall blocks.** Windows often marks a dedicated Dante Ethernet link as Public. Bonjour / mDNS rules that allow only Private or Domain then hide devices. QuickStart checks that Bonjour Service firewall rules allow the Any profile.
- **Stuck Audinate services.** QuickStart checks that `Bonjour Service`, `conmon`, `DanteDiscovery`, and `dvs.manager` are running, and starts any that are installed but stopped.

The script is self-contained Windows PowerShell 5.1. No extra modules or installs.

## 1-Minute Quick Setup

1. Download `dante-quickstart.zip` and unzip it to a folder on the PC or a USB drive.
2. Optional: copy `config.example.json` to `config.json` and edit the values for this laptop. If `config.json` is missing, QuickStart runs in auto-detect / check mode and does not change the adapter IP.
3. Double-click `DanteQuickStart.bat`.
4. Read the pass / warn / fail summary. If Windows asks for Administrator rights, click **Yes** only when a change actually needs them.

Useful flags:

```
DanteQuickStart.bat -CheckOnly
DanteQuickStart.bat -Reset
```

- `-CheckOnly` reports problems and makes no changes. It does not elevate and does not launch Dante Controller.
- `-Reset` puts the Dante adapter back on DHCP. It asks for Administrator rights if needed.

Example `config.json` (generic placeholders only):

```
{
  "adapterName": "Ethernet",
  "mode": "static",
  "staticIp": "10.0.50.20",
  "prefixLength": 24,
  "disconnectTailscale": true,
  "launchDanteController": true
}
```

`adapterName` is the Windows name of the Ethernet port wired to the Dante switch, as shown in Network Connections. `staticIp` `10.0.50.20` with `prefixLength` `24` is an example only. Use an address that matches the rest of your Dante gear.

## Bare-Minimum Reliable Live Topology

Keep three networks apart:

1. **Dante audio:** laptop dedicated Ethernet port → unmanaged switch used only for Dante devices (console card, stage box, amplifiers, Dante Virtual Soundcard). No Wi-Fi router on this switch.
2. **Tablet mixing:** a separate Wi-Fi router plugged **only** into the console's Ethernet Remote / control port. That router hands DHCP to tablets. It must not be patched into the Dante switch, or DHCP can leak onto Dante.
3. **Laptop internet:** laptop Wi-Fi to a different network, or a phone hotspot. Do not put the laptop Wi-Fi on the tablet-mixing router if that router can reach Dante.

A typical static plan uses one subnet for Dante, for example laptop `10.0.50.20/24` and console card `10.0.50.10/24`. The tablet network can stay on `192.168.1.10` for the console remote port. Those two subnets must not overlap.

## Quick Console → Dante → Speaker Signal Checklist

1. On the console, assign Main L/R and the monitor mixes you need to a Matrix or MixBus.
2. Set Console Card Out 1–8 to `Out 1–8` (or the matching Matrix / MixBus outputs).
3. Open Dante Controller. Select the laptop Ethernet port that is wired to the Dante switch.
4. Patch console Card Out channels to the amplifier or speaker Dante inputs until each subscription shows a green checkmark.
5. Confirm green signal icons on the transmitting and receiving devices. If a device is missing, re-run QuickStart, then check the cable, the switch, and that the laptop Dante port is link-up with one IP.

## Requirements

- Windows 10 or Windows 11
- Windows PowerShell 5.1, included with Windows
- Dante Controller installed, if you want QuickStart to launch it
- Administrator rights only when QuickStart must change an IP, firewall rule, or Windows service

Review the PowerShell source before you run it, as you should with any script that can change network settings. Test it on your own setup before a show.
