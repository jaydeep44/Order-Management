import { EventEmitter } from "node:events";
import { randomUUID } from "node:crypto";
import {
  type DeliveryDetails,
  type MenuItem,
  type Order,
  type OrderStatus,
  type CartItem
} from "../types";

const now = () => Date.now();

type OrderStatusUpdate = { orderId: string; status: OrderStatus };

export class InMemoryStore {
  private readonly menuItems: MenuItem[];
  private readonly menuById: Map<string, MenuItem>;
  private readonly orders = new Map<string, Order>();
  private readonly events = new EventEmitter();

  constructor() {
    // Static menu for the assignment (in a real app this would come from DB).
    this.menuItems = [
      {
        id: "pizza-margherita",
        name: "Margherita Pizza",
        description: "Classic tomato, mozzarella & basil.",
        price: { amount: 12.99, currency: "USD" },
        imageUrl:
          "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "burger-cheeseburger",
        name: "Cheeseburger",
        description: "Juicy beef patty with cheddar & pickles.",
        price: { amount: 10.49, currency: "USD" },
        imageUrl:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "sushi-salmon-roll",
        name: "Salmon Roll",
        description: "Fresh salmon with cucumber & sesame.",
        price: { amount: 14.25, currency: "USD" },
        imageUrl:
          "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "salad-caesar",
        name: "Caesar Salad",
        description: "Romaine, parmesan, croutons & creamy dressing.",
        price: { amount: 9.75, currency: "USD" },
        imageUrl:
          "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=800&q=80"
      }
    ];

    this.menuById = new Map(this.menuItems.map((m) => [m.id, m]));
  }

  getMenu(): MenuItem[] {
    return this.menuItems;
  }

  getOrder(id: string): Order | undefined {
    return this.orders.get(id);
  }

  createOrder(input: { items: CartItem[]; delivery: DeliveryDetails }): Order {
    for (const ci of input.items) {
      if (!this.menuById.has(ci.itemId)) {
        throw new Error(`INVALID_MENU_ITEM:${ci.itemId}`);
      }
    }

    const id = randomUUID();
    const status: Order["status"] = "Order Received";

    const order: Order = {
      id,
      items: input.items,
      delivery: input.delivery,
      status,
      statusHistory: [{ status, at: now() }],
      createdAt: now(),
      updatedAt: now()
    };

    this.orders.set(id, order);
    return order;
  }

  updateOrderStatus(orderId: string, status: OrderStatus): Order {
    const order = this.orders.get(orderId);
    if (!order) {
      throw new Error("ORDER_NOT_FOUND");
    }

    order.status = status;
    order.updatedAt = now();
    order.statusHistory.push({ status, at: now() });

    // Notify SSE listeners for this order.
    this.events.emit("order:status", { orderId, status } satisfies OrderStatusUpdate);
    return order;
  }

  // Allows SSE handler to receive only updates for a specific order.
  onOrderStatus(orderId: string, cb: (statusUpdate: OrderStatusUpdate) => void) {
    const handler = (u: OrderStatusUpdate) => {
      if (u.orderId === orderId) cb(u);
    };
    this.events.on("order:status", handler);
    return () => this.events.off("order:status", handler);
  }
}
