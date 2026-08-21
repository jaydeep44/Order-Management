import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: Number(process.env.VITE_DEV_PORT || 5173),
    proxy: {
      "/api": process.env.VITE_DEV_PROXY_TARGET || "http://localhost:4000"
    }
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.ts",
    pool: "threads",
    poolOptions: {
      threads: {
        singleThread: true,
        isolate: false
      }
    },
    maxWorkers: 1
  }
});
