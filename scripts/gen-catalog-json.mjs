// Generates api/_catalog.json from src/catalog.ts so the server API can
// seed/serve the same 433 products the frontend bundles.
import { readFileSync, writeFileSync } from "node:fs";

const src = readFileSync(new URL("../src/catalog.ts", import.meta.url), "utf8");
const rows = [];
for (const line of src.split("\n")) {
  const t = line.trim();
  if (!t.startsWith("{ slug:")) continue;
  const obj = Function(`"use strict"; return (${t.replace(/,$/, "")});`)();
  rows.push(obj);
}
rows.sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name));
const products = rows.map((p, i) => ({ id: i + 1, ...p }));
writeFileSync(new URL("../api/_catalog.json", import.meta.url), JSON.stringify(products));
console.log(`api/_catalog.json: ${products.length} products`);
