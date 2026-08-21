import { Router } from "express";
import { z } from "zod";

import type { InMemoryStore } from "../store/inMemoryStore";

const getMenuResponseSchema = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    description: z.string(),
    price: z.object({ amount: z.number(), currency: z.literal("USD") }),
    imageUrl: z.string()
  })
);

export function createMenuRouter(store: InMemoryStore) {
  const router = Router();

  router.get("/api/menu", (_req, res) => {
    const payload = store.getMenu();
    getMenuResponseSchema.parse(payload);
    res.json(payload);
  });

  return router;
}
