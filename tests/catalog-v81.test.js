'use strict';
const test = require('node:test');
const assert = require('node:assert');
const store = require('../lib/store');

test('v81 repair fills missing lifetimePrice on already-v80 live data, preserving admin data', () => {
  const old = store.seed();
  old.settings = { ...old.settings, catalogVersion: 80, bkash: '01', nagad: '02', rocket: '03' };
  // Simulate live v80 saved data: lifetimePrice absent / zero.
  for (const p of old.products) delete p.lifetimePrice;
  old.products[1].lifetimePrice = 0;
  // Admin-customised values must survive.
  old.products[2].lifetimePrice = 250;
  old.products[0].driveLink = 'https://drive.google.com/file/real';
  old.products[0].stock = false;
  old.products[0].featured = true;
  old.products[0].image = 'data:image/png;base64,AAAA';
  old.orders = [{ code: 'KEEP1' }];

  const db = store.normalizeDb(old);
  assert.equal(db.settings.catalogVersion, 81);
  assert.equal(db.products.length, 29);
  for (const p of db.products) {
    assert.ok(Number(p.lifetimePrice) > 0, p.name);
    if (p.name !== 'Wink') assert.equal(p.lifetimePrice, 300, p.name);
  }
  assert.equal(db.products[2].lifetimePrice, 250); // admin price kept
  assert.equal(db.products[0].driveLink, 'https://drive.google.com/file/real');
  assert.equal(db.products[0].stock, false);
  assert.equal(db.products[0].featured, true);
  assert.equal(db.products[0].image, 'data:image/png;base64,AAAA');
  assert.deepEqual(db.orders, [{ code: 'KEEP1' }]);
  assert.equal(db.settings.bkash, '01');
  assert.equal(db.settings.nagad, '02');
  assert.equal(db.settings.rocket, '03');
});
