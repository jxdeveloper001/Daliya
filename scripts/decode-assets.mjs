// Restores the binary image assets from assets-b64/ (base64 text) into
// src/assets/ and public/. The images are stored as base64 text in the
// repository because the upload route used for the first push only
// accepts UTF-8 text files. Decoding is byte-for-byte identical.
import { mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const jobs = [
  ["assets-b64/src-assets", "src/assets"],
  ["assets-b64/public", "public"],
];
let restored = 0;
for (const [from, to] of jobs) {
  const srcDir = join(root, from);
  if (!existsSync(srcDir)) continue;
  const dstDir = join(root, to);
  mkdirSync(dstDir, { recursive: true });
  for (const file of readdirSync(srcDir)) {
    if (!file.endsWith(".b64")) continue;
    const b64 = readFileSync(join(srcDir, file), "utf8").replace(/\s/g, "");
    writeFileSync(join(dstDir, file.slice(0, -4)), Buffer.from(b64, "base64"));
    restored++;
  }
}
console.log(`Restored ${restored} image assets from assets-b64/`);
