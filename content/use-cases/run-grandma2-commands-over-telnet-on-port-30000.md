---
title: "Run grandMA2 commands over Telnet on port 30000"
slug: run-grandma2-commands-over-telnet-on-port-30000
category: "Lighting"
tools: ["grandMA2", "grandMA2 onPC", "Telnet"]
difficulty: Intermediate
source_url: https://help.malighting.com/grandMA2/en/help/key_remote_control_telnet.html
labels: ["Commercial product"]
summary: "grandMA2 Telnet listens on TCP 30000, not port 23, after Login Enabled. Send Login \"Jimmy Page\" \"mac\" before a command. Port 30001 is read-only."
---

## What it does

MA Lighting's grandMA2 help page Telnet Remote says the console can be remote controlled via Telnet, and that this gives access to the command line. Any command that can be executed locally in the command line on a station can also be done on that connection. It has to be enabled in Global Settings: Setup, Console, Global Settings, Telnet. The setting is named Telnet and has two options, Login Disabled and Login Enabled.

When it is enabled, the station, console or onPC, is reached by its IP address and IP port 30000. The page says not to use the Telnet default IP port 23. A hint on the same page says port 30001 gives read-only access to the System Monitor. Port 30000 is the one that gives the command line.

The page says that connecting with a program such as PuTTY shows feedback, and that you are not actually logged in as the default guest user even though the feedback writes it. Before any command can be sent, there needs to be a login command for one of the users in the show. Usernames and passwords are case sensitive. The same page suggests a dedicated user for Telnet commands. It does not print the login line. The Login keyword page does. Its syntax is `Login` or `Login "User-name" "password"`. The worked example is `[Channel]> Login "Jimmy Page" "mac"`, which logs out the current user and logs in as Jimmy Page with the password mac.

The grandMA2 manual version 3.3, dated 4 May 2017, section 10.4, says there are two default users in every show file: Guest, with limited access, and Administrator, password `admin`, with full access. Its command-line example is `[Channel]> login administrator admin`. That is an older manual than the current help page, and it does not use the quotes the current Login keyword page prints.

After the login, the Telnet Remote page says any command can be written to the system. The restriction it prints is about fixture setup and the schedule: accessing them from the Telnet connection locks access for other users, and there is no explaining warning.

[Drive a grandMA2 console with a safety-gated MCP server](/use-cases/drive-a-grandma2-console-with-a-safety-gated-mcp-server) is an assistant that sends Telnet after you enable it. This page is where the port and the login requirement are printed. [AI-assisted Lua plugins for grandMA2](/use-cases/ai-assisted-lua-plugins-for-grandma2) is a different path, plugins on the console, not this TCP port.

## How to set it up

1. On the station open Setup, Console, Global Settings, Telnet, and set it to Login Enabled. The page says this applies to a console or to onPC.
2. Open a TCP connection to that station's IP on port 30000. Do not use port 23. Port 30001 is the read-only System Monitor, not the command line.
3. Ignore a Guest banner. The page says that feedback does not mean you are logged in as Guest. Send a login before any other command. The current help example is `Login "Jimmy Page" "mac"`. Match the show user's spelling. The connection is case sensitive.
4. Then send a command-line command. The page says a command that works locally works here. Stay out of fixture setup and the schedule on this connection. The page says those lock other users, with no warning.
5. If you are using the default users from the 2017 manual, Guest is the limited one and Administrator's password is printed there as `admin`. The current Login keyword page's example uses quotes around the name and the password.

Source: [grandMA2 Telnet Remote](https://help.malighting.com/grandMA2/en/help/key_remote_control_telnet.html), [Login keyword](https://help.malighting.com/grandMA2/en/help/key_keyword_login.html), and [grandMA2 manual 3.3, section 10.4](https://www.snotechnique.com/image/data/Produit/Eclairage/Console/Grandma2/MA_grandMA2_Manual_v3.3_en.pdf).

## FAQ

### Is the port 23?
No. The Telnet Remote page says to use port 30000 and not to use the Telnet default port 23. Port 30001 is listed separately, and it is read-only access to the System Monitor.

### Does the Guest line mean the login succeeded?
The page says it is not actually logged in as the default guest user, even though the feedback writes it. Send `Login` with a show user before a command. The current example is `Login "Jimmy Page" "mac"`.

### Will fixture setup from this session warn the other operators?
The page says to pay close attention. Accessing fixture setup and the schedule from the Telnet connection locks access for other users, and there is no explaining warning.
