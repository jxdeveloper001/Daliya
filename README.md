# Daliya — Fresh Grocery E-Commerce

Daliya is a fresh grocery e-commerce website for Bangladesh (Dhaka): vegetables,
fruits, rice & grains, dairy & eggs, beverages, meat & fish, pantry staples and
snacks — 433 products with white-background photos and prices in Taka (৳).

## What's inside

- **Home** — image-only hero banner slider (7 banners), category tiles
  (above the hero on mobile, below it and enlarged on PC), Honey / Chips /
  Oil & Ghee auto-sliding rows, product grid with Load More (30 at a time
  on mobile, 50 on PC), fly-to-cart animation.
- **Language** — English / Bangla switch in the sidebar (remembered on
  device, bundled Hind Siliguri font). Login opens as a modal over a
  white-ish blur. Favicon: the orange Daliya basket.
- **Category pages, Offers page** — each opens as its own page.
- **Product details** — photo, price, quantity selector, Add to Cart, Buy Now.
- **Search** — shutter search bar with live suggestions, opens in place on
  any page.
- **Cart & checkout** — Cash on Delivery or bKash, free delivery on orders
  of ৳2,000 or more (otherwise ৳60).
- **Accounts** — register / log in, profile, wishlist (Saved), order history
  and order details.
- **Help, Delivery Info, About** pages.
- Mobile bottom navigation: Home / Offer / Search / Saved / Profile.
- Loading screen: the Daliya basket logo gently pulses (it never spins)
  while the orange arcs around it sweep round.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm install
npm run build
```

The static site is written to `dist/`. Preview it with `npm run preview`.
No environment variables or secrets are needed.

## Deploy on Vercel

Import this repository in Vercel — it detects Vite automatically
(build command `npm run build`, output directory `dist`). No environment
variables are required. Or from the CLI:

```bash
npx vercel --prod
```

## How data works

This is a fully standalone front-end build (Vite + React + TypeScript):

- The full **400-product catalog** is bundled in `src/catalog.ts`, and every
  product photo plus the 7 hero banners are bundled under `src/assets/`.
- **Cart, wishlist, orders, accounts and sessions** are stored in the
  browser's `localStorage` (see `src/api.ts`, which mirrors the store API
  the UI was built against — same rules, same messages). Passwords are kept
  as SHA-256 hashes, never in plain text.
- Because storage is per-browser, accounts and orders exist on the device
  where they were created; there is no server database and no online
  payment is taken — bKash is recorded as the chosen payment method on the
  order, exactly as the shop presents it.

## Project structure

```
index.html          Entry page (includes the loading splash)
src/main.tsx        React entry
src/App.tsx         The whole shop UI (all pages)
src/api.ts          Store data layer (localStorage-backed)
src/catalog.ts      The 400-product catalog
src/theme.css       Design tokens and animations (Tailwind CSS v4)
src/assets/         Product photos, category images, hero banners
public/favicon.webp Site icon
```

## Image assets note

The 409 product/category/banner images are stored in `assets-b64/` as
base64 text files, because the upload route used for the first push to
GitHub only accepts UTF-8 text. `npm run dev` and `npm run build`
automatically run `scripts/decode-assets.mjs`, which restores them
byte-for-byte into `src/assets/` and `public/` (both gitignored).
To convert the repo to plain binary images later, run
`npm run decode-assets`, commit `src/assets/` and `public/favicon.webp`,
remove the two gitignore lines for them, and delete `assets-b64/`.

## Google-only login (Supabase Auth)

Login is Google only — there is no email/password account system.
The browser uses `@supabase/supabase-js` (PKCE) with two public env
vars, set in Vercel (Production) and in a local `.env.local`
(gitignored; see `.env.example`):

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY` (anon / publishable key — safe in browser)

Setup (one-time, in dashboards):
1. Supabase: create a project named `daliya` (free tier). Authentication
   → Providers → Google: enable, paste the Google OAuth Client ID and
   Client Secret (secret goes only here, never into this repo).
   Authentication → URL Configuration: Site URL
   `https://daliya-lake.vercel.app`, redirect URLs
   `https://daliya-lake.vercel.app` and `http://localhost:5173`.
2. Google Cloud Console: OAuth consent screen (External, app name
   Daliya), then Credentials → OAuth client ID (Web application) with
   authorized redirect URI
   `https://<project-ref>.supabase.co/auth/v1/callback`.
3. Vercel: add the two env vars above to the `daliya` project, then
   redeploy.

Until the env vars exist, the login modal says Google login is being
set up instead of pretending to work. Cart/wishlist/orders are keyed
by the Google user id in localStorage; the guest cart merges into the
account cart on login.

## Backend API

Vercel Functions in `api/` + Postgres (`DATABASE_URL`, server-only):
`GET /api/health`, `GET /api/products`, cart (`GET /api/cart`,
`PUT /api/cart/item`, `POST /api/cart/merge`), wishlist
(`GET /api/wishlist`, `POST /api/wishlist/toggle`), orders
(`POST/GET /api/orders`, `GET /api/orders/:id`), profile
(`GET/PUT /api/profile`). Google-login JWTs (Supabase) are verified
server-side; guests use a hashed guest key for cart/orders. Schema in
`db/schema.sql`; tables auto-create and products auto-seed (433) on
first request once `DATABASE_URL` is set. Without it the API reports
`db:"unconfigured"` and the frontend falls back to bundled catalog +
localStorage. Tests: `npm run test:api` (in-memory Postgres).
Env (Vercel + `.env.local` only): `DATABASE_URL`, `SUPABASE_URL`,
`SUPABASE_ANON_KEY`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.

Backend env configured 2026-12-15 (Supabase + Vercel Production env vars set; redeploy triggered by this commit).
