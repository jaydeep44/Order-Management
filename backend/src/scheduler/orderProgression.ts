import type { InMemoryStore } from "../store/inMemoryStore";
import type { OrderStatus } from "../types";

const progression: { status: OrderStatus; afterMs: number }[] = [
  { status: "Preparing", afterMs: 1500 },
  { status: "Out for Delivery", afterMs: 3000 },
  { status: "Delivered", afterMs: 4500 }
];

export function scheduleOrderProgression(store: InMemoryStore, orderId: string) {
  // Fire-and-forget timers for the assignment (in real apps you'd use queues/workers).
  for (const step of progression) {
    const timer = setTimeout(() => {
      try {
        store.updateOrderStatus(orderId, step.status);
      } catch {
        // If order was deleted (not in assignment), ignore.
      }
    }, step.afterMs);
    // Prevent timers from keeping Jest's event loop alive.
    timer.unref?.();
  }
}
