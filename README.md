# Design Store.

Premium design e-commerce website. Customers buy design packs with
bKash / Nagad / Rocket (Send Money + TrxID). Each product's Google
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
4. **Products**: edit the Sample products (name, price, image, real
   Drive link) or delete them and add your own.

## How orders work

Buy Now → checkout (name, phone, payment method, sender number,
TrxID) → order is **Pending verification** with a random order code →
admin checks the payment and clicks **Payment Confirm** → the
customer's **My Downloads** shows a big **Open Drive Access** button.
Reject / Revoke locks access again. Duplicate TrxIDs never create a
second order. Order lookup needs order code + matching phone number.

## Data persistence — important limitation

Data is stored in a JSON file (`data/db.json`, atomic writes) via
`lib/store.js`. Render's free filesystem is **ephemeral**: data can
reset to the seed samples on redeploy / new instance. For durable
production data, move `lib/store.js` to Supabase (or attach a Render
persistent disk and set `DATA_FILE` to a path on it). The rest of the
app only talks to that module, so the swap is contained.

## Structure

- `server.js` — HTTP server, API, admin auth, security rules
- `lib/store.js` — data layer (JSON file + seed data)
- `public/` — storefront + admin single-page app (`index.html`,
  `styles.css`, `app.js`)
