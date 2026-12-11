import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";


export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  // Local development only: forward /api requests to the live backend.
  server: {
    proxy: {
      "/api": {
        target: "https://ecom-backend-neon-iota.vercel.app",
        changeOrigin: true,
      },
    },
  },
});
