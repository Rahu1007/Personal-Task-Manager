/**
 * vite.config.js
 *
 * - React plugin for JSX transform
 * - Proxy: all /tasks requests in dev → Express backend on :4000
 *   This means no CORS issues during local development and no need to
 *   hardcode the API base URL in frontend code.
 */

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api/tasks": {
        target: "http://localhost:4000",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
