# Free MCP Guide

A static GitHub Pages site listing free and free-tier Model Context Protocol (MCP) servers, with copy-paste setup for Claude Code, Claude Desktop, VS Code and Cursor.

- `index.html`: page layout and the setup guide
- `assets/servers.js`: the server catalog (edit this to add or update a server)
- `assets/app.js`: filters, setup tabs and copy buttons
- `assets/style.css`: styles (light and dark)

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish on GitHub Pages

Push to a repository, then in **Settings → Pages** choose **Deploy from a branch**, branch `main`, folder `/ (root)`.

## Adding a server

Add an entry to `window.MCP_SERVERS` in `assets/servers.js`. `launch` is either
`{ type: "stdio", command, args, env }` or `{ type: "http", url, headers }`; the
snippets for every client are generated from it.

Free-tier limits change often. Last checked December 2026.
