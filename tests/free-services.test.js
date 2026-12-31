'use strict';
const test = require('node:test');
const assert = require('node:assert');
const store = require('../lib/store');
const services = require('../lib/services');

test('persistence mode selection', () => {
  assert.equal(store.persistenceMode({}), 'json');
  assert.equal(store.persistenceMode({ DATABASE_URL: 'postgres://x' }), 'postgres');
  assert.equal(store.persistenceMode({ SUPABASE_URL: 'https://x.supabase.co', SUPABASE_SERVICE_KEY: 'k' }), 'supabase');
  assert.equal(store.persistenceMode({ SUPABASE_URL: 'https://x.supabase.co' }), 'json');
});

test('supabase load seeds then save upserts (mock fetch)', async () => {
  const calls = [];
  const cfg = { url: 'https://demo.supabase.co', key: 'secret-key' };
  const fetchMock = async (url, opts) => {
    calls.push({ url, method: opts.method, headers: opts.headers, body: opts.body });
    if (opts.method === 'GET') return { ok: true, text: async () => '[]' };
    return { ok: true, text: async () => '' };
  };
  const db = await store.loadSupabase(cfg, fetchMock);
  assert.ok(Array.isArray(db.products) && db.products.length > 0);
  assert.equal(calls[0].method, 'GET');
  assert.equal(calls[1].method, 'POST'); // seed inserted
  assert.equal(calls[0].headers.Authorization, 'Bearer secret-key');
  await store.saveSupabase(cfg, db, fetchMock);
  assert.equal(calls[2].method, 'POST');
  assert.match(calls[2].body, /app_store_state|CapCut Pro/);
});

test('supabase load returns stored state', async () => {
  const stored = store.seed();
  stored.settings.storeName = 'My Shop.';
  const fetchMock = async () => ({ ok: true, text: async () => JSON.stringify([{ data: stored }]) });
  const db = await store.loadSupabase({ url: 'https://d.supabase.co', key: 'k' }, fetchMock);
  assert.equal(db.settings.storeName, 'My Shop.');
  assert.equal(db.settings.ga4Id, ''); // new defaults merged
});

test('secret masking + public integrations contain no secret', () => {
  const s = { resendApiKey: 're_1234567890abcd', ga4Id: 'G-ABC123', emailTo: 'me@example.com' };
  assert.equal(services.adminSettings(s).resendApiKey, '••••••••abcd');
  assert.ok(services.isMasked(services.adminSettings(s).resendApiKey));
  const pub = services.publicIntegrations(s);
  assert.equal(pub.ga4Id, 'G-ABC123');
  assert.ok(!('resendApiKey' in pub) && !('emailTo' in pub));
});

test('email no-ops unconfigured, sends when configured, no drive link', async () => {
  assert.equal(await services.sendEmail({}, 'x', '<p>x</p>'), false);
  let sent = null;
  const fetchMock = async (url, opts) => { sent = { url, opts }; return { ok: true }; };
  const ok = await services.sendEmail(
    { resendApiKey: 're_x', emailFrom: 'Shop <a@b.com>', emailTo: 'me@example.com' },
    'New order', '<p>hi</p>', fetchMock);
  assert.equal(ok, true);
  assert.equal(sent.url, 'https://api.resend.com/emails');
  const html = services.orderEmailHtml(
    { code: 'AS-1', total: 299, status: 'pending', customer: { name: '<b>A</b>', phone: '01' },
      payment: { method: 'bkash', sender: '01', trxId: 'T1' },
      items: [{ name: 'CapCut', price: 299, driveLink: 'https://drive.google.com/secret' }] },
    'New order');
  assert.ok(!html.includes('drive.google.com'));
  assert.ok(html.includes('&lt;b&gt;'));
});
