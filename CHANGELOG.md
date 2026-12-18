# Changelog

## 1.5.0

Checks are free. FindThatDude links omit personal details. Have the user enter any required details on the site. Paid services require separate checkout.

Get the user’s permission before sharing a handle with all 13 platforms below or requesting a photo from its host. `allowExternal: true` covers the entire request. Omit unapproved handles and photos. Use public HTTPS photo URLs without credentials, query strings or fragments. By default, profile reviews skip external checks and handle checks return instructions.

Platforms checked are Bluesky, GitHub, GitLab, Keybase, Linktree, Medium, Reddit, SoundCloud, Substack, Telegram, TikTok, Vimeo and YouTube.

## 1.4.0

- Upgraded hosted Streamable HTTP MCP v1.4.0 parity with strict Draft-07 `additionalProperties: false` `outputSchema` across all 6 orthogonal tools (Glama TDQS `A 4.5/5.0`).
- Added actionable `webVerifierUrl`, `passUnlockUrl`, and pre-filled `conciergeUrl` deep-links on every tool result alongside `candidateSignalIds` bridging from `analyze_scam_message` to `score_catfish_signals`.
- Fixed `score_catfish_signals` output polarity/keys (`band`, `nextSteps`) and updated `--self-test` to validate `outputSchema` and both tool responses against live `https://findthatdude.org/api/mcp`.

## 1.3.1

- Restored the hosted Streamable HTTP endpoint and published tool schemas and discovery documents.
- Added a FindThatDude skill, client plugin manifests and an SVG icon.
- Added manifest validation and a live bridge smoke test.
- Moved the bridge from `bin/findthatdude-mcp.mjs` to `cli/findthatdude-mcp.mjs` for Claude directory compatibility. The npm command stays the same.
