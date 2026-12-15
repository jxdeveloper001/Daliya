// Daliya backend database layer (Postgres via DATABASE_URL).
// Works with Supabase Postgres, Neon, or any Postgres. When
// DATABASE_URL is not set the API reports db:"unconfigured" and the
// frontend falls back to its bundled catalog + localStorage, so the
// shop never breaks while backend setup is pending.
import pg from "pg";
import { readFileSync } from "node:fs";

const catalog = JSON.parse(
  readFileSync(new URL("../_catalog.json", import.meta.url), "utf8"),
);

let pool = null;
let schemaReady = null;

export function dbConfigured() {
  return Boolean(process.env.DATABASE_URL) || Boolean(pool);
}

/** Test hook: inject a pg-compatible pool (pg-mem in tests). */
export function setPoolForTests(p) {
  pool = p;
  schemaReady = null;
}

export function getPool() {
  if (pool) return pool;
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  pool = new pg.Pool({
    connectionString: url,
    ssl: /localhost|127\.0\.0\.1/.test(url) ? false : { rejectUnauthorized: false },
    max: 3,
  });
  return pool;
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY, slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
  category TEXT NOT NULL, brand TEXT NOT NULL DEFAULT '',
  weight_label TEXT NOT NULL DEFAULT '', price INTEGER NOT NULL CHECK (price >= 0),
  old_price INTEGER, badge TEXT, badge_color TEXT,
  image_key TEXT NOT NULL DEFAULT '', stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  description TEXT NOT NULL DEFAULT '', sort_order INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS profiles (
  user_id TEXT PRIMARY KEY, name TEXT NOT NULL DEFAULT '', email TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '', address TEXT NOT NULL DEFAULT '',
  avatar_url TEXT NOT NULL DEFAULT '', updated_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS cart_items (
  owner_key TEXT NOT NULL, product_id INTEGER NOT NULL REFERENCES products(id),
  qty INTEGER NOT NULL CHECK (qty BETWEEN 1 AND 99),
  PRIMARY KEY (owner_key, product_id));
CREATE TABLE IF NOT EXISTS wishlist_items (
  user_id TEXT NOT NULL, product_id INTEGER NOT NULL REFERENCES products(id),
  PRIMARY KEY (user_id, product_id));
CREATE TABLE IF NOT EXISTS orders (
  id BIGSERIAL PRIMARY KEY, order_no TEXT UNIQUE NOT NULL, owner_key TEXT NOT NULL,
  user_id TEXT, name TEXT NOT NULL, phone TEXT NOT NULL, address TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT '', payment_method TEXT NOT NULL,
  subtotal INTEGER NOT NULL, delivery_fee INTEGER NOT NULL, total INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending', created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS orders_owner_idx ON orders (owner_key, id DESC);
CREATE TABLE IF NOT EXISTS order_items (
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL,
  qty INTEGER NOT NULL, image_key TEXT NOT NULL DEFAULT '');
CREATE INDEX IF NOT EXISTS order_items_order_idx ON order_items (order_id);
CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY, name TEXT NOT NULL,
  phone TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS sessions_user_idx ON sessions (user_id);
`;

export async function ensureSchema() {
  const p = getPool();
  if (!p) return false;
  if (!schemaReady) {
    schemaReady = (async () => {
      await p.query(SCHEMA);
      const { rows } = await p.query("SELECT count(*)::int AS n FROM products");
      if (rows[0].n === 0) await seedProducts(p);
      return true;
    })().catch((e) => {
      schemaReady = null;
      throw e;
    });
  }
  return schemaReady;
}

async function seedProducts(p) {
  const cols = 14;
  for (let i = 0; i < catalog.length; i += 50) {
    const batch = catalog.slice(i, i + 50);
    const values = [];
    const params = [];
    batch.forEach((prod, j) => {
      const base = j * cols;
      values.push(`(${Array.from({ length: cols }, (_, k) => `$${base + k + 1}`).join(",")})`);
      params.push(
        prod.id, prod.slug, prod.name, prod.category, prod.brand, prod.weightLabel,
        prod.price, prod.oldPrice, prod.badge, prod.badgeColor, prod.imageKey,
        prod.stock, prod.description, prod.sortOrder,
      );
    });
    await p.query(
      `INSERT INTO products (id,slug,name,category,brand,weight_label,price,old_price,badge,badge_color,image_key,stock,description,sort_order)
       VALUES ${values.join(",")} ON CONFLICT (id) DO NOTHING`,
      params,
    );
  }
}

export function catalogFallback() {
  return catalog.map((p) => ({
    id: p.id, slug: p.slug, name: p.name, category: p.category, brand: p.brand,
    weightLabel: p.weightLabel, price: p.price, oldPrice: p.oldPrice,
    badge: p.badge, badgeColor: p.badgeColor, imageKey: p.imageKey,
    stock: p.stock, description: p.description,
  }));
}

export function rowToProduct(r) {
  return {
    id: r.id, slug: r.slug, name: r.name, category: r.category, brand: r.brand,
    weightLabel: r.weight_label, price: r.price, oldPrice: r.old_price,
    badge: r.badge, badgeColor: r.badge_color, imageKey: r.image_key,
    stock: r.stock, description: r.description,
  };
}
