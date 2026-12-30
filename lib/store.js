'use strict';
/*
 * Data layer for Design Store.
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
    { id: 'cat-posters', name: 'Posters', icon: 'image', sort: 1 },
    { id: 'cat-thumbnails', name: 'Thumbnails', icon: 'play', sort: 2 },
    { id: 'cat-social', name: 'Social Media', icon: 'instagram', sort: 3 },
    { id: 'cat-bundles', name: 'Bundles', icon: 'gift', sort: 4 },
    { id: 'cat-templates', name: 'Templates', icon: 'star', sort: 5 },
    { id: 'cat-logos', name: 'Logos', icon: 'pen-tool', sort: 6 },
  ];
  const includes = ['High Quality Designs', 'Editable Files', 'Drive Access After Payment Confirmation'];
  const products = [
    {
      id: 'p-yt-thumb', name: 'Sample: YouTube Thumbnail Pack', categoryId: 'cat-thumbnails',
      price: 149, oldPrice: 299, stock: true, art: 'youtube', image: '',
      details: 'Eye-catching YouTube thumbnail designs ready to edit for your channel. Sample product — replace the details, price and Drive link from the admin panel.',
      includes, driveLink: 'https://drive.google.com/', sample: true, createdAt: Date.now() - 600000,
    },
    {
      id: 'p-fb-post', name: 'Sample: Facebook Post Design Bundle', categoryId: 'cat-social',
      price: 199, oldPrice: 399, stock: true, art: 'facebook', image: '',
      details: 'A bundle of Facebook post designs for pages and businesses. Sample product — replace the details, price and Drive link from the admin panel.',
      includes, driveLink: 'https://drive.google.com/', sample: true, createdAt: Date.now() - 500000,
    },
    {
      id: 'p-eid-poster', name: 'Sample: Eid Poster Design Pack', categoryId: 'cat-posters',
      price: 299, oldPrice: 599, stock: true, art: 'eid', image: '',
      details: 'Premium Eid poster designs with a rich festive look. Sample product — replace the details, price and Drive link from the admin panel.',
      includes, driveLink: 'https://drive.google.com/', sample: true, createdAt: Date.now() - 400000,
    },
    {
      id: 'p-ig-story', name: 'Sample: Instagram Story Templates', categoryId: 'cat-templates',
      price: 179, oldPrice: 349, stock: true, art: 'instagram', image: '',
      details: 'Colourful Instagram story templates that make every post stand out. Sample product — replace the details, price and Drive link from the admin panel.',
      includes, driveLink: 'https://drive.google.com/', sample: true, createdAt: Date.now() - 300000,
    },
    {
      id: 'p-logo-pack', name: 'Sample: Premium Logo Design Pack', categoryId: 'cat-logos',
      price: 249, oldPrice: 499, stock: true, art: 'logo', image: '',
      details: 'Clean premium logo concepts for brands and pages. Sample product — replace the details, price and Drive link from the admin panel.',
      includes, driveLink: 'https://drive.google.com/', sample: true, createdAt: Date.now() - 200000,
    },
    {
      id: 'p-social-bundle', name: 'Sample: Social Media Mega Bundle', categoryId: 'cat-bundles',
      price: 399, oldPrice: 899, stock: true, art: 'bundle', image: '',
      details: 'Posters, thumbnails and story designs together in one mega bundle. Sample product — replace the details, price and Drive link from the admin panel.',
      includes, driveLink: 'https://drive.google.com/', sample: true, createdAt: Date.now() - 100000,
    },
  ];
  return {
    categories,
    products,
    orders: [],
    settings: {
      storeName: 'Design Store.',
      tagline: 'Create • Design • Inspire',
      bkash: '',
      nagad: '',
      rocket: '',
      supportWhatsApp: '',
      heroTitle: 'Premium designs,',
      heroAccent: 'Drive access',
      heroSub: 'after payment confirmation',
      heroCtaPrimary: 'Shop designs',
      heroCtaSecondary: 'View bundles',
      featuredHeading: 'Featured designs',
      categoriesHeading: 'Shop by category',
      whyHeading: 'Why buy here',
      howHeading: 'How it works',
      flashHeading: 'Flash Sale',
      shopHeading: 'The full collection',
      faqHeading: 'Questions, answered',
      finalCtaHeading: 'Your next design is waiting',
      finalCtaText: 'Choose a pack, pay with bKash, Nagad or Rocket, and your Drive access opens as soon as payment is confirmed.',
      faqItems: [
        { q: 'When do I get the Drive access?', a: 'After your payment is confirmed. Until then your order shows Pending verification and the Drive button stays hidden. Once confirmed, it opens in My Downloads.' },
        { q: 'How do I pay?', a: 'Send Money with bKash, Nagad or Rocket to the number shown at checkout, then enter your sender number and TrxID.' },
        { q: 'I paid but my order is still pending. What now?', a: 'Please wait a little for verification. If it stays pending, contact support with your order code and TrxID so it can be checked quickly.' },
        { q: 'I ordered on another phone. How do I find my order?', a: 'Go to My Orders and use Find My Order with your order code and the phone number you ordered with.' },
      ],
      notifyNewOrder: true,
      accent: '#39ff14',
      bgEffect: 'code-rain',
      hackerTheme: 1,
    },
  };
}

let db = null;

function load() {
  if (db) return db;
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    db = JSON.parse(raw);
    if (!db || !Array.isArray(db.products) || !Array.isArray(db.orders)) throw new Error('bad shape');
    const hadHackerTheme = !!(db.settings && db.settings.hackerTheme);
    db.settings = { ...seed().settings, ...(db.settings || {}) };
    if (!hadHackerTheme) { db.settings.bgEffect = 'code-rain'; db.settings.hackerTheme = 1; }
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
