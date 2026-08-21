import React from "react";
import type { CartItem, MenuItem } from "../types";
import { FoodImage } from "./FoodImage";

export function CartSummary({
  cartItems,
  menu,
  onCheckout,
  showCheckout = false,
  onBrowse
}: {
  cartItems: CartItem[];
  menu: MenuItem[];
  onCheckout?: () => void;
  showCheckout?: boolean;
  onBrowse?: () => void;
}) {
  const byId = new Map(menu.map((m) => [m.id, m]));
  const itemCount = cartItems.reduce((sum, ci) => sum + ci.quantity, 0);
  const total = cartItems.reduce((sum, ci) => {
    const item = byId.get(ci.itemId);
    if (!item) return sum;
    return sum + item.price.amount * ci.quantity;
  }, 0);

  return (
    <aside className="cartPanel" aria-label="Your cart">
      <div className="cartPanelHeader">
        <h2 className="cartPanelTitle">Your Cart</h2>
        <span className="cartPanelCount">
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </span>
      </div>

      {cartItems.length === 0 ? (
        <div className="cartEmpty">
          <div className="cartEmptyIcon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6h15l-1.5 9h-12z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M6 6l-1-3H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="9" cy="20" r="1.5" fill="currentColor" />
              <circle cx="18" cy="20" r="1.5" fill="currentColor" />
            </svg>
          </div>
          <h3>Your cart is empty</h3>
          <p>Add something delicious to get started.</p>
          {onBrowse ? (
            <button type="button" className="ghostBtn" onClick={onBrowse}>
              Browse Menu
            </button>
          ) : null}
        </div>
      ) : (
        <ul className="cartList">
          {cartItems.map((ci) => {
            const item = byId.get(ci.itemId);
            if (!item) return null;
            const lineTotal = item.price.amount * ci.quantity;
            return (
              <li key={ci.itemId} className="cartLine">
                <FoodImage className="cartThumb" src={item.imageUrl} alt="" />
                <div className="cartLineBody">
                  <div className="cartLineName">{item.name}</div>
                  <div className="cartLineMeta">
                    {ci.quantity} × ${item.price.amount.toFixed(2)}
                  </div>
                </div>
                <div className="cartLinePrice">${lineTotal.toFixed(2)}</div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="cartFooter">
        <div className="cartTotalRow">
          <span>Total</span>
          <span className="cartTotal">${total.toFixed(2)}</span>
        </div>
        {showCheckout ? (
          <button
            type="button"
            className="primaryBtn checkoutBtn"
            disabled={cartItems.length === 0}
            onClick={onCheckout}
          >
            Proceed to Checkout
          </button>
        ) : null}
      </div>
    </aside>
  );
}
