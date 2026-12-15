// Daliya standalone data layer.
//
// Login is normal phone + name + password (owner, 2026-12-15 night,
// replacing Google login): the backend issues an opaque session token
// kept in localStorage "daliya-token" and sent as Bearer. Carts,
// wishlists, orders, saved phone/address and stock changes are
// backend-first, falling back to this browser's localStorage keyed by
// user id (guests use a guest key, and the guest cart merges into the
// account cart on login). The catalog is bundled
// in catalog.ts. Checkout supports Cash on Delivery and bKash exactly
// as the shop presents them (the chosen method is recorded on the
// order; no payment is taken online).

import { CATALOG, type CatalogProduct } from "./catalog";

const FREE_DELIVERY_THRESHOLD = 2000;
const DELIVERY_FEE = 60;
const STORE_KEY = "daliya-store-v1";

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  brand: string;
  weightLabel: string;
  price: number;
  oldPrice: number | null;
  badge: string | null;
  badgeColor: string | null;
  imageKey: string;
  stock: number;
  description: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  avatarUrl: string;
}

export interface CartLine {
  product: Product;
  qty: number;
}

export interface OrderItem {
  name: string;
  price: number;
  qty: number;
  imageKey: string;
}

export interface Order {
  id: number;
  orderNo: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
}

/** Response type helper, mirroring the typed client the UI was built on. */
export type ApiResponse<T, K extends keyof T> = T[K] extends (
  ...args: never[]
) => Promise<infer R>
  ? R
  : never;

interface StoredProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  avatarUrl: string;
}

interface StoredOrder extends Omit<Order, "items"> {
  ownerKey: string;
  userId: string | null;
  items: (OrderItem & { productId: number })[];
}

interface Store {
  profiles: Record<string, StoredProfile>; // user id -> saved details
  sessions: Record<string, string>; // session token -> user id (local cache)
  carts: Record<string, { productId: number; qty: number }[]>; // ownerKey -> lines
  wishlists: Record<string, number[]>; // user id -> productIds
  orders: StoredOrder[];
  stock: Record<string, number>; // productId -> remaining stock (after orders)
  nextOrderId: number;
}

function emptyStore(): Store {
  return {
    profiles: {},
    sessions: {},
    carts: {},
    wishlists: {},
    orders: [],
    stock: {},
    nextOrderId: 1,
  };
}

function loadStore(): Store {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return emptyStore();
    return { ...emptyStore(), ...(JSON.parse(raw) as Partial<Store>) };
  } catch {
    return emptyStore();
  }
}

function saveStore(store: Store): void {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {
    /* storage full/unavailable — the shop still works for this visit */
  }
}

// The catalog with stable ids (1..400 in catalog order, as seeded).
const PRODUCTS: (CatalogProduct & { id: number })[] = [...CATALOG]
  .sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name))
  .map((p, i) => ({ ...p, id: i + 1 }));

function toProduct(row: CatalogProduct & { id: number }, store: Store): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    brand: row.brand,
    weightLabel: row.weightLabel,
    price: row.price,
    oldPrice: row.oldPrice ?? null,
    badge: row.badge ?? null,
    badgeColor: row.badgeColor ?? null,
    imageKey: row.imageKey,
    stock: store.stock[String(row.id)] ?? row.stock,
    description: row.description,
  };
}

function userIdFromToken(store: Store, token: string | undefined): string | null {
  if (!token) return null;
  if (token.startsWith("google-")) return token.slice("google-".length);
  return store.sessions[token] ?? null;
}

function ownerKeyFor(store: Store, token: string | undefined, guestKey: string): string {
  const userId = userIdFromToken(store, token);
  return userId ? `user-${userId}` : `guest-${guestKey}`;
}

/** Cache a backend auth result locally so profile/cart/wishlist keep
    working from this device if the backend is later unreachable. */
function cacheAuth(store: Store, token: string, user: User): void {
  store.sessions[token] = user.id;
  const existing = store.profiles[user.id];
  store.profiles[user.id] = {
    name: user.name || existing?.name || "",
    email: user.email || existing?.email || "",
    phone: user.phone || existing?.phone || "",
    address: user.address || existing?.address || "",
    avatarUrl: user.avatarUrl || existing?.avatarUrl || "",
  };
}

function cartFor(store: Store, ownerKey: string): CartLine[] {
  const rows = store.carts[ownerKey] ?? [];
  const lines: CartLine[] = [];
  for (const row of rows) {
    const product = PRODUCTS.find((p) => p.id === row.productId);
    if (product) lines.push({ product: toProduct(product, store), qty: row.qty });
  }
  return lines;
}

function publicUser(id: string, profile: StoredProfile): User {
  return { id, ...profile };
}

const localApi = {
  async seedCatalog(_args: Record<string, never>): Promise<{ seeded: boolean; count: number }> {
    // The full catalog is bundled with the site; nothing to seed.
    return { seeded: false, count: PRODUCTS.length };
  },

  async listProducts(_args: Record<string, never>): Promise<{ products: Product[] }> {
    const store = loadStore();
    return { products: PRODUCTS.map((p) => toProduct(p, store)) };
  },

  /* Real register/login live on the backend (see api wrapper below);
     there is deliberately no fake local account system. These local
     stubs only satisfy the shared type and are never used as auth. */
  async register(_args: { name: string; phone: string; password: string }): Promise<{ token: string; user: User }> {
    throw new Error("Login is unavailable right now. Please try again soon.");
  },

  async login(_args: { phone: string; password: string }): Promise<{ token: string; user: User }> {
    throw new Error("Login is unavailable right now. Please try again soon.");
  },

  /** On login, fold the guest cart into the account cart. */
  async mergeGuestCart(args: { token: string; guestKey: string }): Promise<{ lines: CartLine[] }> {
    const store = loadStore();
    const ownerKey = ownerKeyFor(store, args.token, args.guestKey);
    const guestKey = `guest-${args.guestKey}`;
    if (ownerKey !== guestKey) {
      const merged = [...(store.carts[ownerKey] ?? [])];
      for (const line of store.carts[guestKey] ?? []) {
        const existing = merged.find((l) => l.productId === line.productId);
        if (existing) existing.qty = Math.min(99, existing.qty + line.qty);
        else merged.push({ ...line });
      }
      store.carts[ownerKey] = merged;
      store.carts[guestKey] = [];
      saveStore(store);
    }
    return { lines: cartFor(store, ownerKey) };
  },

  async logout(args: { token: string }): Promise<{ ok: true }> {
    const store = loadStore();
    delete store.sessions[args.token];
    saveStore(store);
    return { ok: true };
  },

  async getSession(args: { token: string }): Promise<{ user: User | null }> {
    const store = loadStore();
    const googleId = userIdFromToken(store, args.token || undefined);
    if (!googleId) return { user: null };
    const profile = store.profiles[googleId];
    return { user: profile ? publicUser(googleId, profile) : null };
  },

  async updateProfile(args: {
    token: string;
    name: string;
    phone: string;
    address: string;
  }): Promise<{ user: User }> {
    const store = loadStore();
    const googleId = userIdFromToken(store, args.token);
    if (!googleId) throw new Error("Please log in first.");
    const existing = store.profiles[googleId] ?? {
      name: "", email: "", phone: "", address: "", avatarUrl: "",
    };
    const profile: StoredProfile = {
      ...existing,
      name: args.name.trim(),
      phone: args.phone.trim(),
      address: args.address.trim(),
    };
    store.profiles[googleId] = profile;
    saveStore(store);
    return { user: publicUser(googleId, profile) };
  },

  async getCart(args: { token: string; guestKey: string }): Promise<{ lines: CartLine[] }> {
    const store = loadStore();
    const ownerKey = ownerKeyFor(store, args.token || undefined, args.guestKey);
    return { lines: cartFor(store, ownerKey) };
  },

  async setCartItem(args: {
    token: string;
    guestKey: string;
    productId: number;
    qty: number;
  }): Promise<{ lines: CartLine[] }> {
    const store = loadStore();
    const ownerKey = ownerKeyFor(store, args.token || undefined, args.guestKey);
    const row = PRODUCTS.find((p) => p.id === args.productId);
    if (!row) throw new Error("That product is no longer available.");
    const product = toProduct(row, store);
    if (args.qty > product.stock) throw new Error(`Only ${product.stock} in stock.`);
    const lines = store.carts[ownerKey] ?? [];
    const existing = lines.find((l) => l.productId === args.productId);
    if (args.qty === 0) {
      store.carts[ownerKey] = lines.filter((l) => l.productId !== args.productId);
    } else if (existing) {
      existing.qty = args.qty;
      store.carts[ownerKey] = lines;
    } else {
      store.carts[ownerKey] = [...lines, { productId: args.productId, qty: args.qty }];
    }
    saveStore(store);
    return { lines: cartFor(store, ownerKey) };
  },

  async getWishlist(args: { token: string }): Promise<{ productIds: number[] }> {
    const store = loadStore();
    const googleId = userIdFromToken(store, args.token || undefined);
    if (!googleId) return { productIds: [] };
    return { productIds: store.wishlists[googleId] ?? [] };
  },

  async toggleWishlist(args: {
    token: string;
    productId: number;
  }): Promise<{ productIds: number[] }> {
    const store = loadStore();
    const googleId = userIdFromToken(store, args.token);
    if (!googleId) throw new Error("Please log in to save items to your wishlist.");
    const key = googleId;
    const ids = store.wishlists[key] ?? [];
    store.wishlists[key] = ids.includes(args.productId)
      ? ids.filter((id) => id !== args.productId)
      : [...ids, args.productId];
    saveStore(store);
    return { productIds: store.wishlists[key] };
  },

  async placeOrder(args: {
    token: string;
    guestKey: string;
    name: string;
    phone: string;
    address: string;
    city: string;
    paymentMethod: "Cash on Delivery" | "bKash" | "Card";
  }): Promise<{ order: Order }> {
    const store = loadStore();
    const googleId = userIdFromToken(store, args.token || undefined);
    const ownerKey = googleId ? `user-${googleId}` : `guest-${args.guestKey}`;
    const lines = cartFor(store, ownerKey);
    if (!lines.length) throw new Error("Your cart is empty.");
    for (const line of lines) {
      if (line.qty > line.product.stock) {
        throw new Error(`${line.product.name} has only ${line.product.stock} in stock.`);
      }
    }
    const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
    const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const order: StoredOrder = {
      id: store.nextOrderId++,
      orderNo: `DL-${Date.now().toString(36).toUpperCase()}`,
      ownerKey,
      userId: googleId,
      name: args.name.trim(),
      phone: args.phone.trim(),
      address: args.address.trim(),
      city: args.city.trim(),
      paymentMethod: args.paymentMethod,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      status: "Pending",
      createdAt: new Date().toISOString(),
      items: lines.map((l) => ({
        productId: l.product.id,
        name: l.product.name,
        price: l.product.price,
        qty: l.qty,
        imageKey: l.product.imageKey,
      })),
    };
    store.orders.push(order);
    for (const line of lines) {
      store.stock[String(line.product.id)] = line.product.stock - line.qty;
    }
    store.carts[ownerKey] = [];
    saveStore(store);
    const { ownerKey: _ownerKey, userId: _userId, items, ...rest } = order;
    return {
      order: {
        ...rest,
        items: items.map(({ productId: _productId, ...item }) => item),
      },
    };
  },

  async listOrders(args: { token: string; guestKey: string }): Promise<{ orders: Order[] }> {
    const store = loadStore();
    const ownerKey = ownerKeyFor(store, args.token || undefined, args.guestKey);
    const rows = store.orders
      .filter((o) => o.ownerKey === ownerKey)
      .sort((a, b) => b.id - a.id);
    return {
      orders: rows.map(({ ownerKey: _ownerKey, userId: _userId, items, ...rest }) => ({
        ...rest,
        items: items.map(({ productId: _productId, ...item }) => item),
      })),
    };
  },
};

// ---------------------------------------------------------------------------
// Backend-first wrapper: talk to the Daliya API (/api/*, Vercel Functions +
// Postgres) and fall back to the local store above whenever the backend is
// unconfigured/unreachable, so the shop never breaks. Guest cart merges
// into the account cart on login (server-side when DB is live).
async function backend<T>(path: string, init?: RequestInit): Promise<T> {
  const saved = (() => { try { return localStorage.getItem("daliya-token") ?? ""; } catch { return ""; } })();
  const token = saved && !saved.startsWith("google-") ? saved : null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 6000);
  try {
    const r = await fetch(`/api/${path}`, {
      ...init,
      signal: ctrl.signal,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(init?.headers ?? {}),
      },
    });
    const json = (await r.json().catch(() => ({}))) as { error?: string } & T;
    if (!r.ok) throw new Error(json.error || `API ${r.status}`);
    return json;
  } finally {
    clearTimeout(timer);
  }
}

const isUnconfigured = (e: unknown) =>
  e instanceof Error && (e.message === "backend_unconfigured" || e.name === "AbortError" || e instanceof TypeError);

async function withFallback<T>(remote: () => Promise<T>, local: () => Promise<T>): Promise<T> {
  try {
    return await remote();
  } catch (e) {
    if (isUnconfigured(e)) return local();
    throw e;
  }
}

export const api: typeof localApi = {
  seedCatalog: (args) => localApi.seedCatalog(args),
  listProducts: (args) =>
    withFallback(() => backend<{ products: Product[] }>("products"), () => localApi.listProducts(args)),
  register: async (args) => {
    let r: { token: string; user: User };
    try {
      r = await backend<{ token: string; user: User }>("auth/register", {
        method: "POST", body: JSON.stringify(args),
      });
    } catch (e) {
      if (isUnconfigured(e)) throw new Error("Sign up is unavailable right now. Please try again soon.");
      throw e;
    }
    const store = loadStore(); cacheAuth(store, r.token, r.user); saveStore(store);
    return r;
  },
  login: async (args) => {
    let r: { token: string; user: User };
    try {
      r = await backend<{ token: string; user: User }>("auth/login", {
        method: "POST", body: JSON.stringify(args),
      });
    } catch (e) {
      if (isUnconfigured(e)) throw new Error("Login is unavailable right now. Please try again soon.");
      throw e;
    }
    const store = loadStore(); cacheAuth(store, r.token, r.user); saveStore(store);
    return r;
  },
  mergeGuestCart: (args) =>
    withFallback(
      () => backend<{ lines: CartLine[] }>("cart/merge", { method: "POST", body: JSON.stringify({ guestKey: args.guestKey }) }),
      () => localApi.mergeGuestCart(args),
    ),
  logout: async (args) => {
    try { await backend<{ ok: true }>("auth/logout", { method: "POST", body: "{}" }); } catch { /* local clear still happens */ }
    return localApi.logout(args);
  },
  getSession: async (args) => {
    if (!args.token || args.token.startsWith("google-")) return { user: null };
    try {
      const r = await backend<{ user: User }>("auth/me");
      const store = loadStore(); cacheAuth(store, args.token, r.user); saveStore(store);
      return { user: r.user };
    } catch (e) {
      if (isUnconfigured(e)) return localApi.getSession(args);
      if (e instanceof Error && /log in/i.test(e.message)) return { user: null };
      throw e;
    }
  },
  updateProfile: (args) =>
    withFallback(
      () => backend<{ user: User }>("profile", { method: "PUT", body: JSON.stringify(args) }),
      () => localApi.updateProfile(args),
    ),
  getCart: async (args) => {
    try {
      const remote = await backend<{ lines: CartLine[] }>(`cart?guestKey=${encodeURIComponent(args.guestKey)}`);
      if (remote.lines.length) return remote;
      // First run against a fresh backend: carry the local cart over.
      const local = await localApi.getCart(args);
      let lines = remote.lines;
      for (const l of local.lines) {
        lines = (await backend<{ lines: CartLine[] }>("cart/item", {
          method: "PUT",
          body: JSON.stringify({ guestKey: args.guestKey, productId: l.product.id, qty: l.qty }),
        })).lines;
      }
      return { lines };
    } catch (e) {
      if (isUnconfigured(e)) return localApi.getCart(args);
      throw e;
    }
  },
  setCartItem: (args) =>
    withFallback(
      () => backend<{ lines: CartLine[] }>("cart/item", { method: "PUT", body: JSON.stringify(args) }),
      () => localApi.setCartItem(args),
    ),
  getWishlist: async (args) => {
    if (!args.token || args.token.startsWith("google-")) return { productIds: [] };
    return withFallback(() => backend<{ productIds: number[] }>("wishlist"), () => localApi.getWishlist(args));
  },
  toggleWishlist: (args) =>
    withFallback(
      () => backend<{ productIds: number[] }>("wishlist/toggle", { method: "POST", body: JSON.stringify(args) }),
      () => localApi.toggleWishlist(args),
    ),
  placeOrder: (args) =>
    withFallback(
      () => backend<{ order: Order }>("orders", { method: "POST", body: JSON.stringify(args) }),
      () => localApi.placeOrder(args),
    ),
  listOrders: (args) =>
    withFallback(
      () => backend<{ orders: Order[] }>(`orders?guestKey=${encodeURIComponent(args.guestKey)}`),
      () => localApi.listOrders(args),
    ),
};
