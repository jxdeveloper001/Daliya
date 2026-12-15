// Daliya backend API entry (Vercel Function). Same-origin only:
// the shop frontend calls /api/* on daliya-lake.vercel.app.
import { handleSafe } from "./_lib/handler.js";

export default async function handler(req, res) {
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host && !origin.endsWith(`//${host}`)) {
    res.status(403).json({ error: "Forbidden." });
    return;
  }
  const { status, json } = await handleSafe({
    method: req.method,
    url: req.url,
    headers: req.headers,
    body: req.body,
  });
  res.setHeader("Cache-Control", "no-store");
  res.status(status).json(json);
}
