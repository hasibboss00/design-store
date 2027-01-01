# App Store.

Premium app e-commerce website. Customers buy premium apps with
bKash / Nagad / Rocket (Send Money + TrxID). Each app's Google
Drive link is stored **only on the server** and is revealed to the
customer inside the website **only after the admin confirms payment**
in the admin panel. Before confirmation the Drive link is never sent
to the browser or any customer API response.

## Run locally

```bash
ADMIN_PASSWORD=your-password npm start
# open http://localhost:3000  (admin: http://localhost:3000/admin)
```

No dependencies — plain Node.js >= 18.

## Deploy on Render (free)

1. Push this folder to a GitHub repository.
2. On Render: **New → Blueprint** (uses `render.yaml`) or
   **New → Web Service** with:
   - Build command: `npm install`
   - Start command: `npm start`
   - Plan: Free
3. Set the environment variable **`ADMIN_PASSWORD`** (required —
   admin login is disabled until it is set). Never commit it.
4. Deploy. Health check: `/health`.

Optional env vars: `SESSION_SECRET` (cookie signing; derived from
`ADMIN_PASSWORD` when unset), `DATA_FILE` (path of the JSON data file).

## After first deploy

1. Open `/admin`, log in with `ADMIN_PASSWORD`.
2. **Settings → Payment**: add your bKash / Nagad / Rocket numbers.
3. **Settings → General**: set store name, tagline, support WhatsApp.
4. **Apps**: edit the Sample apps (name, price, image, real
   Drive link) or delete them and add your own.

## How orders work

Buy Now → checkout (name, phone, payment method, sender number,
TrxID) → order is **Pending verification** with a random order code →
admin checks the payment and clicks **Payment Confirm** → the
customer's **My Downloads** shows a big **Open Drive Access** button.
Reject / Revoke locks access again. Duplicate TrxIDs never create a
second order. Order lookup needs order code + matching phone number.

## Data persistence — turn on a free database (important)

By default data is a JSON file (`data/db.json`). Render's free
filesystem is **ephemeral**: data can reset to seed samples on
redeploy. Before real orders, connect ONE free database:

> **Safe switch order (v84):** 1) Admin → Settings → Backup →
> Download Backup and keep the file. 2) Set the database env
> below and deploy. 3) Admin → Settings → Backup → Restore
> that file. 4) Check apps/Drive links/payment numbers/orders.
> 5) Redeploy once more and check everything is still there.
> Never deploy first and back up later — the live JSON can
> reset on deploy.

### Option A — Supabase (recommended, free)

1. Create a free project at https://supabase.com (no card needed).
2. Open **SQL Editor** and run exactly:

```sql
create table if not exists public.app_store_state (
  id int primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.app_store_state enable row level security;
-- No policies on purpose: only the server's service key can read/write.
```

3. In Supabase **Settings → API**, copy the **Project URL** and the
   **service_role** key (secret — never share it or put it in the
   website/admin panel).
4. In Render **Environment**, add:
   - `SUPABASE_URL` = the Project URL
   - `SUPABASE_SERVICE_KEY` = the service_role key
5. Deploy v84, restore the backup in Admin → Settings → Backup,
   then check `/health` — `database.mode` should say `supabase`.
   Products, orders and settings now survive redeploys.

### Option B — Neon Postgres (free)

1. Create a free project at https://neon.tech and copy its
   connection string.
2. In Render **Environment**, add `DATABASE_URL` = that string.
3. Deploy v84, restore the backup in Admin → Settings → Backup,
   then check `/health` — `database.mode` should say
   `postgres`. The `app_store_state` table is created automatically.

If the database is unreachable the store keeps running from the local
JSON copy, `/health` reports `database.ok: false`, and remote saves
are blocked so the fallback can never overwrite the real data.

## Free services (Admin → Settings → Free services)

All are off until you add the key/ID. Free tiers from the
free-for-dev list; no code change needed later.

| Service | What it does | What you add |
|---|---|---|
| Google Analytics 4 | Visitor analytics | Measurement ID `G-…` from analytics.google.com |
| Plausible | Simple privacy analytics | Your domain from plausible.io |
| Sentry | Error monitoring | DSN from a JavaScript project at sentry.io |
| Resend | Email on new order + payment confirmed | API key (resend.com), verified From address, your To email |
| Cloudinary | Product image storage/CDN | Cloud name + unsigned upload preset (cloudinary.com → Settings → Upload) |
| Cloudflare | CDN, SSL, protection | Point custom-domain DNS to cloudflare.com |
| UptimeRobot | Uptime alerts, keeps free hosting warm | HTTP monitor on `https://your-site/health` at uptimerobot.com |

Secrets (Resend key) are masked in the admin panel and never sent to
customers. Also set **Site URL** in the same tab for correct SEO
canonical/sitemap links (or set `SITE_URL` env in Render).
Built in already: `/sitemap.xml`, `/robots.txt`, Open Graph/Twitter
meta, gzip compression, cache + security headers, detailed `/health`.

## Structure

- `server.js` — HTTP server, API, admin auth, security rules
- `lib/store.js` — data layer (Supabase/Postgres/JSON + seed data)
- `lib/services.js` — free-service integrations + secret masking
- `public/` — storefront + admin single-page app (`index.html`,
  `styles.css`, `app.js`)
