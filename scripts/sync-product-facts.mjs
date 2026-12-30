import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = name => readFileSync(new URL(name, root), 'utf8');
const manifest = JSON.parse(read('product-manifest.json'));
assert.equal(manifest.schemaVersion, 2, 'Memory product manifest schema 2 required');
assert.equal(manifest.currency, 'EUR');
assert.equal(manifest.billingInterval, 'month');

const { profiles, defaultProfile, plans, connection, hosting, burstLimit } = manifest;
for (const name of ['kern', 'pflege', 'admin', 'directory']) {
  const profile = profiles[name];
  for (const list of [profile, profile.withApps]) {
    assert.equal(list.names.length, list.count, `Invalid tool count for ${name}`);
    assert.equal(new Set(list.names).size, list.count, `Duplicate tools for ${name}`);
    assert(!list.names.includes('nex_sm_bridge'), 'Retired tool in registry');
  }
}
assert.deepEqual(manifest.tools, profiles[defaultProfile], 'Default tool registry differs from its profile');
assert.equal(defaultProfile, 'kern');
assert.equal(connection.endpoint, 'https://memory.studiomeyer.io/mcp-base');
const subscriptionPlans = [plans.free, plans.pro, plans.max];
for (const tier of ['free', 'pro', 'max']) {
  const name = plans[tier].baseProfile;
  assert.equal(name, tier === 'free' ? 'kern' : 'pflege', tier + ' base profile');
  for (const list of [profiles[name], profiles[name].withApps]) {
    assert(list.names.includes('nex_delegate'), 'Mailbox missing from ' + tier);
  }
}
for (const plan of subscriptionPlans) {
  assert(Number.isFinite(plan.monthlyEur) && plan.monthlyEur >= 0, 'Invalid subscription price');
  assert(Number.isFinite(plan.yearlyEur) && plan.yearlyEur >= 0, 'Invalid yearly price');
}
for (const amount of [plans.pro.monthlyAiBudgetEur, plans.max.monthlyAiBudgetEur]) {
  assert(Number.isFinite(amount) && amount > 0, 'Invalid AI budget');
}
for (const plan of [plans.team, plans.custom]) {
  assert.equal(plan.monthlyEur, null);
  assert.equal(plan.availability, 'on request');
}

// Prices are named in one place only: the pricing section of the website.
const pricing = 'https://studiomeyer.io/en/services/memory#pricing';
const count = value => value === -1 ? 'Unlimited' : value.toLocaleString('en-US');
const routes = {
  kern: connection.endpoint,
  pflege: connection.endpoint,
  admin: '/mcp?profile=admin',
  directory: '/mcp-directory',
};
const profileTable = [
  '| Profile | Endpoint | Without MCP Apps | With MCP Apps |',
  '| --- | --- | ---: | ---: |',
  ...Object.entries(routes).map(([name, path]) => {
    const profile = profiles[name];
    const url = new URL(path, connection.endpoint);
    const tiers = subscriptionPlans.filter(plan => plan.baseProfile === name).map(plan => plan.name);
    const label = tiers.length ? ` (${tiers.join(', ')})` : '';
    return `| \`${name}\`${label} | \`${url}\` | ${profile.count} | ${profile.withApps.count} |`;
  }),
].join('\n');
const german = read('README.de.md');
for (const row of profileTable.split('\n').slice(2)) {
  assert(german.includes(row), 'Update the German profile table to match ' + row);
}
const rateLines = subscriptionPlans.map(p =>
  `    - ${p.name}: ${count(p.limits.maxApiCallsPerDay)} calls/day`).join('\n');

const values = {
  profile_table: profileTable,
  profile_counts: JSON.stringify(Object.fromEntries(Object.entries(profiles).map(([name, p]) =>
    [name, { withoutApps: p.count, withApps: p.withApps.count }])), null, 2).replaceAll('\n', '\n      '),
  directory_tools: profiles.directory.names.map(tool => `\`${tool}\``).join(', '),
  rate_lines: rateLines,
  burst_limit: String(burstLimit.defaultRequestsPerMinute),
  hosting_country: hosting.country,
  hosting_city: hosting.city,
  hosting_provider: hosting.provider,
  endpoint: connection.endpoint,
  origin: new URL(connection.endpoint).origin,
  server_version: manifest.serverVersion,
  scopes: manifest.scopes.map(scope => `\`${scope}\``).join(', '),
};
function render(name) {
  return read(`templates/${name}.in`).replace(/\{\{([a-z_]+)\}\}/g, (_, key) => {
    assert(Object.hasOwn(values, key), `Unknown fact ${key}`);
    return values[key];
  });
}
const updates = new Map(['README.md', 'openapi.yaml', 'server.json'].map(name => [name, render(name)]));
const postmanPath = 'postman/StudioMeyer-Memory-API.postman_collection.json';
const collection = JSON.parse(read(postmanPath));
collection.info.description = `StudioMeyer Memory REST requests. Create an API key in the portal (https://studiomeyer.io/en/portal/memory#memory-key) and set it as api_key. See ${values.origin}/openapi.json for the supported data API. For MCP, connect to ${values.endpoint} and use tools/list to see the tools available to your profile. Plans and prices: ${pricing}`;
collection.variable.find(v => v.key === 'base_url').value = values.origin;
const exportRequest = collection.item.flatMap(group => group.item)
  .find(item => item.request.url.raw === '{{base_url}}/api/export');
exportRequest.name = 'Export Markdown snapshot';
updates.set(postmanPath, JSON.stringify(collection, null, 2) + '\n');

const check = process.argv.includes('--check');
for (const [name, text] of updates) {
  if (read(name) === text) continue;
  if (check) {
    console.error(`Product facts drift: ${name}`);
    process.exitCode = 1;
  } else {
    writeFileSync(new URL(name, root), text);
  }
}
if (!process.exitCode) console.log(`Documentation facts match Memory ${manifest.serverVersion}`);
