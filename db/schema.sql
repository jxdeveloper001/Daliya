-- Daliya backend schema (Postgres: Supabase / Neon / any Postgres).
-- The API also creates these tables automatically on first request
-- (api/_lib/db.js ensureSchema) and seeds products from
-- api/_catalog.json, so a fresh database only needs DATABASE_URL set.
-- This file is the checked-in migration record.

CREATE TABLE IF NOT EXISTS products (
  id          INTEGER PRIMARY KEY,
  slug        TEXT UNIQUE NOT NULL,
  name        TEXT NOT NULL,
  category    TEXT NOT NULL,
  brand       TEXT NOT NULL DEFAULT '',
  weight_label TEXT NOT NULL DEFAULT '',
  price       INTEGER NOT NULL CHECK (price >= 0),
  old_price   INTEGER,
  badge       TEXT,
  badge_color TEXT,
  image_key   TEXT NOT NULL DEFAULT '',
  stock       INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  description TEXT NOT NULL DEFAULT '',
  sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS profiles (
  user_id    TEXT PRIMARY KEY,           -- Supabase Auth user id (Google login)
  name       TEXT NOT NULL DEFAULT '',
  email      TEXT NOT NULL DEFAULT '',
  phone      TEXT NOT NULL DEFAULT '',
  address    TEXT NOT NULL DEFAULT '',
  avatar_url TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- owner_key: 'user-<supabase id>' for signed-in customers,
--            'guest-<guest key>' for guests (cart only).
CREATE TABLE IF NOT EXISTS cart_items (
  owner_key  TEXT NOT NULL,
  product_id INTEGER NOT NULL REFERENCES products(id),
  qty        INTEGER NOT NULL CHECK (qty BETWEEN 1 AND 99),
  PRIMARY KEY (owner_key, product_id)
);

CREATE TABLE IF NOT EXISTS wishlist_items (
  user_id    TEXT NOT NULL,
  product_id INTEGER NOT NULL REFERENCES products(id),
  PRIMARY KEY (user_id, product_id)
);

CREATE TABLE IF NOT EXISTS orders (
  id             BIGSERIAL PRIMARY KEY,
  order_no       TEXT UNIQUE NOT NULL,
  owner_key      TEXT NOT NULL,
  user_id        TEXT,
  name           TEXT NOT NULL,
  phone          TEXT NOT NULL,
  address        TEXT NOT NULL,
  city           TEXT NOT NULL DEFAULT '',
  payment_method TEXT NOT NULL,
  subtotal       INTEGER NOT NULL,
  delivery_fee   INTEGER NOT NULL,
  total          INTEGER NOT NULL,
  status         TEXT NOT NULL DEFAULT 'Pending',
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS orders_owner_idx ON orders (owner_key, id DESC);

CREATE TABLE IF NOT EXISTS order_items (
  order_id   BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL,
  name       TEXT NOT NULL,
  price      INTEGER NOT NULL,
  qty        INTEGER NOT NULL,
  image_key  TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS order_items_order_idx ON order_items (order_id);
