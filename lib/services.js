'use strict';
/*
 * Free-for-dev service integrations (all optional, all off until the
 * owner adds a key/ID in Admin -> Settings -> Free services).
 * Secrets (Resend API key) never leave the server: publicSettings()
 * in server.js only exposes the public IDs below.
 */

const SECRET_FIELDS = ['resendApiKey'];

function maskSecret(v) {
  const s = String(v || '');
  if (!s) return '';
  return '••••••••' + s.slice(-4);
}
function isMasked(v) {
  return typeof v === 'string' && v.startsWith('••••');
}
/* Settings as the admin panel may see them: secrets masked. */
function adminSettings(settings) {
  const out = { ...settings };
  for (const k of SECRET_FIELDS) out[k] = maskSecret(out[k]);
  return out;
}
/* Public integration IDs the browser needs (no secrets). */
function publicIntegrations(s) {
  return {
    siteUrl: s.siteUrl || '',
    ga4Id: s.ga4Id || '',
    plausibleDomain: s.plausibleDomain || '',
    sentryDsn: s.sentryDsn || '',
    cloudinaryCloudName: s.cloudinaryCloudName || '',
    cloudinaryUploadPreset: s.cloudinaryUploadPreset || '',
  };
}
function serviceStatus(settings, dbInfo) {
  const s = settings || {};
  return [
    { key: 'database', name: 'Database (Supabase / Neon)', configured: dbInfo.mode !== 'json', detail: dbInfo.mode === 'json' ? 'JSON file (resets on redeploy)' : dbInfo.mode + (dbInfo.ok ? '' : ' — error, using local copy') },
    { key: 'ga4', name: 'Google Analytics 4', configured: !!s.ga4Id, detail: s.ga4Id || 'Add Measurement ID' },
    { key: 'plausible', name: 'Plausible Analytics', configured: !!s.plausibleDomain, detail: s.plausibleDomain || 'Add your domain' },
    { key: 'sentry', name: 'Sentry error monitoring', configured: !!s.sentryDsn, detail: s.sentryDsn ? 'DSN set' : 'Add DSN' },
    { key: 'resend', name: 'Resend email notifications', configured: !!(s.resendApiKey && s.emailFrom && s.emailTo), detail: s.resendApiKey ? 'Key set' : 'Add API key, from and to' },
    { key: 'cloudinary', name: 'Cloudinary image storage', configured: !!(s.cloudinaryCloudName && s.cloudinaryUploadPreset), detail: s.cloudinaryCloudName || 'Add cloud name + upload preset' },
    { key: 'cloudflare', name: 'Cloudflare CDN / DNS', configured: false, detail: 'Point your domain DNS to Cloudflare (outside this app)' },
    { key: 'uptimerobot', name: 'UptimeRobot uptime check', configured: false, detail: 'Monitor the /health URL (outside this app)' },
  ];
}

function escHtml(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
/*
 * Send an email through Resend's free tier. No-ops (returns false)
 * unless key/from/to are configured. Never throws into order flow.
 * The Drive link is deliberately never included in email.
 */
async function sendEmail(settings, subject, html, fetchImpl) {
  const s = settings || {};
  if (!s.resendApiKey || !s.emailFrom || !s.emailTo) return false;
  const doFetch = fetchImpl || globalThis.fetch;
  try {
    const res = await doFetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + s.resendApiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ from: s.emailFrom, to: [s.emailTo], subject, html }),
    });
    if (!res.ok) console.error('Resend email failed: HTTP ' + res.status);
    return !!res.ok;
  } catch (e) {
    console.error('Resend email failed:', e.message);
    return false;
  }
}
function orderEmailHtml(order, heading) {
  const items = order.items.map((i) => '<li>' + escHtml(i.name) + ' — ৳' + i.price + '</li>').join('');
  return '<h2>' + escHtml(heading) + '</h2>' +
    '<p>Order code: <b>' + escHtml(order.code) + '</b><br>' +
    'Customer: ' + escHtml(order.customer.name) + ' (' + escHtml(order.customer.phone) + ')<br>' +
    'Payment: ' + escHtml(order.payment.method) + ' · Sender ' + escHtml(order.payment.sender) +
    ' · TrxID ' + escHtml(order.payment.trxId) + '<br>' +
    'Total: <b>৳' + order.total + '</b> · Status: ' + escHtml(order.status) + '</p>' +
    '<ul>' + items + '</ul>';
}

module.exports = {
  SECRET_FIELDS, maskSecret, isMasked, adminSettings,
  publicIntegrations, serviceStatus, sendEmail, orderEmailHtml, escHtml,
};
