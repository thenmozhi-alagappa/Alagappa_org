import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import fs from "fs";

// Base path: "/" locally; "/Alagappa_org/" when building for GitHub Pages
// (set BASE_PATH in the deploy workflow). A custom domain would use "/".
const BASE = process.env.BASE_PATH || "/";

// Top-level folders in /public that the code references with absolute paths.
const PUBLIC_DIRS = fs
  .readdirSync(path.resolve(__dirname, "public"), { withFileTypes: true })
  .map((d) => d.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  .join("|");
const PUBLIC_PATH = new RegExp(`(["'\`(])/(${PUBLIC_DIRS})(?=[/"'\`)?#])`, "g");

/** Prefix "/media/…", "/logos/…" etc. with the base path when it isn't "/". */
function publicBase() {
  const prefix = (s) => s.replace(PUBLIC_PATH, (_, q, dir) => `${q}${BASE}${dir}`);
  return {
    name: "public-base",
    apply: "build",
    enforce: "pre",
    transform(code, id) {
      if (BASE === "/" || !/\/src\/.*\.(jsx?|css)$/.test(id.replace(/\\/g, "/"))) return null;
      return { code: prefix(code), map: null };
    },
    transformIndexHtml(html) {
      return BASE === "/" ? html : prefix(html);
    },
    // GitHub Pages serves 404.html for unknown paths → lets the SPA router handle /about etc.
    closeBundle() {
      const out = path.resolve(__dirname, "dist");
      if (fs.existsSync(path.join(out, "index.html"))) fs.copyFileSync(path.join(out, "index.html"), path.join(out, "404.html"));
    },
  };
}

export default defineConfig({
  base: BASE,
  plugins: [publicBase(), react()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  server: { port: 5180 },
  // Icons are imported per-file (dist/csr/*) and are already ESM; skip pre-bundling
  // so the dev server doesn't re-optimise every time a new icon is used.
  optimizeDeps: { exclude: ["@phosphor-icons/react"] },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("swiper")) return "swiper";
          if (/node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id)) return "react";
        },
      },
    },
  },
});
