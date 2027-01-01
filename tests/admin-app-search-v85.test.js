'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const appJs = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
const fnSrc = appJs.match(/function filterAdminApps\(products, query\) \{[\s\S]*?\n\}/)[0];
const filterAdminApps = new Function(fnSrc + '; return filterAdminApps;')();

const apps = [
  { id: '1', name: 'CapCut Pro', driveLink: 'x' },
  { id: '2', name: 'Netflix', driveLink: '' },
  { id: '3', name: 'capcut lite', driveLink: '' },
  { id: '4', name: 'Wink', driveLink: 'y' },
];

test('empty query returns all apps, data untouched', () => {
  const before = JSON.stringify(apps);
  assert.strictEqual(filterAdminApps(apps, '').length, 4);
  assert.strictEqual(filterAdminApps(apps, '   ').length, 4);
  assert.strictEqual(JSON.stringify(apps), before);
});

test('partial, case-insensitive name match', () => {
  assert.deepStrictEqual(filterAdminApps(apps, 'cap').map((p) => p.id), ['1', '3']);
  assert.deepStrictEqual(filterAdminApps(apps, 'NET').map((p) => p.id), ['2']);
  assert.deepStrictEqual(filterAdminApps(apps, 'Pro').map((p) => p.id), ['1']);
});

test('no match returns empty list', () => {
  assert.deepStrictEqual(filterAdminApps(apps, 'zzzz'), []);
});

test('admin Apps search UI is wired', () => {
  assert.match(appJs, /id="admin-app-search"/);
  assert.match(appJs, /No apps found/);
  assert.match(appJs, /admin-app-search-clear/);
  assert.match(appJs, /of ' \+ total \+ ' apps/);
});
