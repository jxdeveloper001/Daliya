// Backend API tests against an in-memory Postgres (pg-mem).
// Run: node tests/api.test.mjs
import assert from "node:assert";
import { newDb } from "pg-mem";
import { setPoolForTests } from "../api/_lib/db.js";
import { handleSafe } from "../api/_lib/handler.js";

const db = newDb();
const { Pool } = db.adapters.createPg();
setPoolForTests(new Pool());

const call = (method, url, body, token) =>
  handleSafe({ method, url, headers: { "x-forwarded-for": "test", ...(token ? { authorization: `Bearer ${token}` } : {}) }, body });

// health + products (seeded 433)
let r = await call("GET", "/api/health");
assert.equal(r.status, 200); assert.equal(r.json.db, "live"); assert.equal(r.json.products, 433);
r = await call("GET", "/api/products");
assert.equal(r.json.products.length, 433);
assert.equal(r.json.products[0].name, "Green Capsicum");
const banana = r.json.products.find((p) => p.name === "Banana");

// guest cart + validation
r = await call("PUT", "/api/cart/item", { guestKey: "g1", productId: banana.id, qty: 2 });
assert.equal(r.status, 200); assert.equal(r.json.lines[0].qty, 2);
r = await call("PUT", "/api/cart/item", { guestKey: "g1", productId: banana.id, qty: 9999 });
assert.equal(r.status, 400);
r = await call("PUT", "/api/cart/item", { guestKey: "g1", productId: 999999, qty: 1 });
assert.equal(r.status, 404);

// order: subtotal 240 -> delivery 60, stock decremented, cart cleared
const stockBefore = banana.stock;
r = await call("POST", "/api/orders", {
  guestKey: "g1", name: "Test User", phone: "01712345678",
  address: "Dhaka", city: "Dhaka", paymentMethod: "Cash on Delivery",
});
assert.equal(r.status, 201);
assert.equal(r.json.order.subtotal, banana.price * 2);
assert.equal(r.json.order.deliveryFee, 60);
assert.equal(r.json.order.total, banana.price * 2 + 60);
assert.match(r.json.order.orderNo, /^DL-/);
const orderId = r.json.order.id;
r = await call("GET", "/api/cart?guestKey=g1");
assert.equal(r.json.lines.length, 0);
r = await call("GET", "/api/products");
assert.equal(r.json.products.find((p) => p.id === banana.id).stock, stockBefore - 2);

// list + detail, other guest cannot see it
r = await call("GET", "/api/orders?guestKey=g1");
assert.equal(r.json.orders.length, 1);
r = await call("GET", `/api/orders/${orderId}?guestKey=g1`);
assert.equal(r.status, 200);
r = await call("GET", `/api/orders/${orderId}?guestKey=someone-else`);
assert.equal(r.status, 404);

// free delivery over 2000 + bKash recorded
const pricey = (await call("GET", "/api/products")).json.products.find((p) => p.price >= 1000);
await call("PUT", "/api/cart/item", { guestKey: "g2", productId: pricey.id, qty: 3 });
r = await call("POST", "/api/orders", {
  guestKey: "g2", name: "Test", phone: "+8801712345678",
  address: "Dhaka", city: "Dhaka", paymentMethod: "bKash",
});
assert.equal(r.status, 201);
assert.equal(r.json.order.deliveryFee, 0);
assert.equal(r.json.order.paymentMethod, "bKash");

// validation: bad phone, empty cart, wishlist needs login
await call("PUT", "/api/cart/item", { guestKey: "g3", productId: banana.id, qty: 1 });
r = await call("POST", "/api/orders", {
  guestKey: "g3", name: "T", phone: "abc", address: "Dhaka", city: "", paymentMethod: "Cash on Delivery",
});
assert.equal(r.status, 400);
r = await call("POST", "/api/orders", {
  guestKey: "empty", name: "T", phone: "01712345678", address: "Dhaka", city: "", paymentMethod: "Cash on Delivery",
});
assert.equal(r.status, 400);
r = await call("POST", "/api/wishlist/toggle", { productId: banana.id });
assert.equal(r.status, 401);
r = await call("GET", "/api/nope");
assert.equal(r.status, 404);


// normal phone+password auth: register / duplicate / login / me / logout
r = await call("POST", "/api/auth/register", { name: "Test User", phone: "+8801700000001", password: "secret123" });
assert.equal(r.status, 201);
assert.equal(r.json.user.name, "Test User");
assert.equal(r.json.user.phone, "01700000001");
assert.ok(r.json.token && r.json.token.length >= 32);
const authToken = r.json.token;
r = await call("POST", "/api/auth/register", { name: "Dup", phone: "01700000001", password: "secret123" });
assert.equal(r.status, 409);
r = await call("POST", "/api/auth/register", { name: "Bad", phone: "01200000001", password: "secret123" });
assert.equal(r.status, 400);
r = await call("POST", "/api/auth/register", { name: "Short", phone: "01800000001", password: "123" });
assert.equal(r.status, 400);
r = await call("POST", "/api/auth/login", { phone: "01700000001", password: "wrong-pass" });
assert.equal(r.status, 401);
r = await call("POST", "/api/auth/login", { phone: "8801700000001", password: "secret123" });
assert.equal(r.status, 200);
assert.equal(r.json.user.phone, "01700000001");
const loginToken = r.json.token;
r = await call("GET", "/api/auth/me", undefined, loginToken);
assert.equal(r.status, 200);
assert.equal(r.json.user.name, "Test User");
r = await call("GET", "/api/profile", undefined, loginToken);
assert.equal(r.status, 200);
assert.equal(r.json.user.phone, "01700000001");
// signed-in cart/wishlist keyed by user
r = await call("PUT", "/api/cart/item", { productId: banana.id, qty: 1 }, loginToken);
assert.equal(r.status, 200); assert.equal(r.json.lines.length, 1);
r = await call("POST", "/api/wishlist/toggle", { productId: banana.id }, loginToken);
assert.equal(r.status, 200); assert.deepEqual(r.json.productIds, [banana.id]);
r = await call("POST", "/api/auth/logout", {}, loginToken);
assert.equal(r.status, 200);
r = await call("GET", "/api/auth/me", undefined, loginToken);
assert.equal(r.status, 401);
// register token still valid until its own logout
r = await call("GET", "/api/auth/me", undefined, authToken);
assert.equal(r.status, 200);

console.log("api tests: all passed");
