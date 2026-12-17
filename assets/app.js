(function () {
  const servers = window.MCP_SERVERS;
  const stacks = window.MCP_STACKS;
  const TIER_ORDER = { free: 0, account: 1, credits: 2 };
  const TIER_LABEL = { free: "Free, no account", account: "Free with account", credits: "Free credits" };
  const CLIENTS = [
    ["code", "Claude Code"],
    ["mcpjson", ".mcp.json"],
    ["desktop", "Claude Desktop"],
    ["vscode", "VS Code"],
    ["cursor", "Cursor"]
  ];

  const state = { tier: "all", cat: "all", q: "", open: new Set(), client: "code" };

  // ---------- snippet builders ----------
  const json = (o) => JSON.stringify(o, null, 2);
  const shq = (s) => (/^[\w@./:=-]+$/.test(s) ? s : `"${s.replace(/"/g, '\\"')}"`);
  const usesOAuth = (s) => s.launch.type === "http" && !s.launch.headers && !/Key=/.test(s.launch.url);

  function stdioEntry(l, withType) {
    const e = withType ? { type: "stdio" } : {};
    e.command = l.command;
    e.args = l.args;
    if (l.env) e.env = l.env;
    return e;
  }
  function httpEntry(l, typeKey) {
    const e = typeKey ? { type: "http" } : {};
    e.url = l.url;
    if (l.headers) e.headers = l.headers;
    return e;
  }

  function snippet(s, client) {
    const l = s.launch;
    const id = s.id;
    switch (client) {
      case "code": {
        if (l.type === "stdio") {
          const env = l.env ? Object.entries(l.env).map(([k, v]) => ` -e ${k}=${v}`).join("") : "";
          return {
            code: `claude mcp add ${id}${env} -- ${[l.command, ...l.args].map(shq).join(" ")}`,
            note: "Add --scope user after \"add\" to make it available in every project."
          };
        }
        const hdr = l.headers ? Object.entries(l.headers).map(([k, v]) => ` \\\n  --header "${k}: ${v}"`).join("") : "";
        return {
          code: `claude mcp add --transport http ${id} ${shq(l.url)}${hdr}`,
          note: usesOAuth(s) ? "Then type /mcp in Claude Code and pick this server to sign in." : "Replace the placeholder with your own key."
        };
      }
      case "mcpjson":
        return {
          code: json({ mcpServers: { [id]: l.type === "stdio" ? stdioEntry(l) : httpEntry(l, true) } }),
          note: "Project file for Claude Code, shared with your team. Use ${ENV_VAR} instead of real keys before you commit it."
        };
      case "desktop":
        if (l.type === "stdio") {
          return {
            code: json({ mcpServers: { [id]: stdioEntry(l) } }),
            note: "Settings → Developer → Edit Config, merge into claude_desktop_config.json, then restart Claude Desktop."
          };
        }
        if (usesOAuth(s)) {
          return {
            code: l.url,
            note: "Settings → Connectors → Add custom connector. Paste this URL and sign in when asked."
          };
        }
        return {
          code: json({ mcpServers: { [id]: { command: "npx", args: ["-y", "mcp-remote", l.url].concat(
            l.headers ? Object.entries(l.headers).flatMap(([k, v]) => ["--header", `${k}: ${v}`]) : []
          ) } } }),
          note: "Custom connectors can't send headers, so this bridges the remote server through mcp-remote in claude_desktop_config.json."
        };
      case "vscode":
        return {
          code: json({ servers: { [id]: l.type === "stdio" ? stdioEntry(l, true) : httpEntry(l, true) } }),
          note: "Save as .vscode/mcp.json, then start the server from the file's code lens or the MCP: List Servers command."
        };
      case "cursor":
        return {
          code: json({ mcpServers: { [id]: l.type === "stdio" ? stdioEntry(l) : httpEntry(l) } }),
          note: "Save in ~/.cursor/mcp.json (global) or .cursor/mcp.json (project)."
        };
    }
  }

  // ---------- rendering ----------
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const k of kids.flat()) if (k != null) n.append(k);
    return n;
  };

  function copyButton(getText) {
    const b = el("button", { class: "copy", type: "button" }, "Copy");
    b.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(getText());
        b.textContent = "Copied";
      } catch {
        b.textContent = "Select and copy";
      }
      setTimeout(() => (b.textContent = "Copy"), 1500);
    });
    return b;
  }

  function details(s) {
    const box = el("div", { class: "details" });
    const tabs = el("div", { class: "tabs", role: "tablist" });
    const codeEl = el("code");
    const note = el("p", { class: "note" });
    const paint = () => {
      const { code, note: n } = snippet(s, state.client);
      codeEl.textContent = code;
      note.textContent = n;
      tabs.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.client === state.client));
    };
    for (const [key, label] of CLIENTS) {
      tabs.append(el("button", {
        class: "tab", type: "button", role: "tab", "data-client": key,
        onclick: () => { state.client = key; render(); }
      }, label));
    }
    box.append(
      el("div", { class: "try" }, el("b", {}, "Try asking: "), s.try),
      tabs,
      el("div", { class: "snippet" }, el("pre", {}, codeEl), copyButton(() => codeEl.textContent)),
      note,
      el("p", { class: "note" }, "Docs: ", el("a", { href: s.link, target: "_blank", rel: "noopener" }, s.link.replace(/^https?:\/\//, "")))
    );
    paint();
    return box;
  }

  function card(s) {
    const isOpen = state.open.has(s.id);
    const c = el("article", { class: "card" + (isOpen ? " open" : ""), id: "s-" + s.id },
      el("div", { class: "card-head" },
        el("div", {}, el("h3", {}, s.name), el("div", { class: "by" }, `${s.by} · ${s.category} · ${s.launch.type === "http" ? "remote" : "local"}`)),
        el("span", { class: "tier tier-" + s.tier }, TIER_LABEL[s.tier])
      ),
      el("p", {}, s.what),
      el("div", { class: "meta" },
        el("span", {}, el("b", {}, "Free use: "), s.limits),
        el("span", {}, el("b", {}, "Needs: "), s.needs)
      ),
      el("button", {
        class: "toggle", type: "button", "aria-expanded": String(isOpen),
        onclick: () => { isOpen ? state.open.delete(s.id) : state.open.add(s.id); render(); }
      }, isOpen ? "Hide setup ▴" : "Show setup ▾")
    );
    if (isOpen) c.append(details(s));
    return c;
  }

  function matches(s) {
    if (state.tier !== "all" && s.tier !== state.tier) return false;
    if (state.cat !== "all" && s.category !== state.cat) return false;
    if (!state.q) return true;
    const hay = [s.name, s.by, s.category, s.what, s.limits, s.needs].join(" ").toLowerCase();
    return state.q.split(/\s+/).every((w) => hay.includes(w));
  }

  const grid = document.getElementById("grid");
  const count = document.getElementById("count");
  function render() {
    const list = servers
      .filter(matches)
      .sort((a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier] || a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
    grid.replaceChildren(...list.map(card));
    count.textContent = `${list.length} of ${servers.length} servers`;
    if (!list.length) grid.append(el("p", { class: "muted" }, "No servers match. Try another word or clear the filters."));
  }

  // ---------- filters ----------
  const tierChips = document.getElementById("tierChips");
  tierChips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    state.tier = b.dataset.tier;
    tierChips.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === b));
    render();
  });

  const catChips = document.getElementById("catChips");
  const cats = ["all", ...[...new Set(servers.map((s) => s.category))].sort()];
  for (const c of cats) {
    catChips.append(el("button", { class: "chip" + (c === "all" ? " active" : ""), type: "button", "data-cat": c }, c === "all" ? "All categories" : c));
  }
  catChips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    state.cat = b.dataset.cat;
    catChips.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === b));
    render();
  });

  document.getElementById("search").addEventListener("input", (e) => {
    state.q = e.target.value.trim().toLowerCase();
    render();
  });

  // ---------- stacks ----------
  const byId = Object.fromEntries(servers.map((s) => [s.id, s]));
  const stackGrid = document.getElementById("stackGrid");
  for (const st of stacks) {
    const items = st.ids.map((id) => byId[id]);
    const cmds = items.map((s) => snippet(s, "code").code.replace(/ \\\n\s+/g, " ")).join("\n");
    stackGrid.append(el("div", { class: "stack" },
      el("h3", {}, st.name),
      el("p", {}, st.blurb),
      el("ul", {}, items.map((s) => el("li", {},
        el("a", { href: "#s-" + s.id, onclick: () => { state.open.add(s.id); resetFilters(); } }, s.name),
        " ", el("span", { class: "tier tier-" + s.tier }, TIER_LABEL[s.tier])
      ))),
      (() => {
        const b = el("button", { type: "button" }, "Copy Claude Code commands");
        b.addEventListener("click", async () => {
          try { await navigator.clipboard.writeText(cmds); b.textContent = "Copied"; }
          catch { b.textContent = "Copy failed"; }
          setTimeout(() => (b.textContent = "Copy Claude Code commands"), 1500);
        });
        return b;
      })()
    ));
  }

  function resetFilters() {
    state.tier = "all"; state.cat = "all"; state.q = "";
    document.getElementById("search").value = "";
    tierChips.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.tier === "all"));
    catChips.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.cat === "all"));
    render();
  }

  render();
})();
