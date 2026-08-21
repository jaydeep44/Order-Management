import type { CartItem, DeliveryDetails, MenuItem, Order } from "../types";
import { http, orderStatusStreamUrl } from "./http";

export const api = {
  getMenu(signal?: AbortSignal) {
    return http<MenuItem[]>("/api/menu", { signal });
  },

  createOrder(input: { items: CartItem[]; delivery: DeliveryDetails }, signal?: AbortSignal) {
    return http<{ orderId: string; status: Order["status"] }>("/api/orders", {
      method: "POST",
      body: input,
      signal
    });
  },

  getOrder(orderId: string, signal?: AbortSignal) {
    return http<Order>(`/api/orders/${orderId}`, { signal });
  },

  statusStreamUrl(orderId: string) {
    return orderStatusStreamUrl(orderId);
  }
};

/** @deprecated Prefer `api.getMenu` */
export async function fetchMenu(): Promise<MenuItem[]> {
  return api.getMenu();
}

/** @deprecated Prefer `api.createOrder` */
export async function createOrder(input: {
  items: CartItem[];
  delivery: DeliveryDetails;
}): Promise<{ orderId: string; status: Order["status"] }> {
  return api.createOrder(input);
}

/** @deprecated Prefer `api.getOrder` */
export async function fetchOrder(orderId: string): Promise<Order> {
  return api.getOrder(orderId);
}
