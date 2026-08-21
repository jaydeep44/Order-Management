import React, { createContext, useContext, useMemo, useReducer } from "react";
import type { CartItem, MenuItem } from "../types";

type CartState = {
  itemsById: Record<string, number>;
};

type CartAction =
  | { type: "add"; itemId: string; quantity: number }
  | { type: "setQuantity"; itemId: string; quantity: number }
  | { type: "remove"; itemId: string }
  | { type: "clear" };

const CartContext = createContext<{
  state: CartState;
  addItem: (itemId: string, quantity?: number) => void;
  setQuantity: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  cartItems: CartItem[];
}>({
  state: { itemsById: {} },
  addItem: () => {},
  setQuantity: () => {},
  removeItem: () => {},
  clearCart: () => {},
  cartItems: []
});

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add": {
      const current = state.itemsById[action.itemId] ?? 0;
      const nextQty = current + action.quantity;
      if (nextQty <= 0) {
        const { [action.itemId]: _, ...rest } = state.itemsById;
        return { itemsById: rest };
      }
      return { itemsById: { ...state.itemsById, [action.itemId]: nextQty } };
    }
    case "setQuantity": {
      if (action.quantity <= 0) {
        const { [action.itemId]: _, ...rest } = state.itemsById;
        return { itemsById: rest };
      }
      return {
        itemsById: { ...state.itemsById, [action.itemId]: action.quantity }
      };
    }
    case "remove": {
      const { [action.itemId]: _, ...rest } = state.itemsById;
      return { itemsById: rest };
    }
    case "clear":
      return { itemsById: {} };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { itemsById: {} });

  const cartItems = useMemo<CartItem[]>(
    () =>
      Object.entries(state.itemsById).map(([itemId, quantity]) => ({
        itemId,
        quantity
      })),
    [state.itemsById]
  );

  const value = {
    state,
    addItem: (itemId: string, quantity = 1) => dispatch({ type: "add", itemId, quantity }),
    setQuantity: (itemId: string, quantity: number) =>
      dispatch({ type: "setQuantity", itemId, quantity }),
    removeItem: (itemId: string) => dispatch({ type: "remove", itemId }),
    clearCart: () => dispatch({ type: "clear" }),
    cartItems
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}

export function cartTotal(cartItems: CartItem[], menu: MenuItem[]) {
  const byId = new Map(menu.map((m) => [m.id, m]));
  return cartItems.reduce((sum, ci) => {
    const item = byId.get(ci.itemId);
    if (!item) return sum;
    return sum + item.price.amount * ci.quantity;
  }, 0);
}
