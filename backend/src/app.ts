import { existsSync } from "node:fs";
import { join, resolve } from "node:path";

import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import { createMenuRouter } from "./routes/menu";
import { ordersRouter } from "./routes/orders";

import type { InMemoryStore } from "./store/inMemoryStore";

function resolveFrontendDist(): string | null {
  const fromEnv = process.env.FRONTEND_DIST?.trim();
  const candidates = [
    fromEnv ? resolve(fromEnv) : null,
    // Monorepo: backend/dist -> ../../frontend/dist
    resolve(__dirname, "../../frontend/dist"),
    // CWD-based fallback (e.g. Render start from repo root)
    resolve(process.cwd(), "frontend/dist")
  ].filter(Boolean) as string[];

  return candidates.find((dir) => existsSync(join(dir, "index.html"))) ?? null;
}

export function createApp(store: InMemoryStore) {
  const app = express();
  const corsOrigin = process.env.CORS_ORIGIN || true;

  app.use(
    helmet({
      // SPA may load Google Fonts / external assets in production.
      contentSecurityPolicy: false
    })
  );
  app.use(cors({ origin: corsOrigin }));
  app.use(express.json());
  app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

  app.get("/health", (_req, res) => res.json({ ok: true }));

  app.use(createMenuRouter(store));
  app.use(ordersRouter(store));

  // Optional: serve the Vite build from the same origin (single-host deploy).
  const frontendDist = resolveFrontendDist();
  if (frontendDist) {
    app.use(express.static(frontendDist, { index: false }));
    app.get("*", (req, res, next) => {
      if (req.path.startsWith("/api") || req.path === "/health") return next();
      res.sendFile(join(frontendDist, "index.html"));
    });
  }

  return app;
}
