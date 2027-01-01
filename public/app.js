'use strict';
/* App Store — customer storefront + admin (single-page app). */

/* ---------- professional SVG icons (Lucide-style, one stroke system) ---------- */
const ICONS = {
  menu: '<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/>',
  home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22v-8h6v8"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  cart: '<circle cx="8" cy="21" r="1.6"/><circle cx="19" cy="21" r="1.6"/><path d="M2.5 3h2l2.6 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21.5 7H6"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-4.5-4.5L6 21"/>',
  play: '<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor" stroke="none"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v9h14v-9"/><path d="M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3zM12 8a3 3 0 1 0-3-3c0 2 3 3 3 3z"/>',
  star: '<path d="m12 2.5 3 6.2 6.8.9-5 4.7 1.3 6.7L12 17.8 5.9 21l1.3-6.7-5-4.7 6.8-.9z"/>',
  'pen-tool': '<path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/>',
  zap: '<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z"/>',
  shield: '<path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z"/><path d="m9 11.5 2 2 4-4"/>',
  trash: '<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
  'arrow-left': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  download: '<path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  upload: '<path d="M12 15V3m0 0 4.5 4.5M12 3 7.5 7.5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  package: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  settings: '<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.9 2.9l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.9-2.9l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.9-2.9l.1.1a1.7 1.7 0 0 0 1.9.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5h0a1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.9 2.9l-.1.1a1.7 1.7 0 0 0-.3 1.9v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.4 1z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  'bar-chart': '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  'layout-dashboard': '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  'shopping-bag': '<path d="M6 7h15l-1.2 12.2A2 2 0 0 1 17.8 21H6.2a2 2 0 0 1-2-1.8L3 7z"/><path d="M3 7h18M9 10V6a3 3 0 0 1 6 0v4"/>',
  'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  pencil: '<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  'message-circle': '<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/>',
  instagram: '<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  'external-link': '<path d="M15 3h6v6M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>',
  'more-vertical': '<circle cx="12" cy="5" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.7" fill="currentColor" stroke="none"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.6 6.8-4.2M8.6 13.4l6.8 4.2"/>',
  crown: '<path d="m2.5 18 1.8-9L9 12l3-6 3 6 4.7-3L21.5 18z"/><path d="M4 21h16"/>',
  eye: '<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3.2"/>',
  headphones: '<path d="M4 15v-2.5a8 8 0 0 1 16 0V15"/><rect x="2.8" y="14" width="4" height="7" rx="1.8"/><rect x="17.2" y="14" width="4" height="7" rx="1.8"/><path d="M20.5 21H14"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M12 15h5"/>',
  cloud: '<path d="M17.5 19a4.5 4.5 0 0 0 .4-8.98A6 6 0 0 0 6.2 8.6 5 5 0 0 0 6.5 19z"/><path d="M12 12v7m0 0 2.5-2.5M12 19l-2.5-2.5"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.4" fill="currentColor" stroke="none"/>',
  unlock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.8-1.3"/><circle cx="12" cy="16" r="1.4" fill="currentColor" stroke="none"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  wallet: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
};
function icon(name, size) {
  const s = size || 22;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.grid) + '</svg>';
}
function displayName(p) {
  const raw = typeof p === 'string' ? p : (p && p.name) || 'App';
  return String(raw).trim() || 'App';
}
function cleanDetails(text) {
  return String(text || '').trim();
}
function chipLabel(name) {
  return String(name || '').replace(/\s+Apps$/i, '').trim();
}
let artSeq = 0;
/* ---------- brand logos (v54: real, recognisable marks) ----------
   One logo system everywhere: hero fan + fallback, cards,
   detail, cart, orders, search, admin thumbs. Admin-uploaded
   image (p.image) always wins. Art is inferred from the name
   when the stored art key is missing/old, so no old generic
   letter tile can flash or remain. Inline SVG = first frame
   already shows the new logo, nothing loads in later. */
function brandKey(p) {
  const art = String((p && p.art) || '').toLowerCase();
  const known = ['capcut','netflix','chatgpt','vpn','spotify','canva','youtube','facebook','instagram','bundle','eid'];
  if (known.includes(art)) return art;
  const n = String((p && p.name) || '').toLowerCase();
  if (/capcut/.test(n)) return 'capcut';
  if (/netflix/.test(n)) return 'netflix';
  if (/chatgpt|openai/.test(n)) return 'chatgpt';
  if (/nord|vpn/.test(n)) return 'vpn';
  if (/spotify/.test(n)) return 'spotify';
  if (/canva/.test(n)) return 'canva';
  if (/youtube/.test(n)) return 'youtube';
  if (/facebook/.test(n)) return 'facebook';
  if (/instagram/.test(n)) return 'instagram';
  if (/bundle/.test(n)) return 'bundle';
  return art || 'generic';
}
/* Inner drawing for a 200x200 brand tile. */
function brandInner(key, id, letter) {
  const bg = (fill) => '<rect width="200" height="200" fill="' + fill + '"/>';
  if (key === 'capcut') return bg('#000') +
    '<path d="M52 40h34l62 78v42h-34L52 82z" fill="#fff"/>' +
    '<path d="M148 40h-34L52 118v42h34l62-78z" fill="#fff" opacity=".92"/>' +
    '<path d="M52 40h34l18 23-17 21zM148 160h-34l-18-23 17-21z" fill="#000"/>';
  if (key === 'netflix') return bg('#000') +
    '<path d="M62 38h26v124H62z" fill="#b00610"/>' +
    '<path d="M112 38h26v124h-26z" fill="#e50914"/>' +
    '<path d="M62 38l76 124h-26L62 62z" fill="#e50914"/>' +
    '<path d="M62 38l50 82v42L62 80z" fill="#f6121d" opacity=".55"/>';
  if (key === 'chatgpt') {
    let seg = '';
    for (let i = 0; i < 6; i++) {
      seg += '<g transform="rotate(' + (i * 60) + ' 100 100)">' +
        '<path d="M100 34 L138 56 V96" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/></g>';
    }
    return bg('#0d0d0d') + seg;
  }
  if (key === 'vpn') return bg('#16215c') +
    '<path d="M28 142 L84 58 L112 102 L128 76 L174 142z" fill="#fff"/>' +
    '<path d="M84 58 L112 102 L128 76 L174 142 H112z" fill="#4a7dff"/>' +
    '<path d="M28 142 L84 58 L96 76 L58 142z" fill="#dbe6ff"/>';
  if (key === 'spotify') return bg('#000') +
    '<circle cx="100" cy="100" r="64" fill="#1ed760"/>' +
    '<path d="M62 84c26-8 54-6 78 6M66 104c22-6 45-4 64 6M70 122c18-5 36-3 52 5" fill="none" stroke="#000" stroke-width="10" stroke-linecap="round"/>';
  if (key === 'canva') return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#00c4cc"/><stop offset=".55" stop-color="#5a32fa"/><stop offset="1" stop-color="#7d2ae8"/></linearGradient></defs>' +
    bg('url(#' + id + ')') +
    '<text x="100" y="142" text-anchor="middle" font-family="Georgia,\'Times New Roman\',serif" font-style="italic" font-size="118" font-weight="700" fill="#fff">C</text>';
  if (key === 'youtube') return bg('#fff') +
    '<rect x="34" y="56" width="132" height="90" rx="24" fill="#ff0033"/>' +
    '<path d="M88 80l44 21-44 21z" fill="#fff"/>';
  if (key === 'facebook') return bg('#1877f2') +
    '<text x="100" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-size="150" font-weight="900" fill="#fff">f</text>';
  if (key === 'instagram') return '<defs><linearGradient id="' + id + '" x1="0" y1="1" x2="1" y2="0">' +
    '<stop offset="0" stop-color="#feda75"/><stop offset=".45" stop-color="#d62976"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient></defs>' +
    bg('url(#' + id + ')') +
    '<rect x="48" y="48" width="104" height="104" rx="30" fill="none" stroke="#fff" stroke-width="10"/>' +
    '<circle cx="100" cy="100" r="26" fill="none" stroke="#fff" stroke-width="10"/>' +
    '<circle cx="134" cy="66" r="8" fill="#fff"/>';
  if (key === 'bundle') return bg('#101418') +
    '<g><rect x="34" y="34" width="60" height="60" rx="16" fill="#000" stroke="#2a2f36"/><path d="M52 48h10v32H52zM70 48h10v32H70zM52 48l28 32h-10L52 56z" fill="#e50914"/></g>' +
    '<g><rect x="106" y="34" width="60" height="60" rx="16" fill="#000" stroke="#2a2f36"/><circle cx="136" cy="64" r="19" fill="#1ed760"/><path d="M124 58c8-3 17-2 24 2M126 66c7-2 14-1 20 2" stroke="#000" stroke-width="4" fill="none" stroke-linecap="round"/></g>' +
    '<g><rect x="34" y="106" width="60" height="60" rx="16" fill="#fff"/><rect x="46" y="124" width="36" height="25" rx="7" fill="#ff0033"/><path d="M60 130l13 6-13 6z" fill="#fff"/></g>' +
    '<g><rect x="106" y="106" width="60" height="60" rx="16" fill="#5a32fa"/><text x="136" y="152" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="40" font-weight="700" fill="#fff">C</text></g>';
  if (key === 'eid') return bg('#3d1466') +
    '<circle cx="104" cy="96" r="52" fill="#ffd54f"/><circle cx="128" cy="82" r="46" fill="#3d1466"/>' +
    '<path d="M150 52l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#ffd54f"/>';
  return bg('#14181d') +
    '<text x="100" y="136" text-anchor="middle" font-family="Nunito,sans-serif" font-size="92" font-weight="900" fill="#fff">' + letter + '</text>' +
    '<circle cx="146" cy="142" r="10" fill="#178a50"/>';
}
function appIconArt(p) {
  if (p.image) return '<img src="' + p.image + '" alt="" loading="eager" decoding="async">';
  const clean = displayName(p);
  const letter = esc((clean.match(/[A-Za-z0-9]/) || ['A'])[0].toUpperCase());
  const id = 'bg' + (++artSeq);
  return '<svg class="brand-logo" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(clean) + '">' +
    brandInner(brandKey(p), id, letter) + '</svg>';
}
/* Wide preview (admin thumbs): same brand tile, centred. */
function productArt(p) {
  if (p.image) return '<img src="' + p.image + '" alt="' + esc(displayName(p)) + '" loading="eager" decoding="async">';
  const clean = displayName(p);
  const letter = esc((clean.match(/[A-Za-z0-9]/) || ['A'])[0].toUpperCase());
  const id = 'bg' + (++artSeq);
  return '<svg class="brand-logo" viewBox="0 0 320 210" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(clean) + '">' +
    '<rect width="320" height="210" fill="#101418"/>' +
    '<g transform="translate(85,30) scale(.75)">' + brandInner(brandKey(p), id, letter) + '</g></svg>';
}

/* ---------- state ---------- */
const $ = (sel, el) => (el || document).querySelector(sel);
const $$ = (sel, el) => [...(el || document).querySelectorAll(sel)];
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function taka(n) { return '৳' + Number(n || 0).toLocaleString('en-IN'); }
function discountPct(p) { return p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0; }
function loadLocal(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; }
}
function saveLocal(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }

const state = {
  settings: null, categories: [], products: [], admin: false,
  cart: loadLocal('ds_cart', []).map((x) => typeof x === 'string' ? { id: x, plan: 'year' } : x).filter((x) => x && x.id),
  wishlist: loadLocal('ds_wishlist', []),
  myOrders: loadLocal('ds_my_orders', []), // [{code, phone}]
  profile: loadLocal('ds_profile', { name: '', phone: '' }),
  route: { name: 'home', params: {}, query: {} },
  adminData: null, adminView: 'dashboard', settingsTab: 'general',
  orderFilter: 'all', adminAppSearch: '', checkoutMethod: 'bkash', lastOrder: null,
};
function productById(id) { return state.products.find((p) => p.id === id); }
function planLabel(plan) { return plan === 'lifetime' ? 'Lifetime' : '1 Year'; }
function planPrice(prod, plan) {
  return plan === 'lifetime' ? (Number(prod.lifetimePrice) || prod.price) : prod.price;
}
function addToCart(id, plan) {
  const entry = state.cart.find((x) => x.id === id);
  if (entry) entry.plan = plan === 'lifetime' ? 'lifetime' : 'year';
  else state.cart.push({ id, plan: plan === 'lifetime' ? 'lifetime' : 'year' });
  saveLocal('ds_cart', state.cart);
}
/* v80 bundle pricing (mirrors server): 1 Year apps only,
   any 5 for bundle5Price, any 15 for bundle15Price, dearest
   yearly apps bundled first. Sets chargedPrice/bundle. */
function priceCartLines(lines) {
  const st = state.settings || {};
  const b5 = Number(st.bundle5Price) || 100;
  const b15 = Number(st.bundle15Price) || 300;
  lines.forEach((l) => { l.chargedPrice = l.unitPrice; l.bundle = false; });
  const yearly = lines.filter((l) => l.plan !== 'lifetime')
    .sort((a, b) => b.unitPrice - a.unitPrice);
  const n = yearly.length;
  let best = null;
  for (let a = 0; a * 15 <= n; a++) {
    for (let b = 0; a * 15 + b * 5 <= n; b++) {
      const bundled = a * 15 + b * 5;
      const total = a * b15 + b * b5 +
        yearly.slice(bundled).reduce((sum, l) => sum + l.unitPrice, 0);
      if (!best || total < best.total) best = { a, b, bundled, total };
    }
  }
  if (best && best.bundled) {
    let at = 0;
    const groups = [];
    for (let k = 0; k < best.a; k++) { groups.push([yearly.slice(at, at + 15), b15]); at += 15; }
    for (let k = 0; k < best.b; k++) { groups.push([yearly.slice(at, at + 5), b5]); at += 5; }
    for (const [list, price] of groups) {
      const each = Math.floor(price / list.length);
      let rem = price - each * list.length;
      for (const l of list) {
        l.chargedPrice = each + (rem > 0 ? 1 : 0);
        if (rem > 0) rem--;
        l.bundle = true;
      }
    }
  }
  return lines;
}
function bundleNoteHtml() {
  const st = state.settings || {};
  return 'Bundle offer: any 5 apps ' + taka(Number(st.bundle5Price) || 100) +
    ' · any 15 apps ' + taka(Number(st.bundle15Price) || 300) + ' (1 Year plan)';
}
function categoryById(id) { return state.categories.find((c) => c.id === id); }

async function api(path, options) {
  const res = await fetch(path, {
    method: (options && options.method) || 'GET',
    headers: { 'Content-Type': 'application/json' },
    body: options && options.body ? JSON.stringify(options.body) : undefined,
  });
  let data = {};
  try { data = await res.json(); } catch (e) {}
  if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data;
}
const REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/* v66 SFX (Jan: every action must sound clearly different —
   the old trimmed clips all sounded the same). Synthesized
   with Web Audio, no files, no music/background, no autoplay:
   click = soft tick, select = rising two-note blip,
   cart = round pop, back = soft descending sweep,
   unlock = sparkle arpeggio, success = warm bell chime,
   error = low descending buzz. Gentle volume throughout. */
let sfxCtx = null;
let lastSfxAt = 0;
function sfxTone(o) {
  const ctx = sfxCtx, t0 = ctx.currentTime + (o.at || 0);
  const osc = ctx.createOscillator(), g = ctx.createGain();
  osc.type = o.type || 'sine';
  osc.frequency.setValueAtTime(o.f, t0);
  if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t0 + o.d);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(o.g || 0.09, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.d);
  osc.connect(g).connect(ctx.destination);
  osc.start(t0); osc.stop(t0 + o.d + 0.05);
}
function sfxNoise(o) {
  const ctx = sfxCtx, t0 = ctx.currentTime + (o.at || 0);
  const len = Math.max(1, Math.floor(ctx.sampleRate * o.d));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass'; bp.frequency.value = o.f || 2400; bp.Q.value = 0.9;
  const g = ctx.createGain();
  g.gain.setValueAtTime(o.g || 0.05, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.d);
  src.connect(bp).connect(g).connect(ctx.destination);
  src.start(t0);
}
const SFX = {
  click() { sfxNoise({ d: 0.035, f: 2600, g: 0.045 });
    sfxTone({ f: 1350, d: 0.05, g: 0.035 }); },
  select() { sfxTone({ f: 587, d: 0.16, g: 0.085 });
    sfxTone({ f: 880, at: 0.07, d: 0.2, g: 0.085 }); },
  cart() { sfxTone({ f: 540, f2: 150, d: 0.15, g: 0.17 });
    sfxNoise({ d: 0.03, f: 1800, g: 0.05 }); },
  back() { sfxTone({ f: 720, f2: 430, d: 0.18, type: 'triangle', g: 0.07 });
    sfxNoise({ d: 0.14, f: 900, g: 0.018 }); },
  unlock() { [1568, 2093, 2637].forEach((f, i) => {
      sfxTone({ f, at: i * 0.06, d: 0.34, g: 0.06 });
      sfxTone({ f: f * 2, at: i * 0.06, d: 0.2, g: 0.018 }); }); },
  success() { [523, 659, 784, 1047].forEach((f, i) => {
      sfxTone({ f, at: i * 0.09, d: 0.6, g: 0.09 });
      sfxTone({ f: f * 2, at: i * 0.09, d: 0.3, g: 0.022 }); }); },
  error() { sfxTone({ f: 196, d: 0.14, type: 'triangle', g: 0.11 });
    sfxTone({ f: 165, at: 0.13, d: 0.2, type: 'triangle', g: 0.11 }); },
};
function playSfx(name) {
  const now = Date.now();
  if (now - lastSfxAt < 90) return; /* never stack/annoy */
  lastSfxAt = now;
  try {
    if (!SFX[name]) return;
    if (!sfxCtx) sfxCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (sfxCtx.state === 'suspended') sfxCtx.resume();
    SFX[name]();
  } catch (e) { /* sound is decoration, never break the shop */ }
}
function toastStackEl() {
  let el = $('#toast-stack');
  if (!el) { el = document.createElement('div'); el.id = 'toast-stack'; el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
  return el;
}
function restackToasts() {
  const items = $$('.toast-item', toastStackEl());
  items.forEach((t, i) => {
    const depth = items.length - 1 - i;
    t.style.setProperty('--depth', depth);
    t.style.zIndex = 90 + i;
  });
}
function dismissToast(t) {
  if (!t || t.dataset.gone) return;
  t.dataset.gone = '1';
  t.classList.add('toast-out');
  setTimeout(() => { t.remove(); restackToasts(); }, REDUCED_MOTION ? 10 : 240);
}
function toast(msg) {
  const stack = toastStackEl();
  const t = document.createElement('div');
  t.className = 'toast-item';
  t.textContent = msg;
  stack.appendChild(t);
  while (stack.children.length > 3) stack.firstElementChild.remove();
  restackToasts();
  requestAnimationFrame(() => t.classList.add('show'));
  let startX = null, dx = 0;
  t.addEventListener('pointerdown', (e) => { startX = e.clientX; dx = 0; t.setPointerCapture(e.pointerId); t.classList.add('dragging'); });
  t.addEventListener('pointermove', (e) => {
    if (startX == null) return;
    dx = e.clientX - startX;
    t.style.transform = 'translateX(' + dx + 'px)';
    t.style.opacity = String(Math.max(.25, 1 - Math.abs(dx) / 220));
  });
  const endSwipe = () => {
    if (startX == null) return;
    startX = null; t.classList.remove('dragging');
    if (Math.abs(dx) > 70) { t.style.transform = 'translateX(' + (dx > 0 ? 420 : -420) + 'px)'; t.style.opacity = '0'; setTimeout(() => dismissToast(t), 60); }
    else { t.style.transform = ''; t.style.opacity = ''; }
  };
  t.addEventListener('pointerup', endSwipe);
  t.addEventListener('pointercancel', endSwipe);
  setTimeout(() => dismissToast(t), 2800);
}
/* Undo snackbar with radial countdown ring (removal itself stays instant) */
let undoTimer = null;
function undoToast(msg, onUndo) {
  const old = $('#undo-snack'); if (old) old.remove();
  clearTimeout(undoTimer);
  const el = document.createElement('div');
  el.id = 'undo-snack'; el.setAttribute('role', 'status');
  const C = 2 * Math.PI * 9;
  el.innerHTML = '<span class="undo-msg">' + esc(msg) + '</span>' +
    '<button class="undo-btn" id="undo-btn"><svg class="undo-ring" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="9" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="2.6"/>' +
    '<circle class="undo-ring-bar" cx="12" cy="12" r="9" fill="none" stroke="#57c96b" stroke-width="2.6" stroke-linecap="round" ' +
    'stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="0"/></svg>Undo</button>';
  document.body.appendChild(el);
  requestAnimationFrame(() => {
    el.classList.add('show');
    const bar = $('.undo-ring-bar', el);
    if (bar && !REDUCED_MOTION) {
      bar.style.transition = 'stroke-dashoffset 5s linear';
      bar.style.strokeDashoffset = String(C);
    }
  });
  const close = () => { el.classList.remove('show'); setTimeout(() => el.remove(), REDUCED_MOTION ? 10 : 260); };
  $('#undo-btn', el).onclick = () => { clearTimeout(undoTimer); close(); onUndo(); };
  undoTimer = setTimeout(close, 5000);
}
/* Button -> progress -> success check morph */
function morphButton(btn, doneLabel) {
  if (!btn) return () => {};
  const original = btn.innerHTML;
  btn.disabled = true;
  btn.classList.add('btn-morphing');
  btn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span>';
  return (ok) => {
    if (ok === false) { btn.classList.add('btn-morph-error'); btn.innerHTML = '<span>Try Again</span>'; setTimeout(() => { btn.disabled = false; btn.classList.remove('btn-morphing', 'btn-morph-error'); btn.innerHTML = original; }, 1400); return; }
    btn.classList.add('btn-morph-done');
    btn.innerHTML = icon('check', 20) + (doneLabel ? '<span>' + esc(doneLabel) + '</span>' : '');
    setTimeout(() => { btn.disabled = false; btn.classList.remove('btn-morphing', 'btn-morph-done'); btn.innerHTML = original; }, 950);
  };
}

/* v79 (Jan): one realistic metallic lock + key for both
   Hold to Checkout and Place Order. Big glossy 3D-style
   padlock (bevelled brass body, steel shackle, deep
   keyhole) and a matching gold key whose tip enters the
   exact centre of the keyhole, pauses, inserts, turns
   90 degrees, and the shackle clicks open. */
function realisticLockSvg(prefix, shackleClass) {
  return '<svg class="lk-lock-svg" viewBox="0 0 64 76" width="46" height="55" aria-hidden="true">' +
    '<defs>' +
    '<linearGradient id="' + prefix + '-body" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#fff0b3"/><stop offset=".26" stop-color="#f7c948"/>' +
    '<stop offset=".55" stop-color="#dd9417"/><stop offset=".8" stop-color="#9a5608"/>' +
    '<stop offset="1" stop-color="#f2b33d"/></linearGradient>' +
    '<linearGradient id="' + prefix + '-side" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#8a4d08"/><stop offset="1" stop-color="#4d2702"/></linearGradient>' +
    '<linearGradient id="' + prefix + '-steel" x1="0" y1="0" x2="1" y2="0">' +
    '<stop offset="0" stop-color="#f8fafc"/><stop offset=".28" stop-color="#cbd5e1"/>' +
    '<stop offset=".52" stop-color="#64748b"/><stop offset=".74" stop-color="#e2e8f0"/>' +
    '<stop offset="1" stop-color="#475569"/></linearGradient>' +
    '<radialGradient id="' + prefix + '-hole" cx=".38" cy=".3" r=".85">' +
    '<stop offset="0" stop-color="#4a2c07"/><stop offset=".62" stop-color="#170c02"/>' +
    '<stop offset="1" stop-color="#000"/></radialGradient>' +
    '<linearGradient id="' + prefix + '-esc" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#ffe9a8"/><stop offset=".5" stop-color="#c47c10"/>' +
    '<stop offset="1" stop-color="#7c4305"/></linearGradient></defs>' +
    '<ellipse cx="32" cy="71.5" rx="21" ry="3.4" fill="#000" opacity=".3"/>' +
    '<g class="' + shackleClass + ' lk-shackle">' +
    '<path d="M20 37 V24 a12 12 0 0 1 24 0 V37" fill="none" stroke="url(#' + prefix + '-steel)" stroke-width="8" stroke-linecap="round"/>' +
    '<path d="M17.6 35 V24.5 a12.4 12.4 0 0 1 9-11.7" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" opacity=".7"/>' +
    '<path d="M22.6 35 V25 a9.4 9.4 0 0 1 6.5-8.8" fill="none" stroke="#334155" stroke-width="1.3" stroke-linecap="round" opacity=".35"/>' +
    '</g>' +
    '<rect x="15.5" y="32" width="9" height="8" rx="2" fill="url(#' + prefix + '-steel)" stroke="#475569" stroke-width=".7"/>' +
    '<rect x="39.5" y="32" width="9" height="8" rx="2" fill="url(#' + prefix + '-steel)" stroke="#475569" stroke-width=".7"/>' +
    '<rect x="14" y="36" width="42" height="34" rx="9" fill="url(#' + prefix + '-side)"/>' +
    '<rect x="11" y="33" width="42" height="34" rx="9" fill="url(#' + prefix + '-body)" stroke="#6e3f04" stroke-width="1"/>' +
    '<rect x="11" y="33" width="42" height="10" rx="5" fill="#fff" opacity=".24"/>' +
    '<polygon points="17,35 28,35 20,65 13.5,65" fill="#fff" opacity=".16"/>' +
    '<rect x="14.5" y="36.5" width="35" height="27" rx="6.5" fill="none" stroke="#fff3c4" stroke-width="1" opacity=".55"/>' +
    '<rect x="15.5" y="37.5" width="33" height="25" rx="6" fill="none" stroke="#7c4305" stroke-width=".8" opacity=".35"/>' +
    '<path d="M19 40 V61 M24 40 V61 M40 40 V61 M45 40 V61" stroke="#7c4305" stroke-width=".8" opacity=".13"/>' +
    '<path d="M20.2 40 V61 M41.2 40 V61" stroke="#fff" stroke-width=".7" opacity=".22"/>' +
    '<circle cx="17" cy="39.5" r="1.8" fill="url(#' + prefix + '-esc)" stroke="#6e3f04" stroke-width=".6"/>' +
    '<circle cx="47" cy="39.5" r="1.8" fill="url(#' + prefix + '-esc)" stroke="#6e3f04" stroke-width=".6"/>' +
    '<circle cx="17" cy="61" r="1.8" fill="url(#' + prefix + '-esc)" stroke="#6e3f04" stroke-width=".6"/>' +
    '<circle cx="47" cy="61" r="1.8" fill="url(#' + prefix + '-esc)" stroke="#6e3f04" stroke-width=".6"/>' +
    '<circle cx="32" cy="49" r="8.2" fill="url(#' + prefix + '-esc)" stroke="#6e3f04" stroke-width=".9"/>' +
    '<circle cx="32" cy="49" r="6.4" fill="none" stroke="#ffe9a8" stroke-width="1" opacity=".65"/>' +
    '<path d="M26.8 44.8 a7.4 7.4 0 0 1 5-3.4" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>' +
    '<circle cx="32" cy="47" r="3.8" fill="url(#' + prefix + '-hole)"/>' +
    '<path d="M30.1 49.4 h3.8 l1.1 7.4 a3 3 0 0 1 -6 0 z" fill="#120800"/>' +
    '<path d="M15 64.8 H49" stroke="#5f3203" stroke-width="1.2" stroke-linecap="round" opacity=".45"/>' +
    '</svg><span class="lk-glow" aria-hidden="true"></span><span class="lk-glint" aria-hidden="true"></span>';
}
function realisticKeySvg(prefix) {
  return '<svg class="lk-key-svg" viewBox="0 0 84 36" width="76" height="33" aria-hidden="true">' +
    '<defs><linearGradient id="' + prefix + '-brass" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#fff0b3"/><stop offset=".34" stop-color="#f6c453"/>' +
    '<stop offset=".72" stop-color="#b96f0d"/><stop offset="1" stop-color="#7c4305"/></linearGradient>' +
    '<linearGradient id="' + prefix + '-brassx" x1="0" y1="0" x2="1" y2="0">' +
    '<stop offset="0" stop-color="#8a4d08"/><stop offset=".45" stop-color="#f7c948"/>' +
    '<stop offset="1" stop-color="#9a5608"/></linearGradient></defs>' +
    '<g class="lk-key-shaft">' +
    '<g class="lk-key-teeth">' +
    '<path d="M13 19 h6.5 v7.5 h-4.2 v-3.2 H13 z M24 19 h6.5 v9.5 h-4.2 v-4.2 H24 z" fill="url(#' + prefix + '-brass)" stroke="#6e3f04" stroke-width=".9" stroke-linejoin="round"/>' +
    '<path d="M14.5 20.5 v4.5 M25.5 20.5 v6" stroke="#fff" stroke-width="1" opacity=".55" stroke-linecap="round"/>' +
    '</g>' +
    '<polygon points="8,14.8 2,18 8,21.2" fill="url(#' + prefix + '-brass)" stroke="#6e3f04" stroke-width=".9" stroke-linejoin="round"/>' +
    '<rect x="7" y="14.8" width="43" height="6.4" rx="3.2" fill="url(#' + prefix + '-brass)" stroke="#6e3f04" stroke-width=".9"/>' +
    '<rect x="10" y="15.7" width="37" height="1.4" rx=".7" fill="#fff" opacity=".8"/>' +
    '<rect x="10" y="18.6" width="37" height="1" rx=".5" fill="#7c4305" opacity=".45"/>' +
    '</g>' +
    '<rect x="48" y="11.2" width="7.5" height="13.6" rx="2.6" fill="url(#' + prefix + '-brassx)" stroke="#6e3f04" stroke-width=".9"/>' +
    '<path d="M50.6 12.4 V22.6 M53.2 12.4 V22.6" stroke="#6e3f04" stroke-width=".9" opacity=".45"/>' +
    '<path d="M49.4 12.4 V22.6" stroke="#fff" stroke-width="1" opacity=".65"/>' +
    '<g class="lk-key-bow">' +
    '<circle cx="67" cy="18" r="11.5" fill="none" stroke="url(#' + prefix + '-brass)" stroke-width="6.5"/>' +
    '<circle cx="67" cy="18" r="11.5" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="17 56" stroke-dashoffset="-6" opacity=".65" stroke-linecap="round"/>' +
    '<circle cx="67" cy="18" r="8" fill="none" stroke="#6e3f04" stroke-width="1" opacity=".35"/>' +
    '<circle cx="67" cy="18" r="14.6" fill="none" stroke="#6e3f04" stroke-width=".8" opacity=".3"/>' +
    '</g></svg>';
}

/* v56 order button (Jan reference): click -> lock at left,
   key in middle, lock moves to middle and unlocks with the
   key, lock moves right, "Order Placed" rises. The unlock
   stage holds until the real order API answers: success
   completes the sequence, failure reverts — never a false
   "Order Placed". Double submit is blocked while running. */
function startOrderAnim(btn) {
  const original = btn.innerHTML;
  btn.disabled = true;
  btn.setAttribute('aria-busy', 'true');
  if (REDUCED_MOTION) {
    return {
      succeed: async () => {
        playSfx('success');
        btn.classList.add('order-placed-final');
        btn.innerHTML = icon('check', 20) + '<span>Order Placed</span>';
        btn.removeAttribute('aria-busy');
      },
      fail: async () => {
        playSfx('error');
        btn.disabled = false; btn.removeAttribute('aria-busy'); btn.innerHTML = original;
      },
    };
  }
  btn.classList.add('order-anim');
  btn.innerHTML =
    '<span class="oa-label">Place order</span>' +
    '<span class="oa-lock lk-lock" aria-hidden="true">' + realisticLockSvg('oa', 'oa-shackle') + '</span>' +
    '<span class="oa-key lk-key" aria-hidden="true">' + realisticKeySvg('oa') + '</span>' +
    '<span class="oa-placed">' + icon('check', 19) + '<span>Order Placed</span></span>';
  const t0 = Date.now();
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const timers = [
    setTimeout(() => btn.classList.add('oa-stage-2'), 420),
    setTimeout(() => btn.classList.add('oa-stage-3'), 850),
    setTimeout(() => btn.classList.add('oa-stage-4'), 1320),
    setTimeout(() => btn.classList.add('oa-stage-5'), 1760),
    setTimeout(() => btn.classList.add('oa-stage-6'), 2180),
    setTimeout(() => playSfx('unlock'), 2360),
  ];
  return {
    succeed: async () => {
      const elapsed = Date.now() - t0;
      if (elapsed < 2620) await wait(2620 - elapsed);
      btn.classList.add('oa-stage-7');
      await wait(560);
      btn.classList.add('oa-stage-8');
      playSfx('success');
      btn.removeAttribute('aria-busy');
      await wait(720);
    },
    fail: async () => {
      playSfx('error');
      timers.forEach(clearTimeout);
      btn.classList.remove('order-anim', 'oa-stage-2', 'oa-stage-3', 'oa-stage-4', 'oa-stage-5', 'oa-stage-6', 'oa-stage-7', 'oa-stage-8');
      btn.removeAttribute('aria-busy');
      btn.disabled = false;
      btn.innerHTML = original;
    },
  };
}
/* Copy -> check morph */
async function copyWithMorph(btn, text, toastMsg) {
  try { await navigator.clipboard.writeText(text); } catch (e) { toast(text); return; }
  const original = btn.innerHTML;
  btn.classList.add('copied','copy-chip-pop');
  btn.innerHTML = icon('check', 15) + 'Copied';
  if (toastMsg) toast(toastMsg);
  setTimeout(() => { btn.classList.remove('copied','copy-chip-pop'); btn.innerHTML = original; }, 1800);
}
/* Skeleton handoff */
function skeletonGridHtml(n) {
  return '<div class="grid skeleton-grid" aria-hidden="true">' + Array.from({ length: n || 6 }, () =>
    '<div class="skel-tile"><div class="skel skel-icon"></div><div class="skel-lines"><div class="skel skel-line"></div><div class="skel skel-line short"></div></div><div class="skel skel-line price"></div></div>').join('') + '</div>';
}
/* Hacker terminal boot loader (first load / reload) */
function bootLoaderHtml() {
  return '<div class="boot-loader" role="status" aria-label="Loading App Store">' +
    '<div class="boot-core"><p class="boot-logo">App Store<span>.</span></p>' +
    '<div class="boot-bar" aria-hidden="true"><span></span></div></div></div>';
}
/* Tap-pill glide: elastic highlight that stretches to the new
   selection. Position is remembered across re-renders, so the
   pill visibly glides from the old chip/tab to the new one
   instead of appearing already there. */
const pillMemory = {};
let pendingTabDirection = 0; /* directional tab slide */
function noteTabDirection(clicked) {
  if (!clicked || !clicked.parentElement) return;
  const sibs = [...clicked.parentElement.children].filter((el) =>
    el.matches && el.matches('.chip,.tab,[data-order-filter],[data-settings-tab],[data-admin-view],[data-chart-days]'));
  const prev = sibs.findIndex((el) => el.classList.contains('active'));
  const next = sibs.indexOf(clicked);
  if (prev >= 0 && next >= 0 && prev !== next)
    pendingTabDirection = next > prev ? 1 : -1;
}
function glidePill(container, activeEl, pillClass) {
  if (!container || !activeEl) return;
  let pill = $('.' + pillClass, container);
  if (!pill) { pill = document.createElement('span'); pill.className = pillClass; container.prepend(pill); }
  const key = pillClass + ':' + (container.id || container.className);
  const from = pillMemory[key];
  const to = { x: activeEl.offsetLeft, y: activeEl.offsetTop,
    w: activeEl.offsetWidth, h: activeEl.offsetHeight };
  pillMemory[key] = to;
  if (from && !REDUCED_MOTION &&
      (Math.abs(from.x - to.x) > 2 || Math.abs(from.w - to.w) > 2)) {
    pill.style.transition = 'none';
    pill.style.width = from.w + 'px'; pill.style.height = from.h + 'px';
    pill.style.transform = 'translate(' + from.x + 'px,' + from.y + 'px)';
    pill.classList.add('ready');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      pill.style.transition = '';
      pill.style.width = to.w + 'px'; pill.style.height = to.h + 'px';
      pill.style.transform = 'translate(' + to.x + 'px,' + to.y + 'px)';
    }));
    return;
  }
  requestAnimationFrame(() => {
    pill.style.width = to.w + 'px'; pill.style.height = to.h + 'px';
    pill.style.transform = 'translate(' + to.x + 'px,' + to.y + 'px)';
    pill.classList.add('ready');
  });
}
/* v82 (Jan): detail header keeps Share and gains the cart
   button beside it. Add to Cart clones the real app icon,
   lifts it off the hero and arcs it smoothly into that cart,
   shrinking as it is absorbed; only then does the badge
   count up and pop. Buy Now keeps its previous behaviour. */
function paintCartBadge(cart) {
  if (!cart) return;
  const n = state.cart.length;
  let badge = $('.top-cart-badge', cart);
  if (!n) { if (badge) badge.remove(); return; }
  if (!badge) {
    badge = document.createElement('span');
    badge.className = 'top-cart-badge';
    cart.appendChild(badge);
  }
  badge.textContent = String(n);
  cart.setAttribute('aria-label', 'Cart, ' + n + (n === 1 ? ' app' : ' apps'));
}
function absorbIntoCart(cart) {
  if (!cart) return;
  paintCartBadge(cart);
  if (REDUCED_MOTION) return;
  cart.classList.remove('cart-absorb'); void cart.offsetWidth;
  cart.classList.add('cart-absorb');
  setTimeout(() => cart.classList.remove('cart-absorb'), 560);
}
function flyAppToCart(product, sourceBtn) {
  const cart = $('.detail-cart') || $('.top-cart');
  if (!cart) return 0;
  if (REDUCED_MOTION) { absorbIntoCart(cart); return 0; }
  const hero = $('.detail-hero-icon');
  const heroRect = hero && hero.getBoundingClientRect();
  const heroVisible = heroRect && heroRect.bottom > 72 &&
    heroRect.top < innerHeight - 90 && heroRect.width > 40;
  const sourceRect = heroVisible ? heroRect : sourceBtn.getBoundingClientRect();
  const startSize = heroVisible ? Math.min(sourceRect.width, 132) : 58;
  const sx = sourceRect.left + sourceRect.width / 2;
  const sy = heroVisible ? sourceRect.top + sourceRect.height / 2 : sourceRect.top - 34;
  const target = cart.getBoundingClientRect();
  const tx = target.left + target.width / 2;
  const ty = target.top + target.height / 2;
  /* one calm quadratic arc: lift first, travel right/up,
     then settle into the cart centre without a jump */
  const cx = sx + (tx - sx) * .42;
  const cy = ty + Math.max(52, Math.abs(sy - ty) * .54);
  const clone = document.createElement('div');
  clone.className = 'detail-fly-icon';
  clone.setAttribute('aria-hidden', 'true');
  clone.innerHTML = hero && hero.innerHTML ? hero.innerHTML : appIconArt(product);
  clone.style.left = (sx - startSize / 2) + 'px';
  clone.style.top = (sy - startSize / 2) + 'px';
  clone.style.width = startSize + 'px';
  clone.style.height = startSize + 'px';
  document.body.appendChild(clone);
  if (heroVisible && hero) {
    hero.classList.remove('detail-hero-lift'); void hero.offsetWidth;
    hero.classList.add('detail-hero-lift');
    setTimeout(() => hero.classList.remove('detail-hero-lift'), 620);
  }
  const endScale = 19 / startSize;
  const frames = [0, .16, .34, .52, .7, .84, .93, 1].map((t) => {
    const u = 1 - t;
    const x = u * u * sx + 2 * u * t * cx + t * t * tx;
    const y = u * u * sy + 2 * u * t * cy + t * t * ty;
    const lift = t === 0 ? 1 : 1 + Math.sin(Math.min(1, t / .34) * Math.PI) * .045;
    const scale = (1 + (endScale - 1) * Math.pow(t, 1.45)) * lift;
    return {
      transform: 'translate3d(' + (x - sx).toFixed(1) + 'px,' +
        (y - sy).toFixed(1) + 'px,0) scale(' + scale.toFixed(3) +
        ') rotate(' + (-5 * Math.sin(t * Math.PI)).toFixed(2) + 'deg)',
      opacity: t < .9 ? 1 : String(1 - (t - .9) / .1 * .92),
      offset: t,
    };
  });
  const duration = 920;
  let landed = false;
  const land = () => {
    if (landed) return;
    landed = true;
    clone.remove();
    absorbIntoCart(cart);
  };
  const anim = clone.animate(frames, {
    duration, easing: 'cubic-bezier(.42,.08,.24,1)', fill: 'both',
  });
  anim.onfinish = land;
  setTimeout(land, duration + 40);
  return duration;
}
/* ChatGPT-card absorb + smoked-glass cart +1: a chip emerges
   from the Add button, floats up and is absorbed into the
   header cart (badge pops with a green glow). */
function flyCartPlus(sourceBtn) {
  if (REDUCED_MOTION || !sourceBtn) return;
  const r = sourceBtn.getBoundingClientRect();
  const chip = document.createElement('span');
  chip.className = 'cart-plus-one'; chip.textContent = '+1';
  chip.setAttribute('aria-hidden', 'true');
  chip.style.left = (r.left + r.width / 2) + 'px';
  chip.style.top = r.top + 'px';
  document.body.appendChild(chip);
  const cart = $('.top-cart');
  const t = cart ? cart.getBoundingClientRect() : null;
  const dx = t ? (t.left + t.width / 2) - (r.left + r.width / 2) : 0;
  const dy = t ? (t.top + t.height / 2) - r.top : -72;
  const anim = chip.animate([
    { transform: 'translate(-50%,0) scale(.6)', opacity: 0 },
    { transform: 'translate(-50%,-26px) scale(1.08)', opacity: 1, offset: .28 },
    { transform: 'translate(calc(-50% + ' + (dx * .55) + 'px),' +
        (dy * .55 - 34) + 'px) scale(1)', opacity: 1, offset: .62 },
    { transform: 'translate(calc(-50% + ' + dx + 'px),' + dy + 'px) scale(.45)',
      opacity: t ? .9 : 0 },
  ], { duration: 820, easing: 'cubic-bezier(.22,.9,.26,1)', fill: 'both' });
  const done = () => {
    chip.remove();
    absorbIntoCart(cart);
  };
  anim.onfinish = done; setTimeout(done, 820);
}
function initGliders() {
  $$('.chips, .filter-row, .tabs').forEach((box) => {
    const active = $('.chip.active, .tab.active', box);
    if (active) { box.classList.add('has-glider'); glidePill(box, active, 'pill-glider'); }
  });
  const nav = $('.bottom-nav-in');
  if (nav) {
    const active = $('.nav-item.active', nav);
    if (active && !$('.nav-search', active)) {
      if (navPillFrom && !REDUCED_MOTION) {
        let pill = $('.nav-glider', nav);
        if (!pill) { pill = document.createElement('span'); pill.className = 'nav-glider'; nav.prepend(pill); }
        pill.style.transition = 'none';
        pill.style.width = navPillFrom.w + 'px';
        pill.style.height = active.offsetHeight + 'px';
        pill.style.transform = 'translate(' + navPillFrom.x + 'px,' + active.offsetTop + 'px)';
        pill.classList.add('ready');
        const from = navPillFrom; navPillFrom = null;
        requestAnimationFrame(() => requestAnimationFrame(() => {
          pill.style.transition = '';
          pill.style.width = active.offsetWidth + 'px';
          pill.style.transform = 'translate(' + active.offsetLeft + 'px,' + active.offsetTop + 'px)';
        }));
      } else { navPillFrom = null; glidePill(nav, active, 'nav-glider'); }
    }
  }
}
/* Liquid glass refraction: displacement map (0 at centre, ramping
   through the outer bevel zone along the rim normal) fed to an SVG
   feDisplacementMap backdrop filter. Chromium refracts; other
   browsers keep the CSS blur+saturate fallback. */
function lgDisplacementUrl(w, h, radius, bevel) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d'); const img = ctx.createImageData(w, h);
  const sdf = (x, y) => {
    const qx = Math.abs(x - w / 2) - (w / 2 - radius);
    const qy = Math.abs(y - h / 2) - (h / 2 - radius);
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - radius;
  };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const depth = -sdf(x, y);
    let t = Math.max(0, Math.min(1, 1 - depth / bevel));
    t = Math.pow(t, 1.5); /* bend concentrated at rim, clear centre */
    const gx = sdf(x + 1, y) - sdf(x - 1, y), gy = sdf(x, y + 1) - sdf(x, y - 1);
    const m = Math.hypot(gx, gy) || 1, i = (y * w + x) * 4;
    img.data[i] = 128 + (gx / m) * t * 127;
    img.data[i + 1] = 128 + (gy / m) * t * 127;
    img.data[i + 2] = 128; img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL();
}
let lgSvg = null, lgSizeKey = '';
function initLiquidGlass() {
  const nav = $('.bottom-nav'); if (!nav) return;
  const search = $('.nav-search', nav);
  if (!window.CSS || !CSS.supports('backdrop-filter', 'url(#lg-nav-filter)')) return;
  const w = Math.round(nav.offsetWidth), h = Math.round(nav.offsetHeight);
  if (!w || !h) return;
  const sw = search ? Math.round(search.offsetWidth) : 0;
  const key = w + 'x' + h + 'x' + sw;
  if (key === lgSizeKey && nav.classList.contains('lg-refract')) return;
  lgSizeKey = key;
  if (!lgSvg) {
    lgSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    lgSvg.setAttribute('width', '0'); lgSvg.setAttribute('height', '0');
    lgSvg.setAttribute('aria-hidden', 'true');
    lgSvg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    document.body.appendChild(lgSvg);
  }
  const filt = (id, fw, fh, radius, bevel, scale) =>
    '<filter id="' + id + '" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">' +
    '<feImage href="' + lgDisplacementUrl(fw, fh, radius, bevel) + '" x="0" y="0" width="' + fw + '" height="' + fh + '" preserveAspectRatio="none" result="map"/>' +
    '<feDisplacementMap in="SourceGraphic" in2="map" scale="' + scale + '" xChannelSelector="R" yChannelSelector="G"/></filter>';
  lgSvg.innerHTML = filt('lg-nav-filter', w, h, h / 2, Math.round(h * 0.22), 26) +
    (sw ? filt('lg-search-filter', sw, sw, sw / 2, Math.round(sw * 0.24), 20) : '');
  nav.classList.add('lg-refract');
  if (search) search.classList.add('lg-refract');
}
/* Parallax header collapse (transform-only, rAF-throttled) */
let parallaxBound = false;
function initParallax() {
  if (REDUCED_MOTION || parallaxBound) return;
  parallaxBound = true;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const hero = $('.hero');
      if (!hero) return;
      const y = window.scrollY;
      const h = hero.offsetHeight || 1;
      if (y > h + 80) return;
      const p = Math.min(1, y / h);
      const art = $('.hero-art', hero), text = $('.hero-text', hero);
      const hacker = $('.hacker-img', hero), term = $('.terminal-panel', hero);
      if (hacker) hacker.style.transform = 'translateY(' + (y * 0.16).toFixed(1) + 'px) scale(' + (1 + p * 0.06).toFixed(3) + ')';
      if (term) term.style.transform = 'translateY(' + (-y * 0.05).toFixed(1) + 'px)';
      if (art) art.style.transform = 'translateY(' + (y * 0.22).toFixed(1) + 'px) scale(' + (1 - p * 0.05).toFixed(3) + ')';
      if (text) { text.style.transform = 'translateY(' + (y * 0.1).toFixed(1) + 'px)'; text.style.opacity = String(1 - p * 0.35); }
    });
  }, { passive: true });
}

/* Scroll-based trending experience: reveal, counters, progress.
   Transform/opacity only; content visible if this never runs. */
let revealObserver = null;
let progressBound = false;
function initScrollExperience() {
  const bar = $('#scroll-progress');
  if (bar && !progressBound) {
    progressBound = true;
    let ticking = false;
    const update = () => {
      ticking = false;
      const el = $('#scroll-progress');
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }
  if (revealObserver) { revealObserver.disconnect(); revealObserver = null; }
  /* v35: no reveal/fade at all (Human NOT PASS v34). Content is fully
     opaque and still from the first frame; only the page scrolls,
     sharp at every moment like the reference. */
  document.body.classList.remove('reveal-on');
  $$('[data-reveal], [data-count]').forEach((el) => {
    el.classList.add('in');
    if (el.hasAttribute('data-count')) el.textContent = el.getAttribute('data-count');
  });
}
/* v61 story-type shared-element morph: tapping any app
   (carousel, Flash Sale, grid, search) lifts its icon and
   flies it into the detail hero while the page opens under
   a soft veil — like a story opening. Back flies it home
   to the visible card. Reduced motion: plain navigation. */
let pendingFlip = null;
let storyOpening = false;
function captureFlip(mediaEl, productId) {
  if (REDUCED_MOTION || !mediaEl) { pendingFlip = null; return; }
  const r = mediaEl.getBoundingClientRect();
  if (!r.width) { pendingFlip = null; return; }
  pendingFlip = { id: productId, rect: { left: r.left, top: r.top, width: r.width, height: r.height }, html: mediaEl.innerHTML };
}
function openProduct(productId, mediaEl) {
  if (storyOpening) return;
  storyOpening = true;
  setTimeout(() => { storyOpening = false; }, 640);
  playSfx('select');
  captureFlip(mediaEl, productId);
  location.hash = '#/product/' + productId;
}
function findFlipTarget(id) {
  const detail = $('.detail-hero-icon');
  if (detail) return detail;
  /* back home: fly to the most visible copy of the app —
     carousel card first (top of page), then any grid card */
  const candidates = [
    ...$$('.hero-cylinder-card[data-product-id="' + id + '"] .hero-cylinder-logo'),
    ...$$('[data-card-id="' + id + '"] .app-icon'),
  ];
  let best = null, bestScore = -1;
  candidates.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > innerHeight ||
        r.right < 0 || r.left > innerWidth) return;
    const card = el.closest('.hero-cylinder-card');
    const score = card ? parseFloat(card.style.opacity || '1') : 0.9;
    if (score > bestScore) { bestScore = score; best = el; }
  });
  return best;
}
function runFlip() {
  if (!pendingFlip) return;
  const flip = pendingFlip; pendingFlip = null;
  const target = findFlipTarget(flip.id);
  if (!target) return;
  const end = target.getBoundingClientRect();
  if (!end.width) return;
  const veil = document.createElement('div');
  veil.className = 'story-veil';
  document.body.appendChild(veil);
  const clone = document.createElement('div');
  clone.className = 'flip-clone story-clone';
  clone.innerHTML = flip.html;
  clone.style.left = end.left + 'px'; clone.style.top = end.top + 'px';
  clone.style.width = end.width + 'px'; clone.style.height = end.height + 'px';
  clone.style.borderRadius = getComputedStyle(target).borderRadius;
  document.body.appendChild(clone);
  target.classList.add('flip-target-hidden');
  const dx = flip.rect.left - end.left, dy = flip.rect.top - end.top;
  const sx = flip.rect.width / end.width, sy = flip.rect.height / end.height;
  /* v72 (Jan): the icon used to fly diagonally over the app
     name, then rise into place. Now the path is staged and
     smooth: opening, it rises to the hero row first (above
     where the name will be) and only then glides sideways
     into its slot while growing; closing, it slides to the
     destination column first and descends straight into the
     slot. The veil stays near-opaque until the icon is clear
     of the text zone, and the detail text rises in only
     after the icon has settled above it — the icon never
     crosses a visible name. */
  const opening = target.classList.contains('detail-hero-icon');
  const duration = opening ? 540 : 500;
  const smoother = (t) => {
    t = Math.min(1, Math.max(0, t));
    return t * t * t * (t * (t * 6 - 15) + 10);
  };
  const frames = [];
  const STEPS = 28;
  for (let i = 0; i <= STEPS; i++) {
    const p = i / STEPS;
    let xp, yp;
    if (opening) {
      yp = smoother(p * 1.45);            /* rise first */
      xp = smoother((p - 0.05) / 0.95);   /* then glide in */
    } else {
      xp = smoother(p * 1.35);            /* slide over first */
      yp = smoother((p - 0.18) / 0.82);   /* then descend */
    }
    const sp = smoother(p);
    const sh = opening ? sp : 1 - sp;
    frames.push({
      transform: 'translate(' + (dx * (1 - xp)).toFixed(2) + 'px,' +
        (dy * (1 - yp)).toFixed(2) + 'px) scale(' +
        (sx + (1 - sx) * sp).toFixed(4) + ',' +
        (sy + (1 - sy) * sp).toFixed(4) + ')',
      boxShadow: '0 ' + (10 + 14 * sh).toFixed(1) + 'px ' +
        (24 + 30 * sh).toFixed(1) + 'px rgba(20,20,20,' +
        (0.16 + 0.12 * sh).toFixed(3) + ')',
      opacity: 1, offset: p,
    });
  }
  const anim = clone.animate(frames,
    { duration, easing: 'linear', fill: 'both' });
  /* veil holds until the icon is in its slot row/column,
     then the page reveals around it — text never shows
     under the flying icon, opening or back */
  veil.animate(opening ? [
    { opacity: 0.97, offset: 0 },
    { opacity: 0.95, offset: 0.45 },
    { opacity: 0.5, offset: 0.78 },
    { opacity: 0, offset: 1 },
  ] : [
    { opacity: 0.97, offset: 0 },
    { opacity: 0.96, offset: 0.55 },
    { opacity: 0.5, offset: 0.85 },
    { opacity: 0, offset: 1 },
  ], { duration, easing: 'linear', fill: 'both' });
  let finished = false;
  const done = () => {
    if (finished) return;
    finished = true;
    target.classList.remove('flip-target-hidden');
    clone.remove(); veil.remove();
  };
  anim.onfinish = done;
  setTimeout(done, duration + 340); /* never leave a stuck clone */
}
function toggleWish(id, btn) {
  const idx = state.wishlist.indexOf(id);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    saveLocal('ds_wishlist', state.wishlist);
    render();
    undoToast('Removed from wishlist', () => {
      state.wishlist.splice(Math.min(idx, state.wishlist.length), 0, id);
      saveLocal('ds_wishlist', state.wishlist);
      render();
    });
  } else {
    state.wishlist.push(id);
    saveLocal('ds_wishlist', state.wishlist);
    toast('Saved to wishlist');
    if (btn && !REDUCED_MOTION) {
      btn.classList.add('on', 'heart-burst');
      for (let i = 0; i < 6; i++) {
        const dot = document.createElement('span');
        dot.className = 'burst-dot';
        dot.style.setProperty('--a', (i * 60) + 'deg');
        btn.appendChild(dot);
      }
      setTimeout(render, 420);
    } else render();
  }
}
/* Accordion reveal */
function accordionHtml(title, inner, open) {
  return '<div class="accordion' + (open ? ' open' : '') + '">' +
    '<button class="accordion-head" aria-expanded="' + (open ? 'true' : 'false') + '">' + esc(title) +
    '<span class="accordion-chev">' + icon('chevron-left', 19) + '</span></button>' +
    '<div class="accordion-body"><div class="accordion-inner">' + inner + '</div></div></div>';
}
function bindAccordions(root) {
  $$('.accordion-head', root || document).forEach((head) => head.onclick = () => {
    const box = head.parentElement;
    const open = box.classList.toggle('open');
    head.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}
let lastPointerAt = null;
document.addEventListener('pointerdown', (e) => {
  lastPointerAt = { x: e.clientX, y: e.clientY };
}, { passive: true });
function openModal(html) {
  /* origin-aware: the sheet grows from the tapped button */
  const ox = lastPointerAt ? lastPointerAt.x : innerWidth / 2;
  const oy = lastPointerAt ? lastPointerAt.y : innerHeight / 2;
  $('#modal-root').innerHTML = '<div class="modal-scrim" data-close-modal>' +
    '<div class="modal modal-origin" role="dialog" style="--ox:' + ox +
    'px;--oy:' + oy + 'px">' + html + '</div></div>';
  $('.modal-scrim').addEventListener('click', (e) => { if (e.target.classList.contains('modal-scrim')) closeModal(); });
}
function closeModal() { $('#modal-root').innerHTML = ''; }
function confirmModal(title, text, confirmLabel, onConfirm) {
  openModal('<h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' +
    '<div style="display:flex;gap:10px;margin-top:18px"><button class="btn btn-ghost" style="flex:1" id="cm-cancel">Cancel</button>' +
    '<button class="btn btn-primary" style="flex:1" id="cm-ok">' + esc(confirmLabel) + '</button></div>');
  $('#cm-cancel').onclick = closeModal;
  $('#cm-ok').onclick = () => { closeModal(); onConfirm(); };
}


/* ---------- animated background effects (20, brand colours) ---------- */
const BG_EFFECTS = [
  ['none', 'None'], ['conic-spin', 'Conic Spin'], ['lava-lamp', 'Lava Lamp'],
  ['starfield-warp', 'Starfield Warp'], ['retro-grid', 'Retro Grid'],
  ['dot-matrix', 'Dot Matrix Pulse'], ['code-rain', 'Flowing Lines'],
  ['diagonal-stripes', 'Diagonal Stripes'], ['radial-pulse', 'Radial Pulse'],
  ['hue-mesh', 'Hue Shift Mesh'], ['light-rays', 'Light Rays'],
  ['bokeh-float', 'Bokeh Float'], ['glow-border', 'Glow Border'],
  ['plasma', 'Plasma'], ['constellation', 'Constellation'],
  ['halftone-wave', 'Halftone Wave'], ['fluted-glass', 'Fluted Glass'],
  ['code-rain', 'Code Rain'], ['sunset-stripes', 'Sunset Stripes'],
  ['topographic', 'Topographic Lines'], ['floating-shapes', 'Floating Shapes'],
];
const BG_CANVAS = { 'starfield-warp': 1, 'constellation': 1, 'code-rain': 1 };
function currentBgEffect() {
  const v = (state.settings && state.settings.bgEffect) || 'code-rain';
  return BG_EFFECTS.some(([k]) => k === v) ? v : 'code-rain';
}
function bgLayerHtml(effect) {
  const fx = effect || currentBgEffect();
  if (fx === 'none') return '';
  return '<div class="bg-layer bg-' + fx + '" data-bg-fx="' + fx + '" aria-hidden="true">' +
    (BG_CANVAS[fx] ? '<canvas></canvas>' : '') + '</div>';
}
let bgObserver = null;
function initBgLayers() {
  const layers = $$('.bg-layer[data-bg-fx]');
  if (!layers.length) return;
  if (bgObserver) bgObserver.disconnect();
  if ('IntersectionObserver' in window) {
    bgObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => en.target.classList.toggle('bg-paused', !en.isIntersecting));
    }, { threshold: 0.02 });
    layers.forEach((l) => bgObserver.observe(l));
  }
  layers.forEach((layer) => {
    const fx = layer.getAttribute('data-bg-fx');
    const canvas = $('canvas', layer);
    if (canvas && BG_CANVAS[fx]) runBgCanvas(canvas, layer, fx);
  });
}
function runBgCanvas(canvas, layer, fx) {
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
  const W = () => layer.clientWidth || 360, H = () => layer.clientHeight || 200;
  canvas.width = W() * dpr; canvas.height = H() * dpr;
  ctx.scale(dpr, dpr);
  const mobile = W() < 560;
  let raf = null, t = 0;
  let stars = [], nodes = [], drops = [];
  if (fx === 'starfield-warp') {
    const n = mobile ? 64 : 110;
    stars = Array.from({ length: n }, () => ({ x: (Math.random() - .5) * 2, y: (Math.random() - .5) * 2, z: Math.random() }));
  } else if (fx === 'constellation') {
    const n = mobile ? 26 : 42;
    nodes = Array.from({ length: n }, () => ({ x: Math.random() * W(), y: Math.random() * H(), vx: (Math.random() - .5) * .32, vy: (Math.random() - .5) * .32 }));
  } else if (fx === 'code-rain') {
    const cols = Math.min(mobile ? 22 : 38, Math.floor(W() / 17));
    drops = Array.from({ length: cols }, (_, i) => ({ x: i * 17 + 6, y: Math.random() * H(), s: 1.1 + Math.random() * 2.1 }));
  }
  const glyphs = '01<>/{}=+*';
  function frame() {
    if (!document.body.contains(canvas)) return;
    raf = requestAnimationFrame(frame);
    if (document.hidden || layer.classList.contains('bg-paused')) return;
    t++;
    const w = W(), h = H();
    ctx.clearRect(0, 0, w, h);
    if (fx === 'starfield-warp') {
      const cx = w * .74, cy = h * .42;
      for (const s of stars) {
        s.z -= REDUCED_MOTION ? 0 : 0.006;
        if (s.z <= 0.02) { s.z = 1; s.x = (Math.random() - .5) * 2; s.y = (Math.random() - .5) * 2; }
        const px = cx + (s.x / s.z) * w * .34, py = cy + (s.y / s.z) * h * .5;
        const r = Math.max(.5, (1 - s.z) * 2.3);
        ctx.fillStyle = 'rgba(191,227,255,' + (0.25 + (1 - s.z) * .7).toFixed(2) + ')';
        ctx.beginPath(); ctx.arc(px, py, r, 0, 6.29); ctx.fill();
      }
    } else if (fx === 'constellation') {
      for (const p of nodes) {
        if (!REDUCED_MOTION) { p.x += p.vx; p.y += p.vy; }
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y, d = dx * dx + dy * dy;
        if (d < 8100) { ctx.strokeStyle = 'rgba(57,255,20,' + (0.34 * (1 - d / 8100)).toFixed(2) + ')'; ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke(); }
      }
      ctx.fillStyle = 'rgba(191,227,255,.9)';
      for (const p of nodes) { ctx.beginPath(); ctx.arc(p.x, p.y, 1.7, 0, 6.29); ctx.fill(); }
    } else if (fx === 'code-rain') {
      ctx.font = '700 13px "JetBrains Mono", monospace';
      for (const d of drops) {
        for (let k = 0; k < 6; k++) {
          ctx.fillStyle = 'rgba(57,255,20,' + (0.62 - k * 0.1).toFixed(2) + ')';
          ctx.fillText(glyphs[(t + k * 3 + Math.floor(d.x)) % glyphs.length], d.x, d.y - k * 16);
        }
        if (!REDUCED_MOTION) { d.y += d.s; if (d.y - 96 > h) { d.y = -10; d.s = 1.1 + Math.random() * 2.1; } }
      }
    }
    if (REDUCED_MOTION && raf) { cancelAnimationFrame(raf); raf = null; }
  }
  frame();
}
document.addEventListener('visibilitychange', () => {
  document.documentElement.classList.toggle('tab-hidden', document.hidden);
});

/* ---------- chrome: header / drawer / bottom nav ---------- */
function logoHtml() {
  const s = state.settings || {};
  const name = String(s.storeName || 'App Store.').replace(/\.+\s*$/, '');
  return '<a class="logo" href="#/" aria-label="' + esc(name) + '">' +
    '<span class="logo-name">' + esc(name) + '<span class="logo-dot">.</span></span></a>';
}

function cartBtnHtml(extraClass) {
  const n = state.cart.length;
  return '<a class="top-avatar top-cart' + (extraClass ? ' ' + extraClass : '') +
    '" href="#/cart" aria-label="Cart' +
    (n ? ', ' + n + (n === 1 ? ' app' : ' apps') : '') + '">' + icon('cart', 22) +
    (n ? '<span class="top-cart-badge">' + n + '</span>' : '') + '</a>';
}
function profileBtnHtml() {
  return '<a class="top-avatar" href="#/account" aria-label="Account">' + icon('user', 22) + '</a>';
}
/* v63 (Jan): round back button at the top of every
   subpage (search/products, category, detail, cart,
   checkout, account, orders...), never on home. It goes
   to the previous in-app page (history back); a direct
   landing with nowhere to go back to falls back home.
   Detail back keeps the story fly-home: hashchange still
   captures the flip before render. */
let routeStack = [location.hash || '#/'];
function noteRoute() {
  const h = location.hash || '#/';
  if (routeStack[routeStack.length - 1] === h) return;
  if (routeStack.length > 1 && routeStack[routeStack.length - 2] === h) routeStack.pop();
  else routeStack.push(h);
}
function goBack() {
  if (routeStack.length > 1) history.back();
  else location.hash = '#/';
}
function backBtnHtml(label) {
  return '<button type="button" class="icon-btn circle-btn back-btn" data-back aria-label="' +
    (label || 'Back') + '">' + icon('chevron-left', 22) + '</button>';
}
function headerHtml(backHref, opts) {
  const o = opts || {};
  return '<header class="header' + (o.home ? ' header-home' : '') + '"><div class="header-in">' +
    (o.home ? '' : backBtnHtml()) +
    logoHtml() + (o.home ? '<span class="brand-pill">Premium apps</span>' : '') +
    '<div class="header-spacer"></div>' +
    (state.admin ? '<a class="admin-pill" href="#/admin">' + icon('shield', 16) + 'Admin</a>' : '') +
    (o.share
      ? '<button class="icon-btn circle-btn" id="detail-share" aria-label="Share app">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4m0 0L8.5 7.5M12 4l3.5 3.5"/><path d="M5 13v6a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6"/></svg></button>' +
        cartBtnHtml('detail-cart')
      : cartBtnHtml() + profileBtnHtml()) +
    '</div></header>';
}
/* v40+v42 (Jan): bottom bar loads as ONLY the round Search
   button floating in the centre — no white pill/bar behind it.
   It never opens on a timer — the first real scroll widens it
   slowly (~1.2s, soft ease, icons/labels fading in from the
   centre out) into the full Home/Category/Search/Cart/Account
   bar, and once open it stays open (scrolling back up never
   re-collapses it). Tapping Search also opens it so nobody is
   trapped. Reduced motion: opens at once on scroll, no
   animation. JS failure: noscript nav shows all five. */
/* v50 (Human NOT PASS v49): once the page scrolls, the header
   gets a solid background (CSS body.header-scrolled) so card
   text/prices never show through or tangle with "App Store.".
   At the very top it stays transparent over the hero waves. */
let headerScrollBound = false;
function initHeaderScrolled() {
  const apply = () =>
    document.body.classList.toggle('header-scrolled', (window.scrollY || 0) > 24);
  apply();
  if (headerScrollBound) return;
  headerScrollBound = true;
  window.addEventListener('scroll', apply, { passive: true });
}
let bottomNavExpanded = false;
let navPillFrom = null; /* v48: active-pill slide across renders */
let bottomNavScrollBound = false;
function expandBottomNav() {
  if (bottomNavExpanded) return;
  bottomNavExpanded = true;
  const nav = $('.bottom-nav');
  if (nav) {
    nav.classList.remove('nav-search-only'); nav.classList.add('nav-expanded');
    /* v48: re-place the active pill once the bar has widened */
    setTimeout(initGliders, REDUCED_MOTION ? 0 : 1250);
  }
}
function initBottomNavExpand() {
  if (bottomNavScrollBound) return;
  bottomNavScrollBound = true;
  const startY = window.scrollY || 0;
  window.addEventListener('scroll', () => {
    if (!bottomNavExpanded && Math.abs((window.scrollY || 0) - startY) > 4) expandBottomNav();
  }, { passive: true });
}
function bottomNavHtml(active) {
  /* v60 (Jan): bottom bar is ONLY the round Search button —
     Home/Category/Cart/Account deleted. Search always floats,
     never expands; tap opens the search page. Cart/account
     stay reachable from the header icons. */
  return '<nav class="bottom-nav nav-search-only nav-search-forever' +
    '" aria-label="Search"><div class="bottom-nav-in">' +
    '<a class="nav-item nav-item-search' + (active === 'search' ? ' active' : '') + '" href="#/products?focus=search" aria-label="Search">' +
      '<span class="nav-search">' + icon('search', 26) + '</span><span class="nav-label">Search</span></a>' +
    '</div></nav>';
}
function footerHtml() {
  const s = state.settings || {};
  const wa = (s.supportWhatsApp || '').replace(/\D/g, '');
  const name = esc(s.storeName || 'App Store.');
  return '<footer class="footer light-footer"><div class="footer-in">' +
    '<div class="footer-brand">' + logoHtml() +
    '<p>Choose your premium app. Drive access opens after payment confirmation.</p></div>' +
    '<nav class="footer-links" aria-label="Store">' +
    '<a href="#/products">All Apps</a><a href="#/orders">My Orders</a>' +
    '<a href="#/downloads">My Downloads</a><a href="#/wishlist">Saved Apps</a></nav>' +
    '<nav class="footer-links" aria-label="Help">' +
    '<a href="#/support">Support</a><a href="#/account">Account</a>' +
    (wa ? '<a target="_blank" rel="noopener" href="https://wa.me/' + wa + '">WhatsApp Support</a>' : '') +
    '</nav></div>' +
    '<div class="footer-base">© ' + new Date().getFullYear() + ' ' + name +
    ' · Pay with bKash, Nagad or Rocket</div>' +
    '<div class="footer-watermark" aria-hidden="true">' + name + '</div></footer>';
}
function addRipple(el, e) {
  if (!el || REDUCED_MOTION) return;
  const r = el.getBoundingClientRect();
  const d = Math.max(r.width, r.height) * 1.6;
  const rip = document.createElement('span');
  rip.className = 'btn-ripple';
  rip.style.width = rip.style.height = d + 'px';
  rip.style.left = ((e && e.clientX ? e.clientX - r.left : r.width / 2) - d / 2) + 'px';
  rip.style.top = ((e && e.clientY ? e.clientY - r.top : r.height / 2) - d / 2) + 'px';
  el.appendChild(rip);
  setTimeout(() => rip.remove(), 520);
}
function bindMicroInteractions(root) {
  $$('.chip, .tab, .page-btn, .pay-option, .small-btn, .range-toggle button',
    root || document).forEach((el) => {
    if (el.dataset.microBound) return; el.dataset.microBound = '1';
    el.addEventListener('pointerdown', (e) => addRipple(el, e));
    el.addEventListener('click', () => noteTabDirection(el));
  });
  $$('[data-admin-view]', root || document).forEach((el) => {
    if (el.dataset.dirBound) return; el.dataset.dirBound = '1';
    el.addEventListener('click', () => noteTabDirection(el));
  });
  const searchBtn = $('.bottom-nav .nav-item-search', root || document);
  if (searchBtn && !searchBtn.dataset.jellyBound) {
    searchBtn.dataset.jellyBound = '1';
    searchBtn.addEventListener('pointerdown', () => {
      if (REDUCED_MOTION) return;
      const disc = $('.nav-search', searchBtn);
      if (!disc) return;
      disc.classList.remove('nav-jelly','echo-ring'); void disc.offsetWidth;
      disc.classList.add('nav-jelly','echo-ring');
      setTimeout(() => disc.classList.remove('nav-jelly','echo-ring'), 620);
    });
  }
}
function bindChrome() {
  bindMicroInteractions(document);
  initHeaderScrolled();
  $$('.bottom-nav .nav-item').forEach((a) => a.addEventListener('click', () => {
    const target = a.getAttribute('href');
    if (target && location.hash === target) window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }));
}
function pageShell(active, inner, backHref) {
  return headerHtml(backHref) + '<main class="wrap">' + inner + footerHtml() + '</main>' + bottomNavHtml(active);
}

/* ---------- product cards ---------- */
function cardHtml(p, idx, variant) {
  const v = variant || 'grid';
  const pct = discountPct(p);
  const cat = categoryById(p.categoryId);
  /* v66 (Jan): app lists are Play Store-style vertical rows —
     small icon left, name + category middle, price right.
     No more two big cards side by side. */
  if (v === 'grid') {
    return '<article class="app-tile app-card app-row' + (p.stock ? '' : ' is-out') + '" style="--i:' + Math.min(idx || 0, 8) + '" data-card-id="' + p.id + '">' +
      '<a class="app-icon-link app-row-link" href="#/product/' + p.id + '" aria-label="' + esc(displayName(p)) + '">' +
      '<span class="app-icon-wrap"><span class="app-icon">' + appIconArt(p) + '</span></span>' +
      '<span class="app-row-main">' +
      '<span class="app-name">' + esc(displayName(p)) + '</span>' +
      '<span class="app-cat">' + (cat ? esc(chipLabel(cat.name)) + ' · ' : '') +
      (p.stock ? '<span class="app-stock">In Stock</span>' : '<span class="app-out-label">Out of Stock</span>') +
      '</span></span>' +
      '<span class="app-row-price"><span class="app-price">' + taka(p.price) + '<small class="per-year">/year</small></span>' +
      (p.oldPrice > p.price
        ? '<span class="app-row-old"><span class="old-price">' + taka(p.oldPrice) + '</span>' +
          (pct ? '<span class="app-off">-' + pct + '%</span>' : '') + '</span>'
        : '') +
      '</span></a></article>';
  }
  return '<article class="app-tile app-card app-tile-' + v + (p.stock ? '' : ' is-out') + '" style="--i:' + Math.min(idx || 0, 8) + '" data-card-id="' + p.id + '">' +
    '<a class="app-icon-link" href="#/product/' + p.id + '" aria-label="' + esc(displayName(p)) + '">' +
    '<span class="app-card-top"><span class="app-icon-wrap">' +
    '<span class="app-icon">' + appIconArt(p) + '</span>' +
    '</span></span>' +
    '<span class="app-name">' + esc(displayName(p)) + '</span>' +
    (cat ? '<span class="app-cat">' + esc(chipLabel(cat.name)) + '</span>' : '') +
    '<span class="app-price-row"><span class="app-price">' + taka(p.price) + '<small class="per-year">/year</small></span>' +
    (p.oldPrice > p.price ? '<span class="old-price">' + taka(p.oldPrice) + '</span>' : '') +
    (pct ? '<span class="app-off">-' + pct + '%</span>' : '') + '</span>' +
    (p.stock
      ? (v === 'featured' ? '<span class="app-view">View ' + icon('arrow-right', 15) + '</span>' : '<span class="app-stock">In Stock</span>')
      : '<span class="app-out-label">Out of Stock</span>') +
    '</a></article>';
}
function bindCards(root) {
  $$('[data-add-cart]', root).forEach((b) => b.onclick = (e) => {
    e.preventDefault();
    const id = b.getAttribute('data-add-cart');
    if (state.cart.some((x) => x.id === id)) { location.hash = '#/cart'; return; }
    addToCart(id, 'year');
    playSfx('cart'); flyCartPlus(b);
    const done = morphButton(b);
    setTimeout(() => { done(true); toast('Added to cart'); }, REDUCED_MOTION ? 0 : 260);
    setTimeout(render, REDUCED_MOTION ? 60 : 760);
  });
  $$('.app-tile', root).forEach((tile) => {
    const link = $('.app-icon-link', tile);
    const iconEl = $('.app-icon', tile);
    const id = tile.getAttribute('data-card-id');
    if (!link) return;
    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      openProduct(id, iconEl); /* story morph into detail */
    });
  });
}

/* Bangla / Banglish / English search synonyms */
const SEARCH_SYNONYMS = [
  ['editing','edit','video','এডিট','এডিটিং','ভিডিও'],
  ['streaming','movie','film','series','মুভি','সিনেমা'],
  ['vpn','ভিপিএন','proxy','প্রক্সি'],
  ['ai','এআই','chat','চ্যাট'],
  ['premium','প্রিমিয়াম','pro','প্রো','plus','প্লাস'],
  ['bundle','বান্ডল','pack','প্যাক','combo','কম্বো'],
  ['music','song','গান','audio','অডিও'],
  ['design','ডিজাইন','photo','ছবি','poster','পোস্টার'],
  ['app','apps','অ্যাপ','অ্যাপস','application'],
];
function productMatches(p, query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return true;
  const cat = categoryById(p.categoryId);
  const brandBn = { capcut: 'ক্যাপকাট', netflix: 'নেটফ্লিক্স', chatgpt: 'চ্যাটজিপিটি',
    vpn: 'ভিপিএন নর্ডভিপিএন', spotify: 'স্পটিফাই', canva: 'ক্যানভা', youtube: 'ইউটিউব' };
  const hay = [p.name, p.details, p.art, brandBn[p.art] || '', cat && cat.name, ...(p.includes || [])]
    .join(' ').toLowerCase();
  const words = q.split(/\s+/);
  const terms = new Set([q, ...words]);
  for (const group of SEARCH_SYNONYMS) {
    if (group.some((w) => words.includes(w))) group.forEach((w) => terms.add(w));
  }
  return [...terms].some((t) => t && hay.includes(t));
}
function sortProducts(list, sort) {
  const arr = [...list];
  if (sort === 'discount') arr.sort((a, b) => discountPct(b) - discountPct(a));
  else if (sort === 'price-low') arr.sort((a, b) => a.price - b.price);
  else if (sort === 'price-high') arr.sort((a, b) => b.price - a.price);
  else if (sort === 'newest') arr.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  return arr;
}
function sortSelectHtml(id, value) {
  const opts = [
    ['discount', 'Biggest Discount'], ['newest', 'Newest First'],
    ['price-low', 'Price: Low to High'], ['price-high', 'Price: High to Low'],
  ];
  return '<span class="sort-pill"><select id="' + id + '" aria-label="Sort apps">' +
    opts.map(([v, l]) => '<option value="' + v + '"' + (v === value ? ' selected' : '') + '>' + l + '</option>').join('') +
    '</select></span>';
}

/* ---------- home: luxury landing + shop ---------- */
function sectionHeadHtml(title, rightHtml) {
  return '<div class="lux-head"><h2>' + esc(title) + '</h2>' + (rightHtml || '') + '</div>';
}
function seeAllHtml(href) {
  return '<a class="view-all" href="' + (href || '#/products') + '">See All ' +
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></a>';
}
function toolbarHtml(prefix, query, catId, stockOnly, sort, resultCount) {
  return '<div class="shop-toolbar">' +
    '<div class="search-bar"><span class="search-ic">' + icon('search', 19) + '</span>' +
    '<input id="' + prefix + '-search-input" type="search" placeholder="Search apps" value="' +
    esc(query || '') + '" aria-label="Search apps">' +
    '<span class="live-search-chip' + (query ? ' show' : '') + '" id="' + prefix +
    '-live-chip" aria-hidden="true"><span class="live-dot"></span>' +
    (query && resultCount != null ? resultCount + ' found' : 'Live') +
    '</span></div>' +
    '<div class="chips-wrap"><div class="chips" id="' + prefix + '-chips">' +
    '<button class="chip' + (catId === 'all' ? ' active' : '') + '" data-' + prefix + '-chip="all">All</button>' +
    state.categories.map((c) => '<button class="chip' + (catId === c.id ? ' active' : '') +
      '" data-' + prefix + '-chip="' + c.id + '">' + esc(chipLabel(c.name)) + '</button>').join('') +
    '</div><span class="chips-fade" aria-hidden="true"></span></div>' +
    '<div class="toolbar-row">' +
    '<button type="button" class="stock-toggle' + (stockOnly ? ' on' : '') + '" id="' + prefix +
    '-stock-toggle" aria-pressed="' + !!stockOnly + '"><span class="switch-mini"></span>In Stock</button>' +
    sortSelectHtml(prefix + '-sort', sort || 'discount') +
    '</div></div>';
}
function homeShopList() {
  const q = (state.homeQuery || '').toLowerCase();
  const catId = state.homeCat || 'all';
  let list = state.products.filter((p) =>
    (!state.homeStockOnly || p.stock) &&
    (catId === 'all' || p.categoryId === catId) && productMatches(p, q));
  return sortProducts(list, state.homeSort || 'discount');
}
function lightHeroHtml(flash, featured) {
  /* v58: every app rides the carousel — admin-added apps join
     automatically, no code change. Featured first, then the
     rest; ring repeats only to fill 16 slots when fewer apps. */
  const seen = new Set();
  const pool = [...featured, ...state.products]
    .filter((p) => !seen.has(p.id) && seen.add(p.id));
  const slotCount = Math.max(16, pool.length);
  const slots = pool.length
    ? Array.from({ length: slotCount }, (_, i) => pool[i % pool.length]) : [];
  return '<section class="light-hero">' +
    '<div class="hero-grid"><div class="hero-copy">' +
    '<p class="hero-kicker">Premium apps</p>' +
    '<h1 class="unlock-word" id="unlock-word" aria-label="UNLOCK">' +
    '<span class="unlock-u" aria-hidden="true">' +
    '<span class="padlock-u"><svg class="padlock-svg" viewBox="0 0 78 72" aria-hidden="true" focusable="false">' +
    '<defs>' +
    '<linearGradient id="pad51-metal" x1="0" y1="0" x2="1" y2="0">' +
    '<stop offset="0" stop-color="#2e343a"/><stop offset=".28" stop-color="#141619"/>' +
    '<stop offset=".55" stop-color="#20242a"/><stop offset=".8" stop-color="#0c0e10"/>' +
    '<stop offset="1" stop-color="#191d21"/></linearGradient>' +
    '<linearGradient id="pad51-body-g" x1="0" y1="0" x2=".7" y2="1">' +
    '<stop offset="0" stop-color="#454c54"/><stop offset=".35" stop-color="#1b1f24"/>' +
    '<stop offset=".72" stop-color="#0a0c0e"/><stop offset="1" stop-color="#23282e"/></linearGradient>' +
    '<linearGradient id="pad51-key-g" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#5ee88f"/><stop offset="1" stop-color="#12a150"/></linearGradient>' +
    '</defs>' +
    '<g class="pad51-shackle">' +
    '<path class="pad51-edge" d="M10 0 V38 A29 26 0 0 0 68 38 V0"/>' +
    '<path class="pad51-metal-path" d="M10 0 V38 A29 26 0 0 0 68 38 V0"/>' +
    '<path class="pad51-sheen" d="M10 0 V38 A29 26 0 0 0 68 38 V0"/>' +
    '</g>' +
    '<g class="pad51-body">' +
    '<rect x="-3" y="50" width="84" height="62" rx="14"/>' +
    '<ellipse class="pad51-gloss" cx="26" cy="63" rx="24" ry="10"/>' +
    '<circle class="pad51-key" cx="39" cy="76" r="8"/>' +
    '<path class="pad51-key" d="M33.5 82 h11 l2.5 17 h-16 z"/>' +
    '</g></svg></span></span>' +
    '<span class="unlock-nlock" aria-hidden="true">NLOCK</span>' +
    '<svg class="unlock-underline" viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true"><path d="M2 10 C30 4 70 4 98 9" pathLength="100"/></svg></h1>' +
    '<p class="hero-sub-bn hero-reveal-2">Only for Android device</p>' +
    '</div>' +
    '<div class="hero-carousel" id="hero-carousel">' +
      '<div class="hero-cylinder-scene" id="hero-cylinder-scene" role="group" ' +
        'aria-label="Premium apps carousel. Drag to turn.">' +
        '<div class="hero-cylinder-ring" id="hero-cylinder-ring">' +
        slots.map((p, i) =>
          '<a class="hero-cylinder-card" data-slot="' + i + '" data-product-id="' + p.id + '" href="#/product/' + p.id + '" ' +
            'aria-label="' + esc(displayName(p)) + '">' +
            '<span class="hero-cylinder-logo">' + appIconArt(p) + '</span>' +
            '<span class="hero-cylinder-name">' + esc(displayName(p)) + '</span>' +
          '</a>').join('') +
        '</div></div>' +
    '</div></div>' +
    '<div class="see-more-apps hero-reveal-3">' +
    '<a class="btn btn-main btn-press" href="#/products">' +
    '<span>See More Apps</span>' +
    '<span class="btn-arrow-ic">' + icon('arrow-right', 18) + '</span></a></div>' +
    '</section>';
}

function categoryIcon(name) {
  const n = String(name || '').toLowerCase();
  if (/photo/.test(n)) return 'image';
  if (/edit|design|video/.test(n)) return 'pen-tool';
  if (/util|tool|office/.test(n)) return 'settings';
  if (/stream|movie|music|play|drama|short/.test(n)) return 'play';
  if (/vpn|shield|secur/.test(n)) return 'shield';
  if (/ai|smart|bot/.test(n)) return 'zap';
  if (/bundle|pack|gift/.test(n)) return 'gift';
  if (/premium|crown|pro/.test(n)) return 'crown';
  return 'grid';
}
function homeCategoriesHtml() {
  if (!state.categories.length) return '';
  /* word-roll (Jan's approved style): category names roll
     vertically, active sharp with a green dot, neighbours
     blurred grey. Reduced motion shows the first name. */
  const names = state.categories.map((c) => chipLabel(c.name));
  const roll = names.length > 1 && !REDUCED_MOTION
    ? '<span class="word-roll" aria-hidden="true"><span class="word-roll-track">' +
      names.concat(names[0]).map((n) =>
        '<span class="word-roll-word"><span class="word-roll-dot"></span>' +
        esc(n) + '</span>').join('') + '</span></span>'
    : '<span class="word-roll-static">' + esc(names[0] || '') + '</span>';
  return '<section class="section light-section" id="home-categories" data-reveal>' +
    '<div class="lux-head"><h2>Categories</h2><p class="section-sub">Choose the type you need · ' +
    roll + '</p></div>' +
    '<div class="home-cat-grid">' +
    state.categories.map((c) => {
      const count = state.products.filter((p) => p.categoryId === c.id).length;
      return '<a class="home-cat-tile" href="#/products?cat=' + encodeURIComponent(c.id) + '">' +
        '<span class="home-cat-icon">' + icon(categoryIcon(c.name), 24) + '</span>' +
        '<span class="home-cat-name">' + esc(chipLabel(c.name)) + '</span>' +
        (count ? '<span class="home-cat-count">' + count + (count === 1 ? ' app' : ' apps') + '</span>' : '') +
        '</a>';
    }).join('') + '</div></section>';
}
function homeHtml() {
  const s = state.settings;
  const inStock = state.products.filter((p) => p.stock);
  const flash = sortProducts(inStock.filter((p) => discountPct(p) > 0), 'discount');
  const featured = state.products.filter((p) => p.featured).slice(0, 5);
  let html = lightHeroHtml(flash, featured);
  /* v61 (Jan): Flash Sale section deleted from home —
     categories come right after hero / See More Apps. */
  html += homeCategoriesHtml();
  if (featured.length) {
    html += '<section class="section light-section" data-reveal="zoom">' +
      '<div class="pin-wrap" id="featured-pin"><div class="pin-sticky">' +
      '<div class="lux-head"><h2>Featured</h2><p class="section-sub">Swipe to see more</p></div>' +
      '<div class="featured-carousel" id="featured-carousel">' +
      featured.map((prod, i) => cardHtml(prod, i, 'featured')).join('') + '</div></div></div></section>';
  }
  const list = homeShopList();
  html += '<section class="section light-section" id="all-apps" data-reveal>' +
    '<div class="lux-head"><h2>All Apps</h2>' +
    (list.length ? '<p class="section-sub">' + 'Showing ' + list.length + (list.length === 1 ? ' app' : ' apps') + '</p>' : '') + '</div>' +
    '<p class="bundle-note">' + icon('gift', 16) + '<span>' + bundleNoteHtml() + '</span></p>' +
    (list.length
      ? /* v71 (Jan): Play Store-style slide rows — columns of
           three app rows slide sideways, the next column
           peeks in at the right edge. */
        '<div class="app-pager" id="home-grid">' +
        Array.from({ length: Math.ceil(list.length / 3) }, (_, c) =>
          '<div class="app-pager-col">' +
          list.slice(c * 3, c * 3 + 3).map((prod, i) => cardHtml(prod, c * 3 + i, 'grid')).join('') +
          '</div>').join('') + '</div>'
      : '<div class="panel empty" id="home-grid"><div class="empty-icon">' + icon('search', 32) + '</div>' +
        '<h3>No apps found</h3><p>Try another name, or choose a different category.</p></div>') +
    /* v70 (Jan): small See More Apps at the right corner
       below the app list, above How to Buy — same
       destination (#/products) as the hero button. */
    (list.length
      ? '<div class="see-more-apps-small"><a class="see-more-small btn-press" href="#/products">' +
        '<span>See More Apps</span>' +
        '<span class="btn-arrow-ic">' + icon('arrow-right', 15) + '</span></a></div>'
      : '') +
    '</section>';
  const steps = [
    ['Choose an app', 'Open the app you like and check the price.'],
    ['Make payment', 'Send Money with bKash, Nagad or Rocket, then enter the sender number and TrxID.'],
    ['Get Drive access', 'Once payment is verified, Drive access opens in your order.'],
  ];
  html += '<section class="section light-section" data-reveal="left">' +
    '<div class="lux-head"><h2>How to Buy</h2></div>' +
    '<ol class="how-card">' + steps.map(([t, d], i) =>
      '<li><span class="how-num">' + (i + 1) + '</span><div><h3>' + t + '</h3><p>' + d + '</p></div></li>').join('') +
    '</ol></section>';
  const faqs = [
    ['How much is one app?', 'Open any app to see its 1 Year and Lifetime price. ' + bundleNoteHtml() + '.'],
    ['When do I get access after payment?', 'As soon as payment verification is complete. Until then, your order stays in verification and the Drive button stays hidden.'],
    ['How do I pay?', 'Send Money with bKash, Nagad or Rocket to the number shown at checkout, then enter the sender number and TrxID.'],
    ['How do I find my order from another phone?', 'Go to My Orders and enter your order code and the phone number used for the order.'],
  ];
  html += '<section class="section light-section" data-reveal>' +
    '<div class="lux-head"><h2>Frequently Asked Questions</h2></div>' +
    '<div class="faq-list">' + faqs.map(([q, a], i) =>
      accordionHtml(q, '<p class="details-text" style="margin:0">' + esc(a) + '</p>', i === 0)).join('') +
    '</div></section>';
  /* v74 (Jan): 'Choose Your App' final-CTA section deleted entirely, box included. */
  return '<div class="scroll-bg" aria-hidden="true"></div>' + headerHtml(null, { home: true }) + '<main class="wrap home-wrap">' + html + footerHtml() + '</main>' + bottomNavHtml('home');
}


/* v53 load animation (Human NOT PASS v51+v52 fix): glossy premium
   padlock first, whole and centred in frame — its shackle
   flips round into a U while the body fades away, and that
   SAME shackle stays as the U of UNLOCK at the letters'
   own height, stroke and baseline, never replaced; then
   NLOCK joins it to form UNLOCK. The shackle is a tall
   U (full cap height, same stroke/baseline as N) and it
   flips WHILE travelling smoothly from centre to its
   place — one continuous motion, no jump. Small copy/
   button fade last, all still by ~2.6s. Ease-out only, no bounce/flash.
   Plays once on first home render; class removed after so
   re-renders never replay. The DOM word is always UNLOCK
   (aria-label too, spans aria-hidden), so reduced motion /
   JS failure shows UNLOCK still, never a stuck padlock. */
let heroRevealed = false;
function initHeroReveal() {
  const h = $('#unlock-word');
  if (!h || heroRevealed || REDUCED_MOTION) return;
  heroRevealed = true;
  document.body.classList.add('load-anim');
  setTimeout(() => document.body.classList.remove('load-anim'), 2700);
}
/* v58+v59 (Jan prompt): hero app cards on the inside of a CSS-3D
   cylinder — no WebGL/Three.js, no sky/background change.
   Two motion values drive everything: formation (cards dealt
   from one stack around the ring, ~2.6s) and expansion (small
   ring seen from above/outside -> large ring from inside,
   ~1.9s strong ease). One pure pose function carries it.
   Adapted to the shop: app cards (not video), no loader
   counter, page scroll is never locked; vertical wheel still
   scrolls the page, horizontal wheel / drag / swipe turn it.
   v73 (Jan): the ring never pauses at the arc — expansion
   overlaps the tail of formation and the spin runs from the
   first frame, ramping smoothly into the idle turn, so the
   motion is one continuous flow with no held frame. */
/* reelPose:start */
function reelPose(angle, formation, scene) {
  const slotAngle = scene.slotAngle;
  const order = Math.min(Math.abs(slotAngle), 360 - Math.abs(slotAngle)) / 180;
  const local = Math.min(1, Math.max(0, formation * 1.45 - order * 0.45));
  const dealt = 1 - Math.pow(1 - local, 3); /* ease-out cubic */
  const target = slotAngle + angle;
  const start = 180 + angle;
  let delta = ((target - start + 540) % 360) - 180;
  if (slotAngle > 180) delta -= 360; /* deal travels around the ring */
  const a = (start + delta * dealt) * Math.PI / 180;
  const x = -Math.sin(a) * scene.radius;
  const z = -Math.cos(a) * scene.radius;
  const facing = Math.cos(a); /* 1 = far centre, -1 = nearest camera */
  const appear = dealt <= 0 ? 0 : Math.min(1, dealt * 3) *
    Math.min(1, Math.max(0, (facing + 0.45) / 0.55));
  return {
    x, z, yaw: a * 180 / Math.PI, scale: scene.scale,
    appear, behindCamera: facing < -0.45,
  };
}
/* reelPose:end */
if (typeof window !== 'undefined') window.__reelPose = reelPose;
let heroCarouselCleanup = null;
function initHeroCarousel() {
  const host = $('#hero-carousel');
  const sceneEl = $('#hero-cylinder-scene');
  const ring = $('#hero-cylinder-ring');
  if (!host || !sceneEl || !ring) return;
  if (heroCarouselCleanup) heroCarouselCleanup();
  const cards = $$('.hero-cylinder-card', ring);
  let formation = REDUCED_MOTION ? 1 : 0;
  let expansion = REDUCED_MOTION ? 1 : 0;
  let targetAngle = 0, angle = 0, velocity = 0;
  let dragging = false, dragMoved = 0, lastX = 0, lastInteract = 0;
  let raf = 0, startTime = performance.now(), lastTime = startTime;
  let finished = REDUCED_MOTION;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp01 = (t) => Math.min(1, Math.max(0, t));
  const smoothstep = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };
  const easeExpansion = (t) => t < 0.5
    ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  /* v73: entrance timeline — expansion starts at 1.9s, while
     the last cards are still dealing, and lands at 3.8s; the
     spin is already turning by then, so nothing ever holds. */
  const EXPANSION_START = 1.9, EXPANSION_TIME = 1.9;
  const ENTRANCE_END = EXPANSION_START + EXPANSION_TIME;
  const IDLE_SPIN = 5; /* deg/s, clearly alive, still calm */
  function finishEntrance() {
    formation = 1; expansion = 1; finished = true;
    host.classList.add('is-settled');
  }
  if (finished) finishEntrance();
  function render(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000 || 0.016);
    lastTime = now;
    const elapsed = (now - startTime) / 1000;
    if (!finished) {
      formation = Math.min(1, elapsed / 2.6);
      /* v73: expansion overlaps formation's tail instead of
         waiting for it — no held arc between the two phases */
      expansion = clamp01((elapsed - EXPANSION_START) / EXPANSION_TIME);
      if (formation >= 1 && expansion >= 1) finishEntrance();
    }
    if (!dragging && !REDUCED_MOTION) {
      /* v73: continuous spin from the first frame, ramping
         2 -> IDLE_SPIN deg/s across the entrance and holding
         that rate after it, so formation -> expansion -> idle
         turn is one unbroken motion. After a drag/wheel the
         spin eases back in (0.6s grace, full by 1.8s) rather
         than sitting still. */
      const rate = lerp(2, IDLE_SPIN, smoothstep(elapsed / ENTRANCE_END));
      const resume = lastInteract
        ? smoothstep((now - lastInteract - 600) / 1200) : 1;
      targetAngle += dt * rate * resume;
    }
    /* spring: visible angle follows target, never snaps */
    const stiffness = 42, damping = 11;
    velocity += ((targetAngle - angle) * stiffness - velocity * damping) * dt;
    angle += velocity * dt;
    const e = easeExpansion(expansion);
    const wide = host.clientWidth > 560;
    /* more apps than 16: ring radius AND perspective grow by
       the same crowd factor, card scale unchanged — the
       projected card size, spacing and curve stay exactly as
       at 16 apps however many apps ride the ring (v80 fix:
       widening the ring alone shrank the settled cards and
       left a big empty gap under them at 29 apps) */
    const crowd = Math.max(1, cards.length / 16);
    const scene = {
      radius: lerp(wide ? 210 : 150, (wide ? 520 : 380) * crowd, e),
      scale: lerp(0.55, wide ? 1.55 : 1.85, e),
    };
    const tilt = lerp(-26, -5, e), roll = lerp(-14, 0, e);
    const perspective = lerp(900, (wide ? 340 : 280) * crowd, e);
    sceneEl.style.perspective = perspective.toFixed(0) + 'px';
    ring.style.transform = 'rotateZ(' + roll.toFixed(2) + 'deg) rotateX(' +
      tilt.toFixed(2) + 'deg)';
    cards.forEach((card, i) => {
      const pose = reelPose(angle, formation,
        { slotAngle: i * 360 / cards.length, ...scene });
      const transform = 'translate(-50%,-50%) translate3d(' + pose.x.toFixed(1) +
        'px,0,' + pose.z.toFixed(1) + 'px) rotateY(' + pose.yaw.toFixed(2) +
        'deg) scale(' + pose.scale.toFixed(3) + ')';
      if (card._poseTransform !== transform) {
        card._poseTransform = transform;
        card.style.transform = transform;
      }
      const opacity = pose.appear.toFixed(3);
      if (card._poseOpacity !== opacity) {
        card._poseOpacity = opacity;
        card.style.opacity = opacity;
      }
      /* v60: cards blur + fade as they reach the screen edge,
         centre stays sharp and readable */
      const facing = Math.cos(pose.yaw * Math.PI / 180);
      const edge = Math.min(1, Math.max(0, (0.55 - facing) / 0.55));
      const blur = REDUCED_MOTION ? 0 : Math.round(edge * edge * 10) / 2;
      const filter = blur > 0.2 ? 'blur(' + blur.toFixed(1) + 'px)' : '';
      if (card._poseFilter !== filter) {
        card._poseFilter = filter;
        card.style.filter = filter;
      }
      card.style.pointerEvents = pose.behindCamera || pose.appear < 0.35 ? 'none' : '';
      card.tabIndex = pose.behindCamera ? -1 : 0;
      card.style.zIndex = String(Math.round(pose.z + 1000));
    });
    if (document.body.contains(host)) raf = requestAnimationFrame(render);
  }
  raf = requestAnimationFrame(render);
  /* v61 tap fix: NO setPointerCapture on the scene — capture
     retargeted pointerup/click to the scene, so the card
     anchor never received the tap and detail never opened.
     Drag is tracked on window instead; a real tap (small
     movement) reaches the card and opens the story morph. */
  const onPointerDown = (ev) => {
    dragging = true; dragMoved = 0; lastX = ev.clientX;
    lastInteract = performance.now();
  };
  const onPointerMove = (ev) => {
    if (!dragging) return;
    const dx = ev.clientX - lastX; lastX = ev.clientX;
    dragMoved += Math.abs(dx);
    targetAngle += dx * 0.28;
    lastInteract = performance.now();
  };
  const onPointerUp = () => { dragging = false; lastInteract = performance.now(); };
  const onClick = (ev) => {
    if (dragMoved > 7) { ev.preventDefault(); ev.stopPropagation(); dragMoved = 0; return; }
    const card = ev.target.closest && ev.target.closest('.hero-cylinder-card');
    if (!card) return;
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    ev.preventDefault();
    openProduct(card.getAttribute('data-product-id'),
      $('.hero-cylinder-logo', card));
  };
  const onWheel = (ev) => {
    if (Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) {
      ev.preventDefault();
      targetAngle += ev.deltaX * 0.12;
      lastInteract = performance.now();
    } /* vertical wheel: page scrolls, never trapped */
  };
  const onKey = (ev) => {
    if (ev.key === 'Escape' && !finished) finishEntrance();
  };
  const onFocusIn = () => { if (!finished) finishEntrance(); };
  sceneEl.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  sceneEl.addEventListener('click', onClick, true);
  sceneEl.addEventListener('wheel', onWheel, { passive: false });
  sceneEl.addEventListener('focusin', onFocusIn);
  document.addEventListener('keydown', onKey);
  heroCarouselCleanup = () => {
    cancelAnimationFrame(raf);
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);
  };
}

/* v49 (Jan's reference video): product grids arrive column by
   column — the middle/leading column rises whole first, side
   columns lag half-hidden below and rise into place as you
   scroll; name/price details fade in after the card settles.
   Scroll-position driven (reversible), transform/opacity only,
   inside the one rAF loop below. Reduced motion / no JS:
   every card simply visible, buying path never blocked. */
function assignGridLag() {
  if (REDUCED_MOTION) return;
  $$('#products-grid').forEach((grid) => { /* v71: home pager excluded from vertical stagger */
    const cards = $$('.app-card', grid);
    if (!cards.length) return;
    const lefts = [...new Set(cards.map((c) => Math.round(c.offsetLeft)))].sort((a, b) => a - b);
    const cols = lefts.length;
    cards.forEach((c) => {
      const col = lefts.indexOf(Math.round(c.offsetLeft));
      c.dataset.lag = cols <= 2 ? (col * 0.45).toFixed(2)
        : Math.min(0.45, Math.abs(col - (cols - 1) / 2) * 0.45).toFixed(2);
    });
  });
  const flash = $('#flash-grid');
  if (flash) $$('.app-card', flash).forEach((c, i) => {
    c.dataset.lag = Math.min(0.45, Math.abs(i - 1) * 0.18).toFixed(2);
  });
}
function updateGridStagger(vh) {
  $$('#products-grid .app-card, #flash-grid .app-card').forEach((card) => {
    const lag = parseFloat(card.dataset.lag || '0');
    const prev = parseFloat(card.dataset.off || '0');
    const naturalTop = card.getBoundingClientRect().top - prev;
    let p = (vh * 0.96 - naturalTop) / (vh * 0.55);
    p = Math.min(1, Math.max(0, (p - lag) / (1 - lag || 1)));
    const e = 1 - Math.pow(1 - p, 3); /* calm ease-out, no bounce */
    const off = (1 - e) * 120;
    card.dataset.off = off.toFixed(1);
    card.style.transform = off > 0.1 ? 'translateY(' + off.toFixed(1) + 'px)' : '';
    const d = Math.min(1, Math.max(0, (e - 0.45) / 0.55));
    card.style.setProperty('--card-detail-o', d.toFixed(3));
  });
}
/* v35 directive 7: scroll-linked motion in ONE rAF loop.
   Backdrop dark->light by scroll position (reversible), three
   parallax layers at different speeds, Featured pinned for one
   screen while its carousel steps. Transform/opacity only;
   native scroll is never taken over. */
let scrollLinkedBound = false;
function initScrollLinked() {
  if (scrollLinkedBound || REDUCED_MOTION) return;
  scrollLinkedBound = true;
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight || 1;
    const p = Math.min(1, Math.max(0, window.scrollY / vh));
    document.documentElement.style.setProperty('--scroll-p', p.toFixed(3));
    const bg = $('.scroll-bg');
    if (bg) bg.style.transform = 'translateY(' + (window.scrollY * 0.12).toFixed(1) + 'px)';
    const fg = $('#hero-carousel');
    if (fg && window.scrollY < vh) fg.style.transform = 'translateY(' + (window.scrollY * -0.06).toFixed(1) + 'px)';
    /* parallax header collapse: hero copy drifts slower and
       settles as the solid header takes over (sharp, no blur) */
    const heroCopy = $('.hero-copy');
    if (heroCopy && window.scrollY < vh) {
      heroCopy.style.transform = 'translateY(' + (window.scrollY * 0.08).toFixed(1) + 'px)';
      heroCopy.style.opacity = String(1 - Math.min(.32, window.scrollY / vh * .32));
    }
    updateGridStagger(vh);
    const pin = $('#featured-pin'), car = $('#featured-carousel');
    if (pin && car) {
      const r = pin.getBoundingClientRect();
      const total = pin.offsetHeight - vh;
      if (total > 0 && r.top < 0 && r.bottom > vh) {
        const pp = Math.min(1, Math.max(0, -r.top / total));
        car.scrollLeft = pp * (car.scrollWidth - car.clientWidth);
      }
    }
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', () => { assignGridLag(); update(); }, { passive: true });
  update();
}
/* v35 directive 2: G-key grid overlay, development only. */
function initGridOverlay() {
  if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
  if (window.__gridBound) return; window.__gridBound = true;
  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() !== 'g' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    let ov = $('.grid-overlay');
    if (ov) { ov.remove(); return; }
    ov = document.createElement('div');
    ov.className = 'grid-overlay'; ov.setAttribute('aria-hidden', 'true');
    ov.innerHTML = Array.from({ length: 12 }, () => '<span></span>').join('');
    document.body.appendChild(ov);
  });
}
let wordRollTimer = null;
function initWordRoll() {
  clearInterval(wordRollTimer); wordRollTimer = null;
  const track = $('.word-roll-track');
  if (!track || REDUCED_MOTION) return;
  const words = $$('.word-roll-word', track);
  if (words.length < 3) return;
  let i = 0;
  const show = () => {
    track.style.transform = 'translateY(' + (6 - i * 24) + 'px)';
    words.forEach((w, j) => {
      w.classList.toggle('active', j === i);
      w.classList.toggle('near', Math.abs(j - i) === 1);
    });
  };
  show();
  wordRollTimer = setInterval(() => {
    if (!document.body.contains(track)) { clearInterval(wordRollTimer); return; }
    i += 1;
    track.style.transition = 'transform .55s cubic-bezier(.22,.9,.26,1)';
    show();
    if (i === words.length - 1) {
      setTimeout(() => {
        track.style.transition = 'none'; i = 0; show();
      }, 580);
    }
  }, 1700);
}
function bindHome() {
  bindChrome(); bindCards(document); bindAccordions(document);
  initWordRoll();
  initHeroReveal(); initHeroCarousel(); assignGridLag(); initScrollLinked(); initGridOverlay();
  const homeSort = $('#home-sort');
  if (homeSort) homeSort.onchange = () => { state.homeSort = homeSort.value; render(); };
  const stockToggle = $('#home-stock-toggle');
  if (stockToggle) stockToggle.onclick = () => { state.homeStockOnly = !state.homeStockOnly; render(); };
  $$('[data-home-chip]').forEach((b) => b.onclick = () => {
    state.homeCat = b.getAttribute('data-home-chip');
    render();
  });
  const input = $('#home-search-input');
  if (input) {
    let timer = null;
    input.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        state.homeQuery = input.value;
        const keepFocus = document.activeElement === input;
        render();
        if (keepFocus) { const el = $('#home-search-input'); if (el) { el.focus({ preventScroll: true }); el.setSelectionRange(el.value.length, el.value.length); } }
      }, 300);
    });
  }
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'start' });
  };
  $$('[data-scroll-shop]').forEach((a) => a.onclick = (e) => { e.preventDefault(); scrollToId(document.getElementById('flash-sale') ? 'flash-sale' : 'all-apps'); });
  $$('[data-scroll-flash]').forEach((a) => a.onclick = (e) => { e.preventDefault(); scrollToId('flash-sale'); });
  /* v52: bottom-nav Search goes to the products search page
     (#/products?focus=search, input auto-focused there);
     Category goes to #/products. Home has no search section. */
  /* Featured carousel: centre card full size, neighbours smaller. */
  const car = $('#featured-carousel');
  if (car) {
    const cards = $$('.app-card', car);
    let ticking = false;
    const update = () => { ticking = false; }; /* v35: clear step, no fade/scale */
    const midCard = cards[Math.floor(cards.length / 2)];
    if (midCard && cards.length > 2) {
      const centre = () => { car.scrollLeft = midCard.offsetLeft - (car.clientWidth - midCard.offsetWidth) / 2; };
      centre();
      let touched = false;
      ['pointerdown', 'touchstart', 'wheel'].forEach((ev) =>
        car.addEventListener(ev, () => { touched = true; }, { passive: true, once: true }));
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!touched) centre(); });
      setTimeout(() => { if (!touched) centre(); }, 450);
    }
    car.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }
}

/* ---------- products ---------- */
function productsHtml() {
  const q = state.route.query;
  const catId = q.cat || 'all';
  const search = (q.q || '').toLowerCase();
  const sort = q.sort || 'discount';
  const page = Math.max(1, Number(q.page || 1));
  const perPage = 12;
  const inStockOnly = q.stock === '1';
  let list = state.products.filter((prod) =>
    (!inStockOnly || prod.stock) &&
    (catId === 'all' || prod.categoryId === catId) &&
    productMatches(prod, search));
  list = sortProducts(list, sort);
  const pages = Math.ceil(list.length / perPage);
  const pageItems = list.slice((page - 1) * perPage, page * perPage);

  let html = toolbarHtml('products', q.q || '', catId, inStockOnly, sort, list.length);
  html += sectionHeadHtml(catId === 'all' ? 'All apps' :
    ((categoryById(catId) || {}).name || 'Apps'), catId === 'all' ? '' : seeAllHtml('#/products'));
  if (!pageItems.length) {
    html += '<div class="panel empty"><div class="empty-icon">' + icon('search', 32) + '</div>' +
      '<h3>No apps found</h3><p>Try a different search or category.</p></div>';
  } else {
    html += '<div class="grid" id="products-grid">' +
      pageItems.map((prod, i) => cardHtml(prod, i, 'grid')).join('') + '</div>';
  }
  if (pages > 1) {
    html += '<div class="pagination">' +
      '<button class="page-btn" data-page="' + Math.max(1, page - 1) + '" aria-label="Previous">' + icon('chevron-left', 19) + '</button>' +
      Array.from({ length: pages }, (_, i) =>
        '<button class="page-btn' + (page === i + 1 ? ' active' : '') + '" data-page="' + (i + 1) + '">' + (i + 1) + '</button>').join('') +
      '<button class="page-btn" data-page="' + Math.min(pages, page + 1) + '" aria-label="Next">' + icon('arrow-right', 18) + '</button></div>';
  }
  return pageShell(q.focus === 'search' ? 'search' : 'category', html);
}
function productsUrl(patch) {
  const q = { ...state.route.query, ...patch };
  Object.keys(q).forEach((k) => { if (!q[k] || q[k] === 'all' && k === 'cat') delete q[k]; });
  const qs = new URLSearchParams(q).toString();
  return '#/products' + (qs ? '?' + qs : '');
}
/* v65 (Jan): back means previous PAGE, never undo. Search,
   category, stock toggle, sort and page are state of this
   same page, so they replace the current history entry
   instead of pushing new ones — pressing back leaves the
   page with the state exactly as it was, and returning
   (forward, or back from a detail) shows it unchanged. */
function replaceProductsState(patch) {
  const url = productsUrl(patch);
  history.replaceState(null, '', url);
  if (routeStack.length) routeStack[routeStack.length - 1] = url;
  state.route = parseRoute();
  render();
}
function bindProducts() {
  bindChrome(); bindCards(document); assignGridLag(); initScrollLinked();
  const input = $('#products-search-input');
  let timer = null;
  const applySearch = () => {
    const val = input.value;
    const searchUrl = productsUrl({ q: val, page: '' });
    history.replaceState(null, '', searchUrl);
    if (routeStack.length) routeStack[routeStack.length - 1] = searchUrl;
    state.route.query.q = val;
    const grid = $('#products-grid');
    const finish = () => {
      const keepFocus = document.activeElement === input;
      render();
      if (keepFocus) { const el = $('#products-search-input'); el.focus({ preventScroll: true }); el.setSelectionRange(el.value.length, el.value.length); }
    };
    if (grid && !REDUCED_MOTION && val.trim()) { grid.outerHTML = skeletonGridHtml(4); setTimeout(finish, 200); }
    else finish();
  };
  input.addEventListener('input', () => {
    const chip = $('#products-live-chip');
    if (chip) {
      chip.classList.toggle('show', !!input.value.trim());
      chip.innerHTML = '<span class="live-dot"></span>Live';
    }
    clearTimeout(timer); timer = setTimeout(applySearch, 350);
  });
  const searchBar = input.closest('.search-bar');
  if (searchBar) {
    if (state.route.query.focus === 'search') searchBar.classList.add('search-expand');
    input.addEventListener('focus', () => searchBar.classList.add('search-expanded'));
    input.addEventListener('blur', () => searchBar.classList.remove('search-expanded'));
  }
  if (state.route.query.focus === 'search') setTimeout(() => input.focus({ preventScroll: true }), 60);
  $$('[data-products-chip]').forEach((b) => b.onclick = () => {
    const grid = $('#products-grid');
    const go = () => replaceProductsState({ cat: b.getAttribute('data-products-chip'), page: '' });
    if (grid && !REDUCED_MOTION) { grid.outerHTML = skeletonGridHtml(6); setTimeout(go, 220); }
    else go();
  });
  const stockToggle = $('#products-stock-toggle');
  if (stockToggle) stockToggle.onclick = () => {
    const on = stockToggle.classList.toggle('on');
    stockToggle.setAttribute('aria-pressed', on ? 'true' : 'false');
    setTimeout(() => replaceProductsState({ stock: on ? '1' : '', page: '' }), REDUCED_MOTION ? 0 : 180);
  };
  $('#products-sort').onchange = (e) => replaceProductsState({ sort: e.target.value, page: '' });
  $$('[data-page]').forEach((b) => b.onclick = () => { pendingScrollTop = true; replaceProductsState({ page: b.getAttribute('data-page') }); });
}

/* ---------- product detail ---------- */
function detailHtml(p) {
  const pct = discountPct(p);
  const wished = state.wishlist.includes(p.id);
  const related = state.products.filter((x) => x.id !== p.id && x.categoryId === p.categoryId).slice(0, 4);
  const fallbackRelated = related.length ? related : state.products.filter((x) => x.id !== p.id).slice(0, 4);
  const cat = categoryById(p.categoryId);
  const includeLabels = {
    'Premium App Access': 'Premium App Access',
    'Drive Access After Payment Confirmation': 'Drive Access After Payment Confirmation',
    'Support If You Face Any Problem': 'Support If You Face Any Problem',
  };
  const includeSubs = {
    'Premium App Access': 'Use the premium features of the app',
    'Drive Access After Payment Confirmation': 'Opens in your downloads after verification',
    'Support If You Face Any Problem': ((state.settings&&state.settings.supportWhatsApp)?'Message us on WhatsApp if you need help':'Contact support if you need help'),
  };
  let html = '<section class="detail-hero rise">' +
    '<div class="detail-hero-icon">' + appIconArt(p) + '</div></section>' +
     '<h1 class="detail-name">' + esc(displayName(p)) + '</h1>' +
    (cat ? '<p class="detail-cat-pill"><span class="name-dot"></span>' + esc(chipLabel(cat.name)) + '</p>' : '') +
    '<div class="detail-price"><span class="price" id="detail-price-now">' + taka(p.price) + '</span>' +
    '<span class="detail-plan-word" id="detail-plan-word">1 Year</span>' +
    (p.stock ? '' : '<span class="stock-out">Out of Stock</span>') + '</div>' +
    '<div class="plan-picker" role="group" aria-label="Choose plan">' +
    '<button type="button" class="plan-option selected" data-plan="year" aria-pressed="true">' +
    '<b>1 Year</b><span>' + taka(p.price) + '</span></button>' +
    '<button type="button" class="plan-option" data-plan="lifetime" aria-pressed="false">' +
    '<b>Lifetime</b><span>' + taka(planPrice(p, 'lifetime')) + '</span></button></div>' +
    '<p class="bundle-note detail-bundle">' + icon('gift', 16) + '<span>' + bundleNoteHtml() + '</span></p>' +
    (p.driveReady ? '' : '<p class="paused-note">' + icon('clock', 16) +
      '<span>Ordering is paused for now. Drive access is being set up.</span></p>') +
    '<p class="detail-pay-note">Pay once · Drive access opens after confirmation</p>' +
    '<button class="detail-save' + (wished ? ' on' : '') + '" data-wish="' + p.id + '">' +
    icon('heart', 16) + (wished ? 'Saved' : 'Save for Later') + '</button>';

  if (p.includes && p.includes.length) {
    html += '<section class="detail-section"><h2>What You Get</h2><ul class="includes-list">' +
      p.includes.map((item) => '<li><span class="check-ring">' + icon('check', 14) + '</span>' +
        '<span><b>' + esc(includeLabels[item] || item) + '</b>' +
        (includeSubs[item] ? '<small>' + esc(includeSubs[item]) + '</small>' : '') +
        '</span></li>').join('') + '</ul></section>';
  }
  if (p.details) {
    html += '<section class="detail-section"><h2>Details</h2>' +
      '<p class="details-text">' + esc(cleanDetails(p.details)) + '</p>' +
      '<div class="info-chips">' +
      (cat ? '<span>' + icon('grid', 16) + esc(chipLabel(cat.name)) + '</span>' : '') +
      '<span>' + icon('wallet', 16) + 'bKash · Nagad · Rocket</span>' +
      '<span>' + icon('folder', 16) + 'Drive access</span></div></section>';
  }
  html += '<section class="detail-section"><h2>How Access Works</h2><ul class="includes-list">' +
    '<li><span class="check-ring">' + icon('check', 14) + '</span><span><b>Make payment</b><small>Send Money with bKash, Nagad or Rocket</small></span></li>' +
    '<li><span class="check-ring">' + icon('check', 14) + '</span><span><b>We verify it</b><small>Your order stays in verification until payment is confirmed</small></span></li>' +
    '<li><span class="check-ring">' + icon('check', 14) + '</span><span><b>Drive access opens</b><small>The Drive button appears in your downloads</small></span></li>' +
    '</ul></section>';

  if (fallbackRelated.length) {
    html += '<section class="section"><div class="lux-head"><h2>More Apps</h2></div>' +
      '<div class="grid">' + fallbackRelated.map((prod, i) => cardHtml(prod, i, 'grid')).join('') + '</div></section>';
  }
  const buyBar = '<div class="sticky-buy"><div class="sticky-buy-in">' +
    (p.stock
      ? '<button class="btn btn-ghost btn-press btn-add-morph" id="detail-add">' + icon('cart', 19) + '<span>Add to Cart</span></button>' +
        '<button class="btn btn-primary btn-press" id="detail-buy"><span>Buy Now</span></button>'
      : '<button class="btn btn-ghost" disabled>Out of Stock</button>') +
    '</div></div>';
  return headerHtml('#/products', { share: true }) +
    '<main class="wrap detail-wrap">' + html + footerHtml() + '</main>' + buyBar + bottomNavHtml('');
}
function bindDetail(p) {
  bindChrome(); bindCards(document); bindAccordions(document);
  const shareBtn = $('#detail-share');
  if (shareBtn) shareBtn.onclick = () => {
    /* share bloom + origin-aware menu growing from the button */
    const url = location.origin + location.pathname + '#/product/' + p.id;
    const old = $('#share-menu'); if (old) { old.remove(); return; }
    if (!REDUCED_MOTION) {
      shareBtn.classList.remove('share-bloom'); void shareBtn.offsetWidth;
      shareBtn.classList.add('share-bloom');
      setTimeout(() => shareBtn.classList.remove('share-bloom'), 700);
    }
    const menu = document.createElement('div');
    menu.id = 'share-menu'; menu.className = 'share-menu';
    menu.setAttribute('role', 'menu');
    menu.innerHTML =
      (navigator.share
        ? '<button type="button" id="share-native">' + icon('share', 17) + 'Share</button>' : '') +
      '<button type="button" id="share-copy">' + icon('copy', 17) + 'Copy Link</button>';
    document.body.appendChild(menu);
    const r = shareBtn.getBoundingClientRect();
    menu.style.top = (r.bottom + 10) + 'px';
    menu.style.right = Math.max(12, innerWidth - r.right) + 'px';
    requestAnimationFrame(() => menu.classList.add('open'));
    const close = () => { menu.remove(); document.removeEventListener('pointerdown', outside); };
    const outside = (e) => { if (!menu.contains(e.target) && e.target !== shareBtn) close(); };
    setTimeout(() => document.addEventListener('pointerdown', outside), 30);
    const nativeBtn = $('#share-native', menu);
    if (nativeBtn) nativeBtn.onclick = async () => {
      close();
      try { await navigator.share({ title: displayName(p), url }); } catch (e) {}
    };
    $('#share-copy', menu).onclick = async () => {
      const btn = $('#share-copy', menu);
      try { await navigator.clipboard.writeText(url); } catch (e) { toast(url); close(); return; }
      btn.classList.add('copied');
      btn.innerHTML = icon('check', 17) + 'Copied';
      toast('Link copied');
      setTimeout(close, REDUCED_MOTION ? 60 : 650);
    };
  };
  $$('[data-wish]').forEach((b) => b.onclick = () => toggleWish(b.getAttribute('data-wish'), b));
  let chosenPlan = (state.cart.find((x) => x.id === p.id) || {}).plan || 'year';
  const paintPlan = () => {
    $$('[data-plan]').forEach((b) => {
      const on = b.getAttribute('data-plan') === chosenPlan;
      b.classList.toggle('selected', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const now = $('#detail-price-now'), word = $('#detail-plan-word');
    if (now) now.textContent = taka(planPrice(p, chosenPlan));
    if (word) word.textContent = planLabel(chosenPlan);
  };
  $$('[data-plan]').forEach((b) => b.onclick = () => {
    chosenPlan = b.getAttribute('data-plan');
    playSfx('select'); paintPlan();
  });
  paintPlan();
  const add = $('#detail-add'), buy = $('#detail-buy');
  if (add) add.onclick = () => {
    playSfx('cart');
    addToCart(p.id, chosenPlan);
    const flightMs = flyAppToCart(p, add);
    const done = morphButton(add, 'Added');
    setTimeout(() => { done(true); toast('Added to cart'); },
      REDUCED_MOTION ? 0 : Math.max(300, flightMs - 120));
    /* v82 fix (Human): no full re-render after adding — it
       replayed the hero rise fade and the big icon vanished
       into empty space. The flying icon is only a clone; the
       real hero icon stays put, and the badge is painted on
       landing, so nothing else needs repainting. */
  };
  if (buy) buy.onclick = () => {
    flyCartPlus(buy);
    addToCart(p.id, chosenPlan);
    const done = morphButton(buy);
    setTimeout(() => { done(true); location.hash = '#/checkout'; }, REDUCED_MOTION ? 0 : 280);
  };
}


/* v78 (Jan): Proceed to Checkout is hold-to-confirm, never
   a plain click. While held: every cart app icon flies in
   an arc into the gold lock at the button's left (badge
   counts them in), the lock then slides to the key waiting
   in the middle, the key turns and the shackle opens, and
   the lock slides right unlocked before checkout opens.
   Releasing early rewinds the whole sequence smoothly and
   nothing navigates. Keyboard: hold Space/Enter the same. */
function holdCheckoutBtnHtml() {
  return '<button type="button" class="btn btn-block hold-checkout" id="hold-checkout" ' +
    'aria-label="Hold to proceed to checkout">' +
    '<span class="hc-fill" aria-hidden="true"></span>' +
    '<span class="hc-lock lk-lock" aria-hidden="true">' + realisticLockSvg('hc', 'hc-shackle') +
    '<span class="hc-badge" aria-hidden="true">0</span></span>' +
    '<span class="hc-key lk-key" aria-hidden="true">' + realisticKeySvg('hc') + '</span>' +
    '<span class="hc-label">Hold to Checkout</span>' +
    '<span class="hc-done">' + icon('check', 19) + '<span>Unlocked</span></span>' +
    '</button>';
}
function bindHoldCheckout() {
  const btn = $('#hold-checkout');
  if (!btn) return;
  const fill = $('.hc-fill', btn), lock = $('.hc-lock', btn),
    key = $('.hc-key', btn), label = $('.hc-label', btn),
    done = $('.hc-done', btn), badge = $('.hc-badge', btn),
    shackle = $('.hc-shackle', btn), shaft = $('.lk-key-shaft', btn),
    bow = $('.lk-key-bow', btn), teeth = $('.lk-key-teeth', btn),
    glint = $('.lk-glint', btn), glow = $('.lk-glow', btn);
  const HOLD_MS = REDUCED_MOTION ? 700 : 2800;
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const seg = (p, a, b) => clamp01((p - a) / (b - a));
  const eio = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const eo = (t) => 1 - Math.pow(1 - t, 3);
  let p = 0, dir = 0, raf = 0, last = 0, clones = [], landed = 0,
    unlocked = false, finished = false, hinted = false;

  function makeClones() {
    const br = btn.getBoundingClientRect();
    const tx = br.left + 42, ty = br.top + br.height / 2;
    const thumbs = $$('.cart-thumb');
    const gap = thumbs.length > 1 ? Math.min(.06, .22 / (thumbs.length - 1)) : 0;
    clones = thumbs.map((th, i) => {
      const r = th.getBoundingClientRect();
      const el = document.createElement('div');
      el.className = 'hc-fly'; el.setAttribute('aria-hidden', 'true');
      el.innerHTML = th.innerHTML;
      el.style.left = r.left + 'px'; el.style.top = r.top + 'px';
      el.style.width = r.width + 'px'; el.style.height = r.height + 'px';
      document.body.appendChild(el);
      th.classList.add('hc-source');
      return { el, th, sx: r.left + r.width / 2, sy: r.top + r.height / 2,
        w: r.width, h: r.height, tx, ty, start: i * gap, dur: .3 };
    });
  }
  function dropClones() {
    clones.forEach((c) => { c.el.remove(); c.th.classList.remove('hc-source'); });
    clones = [];
  }
  function render() {
    const w = btn.clientWidth;
    fill.style.transform = 'scaleX(' + p + ')';
    const lo = seg(p, 0, .09);
    label.style.opacity = String(1 - lo);
    label.style.transform = 'translateY(' + (lo * 8) + 'px)';
    /* v79 sequence: items land in the lock, the lock moves
       right, the key comes in from the right and its tip
       meets the exact centre of the keyhole, pauses, then
       inserts (shaft shortens, teeth vanish inside), turns
       90 degrees, and the shackle clicks open with a soft
       green glow. Every value is a function of p, so
       releasing early rewinds the whole sequence. */
    const backOut = (t) => { const u = t - 1; return 1 + 2.2 * u * u * u + 1.2 * u * u; };
    const toMid = REDUCED_MOTION ? eio(seg(p, .3, .55)) : eio(seg(p, .34, .5));
    const toRight = REDUCED_MOTION ? eio(seg(p, .85, 1)) : eio(seg(p, .9, 1));
    const lockMid = w / 2 - 18;
    const x = 42 + (lockMid - 42) * toMid + (w - 46 - lockMid) * toRight;
    const approach = REDUCED_MOTION ? 1 : eio(seg(p, .42, .58));
    const insert = REDUCED_MOTION ? seg(p, .55, .7) : eio(seg(p, .64, .74));
    const turn = REDUCED_MOTION ? seg(p, .7, .85) : eio(seg(p, .74, .86));
    const pop = REDUCED_MOTION ? seg(p, .85, .95) : clamp01(backOut(seg(p, .85, .93)));
    const withdraw = REDUCED_MOTION ? seg(p, .9, 1) : eio(seg(p, .92, .99));
    const ka = REDUCED_MOTION ? seg(p, .35, .5) : eo(seg(p, .4, .52));
    const keyOff = 86 - 48 * approach - 25.6 * insert + 58 * withdraw;
    key.style.left = (lockMid + keyOff) + 'px';
    key.style.opacity = String(ka * (1 - seg(p, .92, .97)));
    key.style.transform = 'translate(-50%,calc(-50% + ' + (8 - withdraw * 7) +
      'px)) scale(' + (0.86 + ka * 0.14) + ') rotate(' +
      (-9 * (1 - approach) - 3 * turn + 9 * withdraw) + 'deg)';
    shaft.style.transform = 'scaleX(' + (1 - .42 * insert + .42 * withdraw) + ')';
    teeth.style.opacity = String(Math.max(1 - seg(insert, .15, .8), withdraw));
    bow.style.transform = 'scaleY(' + (1 - .84 * turn + .84 * withdraw) + ')';
    const strain = turn * (1 - clamp01(pop));
    const recoil = Math.sin(clamp01(seg(p, .85, .95)) * Math.PI) * 1.6;
    lock.style.left = x + 'px';
    lock.style.transform = 'translate(-50%,calc(-50% + ' + recoil +
      'px)) rotate(' + (-1.4 * strain) + 'deg)';
    shackle.style.transform = 'translateY(' + (-3.5 * pop) +
      'px) rotate(' + (2 * strain - 43 * pop) + 'deg)';
    const glowP = Math.sin(clamp01(seg(p, .84, .99)) * Math.PI);
    glow.style.opacity = String(glowP * .85);
    glow.style.transform = 'translate(-50%,-50%) scale(' + (.55 + glowP * .75) + ')';
    const glintP = Math.sin(clamp01(seg(p, .85, .96)) * Math.PI);
    glint.style.opacity = String(glintP * .8);
    glint.style.transform = 'translate(-50%,-50%) scale(' + (.4 + glintP * .9) +
      ') rotate(' + (glintP * 35) + 'deg)';
    const dn = seg(p, .96, 1);
    done.style.opacity = String(dn);
    done.style.transform = 'translateY(' + ((1 - dn) * 12) + 'px)';
    badge.style.opacity = landed > 0 && p < .58 ? '1' : '0';
    /* cart icons fly in an arc into the lock */
    let nowLanded = 0;
    clones.forEach((c) => {
      const t = REDUCED_MOTION ? 1 : clamp01((p - c.start) / c.dur);
      if (t >= 1) nowLanded++;
      const e = eio(t);
      const cx = c.sx + (c.tx - c.sx) * e;
      const cy = c.sy + (c.ty - c.sy) * e - Math.sin(Math.PI * t) * 52;
      const sc = 1 - e * .68;
      c.el.style.transform = 'translate(' + (cx - c.sx) + 'px,' + (cy - c.sy) +
        'px) scale(' + sc + ') rotate(' + (t * -8) + 'deg)';
      c.el.style.opacity = t <= 0 ? '0' : String(1 - seg(t, .88, 1));
      c.th.style.opacity = t > 0 ? '.35' : '';
    });
    if (nowLanded !== landed) {
      const grew = nowLanded > landed;
      landed = nowLanded;
      badge.textContent = String(landed);
      if (grew && dir > 0) {
        playSfx('cart');
        lock.classList.remove('hc-pop'); void lock.offsetWidth;
        lock.classList.add('hc-pop');
      }
    }
    if (dir > 0 && !unlocked && p >= .87) { unlocked = true; playSfx('unlock'); }
    if (p < .8) unlocked = false;
  }
  function frame(now) {
    if (!dir) return;
    const dt = Math.min(50, now - last); last = now;
    p = clamp01(p + dir * dt / (dir > 0 ? HOLD_MS : Math.max(300, HOLD_MS * .34)));
    render();
    if (dir > 0 && p >= 1) return finish();
    if (dir < 0 && p <= 0) return reset();
    raf = requestAnimationFrame(frame);
  }
  function start(e) {
    if (finished || dir > 0) return;
    if (e && e.type === 'pointerdown' && e.button > 0) return;
    if (e) e.preventDefault();
    if (!clones.length && !REDUCED_MOTION) makeClones();
    btn.classList.add('hc-holding');
    btn.setAttribute('aria-busy', 'true');
    dir = 1; last = performance.now();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  function release() {
    if (finished || dir <= 0) return;
    if (p < .12 && !hinted) { hinted = true; toast('Press and hold to checkout'); }
    dir = -1; last = performance.now();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  function reset() {
    dir = 0; p = 0; landed = 0; unlocked = false;
    dropClones(); render();
    btn.classList.remove('hc-holding');
    btn.removeAttribute('aria-busy');
  }
  function finish() {
    dir = 0; finished = true; p = 1; render();
    btn.classList.add('hc-done-state');
    playSfx('success');
    setTimeout(() => { dropClones(); location.hash = '#/checkout'; },
      REDUCED_MOTION ? 60 : 340);
  }
  btn.addEventListener('pointerdown', (e) => {
    try { btn.setPointerCapture(e.pointerId); } catch (err) {}
    start(e);
  });
  ['pointerup', 'pointercancel'].forEach((t) =>
    btn.addEventListener(t, release));
  btn.addEventListener('click', (e) => e.preventDefault());
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
  btn.addEventListener('keydown', (e) => {
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e);
  });
  btn.addEventListener('keyup', (e) => {
    if (e.key === ' ' || e.key === 'Enter') release();
  });
  btn.addEventListener('blur', release);
  render();
}

/* ---------- cart ---------- */
function cartItems() {
  const lines = state.cart.map((entry) => {
    const prod = productById(entry.id);
    if (!prod) return null;
    const plan = entry.plan === 'lifetime' ? 'lifetime' : 'year';
    return { ...prod, key: entry.id, plan, unitPrice: planPrice(prod, plan) };
  }).filter(Boolean);
  return priceCartLines(lines);
}
function cartTotals() {
  const items = cartItems();
  const subtotal = items.reduce((s, p) => s + p.unitPrice, 0);
  const total = items.reduce((s, p) => s + p.chargedPrice, 0);
  return { items, subtotal, total, discount: subtotal - total };
}
function cartHtml() {
  const { items, subtotal, total, discount } = cartTotals();
  let html = '<h1 class="page-title">Cart</h1>';
  if (!items.length) {
    html += '<div class="panel empty"><div class="empty-icon">' + icon('cart', 32) + '</div>' +
      '<h3>Your cart is empty</h3><p>Add a premium app to get started.</p>' +
      '<a class="btn btn-primary" href="#/products" style="margin-top:14px">Explore Store</a></div>';
    return pageShell('cart', html);
  }
  html += '<div class="cart-list">' + items.map((prod) =>
    '<div class="cart-item"><a class="cart-thumb" href="#/product/' + prod.id + '">' + appIconArt(prod) + '</a>' +
    '<div class="cart-item-main"><div class="cart-item-name">' + esc(displayName(prod)) + '</div>' +
    '<div class="cart-item-plan">' + planLabel(prod.plan) + (prod.bundle ? ' · Bundle' : '') + '</div>' +
    '<div class="cart-item-price"><span class="price">' + taka(prod.chargedPrice) + '</span> ' +
    (prod.unitPrice > prod.chargedPrice ? '<span class="old-price">' + taka(prod.unitPrice) + '</span>' : '') + '</div></div>' +
    '<button class="trash-btn" data-remove-cart="' + prod.id + '" aria-label="Remove ' + esc(displayName(prod)) + '">' + icon('trash', 20) + '</button></div>'
  ).join('') + '</div>';
  const yearlyCount = items.filter((x) => x.plan !== 'lifetime').length;
  const bundleHint = discount > 0
    ? 'Bundle offer applied — you saved ' + taka(discount) + '.'
    : (yearlyCount > 0 && yearlyCount < 5
      ? 'Add ' + (5 - yearlyCount) + ' more 1 Year app' + (5 - yearlyCount === 1 ? '' : 's') +
        ' to get any 5 for ' + taka(Number(state.settings.bundle5Price) || 100) + '.'
      : bundleNoteHtml() + '.');
  html += '<div class="summary-box">' +
    '<p class="bundle-note cart-bundle">' + icon('gift', 16) + '<span>' + esc(bundleHint) + '</span></p>' +
    '<div class="summary-row"><span>Subtotal</span><span>' + taka(subtotal) + '</span></div>' +
    (discount > 0 ? '<div class="summary-row"><span>Bundle saving</span><span class="neg">-' + taka(discount) + '</span></div>' : '') +
    '<div class="summary-row total"><span>Total</span><span>' + taka(total) + '</span></div>' +
    holdCheckoutBtnHtml() +
    '<a class="btn btn-ghost btn-block" href="#/products">Continue Shopping</a></div>';
  return pageShell('cart', html);
}
function bindCart() {
  bindChrome();
  bindHoldCheckout();
  $$('[data-remove-cart]').forEach((b) => b.onclick = () => {
    const id = b.getAttribute('data-remove-cart');
    const idx = state.cart.findIndex((x) => x.id === id);
    const removedEntry = state.cart[idx];
    const row = b.closest('.cart-item');
    if (!REDUCED_MOTION) b.classList.add('deleting');
    const doRemove = () => {
    state.cart = state.cart.filter((x) => x.id !== id);
    saveLocal('ds_cart', state.cart);
    render();
    undoToast('Removed from cart', () => {
      state.cart.splice(Math.min(Math.max(idx, 0), state.cart.length), 0, removedEntry);
      saveLocal('ds_cart', state.cart);
      render();
    });
    };
    if (row && !REDUCED_MOTION) {
      b.classList.add('deleting');
      row.classList.add('cart-item-out');
      setTimeout(doRemove, 190);
    } else doRemove();
  });
}

/* ---------- checkout ---------- */
const PAY_METHODS = [
  { key: 'bkash', label: 'bKash', short: 'bK', cls: 'pay-bkash' },
  { key: 'nagad', label: 'Nagad', short: 'N', cls: 'pay-nagad' },
  { key: 'rocket', label: 'Rocket', short: 'R', cls: 'pay-rocket' },
];
function stepsHtml(active) {
  const steps = ['Order', 'Payment', 'Done'];
  return '<div class="steps">' + steps.map((label, i) => {
    const n = i + 1;
    const cls = n < active ? 'done' : n === active ? 'active' : '';
    return '<div class="step ' + cls + '"><div class="step-dot">' + (n < active ? icon('check', 15) : n) + '</div>' +
      '<div class="step-label">' + label + '</div></div>';
  }).join('') + '</div>';
}
function checkoutTopHtml() {
  return '<header class="header checkout-header"><div class="header-in">' +
    backBtnHtml('Back') +
    '<h1 class="checkout-title">Checkout</h1>' +
    '<span></span>' +
    '</div></header>';
}
function checkoutHtml() {
  const { items, subtotal, total, discount } = cartTotals();
  if (!items.length) {
    const html = '<div class="panel empty"><div class="empty-icon">' + icon('cart', 32) + '</div>' +
      '<h3>Your cart is empty</h3><p>Add an app before checkout.</p>' +
      '<a class="btn btn-primary" href="#/products" style="margin-top:14px">Explore Store</a></div>';
    return checkoutTopHtml() + '<main class="wrap">' + html + footerHtml() + '</main>' + bottomNavHtml('cart');
  }
  const st = state.settings;
  const method = PAY_METHODS.find((m) => m.key === state.checkoutMethod) || PAY_METHODS[0];
  const validNum=(v)=>{const d=String(v||'').replace(/\D/g,'');return d.length>=11&&!/^0+$/.test(d)&&!/^(\d)\1+$/.test(d)&&d!=='01234567890'&&d!=='01234567891'&&!/x/i.test(String(v||''))?String(v).trim():'';};
  const payNumber = validNum(st[method.key]);
  const anyNumber = validNum(st.bkash) || validNum(st.nagad) || validNum(st.rocket);
  const pct = subtotal > total ? Math.round((1 - total / subtotal) * 100) : 0;
  const orderingPaused = items.some((x) => !x.driveReady);

  let html = '<div class="order-summary">' + items.map((prod) =>
    '<div class="order-line"><span class="order-thumb">' + appIconArt(prod) + '</span>' +
    '<span class="order-line-main"><b>' + esc(displayName(prod)) + '</b>' +
    '<small>' + planLabel(prod.plan) + (prod.bundle ? ' · Bundle' : '') +
    ' · Drive access after confirmation</small></span>' +
    '<span class="order-line-price"><b>' + taka(prod.chargedPrice) + '</b>' +
    (prod.unitPrice > prod.chargedPrice ? '<small>' + taka(prod.unitPrice) + '</small>' : '') + '</span></div>'
  ).join('') +
    (discount > 0 ? '<div class="summary-row"><span>Subtotal</span><span>' + taka(subtotal) + '</span></div>' +
      '<div class="summary-row"><span>Bundle saving' + (pct ? ' <span class="off-pill">' + pct + '% OFF</span>' : '') +
      '</span><span class="neg">-' + taka(discount) + '</span></div>' : '') +
    '<div class="summary-row total"><span>Total to Pay</span><span>' + taka(total) + '</span></div></div>';

  html += '<form id="checkout-form" class="checkout-form" novalidate>' +
    '<div id="checkout-error"></div>' +
    '<p class="form-label">Payment method</p>' +
    '<div class="pay-options">' + PAY_METHODS.map((m) =>
      '<button type="button" class="pay-option' + (state.checkoutMethod === m.key ? ' selected' : '') +
      '" data-pay-method="' + m.key + '" aria-pressed="' + (state.checkoutMethod === m.key) + '">' +
      '<span class="pay-logo ' + m.cls + '">' + m.short + '</span>' +
      '<span class="pay-name">' + m.label + '</span>' +
      '<span class="radio-dot"></span></button>'
    ).join('') + '</div>';

  if (orderingPaused) {
    html += '<div class="warn-box">' + icon('clock', 20) +
      '<span>Ordering is paused for now. Drive access is being set up by the store owner. Please check back soon.</span></div>';
  } else if (!anyNumber) {
    html += '<div class="warn-box">' + icon('clock', 20) +
      '<span>Payment number coming soon. Ordering is paused until the store owner adds a payment number.</span></div>';
  } else if (payNumber) {
    html += '<div class="pay-number-box"><div class="pay-number-label">Send ' + taka(total) +
      ' to this ' + method.label + ' number (Send Money)</div>' +
      '<div class="pay-number-row"><span class="num">' + esc(payNumber) + '</span>' +
      '<button type="button" class="copy-btn" id="copy-pay-number">' + icon('copy', 15) + 'Copy</button></div></div>';
  } else {
    html += '<div class="warn-box">' + icon('clock', 20) +
      '<span>The ' + method.label + ' number is coming soon. Please choose another payment method.</span></div>';
  }

  html += '<p class="form-label">Payment details</p>' +
    '<div class="field"><label for="co-sender">Sender Number</label>' +
    '<input id="co-sender" inputmode="tel" placeholder="01XXXXXXXXX" autocomplete="tel"></div>' +
    '<div class="field"><label for="co-trx">Transaction ID</label>' +
    '<div class="input-with-btn"><input id="co-trx" placeholder="e.g. 9H7K2M4P8X" autocapitalize="characters">' +
    '<button type="button" class="paste-btn" id="paste-trx">Paste</button></div></div>' +
    '<p class="form-label">Your details</p>' +
    '<div class="field"><label for="co-name">Full Name</label>' +
    '<input id="co-name" autocomplete="name" placeholder="Enter your name" value="' + esc(state.profile.name || '') + '"></div>' +
    '<div class="field"><label for="co-phone">Phone Number</label>' +
    '<input id="co-phone" autocomplete="tel" inputmode="tel" placeholder="01XXXXXXXXX" value="' + esc(state.profile.phone || '') + '"></div>' +
    '<ol class="checkout-trust" aria-label="How payment works">' +
    '<li><b>1</b><span>Pay</span></li>' +
    '<li><b>2</b><span>We verify</span></li>' +
    '<li><b>3</b><span>Drive access opens</span></li></ol>' +
     '<button class="btn btn-primary btn-block place-order" id="pay-now"' + ((payNumber && !orderingPaused)?'':' disabled aria-disabled="true"') + '>' +
    '<span>' + (orderingPaused ? 'Ordering Paused' : (payNumber?'Place order':'Payment coming soon')) + '</span>' + icon('arrow-right', 18) + '</button>' +
    '<p class="checkout-note">After you submit, your order will stay <b>in verification</b>. Drive access opens here after payment confirmation.</p>' +
    '</form>';
  return checkoutTopHtml() + '<main class="wrap checkout-wrap">' + html + footerHtml() + '</main>' + bottomNavHtml('cart');
}
function bindCheckout() {
  bindChrome();
  $$('[data-pay-method]').forEach((b) => b.onclick = () => {
    /* v83: no directional page slide here — sliding the whole
       checkout form offset the green selected state sideways */
    state.checkoutMethod = b.getAttribute('data-pay-method');
    const keep = {
      name: $('#co-name').value, phone: $('#co-phone').value,
      sender: $('#co-sender').value, trx: $('#co-trx').value,
    };
    render();
    $('#co-name').value = keep.name; $('#co-phone').value = keep.phone;
    $('#co-sender').value = keep.sender; $('#co-trx').value = keep.trx;
  });
  const pasteBtn = $('#paste-trx');
  if (pasteBtn) pasteBtn.onclick = async () => {
    try {
      const t = await navigator.clipboard.readText();
      if (t) {
        $('#co-trx').value = t.trim();
        const original = pasteBtn.innerHTML;
        pasteBtn.classList.add('copied');
        pasteBtn.innerHTML = icon('check', 15) + 'Pasted';
        setTimeout(() => { pasteBtn.classList.remove('copied'); pasteBtn.innerHTML = original; }, 1500);
      }
    } catch (e) { $('#co-trx').focus(); }
  };
  const copyBtn = $('#copy-pay-number');
  if (copyBtn) copyBtn.onclick = () => copyWithMorph(copyBtn, state.settings[state.checkoutMethod] || '', 'Number copied');
  const form = $('#checkout-form');
  if (!form) return;
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (state.orderSubmitting) return;
    state.orderSubmitting = true;
    const btn = $('#pay-now');
    const errBox = $('#checkout-error');
    errBox.innerHTML = '';
    const orderAnim = startOrderAnim(btn);
    try {
      const data = await api('/api/orders', {
        method: 'POST',
        body: {
          name: $('#co-name').value, phone: $('#co-phone').value,
          method: state.checkoutMethod, sender: $('#co-sender').value,
          trxId: $('#co-trx').value,
          items: state.cart.map((x) => ({ productId: x.id, plan: x.plan })),
          idempotencyKey: state.checkoutKey || (state.checkoutKey = 'ck-' + Date.now() + '-' + Math.random().toString(36).slice(2)),
        },
      });
      state.profile = { name: $('#co-name').value.trim(), phone: $('#co-phone').value.trim() };
      saveLocal('ds_profile', state.profile);
      if (!state.myOrders.some((o) => o.code === data.order.code)) {
        state.myOrders.unshift({ code: data.order.code, phone: state.profile.phone });
        saveLocal('ds_my_orders', state.myOrders);
      }
      state.cart = []; saveLocal('ds_cart', state.cart);
      state.checkoutKey = null;
      state.lastOrder = data.order;
      await orderAnim.succeed();
      state.orderSubmitting = false;
      location.hash = '#/order-done';
    } catch (err) {
      await orderAnim.fail();
      state.orderSubmitting = false;
      errBox.innerHTML = '<div class="error-box shake">' + esc(err.message) + '</div>';
      if (btn && !REDUCED_MOTION) { btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake'); }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };
}
function orderDoneHtml() {
  const o = state.lastOrder;
  if (!o) { location.hash = '#/orders'; return pageShell('account', ''); }
  const html = stepsHtml(3) +
    '<div class="panel success-hero rise"><div class="success-ring">' + icon('check', 40) + '</div>' +
    '<h1 style="color:var(--navy);margin:0 0 8px;font-size:24px">Order Received!</h1>' +
    '<p style="color:var(--muted);font-weight:600;margin:0 0 18px">Your payment is being verified. Once confirmed, your Drive access will open in <b>My Downloads</b>.</p>' +
    '<div class="order-code">' + esc(o.code) +
    '<button class="copy-btn" id="copy-order-code">' + icon('copy', 15) + 'Copy</button></div>' +
    '<p style="color:var(--muted);font-weight:600;font-size:13.5px;margin:14px 0 0">Save this order code. With your phone number you can find your order on any device.</p>' +
    '<div style="display:flex;gap:11px;margin-top:20px;flex-wrap:wrap">' +
    '<a class="btn btn-primary" href="#/downloads" style="flex:1">My Downloads</a>' +
    '<a class="btn btn-ghost" href="#/products" style="flex:1">Continue Shopping</a></div></div>' +
    '<div style="margin-top:16px">' + orderCardHtml(o) + '</div>';
  return pageShell('account', html);
}
function bindOrderDone() {
  bindChrome();
  const b = $('#copy-order-code');
  if (b) b.onclick = () => copyWithMorph(b, state.lastOrder.code, 'Order code copied');
}

/* ---------- orders / downloads / account ---------- */
function statusPill(status) {
  if (status === 'confirmed') return '<span class="status-pill status-confirmed">' + icon('check', 13) + 'Confirmed</span>';
  if (status === 'rejected') return '<span class="status-pill status-rejected">' + icon('x', 13) + 'Rejected</span>';
  return '<span class="status-pill status-pending">' + icon('clock', 13) + 'Verifying</span>';
}
function fmtDate(ts) {
  return new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
function orderCardHtml(o) {
  let html = '<div class="panel order-card"><div class="order-head"><b>' + esc(o.code) + '</b>' + statusPill(o.status) +
    '<span style="margin-left:auto;font-weight:900;color:var(--navy)">' + taka(o.total) + '</span></div>' +
    '<div class="order-meta">' + fmtDate(o.createdAt) + ' • ' + esc(o.payment.method) + ' • TrxID ' + esc(o.payment.trxId) + '</div>' +
    '<div style="margin-top:12px;display:grid;gap:9px">' +
    o.items.map((it) =>
      '<div style="display:flex;align-items:center;gap:11px"><span class="cart-thumb" style="width:56px;height:42px">' +
      appIconArt({ image: it.image, art: it.art, name: it.name }) + '</span>' +
      '<span style="font-weight:800;color:var(--navy);font-size:14px;flex:1">' + esc(displayName(it.name)) +
      '<small style="display:block;color:var(--muted);font-weight:700">' + esc(it.planLabel || '1 Year') + '</small></span>' +
      '<span style="font-weight:800;color:var(--muted)">' + taka(it.price) + '</span></div>'
    ).join('') + '</div>';
  if (o.status === 'confirmed') {
    html += '<p class="term-label granted">[ ACCESS GRANTED ]</p>' + o.items.filter((it) => it.driveLink).map((it) =>
      '<a class="btn drive-btn" href="' + esc(it.downloadUrl || it.driveLink) + '" target="_blank" rel="noopener">' +
      icon('download', 19) + (it.directDownload ? 'Download App' : 'Open Drive Access') +
      (o.items.length > 1 ? ' — ' + esc(displayName(it.name)) : '') + '</a>'
    ).join('');
  } else if (o.status === 'pending') {
    html += '<p style="color:var(--muted);font-weight:600;font-size:13.5px;margin:13px 0 0">Drive access will appear here after payment confirmation.</p>';
  } else {
    html += '<p style="color:#ff6b7a;font-weight:700;font-size:13.5px;margin:13px 0 0">This order was rejected. Please contact support if you already paid.</p>';
  }
  return html + '</div>';
}
async function fetchMyOrders() {
  const out = [];
  for (const rec of state.myOrders) {
    try {
      const data = await api('/api/orders/lookup', { method: 'POST', body: { code: rec.code, phone: rec.phone } });
      out.push(data.order);
    } catch (e) { /* order gone (e.g. data reset) — skip silently */ }
  }
  return out;
}
function findOrderHtml() {
  return '<div class="panel" style="margin-bottom:16px"><h3 style="margin:0 0 6px;color:var(--navy)">Find My Order</h3>' +
    '<p style="color:var(--muted);font-weight:600;margin:0 0 14px;font-size:14px">Ordered on another phone? Enter your order code and phone number.</p>' +
    '<div id="find-error"></div>' +
    '<div class="field"><label for="find-code">Order Code</label><input id="find-code" placeholder="AS-XXXXXXXX" autocapitalize="characters"></div>' +
    '<div class="field"><label for="find-phone">Phone Number</label><input id="find-phone" inputmode="tel" placeholder="01XXXXXXXXX" value="' + esc(state.profile.phone || '') + '"></div>' +
    '<button class="btn btn-primary btn-block" id="find-go">Find Order</button></div>';
}
function bindFindOrder() {
  const btn = $('#find-go');
  if (!btn) return;
  btn.onclick = async () => {
    const done = morphButton(btn, 'Found');
    try {
      const code = $('#find-code').value.trim().toUpperCase();
      const phone = $('#find-phone').value.trim();
      const data = await api('/api/orders/lookup', { method: 'POST', body: { code, phone } });
      if (!state.myOrders.some((o) => o.code === data.order.code)) {
        state.myOrders.unshift({ code: data.order.code, phone });
        saveLocal('ds_my_orders', state.myOrders);
      }
      done(true); toast('Order found');
      setTimeout(render, REDUCED_MOTION ? 60 : 650);
    } catch (err) {
      playSfx('error'); done(false);
      if (!REDUCED_MOTION) { btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake'); }
      $('#find-error').innerHTML = '<div class="error-box">' + esc(err.message) + '</div>';
    }
  };
}
async function ordersPageHtml(downloadsOnly) {
  const orders = await fetchMyOrders();
  const list = downloadsOnly ? orders.filter((o) => o.status === 'confirmed') : orders;
  let html = '<h1 class="page-title">' + (downloadsOnly ? 'My Downloads' : 'My Orders') + '</h1>' +
    '<p class="page-sub">' + (downloadsOnly
      ? 'Your confirmed apps — open Drive access anytime.'
      : 'Track your orders and payment status.') + '</p>' + findOrderHtml();
  if (!list.length) {
    html += '<div class="panel empty"><div class="empty-icon">' + icon(downloadsOnly ? 'download' : 'package', 32) + '</div>' +
      '<h3>' + (downloadsOnly ? 'No downloads yet' : 'No orders yet') + '</h3>' +
      '<p>' + (downloadsOnly
        ? 'When your payment is confirmed, your Drive access will appear here.'
        : 'Your orders will appear here after checkout.') + '</p>' +
      '<a class="btn btn-primary" href="#/products" style="margin-top:14px">Explore Store</a></div>';
  } else {
    html += list.map(orderCardHtml).join('');
  }
  return pageShell('account', html);
}
async function accountHtml() {
  const orders = await fetchMyOrders();
  const name = state.profile.name || (orders[0] && orders[0].customer.name) || 'Guest';
  const phone = state.profile.phone || (orders[0] && orders[0].customer.phone) || '';
  const quick = [
    ['#/orders', 'package', 'My Orders'], ['#/wishlist', 'heart', 'Wishlist'],
    ['#/downloads', 'download', 'Downloads'], ['#/support', 'message-circle', 'Support'],
  ];
  let html = '<h1 class="page-title">My Account</h1><p class="page-sub">Manage your account easily</p>' +
    '<div class="panel profile-card"><div class="avatar">' + esc((name || 'G').trim().charAt(0).toUpperCase()) + '</div>' +
    '<div><div style="font-size:20px;font-weight:900;color:var(--navy)">' + esc(name) + '</div>' +
    '<div style="color:var(--muted);font-weight:700">' + esc(phone || 'No phone saved yet') + '</div>' +
    '<div style="color:var(--muted);font-weight:700;font-size:13.5px;margin-top:3px">' + orders.length + ' order' + (orders.length === 1 ? '' : 's') + '</div></div></div>' +
    '<h2 style="color:var(--navy);font-size:19px;margin:24px 0 12px">Quick Access</h2>' +
    '<div class="quick-grid">' + quick.map(([href, ic, label]) =>
      '<a class="quick-tile" href="' + href + '"><span class="cat-icon">' + icon(ic, 24) + '</span><span>' + label + '</span></a>').join('') + '</div>';
  if (orders.length) {
    html += '<div class="section-head" style="margin-top:26px"><h2 style="font-size:19px">Recent Orders</h2><div class="spacer"></div>' +
      '<a class="view-all" href="#/orders">View All ' + icon('arrow-right', 17) + '</a></div>' +
      orders.slice(0, 3).map(orderCardHtml).join('');
  } else {
    html += '<div style="margin-top:22px">' + findOrderHtml() + '</div>';
  }
  if (state.admin) {
    html += '<a class="btn btn-primary btn-block" href="#/admin" style="margin-top:18px;padding:15px">' + icon('shield', 18) + 'Open Admin Panel</a>';
  }
  return pageShell('account', html);
}
function wishlistHtml() {
  const items = state.wishlist.map(productById).filter(Boolean);
  let html = '<h1 class="page-title">Wishlist</h1><p class="page-sub">Apps you saved for later</p>';
  if (!items.length) {
    html += '<div class="panel empty"><div class="empty-icon">' + icon('heart', 32) + '</div>' +
      '<h3>Your wishlist is empty</h3><p>Save apps from their page to find them here.</p>' +
      '<a class="btn btn-primary" href="#/products" style="margin-top:14px">Explore Store</a></div>';
  } else {
    html += '<div class="grid">' + items.map(cardHtml).join('') + '</div>';
  }
  return pageShell('account', html);
}
function supportHtml() {
  const s = state.settings;
  const wa = (s.supportWhatsApp || '').replace(/\D/g, '');
  let html = '<h1 class="page-title">Support</h1><p class="page-sub">We are here to help you</p>' +
    '<div class="panel"><h3 style="margin:0 0 10px;color:var(--navy)">How buying works</h3>' +
    '<ul class="includes">' +
    '<li>' + icon('check', 20) + 'Choose an app and tap Buy Now.</li>' +
    '<li>' + icon('check', 20) + 'Send Money with bKash, Nagad or Rocket to the number shown at checkout.</li>' +
    '<li>' + icon('check', 20) + 'Enter your sender number and TrxID, then submit.</li>' +
    '<li>' + icon('check', 20) + 'After payment confirmation, your Drive access opens in My Downloads.</li></ul></div>';
  html += '<div style="margin-top:16px;display:grid;gap:11px">' +
    accordionHtml('When do I get the Drive access?',
      '<p class="details-text" style="margin:0">You will get it after payment confirmation. Until then, your order stays in verification and the Drive button stays hidden. After confirmation, it opens in your downloads.</p>', true) +
    accordionHtml('I paid but my order is still pending. What now?',
      '<p class="details-text" style="margin:0">Please wait a little for verification. If it stays pending, contact support with your order code and TrxID so it can be checked quickly.</p>', false) +
    accordionHtml('I ordered on another phone. How do I find my order?',
      '<p class="details-text" style="margin:0">Go to My Orders and use Find My Order with your order code and the phone number you ordered with.</p>', false) +
    '</div>';
  if (wa) {
    html += '<a class="btn btn-primary btn-block" style="margin-top:16px;padding:16px" target="_blank" rel="noopener" href="https://wa.me/' + wa + '">' +
      '<span class="bell-wiggle">' + icon('message-circle', 19) + '</span>Chat on WhatsApp</a>';
  } else {
    html += '<div class="warn-box" style="margin-top:16px">' + icon('clock', 20) +
      '<span>Support WhatsApp number is not set yet. The store owner can add it from Admin → Settings.</span></div>';
  }
  return pageShell('account', html);
}

/* ---------- admin ---------- */
async function loadAdminData() {
  state.adminData = await api('/api/admin/state');
  // keep storefront data fresh too
  state.products = state.adminData.products.map((p) => { const c = { ...p }; delete c.driveLink; return c; });
  state.categories = state.adminData.categories;
}
function adminLoginHtml() {
  return '<div class="login-wrap"><div class="panel login-panel">' +
    '<div style="display:flex;justify-content:center;margin-bottom:8px">' + logoHtml() + '</div>' +
    '<h1 style="text-align:center;color:var(--navy);font-size:23px;margin:14px 0 4px">Admin Login</h1>' +
    '<p style="text-align:center;color:var(--muted);font-weight:600;margin:0 0 20px">Enter the admin password to continue.</p>' +
    '<div id="login-error"></div>' +
    '<form id="login-form"><div class="field"><label for="admin-password">Password</label>' +
    '<input id="admin-password" type="password" autocomplete="current-password" placeholder="Admin password"></div>' +
    '<button class="btn btn-primary btn-block" id="login-btn" style="padding:15px">Login</button></form>' +
    '<a href="#/" style="display:flex;align-items:center;justify-content:center;min-height:44px;text-align:center;margin-top:10px;color:var(--blue);font-weight:800">← Back to store</a>' +
    '</div></div>';
}
function bindAdminLogin() {
  $('#login-form').onsubmit = async (e) => {
    e.preventDefault();
    const btn = $('#login-btn');
    const done = morphButton(btn, 'Welcome');
    try {
      await api('/api/admin/login', { method: 'POST', body: { password: $('#admin-password').value } });
      state.admin = true; done(true);
      toast('Welcome back, Admin');
      setTimeout(render, REDUCED_MOTION ? 60 : 650);
    } catch (err) {
      playSfx('error'); done(false);
      if (!REDUCED_MOTION) { btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake'); }
      $('#login-error').innerHTML = '<div class="error-box">' + esc(err.message) + '</div>';
    }
  };
}
function adminShellHtml(inner) {
  const d = state.adminData;
  const pending = d ? d.stats.pendingOrders : 0;
  const nav = [
    ['dashboard', 'layout-dashboard', 'Dashboard'],
    ['products', 'shopping-bag', 'Apps'],
    ['orders', 'package', 'Orders'],
    ['settings', 'settings', 'Settings'],
  ];
  return '<div class="admin-shell"><aside class="admin-side">' + logoHtml() +
    '<nav class="admin-nav">' + nav.map(([key, ic, label]) =>
      '<a href="#/admin" data-admin-view="' + key + '" class="' + (state.adminView === key ? 'active' : '') + '">' +
      icon(ic, 20) + label + (key === 'orders' && pending ? '<span class="admin-badge">' + pending + '</span>' : '') + '</a>'
    ).join('') +
    '<a href="#/">' + icon('home', 20) + 'View Store</a>' +
    '<a href="#/admin" id="admin-logout">' + icon('log-out', 20) + 'Logout</a>' +
    '</nav></aside><main class="admin-main">' + inner + '</main></div>';
}
function bindAdminShell() {
  $$('[data-admin-view]').forEach((a) => a.onclick = (e) => {
    e.preventDefault();
    state.adminView = a.getAttribute('data-admin-view');
    render();
  });
  const out = $('#admin-logout');
  if (out) out.onclick = async (e) => {
    e.preventDefault();
    await api('/api/admin/logout', { method: 'POST' });
    state.admin = false; state.adminData = null;
    clearInterval(adminNotify.timer); adminNotify.started = false; adminNotify.fresh = [];
    toast('Logged out');
    location.hash = '#/';
  };
}
function adminDashboardHtml() {
  const d = state.adminData, st = d.stats;
  const cards = [
    ['wallet', 'Total Sales', taka(st.totalSales)],
    ['package', 'Total Orders', st.totalOrders],
    ['clock', 'Pending Orders', st.pendingOrders],
  ];
  let html = '<h1>Dashboard</h1><p class="sub">Welcome back, Admin!</p>' +
    '<div class="stat-grid">' + cards.map(([ic, label, value]) =>
      '<div class="stat-card"><div class="stat-icon">' + icon(ic, 23) + '</div>' +
      '<div class="stat-label">' + label + '</div><div class="stat-value">' + value + '</div></div>').join('') + '</div>' +
    '';
  const pending = d.orders.filter((o) => o.status === 'pending');
  if (pending.length) {
    html += '<h2 style="color:var(--navy);margin:26px 0 12px;font-size:20px">Waiting for Payment Confirmation (' + pending.length + ')</h2>' +
      pending.slice(0, 5).map(adminOrderCardHtml).join('');
  }
  return adminShellHtml(html);
}
function adminOrderCardHtml(o) {
  let html = '<div class="panel order-card"><div class="order-head"><b>' + esc(o.code) + '</b>' + statusPill(o.status) +
    '<span style="margin-left:auto;font-weight:900;color:var(--navy)">' + taka(o.total) + '</span></div>' +
    '<div class="order-meta">' + fmtDate(o.createdAt) + ' • ' + esc(o.customer.name) + ' • ' + esc(o.customer.phone) + '</div>' +
    '<div class="order-meta">Payment: <b>' + esc(o.payment.method) + '</b> • Sender ' + esc(o.payment.sender) + ' • TrxID <b>' + esc(o.payment.trxId) + '</b></div>' +
    '<div style="margin-top:10px;display:grid;gap:7px">' + o.items.map((it) =>
      '<div style="display:flex;gap:10px;align-items:center"><span class="cart-thumb" style="width:52px;height:38px">' +
      appIconArt({ image: it.image, art: it.art, name: it.name }) + '</span>' +
      '<span style="font-weight:800;color:var(--navy);font-size:14px;flex:1">' + esc(displayName(it.name)) + '</span>' +
      '<span style="font-weight:800;color:var(--muted)">' + taka(it.price) + '</span></div>').join('') + '</div>' +
    '<div style="display:flex;gap:9px;margin-top:15px;flex-wrap:wrap">';
  if (o.status !== 'confirmed') {
    html += '<button class="small-btn green" data-order-status="confirmed" data-order-id="' + o.id + '" style="padding:11px 18px">' + icon('check', 16) + 'Payment Confirm</button>';
  }
  if (o.status === 'confirmed') {
    html += '<button class="small-btn amber" data-order-status="pending" data-order-id="' + o.id + '" style="padding:11px 18px">Revoke Access</button>';
  }
  if (o.status !== 'rejected') {
    html += '<button class="small-btn red" data-order-status="rejected" data-order-id="' + o.id + '" style="padding:11px 18px">' + icon('x', 16) + 'Reject</button>';
  } else {
    html += '<button class="small-btn grey" data-order-status="pending" data-order-id="' + o.id + '" style="padding:11px 18px">Move to Pending</button>';
  }
  html += '<a class="small-btn blue" style="padding:11px 18px" target="_blank" rel="noopener" href="https://wa.me/' +
    esc(o.customer.phone.replace(/\D/g, '').replace(/^0/, '880')) + '">' + icon('message-circle', 16) + 'WhatsApp Customer</a>';
  return html + '</div></div>';
}
function bindAdminOrders() {
  $$('[data-order-status]').forEach((b) => b.onclick = async () => {
    const status = b.getAttribute('data-order-status');
    const id = b.getAttribute('data-order-id');
    const doIt = async () => {
      try {
        await api('/api/admin/orders/' + id + '/status', { method: 'POST', body: { status } });
        toast(status === 'confirmed' ? 'Payment confirmed — Drive access opened for the customer'
          : status === 'rejected' ? 'Order rejected' : 'Access revoked — order is pending again');
        await loadAdminData();
        render();
      } catch (err) { toast(err.message); }
    };
    if (status === 'rejected') confirmModal('Reject this order?', 'The customer will not get Drive access for this order.', 'Reject Order', doIt);
    else doIt();
  });
}
function adminOrdersHtml() {
  const d = state.adminData;
  const filters = [['all', 'All'], ['pending', 'Pending'], ['confirmed', 'Confirmed'], ['rejected', 'Rejected']];
  const list = d.orders.filter((o) => state.orderFilter === 'all' || o.status === state.orderFilter);
  let html = '<h1>Orders</h1><p class="sub">Confirm payment to open Drive access for the customer.</p>' +
    '<div class="filter-row">' + filters.map(([key, label]) =>
      '<button class="chip' + (state.orderFilter === key ? ' active' : '') + '" data-order-filter="' + key + '">' + label +
      ' (' + (key === 'all' ? d.orders.length : d.orders.filter((o) => o.status === key).length) + ')</button>').join('') + '</div>';
  html += list.length ? list.map(adminOrderCardHtml).join('')
    : '<div class="panel empty"><div class="empty-icon">' + icon('package', 32) + '</div><h3>No orders here</h3><p>Orders will appear here after customers check out.</p></div>';
  return adminShellHtml(html);
}
function filterAdminApps(products, query) {
  const q = String(query || '').trim().toLowerCase();
  const list = Array.isArray(products) ? products : [];
  if (!q) return list.slice();
  return list.filter((p) => String((p && p.name) || '').toLowerCase().includes(q));
}
function adminAppRowHtml(p) {
  const d = state.adminData;
  const cat = d.categories.find((c) => c.id === p.categoryId);
  return '<div class="admin-app-row"><span class="admin-app-logo">' + productArt(p) + '</span>' +
    '<div class="admin-app-text"><b>' + esc(displayName(p)) + '</b>' +
    '<span>' + esc(cat ? cat.name : '') + (p.featured ? ' \u2022 Featured' : '') + '</span>' +
    '<span>' + taka(p.price) + ' / year \u2022 ' + taka(p.lifetimePrice || 0) + ' lifetime</span>' +
    '<span>' + (p.stock ? 'Active' : 'Out of stock') + ' \u2022 ' +
    (p.driveLink ? 'Drive link set' : 'Drive link not set') + '</span></div>' +
    '<div class="admin-app-actions">' +
    '<button class="small-btn blue" data-edit-product="' + p.id + '">' + icon('pencil', 15) + 'Edit</button>' +
    '<button class="small-btn red" data-del-product="' + p.id + '" aria-label="Delete ' + esc(displayName(p)) + '">' + icon('trash', 15) + 'Delete</button>' +
    '</div></div>';
}
function adminAppListHtml() {
  const d = state.adminData;
  const list = filterAdminApps(d.products, state.adminAppSearch);
  if (!list.length) {
    return '<div class="panel empty admin-no-apps"><div class="empty-icon">' + icon('search', 32) + '</div>' +
      '<h3>No apps found</h3><p>No app name matches \u201c' + esc(state.adminAppSearch.trim()) + '\u201d. Clear the search to see all apps.</p></div>';
  }
  return list.map(adminAppRowHtml).join('');
}
function adminAppCountText() {
  const total = state.adminData.products.length;
  const shown = filterAdminApps(state.adminData.products, state.adminAppSearch).length;
  return state.adminAppSearch.trim() ? shown + ' of ' + total + ' apps' : total + ' apps';
}
function adminProductsHtml() {
  let html = '<div class="admin-head"><div><h1>Apps</h1>' +
    '<p class="sub" id="admin-app-count">' + adminAppCountText() + '</p></div>' +
    '<button class="btn btn-primary" id="add-product-btn">' + icon('plus', 18) + 'Add App</button></div>' +
    '<div class="admin-app-search search-bar"><span class="search-ic">' + icon('search', 20) + '</span>' +
    '<input id="admin-app-search" type="text" inputmode="search" autocomplete="off" placeholder="Search apps by name" aria-label="Search apps by name" value="' + esc(state.adminAppSearch) + '">' +
    '<button type="button" class="admin-search-clear" id="admin-app-search-clear" aria-label="Clear search"' +
    (state.adminAppSearch ? '' : ' hidden') + '>' + icon('x', 17) + '</button></div>' +
    '<div class="admin-app-list" id="admin-app-list">' + adminAppListHtml() + '</div>';
  return adminShellHtml(html);
}
function productFormHtml(p) {
  const d = state.adminData;
  const isNew = !p;
  p = p || { name: '', categoryId: d.categories[0] ? d.categories[0].id : '', price: 100, lifetimePrice: 300, oldPrice: '', details: '', includes: ['Premium App Access', 'Drive Access After Payment Confirmation'], driveLink: '', stock: true, featured: false, art: 'generic', image: '' };
  return '<h3>' + (isNew ? 'Add App' : 'Edit App') + '</h3>' +
    '<form id="product-form"><div id="product-error"></div>' +
    '<div class="field"><label>App Name</label><input id="pf-name" value="' + esc(displayName(p)) + '" placeholder="e.g. CapCut Pro"></div>' +
    '<div class="field"><label>Category</label><select id="pf-category">' +
    d.categories.map((c) => '<option value="' + c.id + '"' + (p.categoryId === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>').join('') + '</select></div>' +
    '<div class="form-grid">' +
    '<div class="field"><label>1 Year Price (৳)</label><input id="pf-price" type="number" min="0" inputmode="numeric" value="' + esc(p.price) + '"></div>' +
    '<div class="field"><label>Lifetime Price (৳)</label><input id="pf-lifetime-price" type="number" min="0" inputmode="numeric" value="' + esc(p.lifetimePrice || '') + '"></div>' +
    '</div>' +
    '<div class="field"><label>Real app icon / logo (upload PNG, JPG or WebP)</label><p class="field-hint">Upload the real icon here. It replaces the generic preview everywhere. Square image works best.</p>' +
    '<input id="pf-image-file" type="file" accept="image/png,image/jpeg,image/webp">' +
    (p.image ? '<div style="margin-top:10px" class="cart-thumb">' + productArt(p) + '</div>' : '') + '</div>' +
    '<div class="field"><label>Details</label><textarea id="pf-details" rows="3" placeholder="What the customer gets...">' + esc(cleanDetails(p.details || '')) + '</textarea></div>' +
    '<div class="field"><label>Google Drive Link (hidden until payment confirmation)</label>' +
    '<input id="pf-drive" value="' + esc(p.driveLink || '') + '" placeholder="https://drive.google.com/..."></div>' +
    '<div class="switch-row"><span>Featured on home (max 5 shown)</span>' +
    '<button type="button" class="switch' + (p.featured ? ' on' : '') + '" id="pf-featured" aria-label="Featured"></button></div>' +
    '<div class="switch-row"><span>In Stock (visible &amp; buyable)</span>' +
    '<button type="button" class="switch' + (p.stock ? ' on' : '') + '" id="pf-stock" aria-label="In stock"></button></div>' +
    '<div style="display:flex;gap:10px;margin-top:18px"><button type="button" class="btn btn-ghost" id="pf-cancel" style="flex:1">Cancel</button>' +
    '<button class="btn btn-primary" id="pf-save" style="flex:1">' + (isNew ? 'Add App' : 'Save Changes') + '</button></div></form>';
}
function bindProductForm(existing) {
  let imageData = existing ? (existing.image || '') : '';
  let stock = existing ? !!existing.stock : true;
  let featured = existing ? !!existing.featured : false;
  const featuredBtn = $('#pf-featured');
  if (featuredBtn) featuredBtn.onclick = () => { featured = !featured; featuredBtn.classList.toggle('on', featured); };
  const stockBtn = $('#pf-stock');
  stockBtn.onclick = () => { stock = !stock; stockBtn.classList.toggle('on', stock); };
  $('#pf-cancel').onclick = closeModal;
  $('#pf-image-file').onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 1800000) { toast('Image is too large — please use one under 1.8 MB'); return; }
    const reader = new FileReader();
    reader.onload = () => { imageData = reader.result; toast('Image ready'); };
    reader.readAsDataURL(file);
  };
  $('#product-form').onsubmit = async (e) => {
    e.preventDefault();
    const btn = $('#pf-save');
    btn.disabled = true; btn.textContent = 'Saving…';
    const body = {
      name: $('#pf-name').value, categoryId: $('#pf-category').value, art: existing ? (existing.art || 'generic') : 'generic',
      price: Number($('#pf-price').value), lifetimePrice: Number($('#pf-lifetime-price').value) || 0,
      oldPrice: existing ? (Number(existing.oldPrice) || 0) : 0,
      details: $('#pf-details').value,
      includes: existing && existing.includes ? existing.includes : ['Premium App Access', 'Drive Access After Payment Confirmation'],
      driveLink: $('#pf-drive').value, image: imageData, stock, featured,
    };
    try {
      if (existing) await api('/api/admin/products/' + existing.id, { method: 'PUT', body });
      else await api('/api/admin/products', { method: 'POST', body });
      closeModal();
      toast(existing ? 'App saved' : 'App added');
      await loadAdminData();
      render();
    } catch (err) {
      $('#product-error').innerHTML = '<div class="error-box">' + esc(err.message) + '</div>';
      btn.disabled = false; btn.textContent = existing ? 'Save Changes' : 'Add App';
    }
  };
}
function bindAdminProductActions() {
  $$('[data-edit-product]').forEach((b) => b.onclick = () => {
    const p = state.adminData.products.find((x) => x.id === b.getAttribute('data-edit-product'));
    openModal(productFormHtml(p)); bindProductForm(p);
  });
  $$('[data-del-product]').forEach((b) => b.onclick = () => {
    const p = state.adminData.products.find((x) => x.id === b.getAttribute('data-del-product'));
    confirmModal('Delete app?', '"' + p.name + '" will be removed from the store.', 'Delete', async () => {
      await api('/api/admin/products/' + p.id, { method: 'DELETE' });
      toast('App deleted');
      await loadAdminData(); render();
    });
  });
}
function refreshAdminAppList() {
  const list = $('#admin-app-list');
  if (!list) return;
  list.innerHTML = adminAppListHtml();
  const count = $('#admin-app-count');
  if (count) count.textContent = adminAppCountText();
  const clear = $('#admin-app-search-clear');
  if (clear) clear.hidden = !state.adminAppSearch;
  bindAdminProductActions();
}
function bindAdminProducts() {
  $('#add-product-btn').onclick = () => { openModal(productFormHtml(null)); bindProductForm(null); };
  const search = $('#admin-app-search');
  if (search) search.oninput = () => { state.adminAppSearch = search.value; refreshAdminAppList(); };
  const clear = $('#admin-app-search-clear');
  if (clear) clear.onclick = () => {
    state.adminAppSearch = '';
    if (search) { search.value = ''; search.focus(); }
    refreshAdminAppList();
  };
  bindAdminProductActions();
}
function adminSettingsHtml() {
  const s = state.adminData.settings;
  const tab = state.settingsTab;
  const tabs = [['general', 'General'], ['payment', 'Payment'], ['backup', 'Backup']];
  let body = '';
  if (tab === 'general') {
    body = '<div class="field"><label>Store Name</label><input id="set-storeName" value="' + esc(s.storeName) + '"></div>' +
      '<div class="field"><label>Tagline</label><input id="set-tagline" value="' + esc(s.tagline) + '"></div>' +
      '<div class="field"><label>Support WhatsApp Number</label><input id="set-supportWhatsApp" value="' + esc(s.supportWhatsApp) + '" placeholder="8801XXXXXXXXX"></div>' +
      '<div class="form-grid">' +
      '<div class="field"><label>Bundle: any 5 apps (৳)</label><input id="set-bundle5Price" type="number" min="0" inputmode="numeric" value="' + esc(s.bundle5Price == null ? 100 : s.bundle5Price) + '"></div>' +
      '<div class="field"><label>Bundle: any 15 apps (৳)</label><input id="set-bundle15Price" type="number" min="0" inputmode="numeric" value="' + esc(s.bundle15Price == null ? 300 : s.bundle15Price) + '"></div></div>' +
      '<p style="color:var(--muted);font-weight:600">Bundle prices apply to the 1 Year plan.</p>';
  } else if (tab === 'payment') {
    body = '<p style="color:var(--muted);font-weight:600;margin-top:0">Customers send money to these numbers at checkout. Leave a number empty to hide that method\'s number.</p>' +
      '<div class="field"><label>bKash Number (Send Money)</label><input id="set-bkash" value="' + esc(s.bkash) + '" placeholder="01XXXXXXXXX"></div>' +
      '<div class="field"><label>Nagad Number (Send Money)</label><input id="set-nagad" value="' + esc(s.nagad) + '" placeholder="01XXXXXXXXX"></div>' +
      '<div class="field"><label>Rocket Number (Send Money)</label><input id="set-rocket" value="' + esc(s.rocket) + '" placeholder="01XXXXXXXXX"></div>';
  }
  const tabsHtml = '<div class="tabs">' + tabs.map(([key, label]) =>
    '<button class="tab' + (tab === key ? ' active' : '') + '" data-settings-tab="' + key + '">' + label + '</button>').join('') + '</div>';
  if (tab === 'backup') {
    const backupHtml = '<h1>Settings</h1><p class="sub">Manage your store settings</p>' +
      '<div class="panel">' + tabsHtml +
      '<div class="backup-box"><h2>Backup &amp; Restore</h2>' +
      '<p>Download one file with all apps, Drive links, payment numbers, orders and settings. Keep it safe — it contains your Drive links.</p>' +
      '<a class="btn btn-primary btn-block backup-btn" id="backup-download" href="/api/admin/backup" download>' +
      icon('download', 19) + 'Download Backup</a>' +
      '<div class="field" style="margin-top:22px"><label>Restore from backup file</label>' +
      '<input id="restore-file" type="file" accept="application/json,.json"></div>' +
      '<div id="restore-error"></div>' +
      '<button class="btn btn-ghost btn-block backup-btn" id="restore-btn" disabled>' +
      icon('upload', 19) + 'Restore Backup</button>' +
      '<p class="backup-note">Restore replaces the current store data with the file. A wrong file changes nothing.</p>' +
      '</div></div>';
    return adminShellHtml(backupHtml);
  }
  const html = '<h1>Settings</h1><p class="sub">Manage your store settings</p>' +
    '<div class="panel">' + tabsHtml +
    '<form id="settings-form"><div id="settings-error"></div>' + body +
    '<button class="btn btn-primary btn-block" id="settings-save" style="margin-top:18px;padding:15px">Save Changes</button></form></div>';
  return adminShellHtml(html);
}
function bindAdminSettings() {
  $$('[data-settings-tab]').forEach((b) => b.onclick = () => { state.settingsTab = b.getAttribute('data-settings-tab'); render(); });
  const restoreFile = $('#restore-file');
  if (restoreFile) {
    let restorePayload = null;
    restoreFile.onchange = () => {
      const file = restoreFile.files[0];
      const btn = $('#restore-btn');
      restorePayload = null; btn.disabled = true;
      $('#restore-error').innerHTML = '';
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          restorePayload = JSON.parse(reader.result);
          btn.disabled = false;
          toast('Backup file ready');
        } catch (e) {
          $('#restore-error').innerHTML = '<div class="error-box">This is not a valid backup file. Nothing was changed.</div>';
        }
      };
      reader.readAsText(file);
    };
    $('#restore-btn').onclick = () => {
      if (!restorePayload) return;
      confirmModal('Restore backup?',
        'Current apps, orders, payment numbers and settings will be replaced with this backup file.',
        'Restore', async () => {
          try {
            const data = await api('/api/admin/restore', { method: 'POST', body: restorePayload });
            toast('Backup restored — ' + data.products + ' apps, ' + data.orders + ' orders');
            await loadAdminData();
            render();
          } catch (err) {
            $('#restore-error').innerHTML = '<div class="error-box">' + esc(err.message) + ' Nothing was changed.</div>';
          }
        });
    };
    return;
  }
  $('#settings-form').onsubmit = async (e) => {
    e.preventDefault();
    const btn = $('#settings-save');
    const done = morphButton(btn, 'Saved');
    const body = {};
    ['bundle5Price', 'bundle15Price'].forEach((k) => {
      const el = $('#set-' + k); if (el) body[k] = Number(el.value);
    });
    ['storeName', 'tagline', 'supportWhatsApp', 'bkash', 'nagad', 'rocket']
      .forEach((k) => { const el = $('#set-' + k); if (el) body[k] = el.value; });
    try {
      const data = await api('/api/admin/settings', { method: 'PUT', body });
      state.settings = { ...state.settings, ...(data.settings || {}) };
      done(true); toast('Settings saved');
      await loadAdminData();
      setTimeout(render, REDUCED_MOTION ? 60 : 650);
    } catch (err) {
      done(false);
      $('#settings-error').innerHTML = '<div class="error-box">' + esc(err.message) + '</div>';
    }
  };
}

/* ---------- v84 admin new-order notifications ----------
   While the admin panel is open we poll a lightweight endpoint
   every 10 seconds. A new order updates the Orders badge at
   once, shows a popup list, plays the select SFX, and — when
   the owner allowed it — fires a browser Notification. On
   entering admin we ask for notification permission once per
   browser session (Allow / Not now). */
const adminNotify = { timer: null, since: 0, known: new Set(), fresh: [], started: false };
function adminNotifyPermissionPrompt() {
  if (!('Notification' in window) || Notification.permission !== 'default') return;
  try { if (sessionStorage.getItem('ds_notify_prompted')) return; } catch (e) {}
  setTimeout(() => {
    if (!state.admin || state.route.name !== 'admin') return;
    if ($('#modal-root').innerHTML) return;
    openModal('<h3>' + icon('bell', 20) + ' New Order Alerts</h3>' +
      '<p>Allow notifications so a new order alerts you instantly, even when this tab is in the background.</p>' +
      '<div style="display:flex;gap:10px;margin-top:18px">' +
      '<button class="btn btn-ghost" style="flex:1" id="notify-later">Not now</button>' +
      '<button class="btn btn-primary" style="flex:1" id="notify-allow">Allow</button></div>');
    const mark = () => { try { sessionStorage.setItem('ds_notify_prompted', '1'); } catch (e) {} };
    $('#notify-later').onclick = () => { mark(); closeModal(); };
    $('#notify-allow').onclick = async () => {
      mark(); closeModal();
      try {
        const result = await Notification.requestPermission();
        toast(result === 'granted' ? 'Order alerts on' : 'Order alerts stay in this panel');
      } catch (e) { /* permission API unavailable — in-panel popup still works */ }
    };
  }, 700);
}
function adminNotifyBadge(pending) {
  if (state.adminData) state.adminData.stats.pendingOrders = pending;
  const link = $('[data-admin-view="orders"]');
  if (!link) return;
  let badge = $('.admin-badge', link);
  if (pending > 0) {
    if (!badge) { badge = document.createElement('span'); badge.className = 'admin-badge'; link.appendChild(badge); }
    badge.textContent = pending;
  } else if (badge) badge.remove();
}
function adminNotifyPopup() {
  if (!adminNotify.fresh.length) return;
  const list = adminNotify.fresh.slice(0, 5).map((o) =>
    '<div class="notify-row"><b>' + esc(o.code) + '</b><span>' +
    esc(o.items.map(displayName).join(', ')) + ' • ' + esc(o.customerName) + '</span>' +
    '<strong>' + taka(o.total) + '</strong></div>').join('');
  openModal('<h3>' + icon('bell', 20) + ' New Order' + (adminNotify.fresh.length > 1 ? 's (' + adminNotify.fresh.length + ')' : '') + '</h3>' +
    '<div class="notify-list">' + list + '</div>' +
    '<div style="display:flex;gap:10px;margin-top:18px">' +
    '<button class="btn btn-ghost" style="flex:1" id="notify-dismiss">Later</button>' +
    '<button class="btn btn-primary" style="flex:1" id="notify-view">View Orders</button></div>');
  $('#notify-dismiss').onclick = closeModal;
  $('#notify-view').onclick = async () => {
    adminNotify.fresh = [];
    closeModal();
    state.adminView = 'orders';
    await loadAdminData();
    render();
  };
}
async function adminNotifyPoll() {
  if (!state.admin || state.route.name !== 'admin') return;
  let data;
  try { data = await api('/api/admin/notifications?since=' + adminNotify.since); }
  catch (e) { return; }
  adminNotify.since = data.now || Date.now();
  adminNotifyBadge(data.pendingOrders);
  const fresh = (data.orders || []).filter((o) => !adminNotify.known.has(o.code));
  if (!fresh.length) return;
  fresh.forEach((o) => adminNotify.known.add(o.code));
  adminNotify.fresh = fresh.concat(adminNotify.fresh);
  playSfx('select');
  if ('Notification' in window && Notification.permission === 'granted') {
    try {
      const n = new Notification('New order — ' + fresh[0].code, {
        body: fresh[0].items.map(displayName).join(', ') + ' • ' + taka(fresh[0].total),
        tag: 'app-store-order-' + fresh[0].code,
      });
      n.onclick = () => { window.focus(); state.adminView = 'orders'; loadAdminData().then(render); n.close(); };
    } catch (e) { /* in-panel popup below still shows */ }
  }
  adminNotifyPopup();
}
function adminNotifyStart() {
  if (!state.adminData) return;
  if (!adminNotify.started) {
    adminNotify.started = true;
    adminNotify.since = state.adminData.orders.reduce(
      (m, o) => Math.max(m, o.createdAt || 0), 0) || Date.now();
    state.adminData.orders.forEach((o) => adminNotify.known.add(o.code));
    adminNotify.timer = setInterval(adminNotifyPoll, 10000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) adminNotifyPoll();
    });
  }
  adminNotifyPermissionPrompt();
}

async function adminPageHtml() {
  if (!state.admin) return adminLoginHtml();
  if (!state.adminData) await loadAdminData();
  if (state.adminView === 'products') return adminProductsHtml();
  if (state.adminView === 'orders') return adminOrdersHtml();
  if (state.adminView === 'settings') return adminSettingsHtml();
  return adminDashboardHtml();
}
function bindAdminPage() {
  if (!state.admin) { bindAdminLogin(); return; }
  adminNotifyStart();
  bindMicroInteractions(document);
  bindAdminShell();
  bindAdminOrders();
  if (state.adminView === 'products') bindAdminProducts();
  if (state.adminView === 'settings') bindAdminSettings();
  $$('[data-order-filter]').forEach((b) => b.onclick = () => { state.orderFilter = b.getAttribute('data-order-filter'); render(); });
}

/* ---------- router ---------- */
function parseRoute() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const query = Object.fromEntries(new URLSearchParams(queryPart || ''));
  const parts = pathPart.split('/').filter(Boolean);
  if (!parts.length) return { name: 'home', params: {}, query };
  if (parts[0] === 'products') return { name: 'products', params: {}, query };
  if (parts[0] === 'product' && parts[1]) return { name: 'detail', params: { id: parts[1] }, query };
  if (parts[0] === 'cart') return { name: 'cart', params: {}, query };
  if (parts[0] === 'checkout') return { name: 'checkout', params: {}, query };
  if (parts[0] === 'order-done') return { name: 'order-done', params: {}, query };
  if (parts[0] === 'orders') return { name: 'orders', params: {}, query };
  if (parts[0] === 'downloads') return { name: 'downloads', params: {}, query };
  if (parts[0] === 'account') return { name: 'account', params: {}, query };
  if (parts[0] === 'wishlist') return { name: 'wishlist', params: {}, query };
  if (parts[0] === 'support') return { name: 'support', params: {}, query };
  if (parts[0] === 'admin') return { name: 'admin', params: {}, query };
  return { name: 'not-found', params: {}, query };
}
let renderSeq = 0;
const ROUTE_ORDER = { home: 0, products: 1, detail: 2, cart: 3, checkout: 4, 'order-done': 5, account: 6, orders: 7, downloads: 8, wishlist: 9, support: 10, admin: 11, 'not-found': 12 };
let lastRouteName = null;
let lastRouteKey = null;
let pendingScrollTop = false;
async function render() {
  const seq = ++renderSeq;
  state.route = parseRoute();
  const app = $('#app');
  const r = state.route;
  try {
    let html, bind;
    if (r.name === 'home') { html = homeHtml(); bind = bindHome; }
    else if (r.name === 'products') { html = productsHtml(); bind = bindProducts; }
    else if (r.name === 'detail') {
      const p = productById(r.params.id);
      if (!p) { html = pageShell('category', '<div class="panel empty" style="margin-top:26px"><div class="empty-icon">' + icon('search', 32) + '</div><h3>App not found</h3><p>It may have been removed.</p><a class="btn btn-primary" href="#/products" style="margin-top:14px">All Apps</a></div>'); bind = bindChrome; }
      else { html = detailHtml(p); bind = () => bindDetail(p); }
    }
    else if (r.name === 'cart') { html = cartHtml(); bind = bindCart; }
    else if (r.name === 'checkout') { html = checkoutHtml(); bind = bindCheckout; }
    else if (r.name === 'order-done') { html = orderDoneHtml(); bind = bindOrderDone; }
    else if (r.name === 'orders') { html = await ordersPageHtml(false); bind = () => { bindChrome(); bindFindOrder(); }; }
    else if (r.name === 'downloads') { html = await ordersPageHtml(true); bind = () => { bindChrome(); bindFindOrder(); }; }
    else if (r.name === 'account') { html = await accountHtml(); bind = () => { bindChrome(); bindFindOrder(); }; }
    else if (r.name === 'wishlist') { html = wishlistHtml(); bind = () => { bindChrome(); bindCards(document); }; }
    else if (r.name === 'support') { html = supportHtml(); bind = () => { bindChrome(); bindAccordions(document); }; }
    else if (r.name === 'admin') { html = await adminPageHtml(); bind = bindAdminPage; }
    else { html = pageShell('home', '<div class="panel empty" style="margin-top:26px"><div class="empty-icon">' + icon('search', 32) + '</div><h3>Page not found</h3><p>This page does not exist.</p><a class="btn btn-primary" href="#/" style="margin-top:14px">Go Home</a></div>'); bind = bindChrome; }
    if (seq !== renderSeq) return;
    app.innerHTML = html;
    document.body.classList.remove('no-scroll');
    /* v65/v77 (Jan): on product detail and cart the floating
       Search slides down out of the way; leaving either page
       it slides back up. Direct landing on detail/cart starts
       hidden, no flash. Moving between detail and cart keeps
       it hidden with no up/down bounce. */
    const bottomNavEl = $('.bottom-nav', app);
    if (bottomNavEl) {
      const searchHiddenRoute = r.name === 'detail' || r.name === 'cart';
      const lastSearchHiddenRoute =
        lastRouteName === 'detail' || lastRouteName === 'cart';
      if (searchHiddenRoute) {
        bottomNavEl.classList.add('nav-detail-hidden');
        if (lastRouteName && !lastSearchHiddenRoute) {
          bottomNavEl.classList.add('nav-slide-down');
        }
        bottomNavEl.setAttribute('aria-hidden', 'true');
        const navLink = $('.nav-item-search', bottomNavEl);
        if (navLink) navLink.setAttribute('tabindex', '-1');
      } else if (lastSearchHiddenRoute) {
        bottomNavEl.classList.add('nav-slide-up');
      }
    }
    const routeKey = r.name + ':' + (r.params.id || '');
    const pageChanged = lastRouteKey !== null && lastRouteKey !== routeKey;
    /* hard reset: home smooth-scroll CSS would otherwise
       glide the new page up during the story opening */
    if (pageChanged || pendingScrollTop) {
      const rootEl = document.documentElement;
      rootEl.style.scrollBehavior = 'auto';
      document.body.style.scrollBehavior = 'auto';
      window.scrollTo(0, 0);
      /* restore later — restoring at once lets the smooth
         CSS re-animate the jump to top */
      setTimeout(() => {
        rootEl.style.scrollBehavior = '';
        document.body.style.scrollBehavior = '';
      }, 150);
      pendingScrollTop = false;
    }
    lastRouteKey = routeKey;
    if (bind) bind();
    initGliders();
    if (!REDUCED_MOTION && pendingTabDirection) {
      const target = $('#products-grid', app) || $('.admin-main', app) ||
        $('.wrap', app);
      if (target) target.classList.add(
        pendingTabDirection > 0 ? 'slide-from-right' : 'slide-from-left');
      pendingTabDirection = 0;
    }
    syncVisualViewport();
    initLiquidGlass();
    initScrollExperience();
    initBgLayers();
    if (!REDUCED_MOTION && lastRouteName && lastRouteName !== r.name) {
      const main = $('.wrap, .admin-main', app);
      if (main && pendingFlip) main.classList.add('story-open');
      else if (main) {
        const dir = (ROUTE_ORDER[r.name] || 0) >= (ROUTE_ORDER[lastRouteName] || 0) ? 'slide-from-right' : 'slide-from-left';
        main.classList.add(dir);
      }
    }
    lastRouteName = r.name;
    runFlip();
    document.title = (state.settings ? state.settings.storeName : 'App Store.') +
      (r.name === 'admin' ? ' — Admin' : ' — Premium apps, Drive access');
  } catch (err) {
    if (seq !== renderSeq) return;
    app.innerHTML = '<div class="wrap"><div class="panel empty" style="margin-top:40px">' +
      '<div class="empty-icon">' + icon('x', 32) + '</div><h3>Something went wrong</h3><p>' + esc(err.message) + '</p>' +
      '<button class="btn btn-primary" onclick="location.reload()" style="margin-top:14px">Try Again</button></div></div>';
  }
}
/* ---------- free services (only load when configured) ---------- */
let integrationsLoaded = false;
function loadScript(src, attrs) {
  const el = document.createElement('script');
  el.src = src; el.async = true;
  if (attrs) Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  document.head.appendChild(el);
  return el;
}
function initIntegrations(s) {
  if (integrationsLoaded || !s) return;
  integrationsLoaded = true;
  if (s.ga4Id) {
    loadScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(s.ga4Id));
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', s.ga4Id);
  }
  if (s.plausibleDomain) {
    loadScript('https://plausible.io/js/script.js', { 'data-domain': s.plausibleDomain, defer: '' });
  }
  if (s.sentryDsn) {
    const queue = [];
    const capture = (err) => {
      if (window.Sentry && window.Sentry.captureException) window.Sentry.captureException(err);
      else queue.push(err);
    };
    window.addEventListener('error', (e) => capture(e.error || new Error(e.message || 'window error')));
    window.addEventListener('unhandledrejection', (e) => capture(e.reason || new Error('unhandled rejection')));
    const el = loadScript('https://browser.sentry-cdn.com/8.47.0/bundle.min.js', { crossorigin: 'anonymous' });
    el.onload = () => {
      if (window.Sentry) {
        window.Sentry.init({ dsn: s.sentryDsn });
        queue.forEach((err) => window.Sentry.captureException(err));
      }
    };
  }
  // SEO / social meta from settings + current origin.
  const base = (s.siteUrl || location.origin).replace(/\/$/, '');
  const setMeta = (sel, attr, val) => { const m = document.querySelector(sel); if (m) m.setAttribute(attr, val); };
  setMeta('link[rel="canonical"]', 'href', base + '/');
  setMeta('meta[property="og:url"]', 'content', base + '/');
  setMeta('meta[property="og:title"]', 'content', (s.storeName || 'App Store.') + ' — Premium apps');
  setMeta('meta[property="og:description"]', 'content', 'Premium apps with Drive access after payment confirmation.');
  setMeta('meta[name="twitter:title"]', 'content', (s.storeName || 'App Store.') + ' — Premium apps');
}
async function refreshStore() {
  const data = await api('/api/store');
  state.settings = data.settings;
  initIntegrations(data.settings);
  state.categories = data.categories;
  state.products = data.products;
  state.admin = data.admin;
  // prune cart/wishlist entries for deleted products
  state.cart = state.cart.filter((x) => productById(x.id));
  state.wishlist = state.wishlist.filter((id) => productById(id));
}
/* Keep fixed bottom bars inside the *visual* viewport. On Android Chrome
   the layout viewport extends behind the browser toolbar, so a plain
   position:fixed;bottom:10px bar sits partly hidden until the user
   scrolls and the toolbar collapses. visualViewport tells us how much
   of the layout viewport is actually visible; we lift the bars by that
   offset so the nav is always fully visible at the screen bottom. */
let vvRaf = 0, vvLastOffset = -1;
function syncVisualViewport() {
  if (vvRaf) return;
  vvRaf = requestAnimationFrame(() => {
    vvRaf = 0;
    const vv = window.visualViewport;
    /* Layout viewport height: on some Android Chrome versions
       innerHeight tracks the *visual* viewport, so the old
       innerHeight-based math read 0 while the fixed bar still sat
       behind the toolbar. clientHeight is the layout viewport. */
    const layoutH = Math.max(window.innerHeight, document.documentElement.clientHeight || 0);
    const visualBottom = vv ? vv.offsetTop + vv.height : layoutH;
    let hidden = Math.max(0, Math.round(layoutH - visualBottom));
    const keyboard = !!vv && vv.height < layoutH * 0.72;
    if (keyboard || hidden > 220) hidden = 0;
    if (hidden !== vvLastOffset) {
      vvLastOffset = hidden;
      document.documentElement.style.setProperty('--vv-offset', hidden + 'px');
    }
    document.body.classList.toggle('keyboard-open', keyboard);
  });
}
async function init() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  /* soft click SFX on real taps only (unlock/success
     calls win via the throttle in playSfx) */
  document.addEventListener('click', (e) => {
    if (e.target.closest && e.target.closest('[data-back]')) { playSfx('back'); goBack(); return; }
    if (e.target.closest && e.target.closest('a, button')) playSfx('click');
  });
  syncVisualViewport();
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncVisualViewport, { passive: true });
    window.visualViewport.addEventListener('scroll', syncVisualViewport, { passive: true });
  }
  window.addEventListener('resize', syncVisualViewport, { passive: true });
  window.addEventListener('scroll', syncVisualViewport, { passive: true });
  window.addEventListener('pageshow', syncVisualViewport, { passive: true });
  window.addEventListener('orientationchange', () => {
    syncVisualViewport();
    setTimeout(syncVisualViewport, 120);
    setTimeout(syncVisualViewport, 400);
  }, { passive: true });
  document.addEventListener('focusin', () => setTimeout(syncVisualViewport, 80), { passive: true });
  document.addEventListener('focusout', () => setTimeout(syncVisualViewport, 80), { passive: true });
  /* Toolbar state can settle after first paint without firing an
     event we hear; re-sync a few times after load so the nav is
     never left stale-hidden on first screen. */
  window.addEventListener('load', syncVisualViewport, { passive: true });
  [100, 500, 1500, 3000].forEach((ms) => setTimeout(syncVisualViewport, ms));
  setInterval(syncVisualViewport, 1000);
  // /admin path (no hash) opens the admin screen directly
  if (location.pathname === '/admin' && !location.hash) history.replaceState(null, '', '/#/admin');
  $('#app').innerHTML = bootLoaderHtml();
  try {
    await refreshStore();
  } catch (e) {
    $('#app').innerHTML = '<div class="wrap"><div class="panel empty" style="margin-top:40px"><h3>Store is starting…</h3><p>Please wait a moment and refresh.</p><button class="btn btn-primary" onclick="location.reload()" style="margin-top:14px">Refresh</button></div></div>';
    return;
  }
  window.addEventListener('hashchange', () => {
    noteRoute();
    const next = parseRoute();
    if (state.route.name === 'detail' && next.name !== 'detail' && !pendingFlip) {
      captureFlip($('.detail-hero-icon'), state.route.params.id);
    }
    render();
  });
  let lgResizeT; window.addEventListener('resize', () => { initGliders(); clearTimeout(lgResizeT); lgResizeT = setTimeout(initLiquidGlass, 120); });
  render();
}
init();
