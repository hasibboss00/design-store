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
function bagLogo(size) {
  const s = size || 42;
  return '<svg class="logo-bag" width="' + s + '" height="' + s + '" viewBox="0 0 64 64" aria-hidden="true">' +
    '<defs><linearGradient id="bagG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8dff57"/><stop offset=".55" stop-color="#22c55e"/><stop offset="1" stop-color="#052e12"/></linearGradient>' +
    '<linearGradient id="bagHi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs>' +
    '<path d="M23 26v-5a9 9 0 0 1 18 0v5" fill="none" stroke="#39ff14" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M12 22h40l-3.2 33.2A7 7 0 0 1 41.8 61H22.2a7 7 0 0 1-7-5.8L12 22z" fill="url(#bagG)"/>' +
    '<path d="M12 22h40l-.8 8H12.8z" fill="url(#bagHi)"/></svg>';
}
function heroBagArt() {
  return '<svg viewBox="0 0 320 260" aria-hidden="true">' +
    '<defs>' +
    '<linearGradient id="hb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14532d"/><stop offset=".5" stop-color="#052e12"/><stop offset="1" stop-color="#010a03"/></linearGradient>' +
    '<linearGradient id="hbSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#03170a"/><stop offset="1" stop-color="#166534"/></linearGradient>' +
    '<linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7dff57"/><stop offset="1" stop-color="#39ff14"/></linearGradient>' +
    '<linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
    '</defs>' +
    '<ellipse cx="168" cy="232" rx="104" ry="16" fill="#000000" opacity=".55"/>' +
    '<path d="M30 168 C90 224 250 226 302 128 L312 146 C252 246 84 246 20 188 Z" fill="url(#ribbon)" opacity=".95"/>' +
    '<path d="M118 78 v-14 a34 34 0 0 1 68 0 v14" fill="none" stroke="#39ff14" stroke-width="10" stroke-linecap="round"/>' +
    '<path d="M196 70 v-10 a30 30 0 0 1 52 10" fill="none" stroke="#22c55e" stroke-width="9" stroke-linecap="round"/>' +
    '<path d="M84 74 h138 l14 140 a10 10 0 0 1-10 11 H98 a10 10 0 0 1-10-11 Z" fill="url(#hb)"/>' +
    '<path d="M222 74 l34 18 -8 122 a10 10 0 0 1-10 9 h-12 Z" fill="url(#hbSide)"/>' +
    '<path d="M84 74 h138 l3 34 H87 Z" fill="url(#gloss)"/>' +
    '<g transform="translate(118,116) scale(3.1)" fill="none" stroke="#d8ffd2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="8" cy="21" r="1.6"/><circle cx="19" cy="21" r="1.6"/><path d="M2.5 3h2l2.6 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21.5 7H6"/></g>' +
    '<path d="M286 42 l3.2 8.8L298 54l-8.8 3.2L286 66l-3.2-8.8L274 54l8.8-3.2z" fill="#a6ff8f"/>' +
    '<circle cx="52" cy="66" r="3.4" fill="#7dff57"/><circle cx="298" cy="96" r="2.6" fill="#7dff57"/>' +
    '</svg>';
}

/* ---------- product preview art (CSS/SVG, no external images) ---------- */
let artSeq = 0;
function productArt(p) {
  if (p.image) return '<img src="' + p.image + '" alt="' + esc(p.name) + '" loading="lazy">';
  const id = 'ag' + (++artSeq);
  const art = p.art || 'generic';
  const defs = (c1, c2, c3) => '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset=".55" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + (c3 || c2) + '"/></linearGradient></defs>';
  const wrap = (inner) => '<svg viewBox="0 0 320 210" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(p.name) + '">' + inner + '</svg>';
  if (art === 'youtube') return wrap(defs('#3d0505', '#8f0d18', '#1a0202') +
    '<rect width="320" height="210" fill="url(#' + id + ')"/><circle cx="278" cy="24" r="86" fill="#ff2233" opacity=".22"/><circle cx="26" cy="196" r="70" fill="#ff2233" opacity=".16"/>' +
    '<rect x="96" y="34" width="104" height="72" rx="18" fill="#ff1f2e"/><path d="M138 52l34 18-34 18z" fill="#fff"/>' +
    '<text x="160" y="146" text-anchor="middle" font-family="Nunito,sans-serif" font-size="37" font-weight="900" fill="#fff">YouTube</text>' +
    '<text x="160" y="184" text-anchor="middle" font-family="Nunito,sans-serif" font-size="31" font-weight="900" fill="#ff4655">Premium</text>');
  if (art === 'facebook') return wrap(defs('#0b5cff', '#063a9e', '#041f57') +
    '<rect width="320" height="210" fill="url(#' + id + ')"/><circle cx="292" cy="196" r="92" fill="#38b6ff" opacity=".25"/>' +
    '<circle cx="104" cy="105" r="56" fill="#1877f2"/><text x="104" y="140" text-anchor="middle" font-family="Nunito,sans-serif" font-size="86" font-weight="900" fill="#fff">f</text>' +
    '<text x="182" y="98" font-family="Nunito,sans-serif" font-size="27" font-weight="900" fill="#fff">Facebook</text>' +
    '<text x="182" y="132" font-family="Nunito,sans-serif" font-size="24" font-weight="800" fill="#bcd9ff">Premium</text>');
  if (art === 'eid') return wrap(defs('#7b1fa2', '#4a0e6e', '#24043d') +
    '<rect width="320" height="210" fill="url(#' + id + ')"/><circle cx="272" cy="42" r="24" fill="#ffd54f" opacity=".9"/><circle cx="262" cy="36" r="21" fill="#5e1785"/>' +
    '<text x="34" y="84" font-family="Nunito,sans-serif" font-size="46" font-weight="900" fill="#fff">PREMIUM</text>' +
    '<text x="34" y="128" font-family="Nunito,sans-serif" font-size="40" font-weight="900" fill="#f3d9ff">APP</text>' +
    '<path d="M150 210v-38a34 34 0 0 1 68 0v38zM176 138v-16m0 0-7 9m7-9 7 9" fill="#17032b" stroke="#17032b" stroke-width="5"/>' +
    '<path d="M238 210v-58h14v58zM228 210v-44h12v44zM96 210v-30a20 20 0 0 1 40 0v30z" fill="#17032b"/>');
  if (art === 'instagram') return wrap(defs('#feda75', '#d62976', '#4f5bd5') +
    '<rect width="320" height="210" fill="url(#' + id + ')"/><circle cx="300" cy="20" r="70" fill="#fff" opacity=".14"/>' +
    '<rect x="56" y="48" width="104" height="104" rx="30" fill="none" stroke="#fff" stroke-width="9"/><circle cx="108" cy="100" r="26" fill="none" stroke="#fff" stroke-width="9"/><circle cx="140" cy="68" r="7" fill="#fff"/>' +
    '<text x="182" y="98" font-family="Nunito,sans-serif" font-size="28" font-weight="900" fill="#fff">Instagram</text>' +
    '<text x="182" y="134" font-family="Nunito,sans-serif" font-size="27" font-weight="900" fill="#ffe3f1">Premium</text>');
  if (art === 'logo') return wrap(defs('#041007', '#0b3d16', '#39ff14') +
    '<rect width="320" height="210" fill="url(#' + id + ')"/><circle cx="160" cy="92" r="52" fill="none" stroke="#7dff57" stroke-width="4" stroke-dasharray="6 8"/>' +
    '<path d="M160 52l34 40-34 40-34-40z" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><circle cx="160" cy="92" r="11" fill="#7dff57"/>' +
    '<text x="160" y="182" text-anchor="middle" font-family="Nunito,sans-serif" font-size="25" font-weight="900" fill="#fff" letter-spacing="3">PREMIUM APP</text>');
  const appArt = (c1, c2, glyph, name, sub, glyphFill) => wrap(defs(c1, c2, '#020604') +
    '<rect width="320" height="210" fill="url(#' + id + ')"/>' +
    '<circle cx="286" cy="18" r="82" fill="#39ff14" opacity=".14"/><circle cx="22" cy="198" r="64" fill="#fff" opacity=".08"/>' +
    '<rect x="118" y="26" width="84" height="84" rx="24" fill="rgba(0,0,0,.42)" stroke="rgba(255,255,255,.35)" stroke-width="2"/>' +
    '<text x="160" y="88" text-anchor="middle" font-family="Nunito,sans-serif" font-size="52" font-weight="900" fill="' + (glyphFill || '#fff') + '">' + glyph + '</text>' +
    '<text x="160" y="152" text-anchor="middle" font-family="Nunito,sans-serif" font-size="30" font-weight="900" fill="#fff">' + name + '</text>' +
    '<text x="160" y="182" text-anchor="middle" font-family="Nunito,sans-serif" font-size="19" font-weight="800" fill="#b8ffc0">' + sub + '</text>');
  if (art === 'capcut') return appArt('#0b1220', '#1e3a5f', '✂', 'CapCut', 'Pro');
  if (art === 'netflix') return appArt('#1a0205', '#5c060d', 'N', 'Netflix', 'Premium', '#ff2e3e');
  if (art === 'chatgpt') return appArt('#04231c', '#0b5c46', '◎', 'ChatGPT', 'Plus', '#7dffd4');
  if (art === 'spotify') return appArt('#03170a', '#0d5c26', '♫', 'Spotify', 'Premium', '#39ff6a');
  if (art === 'canva') return appArt('#1b0b3d', '#5b2ee5', 'C', 'Canva', 'Pro', '#a8e6ff');
  if (art === 'vpn') return appArt('#04182e', '#0b4a7a', '⛰', 'NordVPN', 'Premium', '#8fd0ff');
  if (art === 'bundle') return wrap(defs('#0b5cff', '#5b2ee5', '#c2189e') +
    '<rect width="320" height="210" fill="url(#' + id + ')"/><circle cx="34" cy="26" r="66" fill="#fff" opacity=".13"/><circle cx="300" cy="196" r="76" fill="#fff" opacity=".12"/>' +
    '<g transform="translate(122,34) scale(3.2)" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v9h14v-9"/><path d="M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3zM12 8a3 3 0 1 0-3-3c0 2 3 3 3 3z"/></g>' +
    '<text x="160" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-size="27" font-weight="900" fill="#fff">APP BUNDLE</text>' +
    '<text x="160" y="194" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="800" fill="#d9e8ff">Premium apps together</text>');
  return wrap(defs('#041007', '#0b3d16', '#39ff14') +
    '<rect width="320" height="210" fill="url(#' + id + ')"/><circle cx="272" cy="30" r="76" fill="#fff" opacity=".14"/>' +
    '<g transform="translate(118,48) scale(3.5)" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-4.5-4.5L6 21"/></g>' +
    '<text x="160" y="184" text-anchor="middle" font-family="Nunito,sans-serif" font-size="21" font-weight="900" fill="#fff">Premium App</text>');
}


/* ---------- bare floating app icon art (Decrypt-to-Open) ---------- */
function monoName(p) {
  return String(p.name || 'app').replace(/^Sample:\s*/i, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'app';
}
function appIconArt(p) {
  if (p.image) return '<img src="' + p.image + '" alt="" loading="lazy">';
  const id = 'ag' + (++artSeq);
  const clean = String(p.name || 'App').replace(/^Sample:\s*/i, '');
  const letter = esc((clean.match(/[A-Za-z0-9]/) || ['A'])[0].toUpperCase());
  const styles = {
    capcut: ['#0b1220', '#1e3a5f', '✂', '#ffffff'],
    netflix: ['#1a0205', '#5c060d', 'N', '#ff2e3e'],
    chatgpt: ['#04231c', '#0b5c46', '◎', '#7dffd4'],
    spotify: ['#03170a', '#0d5c26', '♫', '#39ff6a'],
    canva: ['#1b0b3d', '#5b2ee5', 'C', '#a8e6ff'],
    vpn: ['#04182e', '#0b4a7a', '⛰', '#8fd0ff'],
    youtube: ['#3d0505', '#8f0d18', '▶', '#ffffff'],
    facebook: ['#0b5cff', '#041f57', 'f', '#ffffff'],
    instagram: ['#d62976', '#4f5bd5', '◎', '#ffffff'],
    bundle: ['#0b5cff', '#c2189e', '✦', '#ffffff'],
    logo: ['#041007', '#0b3d16', '◆', '#7dff57'],
    eid: ['#4a0e6e', '#24043d', '☾', '#ffd54f'],
  };
  const st = styles[p.art] || ['#041007', '#0b3d16', letter, '#7dff57'];
  return '<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(clean) + '">' +
    '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="' + st[0] + '"/><stop offset="1" stop-color="' + st[1] + '"/></linearGradient></defs>' +
    '<rect width="200" height="200" fill="url(#' + id + ')"/>' +
    '<circle cx="176" cy="18" r="58" fill="#39ff14" opacity=".16"/><circle cx="14" cy="190" r="46" fill="#fff" opacity=".08"/>' +
    '<rect x="14" y="14" width="172" height="172" rx="42" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="2"/>' +
    '<text x="100" y="132" text-anchor="middle" font-family="Nunito,sans-serif" font-size="92" font-weight="900" fill="' + st[3] + '">' + st[2] + '</text></svg>';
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
  cart: loadLocal('ds_cart', []),
  wishlist: loadLocal('ds_wishlist', []),
  myOrders: loadLocal('ds_my_orders', []), // [{code, phone}]
  profile: loadLocal('ds_profile', { name: '', phone: '' }),
  route: { name: 'home', params: {}, query: {} },
  adminData: null, adminView: 'dashboard', settingsTab: 'general', chartDays: 30,
  orderFilter: 'all', checkoutMethod: 'bkash', lastOrder: null,
};
function productById(id) { return state.products.find((p) => p.id === id); }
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
    '<circle class="undo-ring-bar" cx="12" cy="12" r="9" fill="none" stroke="#39ff14" stroke-width="2.6" stroke-linecap="round" ' +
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
    if (ok === false) { btn.disabled = false; btn.classList.remove('btn-morphing'); btn.innerHTML = original; return; }
    btn.classList.add('btn-morph-done');
    btn.innerHTML = icon('check', 20) + (doneLabel ? '<span>' + esc(doneLabel) + '</span>' : '');
    setTimeout(() => { btn.disabled = false; btn.classList.remove('btn-morphing', 'btn-morph-done'); btn.innerHTML = original; }, 950);
  };
}
/* Copy -> check morph */
async function copyWithMorph(btn, text, toastMsg) {
  try { await navigator.clipboard.writeText(text); } catch (e) { toast(text); return; }
  const original = btn.innerHTML;
  btn.classList.add('copied');
  btn.innerHTML = icon('check', 15) + 'Copied';
  if (toastMsg) toast(toastMsg);
  setTimeout(() => { btn.classList.remove('copied'); btn.innerHTML = original; }, 1800);
}
/* Skeleton handoff */
function skeletonGridHtml(n) {
  return '<div class="grid skeleton-grid" aria-hidden="true">' + Array.from({ length: n || 6 }, () =>
    '<div class="skel-tile"><div class="skel skel-icon"></div><div class="skel skel-line short"></div></div>').join('') + '</div>';
}
/* Hacker terminal boot loader (first load / reload) */
function bootLoaderHtml() {
  return '<div class="boot-loader" role="status" aria-label="Loading App Store">' +
    '<div class="boot-core"><p class="boot-logo">App Store<span>.</span></p>' +
    '<div class="boot-bar" aria-hidden="true"><span></span></div></div></div>';
}
/* Tap-pill glide: elastic highlight that stretches to the new selection */
function glidePill(container, activeEl, pillClass) {
  if (!container || !activeEl) return;
  let pill = $('.' + pillClass, container);
  if (!pill) { pill = document.createElement('span'); pill.className = pillClass; container.prepend(pill); }
  const place = () => {
    pill.style.width = activeEl.offsetWidth + 'px';
    pill.style.height = activeEl.offsetHeight + 'px';
    pill.style.transform = 'translate(' + activeEl.offsetLeft + 'px,' + activeEl.offsetTop + 'px)';
    pill.classList.add('ready');
  };
  requestAnimationFrame(place);
}
function initGliders() {
  $$('.chips, .filter-row, .tabs').forEach((box) => {
    const active = $('.chip.active, .tab.active', box);
    if (active) { box.classList.add('has-glider'); glidePill(box, active, 'pill-glider'); }
  });
  const nav = $('.bottom-nav-in');
  if (nav) {
    const active = $('.nav-item.active', nav);
    if (active && !$('.nav-search', active)) glidePill(nav, active, 'nav-glider');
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
  const targets = $$('[data-reveal], [data-count]');
  if (!targets.length) return;
  if (REDUCED_MOTION || !('IntersectionObserver' in window)) {
    targets.forEach((el) => {
      el.classList.add('in');
      if (el.hasAttribute('data-count')) el.textContent = el.getAttribute('data-count');
    });
    return;
  }
  document.body.classList.add('reveal-on');
  targets.forEach((el, i) => { el.style.setProperty('--rd', (i % 4) * 70 + 'ms'); });
  revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      el.classList.add('in');
      revealObserver.unobserve(el);
      if (el.hasAttribute('data-count')) {
        const end = Number(el.getAttribute('data-count')) || 0;
        const t0 = performance.now();
        const step = (t) => {
          const p = Math.min(1, (t - t0) / 900);
          el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  targets.forEach((el) => revealObserver.observe(el));
}
/* Shared-element morph (FLIP): card media <-> detail media */
let pendingFlip = null;
function captureFlip(mediaEl, productId) {
  if (REDUCED_MOTION || !mediaEl) { pendingFlip = null; return; }
  const r = mediaEl.getBoundingClientRect();
  pendingFlip = { id: productId, rect: { left: r.left, top: r.top, width: r.width, height: r.height }, html: mediaEl.innerHTML };
}
function runFlip() {
  if (!pendingFlip) return;
  const flip = pendingFlip; pendingFlip = null;
  let target = $('.detail-hero-icon');
  if (!target) {
    const card = $('[data-card-id="' + flip.id + '"] .app-icon');
    target = card || null;
  }
  if (!target) return;
  const end = target.getBoundingClientRect();
  if (!end.width) return;
  const clone = document.createElement('div');
  clone.className = 'flip-clone';
  clone.innerHTML = flip.html;
  clone.style.left = flip.rect.left + 'px'; clone.style.top = flip.rect.top + 'px';
  clone.style.width = flip.rect.width + 'px'; clone.style.height = flip.rect.height + 'px';
  document.body.appendChild(clone);
  target.classList.add('flip-target-hidden');
  requestAnimationFrame(() => requestAnimationFrame(() => {
    clone.style.left = end.left + 'px'; clone.style.top = end.top + 'px';
    clone.style.width = end.width + 'px'; clone.style.height = end.height + 'px';
    clone.style.borderRadius = getComputedStyle(target).borderRadius;
  }));
  setTimeout(() => { clone.classList.add('flip-clone-out'); target.classList.remove('flip-target-hidden'); }, 340);
  setTimeout(() => clone.remove(), 500);
}
/* Origin-aware quick-actions menu */
function closeQuickMenu() { const m = $('#quick-menu'); if (m) m.remove(); const s = $('#quick-scrim'); if (s) s.remove(); }
function openQuickMenu(btn, p, event) {
  closeQuickMenu();
  const scrim = document.createElement('div'); scrim.id = 'quick-scrim';
  const menu = document.createElement('div'); menu.id = 'quick-menu'; menu.setAttribute('role', 'menu');
  const inCart = state.cart.includes(p.id), wished = state.wishlist.includes(p.id);
  menu.innerHTML =
    '<button data-qa="view">' + icon('image', 19) + 'View app</button>' +
    (p.stock ? '<button data-qa="cart">' + icon(inCart ? 'check' : 'cart', 19) + (inCart ? 'In cart — open cart' : 'Add to cart') + '</button>' : '') +
    '<button data-qa="wish">' + icon('heart', 19) + (wished ? 'Remove from wishlist' : 'Save to wishlist') + '</button>' +
    '<button data-qa="share">' + icon('share', 19) + 'Share app</button>';
  document.body.appendChild(scrim); document.body.appendChild(menu);
  const r = btn.getBoundingClientRect();
  const mw = 232, mh = menu.offsetHeight || 210;
  const x = Math.min(Math.max(10, r.right - mw), window.innerWidth - mw - 10);
  const y = Math.min(r.bottom + 8, window.innerHeight - mh - 96);
  menu.style.left = x + 'px'; menu.style.top = Math.max(10, y) + 'px';
  const ox = (event && event.clientX ? event.clientX : r.left + r.width / 2) - x;
  const oy = (event && event.clientY ? event.clientY : r.top) - Math.max(10, y);
  menu.style.transformOrigin = ox + 'px ' + oy + 'px';
  requestAnimationFrame(() => menu.classList.add('open'));
  scrim.onclick = closeQuickMenu;
  $$('[data-qa]', menu).forEach((b) => b.onclick = async () => {
    const act = b.getAttribute('data-qa');
    if (act !== 'share') closeQuickMenu();
    if (act === 'view') location.hash = '#/product/' + p.id;
    else if (act === 'cart') {
      if (state.cart.includes(p.id)) location.hash = '#/cart';
      else { state.cart.push(p.id); saveLocal('ds_cart', state.cart); toast('Added to cart'); render(); }
    } else if (act === 'wish') toggleWish(p.id);
    else if (act === 'share') {
      const shareBtn = menu.querySelector('[data-qa="share"]');
      if (shareBtn && !REDUCED_MOTION) { shareBtn.classList.add('share-split'); await new Promise((r) => setTimeout(r, 260)); }
      closeQuickMenu();
      const url = location.origin + location.pathname + '#/product/' + p.id;
      if (navigator.share) { try { await navigator.share({ title: p.name, url }); } catch (e) {} }
      else { try { await navigator.clipboard.writeText(url); toast('Link copied'); } catch (e) { toast(url); } }
    }
  });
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
function openModal(html) {
  $('#modal-root').innerHTML = '<div class="modal-scrim" data-close-modal><div class="modal" role="dialog">' + html + '</div></div>';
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
  return '<a class="logo" href="#/">' + bagLogo(42) +
    '<span><span class="logo-name">' + esc(s.storeName || 'App Store.') + '</span><br>' +
    '<span class="logo-tag">' + esc(s.tagline || 'Unlock • Premium • Apps') + '</span></span></a>';
}
function headerHtml(backHref) {
  return '<header class="header"><div class="header-in">' +
    (backHref
      ? '<a class="icon-btn" href="' + backHref + '" aria-label="Back">' + icon('chevron-left', 24) + '</a>'
      : '<button class="icon-btn" id="drawer-btn" aria-label="Menu">' + icon('menu', 23) + '</button>') +
    logoHtml() + '<div class="header-spacer"></div>' +
    (state.admin ? '<a class="admin-pill" href="#/admin">' + icon('shield', 17) + 'Admin</a>' : '') +
    '</div></header>' +
    '<div class="drawer-scrim" id="drawer-scrim"></div>' +
    '<nav class="drawer" id="drawer">' + logoHtml() +
    drawerLink('#/', 'home', 'Home') +
    drawerLink('#/products', 'grid', 'All Apps') +
    drawerLink('#/products', 'image', 'Categories') +
    drawerLink('#/products?focus=search', 'search', 'Search') +
    drawerLink('#/orders', 'package', 'My Orders') +
    drawerLink('#/downloads', 'download', 'My Downloads') +
    drawerLink('#/wishlist', 'heart', 'Wishlist') +
    drawerLink('#/support', 'message-circle', 'Support') +
    (state.admin ? drawerLink('#/admin', 'shield', 'Admin Panel') : '') +
    '</nav>';
}
function drawerLink(href, ic, label) {
  return '<a href="' + href + '" data-drawer-link>' + icon(ic, 21) + esc(label) + '</a>';
}
function bottomNavHtml(active) {
  const cartCount = state.cart.length;
  const item = (href, ic, label, key) =>
    '<a class="nav-item' + (active === key ? ' active' : '') + '" href="' + href + '">' + icon(ic, 24) + label +
    (key === 'cart' && cartCount ? '<span class="nav-badge">' + cartCount + '</span>' : '') + '</a>';
  return '<nav class="bottom-nav"><div class="bottom-nav-in">' +
    item('#/', 'home', 'Home', 'home') +
    item('#/products', 'grid', 'Category', 'category') +
    '<a class="nav-item' + (active === 'search' ? ' active' : '') + '" href="#/products?focus=search" aria-label="Search">' +
      '<span class="nav-search">' + icon('search', 26) + '</span>Search</a>' +
    item('#/cart', 'cart', 'Cart', 'cart') +
    item('#/account', 'user', 'Account', 'account') +
    '</div></nav>';
}
function footerHtml() {
  const s = state.settings || {};
  const wa = (s.supportWhatsApp || '').replace(/\D/g, '');
  return '<footer class="footer lux-footer"><div class="footer-in">' +
    '<div class="footer-brand">' + logoHtml() +
    '<p>Premium apps with Drive access after payment confirmation.</p></div>' +
    '<nav class="footer-links" aria-label="Store">' +
    '<a href="#/products">All apps</a><a href="#/orders">My orders</a>' +
    '<a href="#/downloads">My downloads</a><a href="#/wishlist">Wishlist</a></nav>' +
    '<nav class="footer-links" aria-label="Help">' +
    '<a href="#/support">Support</a><a href="#/account">Account</a>' +
    (wa ? '<a target="_blank" rel="noopener" href="https://wa.me/' + wa + '">WhatsApp support</a>' : '') +
    '</nav></div>' +
    '<div class="footer-base">© ' + new Date().getFullYear() + ' ' + esc(s.storeName || 'App Store.') +
    ' · Pay with bKash, Nagad or Rocket</div></footer>';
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
  $$('.chip, .tab', root || document).forEach((el) => {
    if (el.dataset.microBound) return; el.dataset.microBound = '1';
    el.addEventListener('pointerdown', (e) => addRipple(el, e));
  });
}
function bindChrome() {
  bindMicroInteractions(document);
  $$('.bottom-nav .nav-item').forEach((a) => a.addEventListener('click', () => {
    if (!REDUCED_MOTION) {
      a.classList.remove('nav-jelly'); void a.offsetWidth; a.classList.add('nav-jelly');
      const sc = $('.nav-search', a);
      if (sc) { sc.classList.remove('echo-ring'); void sc.offsetWidth; sc.classList.add('echo-ring'); }
    }
    const target = a.getAttribute('href');
    if (target && location.hash === target) window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }));
  const btn = $('#drawer-btn');
  if (btn) {
    const drawer = $('#drawer'), scrim = $('#drawer-scrim');
    const close = () => { drawer.classList.remove('open'); scrim.classList.remove('open'); document.body.classList.remove('no-scroll'); };
    btn.onclick = () => { drawer.classList.add('open'); scrim.classList.add('open'); document.body.classList.add('no-scroll'); };
    scrim.onclick = close;
    $$('[data-drawer-link]').forEach((a) => a.addEventListener('click', close));
  }
}
function pageShell(active, inner, backHref) {
  return headerHtml(backHref) + '<main class="wrap">' + inner + footerHtml() + '</main>' + bottomNavHtml(active);
}

/* ---------- product cards ---------- */
function cardHtml(p, idx) {
  const wished = state.wishlist.includes(p.id);
  const flash = !!(p.stock && discountPct(p) > 0);
  return '<article class="app-tile rise' + (p.stock ? '' : ' is-out') + '" data-card-id="' + p.id +
    '" style="--i:' + Math.min(idx || 0, 11) + ';--float-d:' + ((idx || 0) % 5) * 0.55 + 's">' +
    '<a class="app-icon-link" href="#/product/' + p.id + '" aria-label="' + esc(p.name) + '">' +
    '<span class="app-icon-wrap">' +
    '<span class="app-icon">' + appIconArt(p) + '</span>' +
    (flash ? '<span class="unlock-dot" title="Flash Sale" aria-hidden="true"></span>' : '') +
'</span>' +
    '<span class="app-mono-name">' + esc(monoName(p)) + '</span>' +
    (p.stock ? '' : '<span class="app-out-label">out_of_stock</span>') +
    '</a>' +
    '<button class="heart-btn app-heart' + (wished ? ' on' : '') + '" data-wish="' + p.id + '" aria-label="Wishlist"><span class="heart-liquid"></span>' + icon('heart', 17) + '</button>' +
    '<button class="quick-btn app-quick" data-quick="' + p.id + '" aria-label="Quick actions">' + icon('more-vertical', 17) + '</button>' +
    '</article>';
}
function bindCards(root) {
  $$('[data-add-cart]', root).forEach((b) => b.onclick = (e) => {
    e.preventDefault();
    const id = b.getAttribute('data-add-cart');
    if (state.cart.includes(id)) { location.hash = '#/cart'; return; }
    state.cart.push(id); saveLocal('ds_cart', state.cart);
    const done = morphButton(b);
    setTimeout(() => { done(true); toast('Added to cart'); }, REDUCED_MOTION ? 0 : 260);
    setTimeout(render, REDUCED_MOTION ? 60 : 760);
  });
  $$('[data-wish]', root).forEach((b) => b.onclick = (e) => {
    e.preventDefault();
    toggleWish(b.getAttribute('data-wish'), b);
  });
  $$('[data-quick]', root).forEach((b) => b.onclick = (e) => {
    e.preventDefault(); e.stopPropagation();
    const p = productById(b.getAttribute('data-quick'));
    if (p) openQuickMenu(b, p, e);
  });
  $$('.app-tile', root).forEach((tile) => {
    const link = $('.app-icon-link', tile);
    const iconEl = $('.app-icon', tile);
    const id = tile.getAttribute('data-card-id');
    if (!link) return;
    link.addEventListener('click', (e) => {
      if (REDUCED_MOTION) return; // plain navigation, fade only
      e.preventDefault();
      if (tile.classList.contains('decrypting')) return;
      tile.classList.add('decrypting');
      captureFlip(iconEl, id);
      setTimeout(() => { location.hash = '#/product/' + id; }, 300);
    });
  });
}

/* Bangla / Banglish / English search synonyms */
const SEARCH_SYNONYMS = [
  ['editing','edit','video','এডিট','এডিটিং','ভিডিও','capcut','ক্যাপকাট'],
  ['streaming','movie','film','series','মুভি','সিনেমা','netflix','নেটফ্লিক্স','youtube','ইউটিউব'],
  ['vpn','ভিপিএন','nord','নর্ড','proxy','প্রক্সি'],
  ['ai','এআই','chatgpt','চ্যাটজিপিটি','chat','চ্যাট'],
  ['premium','প্রিমিয়াম','pro','প্রো','plus','প্লাস'],
  ['bundle','বান্ডল','pack','প্যাক','combo','কম্বো'],
  ['music','song','গান','spotify','স্পটিফাই','audio','অডিও'],
  ['design','ডিজাইন','canva','ক্যানভা','photo','ছবি','poster','পোস্টার'],
  ['app','apps','অ্যাপ','অ্যাপস','application'],
];
function productMatches(p, query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return true;
  const cat = categoryById(p.categoryId);
  const hay = [p.name, p.details, p.art, cat && cat.name, ...(p.includes || [])]
    .join(' ').toLowerCase();
  const terms = new Set([q, ...q.split(/\s+/)]);
  for (const group of SEARCH_SYNONYMS) {
    if (group.some((w) => q.includes(w))) group.forEach((w) => terms.add(w));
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
    ['discount', 'Highest Discount First'], ['newest', 'Newest First'],
    ['price-low', 'Price: Low to High'], ['price-high', 'Price: High to Low'],
  ];
  return '<span class="sort-pill"><select id="' + id + '" aria-label="Sort apps">' +
    opts.map(([v, l]) => '<option value="' + v + '"' + (v === value ? ' selected' : '') + '>' + l + '</option>').join('') +
    '</select></span>';
}

/* ---------- home: luxury landing + shop ---------- */
function sectionHeadHtml(title, rightHtml) {
  return '<div class="lux-head"><h2>' + esc(title) + '</h2><span class="lux-rule" aria-hidden="true"></span>' +
    (rightHtml || '') + '</div>';
}
function homeShopList() {
  const q = (state.homeQuery || '').toLowerCase();
  const catId = state.homeCat || 'all';
  let list = state.products.filter((p) =>
    (!state.homeStockOnly || p.stock) &&
    (catId === 'all' || p.categoryId === catId) && productMatches(p, q));
  return sortProducts(list, state.homeSort || 'discount');
}
function storyTopHtml() {
  return '<div class="story-top">' + logoHtml() +
    '<div class="top-actions">' +
    (state.admin ? '<a class="admin-pill" href="#/admin">' + icon('shield', 17) + 'Admin</a>' : '') +
    '<a class="top-avatar" href="#/account" aria-label="Account">' + icon('user', 24) + '</a>' +
    '</div></div>';
}
function unlockStoryHtml(featured) {
  const heroApp = featured[0] || state.products[0];
  const behind = state.products.filter((p) => !heroApp || p.id !== heroApp.id).slice(0, 4);
  const scenes = [
    ['Premium apps.', 'Locked behind a paywall.'],
    ['Choose your app.', 'Editing, streaming, VPN and AI tools.'],
    ['Pay your way.', 'bKash · Nagad · Rocket'],
    ['We verify your payment.', 'Then your access is unlocked.'],
    ['Drive access unlocked.', 'Open your premium app after confirmation.'],
  ];
  return '<section class="unlock-story" id="unlock-story" aria-label="How App Store works">' +
    '<div class="story-sticky">' + storyTopHtml() +
    '<button class="story-skip" type="button" data-story-skip>Skip</button>' +
    '<div class="story-copy-wrap">' + scenes.map(([h, sub], i) =>
      '<div class="story-copy" data-story-copy="' + i + '">' +
      (i === 0 ? '<h1>' : '<h2>') + h + (i === 0 ? '</h1>' : '</h2>') +
      '<p>' + sub + '</p></div>').join('') + '</div>' +
    '<div class="story-stage" aria-hidden="true">' +
      '<div class="story-behind">' + behind.map((p) =>
        '<span class="story-behind-icon">' + appIconArt(p) + '</span>').join('') + '</div>' +
      '<div class="story-paycard"><span class="story-paycard-chip"></span>' +
        '<span class="story-paycard-line"></span><span class="story-paycard-line short"></span>' +
        '<span class="story-pay-methods">bKash&nbsp;&nbsp;·&nbsp;&nbsp;Nagad&nbsp;&nbsp;·&nbsp;&nbsp;Rocket</span></div>' +
      '<div class="story-folder">' + icon('folder', 92) + '</div>' +
      '<div class="story-traveller" id="story-traveller">' +
        '<span class="story-ring"></span>' +
        '<span class="story-app-icon">' + (heroApp ? appIconArt(heroApp) :
          '<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#111"/><text x="100" y="132" text-anchor="middle" font-family="Nunito,sans-serif" font-size="92" font-weight="900" fill="#fff">▶</text></svg>') + '</span>' +
        '<span class="story-padlock is-locked">' + icon('lock', 22) + '</span>' +
        '<span class="story-padlock is-open">' + icon('unlock', 22) + '</span>' +
      '</div>' +
      '<span class="story-access-label" id="story-access-label">access_locked</span>' +
    '</div>' +
    '<div class="story-dots" role="tablist" aria-label="Story scenes">' +
      scenes.map((_, i) => '<button type="button" class="story-dot' + (i === 0 ? ' active' : '') +
        '" data-story-dot="' + i + '" aria-label="Scene ' + (i + 1) + '"></button>').join('') + '</div>' +
    '<div class="story-actions">' +
      '<a class="btn btn-neon btn-press btn-shine btn-arrow story-shop-btn" href="#shop" data-scroll-shop><span>Shop apps</span>' +
      '<span class="btn-arrow-ic">' + icon('arrow-right', 19) + '</span></a>' +
      '<a class="btn btn-outline-neon btn-press story-flash-btn" href="#flash-sale" data-scroll-flash>View Flash Sale</a>' +
      '<p class="story-scroll-hint">Scroll to unlock <span aria-hidden="true">↓</span></p>' +
    '</div>' +
    '</div></section>';
}
function compactHeroHtml(s) {
  return '<section class="compact-hero">' + storyTopHtml() +
    '<div class="compact-hero-in">' +
    '<span class="premium-pill">' + icon('terminal', 18) + 'Premium Access</span>' +
    '<h1>Premium apps.<span class="accent">Drive access unlocked.</span></h1>' +
    '<p class="hero-sub">Pay with bKash, Nagad or Rocket. We verify, then your Drive access opens.</p>' +
    '<div class="hero-ctas">' +
    '<a class="btn btn-neon btn-press btn-shine btn-arrow" href="#shop" data-scroll-shop><span>' +
      esc(s.heroCtaPrimary || 'Shop apps') + '</span><span class="btn-arrow-ic">' + icon('arrow-right', 19) + '</span></a>' +
    '<a class="btn btn-outline-neon btn-press btn-border-draw" href="#flash-sale" data-scroll-flash>View Flash Sale</a>' +
    (s.storyEnabled !== false
      ? '<button class="btn btn-ghost-story" type="button" data-replay-story>Replay story</button>' : '') +
    '</div></div></section>';
}
function homeHtml() {
  const s = state.settings;
  const inStock = state.products.filter((p) => p.stock);
  const flash = sortProducts(inStock.filter((p) => discountPct(p) > 0), 'discount');
  const featured = sortProducts(inStock, 'discount').slice(0, 6);
  const showStory = s.storyEnabled !== false &&
    (state.storyReplay || !loadLocal('ds_story_seen', false));
  const hero = showStory ? unlockStoryHtml(featured) : compactHeroHtml(s);
  let html = '<div class="trust-strip home-trust" data-reveal>' +
    '<span>' + icon('wallet', 24) + 'bKash · Nagad · Rocket</span>' +
    '<span>' + icon('shield', 24) + 'Verified access</span>' +
    '<span>' + icon('headphones', 24) + 'WhatsApp support</span></div>';
  if (featured.length) {
    html += '<section class="section lux-section" data-reveal>' +
      sectionHeadHtml(s.featuredHeading || 'Featured apps',
        '<a class="view-all" href="#/products">View all ' + icon('arrow-right', 17) + '</a>') +
      '<div class="hrow" data-hrow>' + featured.map(cardHtml).join('') + '</div></section>';
  }
  if (flash.length) {
    html += '<section class="section lux-section" id="flash-sale" data-reveal>' +
      sectionHeadHtml(s.flashHeading || 'Flash Sale', sortSelectHtml('flash-sort', state.flashSort || 'discount')) +
      '<div class="hrow" id="flash-grid" data-hrow>' + sortProducts(flash, state.flashSort || 'discount').slice(0, 8).map(cardHtml).join('') + '</div></section>';
  }
  if (state.categories.length) {
    html += '<section class="section lux-section" data-reveal="left">' +
      sectionHeadHtml(s.categoriesHeading || 'Shop by category',
        '<a class="view-all" href="#/products">View all ' + icon('arrow-right', 17) + '</a>') +
      '<div class="cat-row lux-cat-row">' + state.categories.map((c) => {
        const count = state.products.filter((p) => p.categoryId === c.id).length;
        return '<a class="cat-tile" data-reveal="zoom" href="#/products?cat=' + c.id + '"><span class="cat-icon">' + icon(c.icon || 'grid', 24) + '</span>' +
          '<span>' + esc(c.name) + '</span>' +
          (count ? '<small class="cat-count">' + count + (count === 1 ? ' app' : ' apps') + '</small>' : '') + '</a>';
      }).join('') + '</div></section>';
  }
  const shopList = homeShopList();
  const shopHeading = (!s.shopHeading || s.shopHeading === 'The full app collection')
    ? 'All apps' : s.shopHeading;
  html += '<section class="section lux-section" id="shop" data-reveal>' +
    sectionHeadHtml(shopHeading, sortSelectHtml('home-sort', state.homeSort || 'discount')) +
    '<div class="shop-toolbar"><div class="search-bar home-search"><input id="home-search-input" type="search" placeholder="Search apps..." value="' +
    esc(state.homeQuery || '') + '" aria-label="Search apps">' +
    '<button class="icon-btn" id="home-search-go" aria-label="Search">' + icon('search', 20) + '</button></div>' +
    '<div class="filter-toggle-row"><span>In stock only</span>' +
    '<button type="button" class="switch' + (state.homeStockOnly ? ' on' : '') +
    '" id="home-stock-toggle" aria-label="Show in-stock apps only" aria-pressed="' + !!state.homeStockOnly + '"></button></div>' +
    '<div class="chips" id="home-chips">' +
    '<button class="chip' + ((state.homeCat || 'all') === 'all' ? ' active' : '') + '" data-home-chip="all">All</button>' +
    state.categories.map((c) => '<button class="chip' + (state.homeCat === c.id ? ' active' : '') + '" data-home-chip="' + c.id + '">' + esc(c.name) + '</button>').join('') +
    '</div></div>' +
    (shopList.length
      ? '<div class="grid" id="home-grid">' + shopList.map(cardHtml).join('') + '</div>'
      : '<div class="panel empty"><div class="empty-icon">' + icon('search', 32) + '</div><h3>No apps found</h3><p>Try a different search or category.</p></div>') +
    '</section>';
  const steps = [
    ['Choose and pay', 'Pick your app and pay by bKash, Nagad or Rocket Send Money.'],
    ['We verify payment', 'Enter your sender number and TrxID. Your order stays pending until payment is confirmed.'],
    ['Drive access opens', 'Once confirmed, your Drive button appears in My Downloads.'],
  ];
  html += '<section class="section lux-section how-section" data-reveal>' + sectionHeadHtml(s.howHeading || 'How it works') +
    '<ol class="how-steps">' + steps.map(([t, d], i) =>
      '<li data-reveal="left"><span class="how-num">' + (i + 1) + '</span><div><h3>' + t + '</h3><p>' + d + '</p></div></li>').join('') +
    '</ol></section>';
  const faqs = Array.isArray(s.faqItems) ? s.faqItems.filter((f) => f && f.q && f.a) : [];
  if (faqs.length) {
    html += '<section class="section lux-section" data-reveal="left">' + sectionHeadHtml(s.faqHeading || 'Questions, answered') +
      '<div class="faq-list">' + faqs.map((f, i) =>
        accordionHtml(f.q, '<p class="details-text" style="margin:0">' + esc(f.a) + '</p>', i === 0)).join('') +
      '</div></section>';
  }
  if (!state.products.length) {
    html += '<div class="panel empty" style="margin-top:26px"><div class="empty-icon">' + icon('package', 32) + '</div>' +
      '<h3>No apps yet</h3><p>New premium apps are coming soon.</p></div>';
  }
  return hero + '<main class="wrap home-wrap">' + html + footerHtml() + '</main>' + bottomNavHtml('home');
}

/* Unlock Journey: scroll progress drives one travelling app icon.
   Native scroll, transform/opacity only, reversible. */
let storyScrollHandler = null;
function markStorySeen() { saveLocal('ds_story_seen', true); }
function initUnlockStory() {
  const section = $('#unlock-story');
  if (storyScrollHandler) {
    window.removeEventListener('scroll', storyScrollHandler);
    storyScrollHandler = null;
  }
  if (!section) return;
  const copies = $$('[data-story-copy]', section);
  const dots = $$('[data-story-dot]', section);
  const traveller = $('#story-traveller', section);
  const behind = $('.story-behind', section);
  const paycard = $('.story-paycard', section);
  const folder = $('.story-folder', section);
  const locked = $('.story-padlock.is-locked', section);
  const opened = $('.story-padlock.is-open', section);
  const label = $('#story-access-label', section);
  const ring = $('.story-ring', section);
  const hint = $('.story-scroll-hint', section);
  const flashBtn = $('.story-flash-btn', section);
  const skip = $('[data-story-skip]', section);
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const KEYS = [
    { y: 8, scale: 1, behind: 0, card: 0, folder: 0, open: 0, ring: .55 },
    { y: -8, scale: 1.07, behind: 1, card: 0, folder: 0, open: 0, ring: .7 },
    { y: 0, scale: .92, behind: .25, card: 1, folder: 0, open: 0, ring: .8 },
    { y: -12, scale: 1.1, behind: 0, card: 0, folder: 0, open: 1, ring: 1 },
    { y: 58, scale: .76, behind: 0, card: 0, folder: 1, open: 1, ring: .85 },
  ];
  const apply = (p) => {
    const f = clamp01(p) * 4;
    const i = Math.min(3, Math.floor(f));
    const t = f - i;
    const a = KEYS[i], b = KEYS[i + 1];
    const v = {};
    for (const k of Object.keys(a)) v[k] = lerp(a[k], b[k], t);
    copies.forEach((el, idx) => {
      const d = f - idx;
      el.style.opacity = String(clamp01(1 - Math.abs(d) * 1.55));
      el.style.transform = 'translateY(' + (-d * 26).toFixed(1) + 'px)';
      el.style.pointerEvents = Math.abs(d) < .5 ? 'auto' : 'none';
    });
    dots.forEach((el, idx) => el.classList.toggle('active', idx === Math.round(f)));
    if (traveller) traveller.style.transform =
      'translate(-50%, calc(-50% + ' + v.y.toFixed(1) + 'px)) scale(' + v.scale.toFixed(3) + ')';
    if (behind) {
      behind.style.opacity = String(v.behind);
      behind.style.transform = 'translate(-50%,-50%) scale(' + (0.92 + v.behind * 0.08).toFixed(3) + ')';
    }
    if (paycard) {
      paycard.style.opacity = String(v.card);
      paycard.style.transform = 'translate(-50%,-50%) scaleX(' + (0.72 + v.card * 0.28).toFixed(3) + ')';
    }
    if (folder) {
      folder.style.opacity = String(v.folder);
      folder.style.transform = 'translate(-50%, 34%) scale(' + (0.85 + v.folder * 0.15).toFixed(3) + ')';
    }
    if (locked) locked.style.opacity = String(1 - v.open);
    if (opened) opened.style.opacity = String(v.open);
    if (ring) ring.style.opacity = String(v.ring);
    if (label) label.textContent = v.open > .5 ? 'access_granted' : 'access_locked';
    if (hint) hint.style.opacity = String(clamp01(1 - f * 1.6));
    if (flashBtn) {
      const show = f > 3.45;
      flashBtn.style.opacity = show ? '1' : '0';
      flashBtn.style.pointerEvents = show ? 'auto' : 'none';
      flashBtn.style.transform = show ? 'translateY(0)' : 'translateY(10px)';
    }
    if (skip) skip.style.opacity = f > 3.6 ? '0' : '1';
    if (p > .96) markStorySeen();
  };
  if (REDUCED_MOTION) { section.classList.add('story-reduced'); apply(0); }
  else {
    let ticking = false;
    const update = () => {
      ticking = false;
      if (!document.body.contains(section)) return;
      const total = section.offsetHeight - window.innerHeight;
      const p = total > 0 ? (window.scrollY - section.offsetTop) / total : 0;
      apply(p);
    };
    storyScrollHandler = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', storyScrollHandler, { passive: true });
    update();
  }
  dots.forEach((dot) => dot.onclick = () => {
    const idx = Number(dot.getAttribute('data-story-dot')) || 0;
    const total = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: section.offsetTop + total * idx / 4,
      behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
  });
  if (skip) skip.onclick = () => {
    markStorySeen();
    const shop = $('#shop');
    if (shop) shop.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'start' });
  };
}

function bindHome() {
  initUnlockStory();
  bindChrome(); bindCards(document); bindAccordions(document);
  const sel = $('#flash-sort');
  if (sel) sel.onchange = () => { state.flashSort = sel.value; render(); };
  const homeSort = $('#home-sort');
  if (homeSort) homeSort.onchange = () => { state.homeSort = homeSort.value; render(); };
  const stockToggle = $('#home-stock-toggle');
  if (stockToggle) stockToggle.onclick = () => { state.homeStockOnly = !state.homeStockOnly; render(); };
  $$('[data-home-chip]').forEach((b) => b.onclick = () => {
    state.homeCat = b.getAttribute('data-home-chip');
    const grid = $('#home-grid');
    if (grid && !REDUCED_MOTION) { grid.outerHTML = skeletonGridHtml(4); setTimeout(render, 200); }
    else render();
  });
  const input = $('#home-search-input');
  if (input) {
    let timer = null;
    input.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        state.homeQuery = input.value;
        const grid = $('#home-grid');
        const finish = () => {
          const keepFocus = document.activeElement === input;
          render();
          if (keepFocus) { const el = $('#home-search-input'); if (el) { el.focus({ preventScroll: true }); el.setSelectionRange(el.value.length, el.value.length); } }
        };
        if (grid && !REDUCED_MOTION && input.value.trim()) { grid.outerHTML = skeletonGridHtml(4); setTimeout(finish, 200); }
        else finish();
      }, 350);
    });
    const go = $('#home-search-go');
    if (go) go.onclick = () => { state.homeQuery = input.value; render(); };
  }
  $$('[data-scroll-shop]').forEach((a) => a.onclick = (e) => {
    e.preventDefault();
    markStorySeen();
    const shop = $('#shop');
    if (shop) shop.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'start' });
  });
  $$('[data-scroll-flash]').forEach((a) => a.onclick = (e) => {
    e.preventDefault();
    markStorySeen();
    const flash = $('#flash-sale');
    if (flash) flash.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'start' });
    else location.hash = '#/products';
  });
  $$('[data-replay-story]').forEach((b) => b.onclick = () => {
    state.storyReplay = true;
    pendingScrollTop = true;
    render();
  });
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
  let list = state.products.filter((p) =>
    (!inStockOnly || p.stock) &&
    (catId === 'all' || p.categoryId === catId) &&
    productMatches(p, search));
  list = sortProducts(list, sort);
  const pages = Math.ceil(list.length / perPage);
  const pageItems = list.slice((page - 1) * perPage, page * perPage);

  let html = '<section class="hero rise" style="margin-top:16px">' + '<div class="hero-in"><div class="hero-text">' +
    '<h1>Our Apps</h1><p>Premium apps for you</p></div>' +
    '<div class="hero-art">' + heroBagArt() + '</div></div></section>';

  html += '<div style="margin-top:18px"><div class="search-bar' + (q.focus === 'search' ? ' search-expand' : '') + '">' +
    '<input id="search-input" type="search" placeholder="Search apps..." value="' + esc(q.q || '') + '" aria-label="Search apps">' +
    '<button class="icon-btn" id="search-go" aria-label="Search">' + icon('search', 20) + '</button></div>' +
    '<div class="filter-toggle-row"><span>Show in-stock apps only</span>' +
    '<button type="button" class="switch' + (inStockOnly ? ' on' : '') + '" id="stock-toggle" aria-label="Show in-stock apps only" aria-pressed="' + inStockOnly + '"></button></div>' +
    '<div class="chips">' +
    '<button class="chip' + (catId === 'all' ? ' active' : '') + '" data-chip="all">All</button>' +
    state.categories.map((c) => '<button class="chip' + (catId === c.id ? ' active' : '') + '" data-chip="' + c.id + '">' + esc(c.name) + '</button>').join('') +
    '</div></div>';

  html += '<div class="section-head" style="margin-top:16px"><h2 style="font-size:19px">' +
    (catId === 'all' ? 'All Apps' : esc((categoryById(catId) || {}).name || 'Apps')) +
    ' <span style="color:var(--muted);font-size:14px">(' + list.length + ')</span></h2><div class="spacer"></div>' +
    sortSelectHtml('products-sort', sort) + '</div>';

  if (!pageItems.length) {
    html += '<div class="panel empty"><div class="empty-icon">' + icon('search', 32) + '</div>' +
      '<h3>No apps found</h3><p>Try a different search or category.</p></div>';
  } else {
    html += '<div class="grid" id="products-grid">' + pageItems.map(cardHtml).join('') + '</div>';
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
function bindProducts() {
  bindChrome(); bindCards(document);
  const input = $('#search-input');
  let timer = null;
  const applySearch = () => {
    const val = input.value;
    history.replaceState(null, '', productsUrl({ q: val, page: '' }));
    state.route.query.q = val;
    const grid = $('#products-grid');
    const finish = () => {
      const keepFocus = document.activeElement === input;
      render();
      if (keepFocus) { const el = $('#search-input'); el.focus({ preventScroll: true }); el.setSelectionRange(el.value.length, el.value.length); }
    };
    if (grid && !REDUCED_MOTION && val.trim()) { grid.outerHTML = skeletonGridHtml(4); setTimeout(finish, 200); }
    else finish();
  };
  input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(applySearch, 350); });
  $('#search-go').onclick = () => { location.hash = productsUrl({ q: input.value, page: '' }); };
  if (state.route.query.focus === 'search') setTimeout(() => input.focus({ preventScroll: true }), 60);
  $$('[data-chip]').forEach((b) => b.onclick = () => {
    const grid = $('#products-grid');
    const go = () => { location.hash = productsUrl({ cat: b.getAttribute('data-chip'), page: '' }); };
    if (grid && !REDUCED_MOTION) { grid.outerHTML = skeletonGridHtml(6); setTimeout(go, 220); }
    else go();
  });
  const stockToggle = $('#stock-toggle');
  if (stockToggle) stockToggle.onclick = () => {
    const on = stockToggle.classList.toggle('on');
    stockToggle.setAttribute('aria-pressed', on ? 'true' : 'false');
    setTimeout(() => { location.hash = productsUrl({ stock: on ? '1' : '', page: '' }); }, REDUCED_MOTION ? 0 : 180);
  };
  $('#products-sort').onchange = (e) => { location.hash = productsUrl({ sort: e.target.value, page: '' }); };
  $$('[data-page]').forEach((b) => b.onclick = () => { pendingScrollTop = true; location.hash = productsUrl({ page: b.getAttribute('data-page') }); });
}

/* ---------- product detail ---------- */
function detailHtml(p) {
  const pct = discountPct(p);
  const wished = state.wishlist.includes(p.id);
  const related = state.products.filter((x) => x.id !== p.id && x.categoryId === p.categoryId).slice(0, 4);
  const fallbackRelated = related.length ? related : state.products.filter((x) => x.id !== p.id).slice(0, 4);
  const cat = categoryById(p.categoryId);
  const catSlug = cat ? cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') : 'premium_apps';
  let html = '<section class="detail-hero rise">' +
    '<div class="detail-hero-glow" aria-hidden="true"></div>' +
    '<div class="detail-hero-icon">' + appIconArt(p) + '</div>' +
    '<button class="heart-btn detail-heart' + (wished ? ' on' : '') + '" data-wish="' + p.id + '" aria-label="Wishlist"><span class="heart-liquid"></span>' + icon('heart', 21) + '</button></section>' +
    '<p class="detail-cat-label">~/' + esc(catSlug) + '</p>' +
    '<h1 class="detail-name">' + esc(p.name) + '</h1>' +
    '<div class="detail-price"><span class="price">' + taka(p.price) + '</span>' +
    (p.oldPrice > p.price ? '<span class="old-price">' + taka(p.oldPrice) + '</span>' : '') +
    (pct ? '<span class="pill-off">-' + pct + '%</span>' : '') +
    (p.stock ? '' : '<span class="stock-out">Out of stock</span>') + '</div>';

  html += '<div style="margin-top:20px;display:grid;gap:11px">';
  if (p.includes && p.includes.length) {
    html += accordionHtml('App Includes', '<ul class="includes" style="margin:0">' +
      p.includes.map((i) => '<li>' + icon('check', 20) + esc(i) + '</li>').join('') + '</ul>', true);
  }
  if (p.details) {
    html += accordionHtml('Details', '<p class="details-text" style="margin:0">' + esc(p.details) + '</p>', !(p.includes && p.includes.length));
  }
  html += accordionHtml('How you get access',
    '<ul class="includes" style="margin:0">' +
    '<li>' + icon('check', 20) + 'Pay with bKash, Nagad or Rocket at checkout.</li>' +
    '<li>' + icon('check', 20) + 'Your order stays Pending verification until payment is confirmed.</li>' +
    '<li>' + icon('check', 20) + 'After confirmation, the Drive access button opens in My Downloads.</li></ul>', false);
  html += '</div>';
  html += '<div class="secure-card">' + icon('shield', 30) +
    '<div><b>Secure Payment</b><span>Pay with bKash, Nagad or Rocket. Drive access opens here after payment confirmation.</span></div></div>';

  if (fallbackRelated.length) {
    html += '<section class="section"><div class="section-head"><h2>You may also like</h2></div>' +
      '<div class="grid">' + fallbackRelated.map(cardHtml).join('') + '</div></section>';
  }
  const buyBar = '<div class="sticky-buy"><div class="sticky-buy-in">' +
    (p.stock
      ? '<button class="btn btn-ghost btn-press btn-add-morph" id="detail-add">' + icon('cart', 19) + '<span>Add to Cart</span></button>' +
        '<button class="btn btn-primary btn-press btn-liquid" id="detail-buy"><span>Buy Now</span></button>'
      : '<button class="btn btn-ghost" disabled>Out of Stock</button>') +
    '</div></div>';
  return headerHtml('#/products') + '<main class="wrap detail-wrap">' + html + footerHtml() + '</main>' + buyBar + bottomNavHtml('category');
}
function bindDetail(p) {
  bindChrome(); bindCards(document); bindAccordions(document);
  const add = $('#detail-add'), buy = $('#detail-buy');
  if (add) add.onclick = () => {
    if (!state.cart.includes(p.id)) { state.cart.push(p.id); saveLocal('ds_cart', state.cart); }
    const done = morphButton(add, 'Added');
    setTimeout(() => { done(true); toast('Added to cart'); }, REDUCED_MOTION ? 0 : 300);
    setTimeout(render, REDUCED_MOTION ? 80 : 1050);
  };
  if (buy) buy.onclick = () => {
    if (!state.cart.includes(p.id)) { state.cart.push(p.id); saveLocal('ds_cart', state.cart); }
    const done = morphButton(buy);
    setTimeout(() => { done(true); location.hash = '#/checkout'; }, REDUCED_MOTION ? 0 : 280);
  };
}

/* ---------- cart ---------- */
function cartItems() {
  return state.cart.map(productById).filter(Boolean);
}
function cartTotals() {
  const items = cartItems();
  const subtotal = items.reduce((s, p) => s + (p.oldPrice || p.price), 0);
  const total = items.reduce((s, p) => s + p.price, 0);
  return { items, subtotal, total, discount: subtotal - total };
}
function cartHtml() {
  const { items, subtotal, total, discount } = cartTotals();
  let html = '<h1 class="page-title">Your Cart</h1><p class="page-sub">Review your items before checkout</p>';
  if (!items.length) {
    html += '<div class="panel empty"><div class="empty-icon">' + icon('cart', 32) + '</div>' +
      '<h3>Your cart is empty</h3><p>Add a premium app to get started.</p>' +
      '<a class="btn btn-primary" href="#/products" style="margin-top:14px">Explore Store</a></div>';
    return pageShell('cart', html);
  }
  html += '<div class="panel" style="padding:6px 8px">' + items.map((p) =>
    '<div class="cart-item"><a class="cart-thumb" href="#/product/' + p.id + '">' + productArt(p) + '</a>' +
    '<div class="cart-item-main"><div class="cart-item-name">' + esc(p.name) + '</div>' +
    '<div style="margin-top:5px"><span class="price" style="font-size:17px">' + taka(p.price) + '</span> ' +
    (p.oldPrice > p.price ? '<span class="old-price">' + taka(p.oldPrice) + '</span>' : '') + '</div></div>' +
    '<button class="trash-btn" data-remove-cart="' + p.id + '" aria-label="Remove">' + icon('trash', 20) + '</button></div>'
  ).join('') + '</div>';
  html += '<div class="panel" style="margin-top:16px">' +
    '<div class="summary-row"><span>Subtotal</span><span>' + taka(subtotal) + '</span></div>' +
    (discount > 0 ? '<div class="summary-row"><span>Discount</span><span class="neg">-' + taka(discount) + '</span></div>' : '') +
    '<div class="summary-row total"><span>Total</span><span>' + taka(total) + '</span></div>' +
    '<a class="btn btn-primary btn-block" href="#/checkout" style="margin-top:16px;padding:16px">Proceed to Checkout ' + icon('arrow-right', 18) + '</a>' +
    '<a class="btn btn-ghost btn-block" href="#/products" style="margin-top:11px;padding:15px">Continue Shopping</a></div>';
  return pageShell('cart', html);
}
function bindCart() {
  bindChrome();
  $$('[data-remove-cart]').forEach((b) => b.onclick = () => {
    const id = b.getAttribute('data-remove-cart');
    const idx = state.cart.indexOf(id);
    const row = b.closest('.cart-item');
    const doRemove = () => {
    state.cart = state.cart.filter((x) => x !== id);
    saveLocal('ds_cart', state.cart);
    render();
    undoToast('Removed from cart', () => {
      state.cart.splice(Math.min(Math.max(idx, 0), state.cart.length), 0, id);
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
function checkoutHtml() {
  const { items, subtotal, total, discount } = cartTotals();
  let html = '<h1 class="page-title">Checkout</h1><p class="page-sub">Complete your purchase</p>' + stepsHtml(2);
  if (!items.length) {
    html += '<div class="panel empty"><div class="empty-icon">' + icon('cart', 32) + '</div>' +
      '<h3>Your cart is empty</h3><p>Add an app before checkout.</p>' +
      '<a class="btn btn-primary" href="#/products" style="margin-top:14px">Explore Store</a></div>';
    return pageShell('cart', html);
  }
  const s = state.settings;
  const method = PAY_METHODS.find((m) => m.key === state.checkoutMethod) || PAY_METHODS[0];
  const payNumber = s[method.key] || '';
  const anyNumber = s.bkash || s.nagad || s.rocket;

  html += '<div class="panel" style="margin-bottom:16px"><h3 style="margin:0 0 12px;color:var(--navy)">Your Order</h3>' +
    items.map((p) => '<div class="summary-row"><span>' + esc(p.name) + '</span><span>' + taka(p.price) + '</span></div>').join('') +
    (discount > 0 ? '<div class="summary-row"><span>Subtotal</span><span>' + taka(subtotal) + '</span></div>' +
      '<div class="summary-row"><span>Discount</span><span class="neg">-' + taka(discount) + '</span></div>' : '') +
    '<div class="summary-row total"><span>Total to Pay</span><span>' + taka(total) + '</span></div></div>';

  html += '<form id="checkout-form" class="panel" novalidate>' +
    '<div id="checkout-error"></div>' +
    '<div class="field"><label for="co-name">Your Name</label>' +
    '<input id="co-name" autocomplete="name" placeholder="Full name" value="' + esc(state.profile.name || '') + '"></div>' +
    '<div class="field"><label for="co-phone">Phone / WhatsApp Number</label>' +
    '<input id="co-phone" autocomplete="tel" inputmode="tel" placeholder="01XXXXXXXXX" value="' + esc(state.profile.phone || '') + '"></div>' +
    '<div class="field"><label>Payment Method</label>' +
    PAY_METHODS.map((m) =>
      '<button type="button" class="pay-option' + (state.checkoutMethod === m.key ? ' selected' : '') + '" data-pay-method="' + m.key + '">' +
      '<span class="pay-logo ' + m.cls + '">' + m.short + '</span>' +
      '<span><b>' + m.label + '</b><small>Send Money</small></span><span class="radio-dot"></span></button>'
    ).join('') + '</div>';

  if (!anyNumber) {
    html += '<div class="warn-box">' + icon('clock', 20) +
      '<span>Payment numbers are not set yet. Please contact support before paying, or try again shortly.</span></div>';
  } else if (payNumber) {
    html += '<div class="pay-number-box"><div style="font-weight:800;color:var(--muted);font-size:13px">Send ' + taka(total) + ' to this ' + method.label + ' number (Send Money)</div>' +
      '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:6px"><span class="num">' + esc(payNumber) + '</span>' +
      '<button type="button" class="copy-btn" id="copy-pay-number">' + icon('copy', 15) + 'Copy</button></div></div>';
  } else {
    html += '<div class="warn-box">' + icon('clock', 20) +
      '<span>The ' + method.label + ' number is not set yet. Please choose another payment method.</span></div>';
  }

  html += '<div class="field"><label for="co-sender">Sender Number (the number you paid from)</label>' +
    '<input id="co-sender" inputmode="tel" placeholder="01XXXXXXXXX"></div>' +
    '<div class="field"><label for="co-trx">Transaction ID (TrxID)</label>' +
    '<input id="co-trx" placeholder="e.g. 9HX7K2LMNP" autocapitalize="characters"></div>' +
    '<button class="btn btn-primary btn-block btn-press btn-arrow" id="pay-now" style="padding:16px;font-size:16.5px"><span>Pay Now</span><span class="btn-arrow-ic">' + icon('arrow-right', 18) + '</span></button>' +
    '<p style="text-align:center;color:var(--muted);font-weight:600;font-size:13.5px;margin:14px 0 2px">After you submit, your order stays <b>Pending verification</b>. Drive access opens here once payment is confirmed.</p>' +
    '</form>';
  return pageShell('cart', html, '#/cart');
}
function bindCheckout() {
  bindChrome();
  $$('[data-pay-method]').forEach((b) => b.onclick = () => {
    state.checkoutMethod = b.getAttribute('data-pay-method');
    const keep = {
      name: $('#co-name').value, phone: $('#co-phone').value,
      sender: $('#co-sender').value, trx: $('#co-trx').value,
    };
    render();
    $('#co-name').value = keep.name; $('#co-phone').value = keep.phone;
    $('#co-sender').value = keep.sender; $('#co-trx').value = keep.trx;
  });
  const copyBtn = $('#copy-pay-number');
  if (copyBtn) copyBtn.onclick = () => copyWithMorph(copyBtn, state.settings[state.checkoutMethod] || '', 'Number copied');
  const form = $('#checkout-form');
  if (!form) return;
  form.onsubmit = async (e) => {
    e.preventDefault();
    const btn = $('#pay-now');
    const errBox = $('#checkout-error');
    errBox.innerHTML = '';
    const morphDone = morphButton(btn, 'Order placed');
    try {
      const data = await api('/api/orders', {
        method: 'POST',
        body: {
          name: $('#co-name').value, phone: $('#co-phone').value,
          method: state.checkoutMethod, sender: $('#co-sender').value,
          trxId: $('#co-trx').value, productIds: state.cart,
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
      morphDone(true);
      setTimeout(() => { location.hash = '#/order-done'; }, REDUCED_MOTION ? 0 : 420);
    } catch (err) {
      errBox.innerHTML = '<div class="error-box shake">' + esc(err.message) + '</div>';
      if (btn && !REDUCED_MOTION) { btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake'); }
      morphDone(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };
}
function orderDoneHtml() {
  const o = state.lastOrder;
  if (!o) { location.hash = '#/orders'; return pageShell('account', ''); }
  const html = stepsHtml(3) +
    '<div class="panel success-hero rise"><p class="term-label">&gt; order_received_</p><div class="success-ring">' + icon('check', 40) + '</div>' +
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
  return '<span class="status-pill status-pending">' + icon('clock', 13) + 'Pending verification</span>';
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
      productArt({ image: it.image, art: it.art, name: it.name }) + '</span>' +
      '<span style="font-weight:800;color:var(--navy);font-size:14px;flex:1">' + esc(it.name) + '</span>' +
      '<span style="font-weight:800;color:var(--muted)">' + taka(it.price) + '</span></div>'
    ).join('') + '</div>';
  if (o.status === 'confirmed') {
    html += '<p class="term-label granted">[ ACCESS GRANTED ]</p>' + o.items.filter((it) => it.driveLink).map((it) =>
      '<a class="btn drive-btn" href="' + esc(it.driveLink) + '" target="_blank" rel="noopener">' +
      icon('download', 19) + 'Open Drive Access' + (o.items.length > 1 ? ' — ' + esc(it.name.replace(/^Sample:\s*/, '')) : '') + '</a>'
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
    btn.disabled = true; btn.textContent = 'Searching…';
    try {
      const code = $('#find-code').value.trim().toUpperCase();
      const phone = $('#find-phone').value.trim();
      const data = await api('/api/orders/lookup', { method: 'POST', body: { code, phone } });
      if (!state.myOrders.some((o) => o.code === data.order.code)) {
        state.myOrders.unshift({ code: data.order.code, phone });
        saveLocal('ds_my_orders', state.myOrders);
      }
      toast('Order found');
      render();
    } catch (err) {
      $('#find-error').innerHTML = '<div class="error-box">' + esc(err.message) + '</div>';
      btn.disabled = false; btn.textContent = 'Find Order';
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
      '<h3>Your wishlist is empty</h3><p>Tap the heart on any app to save it here.</p>' +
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
      '<p class="details-text" style="margin:0">After your payment is confirmed. Until then your order shows Pending verification and the Drive button stays hidden. Once confirmed, it opens in My Downloads.</p>', true) +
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
  return '<div class="login-wrap"><div class="login-bg-wrap">' + bgLayerHtml() + '<div class="panel" style="padding:30px 24px">' +
    '<div style="display:flex;justify-content:center;margin-bottom:8px">' + logoHtml() + '</div>' +
    '<h1 style="text-align:center;color:var(--navy);font-size:23px;margin:14px 0 4px">Admin Login</h1>' +
    '<p style="text-align:center;color:var(--muted);font-weight:600;margin:0 0 20px">Enter the admin password to continue.</p>' +
    '<div id="login-error"></div>' +
    '<form id="login-form"><div class="field"><label for="admin-password">Password</label>' +
    '<input id="admin-password" type="password" autocomplete="current-password" placeholder="Admin password"></div>' +
    '<button class="btn btn-primary btn-block" id="login-btn" style="padding:15px">Login</button></form>' +
    '<a href="#/" style="display:flex;align-items:center;justify-content:center;min-height:44px;text-align:center;margin-top:10px;color:var(--blue);font-weight:800">← Back to store</a>' +
    '</div></div></div>';
}
function bindAdminLogin() {
  $('#login-form').onsubmit = async (e) => {
    e.preventDefault();
    const btn = $('#login-btn');
    btn.disabled = true; btn.textContent = 'Checking…';
    try {
      await api('/api/admin/login', { method: 'POST', body: { password: $('#admin-password').value } });
      state.admin = true;
      toast('Welcome back, Admin');
      render();
    } catch (err) {
      $('#login-error').innerHTML = '<div class="error-box">' + esc(err.message) + '</div>';
      btn.disabled = false; btn.textContent = 'Login';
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
    ['customers', 'users', 'Customers'],
    ['categories', 'grid', 'Categories'],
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
    toast('Logged out');
    location.hash = '#/';
  };
}
function salesChartSvg(series, days) {
  const data = series.slice(-days);
  const max = Math.max(100, ...data.map((d) => d.sales));
  const w = 720, h = 210, pad = 34;
  const x = (i) => pad + (i / Math.max(1, data.length - 1)) * (w - pad * 2);
  const y = (v) => h - 28 - (v / max) * (h - 58);
  const points = data.map((d, i) => x(i).toFixed(1) + ',' + y(d.sales).toFixed(1)).join(' ');
  const area = pad + ',' + (h - 28) + ' ' + points + ' ' + x(data.length - 1).toFixed(1) + ',' + (h - 28);
  const labelIdx = [0, Math.floor(data.length / 2), data.length - 1];
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:auto" role="img" aria-label="Sales chart">' +
    '<defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#39ff14" stop-opacity=".28"/><stop offset="1" stop-color="#39ff14" stop-opacity="0"/></linearGradient></defs>' +
    [0.25, 0.55, 0.85].map((f) => '<line x1="' + pad + '" x2="' + (w - pad) + '" y1="' + (h - 28 - f * (h - 58)) + '" y2="' + (h - 28 - f * (h - 58)) + '" stroke="#e3ebf7" stroke-width="1.5"/>').join('') +
    '<polygon points="' + area + '" fill="url(#chartFill)"/>' +
    '<polyline points="' + points + '" fill="none" stroke="#39ff14" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    data.map((d, i) => d.sales > 0 ? '<circle cx="' + x(i) + '" cy="' + y(d.sales) + '" r="4.5" fill="#fff" stroke="#39ff14" stroke-width="3"><title>' + d.date + ': ' + taka(d.sales) + '</title></circle>' : '').join('') +
    labelIdx.map((i) => '<text x="' + x(i) + '" y="' + (h - 6) + '" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="700" fill="#7fae88">' +
      new Date(data[i].date + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + '</text>').join('') +
    '<text x="' + pad + '" y="18" font-family="Nunito,sans-serif" font-size="13" font-weight="800" fill="#7fae88">Max ' + taka(max) + ' / day</text></svg>';
}
function adminDashboardHtml() {
  const d = state.adminData, st = d.stats;
  const cards = [
    ['wallet', 'Total Sales', taka(st.totalSales)],
    ['package', 'Total Orders', st.totalOrders],
    ['clock', 'Pending Orders', st.pendingOrders],
    ['users', 'Customers', st.customers],
  ];
  let html = '<h1>Dashboard</h1><p class="sub">Welcome back, Admin!</p>' +
    '<div class="stat-grid">' + cards.map(([ic, label, value]) =>
      '<div class="stat-card"><div class="stat-icon">' + icon(ic, 23) + '</div>' +
      '<div class="stat-label">' + label + '</div><div class="stat-value">' + value + '</div></div>').join('') + '</div>' +
    '<div class="panel chart-card"><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px">' +
    '<h3 style="margin:0;color:var(--navy)">Sales Overview</h3><div style="flex:1"></div>' +
    '<span class="range-toggle">' + [7, 30, 90].map((n) =>
      '<button data-chart-days="' + n + '" class="' + (state.chartDays === n ? 'active' : '') + '">' + n + 'd</button>').join('') + '</span></div>' +
    salesChartSvg(st.series, state.chartDays) +
    (st.totalSales === 0 ? '<p style="color:var(--muted);font-weight:600;margin:10px 0 0">No confirmed sales yet — the chart will fill in as orders are confirmed.</p>' : '') +
    '</div>';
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
      productArt({ image: it.image, art: it.art, name: it.name }) + '</span>' +
      '<span style="font-weight:800;color:var(--navy);font-size:14px;flex:1">' + esc(it.name) + '</span>' +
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
function adminProductsHtml() {
  const d = state.adminData;
  let html = '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><div><h1>Apps Management</h1>' +
    '<p class="sub" style="margin-bottom:0">' + d.products.length + ' products</p></div><div style="flex:1"></div>' +
    '<button class="btn btn-primary" id="add-product-btn">' + icon('plus', 18) + 'Add Product</button></div>' +
    '<div class="table-wrap" style="margin-top:20px"><table><thead><tr>' +
    '<th>Image</th><th>Name</th><th>Price</th><th>Status</th><th>Action</th></tr></thead><tbody>' +
    d.products.map((p) => {
      const cat = d.categories.find((c) => c.id === p.categoryId);
      return '<tr><td><span class="td-thumb">' + productArt(p) + '</span></td>' +
        '<td><b style="color:var(--navy)">' + esc(p.name) + '</b><div style="color:var(--muted);font-size:12.5px">' + esc(cat ? cat.name : '') + (p.sample ? ' • Sample' : '') + '</div></td>' +
        '<td>' + taka(p.price) + (p.oldPrice > p.price ? '<div style="color:var(--muted);font-size:12.5px;text-decoration:line-through">' + taka(p.oldPrice) + '</div>' : '') + '</td>' +
        '<td>' + (p.stock ? '<span class="active-pill">Active</span>' : '<span class="inactive-pill">Out of stock</span>') + '</td>' +
        '<td><div class="row-actions">' +
        '<button class="small-btn blue" data-edit-product="' + p.id + '">' + icon('pencil', 15) + 'Edit</button>' +
        '<button class="small-btn grey" data-dup-product="' + p.id + '">Duplicate</button>' +
        '<button class="small-btn red" data-del-product="' + p.id + '">' + icon('trash', 15) + '</button>' +
        '</div></td></tr>';
    }).join('') + '</tbody></table></div>';
  return adminShellHtml(html);
}
function productFormHtml(p) {
  const d = state.adminData;
  const isNew = !p;
  p = p || { name: '', categoryId: d.categories[0] ? d.categories[0].id : '', price: '', oldPrice: '', details: '', includes: ['Premium App Access', 'Drive Access After Payment Confirmation'], driveLink: '', stock: true, art: 'generic', image: '' };
  return '<h3>' + (isNew ? 'Add App' : 'Edit App') + '</h3>' +
    '<form id="product-form"><div id="product-error"></div>' +
    '<div class="field"><label>App Name</label><input id="pf-name" value="' + esc(p.name) + '" placeholder="e.g. CapCut Pro"></div>' +
    '<div class="form-grid">' +
    '<div class="field"><label>Category</label><select id="pf-category">' +
    d.categories.map((c) => '<option value="' + c.id + '"' + (p.categoryId === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>').join('') + '</select></div>' +
    '<div class="field"><label>Preview Style (if no image)</label><select id="pf-art">' +
    [['generic', 'Generic App'], ['capcut', 'CapCut'], ['netflix', 'Netflix'], ['chatgpt', 'ChatGPT'], ['spotify', 'Spotify'], ['canva', 'Canva'], ['vpn', 'VPN'], ['bundle', 'Bundle'], ['youtube', 'YouTube'], ['facebook', 'Facebook'], ['instagram', 'Instagram']]
      .map(([v, l]) => '<option value="' + v + '"' + (p.art === v ? ' selected' : '') + '>' + l + '</option>').join('') + '</select></div>' +
    '<div class="field"><label>Price (৳)</label><input id="pf-price" type="number" min="0" inputmode="numeric" value="' + esc(p.price) + '"></div>' +
    '<div class="field"><label>Old Price (৳, for discount)</label><input id="pf-old-price" type="number" min="0" inputmode="numeric" value="' + esc(p.oldPrice || '') + '"></div>' +
    '</div>' +
    '<div class="field"><label>App Image / Logo (optional — upload from phone)</label>' +
    '<input id="pf-image-file" type="file" accept="image/png,image/jpeg,image/webp">' +
    (p.image ? '<div style="margin-top:10px" class="cart-thumb">' + productArt(p) + '</div>' : '') + '</div>' +
    '<div class="field"><label>Details</label><textarea id="pf-details" rows="3" placeholder="What the customer gets...">' + esc(p.details || '') + '</textarea></div>' +
    '<div class="field"><label>App Includes (one per line)</label><textarea id="pf-includes" rows="3">' + esc((p.includes || []).join('\n')) + '</textarea></div>' +
    '<div class="field"><label>Google Drive Link (hidden until payment confirmation)</label>' +
    '<input id="pf-drive" value="' + esc(p.driveLink || '') + '" placeholder="https://drive.google.com/..."></div>' +
    '<div class="switch-row"><span>In Stock (visible &amp; buyable)</span>' +
    '<button type="button" class="switch' + (p.stock ? ' on' : '') + '" id="pf-stock" aria-label="In stock"></button></div>' +
    '<div style="display:flex;gap:10px;margin-top:18px"><button type="button" class="btn btn-ghost" id="pf-cancel" style="flex:1">Cancel</button>' +
    '<button class="btn btn-primary" id="pf-save" style="flex:1">' + (isNew ? 'Add App' : 'Save Changes') + '</button></div></form>';
}
function bindProductForm(existing) {
  let imageData = existing ? (existing.image || '') : '';
  let stock = existing ? !!existing.stock : true;
  const stockBtn = $('#pf-stock');
  stockBtn.onclick = () => { stock = !stock; stockBtn.classList.toggle('on', stock); };
  $('#pf-cancel').onclick = closeModal;
  $('#pf-image-file').onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const readLocal = () => {
      if (file.size > 1800000) { toast('Image is too large — please use one under 1.8 MB'); return; }
      const reader = new FileReader();
      reader.onload = () => { imageData = reader.result; toast('Image ready'); };
      reader.readAsDataURL(file);
    };
    const cfg = state.adminData && state.adminData.settings;
    if (cfg && cfg.cloudinaryCloudName && cfg.cloudinaryUploadPreset) {
      try {
        toast('Uploading image…');
        const form = new FormData();
        form.append('file', file);
        form.append('upload_preset', cfg.cloudinaryUploadPreset);
        const res = await fetch('https://api.cloudinary.com/v1_1/' +
          encodeURIComponent(cfg.cloudinaryCloudName) + '/image/upload', { method: 'POST', body: form });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.secure_url) throw new Error('upload failed');
        imageData = data.secure_url;
        toast('Image uploaded');
        return;
      } catch (err) {
        toast('Cloudinary upload failed — using local image');
      }
    }
    readLocal();
  };
  $('#product-form').onsubmit = async (e) => {
    e.preventDefault();
    const btn = $('#pf-save');
    btn.disabled = true; btn.textContent = 'Saving…';
    const body = {
      name: $('#pf-name').value, categoryId: $('#pf-category').value, art: $('#pf-art').value,
      price: Number($('#pf-price').value), oldPrice: Number($('#pf-old-price').value) || 0,
      details: $('#pf-details').value,
      includes: $('#pf-includes').value.split('\n').map((x) => x.trim()).filter(Boolean),
      driveLink: $('#pf-drive').value, image: imageData, stock,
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
function bindAdminProducts() {
  $('#add-product-btn').onclick = () => { openModal(productFormHtml(null)); bindProductForm(null); };
  $$('[data-edit-product]').forEach((b) => b.onclick = () => {
    const p = state.adminData.products.find((x) => x.id === b.getAttribute('data-edit-product'));
    openModal(productFormHtml(p)); bindProductForm(p);
  });
  $$('[data-dup-product]').forEach((b) => b.onclick = async () => {
    await api('/api/admin/products/' + b.getAttribute('data-dup-product') + '/duplicate', { method: 'POST' });
    toast('App duplicated');
    await loadAdminData(); render();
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
function adminCategoriesHtml() {
  const d = state.adminData;
  let html = '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><div><h1>Categories</h1>' +
    '<p class="sub" style="margin-bottom:0">Organise your apps</p></div><div style="flex:1"></div>' +
    '<button class="btn btn-primary" id="add-category-btn">' + icon('plus', 18) + 'Add Category</button></div>' +
    '<div class="table-wrap" style="margin-top:20px"><table><thead><tr><th>Category</th><th>Apps</th><th>Action</th></tr></thead><tbody>' +
    d.categories.map((c) => '<tr><td><span style="display:inline-flex;align-items:center;gap:11px"><span class="cat-icon" style="width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(150deg,#eaf3ff,#dbeaff);color:var(--navy2)">' +
      icon(c.icon || 'grid', 21) + '</span><b style="color:var(--navy)">' + esc(c.name) + '</b></span></td>' +
      '<td>' + d.products.filter((p) => p.categoryId === c.id).length + '</td>' +
      '<td><div class="row-actions"><button class="small-btn blue" data-edit-category="' + c.id + '">' + icon('pencil', 15) + 'Edit</button>' +
      '<button class="small-btn red" data-del-category="' + c.id + '">' + icon('trash', 15) + '</button></div></td></tr>').join('') +
    '</tbody></table></div>';
  return adminShellHtml(html);
}
function categoryFormHtml(c) {
  const icons = ['crown', 'pen-tool', 'play', 'shield', 'zap', 'gift', 'star', 'grid', 'shopping-bag', 'instagram', 'image'];
  return '<h3>' + (c ? 'Edit Category' : 'Add Category') + '</h3><form id="category-form"><div id="category-error"></div>' +
    '<div class="field"><label>Category Name</label><input id="cf-name" value="' + esc(c ? c.name : '') + '" placeholder="e.g. Editing Apps"></div>' +
    '<div class="field"><label>Icon</label><select id="cf-icon">' +
    icons.map((i) => '<option value="' + i + '"' + (c && c.icon === i ? ' selected' : '') + '>' + i + '</option>').join('') + '</select></div>' +
    '<div style="display:flex;gap:10px;margin-top:6px"><button type="button" class="btn btn-ghost" id="cf-cancel" style="flex:1">Cancel</button>' +
    '<button class="btn btn-primary" style="flex:1">Save</button></div></form>';
}
function bindAdminCategories() {
  const open = (c) => {
    openModal(categoryFormHtml(c));
    $('#cf-cancel').onclick = closeModal;
    $('#category-form').onsubmit = async (e) => {
      e.preventDefault();
      try {
        const body = { name: $('#cf-name').value, icon: $('#cf-icon').value };
        if (c) await api('/api/admin/categories/' + c.id, { method: 'PUT', body });
        else await api('/api/admin/categories', { method: 'POST', body });
        closeModal(); toast('Category saved');
        await loadAdminData(); render();
      } catch (err) { $('#category-error').innerHTML = '<div class="error-box">' + esc(err.message) + '</div>'; }
    };
  };
  $('#add-category-btn').onclick = () => open(null);
  $$('[data-edit-category]').forEach((b) => b.onclick = () =>
    open(state.adminData.categories.find((c) => c.id === b.getAttribute('data-edit-category'))));
  $$('[data-del-category]').forEach((b) => b.onclick = () => {
    const c = state.adminData.categories.find((x) => x.id === b.getAttribute('data-del-category'));
    confirmModal('Delete category?', '"' + c.name + '" will be removed.', 'Delete', async () => {
      try {
        await api('/api/admin/categories/' + c.id, { method: 'DELETE' });
        toast('Category deleted');
        await loadAdminData(); render();
      } catch (err) { toast(err.message); }
    });
  });
}
function adminCustomersHtml() {
  const d = state.adminData;
  let html = '<h1>Customers</h1><p class="sub">Everyone who has ordered from your store</p>';
  if (!d.customers.length) {
    html += '<div class="panel empty"><div class="empty-icon">' + icon('users', 32) + '</div><h3>No customers yet</h3><p>Customers will appear here after their first order.</p></div>';
  } else {
    html += '<div class="table-wrap"><table><thead><tr><th>Customer</th><th>Phone</th><th>Orders</th><th>Total Spent</th><th>Last Order</th><th></th></tr></thead><tbody>' +
      d.customers.map((c) => '<tr><td><b style="color:var(--navy)">' + esc(c.name) + '</b></td><td>' + esc(c.phone) + '</td>' +
        '<td>' + c.orders + '</td><td>' + taka(c.spent) + '</td><td>' + fmtDate(c.lastAt) + '</td>' +
        '<td><a class="small-btn blue" target="_blank" rel="noopener" href="https://wa.me/' + esc(c.phone.replace(/\D/g, '').replace(/^0/, '880')) + '">' +
        icon('message-circle', 15) + 'WhatsApp</a></td></tr>').join('') + '</tbody></table></div>';
  }
  return adminShellHtml(html);
}
function adminSettingsHtml() {
  const s = state.adminData.settings;
  const tab = state.settingsTab;
  const tabs = [['general', 'General'], ['landing', 'Landing'], ['payment', 'Payment'], ['notifications', 'Notifications'], ['appearance', 'Appearance'], ['free', 'Free services']];
  let body = '';
  if (tab === 'general') {
    body = '<div class="field"><label>Store Name</label><input id="set-storeName" value="' + esc(s.storeName) + '"></div>' +
      '<div class="field"><label>Tagline</label><input id="set-tagline" value="' + esc(s.tagline) + '"></div>' +
      '<div class="field"><label>Support WhatsApp Number</label><input id="set-supportWhatsApp" value="' + esc(s.supportWhatsApp) + '" placeholder="8801XXXXXXXXX"></div>';
  } else if (tab === 'landing') {
    const faqText = (Array.isArray(s.faqItems) ? s.faqItems : []).map((f) => f.q + ' :: ' + f.a).join('\n');
    body = '<p style="color:var(--muted);font-weight:600;margin-top:0">Words on the home landing page. Hero title fields are under Appearance.</p>' +
      '<div class="switch-row"><span>Unlock Journey scroll story<br><small style="color:var(--muted);font-weight:600">Off shows the compact hero for everyone</small></span>' +
      '<button type="button" class="switch' + (s.storyEnabled !== false ? ' on' : '') + '" id="set-storyEnabled" aria-label="Unlock Journey scroll story"></button></div>' +
      '<div class="form-grid">' +
      '<div class="field"><label>Hero Button 1</label><input id="set-heroCtaPrimary" value="' + esc(s.heroCtaPrimary || '') + '"></div>' +
      '<div class="field"><label>Hero Button 2</label><input id="set-heroCtaSecondary" value="' + esc(s.heroCtaSecondary || '') + '"></div>' +
      '<div class="field"><label>Featured Heading</label><input id="set-featuredHeading" value="' + esc(s.featuredHeading || '') + '"></div>' +
      '<div class="field"><label>Categories Heading</label><input id="set-categoriesHeading" value="' + esc(s.categoriesHeading || '') + '"></div>' +
      '<div class="field"><label>Why Buy Heading</label><input id="set-whyHeading" value="' + esc(s.whyHeading || '') + '"></div>' +
      '<div class="field"><label>How It Works Heading</label><input id="set-howHeading" value="' + esc(s.howHeading || '') + '"></div>' +
      '<div class="field"><label>Flash Sale Heading</label><input id="set-flashHeading" value="' + esc(s.flashHeading || '') + '"></div>' +
      '<div class="field"><label>Shop Heading</label><input id="set-shopHeading" value="' + esc(s.shopHeading || '') + '"></div>' +
      '<div class="field"><label>FAQ Heading</label><input id="set-faqHeading" value="' + esc(s.faqHeading || '') + '"></div>' +
      '<div class="field"><label>Final Call Heading</label><input id="set-finalCtaHeading" value="' + esc(s.finalCtaHeading || '') + '"></div>' +
      '<div class="field full"><label>Final Call Text</label><textarea id="set-finalCtaText" rows="3">' + esc(s.finalCtaText || '') + '</textarea></div>' +
      '<div class="field full"><label>FAQ Items (one per line: Question :: Answer)</label>' +
      '<textarea id="set-faqItems" rows="7">' + esc(faqText) + '</textarea></div></div>';
  } else if (tab === 'payment') {
    body = '<p style="color:var(--muted);font-weight:600;margin-top:0">Customers send money to these numbers at checkout. Leave a number empty to hide that method\'s number.</p>' +
      '<div class="field"><label>bKash Number (Send Money)</label><input id="set-bkash" value="' + esc(s.bkash) + '" placeholder="01XXXXXXXXX"></div>' +
      '<div class="field"><label>Nagad Number (Send Money)</label><input id="set-nagad" value="' + esc(s.nagad) + '" placeholder="01XXXXXXXXX"></div>' +
      '<div class="field"><label>Rocket Number (Send Money)</label><input id="set-rocket" value="' + esc(s.rocket) + '" placeholder="01XXXXXXXXX"></div>';
  } else if (tab === 'notifications') {
    body = '<div class="switch-row"><span>Notify me about new orders<br><small style="color:var(--muted);font-weight:600">Shown as a badge on Orders in this panel</small></span>' +
      '<button type="button" class="switch' + (s.notifyNewOrder ? ' on' : '') + '" id="set-notify" aria-label="New order notifications"></button></div>';
  } else if (tab === 'free') {
    const status = state.adminData.freeServices || [];
    const help = {
      database: 'Supabase or Neon free database keeps data after redeploys. Set SUPABASE_URL + SUPABASE_SERVICE_KEY (or DATABASE_URL) in Render env — steps in README.',
      ga4: 'analytics.google.com — create a GA4 property, copy the Measurement ID (G-…).',
      plausible: 'plausible.io — add your domain, paste the domain here.',
      sentry: 'sentry.io — create a JavaScript project, copy its DSN.',
      resend: 'resend.com — create an API key. From must be a verified domain/sender; To is your email for order alerts.',
      cloudinary: 'cloudinary.com — Settings → Upload → add an unsigned upload preset. Product images then upload there instead of inside the database.',
      cloudflare: 'cloudflare.com — point your custom domain DNS there for free CDN, SSL and protection.',
      uptimerobot: 'uptimerobot.com — add an HTTP monitor for your /health URL; it also keeps free hosting awake.',
    };
    body = '<p style="color:var(--muted);font-weight:600;margin-top:0">Free services from the free-for-dev list. Everything stays off until you add its key or ID. Secrets are masked and never shown to customers.</p>' +
      '<div class="free-list">' + status.map((x) =>
        '<div class="free-row"><span class="free-dot' + (x.configured ? ' on' : '') + '"></span><div><b>' + esc(x.name) + '</b>' +
        '<small>' + esc(x.detail) + '</small><small>' + esc(help[x.key] || '') + '</small></div>' +
        '<span class="free-state">' + (x.configured ? 'On' : 'Off') + '</span></div>').join('') + '</div>' +
      '<div class="form-grid">' +
      '<div class="field"><label>Site URL (for SEO / sitemap)</label><input id="set-siteUrl" value="' + esc(s.siteUrl || '') + '" placeholder="https://your-store.onrender.com"></div>' +
      '<div class="field"><label>Google Analytics 4 ID</label><input id="set-ga4Id" value="' + esc(s.ga4Id || '') + '" placeholder="G-XXXXXXXXXX"></div>' +
      '<div class="field"><label>Plausible Domain</label><input id="set-plausibleDomain" value="' + esc(s.plausibleDomain || '') + '" placeholder="your-store.onrender.com"></div>' +
      '<div class="field"><label>Sentry DSN</label><input id="set-sentryDsn" value="' + esc(s.sentryDsn || '') + '" placeholder="https://…@…sentry.io/…"></div>' +
      '<div class="field"><label>Resend API Key (secret)</label><input id="set-resendApiKey" type="password" autocomplete="off" value="' + esc(s.resendApiKey || '') + '" placeholder="re_… (leave masked to keep)"></div>' +
      '<div class="field"><label>Email From</label><input id="set-emailFrom" value="' + esc(s.emailFrom || '') + '" placeholder="App Store &lt;orders@yourdomain.com&gt;"></div>' +
      '<div class="field"><label>Email To (order alerts)</label><input id="set-emailTo" value="' + esc(s.emailTo || '') + '" placeholder="you@gmail.com"></div>' +
      '<div class="field"><label>Cloudinary Cloud Name</label><input id="set-cloudinaryCloudName" value="' + esc(s.cloudinaryCloudName || '') + '"></div>' +
      '<div class="field"><label>Cloudinary Upload Preset (unsigned)</label><input id="set-cloudinaryUploadPreset" value="' + esc(s.cloudinaryUploadPreset || '') + '"></div>' +
      '</div>';
  } else {
    const selectedBg = state.pendingBgEffect || s.bgEffect || 'code-rain';
    body = '<div class="field"><label>Hero Title</label><input id="set-heroTitle" value="' + esc(s.heroTitle) + '"></div>' +
      '<div class="field"><label>Hero Highlighted Text</label><input id="set-heroAccent" value="' + esc(s.heroAccent) + '"></div>' +
      '<div class="field"><label>Hero Subtitle</label><input id="set-heroSub" value="' + esc(s.heroSub) + '"></div>' +
      '<div class="field"><label>Background Effect (hero)</label>' +
      '<p style="color:var(--muted);font-weight:600;margin:0 0 4px;font-size:13.5px">Pick one, then Save Changes. It applies to the storefront hero right away.</p>' +
      '<div class="bg-picker">' + BG_EFFECTS.map(([key, label]) =>
        '<button type="button" class="bg-pick' + (selectedBg === key ? ' selected' : '') + '" data-bg-pick="' + key + '" aria-pressed="' + (selectedBg === key) + '">' +
        (key === 'none' ? '<span class="bg-layer bg-none-preview"></span>' : bgLayerHtml(key)) +
        '<span class="bg-pick-label">' + label + '</span></button>').join('') + '</div></div>';
  }
  const html = '<h1>Settings</h1><p class="sub">Manage your store settings</p>' +
    '<div class="panel"><div class="tabs">' + tabs.map(([key, label]) =>
      '<button class="tab' + (tab === key ? ' active' : '') + '" data-settings-tab="' + key + '">' + label + '</button>').join('') + '</div>' +
    '<form id="settings-form"><div id="settings-error"></div>' + body +
    '<button class="btn btn-primary btn-block" id="settings-save" style="margin-top:18px;padding:15px">Save Changes</button></form></div>';
  return adminShellHtml(html);
}
function bindAdminSettings() {
  $$('[data-settings-tab]').forEach((b) => b.onclick = () => { state.settingsTab = b.getAttribute('data-settings-tab'); render(); });
  $$('[data-bg-pick]').forEach((b) => b.onclick = () => {
    state.pendingBgEffect = b.getAttribute('data-bg-pick');
    $$('[data-bg-pick]').forEach((x) => {
      const on = x === b;
      x.classList.toggle('selected', on);
      x.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    toast('Background: ' + (BG_EFFECTS.find(([k]) => k === state.pendingBgEffect) || [])[1] + ' — tap Save Changes');
  });
  let notify = state.adminData.settings.notifyNewOrder;
  let storyEnabled = state.adminData.settings.storyEnabled !== false;
  const storyBtn = $('#set-storyEnabled');
  if (storyBtn) storyBtn.onclick = () => { storyEnabled = !storyEnabled; storyBtn.classList.toggle('on', storyEnabled); };
  const notifyBtn = $('#set-notify');
  if (notifyBtn) notifyBtn.onclick = () => { notify = !notify; notifyBtn.classList.toggle('on', notify); };
  $('#settings-form').onsubmit = async (e) => {
    e.preventDefault();
    const btn = $('#settings-save');
    btn.disabled = true; btn.textContent = 'Saving…';
    const body = { notifyNewOrder: notify, storyEnabled, bgEffect: state.pendingBgEffect || state.adminData.settings.bgEffect || 'code-rain' };
    ['storeName', 'tagline', 'supportWhatsApp', 'bkash', 'nagad', 'rocket', 'heroTitle', 'heroAccent', 'heroSub',
     'heroCtaPrimary', 'heroCtaSecondary', 'featuredHeading', 'categoriesHeading', 'whyHeading', 'howHeading',
     'flashHeading', 'shopHeading', 'faqHeading', 'finalCtaHeading', 'finalCtaText',
     'siteUrl', 'ga4Id', 'plausibleDomain', 'sentryDsn', 'resendApiKey', 'emailFrom', 'emailTo',
     'cloudinaryCloudName', 'cloudinaryUploadPreset']
      .forEach((k) => { const el = $('#set-' + k); if (el) body[k] = el.value; });
    const faqEl = $('#set-faqItems');
    if (faqEl) {
      body.faqItems = faqEl.value.split('\n').map((line) => {
        const i = line.indexOf('::');
        return i < 0 ? null : { q: line.slice(0, i).trim(), a: line.slice(i + 2).trim() };
      }).filter((f) => f && f.q && f.a);
    }
    try {
      const data = await api('/api/admin/settings', { method: 'PUT', body });
      const { resendApiKey, emailFrom, emailTo, ...publicSaved } = data.settings || {};
      state.settings = { ...state.settings, ...publicSaved };
      state.pendingBgEffect = null;
      toast('Settings saved');
      await loadAdminData();
      render();
    } catch (err) {
      $('#settings-error').innerHTML = '<div class="error-box">' + esc(err.message) + '</div>';
      btn.disabled = false; btn.textContent = 'Save Changes';
    }
  };
}
async function adminPageHtml() {
  if (!state.admin) return adminLoginHtml();
  if (!state.adminData) await loadAdminData();
  if (state.adminView === 'products') return adminProductsHtml();
  if (state.adminView === 'orders') return adminOrdersHtml();
  if (state.adminView === 'customers') return adminCustomersHtml();
  if (state.adminView === 'categories') return adminCategoriesHtml();
  if (state.adminView === 'settings') return adminSettingsHtml();
  return adminDashboardHtml();
}
function bindAdminPage() {
  if (!state.admin) { bindAdminLogin(); return; }
  bindAdminShell();
  bindAdminOrders();
  if (state.adminView === 'products') bindAdminProducts();
  if (state.adminView === 'categories') bindAdminCategories();
  if (state.adminView === 'settings') bindAdminSettings();
  $$('[data-chart-days]').forEach((b) => b.onclick = () => { state.chartDays = Number(b.getAttribute('data-chart-days')); render(); });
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
    const routeKey = r.name + ':' + (r.params.id || '');
    const pageChanged = lastRouteKey !== null && lastRouteKey !== routeKey;
    if (pageChanged || pendingScrollTop) { window.scrollTo({ top: 0, left: 0, behavior: 'auto' }); pendingScrollTop = false; }
    lastRouteKey = routeKey;
    if (bind) bind();
    closeQuickMenu();
    initGliders();
    syncVisualViewport();
    initLiquidGlass();
    initScrollExperience();
    initBgLayers();
    if (!REDUCED_MOTION && lastRouteName && lastRouteName !== r.name) {
      const dir = (ROUTE_ORDER[r.name] || 0) >= (ROUTE_ORDER[lastRouteName] || 0) ? 'slide-from-right' : 'slide-from-left';
      const main = $('.wrap, .admin-main', app);
      if (main) main.classList.add(dir);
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
  state.cart = state.cart.filter((id) => productById(id));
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
