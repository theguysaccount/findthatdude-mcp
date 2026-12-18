#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio <-> Streamable HTTP bridge for FindThatDude.org.
 * Connects any stdio MCP host (Claude Desktop, Cursor, Windsurf, Codex) to
 * https://findthatdude.org/api/mcp using native Node >= 18 fetch.
 */

const DEFAULT_ENDPOINT = 'https://findthatdude.org/api/mcp';
const args = process.argv.slice(2);

function getArgValue(flag) {
  const idx = args.indexOf(flag);
  return idx !== -1 && idx + 1 < args.length ? args[idx + 1] : '';
}

const endpoint = getArgValue('--url') || process.env.FTD_MCP_URL || DEFAULT_ENDPOINT;

if (args.includes('--version') || args.includes('-v')) {
  process.stdout.write('findthatdude-mcp 1.5.0\n');
  process.exit(0);
}

if (args.includes('--help') || args.includes('-h')) {
  process.stdout.write(
    [
      'findthatdude-mcp — FindThatDude MCP stdio-to-HTTP bridge (v1.5.0)',
      '',
      'Usage:',
      '  npx -y github:theguysaccount/findthatdude-mcp',
      '  findthatdude-mcp [--url https://findthatdude.org/api/mcp] [--self-test]',
      '',
      'Environment:',
      '  FTD_MCP_URL  Override remote Streamable HTTP MCP endpoint',
      '',
    ].join('\n')
  );
  process.exit(0);
}

async function forwardJsonRpc(msg) {
  if (!msg || typeof msg !== 'object') return null;

  if (msg.method === 'ping' && msg.id !== undefined && msg.id !== null) {
    return { jsonrpc: '2.0', id: msg.id, result: {} };
  }

  const isNotification =
    msg.id === undefined || msg.id === null || String(msg.method || '').startsWith('notifications/');
  try {
    const destination = new URL(endpoint);
    if (destination.protocol !== 'https:' || destination.username || destination.password || destination.search || destination.hash)
      throw new Error('Use a clean HTTPS endpoint.');
    const res = await fetch(endpoint, {
      redirect: 'error',
      signal: AbortSignal.timeout(20000),
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
        'User-Agent': args.includes('--self-test') ? 'FindThatDude-Inspector/1.5.0' : 'findthatdude-mcp/1.5.0',
      },
      body: JSON.stringify(msg),
    });

    if (res.status === 202 || res.status === 204 || isNotification) {
      return null;
    }

    const text = await res.text();
    if (!text.trim()) return null;
    return JSON.parse(text);
  } catch (err) {
    if (isNotification) return null;
    return {
      jsonrpc: '2.0',
      id: msg.id,
      error: {
        code: -32603,
        message: 'MCP request failed. Check the HTTPS endpoint.',
      },
    };
  }
}

async function runSelfTest() {
  const initRes = await forwardJsonRpc({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion: '2025-03-26',
      clientInfo: { name: 'findthatdude-mcp-self-test', version: '1.5.0' },
      capabilities: {},
    },
  });
  if (!initRes?.result?.serverInfo?.name) {
    throw new Error(`initialize failed: ${JSON.stringify(initRes)}`);
  }

  const notifRes = await forwardJsonRpc({
    jsonrpc: '2.0',
    method: 'notifications/initialized',
  });
  if (notifRes !== null) {
    throw new Error(`Expected null for notification, got: ${JSON.stringify(notifRes)}`);
  }

  const listRes = await forwardJsonRpc({
    jsonrpc: '2.0',
    id: 2,
    method: 'tools/list',
    params: {},
  });
  const tools = listRes?.result?.tools || [];
  const toolNames = tools.map((t) => t.name);
  for (const req of [
    'score_catfish_signals',
    'check_username_footprint',
    'analyze_phone_pattern',
    'analyze_scam_message',
    'lookup_person_public_records',
    'audit_dating_profile',
  ]) {
    const tool = tools.find((t) => t.name === req);
    if (!tool) {
      throw new Error(`Missing expected tool "${req}" in [${toolNames.join(', ')}]`);
    }
    if (!tool.outputSchema || tool.outputSchema.additionalProperties !== false) {
      throw new Error(`Tool "${req}" missing strict Draft-07 outputSchema`);
    }
  }

  const scoreRes = await forwardJsonRpc({
    jsonrpc: '2.0',
    id: 3,
    method: 'tools/call',
    params: {
      name: 'score_catfish_signals',
      arguments: {
        signalIds: ['fin_crypto_invest', 'comm_off_platform'],
        targetHint: '@demo_check',
      },
    },
  });
  const sc = scoreRes?.result?.structuredContent;
  if (!sc?.band || !Array.isArray(sc?.nextSteps) || !sc?.webVerifierUrl || !sc?.conciergeUrl) {
    throw new Error(`score_catfish_signals schema parity check failed: ${JSON.stringify(scoreRes)}`);
  }

  const auditRes = await forwardJsonRpc({
    jsonrpc: '2.0',
    id: 4,
    method: 'tools/call',
    params: {
      name: 'audit_dating_profile',
      arguments: {
        messageText: 'A redacted example message',
      },
    },
  });
  if (auditRes?.result?.structuredContent?.photoForensics !== null || !auditRes?.result?.structuredContent?.webVerifierUrl) {
    throw new Error(`audit_dating_profile returned incomplete content: ${JSON.stringify(auditRes)}`);
  }

  process.stdout.write(
    JSON.stringify({
      ok: true,
      endpoint,
      serverInfo: initRes.result.serverInfo,
      tools: toolNames,
    }) + '\n'
  );
}

if (args.includes('--self-test')) {
  runSelfTest()
    .then(() => process.exit(0))
    .catch((err) => {
      process.stderr.write(`Self-test failed: ${err?.message || err}\n`);
      process.exit(1);
    });
} else {
  let buffer = Buffer.alloc(0);
  let lspFraming = false;
  let pending = Promise.resolve();

  function enqueueMessage(rawJson) {
    pending = pending.then(async () => {
      let msg;
      try {
        msg = JSON.parse(rawJson);
      } catch {
        process.stdout.write(
          JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) + '\n'
        );
        return;
      }
      const reply = await forwardJsonRpc(msg);
      if (!reply) return;
      const out = JSON.stringify(reply);
      if (lspFraming) {
        const bytes = Buffer.byteLength(out, 'utf8');
        process.stdout.write(`Content-Length: ${bytes}\r\n\r\n${out}`);
      } else {
        process.stdout.write(out + '\n');
      }
    });
  }

  function drainBuffer() {
    while (buffer.length > 0) {
      const head = buffer.slice(0, 64).toString('utf8');
      if (/^Content-Length:\s*\d+/i.test(head)) {
        lspFraming = true;
        const headerEnd = buffer.indexOf('\r\n\r\n');
        if (headerEnd === -1) { if(buffer.length>8192)process.exit(1); return; }
        const headerText = buffer.slice(0, headerEnd).toString('utf8');
        const m = headerText.match(/Content-Length:\s*(\d+)/i);
        if (!m) {
          buffer = Buffer.alloc(0);
          return;
        }
        const len = Number(m[1]);
        if (!Number.isSafeInteger(len)||len>64*1024)process.exit(1);
        const bodyStart = headerEnd + 4;
        if (buffer.length < bodyStart + len) return;
        const rawJson = buffer.slice(bodyStart, bodyStart + len).toString('utf8');
        buffer = buffer.slice(bodyStart + len);
        enqueueMessage(rawJson);
      } else {
        const nl = buffer.indexOf('\n');
        if (nl === -1) { if(buffer.length>64*1024)process.exit(1);return; }
        if(nl>64*1024)process.exit(1);
        const line = buffer.slice(0, nl).toString('utf8').trim();
        buffer = buffer.slice(nl + 1);
        if (line) enqueueMessage(line);
      }
    }
  }

  process.stdin.on('data', (chunk) => {
    buffer = Buffer.concat([buffer, chunk]);
    drainBuffer();
  });

  process.stdin.on('end', () => {
    const tail = buffer.toString('utf8').trim();
    if (tail) enqueueMessage(tail);
    pending.then(() => process.exit(0));
  });
}
