'use strict';
/*
 * Data layer for App Store.
 *
 * Current implementation: a single JSON file with atomic writes
 * (write to temp file, then rename). This keeps the app dependency-free
 * and works on Render's free web service.
 *
 * IMPORTANT LIMITATION: Render free instances have an ephemeral
 * filesystem. Data survives restarts of the same instance only while
 * the disk lasts; a redeploy / new instance resets the file to the
 * seed data below. For durable production data, swap this module for
 * Supabase (or any hosted DB) — the rest of the app only talks to the
 * functions exported here (load / save / db), so the swap is contained.
 * Set DATA_FILE to point the JSON file at a persistent disk if one is
 * attached.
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
      shopHeading: 'The full app collection',
      faqHeading: 'Questions, answered',
      finalCtaHeading: 'Your next premium app is waiting',
      finalCtaText: 'Choose an app, pay with bKash, Nagad or Rocket, and your Drive access opens as soon as payment is confirmed.',
      faqItems: [
        { q: 'When do I get the app access?', a: 'After your payment is confirmed. Until then your order shows Pending verification and the Drive button stays hidden. Once confirmed, it opens in My Downloads.' },
        { q: 'How do I pay?', a: 'Send Money with bKash, Nagad or Rocket to the number shown at checkout, then enter your sender number and TrxID.' },
        { q: 'I paid but my order is still pending. What now?', a: 'Please wait a little for verification. If it stays pending, contact support with your order code and TrxID so it can be checked quickly.' },
        { q: 'I ordered on another phone. How do I find my order?', a: 'Go to My Orders and use Find My Order with your order code and the phone number you ordered with.' },
      ],
      notifyNewOrder: true,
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

function load() {
  if (db) return db;
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    db = JSON.parse(raw);
    if (!db || !Array.isArray(db.products) || !Array.isArray(db.orders)) throw new Error('bad shape');
    const hadHackerTheme = !!(db.settings && db.settings.hackerTheme);
    const hadAppPivot = !!(db.settings && db.settings.appPivot);
    db.settings = { ...seed().settings, ...(db.settings || {}) };
    if (!hadHackerTheme) { db.settings.bgEffect = 'code-rain'; db.settings.hackerTheme = 1; }
    if (!hadAppPivot) { migrateToApps(db); save(); }
  } catch (e) {
    db = seed();
    save();
  }
  return db;
}

let saveTimer = null;
function save() {
  // Atomic write: temp file in same directory, then rename over the target.
  const dir = path.dirname(DATA_FILE);
  fs.mkdirSync(dir, { recursive: true });
  const tmp = path.join(dir, '.db-' + process.pid + '-' + Date.now() + '.tmp');
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
  fs.renameSync(tmp, DATA_FILE);
}
function saveSoon() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => { saveTimer = null; try { save(); } catch (e) { console.error('save failed', e); } }, 50);
}

module.exports = { load, save, saveSoon, uid, DATA_FILE, get db() { return load(); } };
