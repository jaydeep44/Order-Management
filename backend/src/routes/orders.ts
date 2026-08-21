import { Router } from "express";
import { z } from "zod";

import type { InMemoryStore } from "../store/inMemoryStore";
import { createOrderSchema, updateOrderStatusSchema } from "../validation/schemas";
import { scheduleOrderProgression } from "../scheduler/orderProgression";
import { streamOrderStatus } from "../realtime/sse";
import type { OrderStatus } from "../types";

const orderIdParamSchema = z.object({
  id: z.string().min(1)
});

const orderResponseSchema = z.object({
  id: z.string(),
  items: z.array(
    z.object({
      itemId: z.string(),
      quantity: z.number().int().min(1)
    })
  ),
  delivery: z.object({
    name: z.string(),
    address: z.string(),
    phone: z.string()
  }),
  status: z.enum(["Order Received", "Preparing", "Out for Delivery", "Delivered"]),
  statusHistory: z.array(
    z.object({
      status: z.enum(["Order Received", "Preparing", "Out for Delivery", "Delivered"]),
      at: z.number()
    })
  ),
  createdAt: z.number(),
  updatedAt: z.number()
});

export function ordersRouter(store: InMemoryStore) {
  const router = Router();

  // Create order
  router.post("/api/orders", (req, res) => {
    const payload = createOrderSchema.parse(req.body);
    try {
      const order = store.createOrder(payload);

      // Start simulated real-time progression.
      scheduleOrderProgression(store, order.id);

      res.status(201).json({
        orderId: order.id,
        status: order.status
      });
    } catch (e: any) {
      if (String(e?.message).startsWith("INVALID_MENU_ITEM:")) {
        return res.status(400).json({ error: "INVALID_MENU_ITEM" });
      }
      throw e;
    }
  });

  // Get order
  router.get("/api/orders/:id", (req, res) => {
    const { id } = orderIdParamSchema.parse(req.params);
    const order = store.getOrder(id);
    if (!order) return res.status(404).json({ error: "ORDER_NOT_FOUND" });
    res.json(orderResponseSchema.parse(order));
  });

  // SSE status stream
  router.get("/api/orders/:id/status/stream", (req, res) => {
    const { id } = orderIdParamSchema.parse(req.params);
    const order = store.getOrder(id);
    if (!order) return res.status(404).json({ error: "ORDER_NOT_FOUND" });
    streamOrderStatus({ req, res, store, orderId: id });
  });

  // Update status manually (used for testing and "simulated real-time")
  router.post("/api/orders/:id/status", (req, res) => {
    const { id } = orderIdParamSchema.parse(req.params);
    const payload = updateOrderStatusSchema.parse(req.body);
    try {
      const order = store.updateOrderStatus(id, payload.status as OrderStatus);
      res.json({ ok: true, orderId: order.id, status: order.status });
    } catch (e: any) {
      if (String(e?.message) === "ORDER_NOT_FOUND") {
        return res.status(404).json({ error: "ORDER_NOT_FOUND" });
      }
      throw e;
    }
  });

  // Centralized Zod error -> 400
  router.use((err: any, _req: any, res: any, _next: any) => {
    if (err?.name === "ZodError") {
      return res.status(400).json({
        error: "VALIDATION_ERROR",
        issues: err.issues.map((i: any) => ({
          path: i.path.join("."),
          message: i.message
        }))
      });
    }
    return res.status(500).json({ error: "INTERNAL_SERVER_ERROR" });
  });

  return router;
}
