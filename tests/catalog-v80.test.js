'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const store = require('../lib/store');

const EXPECTED = [
  'CapCut Pro', 'InShot', 'Wink', 'KineMaster Pro', 'Filmora Premium',
  'Alight Motion Pro', 'VN Video Editor', 'PowerDirector', 'PixLab',
  'PicsArt Pro', 'Adobe Lightroom Premium', 'Remini Pro', 'Hypic Premium',
  'EPIK', 'Photoroom', 'DramaBox', 'ReelShort', 'DramaWave', 'GoodShort',
  'NetShort', 'ShortMax', 'Netflix', 'MX Player', 'CamScanner', 'PDF Editor',
  'Truecaller', 'WPS Office Pro', 'Eyecon Premium', 'TeraBox Premium',
];

test('v80 seed is exactly the 29 apps in order with plan prices and logos', () => {
  const db = store.seed();
  assert.deepEqual(db.products.map((p) => p.name), EXPECTED);
  assert.equal(db.settings.catalogVersion, 81);
  assert.equal(db.settings.bundle5Price, 100);
  assert.equal(db.settings.bundle15Price, 300);
  for (const p of db.products) {
    assert.equal(p.price, 100, p.name);
    assert.equal(p.lifetimePrice, 300, p.name);
    assert.equal(p.sample, undefined, p.name);
    assert.doesNotMatch(p.name + ' ' + p.details, /sample/i, p.name);
    assert.match(p.image, /^\/logos\/[a-z0-9-]+\.webp$/, p.name);
    assert.ok(fs.existsSync(path.join(__dirname, '..', 'public', p.image)), p.image);
  }
  const counts = Object.fromEntries(db.categories.map((c) => [
    c.name, db.products.filter((p) => p.categoryId === c.id).length,
  ]));
  assert.deepEqual(counts, {
    'Video Editing': 8, 'Photo Editing': 7, 'Short Drama': 6,
    Streaming: 2, Utilities: 6,
  });
});

test('v80 migration replaces untouched old samples only', () => {
  const old = store.seed();
  old.settings = { ...old.settings, catalogVersion: undefined };
  old.products = [
    { id: 'p-capcut', name: 'Sample: CapCut Pro', categoryId: 'cat-thumbnails', price: 299, sample: true, stock: true, featured: false, driveLink: '', image: '' },
    { id: 'p-chatgpt', name: 'Sample: ChatGPT Plus', categoryId: 'cat-templates', price: 290, sample: true, stock: true, driveLink: 'https://drive.google.com/', image: '' },
  ];
  old.orders = [];
  const db = store.normalizeDb(old);
  assert.deepEqual(db.products.map((p) => p.name), EXPECTED);
  assert.equal(db.settings.catalogVersion, 81);
});

test('v84 owner data is never replaced by the v80 catalog migration', () => {
  const old = store.seed();
  old.settings = { ...old.settings, catalogVersion: undefined, bkash: '01' };
  old.products = [
    { id: 'p-capcut', name: 'Sample: CapCut Pro', categoryId: 'cat-thumbnails', price: 299, sample: true, stock: false, featured: true, driveLink: 'https://drive.google.com/file/real', image: '' },
  ];
  old.orders = [{ id: 'o1', code: 'KEEP1' }];
  const db = store.normalizeDb(old);
  assert.equal(db.products.length, 1);
  assert.equal(db.products[0].price, 299); // not reset
  assert.equal(db.products[0].driveLink, 'https://drive.google.com/file/real');
  assert.equal(db.products[0].stock, false);
  assert.equal(db.settings.bkash, '01');
  assert.deepEqual(db.orders, [{ id: 'o1', code: 'KEEP1' }]);
});
