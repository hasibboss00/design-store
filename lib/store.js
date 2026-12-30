'use strict';
/*
 * Data layer for App Store.
 *
 * Current implementation: a single JSON file with atomic writes
 * (write to temp file, then rename). This keeps the app dependency-free
 * and works on Render's free web service.
 *
 * Persistence modes (free-for-dev):
 *  1. Supabase (recommended): SUPABASE_URL + SUPABASE_SERVICE_KEY
 *     (or SUPABASE_SERVICE_ROLE_KEY). Whole store state is one JSONB row
 *     in public.app_store_state (see README for the one-time SQL).
 *  2. Postgres/Neon: DATABASE_URL (uses the `pg` package, auto-creates
 *     the same app_store_state table).
 *  3. JSON file fallback (DATA_FILE) — Render free disk is ephemeral,
 *     so this resets on redeploy; use mode 1 or 2 for real orders.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_FILE = process.env.DATA_FILE
  ? path.resolve(process.env.DATA_FILE)
  : path.join(__dirname, '..', 'data', 'db.json');

function uid(prefix) {
  return prefix + crypto.randomBytes(6).toString('hex');
}

function seed() {
  const categories = [
    { id: 'cat-posters', name: 'Premium Apps', icon: 'crown', sort: 1 },
    { id: 'cat-thumbnails', name: 'Editing Apps', icon: 'pen-tool', sort: 2 },
    { id: 'cat-social', name: 'Streaming', icon: 'play', sort: 3 },
    { id: 'cat-logos', name: 'VPN', icon: 'shield', sort: 4 },
    { id: 'cat-templates', name: 'AI Tools', icon: 'zap', sort: 5 },
    { id: 'cat-bundles', name: 'Bundles', icon: 'gift', sort: 6 },
  ];
  const includes = ['Premium App Access', 'Drive Access After Payment Confirmation', 'Support If You Face Any Problem'];
  const sampleNote = ' Sample app — replace the details, price and Drive link from the admin panel.';
  const products = [
    {
      id: 'p-capcut', name: 'Sample: CapCut Pro', categoryId: 'cat-thumbnails',
      price: 299, oldPrice: 599, stock: true, art: 'capcut', image: '',
      details: 'Premium video editing app access for creators.' + sampleNote,
      includes, driveLink: 'https://drive.google.com/', sample: true, createdAt: Date.now() - 700000,
    },
    {
      id: 'p-netflix', name: 'Sample: Netflix Premium', categoryId: 'cat-social',
      price: 200, oldPrice: 399, stock: true, art: 'netflix', image: '',
      details: 'Premium streaming app access for movies and shows.' + sampleNote,
      includes, driveLink: 'https://drive.google.com/', sample: true, createdAt: Date.now() - 600000,
    },
    {
      id: 'p-chatgpt', name: 'Sample: ChatGPT Plus', categoryId: 'cat-templates',
      price: 290, oldPrice: 590, stock: true, art: 'chatgpt', image: '',
      details: 'Premium AI tool access for writing, ideas and everyday work.' + sampleNote,
      includes, driveLink: 'https://drive.google.com/', sample: true, createdAt: Date.now() - 500000,
    },
    {
      id: 'p-nordvpn', name: 'Sample: NordVPN', categoryId: 'cat-logos',
      price: 249, oldPrice: 499, stock: true, art: 'vpn', image: '',
      details: 'Premium VPN app access for a safer, private connection.' + sampleNote,
      includes, driveLink: 'https://drive.google.com/', sample: true, createdAt: Date.now() - 400000,
    },
    {
      id: 'p-spotify', name: 'Sample: Spotify Premium', categoryId: 'cat-social',
      price: 179, oldPrice: 349, stock: true, art: 'spotify', image: '',
      details: 'Premium music streaming app access.' + sampleNote,
      includes, driveLink: 'https://drive.google.com/', sample: true, createdAt: Date.now() - 300000,
    },
    {
      id: 'p-canva', name: 'Sample: Canva Pro', categoryId: 'cat-thumbnails',
      price: 199, oldPrice: 399, stock: true, art: 'canva', image: '',
      details: 'Premium creative app access for posts, posters and thumbnails.' + sampleNote,
      includes, driveLink: 'https://drive.google.com/', sample: true, createdAt: Date.now() - 200000,
    },
    {
      id: 'p-youtube', name: 'Sample: YouTube Premium', categoryId: 'cat-posters',
      price: 149, oldPrice: 299, stock: true, art: 'youtube', image: '',
      details: 'Premium video app access without interruptions.' + sampleNote,
      includes, driveLink: 'https://drive.google.com/', sample: true, createdAt: Date.now() - 150000,
    },
    {
      id: 'p-app-bundle', name: 'Sample: Premium App Bundle', categoryId: 'cat-bundles',
      price: 399, oldPrice: 899, stock: true, art: 'bundle', image: '',
      details: 'Several premium apps together in one bundle.' + sampleNote,
      includes, driveLink: 'https://drive.google.com/', sample: true, createdAt: Date.now() - 100000,
    },
  ];
  return {
    categories,
    products,
    orders: [],
    settings: {
      storeName: 'App Store.',
      tagline: 'Unlock • Premium • Apps',
      bkash: '',
      nagad: '',
      rocket: '',
      supportWhatsApp: '',
      heroTitle: 'Premium apps,',
      heroAccent: 'Drive access',
      heroSub: 'after payment confirmation',
      heroCtaPrimary: 'Shop apps',
      heroCtaSecondary: 'View bundles',
      featuredHeading: 'Featured apps',
      categoriesHeading: 'Shop by category',
      whyHeading: 'Why buy here',
      howHeading: 'How it works',
      flashHeading: 'Flash Sale',
      shopHeading: 'All apps',
      faqHeading: 'Questions, answered',
      finalCtaHeading: 'Your next premium app is waiting',
      finalCtaText: 'Choose an app, pay with bKash, Nagad or Rocket, and your Drive access opens as soon as payment is confirmed.',
      faqItems: [
        { q: 'When do I get access after payment?', a: 'As soon as payment is confirmed. Until then, your order stays in verification and the Drive button stays hidden. After confirmation, it opens in your downloads.' },
        { q: 'How do I pay?', a: 'Send Money with bKash, Nagad or Rocket to the number shown at checkout, then enter your sender number and TrxID.' },
        { q: 'I paid but my order is still pending. What now?', a: 'Please wait a little for verification. If it stays pending, contact support with your order code and TrxID so it can be checked quickly.' },
        { q: 'I ordered on another phone. How do I find my order?', a: 'Go to My Orders and use Find My Order with your order code and the phone number you ordered with.' },
      ],
      notifyNewOrder: true,
      storyEnabled: true,
      // Free services (admin Settings -> Free services). Secrets among
      // these (resendApiKey) are never sent in public API responses.
      siteUrl: '',
      ga4Id: '',
      plausibleDomain: '',
      sentryDsn: '',
      resendApiKey: '',
      emailFrom: '',
      emailTo: '',
      cloudinaryCloudName: '',
      cloudinaryUploadPreset: '',
      accent: '#39ff14',
      bgEffect: 'code-rain',
      hackerTheme: 1,
      appPivot: 1,
    },
  };
}

/* One-time pivot: designs -> apps (2026-12-30).
   Only untouched seed defaults/samples are migrated. Owner-customised
   products, orders, customers and payment numbers are preserved.
   Sample products keep their id (orders/cart keep working) and keep
   any price/stock/image/Drive link the owner already changed. */
function migrateToApps(db) {
  const s = db.settings || (db.settings = {});
  const settingMap = {
    storeName: ['Design Store.', 'App Store.'],
    tagline: ['Create • Design • Inspire', 'Unlock • Premium • Apps'],
    heroTitle: ['Premium designs,', 'Premium apps,'],
    heroCtaPrimary: ['Shop designs', 'Shop apps'],
    featuredHeading: ['Featured designs', 'Featured apps'],
    shopHeading: ['The full collection', 'The full app collection'],
    finalCtaHeading: ['Your next design is waiting', 'Your next premium app is waiting'],
    finalCtaText: [
      'Choose a pack, pay with bKash, Nagad or Rocket, and your Drive access opens as soon as payment is confirmed.',
      'Choose an app, pay with bKash, Nagad or Rocket, and your Drive access opens as soon as payment is confirmed.',
    ],
  };
  for (const [key, [oldVal, newVal]] of Object.entries(settingMap)) {
    if (s[key] === oldVal) s[key] = newVal;
  }
  if (Array.isArray(s.faqItems) && s.faqItems[0] && s.faqItems[0].q === 'When do I get the Drive access?') {
    s.faqItems[0] = { ...s.faqItems[0], q: 'When do I get the app access?' };
  }

  const catMap = {
    'cat-posters': ['Posters', 'Premium Apps', 'crown', 1],
    'cat-thumbnails': ['Thumbnails', 'Editing Apps', 'pen-tool', 2],
    'cat-social': ['Social Media', 'Streaming', 'play', 3],
    'cat-logos': ['Logos', 'VPN', 'shield', 4],
    'cat-templates': ['Templates', 'AI Tools', 'zap', 5],
    'cat-bundles': ['Bundles', 'Bundles', 'gift', 6],
  };
  if (Array.isArray(db.categories)) {
    for (const c of db.categories) {
      const m = catMap[c.id];
      if (m && c.name === m[0]) { c.name = m[1]; c.icon = m[2]; c.sort = m[3]; }
    }
  }

  const fresh = seed();
  const byId = Object.fromEntries(fresh.products.map((p) => [p.id, p]));
  // old sample id -> [new sample id, old seed price, old seed oldPrice]
  const productMap = {
    'p-yt-thumb': ['p-capcut', 149, 299],
    'p-fb-post': ['p-netflix', 199, 399],
    'p-eid-poster': ['p-chatgpt', 299, 599],
    'p-ig-story': ['p-spotify', 179, 349],
    'p-logo-pack': ['p-nordvpn', 249, 499],
    'p-social-bundle': ['p-app-bundle', 399, 899],
  };
  let migratedSamples = 0;
  if (Array.isArray(db.products)) {
    for (const p of db.products) {
      const m = productMap[p.id];
      if (!m || !p.sample || !/^Sample:/.test(p.name || '')) continue;
      const tpl = byId[m[0]];
      if (!tpl) continue;
      const keepPrice = p.price !== m[1] ? p.price : tpl.price;
      const keepOld = p.oldPrice !== m[2] ? p.oldPrice : tpl.oldPrice;
      const keepDrive = p.driveLink && p.driveLink !== 'https://drive.google.com/' ? p.driveLink : tpl.driveLink;
      const keepImage = p.image || '';
      const keepStock = p.stock;
      Object.assign(p, JSON.parse(JSON.stringify(tpl)), {
        id: p.id, price: keepPrice, oldPrice: keepOld,
        driveLink: keepDrive, image: keepImage, stock: keepStock,
        createdAt: p.createdAt || tpl.createdAt,
      });
      migratedSamples += 1;
    }
    if (migratedSamples) {
      for (const id of ['p-canva', 'p-youtube']) {
        if (!db.products.some((p) => p.id === id)) db.products.push(JSON.parse(JSON.stringify(byId[id])));
      }
    }
  }
  s.appPivot = 1;
}

let db = null;
let persistence = { mode: 'json', ok: true, error: '' };
let remoteSaveQueue = Promise.resolve();
let pgPool = null;

function supabaseConfig(env) {
  const e = env || process.env;
  const url = String(e.SUPABASE_URL || '').replace(/\/+$/, '');
  const key = e.SUPABASE_SERVICE_KEY || e.SUPABASE_SERVICE_ROLE_KEY || '';
  return url && key ? { url, key } : null;
}
function persistenceMode(env) {
  const e = env || process.env;
  if (supabaseConfig(e)) return 'supabase';
  if (e.DATABASE_URL) return 'postgres';
  return 'json';
}
function normalizeDb(raw) {
  if (!raw || !Array.isArray(raw.products) || !Array.isArray(raw.orders)) throw new Error('bad shape');
  const hadHackerTheme = !!(raw.settings && raw.settings.hackerTheme);
  const hadAppPivot = !!(raw.settings && raw.settings.appPivot);
  raw.settings = { ...seed().settings, ...(raw.settings || {}) };
  /* v65: website text is English — migrate the untouched
     Bangla default FAQ (admin-customised text is left alone). */
  if (Array.isArray(raw.settings.faqItems)) {
    raw.settings.faqItems = raw.settings.faqItems.map((f) =>
      f && f.q === 'পেমেন্টের পর access কখন পাবেন?'
        ? { q: 'When do I get access after payment?', a: 'As soon as payment is confirmed. Until then, your order stays in verification and the Drive button stays hidden. After confirmation, it opens in your downloads.' }
        : f);
  }
  if (!hadHackerTheme) { raw.settings.bgEffect = 'code-rain'; raw.settings.hackerTheme = 1; }
  if (!hadAppPivot) migrateToApps(raw);
  if (!Array.isArray(raw.categories)) raw.categories = seed().categories;
  return raw;
}
function loadJson() {
  try {
    return normalizeDb(JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')));
  } catch (e) {
    return seed();
  }
}
async function supabaseRequest(cfg, method, query, body, fetchImpl) {
  const doFetch = fetchImpl || globalThis.fetch;
  const res = await doFetch(cfg.url + '/rest/v1/app_store_state' + (query || ''), {
    method,
    headers: {
      apikey: cfg.key,
      Authorization: 'Bearer ' + cfg.key,
      'Content-Type': 'application/json',
      Prefer: method === 'POST' ? 'resolution=merge-duplicates,return=minimal' : 'return=representation',
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error('Supabase HTTP ' + res.status);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}
async function loadSupabase(cfg, fetchImpl) {
  const rows = await supabaseRequest(cfg, 'GET', '?id=eq.1&select=data', null, fetchImpl);
  if (Array.isArray(rows) && rows[0] && rows[0].data) return normalizeDb(rows[0].data);
  const fresh = seed();
  await supabaseRequest(cfg, 'POST', '', [{ id: 1, data: fresh, updated_at: new Date().toISOString() }], fetchImpl);
  return fresh;
}
async function saveSupabase(cfg, data, fetchImpl) {
  await supabaseRequest(cfg, 'POST', '', [{ id: 1, data, updated_at: new Date().toISOString() }], fetchImpl);
}
function getPgPool() {
  if (!pgPool) {
    // Optional at runtime: only needed when DATABASE_URL is set.
    const { Pool } = require('pg');
    pgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: /sslmode=disable/.test(process.env.DATABASE_URL) ? false : { rejectUnauthorized: false },
      max: 3,
    });
  }
  return pgPool;
}
async function loadPostgres() {
  const pool = getPgPool();
  await pool.query('CREATE TABLE IF NOT EXISTS app_store_state (id INT PRIMARY KEY, data JSONB NOT NULL, updated_at TIMESTAMPTZ NOT NULL DEFAULT now())');
  const r = await pool.query('SELECT data FROM app_store_state WHERE id = 1');
  if (r.rows[0]) return normalizeDb(r.rows[0].data);
  const fresh = seed();
  await pool.query('INSERT INTO app_store_state (id, data) VALUES (1, $1::jsonb) ON CONFLICT (id) DO NOTHING', [JSON.stringify(fresh)]);
  return fresh;
}
async function savePostgres(data) {
  await getPgPool().query(
    'INSERT INTO app_store_state (id, data, updated_at) VALUES (1, $1::jsonb, now()) ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()',
    [JSON.stringify(data)]
  );
}

async function load() {
  if (db) return db;
  const mode = persistenceMode();
  persistence = { mode, ok: true, error: '' };
  try {
    if (mode === 'supabase') db = await loadSupabase(supabaseConfig());
    else if (mode === 'postgres') db = await loadPostgres();
    else { db = loadJson(); saveJson(); }
  } catch (e) {
    // Never take the store down because the free DB hiccuped: serve the
    // JSON copy/seed and report degraded persistence via /health.
    console.error('persistent DB load failed, falling back to JSON:', e.message);
    persistence = { mode, ok: false, error: e.message };
    db = loadJson();
  }
  return db;
}

function saveJson() {
  const dir = path.dirname(DATA_FILE);
  fs.mkdirSync(dir, { recursive: true });
  const tmp = path.join(dir, '.db-' + process.pid + '-' + Date.now() + '.tmp');
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
  fs.renameSync(tmp, DATA_FILE);
}
function save() {
  if (!db) return Promise.resolve();
  const snapshot = JSON.parse(JSON.stringify(db));
  try { saveJson(); } catch (e) { /* local mirror is best-effort */ }
  const mode = persistenceMode();
  if (mode === 'json') return Promise.resolve();
  remoteSaveQueue = remoteSaveQueue.then(async () => {
    try {
      if (mode === 'supabase') await saveSupabase(supabaseConfig(), snapshot);
      else await savePostgres(snapshot);
      persistence = { mode, ok: true, error: '' };
    } catch (e) {
      console.error('persistent DB save failed:', e.message);
      persistence = { mode, ok: false, error: e.message };
    }
  });
  return remoteSaveQueue;
}
let saveTimer = null;
function saveSoon() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => { saveTimer = null; save().catch((e) => console.error('save failed', e)); }, 50);
}
function info() {
  return { mode: persistenceMode(), ok: persistence.ok, error: persistence.error || '' };
}

module.exports = { load, save, saveSoon, uid, DATA_FILE, info, seed, normalizeDb, persistenceMode, supabaseConfig, loadSupabase, saveSupabase, get db() { if (!db) db = loadJson(); return db; } };
