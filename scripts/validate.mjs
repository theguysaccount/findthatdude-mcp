import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = path => readFileSync(path, 'utf8');
const json = path => JSON.parse(read(path));
const pkg = json('package.json');
const server = json('server.json');
const {name, version} = json('plugin.json');
assert.equal(pkg.version, version);
assert.equal(version, server.version);
assert.ok(server.description.length > 0 && server.description.length <= 100);
assert.equal(server.$schema, 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json');
assert.equal(server.icons[0].mimeType, 'image/svg+xml');
assert.equal(server.icons[0].src, new URL('/favicon.svg', pkg.homepage).href);
assert.deepEqual(json('mcp.json').mcpServers[name], server.remotes[0]);
assert.equal(json('.mcp.json').mcpServers[name].url, server.remotes[0].url);
assert.equal(server.remotes[0].type, 'streamable-http');
assert.ok(json('glama.json').maintainers.length);
assert.ok(read(`skills/${name}/SKILL.md`).startsWith(`---\nname: ${name}\ndescription: `));
for (const host of ['claude', 'codex', 'cursor']) {
  const dir = `.${host}-plugin`;
  const plugin = json(dir + '/plugin.json');
  assert.equal(plugin.name, name);
  assert.equal(plugin.version, version);
  assert.equal(plugin.mcpServers, './.mcp.json');
  if (host === 'codex') continue;
  const entry = json(dir + '/marketplace.json').plugins[0];
  assert.equal(entry.name, name);
  assert.equal(entry.version, version);
  if (host === 'claude') {
    assert.equal(plugin.privacyPolicyUrl, pkg.homepage + '#privacy');
    assert.equal(json(dir + '/marketplace.json').privacyPolicyUrl, plugin.privacyPolicyUrl);
  } else {
    assert.deepEqual(Object.keys(plugin.author).sort(), ['email', 'name']);
    assert.ok(read(plugin.logo).includes('<svg'));
  }
}
