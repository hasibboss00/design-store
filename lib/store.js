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
 *
 * v84 data protection (owner rule): admin data — Drive links,
 * payment numbers, prices, stock, orders, settings — is never
 * deleted or reset by an update. Seed is only for completely
 * empty data; migrations never overwrite owner data; an empty
 * remote DB first imports the existing local JSON; if the
 * remote DB cannot be loaded, remote saves are blocked so a
 * seed/fallback can never overwrite the real remote data.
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
    { id: 'cat-video-editing', name: 'Video Editing', icon: 'play', sort: 1 },
    { id: 'cat-photo-editing', name: 'Photo Editing', icon: 'image', sort: 2 },
    { id: 'cat-short-drama', name: 'Short Drama', icon: 'play', sort: 3 },
    { id: 'cat-streaming', name: 'Streaming', icon: 'play', sort: 4 },
    { id: 'cat-utilities', name: 'Utilities', icon: 'settings', sort: 5 },
  ];
  const includes = ['Premium App Access', 'Drive Access After Payment Confirmation', 'Support If You Face Any Problem'];
  const products = [
    { id: 'p-capcut-pro', name: 'CapCut Pro', categoryId: 'cat-video-editing', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'capcut-pro', image: '/logos/capcut-pro.webp', details: 'Premium video editing app access for creators.', includes, driveLink: '', featured: false, createdAt: Date.now() - 1000 },
    { id: 'p-inshot', name: 'InShot', categoryId: 'cat-video-editing', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'inshot', image: '/logos/inshot.webp', details: 'Premium video and photo editing app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 2000 },
    { id: 'p-wink', name: 'Wink', categoryId: 'cat-video-editing', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'wink', image: '/logos/wink.webp', details: 'Premium video enhancement and editing app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 3000 },
    { id: 'p-kinemaster-pro', name: 'KineMaster Pro', categoryId: 'cat-video-editing', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'kinemaster-pro', image: '/logos/kinemaster-pro.webp', details: 'Premium mobile video editing app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 4000 },
    { id: 'p-filmora-premium', name: 'Filmora Premium', categoryId: 'cat-video-editing', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'filmora-premium', image: '/logos/filmora-premium.webp', details: 'Premium video editing app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 5000 },
    { id: 'p-alight-motion-pro', name: 'Alight Motion Pro', categoryId: 'cat-video-editing', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'alight-motion-pro', image: '/logos/alight-motion-pro.webp', details: 'Premium motion graphics and video editing app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 6000 },
    { id: 'p-vn-video-editor', name: 'VN Video Editor', categoryId: 'cat-video-editing', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'vn-video-editor', image: '/logos/vn-video-editor.webp', details: 'Premium video editing app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 7000 },
    { id: 'p-powerdirector', name: 'PowerDirector', categoryId: 'cat-video-editing', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'powerdirector', image: '/logos/powerdirector.webp', details: 'Premium video editing app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 8000 },
    { id: 'p-pixlab', name: 'PixLab', categoryId: 'cat-photo-editing', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'pixlab', image: '/logos/pixlab.webp', details: 'Premium photo and text editing app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 9000 },
    { id: 'p-picsart-pro', name: 'PicsArt Pro', categoryId: 'cat-photo-editing', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'picsart-pro', image: '/logos/picsart-pro.webp', details: 'Premium photo editing and design app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 10000 },
    { id: 'p-adobe-lightroom-premium', name: 'Adobe Lightroom Premium', categoryId: 'cat-photo-editing', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'adobe-lightroom-premium', image: '/logos/adobe-lightroom-premium.webp', details: 'Premium photo editing app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 11000 },
    { id: 'p-remini-pro', name: 'Remini Pro', categoryId: 'cat-photo-editing', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'remini-pro', image: '/logos/remini-pro.webp', details: 'Premium AI photo enhancement app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 12000 },
    { id: 'p-hypic-premium', name: 'Hypic Premium', categoryId: 'cat-photo-editing', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'hypic-premium', image: '/logos/hypic-premium.webp', details: 'Premium photo editing app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 13000 },
    { id: 'p-epik', name: 'EPIK', categoryId: 'cat-photo-editing', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'epik', image: '/logos/epik.webp', details: 'Premium AI photo editing app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 14000 },
    { id: 'p-photoroom', name: 'Photoroom', categoryId: 'cat-photo-editing', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'photoroom', image: '/logos/photoroom.webp', details: 'Premium photo background editing app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 15000 },
    { id: 'p-dramabox', name: 'DramaBox', categoryId: 'cat-short-drama', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'dramabox', image: '/logos/dramabox.webp', details: 'Premium short drama streaming app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 16000 },
    { id: 'p-reelshort', name: 'ReelShort', categoryId: 'cat-short-drama', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'reelshort', image: '/logos/reelshort.webp', details: 'Premium short drama streaming app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 17000 },
    { id: 'p-dramawave', name: 'DramaWave', categoryId: 'cat-short-drama', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'dramawave', image: '/logos/dramawave.webp', details: 'Premium short drama streaming app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 18000 },
    { id: 'p-goodshort', name: 'GoodShort', categoryId: 'cat-short-drama', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'goodshort', image: '/logos/goodshort.webp', details: 'Premium short drama streaming app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 19000 },
    { id: 'p-netshort', name: 'NetShort', categoryId: 'cat-short-drama', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'netshort', image: '/logos/netshort.webp', details: 'Premium short drama streaming app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 20000 },
    { id: 'p-shortmax', name: 'ShortMax', categoryId: 'cat-short-drama', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'shortmax', image: '/logos/shortmax.webp', details: 'Premium short drama streaming app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 21000 },
    { id: 'p-netflix', name: 'Netflix', categoryId: 'cat-streaming', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'netflix', image: '/logos/netflix.webp', details: 'Premium streaming app access for movies and shows.', includes, driveLink: '', featured: false, createdAt: Date.now() - 22000 },
    { id: 'p-mx-player', name: 'MX Player', categoryId: 'cat-streaming', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'mx-player', image: '/logos/mx-player.webp', details: 'Premium video player and streaming app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 23000 },
    { id: 'p-camscanner', name: 'CamScanner', categoryId: 'cat-utilities', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'camscanner', image: '/logos/camscanner.webp', details: 'Premium document scanning app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 24000 },
    { id: 'p-pdf-editor', name: 'PDF Editor', categoryId: 'cat-utilities', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'pdf-editor', image: '/logos/pdf-editor.webp', details: 'Premium PDF editing app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 25000 },
    { id: 'p-truecaller', name: 'Truecaller', categoryId: 'cat-utilities', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'truecaller', image: '/logos/truecaller.webp', details: 'Premium caller ID and spam protection app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 26000 },
    { id: 'p-wps-office-pro', name: 'WPS Office Pro', categoryId: 'cat-utilities', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'wps-office-pro', image: '/logos/wps-office-pro.webp', details: 'Premium office document app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 27000 },
    { id: 'p-eyecon-premium', name: 'Eyecon Premium', categoryId: 'cat-utilities', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'eyecon-premium', image: '/logos/eyecon-premium.webp', details: 'Premium caller ID app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 28000 },
    { id: 'p-terabox-premium', name: 'TeraBox Premium', categoryId: 'cat-utilities', price: 100, lifetimePrice: 300, oldPrice: 100, stock: true, art: 'terabox-premium', image: '/logos/terabox-premium.webp', details: 'Premium cloud storage app access.', includes, driveLink: '', featured: false, createdAt: Date.now() - 29000 },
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
      bundle5Price: 100,
      bundle15Price: 300,
      catalogVersion: 81,
      accent: '#39ff14',
      bgEffect: 'code-rain',
      hackerTheme: 1,
      appPivot: 1,
    },
  };
}

/* ---- v84: owner-data detection ----
   True when the saved data carries anything the owner set:
   orders, payment/support numbers, a real Drive link, a
   changed price/stock/featured/logo/name, a custom app or
   category, or changed settings. Untouched seed products and
   untouched legacy "Sample:" products do not count. */
const LEGACY_SAMPLE_PRICES = [100, 149, 179, 199, 200, 249, 290, 299, 399];
const LEGACY_SETTING_DEFAULTS = {
  storeName: ['Design Store.'],
  tagline: ['Create • Design • Inspire'],
  heroTitle: ['Premium designs,'],
  heroCtaPrimary: ['Shop designs'],
  featuredHeading: ['Featured designs'],
  shopHeading: ['The full collection'],
  finalCtaHeading: ['Your next design is waiting'],
};
function isUntouchedProduct(p, seedById) {
  if (!p || typeof p !== 'object') return false;
  const tpl = seedById[p.id];
  if (tpl) {
    return p.name === tpl.name && p.categoryId === tpl.categoryId &&
      Number(p.price) === tpl.price &&
      (p.lifetimePrice == null || Number(p.lifetimePrice) === tpl.lifetimePrice) &&
      Number(p.oldPrice || 0) === tpl.oldPrice && p.stock !== false &&
      !p.featured && !p.driveLink && p.image === tpl.image &&
      p.details === tpl.details;
  }
  // Untouched legacy sample (pre-v80 catalogs).
  return !!p.sample && /^Sample:/.test(p.name || '') &&
    LEGACY_SAMPLE_PRICES.includes(Number(p.price)) &&
    (!p.driveLink || p.driveLink === 'https://drive.google.com/') &&
    p.stock !== false && !p.featured && !p.image;
}
function hasOwnerData(db) {
  if (!db || typeof db !== 'object') return false;
  if (Array.isArray(db.orders) && db.orders.length) return true;
  const fresh = seed();
  const seedById = Object.fromEntries(fresh.products.map((p) => [p.id, p]));
  if (Array.isArray(db.products)) {
    // A deleted seed app is also an owner decision.
    const ids = new Set(db.products.map((p) => p && p.id));
    const seedIdsPresent = db.products.filter((p) => p && seedById[p.id]).length;
    if (seedIdsPresent >= 20 && fresh.products.some((p) => !ids.has(p.id))) return true;
    if (db.products.some((p) => !isUntouchedProduct(p, seedById))) return true;
  }
  if (Array.isArray(db.categories)) {
    const seedCats = new Map(fresh.categories.map((c) => [c.id, c.name]));
    const legacyCats = {
      'cat-posters': 'Posters', 'cat-thumbnails': 'Thumbnails',
      'cat-social': 'Social Media', 'cat-logos': 'Logos',
      'cat-templates': 'Templates', 'cat-bundles': 'Bundles',
      'cat-premium': 'Premium Apps', 'cat-editing': 'Editing Apps',
      'cat-vpn': 'VPN', 'cat-ai': 'AI Tools',
    };
    for (const c of db.categories) {
      if (!c || typeof c !== 'object') return true;
      const known = seedCats.get(c.id) || legacyCats[c.id];
      if (!known || known !== c.name) return true;
    }
  }
  const s = db.settings || {};
  for (const k of ['bkash', 'nagad', 'rocket', 'supportWhatsApp',
    'siteUrl', 'ga4Id', 'plausibleDomain', 'sentryDsn', 'resendApiKey',
    'emailFrom', 'emailTo', 'cloudinaryCloudName', 'cloudinaryUploadPreset']) {
    if (typeof s[k] === 'string' && s[k].trim()) return true;
  }
  for (const [k, v] of Object.entries(fresh.settings)) {
    if (['catalogVersion', 'hackerTheme', 'appPivot'].includes(k)) continue;
    if (s[k] === undefined) continue;
    const legacy = LEGACY_SETTING_DEFAULTS[k] || [];
    if (JSON.stringify(s[k]) !== JSON.stringify(v) && !legacy.includes(s[k])) return true;
  }
  return false;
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
        if (byId[id] && !db.products.some((p) => p.id === id)) db.products.push(JSON.parse(JSON.stringify(byId[id])));
      }
    }
  }
  s.appPivot = 1;
}


/* v80 catalog: the 29 real apps replace every sample/old
   product. Orders, payment numbers and settings are kept;
   a real Drive link / stock / featured / admin-uploaded logo
   already set for the same app is carried over. Prices are
   reset to the v80 prices (1 Year / Lifetime in the seed). */
function migrateCatalogV80(db) {
  const s = db.settings || (db.settings = {});
  if (Number(s.catalogVersion || 0) >= 80) return;
  // v84: never replace/reset owner data (the old v80 run reset
  // prices). With owner data present the catalog is left
  // exactly as the owner saved it; only untouched seed/sample
  // data is replaced by the 29-app catalog.
  if (hasOwnerData(db)) { s.catalogVersion = 80; return; }
  const fresh = seed();
  const norm = (v) => String(v || '').toLowerCase().replace(/^sample:\s*/, '').replace(/[^a-z0-9]+/g, '');
  const old = Array.isArray(db.products) ? db.products : [];
  db.products = fresh.products.map((tpl) => {
    const prev = old.find((p) => p.id === tpl.id) ||
      old.find((p) => norm(p.name) === norm(tpl.name));
    const out = JSON.parse(JSON.stringify(tpl));
    if (prev) {
      if (prev.driveLink && prev.driveLink !== 'https://drive.google.com/') out.driveLink = prev.driveLink;
      if (typeof prev.stock === 'boolean') out.stock = prev.stock;
      if (prev.featured) out.featured = true;
      if (prev.image && /^(data:image\/|https:\/\/)/.test(prev.image)) out.image = prev.image;
    }
    return out;
  });
  db.categories = fresh.categories;
  if (!Number(s.bundle5Price)) s.bundle5Price = 100;
  if (!Number(s.bundle15Price)) s.bundle15Price = 300;
  s.catalogVersion = 80;
}

/* v81 repair: live v80 data may already be marked
   catalogVersion 80 while a product lacks lifetimePrice
   (the old live server also did not expose the field, so
   detail fell back to the yearly price). Fill only a
   missing/non-positive Lifetime price on the 29 catalog
   apps; every other field — orders, payment settings,
   Drive link, stock, featured, admin logo, and any
   admin-set Lifetime price — is left untouched. */
function migrateCatalogV81(db) {
  const s = db.settings || (db.settings = {});
  if (Number(s.catalogVersion || 0) >= 81) return;
  const byId = Object.fromEntries(seed().products.map((p) => [p.id, p]));
  if (Array.isArray(db.products)) {
    for (const p of db.products) {
      const tpl = byId[p.id];
      if (tpl && !(Number(p.lifetimePrice) > 0)) p.lifetimePrice = tpl.lifetimePrice;
    }
  }
  s.catalogVersion = 81;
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
  const rawCatalogVersion = raw.settings && raw.settings.catalogVersion;
  raw.settings = { ...seed().settings, ...(raw.settings || {}) };
  // Seed defaults must not mark an old database as migrated.
  raw.settings.catalogVersion = rawCatalogVersion;
  /* v65: website text is English — migrate the untouched
     Bangla default FAQ (admin-customised text is left alone). */
  if (Array.isArray(raw.settings.faqItems)) {
    raw.settings.faqItems = raw.settings.faqItems.map((f) =>
      f && f.q === 'পেমেন্টের পর access কখন পাবেন?'
        ? { q: 'When do I get access after payment?', a: 'As soon as payment is confirmed. Until then, your order stays in verification and the Drive button stays hidden. After confirmation, it opens in your downloads.' }
        : f);
  }
  if (!hadHackerTheme) { raw.settings.bgEffect = 'code-rain'; raw.settings.hackerTheme = 1; }
  // v84: migrations only touch untouched seed/sample data.
  // Owner data is preserved exactly (settings defaults above
  // only fill missing keys; v81 only fills a missing price).
  if (!hadAppPivot && !hasOwnerData(raw)) migrateToApps(raw);
  migrateCatalogV80(raw);
  migrateCatalogV81(raw);
  if (!Array.isArray(raw.categories)) raw.categories = seed().categories;
  return raw;
}
/* Local JSON: null only when the file does not exist yet
   (completely empty data -> seed is allowed). A file that
   exists but cannot be parsed is NEVER overwritten. */
let localFileBlocked = false;
function readLocalDb() {
  let rawText;
  try {
    rawText = fs.readFileSync(DATA_FILE, 'utf8');
  } catch (e) {
    if (e.code === 'ENOENT') return null;
    throw e;
  }
  return normalizeDb(JSON.parse(rawText));
}
function loadJson() {
  try {
    return readLocalDb() || seed();
  } catch (e) {
    localFileBlocked = true;
    console.error('local data file unreadable, refusing to overwrite it:', e.message);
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
/* fallbackDb: existing local JSON state (or null). An empty
   remote imports it instead of seeding over the owner's
   data; seed is used only when there is no data anywhere. */
async function loadSupabase(cfg, fetchImpl, fallbackDb) {
  const rows = await supabaseRequest(cfg, 'GET', '?id=eq.1&select=data', null, fetchImpl);
  if (Array.isArray(rows) && rows[0] && rows[0].data) return normalizeDb(rows[0].data);
  if (Array.isArray(rows) && rows[0]) throw new Error('Supabase row has no data');
  const initial = fallbackDb ? normalizeDb(JSON.parse(JSON.stringify(fallbackDb))) : seed();
  await supabaseRequest(cfg, 'POST', '', [{ id: 1, data: initial, updated_at: new Date().toISOString() }], fetchImpl);
  return initial;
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
async function loadPostgres(fallbackDb, poolImpl) {
  const pool = poolImpl || getPgPool();
  await pool.query('CREATE TABLE IF NOT EXISTS app_store_state (id INT PRIMARY KEY, data JSONB NOT NULL, updated_at TIMESTAMPTZ NOT NULL DEFAULT now())');
  const r = await pool.query('SELECT data FROM app_store_state WHERE id = 1');
  if (r.rows[0] && r.rows[0].data) return normalizeDb(r.rows[0].data);
  if (r.rows[0]) throw new Error('Postgres row has no data');
  const initial = fallbackDb ? normalizeDb(JSON.parse(JSON.stringify(fallbackDb))) : seed();
  await pool.query('INSERT INTO app_store_state (id, data) VALUES (1, $1::jsonb) ON CONFLICT (id) DO NOTHING', [JSON.stringify(initial)]);
  return initial;
}
async function savePostgres(data, poolImpl) {
  await (poolImpl || getPgPool()).query(
    'INSERT INTO app_store_state (id, data, updated_at) VALUES (1, $1::jsonb, now()) ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()',
    [JSON.stringify(data)]
  );
}

/* v84: after a failed remote load, remote saves stay blocked
   for this process — the fallback state must never overwrite
   the real remote data. /health reports degraded. */
let remoteWritable = true;
async function load() {
  if (db) return db;
  const mode = persistenceMode();
  persistence = { mode, ok: true, error: '' };
  remoteWritable = true;
  try {
    if (mode === 'supabase' || mode === 'postgres') {
      let local = null;
      try { local = readLocalDb(); } catch (e) { localFileBlocked = true; }
      db = mode === 'supabase'
        ? await loadSupabase(supabaseConfig(), undefined, local)
        : await loadPostgres(local);
    } else {
      db = loadJson();
      if (!localFileBlocked) saveJson();
      else persistence = { mode, ok: false, error: 'local data file unreadable; not overwritten' };
    }
  } catch (e) {
    console.error('persistent DB load failed, remote saves blocked:', e.message);
    persistence = { mode, ok: false, error: e.message };
    remoteWritable = false;
    db = loadJson();
  }
  return db;
}

function saveJson() {
  if (localFileBlocked) return;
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
  if (!remoteWritable) return Promise.resolve(); // degraded: never overwrite remote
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
  return {
    mode: persistenceMode(), ok: persistence.ok,
    error: persistence.error || '', remoteWritable,
  };
}

/* ---- v84: admin backup / restore ---- */
function makeBackup(data) {
  return {
    app: 'app-store-backup', version: 1,
    exportedAt: new Date().toISOString(),
    data: JSON.parse(JSON.stringify(data)),
  };
}
function validateBackup(payload) {
  const data = payload && payload.app === 'app-store-backup' ? payload.data : payload;
  const bad = (msg) => { throw new Error('Invalid backup file: ' + msg); };
  if (!data || typeof data !== 'object' || Array.isArray(data)) bad('no store data');
  if (!Array.isArray(data.products)) bad('products missing');
  if (!Array.isArray(data.orders)) bad('orders missing');
  if (!Array.isArray(data.categories)) bad('categories missing');
  if (!data.settings || typeof data.settings !== 'object' || Array.isArray(data.settings)) bad('settings missing');
  for (const p of data.products) {
    if (!p || typeof p !== 'object' || typeof p.id !== 'string' || !p.id ||
        typeof p.name !== 'string' || !p.name) bad('a product has no id/name');
  }
  for (const o of data.orders) {
    if (!o || typeof o !== 'object' || typeof o.id !== 'string' || !o.id) bad('an order has no id');
  }
  for (const c of data.categories) {
    if (!c || typeof c !== 'object' || typeof c.id !== 'string' || !c.id ||
        typeof c.name !== 'string' || !c.name) bad('a category has no id/name');
  }
  return data;
}
/* Replace state only after the whole backup validates;
   a bad file changes nothing. */
function replaceDb(payload) {
  const data = validateBackup(payload);
  const next = normalizeDb(JSON.parse(JSON.stringify(data)));
  db = next;
  return db;
}

module.exports = {
  load, save, saveSoon, uid, DATA_FILE, info, seed, normalizeDb,
  persistenceMode, supabaseConfig, loadSupabase, saveSupabase,
  loadPostgres, savePostgres, readLocalDb, hasOwnerData,
  makeBackup, validateBackup, replaceDb,
  get db() { if (!db) db = loadJson(); return db; },
};
