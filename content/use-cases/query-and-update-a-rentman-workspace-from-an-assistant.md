---
title: "Query and update a Rentman workspace from an assistant"
slug: query-and-update-a-rentman-workspace-from-an-assistant
category: "Production Ops"
tools: ["Rentman", "MCP"]
difficulty: Intermediate
source_url: https://support.rentman.io/hc/en-us/articles/35485155508370-Rentman-MCP-Beta-Version
labels: ["Commercial product", "Experimental"]
summary: "Rentman's public-beta MCP uses the open API token. The 9 December 2026 API 1.22.1 note adds project equipment and reservation. Quotes and invoices stay outside."
---

## What it does

Rentman's MCP is a public beta on top of the open API. The [support article](https://support.rentman.io/hc/en-us/articles/35485155508370-Rentman-MCP-Beta-Version), updated 8 June 2026, says an assistant can do what that API supports, and gives creating a contact as the example. The same article says you cannot create quotations or invoices through the MCP, because that endpoint is not part of the open API. The requirements note on that page says some workflows need add-ons and gives quotations as its example. The [product update](https://rentman.io/product-updates/introducing-the-rentman-mcp) says the workspace must be on version 530.

The [guidelines page](https://support.rentman.io/hc/en-us/articles/35742036984082-Rentman-MCP-A-few-things-to-keep-in-mind), updated 22 May 2026, says the assistant can misunderstand a question or invent details, and that you should read a change before it lands. Its example of a partial workflow is a crew plan you paste back into Rentman yourself. It also says the beta cannot yet create quotes or invoices end to end, and that hourly backups are the tighter history if daily backups are not enough. It says some things in the beta might break.

On 9 December 2026, Rentman's AI Lab Lead posted that [API 1.22.1](https://community.rentman.io/t/api-1-22-1-build-and-manage-projects-through-the-api-and-mcp/231) is live in the API and in the MCP. The post lists project times, crew or transport functions added from a default function, equipment groups and lines, `POST /projects/{id}/:reserveEquipment`, availability by stock location, project or subproject status and cancel, and rates. Equipment added through the API is not reserved until `:reserveEquipment`, which the post says to call once after the lines are in. Changing a line's quantity or times, or changing a status, reserves by itself. `:reserveEquipment` and `:getAvailability` have a stricter rate limit. Above it, the API returns `429 Too Many Requests`. The post says a connection set up before that day needs a new chat or a reconnect before those tools appear. The post's example question is "add 4 moving heads to the lighting group of project X and reserve the equipment". That post does not add quotations or invoices.

The June article's permission warning is the one to read before you connect. MCP access follows the open API token. Once the role has MCP enabled, that user can read and modify all Rentman data the token exposes. The MCP does not add a tighter scope. Grant it only to people who should have full open API access. The same article says Claude.ai connector settings are a separate choice of which tools that client may call, and how much autonomy it has.

[Build a runofsho rundown an agent cannot run](/use-cases/build-a-runofsho-rundown-an-agent-cannot-run) is a rundown editor with no timer transport. This page is the rental workspace: contacts, stock, crew functions, equipment, and project status, inside the API limits above.

## How to set it up

1. Confirm the workspace is on version 530. An account admin opens Configuration, then User Roles, edits the role, and enables "Access for AI assistant via MCP" under Configuration permissions. Save, refresh, and if the MCP section is still missing, log out and back in. The June article says a refresh is not always enough.
2. Open Configuration, then Integrations, and copy the URL under "MCP (AI Assistant)". In Claude, add a custom connector, paste the URL, and sign in to the workspace. In ChatGPT, turn on Developer mode, create an app named Rentman, paste the URL, and choose OAuth. The article says those client steps can change.
3. If the connector was added before 9 December 2026, start a new chat or reconnect so it loads the 1.22.1 tools. Ask a read first, with a project name, a date, or an equipment name. The guidelines page's stronger example is "What is our total Pioneer CDJ3000 stock?"
4. Read any write before you allow it. Call reservation once after the equipment lines are in. Keep daily backups on, and turn on hourly backups if the plan offers them, before you try writes on a live warehouse.

Source: [Rentman MCP (Beta)](https://support.rentman.io/hc/en-us/articles/35485155508370-Rentman-MCP-Beta-Version), the [guidelines](https://support.rentman.io/hc/en-us/articles/35742036984082-Rentman-MCP-A-few-things-to-keep-in-mind), and the [API 1.22.1 note](https://community.rentman.io/t/api-1-22-1-build-and-manage-projects-through-the-api-and-mcp/231).

## FAQ

### Can it write a quote or an invoice?
The 8 June 2026 article says no. Quotations and invoices are outside the open API, so they are outside the MCP. The 22 May guidelines page says the same thing as "end to end". The 9 December API note does not add them.

### Who can turn the connection on?
The product update says account admins. The permission is "Access for AI assistant via MCP". The June article says that permission follows the open API token, with no extra MCP restriction on top.
