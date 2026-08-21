import type { Response } from "express";
import type { InMemoryStore } from "../store/inMemoryStore";
import type { OrderStatus } from "../types";

function writeEvent(res: Response, status: OrderStatus) {
  // SSE format: each message is separated by a blank line.
  res.write(`event: status\n`);
  res.write(`data: ${JSON.stringify({ status })}\n\n`);
}

export function streamOrderStatus({
  res,
  store,
  orderId
}: {
  req?: { params: { id: string } };
  res: Response;
  store: InMemoryStore;
  orderId: string;
}) {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders?.();

  // Keep-alive so proxies don't close the connection.
  const keepAlive = setInterval(() => {
    res.write(`event: ping\ndata: {}\n\n`);
  }, 15000);

  const unsubscribe = store.onOrderStatus(orderId, (u) => {
    writeEvent(res, u.status);
  });

  // Immediately send current status if available.
  const order = store.getOrder(orderId);
  if (order) {
    writeEvent(res, order.status);
  }

  res.on("close", () => {
    clearInterval(keepAlive);
    unsubscribe();
    res.end();
  });
}
