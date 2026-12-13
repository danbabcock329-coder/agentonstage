---
title: "Read your Planning Center schedule over MCP"
slug: read-your-planning-center-schedule-over-mcp
category: "Production Ops"
tools: ["Planning Center", "MCP"]
difficulty: Intermediate
source_url: https://github.com/neilbrencode/pco-services-mcp
summary: "pco-services-mcp uses your Planning Center token and only sees plans you are on. Accept and decline cover the whole request and do not propose a replacement."
---

## What it does

[pco-services-mcp](https://github.com/neilbrencode/pco-services-mcp) is an MIT-licensed local MCP server for a Planning Center Services volunteer. The README says it is for churches that have not turned on Planning Center's hosted MCP connector. It signs in with a Personal Access Token, so the assistant sees the same Services data that login can see, and nothing past that.

`my_schedule` returns the next services: date, service and rehearsal times in the church time zone, team, position, and whether the request was accepted. `include_declined: true` also lists requests that were declined. `service_order` is the order of service, with songs, keys, arrangements, and lengths. `plan_team` lists the other people on that plan by name, team, position, and status. `team_contacts` and `contact_info` add email and phone only where Planning Center already shows them. Anyone else comes back as not visible. `list_attachments` and `download_attachments` handle charts and audio. `file_types: ["pdf"]` keeps the download to PDFs. Blockout tools list, add, remove, or skip one date of a repeating blockout.

Plan tools work only for plans the token is scheduled on. `accept_request` and `decline_request` answer the whole request. They cannot accept one service time and leave another, and they do not propose a replacement, which would make Planning Center contact someone else. Each one reads the request again and reports the status Planning Center stored.

The token is checked against Planning Center before it is saved, then kept in the operating system credential store: Windows Credential Manager, macOS Keychain, or Secret Service on Linux. The README says it is not written to a file. Requests go to `https://api.planningcenteronline.com/services/v2/…`, plus one People route, `/people/v2/people/<id>/phone_numbers`, because Services does not carry phone numbers. Download links are fetched by a separate client that does not send the token. Files land under `PCO_DOWNLOAD_DIR`, which defaults to `~/Documents/Planning Center`, one folder per plan. A `.pco-attachments.json` in that folder records what this tool wrote, and a later download will not overwrite a file it did not create. A whole-day blockout is 00:00:00 through 23:59:59 in the church time zone. If that zone cannot be read, the tool refuses instead of guessing. The package version in `pyproject.toml` is 0.1.0. Tests in the repo use synthetic data.

## How to set it up

1. Install uv from https://docs.astral.sh/uv/ and Python 3.10 or newer. Clone https://github.com/neilbrencode/pco-services-mcp and run `uv sync`. The README's clone line uses a `<you>` placeholder. The repository that contains this README is neilbrencode/pco-services-mcp.
2. Create a Personal Access Token at `https://api.planningcenteronline.com/oauth/applications`. Run `uv run pco-services-mcp login`. The Application ID and Secret are prompted with `getpass`, so they are not echoed. A failed check exits before anything is stored. `uv run pco-services-mcp status` should print that the token works.
3. For Claude Code, the README's user-scope line is `claude mcp add --scope user pco-services -- uv --directory /path/to/pco-services-mcp run pco-services-mcp`. Claude Desktop uses the same `uv` command and args in `claude_desktop_config.json`. With no subcommand, the process serves MCP.
4. Ask for `my_schedule` before any accept, decline, or download. Set `PCO_TIME_ZONE` to an IANA name such as `America/Chicago` when the church zone should be explicit. `logout` removes the stored token and tells you to revoke it on the applications page as well. `PCO_APPLICATION_ID` and `PCO_SECRET` are an optional pair. Set both, or neither.

Source: [neilbrencode/pco-services-mcp](https://github.com/neilbrencode/pco-services-mcp). Token setup is `src/pco_services_mcp/cli.py`.

## FAQ

### Can this edit the whole service plan?
The README says no. Plan, team, song, and attachment tools are limited to plans the signed-in person is scheduled on. Contact fields appear only when Planning Center already shows them to that person. This is not an administrator token unless that is the account that created the Personal Access Token.

### Will decline suggest someone else?
`decline_request` sends a decline, with an optional reason, and then reads the request back. It does not propose a replacement. It also cannot accept or decline a single time inside a request that covers several services.
