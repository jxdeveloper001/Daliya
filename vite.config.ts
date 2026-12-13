import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Daliya standalone build. No environment variables are required:
// the catalog is bundled in src/catalog.ts and cart / wishlist /
// orders / accounts are stored in the browser's localStorage.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
