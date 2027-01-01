'use strict';
/*
 * App Store — production server (zero dependencies, Node >= 18).
 *
 * Core rule: a product's Google Drive link lives ONLY on the server.
 * It is never included in any customer-facing API response until an
 * admin confirms that customer's payment for that order.
 *
 * Env vars:
 *   PORT            Render sets this automatically.
 *   ADMIN_PASSWORD  Required. Password for /admin. Never commit it.
 *   SESSION_SECRET  Optional. Cookie signing secret (derived from
 *                   ADMIN_PASSWORD when not set).
 *   DATA_FILE       Optional. Path of the JSON data file.
 *   SUPABASE_URL + SUPABASE_SERVICE_KEY  Optional persistent DB (free).
 *   DATABASE_URL    Optional Postgres/Neon persistent DB (free).
 *   SITE_URL        Optional canonical site URL for SEO/sitemap.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const store = require('./lib/store');
const services = require('./lib/services');
const { directDownloadUrl } = require('./lib/drive-download');
const zlib = require('zlib');

const PORT = Number(process.env.PORT || 3000);
const PUBLIC_DIR = path.join(__dirname, 'public');
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const SESSION_SECRET = process.env.SESSION_SECRET
  || (ADMIN_PASSWORD ? crypto.createHash('sha256').update('ds:' + ADMIN_PASSWORD).digest('hex') : 'unset');
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;

/* ---------------- helpers ---------------- */
function securityHeaders() {
  return {
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Content-Security-Policy': [
      "default-src 'self'",
      "script-src 'self' https://www.googletagmanager.com https://plausible.io https://browser.sentry-cdn.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: https:",
      "connect-src 'self' https:",
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; '),
  };
}
function sendBody(req, res, status, body, contentType, cacheControl) {
  const buf = Buffer.isBuffer(body) ? body : Buffer.from(body);
  const headers = {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
    ...securityHeaders(),
  };
  const compressible = /text\/|application\/json|image\/svg/.test(contentType);
  if (compressible && buf.length > 512 && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
    headers['Content-Encoding'] = 'gzip';
    headers.Vary = 'Accept-Encoding';
    res.writeHead(status, headers);
    return res.end(zlib.gzipSync(buf));
  }
  headers['Content-Length'] = buf.length;
  res.writeHead(status, headers);
  res.end(buf);
}
function sendJson(req, res, status, obj) {
  // Back-compat: some call sites still pass (res, status, obj).
  if (typeof res === 'number') { obj = status; status = res; res = req; req = { headers: {} }; }
  return sendBody(req, res, status, JSON.stringify(obj), 'application/json; charset=utf-8', 'no-store');
}
function readBody(req, maxBytes) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > (maxBytes || 4 * 1024 * 1024)) { reject(new Error('Body too large')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); } catch (e) { reject(new Error('Invalid JSON')); }
    });
    req.on('error', reject);
  });
}
function cleanStr(v, max) {
  return typeof v === 'string' ? v.trim().slice(0, max || 500) : '';
}
function cleanPhone(v) {
  return cleanStr(v, 30).replace(/[\s-]/g, '');
}
function phonesMatch(a, b) {
  const na = cleanPhone(a).replace(/^\+?880/, '0');
  const nb = cleanPhone(b).replace(/^\+?880/, '0');
  return na.length >= 10 && na === nb;
}
function orderCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  const bytes = crypto.randomBytes(8);
  for (let i = 0; i < 8; i++) s += chars[bytes[i] % chars.length];
  return 'AS-' + s;
}

/* ---------------- admin auth ---------------- */
function signSession() {
  const exp = Date.now() + SESSION_MS;
  const payload = Buffer.from(JSON.stringify({ admin: true, exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return payload + '.' + sig;
}
function isAdmin(req) {
  if (!ADMIN_PASSWORD) return false;
  const cookie = req.headers.cookie || '';
  const m = cookie.match(/(?:^|;\s*)ds_admin=([^;]+)/);
  if (!m) return false;
  const [payload, sig] = decodeURIComponent(m[1]).split('.');
  if (!payload || !sig) return false;
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return data.admin === true && data.exp > Date.now();
  } catch (e) { return false; }
}
const loginAttempts = new Map(); // ip -> {count, until}
function loginRateLimited(ip) {
  const rec = loginAttempts.get(ip);
  return rec && rec.until > Date.now() && rec.count >= 10;
}
function noteLoginFailure(ip) {
  const rec = loginAttempts.get(ip) || { count: 0, until: 0 };
  if (rec.until <= Date.now()) { rec.count = 0; rec.until = Date.now() + 15 * 60 * 1000; }
  rec.count += 1;
  loginAttempts.set(ip, rec);
}

/* ---------------- public views (NEVER include driveLink) ---------------- */
function publicProduct(p) {
  return {
    id: p.id, name: p.name, categoryId: p.categoryId,
    price: p.price, lifetimePrice: p.lifetimePrice || 0,
    oldPrice: p.oldPrice || 0, stock: !!p.stock,
    art: p.art || 'generic', image: p.image || '',
    details: p.details || '', includes: Array.isArray(p.includes) ? p.includes : [],
    featured: !!p.featured, createdAt: p.createdAt || 0,
    // Only whether access is ready — never the link itself.
    driveReady: !!(p.driveLink && p.driveLink !== 'https://drive.google.com/'),
  };
}
function publicSettings(s) {
  return {
    storeName: s.storeName, tagline: s.tagline,
    bkash: s.bkash, nagad: s.nagad, rocket: s.rocket,
    supportWhatsApp: s.supportWhatsApp,
    heroTitle: s.heroTitle, heroAccent: s.heroAccent, heroSub: s.heroSub,
    heroCtaPrimary: s.heroCtaPrimary, heroCtaSecondary: s.heroCtaSecondary,
    featuredHeading: s.featuredHeading, categoriesHeading: s.categoriesHeading,
    whyHeading: s.whyHeading, howHeading: s.howHeading,
    flashHeading: s.flashHeading, shopHeading: s.shopHeading,
    faqHeading: s.faqHeading, finalCtaHeading: s.finalCtaHeading, finalCtaText: s.finalCtaText,
    faqItems: Array.isArray(s.faqItems) ? s.faqItems : [],
    storyEnabled: s.storyEnabled !== false,
    bundle5Price: Number(s.bundle5Price) || 100,
    bundle15Price: Number(s.bundle15Price) || 300,
    accent: s.accent,
    bgEffect: s.bgEffect || 'code-rain',
    ...services.publicIntegrations(s),
  };
}
function publicOrder(order, db) {
  const confirmed = order.status === 'confirmed';
  return {
    code: order.code,
    status: order.status, // pending | confirmed | rejected
    total: order.total, subtotal: order.subtotal, discount: order.discount,
    customer: { name: order.customer.name, phone: order.customer.phone },
    payment: { method: order.payment.method, sender: order.payment.sender, trxId: order.payment.trxId },
    createdAt: order.createdAt, confirmedAt: order.confirmedAt || null,
    items: order.items.map((it) => {
      const product = db.products.find((p) => p.id === it.productId);
      const out = { productId: it.productId, name: it.name, plan: it.plan || 'year', planLabel: it.planLabel || '1 Year', price: it.price, oldPrice: it.oldPrice || 0, art: product ? product.art : 'generic', image: product ? (product.image || '') : '' };
      // Drive access is attached ONLY after admin payment confirmation.
      // v84: a Drive FILE link also gets a one-click direct-download
      // URL derived at serve time (stored link unchanged, confirm=t
      // skips Google's large-file scan page). Folder/other links
      // keep the Open Drive Access fallback. Nothing leaks before
      // confirmation: no link, no file ID.
      if (confirmed && product && product.driveLink) {
        out.driveLink = product.driveLink;
        const direct = directDownloadUrl(product.driveLink);
        if (direct) { out.downloadUrl = direct; out.directDownload = true; }
      }
      return out;
    }),
  };
}


/* v80 pricing: each app 1 Year (price) or Lifetime
   (lifetimePrice). Bundle on 1 Year apps only: any 5 for
   bundle5Price, any 15 for bundle15Price — the dearest
   yearly apps are bundled first, the rest pay full price.
   Returns charged price per item index. */
function priceOrderItems(items, settings) {
  const b5 = Number(settings && settings.bundle5Price) || 100;
  const b15 = Number(settings && settings.bundle15Price) || 300;
  const yearly = items.map((it, i) => ({ i, price: it.unitPrice }))
    .filter((x, idx) => items[idx].plan !== 'lifetime')
    .sort((a, b) => b.price - a.price);
  const n = yearly.length;
  let best = null;
  for (let a = 0; a * 15 <= n; a++) {
    for (let b = 0; a * 15 + b * 5 <= n; b++) {
      const bundled = a * 15 + b * 5;
      const rest = yearly.slice(bundled).reduce((sum, x) => sum + x.price, 0);
      const total = a * b15 + b * b5 + rest;
      if (!best || total < best.total) best = { a, b, bundled, total };
    }
  }
  const charged = items.map((it) => it.unitPrice);
  if (best && best.bundled) {
    const groups = [];
    let at = 0;
    for (let k = 0; k < best.a; k++) { groups.push({ list: yearly.slice(at, at + 15), price: b15 }); at += 15; }
    for (let k = 0; k < best.b; k++) { groups.push({ list: yearly.slice(at, at + 5), price: b5 }); at += 5; }
    for (const g of groups) {
      const each = Math.floor(g.price / g.list.length);
      let rem = g.price - each * g.list.length;
      for (const x of g.list) {
        charged[x.i] = each + (rem > 0 ? 1 : 0);
        if (rem > 0) rem--;
        items[x.i].bundle = true;
      }
    }
  }
  items.forEach((it, i) => { it.price = charged[i]; });
  return items;
}

/* ---------------- API ---------------- */
async function api(req, res, url) {
  const db = store.db;
  const route = url.pathname;
  const method = req.method;

  if (route === '/api/store' && method === 'GET') {
    return sendJson(req, res, 200, {
      settings: publicSettings(db.settings),
      categories: [...db.categories].sort((a, b) => (a.sort || 0) - (b.sort || 0)),
      products: db.products.map(publicProduct),
      admin: isAdmin(req),
    });
  }
  if (route === '/api/me' && method === 'GET') {
    return sendJson(req, res, 200, { admin: isAdmin(req) });
  }

  if (route === '/api/orders' && method === 'POST') {
    const body = await readBody(req);
    const name = cleanStr(body.name, 80);
    const phone = cleanPhone(body.phone);
    const payMethod = cleanStr(body.method, 20).toLowerCase();
    const sender = cleanPhone(body.sender);
    const trxId = cleanStr(body.trxId, 40).toUpperCase();
    const rawItems = Array.isArray(body.items) && body.items.length
      ? body.items.map((it) => ({ id: String((it && (it.productId || it.id)) || ''), plan: it && it.plan === 'lifetime' ? 'lifetime' : 'year' }))
      : (Array.isArray(body.productIds) ? body.productIds.map((id) => ({ id: String(id), plan: 'year' })) : []);
    const seenIds = new Set();
    const ids = rawItems.filter((it) => it.id && !seenIds.has(it.id) && seenIds.add(it.id));
    if (!name) return sendJson(req, res, 400, { error: 'Please enter your name.' });
    if (phone.replace(/\D/g, '').length < 10) return sendJson(req, res, 400, { error: 'Please enter a valid phone / WhatsApp number.' });
    if (!['bkash', 'nagad', 'rocket'].includes(payMethod)) return sendJson(req, res, 400, { error: 'Please choose a payment method.' });
    if (sender.replace(/\D/g, '').length < 10) return sendJson(req, res, 400, { error: 'Please enter the sender number you paid from.' });
    if (trxId.length < 6) return sendJson(req, res, 400, { error: 'Please enter the transaction ID (TrxID).' });
    if (!ids.length) return sendJson(req, res, 400, { error: 'Your cart is empty.' });

    // Duplicate-order prevention: same TrxID never creates a second order.
    const existing = db.orders.find((o) => o.payment.trxId === trxId && o.status !== 'rejected');
    if (existing) {
      if (phonesMatch(existing.customer.phone, phone)) {
        return sendJson(req, res, 200, { ok: true, duplicate: true, order: publicOrder(existing, db) });
      }
      return sendJson(req, res, 409, { error: 'This TrxID has already been used for another order. Please check and try again.' });
    }
    const idem = cleanStr(body.idempotencyKey, 80);
    if (idem) {
      const byKey = db.orders.find((o) => o.idempotencyKey === idem);
      if (byKey) return sendJson(req, res, 200, { ok: true, duplicate: true, order: publicOrder(byKey, db) });
    }

    // Server-side price validation — client prices are never trusted.
    const items = [];
    for (const entry of ids) {
      const p = db.products.find((x) => x.id === entry.id);
      if (!p) return sendJson(req, res, 400, { error: 'One product in your cart is no longer available.' });
      if (!p.stock) return sendJson(req, res, 400, { error: '"' + p.name + '" is out of stock right now.' });
      if (!p.driveLink || p.driveLink === 'https://drive.google.com/') {
        return sendJson(req, res, 400, { error: 'Ordering is paused for now. Drive access is being set up by the store owner. Please check back soon.' });
      }
      const lifetime = entry.plan === 'lifetime';
      const unitPrice = lifetime ? (Number(p.lifetimePrice) || p.price) : p.price;
      items.push({
        productId: p.id, name: p.name, plan: lifetime ? 'lifetime' : 'year',
        planLabel: lifetime ? 'Lifetime' : '1 Year',
        unitPrice, price: unitPrice, oldPrice: unitPrice,
      });
    }
    priceOrderItems(items, db.settings);
    const subtotal = items.reduce((s, i) => s + i.unitPrice, 0);
    const total = items.reduce((s, i) => s + i.price, 0);
    let code = orderCode();
    while (db.orders.some((o) => o.code === code)) code = orderCode();
    const order = {
      id: store.uid('ord-'), code, items, subtotal, total, discount: subtotal - total,
      customer: { name, phone },
      payment: { method: payMethod, sender, trxId },
      status: 'pending', createdAt: Date.now(), confirmedAt: null,
      idempotencyKey: idem || null,
    };
    db.orders.unshift(order);
    store.saveSoon();
    if (db.settings.notifyNewOrder !== false) {
      services.sendEmail(db.settings, 'New order ' + order.code + ' — ৳' + order.total,
        services.orderEmailHtml(order, 'New order received')).catch(() => {});
    }
    return sendJson(req, res, 201, { ok: true, order: publicOrder(order, db) });
  }

  if (route === '/api/orders/lookup' && method === 'POST') {
    const body = await readBody(req);
    const code = cleanStr(body.code, 30).toUpperCase();
    const phone = cleanPhone(body.phone);
    const order = db.orders.find((o) => o.code === code);
    // Code alone is not enough — phone must match too.
    if (!order || !phonesMatch(order.customer.phone, phone)) {
      return sendJson(req, res, 404, { error: 'Order not found. Check the order code and phone number.' });
    }
    return sendJson(req, res, 200, { ok: true, order: publicOrder(order, db) });
  }

  /* -------- admin -------- */
  if (route === '/api/admin/login' && method === 'POST') {
    if (!ADMIN_PASSWORD) return sendJson(req, res, 503, { error: 'Admin password is not set on the server yet (ADMIN_PASSWORD).' });
    const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').toString().split(',')[0].trim();
    if (loginRateLimited(ip)) return sendJson(req, res, 429, { error: 'Too many wrong attempts. Try again in 15 minutes.' });
    const body = await readBody(req);
    const given = typeof body.password === 'string' ? body.password : '';
    const a = Buffer.from(given);
    const b = Buffer.from(ADMIN_PASSWORD);
    const ok = a.length === b.length && crypto.timingSafeEqual(a, b);
    if (!ok) { noteLoginFailure(ip); return sendJson(req, res, 401, { error: 'Wrong password.' }); }
    loginAttempts.delete(ip);
    const secure = (req.headers['x-forwarded-proto'] || '').includes('https');
    res.setHeader('Set-Cookie',
      'ds_admin=' + encodeURIComponent(signSession()) +
      '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' + Math.floor(SESSION_MS / 1000) + (secure ? '; Secure' : ''));
    return sendJson(req, res, 200, { ok: true });
  }
  if (route === '/api/admin/logout' && method === 'POST') {
    res.setHeader('Set-Cookie', 'ds_admin=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0');
    return sendJson(req, res, 200, { ok: true });
  }

  if (route.startsWith('/api/admin/')) {
    if (!isAdmin(req)) return sendJson(req, res, 401, { error: 'Admin login required.' });

    if (route === '/api/admin/state' && method === 'GET') {
      const confirmed = db.orders.filter((o) => o.status === 'confirmed');
      return sendJson(req, res, 200, {
        products: db.products, // admin sees driveLink
        categories: [...db.categories].sort((a, b) => (a.sort || 0) - (b.sort || 0)),
        orders: db.orders.map((o) => ({ ...publicOrder(o, db), id: o.id })),
        settings: services.adminSettings(db.settings),
        stats: {
          totalSales: confirmed.reduce((s, o) => s + o.total, 0),
          totalOrders: db.orders.length,
          pendingOrders: db.orders.filter((o) => o.status === 'pending').length,
        },
      });
    }

    // v84: lightweight new-order notifications for the admin
    // panel (polled every 10s while admin is open).
    if (route === '/api/admin/notifications' && method === 'GET') {
      const since = Number(url.searchParams.get('since')) || 0;
      const fresh = db.orders
        .filter((o) => o.createdAt > since)
        .slice(0, 20)
        .map((o) => ({
          code: o.code, status: o.status, total: o.total,
          customerName: o.customer.name, createdAt: o.createdAt,
          items: o.items.map((it) => it.name),
        }));
      return sendJson(req, res, 200, {
        ok: true, now: Date.now(),
        pendingOrders: db.orders.filter((o) => o.status === 'pending').length,
        orders: fresh,
      });
    }

    // v84: full-state backup download / restore upload.
    // Admin-only; the backup contains Drive links and payment
    // numbers, so it must never be a public route.
    if (route === '/api/admin/backup' && method === 'GET') {
      const body = JSON.stringify(store.makeBackup(db), null, 2);
      res.setHeader('Content-Disposition',
        'attachment; filename="app-store-backup-' +
        new Date().toISOString().slice(0, 10) + '.json"');
      return sendBody(req, res, 200, body, 'application/json; charset=utf-8', 'no-store');
    }
    if (route === '/api/admin/restore' && method === 'POST') {
      const body = await readBody(req, 25 * 1024 * 1024);
      let restored;
      try {
        restored = store.replaceDb(body);
      } catch (e) {
        // Bad file: nothing was changed.
        return sendJson(req, res, 400, { error: e.message });
      }
      await store.save();
      return sendJson(req, res, 200, {
        ok: true,
        products: restored.products.length,
        orders: restored.orders.length,
      });
    }

    if (route === '/api/admin/products' && method === 'POST') {
      const body = await readBody(req);
      const p = sanitizeProduct(body, null);
      if (p.error) return sendJson(req, res, 400, { error: p.error });
      p.id = store.uid('p-'); p.createdAt = Date.now();
      db.products.unshift(p); store.saveSoon();
      return sendJson(req, res, 201, { ok: true, product: p });
    }
    const prodMatch = route.match(/^\/api\/admin\/products\/([^/]+)$/);
    if (prodMatch && method === 'PUT') {
      const idx = db.products.findIndex((x) => x.id === prodMatch[1]);
      if (idx < 0) return sendJson(req, res, 404, { error: 'App not found.' });
      const body = await readBody(req);
      const p = sanitizeProduct(body, db.products[idx]);
      if (p.error) return sendJson(req, res, 400, { error: p.error });
      db.products[idx] = { ...db.products[idx], ...p, id: db.products[idx].id };
      store.saveSoon();
      return sendJson(req, res, 200, { ok: true, product: db.products[idx] });
    }
    if (prodMatch && method === 'DELETE') {
      const idx = db.products.findIndex((x) => x.id === prodMatch[1]);
      if (idx < 0) return sendJson(req, res, 404, { error: 'App not found.' });
      db.products.splice(idx, 1); store.saveSoon();
      return sendJson(req, res, 200, { ok: true });
    }
    const dupMatch = route.match(/^\/api\/admin\/products\/([^/]+)\/duplicate$/);
    if (dupMatch && method === 'POST') {
      const src = db.products.find((x) => x.id === dupMatch[1]);
      if (!src) return sendJson(req, res, 404, { error: 'App not found.' });
      const copy = { ...JSON.parse(JSON.stringify(src)), id: store.uid('p-'), name: src.name + ' (Copy)', createdAt: Date.now() };
      db.products.unshift(copy); store.saveSoon();
      return sendJson(req, res, 201, { ok: true, product: copy });
    }

    if (route === '/api/admin/categories' && method === 'POST') {
      const body = await readBody(req);
      const name = cleanStr(body.name, 60);
      if (!name) return sendJson(req, res, 400, { error: 'Category name is required.' });
      const cat = { id: store.uid('cat-'), name, icon: cleanStr(body.icon, 30) || 'grid', sort: db.categories.length + 1 };
      db.categories.push(cat); store.saveSoon();
      return sendJson(req, res, 201, { ok: true, category: cat });
    }
    const catMatch = route.match(/^\/api\/admin\/categories\/([^/]+)$/);
    if (catMatch && method === 'PUT') {
      const cat = db.categories.find((c) => c.id === catMatch[1]);
      if (!cat) return sendJson(req, res, 404, { error: 'Category not found.' });
      const body = await readBody(req);
      if (cleanStr(body.name, 60)) cat.name = cleanStr(body.name, 60);
      if (cleanStr(body.icon, 30)) cat.icon = cleanStr(body.icon, 30);
      if (Number.isFinite(body.sort)) cat.sort = body.sort;
      store.saveSoon();
      return sendJson(req, res, 200, { ok: true, category: cat });
    }
    if (catMatch && method === 'DELETE') {
      if (db.products.some((p) => p.categoryId === catMatch[1])) {
        return sendJson(req, res, 400, { error: 'This category still has apps. Move or delete them first.' });
      }
      db.categories = db.categories.filter((c) => c.id !== catMatch[1]);
      store.saveSoon();
      return sendJson(req, res, 200, { ok: true });
    }

    const orderMatch = route.match(/^\/api\/admin\/orders\/([^/]+)\/status$/);
    if (orderMatch && method === 'POST') {
      const order = db.orders.find((o) => o.id === orderMatch[1] || o.code === orderMatch[1]);
      if (!order) return sendJson(req, res, 404, { error: 'Order not found.' });
      const body = await readBody(req);
      const status = cleanStr(body.status, 20);
      if (!['pending', 'confirmed', 'rejected'].includes(status)) {
        return sendJson(req, res, 400, { error: 'Invalid status.' });
      }
      const wasConfirmed = order.status === 'confirmed';
      order.status = status;
      order.confirmedAt = status === 'confirmed' ? Date.now() : null;
      store.saveSoon();
      if (status === 'confirmed' && !wasConfirmed) {
        services.sendEmail(db.settings, 'Order confirmed ' + order.code + ' — ৳' + order.total,
          services.orderEmailHtml(order, 'Payment confirmed, Drive access opened')).catch(() => {});
      }
      return sendJson(req, res, 200, { ok: true, order: { ...publicOrder(order, db), id: order.id } });
    }

    if (route === '/api/admin/settings' && method === 'PUT') {
      const body = await readBody(req);
      const s = db.settings;
      for (const k of ['storeName', 'tagline', 'bkash', 'nagad', 'rocket', 'supportWhatsApp', 'heroTitle', 'heroAccent', 'heroSub', 'accent',
        'heroCtaPrimary', 'heroCtaSecondary', 'featuredHeading', 'categoriesHeading', 'whyHeading', 'howHeading',
        'flashHeading', 'shopHeading', 'faqHeading', 'finalCtaHeading']) {
        if (typeof body[k] === 'string') s[k] = body[k].trim().slice(0, 200);
      }
      if (typeof body.finalCtaText === 'string') s.finalCtaText = body.finalCtaText.trim().slice(0, 500);
      if (Array.isArray(body.faqItems)) {
        s.faqItems = body.faqItems
          .map((it) => ({ q: cleanStr(it && it.q, 200), a: cleanStr(it && it.a, 800) }))
          .filter((it) => it.q && it.a)
          .slice(0, 8);
      }
      for (const k of ['bundle5Price', 'bundle15Price']) {
        const v = Math.round(Number(body[k]));
        if (Number.isFinite(v) && v >= 0) s[k] = v;
      }
      if (typeof body.notifyNewOrder === 'boolean') s.notifyNewOrder = body.notifyNewOrder;
      if (typeof body.storyEnabled === 'boolean') s.storyEnabled = body.storyEnabled;
      // Free services: public IDs + email routing + masked secret handling.
      const cleanField = (k, max, re) => {
        if (typeof body[k] !== 'string') return;
        const v = body[k].trim().slice(0, max);
        if (!v || re.test(v)) s[k] = v;
      };
      cleanField('siteUrl', 200, /^https:\/\/[a-z0-9.-]+(?::\d+)?\/?$/i);
      if (s.siteUrl) s.siteUrl = s.siteUrl.replace(/\/$/, '');
      cleanField('ga4Id', 30, /^G-[A-Z0-9]+$/i);
      cleanField('plausibleDomain', 120, /^[a-z0-9.-]+$/i);
      cleanField('sentryDsn', 300, /^https:\/\/[^@\s]+@[^/\s]+\/\d+$/);
      cleanField('emailFrom', 160, /^[^\s<>]+@[^\s<>]+$|^.+<[^\s<>]+@[^\s<>]+>$/);
      cleanField('emailTo', 160, /^[^\s<>]+@[^\s<>]+$/);
      cleanField('cloudinaryCloudName', 80, /^[a-z0-9_-]+$/i);
      cleanField('cloudinaryUploadPreset', 80, /^[a-z0-9_-]+$/i);
      if (typeof body.resendApiKey === 'string') {
        const v = body.resendApiKey.trim();
        if (v === '__CLEAR__') s.resendApiKey = '';
        else if (v && !services.isMasked(v)) s.resendApiKey = v.slice(0, 200);
      }
      const BG_EFFECTS = ['none','conic-spin','lava-lamp','starfield-warp','retro-grid','dot-matrix','flowing-lines','diagonal-stripes','radial-pulse','hue-mesh','light-rays','bokeh-float','glow-border','plasma','constellation','halftone-wave','fluted-glass','code-rain','sunset-stripes','topographic','floating-shapes'];
      if (typeof body.bgEffect === 'string' && BG_EFFECTS.includes(body.bgEffect)) s.bgEffect = body.bgEffect;
      store.saveSoon();
      return sendJson(req, res, 200, { ok: true, settings: services.adminSettings(s) });
    }
  }

  return sendJson(req, res, 404, { error: 'Not found.' });
}

function sanitizeProduct(body, existing) {
  const name = cleanStr(body.name, 120);
  if (!name) return { error: 'Product name is required.' };
  const price = Math.round(Number(body.price));
  if (!Number.isFinite(price) || price < 0) return { error: 'Enter a valid price.' };
  let oldPrice = Math.round(Number(body.oldPrice) || 0);
  if (oldPrice < price) oldPrice = price;
  const lifetimePrice = Math.round(Number(body.lifetimePrice) || 0);
  if (!Number.isFinite(lifetimePrice) || lifetimePrice < 0) return { error: 'Enter a valid lifetime price.' };
  const driveLink = cleanStr(body.driveLink, 600);
  if (driveLink && !/^https:\/\//i.test(driveLink)) return { error: 'Drive link must start with https://' };
  let image = typeof body.image === 'string' ? body.image : (existing ? existing.image : '');
  if (image && !/^data:image\/(png|jpeg|jpg|webp);base64,/.test(image) && !/^https:\/\//i.test(image) && !/^\/[a-z0-9/_.-]+$/i.test(image)) image = '';
  if (image.length > 2_500_000) return { error: 'Image is too large. Please use a smaller image.' };
  const includes = Array.isArray(body.includes)
    ? body.includes.map((x) => cleanStr(String(x), 120)).filter(Boolean).slice(0, 10)
    : (existing ? existing.includes : []);
  return {
    name,
    categoryId: cleanStr(body.categoryId, 60) || (existing ? existing.categoryId : ''),
    price, lifetimePrice, oldPrice,
    stock: body.stock !== false,
    art: cleanStr(body.art, 30) || (existing ? existing.art : 'generic'),
    image,
    details: cleanStr(body.details, 3000),
    includes,
    driveLink,
    featured: !!body.featured,
  };
}

/* ---------------- static + SPA ---------------- */
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon', '.webp': 'image/webp',
};
function serveStatic(req, res, url) {
  let filePath = path.join(PUBLIC_DIR, decodeURIComponent(url.pathname));
  if (!filePath.startsWith(PUBLIC_DIR)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      // SPA fallback (covers /admin and any client route)
      filePath = path.join(PUBLIC_DIR, 'index.html');
    }
    const ext = path.extname(filePath).toLowerCase();
    const versioned = /[?&]v=\d+/.test(url.search || '');
    const cache = ext === '.html' ? 'no-cache'
      : versioned ? 'public, max-age=31536000, immutable'
      : 'public, max-age=86400';
    fs.readFile(filePath, (readErr, data) => {
      if (readErr) { res.writeHead(500); return res.end('Error'); }
      sendBody(req, res, 200, data, MIME[ext] || 'application/octet-stream', cache);
    });
  });
}

function siteBase(req) {
  const configured = (process.env.SITE_URL || store.db.settings.siteUrl || '').replace(/\/$/, '');
  if (configured) return configured;
  const proto = (req.headers['x-forwarded-proto'] || 'http').toString().split(',')[0];
  return proto + '://' + (req.headers.host || 'localhost');
}
function xmlEsc(v) {
  return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (url.pathname === '/health') {
      const dbInfo = store.info();
      const st = services.serviceStatus(store.db.settings, dbInfo);
      return sendJson(req, res, 200, {
        ok: true, service: 'design-store', time: new Date().toISOString(),
        database: dbInfo,
        integrations: Object.fromEntries(st.map((x) => [x.key, x.configured])),
      });
    }
    if (url.pathname === '/robots.txt') {
      return sendBody(req, res, 200,
        'User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: ' + siteBase(req) + '/sitemap.xml\n',
        'text/plain; charset=utf-8', 'public, max-age=3600');
    }
    if (url.pathname === '/sitemap.xml') {
      const base = siteBase(req);
      const urls = ['/', '/#/products', ...store.db.products.map((p) => '/#/product/' + encodeURIComponent(p.id))];
      const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        urls.map((u) => '  <url><loc>' + xmlEsc(base + u) + '</loc></url>').join('\n') + '\n</urlset>\n';
      return sendBody(req, res, 200, xml, 'application/xml; charset=utf-8', 'public, max-age=3600');
    }
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    return serveStatic(req, res, url);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) sendJson(req, res, 500, { error: 'Something went wrong. Please try again.' });
  }
});

store.load().then(() => {
  server.listen(PORT, () => {
    console.log('App Store listening on port ' + PORT + ' (database: ' + store.info().mode + ')');
    if (!ADMIN_PASSWORD) console.warn('WARNING: ADMIN_PASSWORD is not set — /admin login is disabled until it is set.');
  });
});
