# FindThatDude MCP Server (`org.findthatdude/mcp`)

[![Verified with FindThatDude.org](https://findthatdude.org/assets/findthatdude-badge.svg)](https://findthatdude.org/)

Zero-authentication **Model Context Protocol (MCP v1.3.0)** server and stdio-to-HTTP bridge for [FindThatDude.org](https://findthatdude.org/mcp) — lawful consumer dating safety, photo EXIF/C2PA header forensics, live 14-platform username probing, romance-scam linguistics detection, and 50-state official `.gov` court resolution.

## Quick Install

### Streamable HTTP (Claude Code / Cursor / Windsurf / ChatGPT)

- **Endpoint:** `https://findthatdude.org/api/mcp`
- **Playground & Live Sandbox:** [https://findthatdude.org/mcp](https://findthatdude.org/mcp)
- **Official MCP Registry ID:** `org.findthatdude/mcp`

**Claude Code CLI:**

```bash
claude mcp add --transport http findthatdude https://findthatdude.org/api/mcp
```

**Cursor / Claude Desktop / Windsurf JSON:**

```json
{
  "mcpServers": {
    "findthatdude": {
      "type": "http",
      "url": "https://findthatdude.org/api/mcp"
    }
  }
}
```

### Stdio Bridge (`npx`, Node >= 18)

```json
{
  "mcpServers": {
    "findthatdude": {
      "command": "npx",
      "args": ["-y", "github:theguysaccount/findthatdude-mcp"]
    }
  }
}
```

## Available Tools (`6`)

| Tool | Description |
| :--- | :--- |
| `audit_dating_profile` | Composite one-call profile audit: 14-platform handle sweep, FTC/IC3 scam-script detection, 50-state `.gov` lookup, VoIP pattern check, optional public `https://` `photoUrl` EXIF/C2PA header check, and pre-filled `webVerifierUrl`. |
| `check_username_footprint` | Live public profile probe across 14 consumer & developer sites (TikTok, YouTube, Telegram, Reddit, Bluesky, Linktree, Twitch, SoundCloud, Medium, Vimeo, Substack, GitHub, GitLab, Keybase). |
| `lookup_person_public_records` | Resolves official U.S. state `.gov` judicial court portals, DOJ `NSOPW.gov`, federal `CourtListener`, and candidate handle matches for a `First Last State` query (zero PII retained). |
| `analyze_scam_message` | Deterministic FTC & FBI IC3 romance-scam / pig-butchering detector (crypto/USDT asks, Telegram/WhatsApp off-app pivots, video-call avoidance). |
| `analyze_phone_pattern` | Validates US/international dialing structure and VoIP caution flags without storing numbers. |
| `score_catfish_signals` | Computes an FTC/IC3-grounded 0–100 catfish risk score from observed behavioral signals. |

## Self-Test

```bash
node bin/findthatdude-mcp.mjs --self-test
```

## Privacy & Lawful Use

FindThatDude is an independent, non-FCRA consumer safety utility. Images and queries are analyzed ephemerally and never stored for facial indexing or background screening. See [findthatdude.org/opt-out](https://findthatdude.org/opt-out) and [findthatdude.org/methodology](https://findthatdude.org/methodology).
