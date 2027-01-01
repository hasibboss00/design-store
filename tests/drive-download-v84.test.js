'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { driveFileId, directDownloadUrl } = require('../lib/drive-download');

const ID = '1AbC_dEf-GhIjKlMnOpQrStUvWxYz0123';

test('v84 direct download URL from Drive file links', () => {
  const want = 'https://drive.usercontent.google.com/download?id=' + ID +
    '&export=download&confirm=t';
  assert.equal(directDownloadUrl(
    'https://drive.google.com/file/d/' + ID + '/view?usp=sharing'), want);
  assert.equal(directDownloadUrl(
    'https://drive.google.com/open?id=' + ID), want);
  assert.equal(directDownloadUrl(
    'https://drive.google.com/uc?id=' + ID + '&export=download'), want);
  assert.equal(directDownloadUrl(want), want);
});

test('v84 folder and other links keep the fallback (null)', () => {
  assert.equal(directDownloadUrl(
    'https://drive.google.com/drive/folders/' + ID), null);
  assert.equal(directDownloadUrl('https://example.com/file.apk'), null);
  assert.equal(directDownloadUrl('https://drive.google.com/'), null);
  assert.equal(directDownloadUrl(''), null);
  assert.equal(driveFileId('not a url'), null);
  // look-alike host must not pass
  assert.equal(directDownloadUrl(
    'https://drive.google.com.evil.example/file/d/' + ID + '/view'), null);
});

test('v84 server: direct URL only after confirmation; notifications admin-only', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-v84-'));
  const dataFile = path.join(dir, 'db.json');
  const store = require('../lib/store');
  const db = store.seed();
  db.settings.bkash = '01000000001';
  db.products[0].driveLink =
    'https://drive.google.com/file/d/' + ID + '/view?usp=sharing';
  db.products[1].driveLink =
    'https://drive.google.com/drive/folders/' + ID;
  fs.writeFileSync(dataFile, JSON.stringify(db));

  const port = 18784;
  const child = spawn(process.execPath, ['server.js'], {
    cwd: path.join(__dirname, '..'),
    env: { ...process.env, PORT: String(port), DATA_FILE: dataFile,
      ADMIN_PASSWORD: 'test-pass', SUPABASE_URL: '', DATABASE_URL: '' },
    stdio: 'ignore',
  });
  const base = 'http://127.0.0.1:' + port;
  try {
    for (let i = 0; i < 50; i++) {
      try { const r = await fetch(base + '/health'); if (r.ok) break; } catch {}
      await new Promise((r) => setTimeout(r, 100));
    }
    // notifications require admin
    assert.equal((await fetch(base + '/api/admin/notifications')).status, 401);

    const orderRes = await fetch(base + '/api/orders', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Buyer', phone: '01000000009', method: 'bkash',
        sender: '01000000009', trxId: 'TESTTRX84',
        items: [{ id: db.products[0].id, plan: 'year' },
                { id: db.products[1].id, plan: 'year' }],
      }),
    });
    assert.equal(orderRes.status, 201);
    const pending = (await orderRes.json()).order;
    // before confirmation: no link, no file ID anywhere
    assert.ok(!JSON.stringify(pending).includes(ID));
    assert.equal(pending.items[0].downloadUrl, undefined);

    const login = await fetch(base + '/api/admin/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'test-pass' }),
    });
    const cookie = login.headers.get('set-cookie').split(';')[0];

    const notes = await (await fetch(
      base + '/api/admin/notifications?since=0',
      { headers: { Cookie: cookie } })).json();
    assert.equal(notes.pendingOrders, 1);
    assert.equal(notes.orders[0].code, pending.code);

    const state = await (await fetch(base + '/api/admin/state',
      { headers: { Cookie: cookie } })).json();
    await fetch(base + '/api/admin/orders/' + state.orders[0].id + '/status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookie },
      body: JSON.stringify({ status: 'confirmed' }),
    });

    const lookup = await (await fetch(base + '/api/orders/lookup', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: pending.code, phone: '01000000009' }),
    })).json();
    const [fileItem, folderItem] = lookup.order.items;
    assert.equal(fileItem.directDownload, true);
    assert.equal(fileItem.downloadUrl,
      'https://drive.usercontent.google.com/download?id=' + ID +
      '&export=download&confirm=t');
    // stored owner link unchanged
    assert.equal(fileItem.driveLink,
      'https://drive.google.com/file/d/' + ID + '/view?usp=sharing');
    // folder keeps fallback: no direct URL
    assert.equal(folderItem.downloadUrl, undefined);
    assert.ok(folderItem.driveLink.includes('/drive/folders/'));
  } finally {
    child.kill();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
