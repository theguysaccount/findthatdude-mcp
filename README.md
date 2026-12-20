# FindThatDude MCP

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-theguysaccount-findthatdude-mcp-25aae763/badge.svg)](https://www.tensorblock.co/mcp/servers/github-theguysaccount-findthatdude-mcp-25aae763) [![FindThatDude MCP server on Glama](https://glama.ai/mcp/servers/theguysaccount/findthatdude-mcp/badges/score.svg)](https://glama.ai/mcp/servers/theguysaccount/findthatdude-mcp)

Check for dating scam signals, review public handles and find U.S. court portals.

## Try it on Glama

Browse all 6 tools, inspect the Glama quality score (TDQS A, 4.5/5.0), and test the server online with [MCP Inspector](https://glama.ai/mcp/inspector):

- **Glama Server Listing:** [theguysaccount/findthatdude-mcp](https://glama.ai/mcp/servers/theguysaccount/findthatdude-mcp)
- **Glama Remote Connector:** [org.findthatdude/mcp](https://glama.ai/mcp/connectors/org.findthatdude/mcp)

## Connect

Install in Claude Code from the plugin marketplace.

```text
/plugin install findthatdude --marketplace theguysaccount/findthatdude-mcp
```

Use `https://findthatdude.org/api/mcp` in a remote MCP client. The repository includes [client configuration](.mcp.json), a [server card](https://findthatdude.org/.well-known/mcp/server-card.json) and [registry metadata](server.json).

```sh
claude mcp add --transport http findthatdude https://findthatdude.org/api/mcp
```

For a stdio client with Node.js 18 or newer, run the bridge directly from GitHub.

```sh
npx -y github:theguysaccount/findthatdude-mcp
```

## Tools

| Tool | What it does |
| --- | --- |
| `score_catfish_signals` | Score selected behavioral signals with the site’s 15-signal rubric. Scores are heuristic. |
| `check_username_footprint` | Check a public handle on up to 13 platforms with permission. Matches do not establish identity. |
| `analyze_phone_pattern` | Check phone formatting and area code patterns. Carrier and owner are unknown. |
| `analyze_scam_message` | Identify phrase matches in a redacted dating message. A match alone does not establish fraud. |
| `lookup_person_public_records` | Resolve a full name and state to manual public-record search links. No records are retrieved. |
| `audit_dating_profile` | Combine supplied observations, optional public image headers, handle checks, court links and message patterns. |

## Privacy and limits

For personal dating safety only. Redact private details before submitting a check. Results can’t prove identity or fraud. Never use them for employment, housing or credit decisions.

Checks are free. FindThatDude links omit personal details. Have the user enter any required details on the site. Paid services require separate checkout.

Get the user’s permission before sharing a handle with all 13 platforms below or requesting a photo from its host. `allowExternal: true` covers the entire request. Omit unapproved handles and photos. Use public HTTPS photo URLs without credentials, query strings or fragments. By default, profile reviews skip external checks and handle checks return instructions.

Platforms checked are Bluesky, GitHub, GitLab, Keybase, Linktree, Medium, Reddit, SoundCloud, Substack, Telegram, TikTok, Vimeo and YouTube.

Vercel and Cloudflare process requests. RSIO logs tool names, counts, error flags, timing and broad client categories. RSIO doesn’t log inputs or results. Clients and external services may keep their own logs.

## Skill and validation

```sh
npx -y skills add theguysaccount/findthatdude-mcp --list
```

For direct execution use `node cli/findthatdude-mcp.mjs --self-test`. After cloning, run `npm test` to validate the manifests and test the live service. See [SKILL.md](skills/findthatdude/SKILL.md) for the workflow.

[MIT license](LICENSE)
