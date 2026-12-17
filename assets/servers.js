// MCP server catalog. Each entry produces install snippets for every client.
// tier: "free"    = open source / no account needed
//       "account" = free with a free account or free plan
//       "credits" = free monthly credits or trial, paid after that
// launch: { type: "stdio", command, args, env } or { type: "http", url, headers }
// Free-tier limits change often; last checked December 2026.

window.MCP_SERVERS = [
  // ---------- Tier 1: free, no account ----------
  {
    id: "playwright",
    name: "Playwright",
    tier: "free",
    category: "Browser",
    by: "Microsoft",
    what: "Drives a real browser through the accessibility tree: open pages, click, fill forms, take screenshots, test your web app.",
    limits: "Free and open source. Runs locally.",
    needs: "Node.js 18+",
    launch: { type: "stdio", command: "npx", args: ["-y", "@playwright/mcp@latest"] },
    try: "Open localhost:3000, sign up with a test user, and tell me if any step shows a console error.",
    link: "https://github.com/microsoft/playwright-mcp"
  },
  {
    id: "chrome-devtools",
    name: "Chrome DevTools",
    tier: "free",
    category: "Browser",
    by: "Google Chrome team",
    what: "Gives the model Chrome DevTools: console, network requests, performance traces, Lighthouse-style checks.",
    limits: "Free and open source. Runs locally with Chrome.",
    needs: "Node.js 20+, Chrome",
    launch: { type: "stdio", command: "npx", args: ["-y", "chrome-devtools-mcp@latest"] },
    try: "Record a performance trace of https://example.com and tell me what slows down the first paint.",
    link: "https://github.com/ChromeDevTools/chrome-devtools-mcp"
  },
  {
    id: "fetch",
    name: "Fetch",
    tier: "free",
    category: "Web",
    by: "MCP reference servers",
    what: "Fetches a URL and converts the page to Markdown the model can read.",
    limits: "Free and open source. Runs locally.",
    needs: "Python with uv (uvx)",
    launch: { type: "stdio", command: "uvx", args: ["mcp-server-fetch"] },
    try: "Fetch https://modelcontextprotocol.io and summarize what MCP is in five bullets.",
    link: "https://github.com/modelcontextprotocol/servers/tree/main/src/fetch"
  },
  {
    id: "git",
    name: "Git",
    tier: "free",
    category: "Code",
    by: "MCP reference servers",
    what: "Reads and searches a local Git repository: status, diffs, logs, branches, commits.",
    limits: "Free and open source. Runs locally.",
    needs: "Python with uv (uvx)",
    launch: { type: "stdio", command: "uvx", args: ["mcp-server-git", "--repository", "/path/to/repo"] },
    try: "Summarize what changed on this branch compared to main.",
    link: "https://github.com/modelcontextprotocol/servers/tree/main/src/git"
  },
  {
    id: "memory",
    name: "Memory",
    tier: "free",
    category: "Productivity",
    by: "MCP reference servers",
    what: "A small knowledge graph stored in a local file, so the model can remember people, projects and facts between chats.",
    limits: "Free and open source. Data stays on your machine.",
    needs: "Node.js 18+",
    launch: { type: "stdio", command: "npx", args: ["-y", "@modelcontextprotocol/server-memory"] },
    try: "Remember that our staging site is staging.example.com and deploys go out on Thursdays.",
    link: "https://github.com/modelcontextprotocol/servers/tree/main/src/memory"
  },
  {
    id: "sequential-thinking",
    name: "Sequential Thinking",
    tier: "free",
    category: "Productivity",
    by: "MCP reference servers",
    what: "A scratchpad tool for step-by-step reasoning that the model can revise and branch.",
    limits: "Free and open source. Runs locally.",
    needs: "Node.js 18+",
    launch: { type: "stdio", command: "npx", args: ["-y", "@modelcontextprotocol/server-sequential-thinking"] },
    try: "Use sequential thinking to plan a migration from REST to GraphQL for a three-service app.",
    link: "https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking"
  },
  {
    id: "time",
    name: "Time",
    tier: "free",
    category: "Productivity",
    by: "MCP reference servers",
    what: "Current time and time-zone conversion.",
    limits: "Free and open source. Runs locally.",
    needs: "Python with uv (uvx)",
    launch: { type: "stdio", command: "uvx", args: ["mcp-server-time"] },
    try: "If it is 9am in Seattle, what time is it in Manila and in Berlin?",
    link: "https://github.com/modelcontextprotocol/servers/tree/main/src/time"
  },
  {
    id: "deepwiki",
    name: "DeepWiki",
    tier: "free",
    category: "Docs",
    by: "Cognition",
    what: "Ask questions about any public GitHub repository using its generated wiki.",
    limits: "Free for public repos. No account or key.",
    needs: "Nothing (remote)",
    launch: { type: "http", url: "https://mcp.deepwiki.com/mcp" },
    try: "Using DeepWiki, explain how modelcontextprotocol/typescript-sdk handles transports.",
    link: "https://docs.devin.ai/work-with-devin/deepwiki-mcp"
  },
  {
    id: "mslearn",
    name: "Microsoft Learn",
    tier: "free",
    category: "Docs",
    by: "Microsoft",
    what: "Searches and reads official Microsoft and Azure documentation and code samples.",
    limits: "Free. No account or key.",
    needs: "Nothing (remote)",
    launch: { type: "http", url: "https://learn.microsoft.com/api/mcp" },
    try: "What is the current recommended way to authenticate an Azure Function to Key Vault? Cite the docs.",
    link: "https://github.com/MicrosoftDocs/mcp"
  },
  {
    id: "aws-docs",
    name: "AWS Documentation",
    tier: "free",
    category: "Docs",
    by: "AWS Labs",
    what: "Searches and reads AWS documentation pages.",
    limits: "Free and open source. No AWS account needed for docs.",
    needs: "Python with uv (uvx)",
    launch: { type: "stdio", command: "uvx", args: ["awslabs.aws-documentation-mcp-server@latest"], env: { FASTMCP_LOG_LEVEL: "ERROR" } },
    try: "What are the S3 lifecycle rule limits? Link the AWS page.",
    link: "https://github.com/awslabs/mcp"
  },
  {
    id: "serena",
    name: "Serena",
    tier: "free",
    category: "Code",
    by: "Oraios (open source)",
    what: "Semantic code navigation and editing using language servers: find symbols, references, and edit by symbol.",
    limits: "Free and open source. Runs locally.",
    needs: "Python with uv (uvx)",
    launch: { type: "stdio", command: "uvx", args: ["--from", "git+https://github.com/oraios/serena", "serena", "start-mcp-server"] },
    try: "Find every caller of the function parseConfig and list their files.",
    link: "https://github.com/oraios/serena"
  },

  // ---------- Tier 2: free with an account ----------
  {
    id: "github",
    name: "GitHub",
    tier: "account",
    category: "Code",
    by: "GitHub",
    what: "Issues, pull requests, code search, Actions runs and repository files on GitHub.",
    limits: "Free with any GitHub account. Uses OAuth or a personal access token.",
    needs: "GitHub account",
    launch: { type: "http", url: "https://api.githubcopilot.com/mcp/", headers: { Authorization: "Bearer YOUR_GITHUB_PAT" } },
    try: "List my open pull requests that have failing checks.",
    link: "https://github.com/github/github-mcp-server"
  },
  {
    id: "context7",
    name: "Context7",
    tier: "account",
    category: "Docs",
    by: "Upstash",
    what: "Pulls current, version-specific library docs and code examples into the prompt.",
    limits: "Works without a key at a low rate limit. A free key gives about 1,000 calls a month.",
    needs: "Optional free API key",
    launch: { type: "http", url: "https://mcp.context7.com/mcp", headers: { CONTEXT7_API_KEY: "YOUR_CONTEXT7_KEY" } },
    try: "Use context7: show the current Next.js App Router way to stream a server component.",
    link: "https://github.com/upstash/context7"
  },
  {
    id: "notion",
    name: "Notion",
    tier: "account",
    category: "Productivity",
    by: "Notion",
    what: "Search, read and write Notion pages and databases.",
    limits: "Hosted server, free with a Notion account (including the Free plan). Sign in with OAuth.",
    needs: "Notion account",
    launch: { type: "http", url: "https://mcp.notion.com/mcp" },
    try: "Find my meeting notes from last week and draft a summary page in Notion.",
    link: "https://developers.notion.com/docs/mcp"
  },
  {
    id: "linear",
    name: "Linear",
    tier: "account",
    category: "Productivity",
    by: "Linear",
    what: "Find, create and update Linear issues, projects and comments.",
    limits: "Hosted server, works on Linear's Free plan. Sign in with OAuth.",
    needs: "Linear account",
    launch: { type: "http", url: "https://mcp.linear.app/mcp" },
    try: "Create a Linear issue for the bug we just found, with repro steps.",
    link: "https://linear.app/docs/mcp"
  },
  {
    id: "atlassian",
    name: "Atlassian (Jira, Confluence)",
    tier: "account",
    category: "Productivity",
    by: "Atlassian",
    what: "Search and update Jira issues and Confluence pages.",
    limits: "Hosted server. Atlassian Cloud Free covers small teams. Sign in with OAuth.",
    needs: "Atlassian Cloud site",
    launch: { type: "http", url: "https://mcp.atlassian.com/v1/mcp" },
    try: "Summarize the open Jira bugs in project WEB by priority.",
    link: "https://support.atlassian.com/atlassian-rovo-mcp-server/"
  },
  {
    id: "sentry",
    name: "Sentry",
    tier: "account",
    category: "Ops",
    by: "Sentry",
    what: "Read errors, stack traces and issues from Sentry to debug production problems.",
    limits: "Hosted server. Works with Sentry's free Developer plan. Sign in with OAuth.",
    needs: "Sentry account",
    launch: { type: "http", url: "https://mcp.sentry.dev/mcp" },
    try: "What are the top three unresolved errors in my frontend project this week?",
    link: "https://docs.sentry.io/product/sentry-mcp/"
  },
  {
    id: "supabase",
    name: "Supabase",
    tier: "account",
    category: "Data",
    by: "Supabase",
    what: "Manage Supabase projects: tables, SQL queries, migrations, logs, edge functions.",
    limits: "Hosted server. Supabase Free plan includes 2 projects. Start in read-only mode.",
    needs: "Supabase account",
    launch: { type: "http", url: "https://mcp.supabase.com/mcp?read_only=true" },
    try: "List the tables in my project and the row count of each.",
    link: "https://supabase.com/docs/guides/getting-started/mcp"
  },
  {
    id: "neon",
    name: "Neon Postgres",
    tier: "account",
    category: "Data",
    by: "Neon",
    what: "Create Neon Postgres databases and branches, run SQL, plan migrations.",
    limits: "Hosted server. Neon has a free plan. Sign in with OAuth.",
    needs: "Neon account",
    launch: { type: "http", url: "https://mcp.neon.tech/mcp" },
    try: "Create a branch of my database and add a created_at index to the orders table there.",
    link: "https://neon.com/docs/ai/neon-mcp-server"
  },
  {
    id: "huggingface",
    name: "Hugging Face",
    tier: "account",
    category: "AI",
    by: "Hugging Face",
    what: "Search models, datasets, Spaces and papers on the Hugging Face Hub.",
    limits: "Hosted server. Free account; some Space tools use free GPU quota.",
    needs: "Hugging Face account",
    launch: { type: "http", url: "https://huggingface.co/mcp" },
    try: "Find three small open text-embedding models under 500M parameters.",
    link: "https://huggingface.co/settings/mcp"
  },
  {
    id: "cloudflare-docs",
    name: "Cloudflare Docs",
    tier: "free",
    category: "Docs",
    by: "Cloudflare",
    what: "Searches Cloudflare developer documentation (Workers, Pages, R2, D1 and more).",
    limits: "Free. No account needed for the docs server.",
    needs: "Nothing (remote)",
    launch: { type: "http", url: "https://docs.mcp.cloudflare.com/mcp" },
    try: "How do I bind a D1 database to a Worker? Show the wrangler config.",
    link: "https://github.com/cloudflare/mcp-server-cloudflare"
  },
  {
    id: "stripe",
    name: "Stripe",
    tier: "account",
    category: "Ops",
    by: "Stripe",
    what: "Work with Stripe customers, products, payment links and docs.",
    limits: "Free to use in test mode with a Stripe account. Use test keys only while learning.",
    needs: "Stripe account (test mode)",
    launch: { type: "http", url: "https://mcp.stripe.com" },
    try: "In test mode, create a product called Demo Plan at $9/month and a payment link for it.",
    link: "https://docs.stripe.com/mcp"
  },

  // ---------- Tier 3: free credits ----------
  {
    id: "tavily",
    name: "Tavily",
    tier: "credits",
    category: "Web",
    by: "Tavily",
    what: "Web search and page extraction tuned for AI agents.",
    limits: "Free plan with about 1,000 credits a month, no card.",
    needs: "Free API key",
    launch: { type: "http", url: "https://mcp.tavily.com/mcp/?tavilyApiKey=YOUR_TAVILY_KEY" },
    try: "Search the web for MCP spec changes this month and cite the sources.",
    link: "https://docs.tavily.com/documentation/mcp"
  },
  {
    id: "exa",
    name: "Exa",
    tier: "credits",
    category: "Web",
    by: "Exa",
    what: "Neural web search, code-context search and page contents.",
    limits: "Free starter credits on sign-up, then pay as you go.",
    needs: "Free API key",
    launch: { type: "http", url: "https://mcp.exa.ai/mcp?exaApiKey=YOUR_EXA_KEY" },
    try: "Find recent blog posts comparing vector databases and summarize the trade-offs.",
    link: "https://docs.exa.ai/reference/exa-mcp"
  },
  {
    id: "firecrawl",
    name: "Firecrawl",
    tier: "credits",
    category: "Web",
    by: "Firecrawl",
    what: "Scrape, crawl and map websites into clean Markdown or structured data.",
    limits: "Small free plan of credits, then paid.",
    needs: "Free API key, Node.js",
    launch: { type: "stdio", command: "npx", args: ["-y", "firecrawl-mcp"], env: { FIRECRAWL_API_KEY: "YOUR_FIRECRAWL_KEY" } },
    try: "Crawl the docs section of https://example.com and list every page title.",
    link: "https://github.com/firecrawl/firecrawl-mcp-server"
  },
  {
    id: "brave",
    name: "Brave Search",
    tier: "credits",
    category: "Web",
    by: "Brave",
    what: "Web, news and image search from Brave's independent index.",
    limits: "No free plan since early 2026: a $5 monthly credit (about 1,000 searches) and a card on file.",
    needs: "API key and card",
    launch: { type: "stdio", command: "npx", args: ["-y", "@brave/brave-search-mcp-server"], env: { BRAVE_API_KEY: "YOUR_BRAVE_KEY" } },
    try: "Search news from the last week about Model Context Protocol.",
    link: "https://github.com/brave/brave-search-mcp-server"
  }
];

window.MCP_STACKS = [
  {
    name: "Zero-cost starter",
    blurb: "Nothing to sign up for. Good first week with MCP.",
    ids: ["playwright", "fetch", "deepwiki", "time"]
  },
  {
    name: "Web developer",
    blurb: "Build, test and debug a web app with current docs.",
    ids: ["playwright", "chrome-devtools", "context7", "github"]
  },
  {
    name: "Student / researcher",
    blurb: "Read docs and repos, keep notes between sessions.",
    ids: ["deepwiki", "mslearn", "memory", "notion"]
  },
  {
    name: "Indie full-stack",
    blurb: "Database, errors and issues on free plans.",
    ids: ["supabase", "sentry", "linear", "github"]
  }
];
