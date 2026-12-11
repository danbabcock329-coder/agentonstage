---
title: "Look up TouchDesigner 2025 operators from a local docs server"
slug: look-up-touchdesigner-2025-operators-from-a-local-docs-server
category: "TouchDesigner"
tools: ["@r-spring/td-mcp", "TouchDesigner"]
difficulty: Beginner
source_url: https://github.com/r-spring/touchdesigner-mcp-server
summary: "@r-spring/td-mcp 3.0.0 answers operator and Python API questions from local JSON. The README says it does not drive a live TouchDesigner session."
---

## What it does

[@r-spring/td-mcp](https://github.com/r-spring/touchdesigner-mcp-server) is an MIT-licensed stdio MCP server of TouchDesigner documentation. `package.json` on the default branch is version 3.0.0. The README's feature list is 661 operators, including 102 POP entries, 14 tutorials, 214 Python API classes, 21 MCP tools, and 32 workflow patterns. It says the data is current with TouchDesigner 2025 official build 2025.32820, bundled Python 3.11.10, and the 2025.30000 experimental series. The server reads local JSON. The README says it makes no network requests.

The 21 tools are grouped as operator reference, tutorials, Python API, version history, and experimental content. `get_operator` takes an operator name such as `Noise CHOP` and can include a version block. `search_operators` filters by family, including POP, and by a TouchDesigner version such as `2022`. `compare_operators`, `get_operator_examples`, and `suggest_workflow` are the other operator calls named in the README. `get_python_api` takes a class name such as `CHOP` or `App`. `search_python_api` and `list_python_classes` search that API. `get_version_info` and `list_versions` cover the release history. Experimental techniques are `get_experimental_techniques`, `search_experimental`, and `get_glsl_pattern`. `get_operator_connections` and `get_network_template` are the wiring and template tools. `get_experimental_build` and `list_experimental_builds` cover the experimental release track. The README says there was never an official TouchDesigner 2024.

The author is explicit about the limit. The server answers questions about operators, parameters, and Python. It does not open a network inside a running TouchDesigner. A web server and WebSocket experiment "sort of worked" and was shelved, because the models the author tried kept hallucinating and skipped the MCP server. The README says the models tend to forget the server and fall back on older TouchDesigner training. The author has used it with VS Code or VSCodium and the Roo Code extension. Claude Desktop and other apps are described as theoretically compatible and not thoroughly tested.

[Give an assistant searchable TouchDesigner operator docs](/use-cases/give-your-assistant-searchable-touchdesigner-operator-documentation) is the `@bottobot/td-mcp` package, a different repository. [Drive TouchDesigner from coding agents with TDMCP](/use-cases/drive-touchdesigner-from-ai-coding-agents-with-derivative-s-tdmcp) is Derivative's server, which creates and wires operators in the open project. This page only looks up the docs.

## How to set it up

1. Install Node.js, then `npm install -g @r-spring/td-mcp`. The package name is `@r-spring/td-mcp`. The command the README prints for a global install is `td-mcp`. A project-local install is `npx @r-spring/td-mcp`.
2. Add a stdio server to the client. The README's VS Code example names it `td-mcp`, with command `npx` and args `["@r-spring/td-mcp"]`.
3. Ask for one operator by its real name, and include the TouchDesigner version when the build matters. The README's examples are "Get detailed information about the Noise CHOP operator" and "Get the Engine COMP documentation for TD 2022".
4. Treat the answer as documentation. Paste any Python into the textport yourself. The README's own workflow is: the assistant writes a script, you copy one `exec` line into the textport, and you check the network. If the assistant never calls the server, ask it to use the MCP tools before it answers.

Source: [r-spring/touchdesigner-mcp-server](https://github.com/r-spring/touchdesigner-mcp-server), package `@r-spring/td-mcp` 3.0.0.

## FAQ

### Does this server create operators in my project?
The README says no. Live control was an experiment and is shelved. The running server serves local documentation. Creating operators is a different server, such as Derivative's TDMCP.

### Which TouchDesigner build is the documentation for?
The README says official build 2025.32820, Python 3.11.10, plus the 2025.30000 experimental series where POPs live. `search_operators` can filter to an older version such as 2022.
