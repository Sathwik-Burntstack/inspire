import { defineConfig } from "vite";
import { resolve } from "node:path";

const pages = [
  "index",
  "about",
  "classes",
  "study-materials",
  "results",
  "reviews",
  "gallery",
  "contact",
  "faq",
];
export default defineConfig({
  server: {
    host: "127.0.0.1",
    port: 5500,
    strictPort: true,
    headers: { "Cache-Control": "no-store" },
  },
  preview: { host: "127.0.0.1", port: 5500, strictPort: true },
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((page) => [
          page,
          resolve(import.meta.dirname, `${page}.html`),
        ]),
      ),
    },
  },
});
