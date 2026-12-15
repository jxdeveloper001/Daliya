// Daliya backend API entry (Vercel Function). Same-origin only:
// the shop frontend calls /api/* on daliya-lake.vercel.app.
//
// Routing note (2026-12-15): the [...path].js catch-all only matched
// single-segment paths on Vercel (/api/cart worked, /api/auth/me and
// /api/cart/item 404'd), so vercel.json rewrites every /api/* request
// here with ?__path=<rest> and we rebuild the API path from it.
import { handleSafe } from "./_lib/handler.js";

export default async function handler(req, res) {
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host && !origin.endsWith(`//${host}`)) {
    res.status(403).json({ error: "Forbidden." });
    return;
  }
  const url = new URL(req.url, "http://daliya.local");
  const rest = url.searchParams.get("__path");
  url.searchParams.delete("__path");
  const apiUrl = rest
    ? `/api/${rest}${url.search ? `?${url.searchParams.toString()}` : ""}`
    : req.url;
  const { status, json } = await handleSafe({
    method: req.method,
    url: apiUrl,
    headers: req.headers,
    body: req.body,
  });
  res.setHeader("Cache-Control", "no-store");
  res.status(status).json(json);
}
