# FindThatDude MCP

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-theguysaccount-findthatdude-mcp-25aae763/badge.svg)](https://www.tensorblock.co/mcp/servers/github-theguysaccount-findthatdude-mcp-25aae763)

Check dating scam signals, review public handles and find US court portals. The Node.js bridge forwards requests to the [hosted service](https://findthatdude.org/mcp) over Streamable HTTP. No API key is required.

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
| `check_username_footprint` | Check a public handle on 14 platforms. Matches do not establish identity. |
| `analyze_phone_pattern` | Check phone formatting and area code patterns. Carrier and owner are unknown. |
| `analyze_scam_message` | Identify phrase matches in a redacted dating message. A match alone does not establish fraud. |
| `lookup_person_public_records` | Resolve a full name and state to manual public-record search links. No records are retrieved. |
| `audit_dating_profile` | Combine supplied observations, optional public image headers, handle checks, court links and message patterns. Only selected signal IDs affect the score. |

## Privacy and limits

Use for consumer dating safety only. Redact sensitive messages. Public handles can be shared by unrelated people. Court links support manual research. Do not use these tools for tenant, credit or employment screening. See the [MCP privacy policy](https://findthatdude.org/mcp#privacy) and [security policy](SECURITY.md).

## Skill and validation

```sh
npx -y skills add theguysaccount/findthatdude-mcp --list
```

For direct execution use `node cli/findthatdude-mcp.mjs --self-test`. After cloning, run `npm test` to validate the manifests and test the live service. See [SKILL.md](skills/findthatdude/SKILL.md) for the workflow.

[MIT license](LICENSE)
