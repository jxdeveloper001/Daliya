// Daliya standalone data layer.
//
// This is the same store API the Daliya site was built against
// (seedCatalog, listProducts, register, login, logout, getSession,
// updateProfile, getCart, setCartItem, getWishlist, toggleWishlist,
// placeOrder, listOrders) with the same arguments, responses, validation
// messages and rules — but backed by the bundled catalog in catalog.ts
// and the browser's localStorage instead of a server database, so the
// site runs anywhere static hosting works (e.g. Vercel) with no backend
// and no environment variables.
//
// Accounts, sessions, carts, wishlists, orders and stock changes live in
// this browser only. Passwords are stored as SHA-256 hashes, never in
// plain text. Checkout supports Cash on Delivery and bKash exactly as
// the shop presents them (the chosen method is recorded on the order;
// no payment is taken online).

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
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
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

interface StoredUser extends User {
  passwordHash: string;
}

interface StoredOrder extends Omit<Order, "items"> {
  ownerKey: string;
  userId: number | null;
  items: (OrderItem & { productId: number })[];
}

interface Store {
  users: StoredUser[];
  sessions: Record<string, number>; // token -> userId
  carts: Record<string, { productId: number; qty: number }[]>; // ownerKey -> lines
  wishlists: Record<string, number[]>; // userId -> productIds
  orders: StoredOrder[];
  stock: Record<string, number>; // productId -> remaining stock (after orders)
  nextUserId: number;
  nextOrderId: number;
}

function emptyStore(): Store {
  return {
    users: [],
    sessions: {},
    carts: {},
    wishlists: {},
    orders: [],
    stock: {},
    nextUserId: 1,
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

async function hashPassword(password: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`daliya:${password}`),
  );
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function userForToken(store: Store, token: string | undefined): StoredUser | null {
  if (!token) return null;
  const userId = store.sessions[token];
  if (userId === undefined) return null;
  return store.users.find((u) => u.id === userId) ?? null;
}

function ownerKeyFor(store: Store, token: string | undefined, guestKey: string): string {
  const user = userForToken(store, token);
  return user ? `user-${user.id}` : `guest-${guestKey}`;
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

function publicUser(user: StoredUser): User {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
  };
}

export const api = {
  async seedCatalog(_args: Record<string, never>): Promise<{ seeded: boolean; count: number }> {
    // The full catalog is bundled with the site; nothing to seed.
    return { seeded: false, count: PRODUCTS.length };
  },

  async listProducts(_args: Record<string, never>): Promise<{ products: Product[] }> {
    const store = loadStore();
    return { products: PRODUCTS.map((p) => toProduct(p, store)) };
  },

  async register(args: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }): Promise<{ token: string; user: User }> {
    const store = loadStore();
    const email = args.email.trim().toLowerCase();
    if (store.users.some((u) => u.email === email)) {
      throw new Error("An account with this email already exists. Please log in.");
    }
    const user: StoredUser = {
      id: store.nextUserId++,
      name: args.name.trim(),
      email,
      phone: args.phone.trim(),
      address: "",
      passwordHash: await hashPassword(args.password),
    };
    store.users.push(user);
    const token = crypto.randomUUID();
    store.sessions[token] = user.id;
    saveStore(store);
    return { token, user: publicUser(user) };
  },

  async login(args: { email: string; password: string }): Promise<{ token: string; user: User }> {
    const store = loadStore();
    const user = store.users.find((u) => u.email === args.email.trim().toLowerCase());
    if (!user || user.passwordHash !== (await hashPassword(args.password))) {
      throw new Error("Email or password is incorrect.");
    }
    const token = crypto.randomUUID();
    store.sessions[token] = user.id;
    saveStore(store);
    return { token, user: publicUser(user) };
  },

  async logout(args: { token: string }): Promise<{ ok: true }> {
    const store = loadStore();
    delete store.sessions[args.token];
    saveStore(store);
    return { ok: true };
  },

  async getSession(args: { token: string }): Promise<{ user: User | null }> {
    const store = loadStore();
    const user = userForToken(store, args.token || undefined);
    return { user: user ? publicUser(user) : null };
  },

  async updateProfile(args: {
    token: string;
    name: string;
    phone: string;
    address: string;
  }): Promise<{ user: User }> {
    const store = loadStore();
    const user = userForToken(store, args.token);
    if (!user) throw new Error("Please log in first.");
    user.name = args.name.trim();
    user.phone = args.phone.trim();
    user.address = args.address.trim();
    saveStore(store);
    return { user: publicUser(user) };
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
    const user = userForToken(store, args.token || undefined);
    if (!user) return { productIds: [] };
    return { productIds: store.wishlists[String(user.id)] ?? [] };
  },

  async toggleWishlist(args: {
    token: string;
    productId: number;
  }): Promise<{ productIds: number[] }> {
    const store = loadStore();
    const user = userForToken(store, args.token);
    if (!user) throw new Error("Please log in to save items to your wishlist.");
    const key = String(user.id);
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
    const user = userForToken(store, args.token || undefined);
    const ownerKey = user ? `user-${user.id}` : `guest-${args.guestKey}`;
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
      userId: user?.id ?? null,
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
