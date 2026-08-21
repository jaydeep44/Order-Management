import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { DeliveryDetails } from "../types";
import { useCart } from "../state/cart";
import { useToast } from "../state/toast";
import { useMenu } from "../hooks/useMenu";
import { api } from "../api/client";
import { CartSummary } from "../components/CartSummary";
import { CheckoutForm } from "../components/CheckoutForm";
import { AppHeader } from "../components/AppHeader";
import { MenuSkeleton } from "../components/Skeleton";

export function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();
  const { push } = useToast();
  const { menu, loading: menuLoading } = useMenu();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [optimisticPending, setOptimisticPending] = useState(false);

  const canPlaceOrder = cartItems.length > 0 && !menuLoading && !optimisticPending;

  const onSubmit = async (details: DeliveryDetails) => {
    setSubmitError(null);
    setOptimisticPending(true);
    push("Placing your order…", "info");

    try {
      const res = await api.createOrder({ items: cartItems, delivery: details });
      clearCart();
      push("Order placed successfully", "success");
      navigate(`/orders/${res.orderId}`);
    } catch (e: unknown) {
      setOptimisticPending(false);
      const message = e instanceof Error ? e.message : String(e);
      setSubmitError(message);
      push("Could not place order", "error");
    }
  };

  if (cartItems.length === 0 && !optimisticPending) {
    return (
      <div className="appShell">
        <AppHeader showSearch={false} />
        <main className="page">
          <div className="stateCard">
            <div className="cartEmptyIcon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 6h15l-1.5 9h-12z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M6 6l-1-3H2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="9" cy="20" r="1.5" fill="currentColor" />
                <circle cx="18" cy="20" r="1.5" fill="currentColor" />
              </svg>
            </div>
            <h2>Your cart is empty</h2>
            <p className="muted">Add items from the menu before checking out.</p>
            <Link className="primaryBtn" to="/">
              Browse Menu
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="appShell">
      <AppHeader showSearch={false} />
      <main className="page">
        <div className="sectionHead">
          <h1 className="pageTitle">Checkout</h1>
          <Link className="textLink" to="/">
            ← Back to menu
          </Link>
        </div>

        {menuLoading ? <MenuSkeleton count={2} /> : null}

        {!menuLoading ? (
          <div className="layoutCheckout">
            <div>
              {submitError ? (
                <div className="stateCard errorState" role="alert">
                  <h2>Couldn&apos;t place order</h2>
                  <p>{submitError}</p>
                </div>
              ) : null}
              <CheckoutForm
                onSubmit={(details) => {
                  if (!canPlaceOrder) return;
                  return onSubmit(details);
                }}
              />
            </div>
            <aside>
              <CartSummary cartItems={cartItems} menu={menu} />
            </aside>
          </div>
        ) : null}
      </main>
    </div>
  );
}
