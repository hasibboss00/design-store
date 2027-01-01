'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const store = require('../lib/store');

function ownerDb() {
  const db = store.seed();
  db.settings = {
    ...db.settings, catalogVersion: undefined,
    bkash: '01000000001', nagad: '01000000002', rocket: '01000000003',
    supportWhatsApp: '8801000000000', bundle5Price: 120,
  };
  db.products[0].driveLink = 'https://drive.google.com/file/owner-link';
  db.products[0].price = 150;
  db.products[0].lifetimePrice = 450;
  db.products[0].stock = false;
  db.products[0].featured = true;
  db.products.push({
    id: 'p-owner-custom', name: 'Owner Custom App', categoryId: 'cat-utilities',
    price: 777, lifetimePrice: 999, stock: true,
    driveLink: 'https://drive.google.com/file/custom', image: '', details: 'Mine',
  });
  db.orders = [{ id: 'o1', code: 'AS-KEEP1', total: 150, status: 'pending' }];
  return db;
}

test('v84 seed is not owner data; admin changes are', () => {
  assert.equal(store.hasOwnerData(store.seed()), false);
  assert.equal(store.hasOwnerData(ownerDb()), true);
});

test('v84 normalize/migration never overwrites owner data', () => {
  const before = ownerDb();
  const snapshot = JSON.parse(JSON.stringify(before.products));
  const db = store.normalizeDb(JSON.parse(JSON.stringify(before)));
  assert.deepEqual(db.products, snapshot); // price/drive/stock/custom kept
  assert.equal(db.products.length, 30); // custom app not deleted
  assert.deepEqual(db.orders, before.orders);
  assert.equal(db.settings.bkash, '01000000001');
  assert.equal(db.settings.nagad, '01000000002');
  assert.equal(db.settings.rocket, '01000000003');
  assert.equal(db.settings.bundle5Price, 120);
});

test('v84 empty Supabase imports existing local owner data, not seed', async () => {
  const calls = [];
  const fetchMock = async (url, opts) => {
    calls.push(opts);
    if (opts.method === 'GET') return { ok: true, text: async () => '[]' };
    return { ok: true, text: async () => '' };
  };
  const db = await store.loadSupabase(
    { url: 'https://demo.supabase.co', key: 'k' }, fetchMock, ownerDb());
  assert.equal(db.products[0].driveLink, 'https://drive.google.com/file/owner-link');
  assert.equal(db.settings.bkash, '01000000001');
  assert.equal(db.orders.length, 1);
  assert.match(calls[1].body, /owner-link/);
  assert.match(calls[1].body, /01000000001/);
});

test('v84 empty Postgres imports existing local owner data, not seed', async () => {
  const queries = [];
  const pool = {
    query: async (sql, params) => {
      queries.push({ sql, params });
      if (/^SELECT/.test(sql)) return { rows: [] };
      return { rows: [] };
    },
  };
  const db = await store.loadPostgres(ownerDb(), pool);
  assert.equal(db.products[0].price, 150);
  assert.equal(db.orders[0].code, 'AS-KEEP1');
  const insert = queries.find((q) => /^INSERT/.test(q.sql));
  assert.match(insert.params[0], /owner-link/);
});

test('v84 remote load failure blocks remote saves (degraded health)', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'appstore-v84-'));
  const script = `
    const store = require(${JSON.stringify(path.join(__dirname, '..', 'lib', 'store'))});
    (async () => {
      await store.load();
      const before = store.info();
      await store.save();
      const after = store.info();
      console.log(JSON.stringify({ before, after }));
    })().catch((e) => { console.error(e); process.exit(1); });
  `;
  const run = spawnSync(process.execPath, ['-e', script], {
    encoding: 'utf8',
    env: {
      ...process.env,
      DATA_FILE: path.join(dir, 'db.json'),
      SUPABASE_URL: 'https://127.0.0.1:9',
      SUPABASE_SERVICE_KEY: 'test-key',
      DATABASE_URL: '',
    },
  });
  assert.equal(run.status, 0, run.stderr);
  const out = JSON.parse(run.stdout.trim().split('\n').pop());
  assert.equal(out.before.mode, 'supabase');
  assert.equal(out.before.ok, false);
  assert.equal(out.before.remoteWritable, false);
  assert.equal(out.after.ok, false); // save did not "succeed" over remote
  assert.equal(out.after.remoteWritable, false);
  assert.equal(out.after.error, out.before.error);
});

test('v84 backup/restore round-trip; bad file changes nothing', () => {
  const owner = ownerDb();
  const backup = store.makeBackup(owner);
  assert.equal(backup.app, 'app-store-backup');
  const restored = store.replaceDb(JSON.parse(JSON.stringify(backup)));
  assert.equal(restored.products[0].driveLink, 'https://drive.google.com/file/owner-link');
  assert.equal(restored.products.length, 30);
  assert.equal(restored.settings.rocket, '01000000003');
  assert.equal(restored.orders[0].code, 'AS-KEEP1');

  const beforeRef = store.db;
  for (const bad of [null, {}, { products: [] },
    { products: [{ id: 'x' }], orders: [], categories: [], settings: {} },
    { app: 'app-store-backup', data: { products: 'no', orders: [], categories: [], settings: {} } }]) {
    assert.throws(() => store.replaceDb(bad), /Invalid backup file/);
    assert.equal(store.db, beforeRef); // untouched
  }
  // Raw (unwrapped) state also restores.
  const raw = store.replaceDb(JSON.parse(JSON.stringify(owner)));
  assert.equal(raw.products[0].price, 150);
});
