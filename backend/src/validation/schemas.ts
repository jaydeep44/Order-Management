import { z } from "zod";

const moneySchema = z.object({
  amount: z.number().nonnegative(),
  currency: z.literal("USD")
});

export const menuItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  price: moneySchema,
  imageUrl: z.string().min(1)
});

export const cartItemSchema = z.object({
  itemId: z.string().min(1),
  quantity: z.number().int().min(1).max(20)
});

export const deliveryDetailsSchema = z.object({
  name: z.string().min(2).max(80),
  address: z.string().min(5).max(200),
  phone: z
    .string()
    .min(10)
    .max(20)
    .regex(/^[0-9+()\- ]+$/, "Phone can contain digits and common symbols")
});

export const createOrderSchema = z.object({
  items: z.array(cartItemSchema).min(1),
  delivery: deliveryDetailsSchema
});

export const orderStatusSchema = z.enum([
  "Order Received",
  "Preparing",
  "Out for Delivery",
  "Delivered"
]);

export const updateOrderStatusSchema = z.object({
  status: orderStatusSchema
});
