export type OrderStatus = "Order Received" | "Preparing" | "Out for Delivery" | "Delivered";

export type Money = {
  amount: number; // e.g. 12.5
  currency: "USD";
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: Money;
  imageUrl: string;
};

export type CartItem = {
  itemId: string;
  quantity: number;
};

export type DeliveryDetails = {
  name: string;
  address: string;
  phone: string;
};

export type Order = {
  id: string;
  items: CartItem[];
  delivery: DeliveryDetails;
  status: OrderStatus;
  statusHistory: { status: OrderStatus; at: number }[];
  createdAt: number;
  updatedAt: number;
};
