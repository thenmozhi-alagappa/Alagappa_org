import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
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
          if (/node_modules[\/](react|react-dom|react-router|react-router-dom|scheduler)[\/]/.test(id)) return "react";
        },
      },
    },
  },
});
