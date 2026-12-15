// Daliya backend API — Vercel Function (api/[...path].js) and local tests
// share this handler. Endpoints:
//   GET  /api/health            db status + product count
//   GET  /api/products          catalog (DB, or bundled fallback)
//   GET  /api/cart              ?guestKey=   (Authorization: Bearer <supabase jwt>)
//   PUT  /api/cart/item         {guestKey, productId, qty}
//   POST /api/cart/merge        {guestKey}  (signed-in; folds guest cart in)
//   GET  /api/wishlist          (signed-in)
//   POST /api/wishlist/toggle   {productId} (signed-in)
//   POST /api/orders            {guestKey,name,phone,address,city,paymentMethod}
//   GET  /api/orders            ?guestKey=
//   GET  /api/orders/:id        ?guestKey=
//   GET  /api/profile           (signed-in)
//   PUT  /api/profile           {name,phone,address,email?,avatarUrl?}
//   POST /api/auth/register     {name,phone,password}
//   POST /api/auth/login        {phone,password}
//   POST /api/auth/logout       (signed-in)
//   GET  /api/auth/me           (signed-in)
// Auth: normal phone+password accounts (owner, 2026-12-15). Passwords
// are scrypt-hashed; sessions are opaque bearer tokens stored hashed.
// A Supabase JWT is still accepted as a harmless fallback. Guests are
// identified by guestKey (cart and their own orders only). Without
// DATABASE_URL, writes return
// 503 {error:"backend_unconfigured"} and the frontend uses local mode.
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { catalogFallback, dbConfigured, ensureSchema, getPool, rowToProduct } from "./db.js";

const FREE_DELIVERY_THRESHOLD = 2000;
const DELIVERY_FEE = 60;
const PAYMENT_METHODS = ["Cash on Delivery", "bKash", "Card"];

// Basic per-IP rate limit (in-memory; resets on cold start).
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 240;
}

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

function cleanStr(v, max = 300) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}


export function normalizePhone(v) {
  let d = cleanStr(v, 32).replace(/[\s()-]/g, "");
  if (d.startsWith("+880")) d = "0" + d.slice(4);
  else if (d.startsWith("880")) d = "0" + d.slice(3);
  return /^01[3-9]\d{8}$/.test(d) ? d : null;
}

function hashPassword(password) {
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

function checkPassword(password, stored) {
  const parts = String(stored || "").split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  try {
    const expected = Buffer.from(parts[2], "hex");
    const actual = scryptSync(password, Buffer.from(parts[1], "hex"), expected.length);
    return timingSafeEqual(actual, expected);
  } catch { return false; }
}

const tokenHash = (token) => createHash("sha256").update(token).digest("hex");

function bearerToken(req) {
  const auth = req.headers?.authorization ?? req.headers?.Authorization ?? "";
  return auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
}

async function createSession(pool, userRow) {
  const token = randomBytes(32).toString("base64url");
  await pool.query(
    "INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1,$2, now() + interval '30 days')",
    [tokenHash(token), userRow.id],
  );
  return token;
}

function publicAuthUser(u, profile) {
  return {
    id: String(u.id), name: profile?.name || u.name, email: profile?.email ?? "",
    phone: profile?.phone || u.phone, address: profile?.address ?? "",
    avatarUrl: profile?.avatar_url ?? "",
  };
}

async function verifySession(pool, req) {
  const token = bearerToken(req);
  if (!token || token.startsWith("google-")) return null;
  const { rows } = await pool.query(
    `SELECT u.id, u.name, u.phone FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [tokenHash(token)],
  );
  const u = rows[0];
  return u ? { id: String(u.id), name: u.name, phone: u.phone, email: "", avatarUrl: "" } : null;
}

async function verifyUser(req) {
  const token = bearerToken(req);
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!token || !supabaseUrl || !anonKey) return null;
  try {
    const r = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: { Authorization: `Bearer ${token}`, apikey: anonKey },
    });
    if (!r.ok) return null;
    const u = await r.json();
    if (!u?.id) return null;
    const meta = u.user_metadata ?? {};
    return {
      id: u.id,
      email: u.email ?? "",
      name: meta.full_name || meta.name || "",
      avatarUrl: meta.avatar_url || meta.picture || "",
    };
  } catch {
    return null;
  }
}

function guestOwnerKey(guestKey) {
  const key = cleanStr(guestKey, 128);
  if (!key) return null;
  // Hash so raw guest keys are never stored / enumerable.
  return `guest-${createHash("sha256").update(key).digest("hex").slice(0, 32)}`;
}

async function cartLines(pool, ownerKey) {
  const { rows } = await pool.query(
    `SELECT c.qty, p.* FROM cart_items c JOIN products p ON p.id = c.product_id
     WHERE c.owner_key = $1 ORDER BY p.sort_order, p.name`,
    [ownerKey],
  );
  return rows.map((r) => ({ product: rowToProduct(r), qty: r.qty }));
}

function orderOut(r, items) {
  return {
    id: Number(r.id), orderNo: r.order_no, name: r.name, phone: r.phone,
    address: r.address, city: r.city, paymentMethod: r.payment_method,
    subtotal: r.subtotal, deliveryFee: r.delivery_fee, total: r.total,
    status: r.status,
    createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
    items: items.map((i) => ({ name: i.name, price: i.price, qty: i.qty, imageKey: i.image_key })),
  };
}

export async function handle(req) {
  const url = new URL(req.url, "http://daliya.local");
  const path = url.pathname.replace(/^\/api\/?/, "").replace(/\/$/, "");
  const method = req.method ?? "GET";
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const ip = req.headers?.["x-forwarded-for"]?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) throw new HttpError(429, "Too many requests. Please slow down.");

  if (path === "health" && method === "GET") {
    if (!dbConfigured()) return { status: 200, json: { ok: true, db: "unconfigured", products: catalogFallback().length } };
    await ensureSchema();
    const { rows } = await getPool().query("SELECT count(*)::int AS n FROM products");
    return { status: 200, json: { ok: true, db: "live", products: rows[0].n } };
  }

  if (path === "products" && method === "GET") {
    if (!dbConfigured()) return { status: 200, json: { products: catalogFallback(), source: "bundled" } };
    await ensureSchema();
    const { rows } = await getPool().query("SELECT * FROM products ORDER BY sort_order, name");
    return { status: 200, json: { products: rows.map(rowToProduct), source: "db" } };
  }

  // Everything below needs the database.
  if (!dbConfigured()) throw new HttpError(503, "backend_unconfigured");
  await ensureSchema();
  const pool = getPool();
  const user = (await verifySession(pool, req)) ?? (await verifyUser(req));
  const guestKey = cleanStr(body.guestKey || url.searchParams.get("guestKey") || "", 128);
  const ownerKey = user ? `user-${user.id}` : guestOwnerKey(guestKey);


  if (path === "auth/register" && method === "POST") {
    const name = cleanStr(body.name, 120);
    const phone = normalizePhone(body.phone);
    const password = typeof body.password === "string" ? body.password : "";
    if (!name) throw new HttpError(400, "Please enter your name.");
    if (!phone) throw new HttpError(400, "Please enter a valid Bangladeshi phone number.");
    if (password.length < 6) throw new HttpError(400, "Password must be at least 6 characters.");
    const { rows: existing } = await pool.query("SELECT id FROM users WHERE phone = $1", [phone]);
    if (existing[0]) throw new HttpError(409, "An account with this phone number already exists. Please log in.");
    let userRow;
    try {
      const { rows } = await pool.query(
        "INSERT INTO users (name, phone, password_hash) VALUES ($1,$2,$3) RETURNING id, name, phone",
        [name, phone, hashPassword(password)],
      );
      userRow = rows[0];
    } catch (e) {
      if (e?.code === "23505") throw new HttpError(409, "An account with this phone number already exists. Please log in.");
      throw e;
    }
    await pool.query(
      `INSERT INTO profiles (user_id, name, phone) VALUES ($1,$2,$3)
       ON CONFLICT (user_id) DO NOTHING`,
      [String(userRow.id), name, phone],
    );
    const token = await createSession(pool, userRow);
    return { status: 201, json: { token, user: publicAuthUser(userRow) } };
  }

  if (path === "auth/login" && method === "POST") {
    const phone = normalizePhone(body.phone);
    const password = typeof body.password === "string" ? body.password : "";
    if (!phone) throw new HttpError(400, "Please enter a valid Bangladeshi phone number.");
    if (!password) throw new HttpError(400, "Please enter your password.");
    const { rows } = await pool.query("SELECT * FROM users WHERE phone = $1", [phone]);
    const u = rows[0];
    if (!u || !checkPassword(password, u.password_hash)) {
      throw new HttpError(401, "Phone number or password is incorrect.");
    }
    const { rows: prof } = await pool.query("SELECT * FROM profiles WHERE user_id = $1", [String(u.id)]);
    const token = await createSession(pool, u);
    return { status: 200, json: { token, user: publicAuthUser(u, prof[0]) } };
  }

  if (path === "auth/logout" && method === "POST") {
    const token = bearerToken(req);
    if (token) await pool.query("DELETE FROM sessions WHERE token_hash = $1", [tokenHash(token)]);
    return { status: 200, json: { ok: true } };
  }

  if (path === "auth/me" && method === "GET") {
    if (!user) throw new HttpError(401, "Please log in first.");
    const { rows } = await pool.query("SELECT * FROM profiles WHERE user_id = $1", [user.id]);
    const p = rows[0];
    return { status: 200, json: { user: {
      id: user.id, name: p?.name || user.name, email: p?.email || user.email,
      phone: p?.phone || user.phone || "", address: p?.address ?? "",
      avatarUrl: p?.avatar_url || user.avatarUrl,
    } } };
  }

  if (path === "cart" && method === "GET") {
    if (!ownerKey) throw new HttpError(400, "guestKey is required.");
    return { status: 200, json: { lines: await cartLines(pool, ownerKey) } };
  }

  if (path === "cart/item" && method === "PUT") {
    if (!ownerKey) throw new HttpError(400, "guestKey is required.");
    const productId = Number(body.productId);
    const qty = Number(body.qty);
    if (!Number.isInteger(productId) || productId < 1) throw new HttpError(400, "Invalid product.");
    if (!Number.isInteger(qty) || qty < 0 || qty > 99) throw new HttpError(400, "Quantity must be between 0 and 99.");
    const { rows } = await pool.query("SELECT * FROM products WHERE id = $1", [productId]);
    if (!rows[0]) throw new HttpError(404, "That product is no longer available.");
    if (qty > rows[0].stock) throw new HttpError(400, `Only ${rows[0].stock} in stock.`);
    if (qty === 0) {
      await pool.query("DELETE FROM cart_items WHERE owner_key=$1 AND product_id=$2", [ownerKey, productId]);
    } else {
      await pool.query(
        `INSERT INTO cart_items (owner_key, product_id, qty) VALUES ($1,$2,$3)
         ON CONFLICT (owner_key, product_id) DO UPDATE SET qty = EXCLUDED.qty`,
        [ownerKey, productId, qty],
      );
    }
    return { status: 200, json: { lines: await cartLines(pool, ownerKey) } };
  }

  if (path === "cart/merge" && method === "POST") {
    if (!user) throw new HttpError(401, "Please log in first.");
    const gk = guestOwnerKey(guestKey);
    if (gk && gk !== ownerKey) {
      await pool.query(
        `INSERT INTO cart_items (owner_key, product_id, qty)
         SELECT $1, product_id, LEAST(99, qty) FROM cart_items WHERE owner_key = $2
         ON CONFLICT (owner_key, product_id)
         DO UPDATE SET qty = LEAST(99, cart_items.qty + EXCLUDED.qty)`,
        [ownerKey, gk],
      );
      await pool.query("DELETE FROM cart_items WHERE owner_key = $1", [gk]);
    }
    return { status: 200, json: { lines: await cartLines(pool, ownerKey) } };
  }

  if (path === "wishlist" && method === "GET") {
    if (!user) throw new HttpError(401, "Please log in first.");
    const { rows } = await pool.query(
      "SELECT product_id FROM wishlist_items WHERE user_id = $1 ORDER BY product_id", [user.id]);
    return { status: 200, json: { productIds: rows.map((r) => r.product_id) } };
  }

  if (path === "wishlist/toggle" && method === "POST") {
    if (!user) throw new HttpError(401, "Please log in to save items to your wishlist.");
    const productId = Number(body.productId);
    if (!Number.isInteger(productId) || productId < 1) throw new HttpError(400, "Invalid product.");
    const { rows: prod } = await pool.query("SELECT id FROM products WHERE id = $1", [productId]);
    if (!prod[0]) throw new HttpError(404, "That product is no longer available.");
    const { rowCount } = await pool.query(
      "DELETE FROM wishlist_items WHERE user_id=$1 AND product_id=$2", [user.id, productId]);
    if (!rowCount) {
      await pool.query("INSERT INTO wishlist_items (user_id, product_id) VALUES ($1,$2)", [user.id, productId]);
    }
    const { rows } = await pool.query(
      "SELECT product_id FROM wishlist_items WHERE user_id = $1 ORDER BY product_id", [user.id]);
    return { status: 200, json: { productIds: rows.map((r) => r.product_id) } };
  }

  if (path === "orders" && method === "POST") {
    if (!ownerKey) throw new HttpError(400, "guestKey is required.");
    const name = cleanStr(body.name, 120);
    const phone = cleanStr(body.phone, 32) || user.phone || "";
    const address = cleanStr(body.address, 500);
    const city = cleanStr(body.city, 80);
    const paymentMethod = cleanStr(body.paymentMethod, 40);
    if (!name || !phone || !address) throw new HttpError(400, "Name, phone and address are required.");
    if (!/^\+?[0-9][0-9\s-]{6,20}$/.test(phone)) throw new HttpError(400, "Please enter a valid phone number.");
    if (!PAYMENT_METHODS.includes(paymentMethod)) throw new HttpError(400, "Invalid payment method.");

    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const { rows: lines } = await client.query(
        `SELECT c.product_id, c.qty, p.name, p.price, p.stock, p.image_key
         FROM cart_items c JOIN products p ON p.id = c.product_id
         WHERE c.owner_key = $1 FOR UPDATE`,
        [ownerKey],
      );
      if (!lines.length) throw new HttpError(400, "Your cart is empty.");
      for (const l of lines) {
        if (l.qty > l.stock) throw new HttpError(400, `${l.name} has only ${l.stock} in stock.`);
      }
      const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
      const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
      const orderNo = `DL-${Date.now().toString(36).toUpperCase()}`;
      const { rows: inserted } = await client.query(
        `INSERT INTO orders (order_no, owner_key, user_id, name, phone, address, city,
                             payment_method, subtotal, delivery_fee, total)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
        [orderNo, ownerKey, user?.id ?? null, name, phone, address, city,
         paymentMethod, subtotal, deliveryFee, subtotal + deliveryFee],
      );
      const order = inserted[0];
      for (const l of lines) {
        await client.query(
          "INSERT INTO order_items (order_id, product_id, name, price, qty, image_key) VALUES ($1,$2,$3,$4,$5,$6)",
          [order.id, l.product_id, l.name, l.price, l.qty, l.image_key],
        );
        await client.query("UPDATE products SET stock = stock - $1::int WHERE id = $2", [l.qty, l.product_id]);
      }
      await client.query("DELETE FROM cart_items WHERE owner_key = $1", [ownerKey]);
      await client.query("COMMIT");
      return { status: 201, json: { order: orderOut(order, lines.map((l) => ({ ...l, image_key: l.image_key }))) } };
    } catch (e) {
      await client.query("ROLLBACK").catch(() => {});
      throw e;
    } finally {
      client.release();
    }
  }

  if (path === "orders" && method === "GET") {
    if (!ownerKey) throw new HttpError(400, "guestKey is required.");
    const { rows } = await pool.query(
      "SELECT * FROM orders WHERE owner_key = $1 ORDER BY id DESC LIMIT 100", [ownerKey]);
    const orders = [];
    for (const r of rows) {
      const { rows: items } = await pool.query(
        "SELECT * FROM order_items WHERE order_id = $1", [r.id]);
      orders.push(orderOut(r, items));
    }
    return { status: 200, json: { orders } };
  }

  const orderMatch = path.match(/^orders\/(\d+)$/);
  if (orderMatch && method === "GET") {
    if (!ownerKey) throw new HttpError(400, "guestKey is required.");
    const { rows } = await pool.query(
      "SELECT * FROM orders WHERE id = $1 AND owner_key = $2", [Number(orderMatch[1]), ownerKey]);
    if (!rows[0]) throw new HttpError(404, "Order not found.");
    const { rows: items } = await pool.query(
      "SELECT * FROM order_items WHERE order_id = $1", [rows[0].id]);
    return { status: 200, json: { order: orderOut(rows[0], items) } };
  }

  if (path === "profile" && method === "GET") {
    if (!user) throw new HttpError(401, "Please log in first.");
    const { rows } = await pool.query("SELECT * FROM profiles WHERE user_id = $1", [user.id]);
    const p = rows[0];
    return { status: 200, json: { user: {
      id: user.id, name: p?.name || user.name, email: p?.email || user.email,
      phone: p?.phone || user.phone || "", address: p?.address ?? "",
      avatarUrl: p?.avatar_url || user.avatarUrl,
    } } };
  }

  if (path === "profile" && method === "PUT") {
    if (!user) throw new HttpError(401, "Please log in first.");
    const name = cleanStr(body.name, 120) || user.name;
    const phone = cleanStr(body.phone, 32) || user.phone || "";
    const address = cleanStr(body.address, 500);
    const email = user.email || cleanStr(body.email, 200);
    const avatarUrl = user.avatarUrl || cleanStr(body.avatarUrl, 500);
    const { rows } = await pool.query(
      `INSERT INTO profiles (user_id, name, email, phone, address, avatar_url, updated_at)
       VALUES ($1,$2,$3,$4,$5,$6, now())
       ON CONFLICT (user_id) DO UPDATE SET
         name = EXCLUDED.name, email = EXCLUDED.email, phone = EXCLUDED.phone,
         address = EXCLUDED.address, avatar_url = EXCLUDED.avatar_url, updated_at = now()
       RETURNING *`,
      [user.id, name, email, phone, address, avatarUrl],
    );
    const p = rows[0];
    return { status: 200, json: { user: {
      id: user.id, name: p.name, email: p.email, phone: p.phone,
      address: p.address, avatarUrl: p.avatar_url,
    } } };
  }

  throw new HttpError(404, "Not found.");
}

export async function handleSafe(req) {
  try {
    return await handle(req);
  } catch (e) {
    if (e instanceof HttpError) return { status: e.status, json: { error: e.message } };
    console.error("daliya api error", e);
    return { status: 500, json: { error: "Something went wrong. Please try again." } };
  }
}
