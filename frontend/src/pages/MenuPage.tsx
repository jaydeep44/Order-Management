import React, { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../state/cart";
import { useToast } from "../state/toast";
import { useMenu } from "../hooks/useMenu";
import { MenuItemCard } from "../components/MenuItemCard";
import { CartSummary } from "../components/CartSummary";
import { MenuSkeleton } from "../components/Skeleton";
import { AppHeader } from "../components/AppHeader";
import { HeroSection } from "../components/HeroSection";
import { CategoryTabs } from "../components/CategoryTabs";
import {
  filterMenuItems,
  type MenuCategory
} from "../lib/menuPresentation";

export function MenuPage() {
  const navigate = useNavigate();
  const cartRef = useRef<HTMLDivElement | null>(null);
  const { state: cartState, cartItems, setQuantity } = useCart();
  const { push } = useToast();
  const { menu, loading, error, reload } = useMenu();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<MenuCategory>("All");

  const filtered = useMemo(
    () => filterMenuItems(menu, category, query),
    [menu, category, query]
  );

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = useMemo(() => {
    const byId = new Map(menu.map((m) => [m.id, m]));
    return cartItems.reduce((sum, ci) => {
      const item = byId.get(ci.itemId);
      if (!item) return sum;
      return sum + item.price.amount * ci.quantity;
    }, 0);
  }, [cartItems, menu]);

  const onCheckout = () => {
    if (itemCount === 0) return;
    navigate("/checkout");
  };

  const scrollToCart = () => {
    cartRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onQuantityChange = (itemId: string, next: number, itemName: string) => {
    const previous = cartState.itemsById[itemId] ?? 0;
    setQuantity(itemId, next);

    if (next > previous) {
      push(`Added ${itemName}`, "success");
    } else if (next === 0 && previous > 0) {
      push(`Removed ${itemName}`, "info");
    }
  };

  return (
    <div className="appShell">
      <AppHeader
        searchValue={query}
        onSearchChange={setQuery}
        onCartClick={scrollToCart}
      />

      <main className="page">
        <HeroSection searchValue={query} onSearchChange={setQuery} />

        {error ? (
          <div className="stateCard errorState" role="alert">
            <h2>Something went wrong</h2>
            <p>We couldn&apos;t load the menu.</p>
            <button className="primaryBtn" type="button" onClick={() => void reload()}>
              Try Again
            </button>
          </div>
        ) : null}

        {loading ? <MenuSkeleton count={6} /> : null}

        {!loading && !error ? (
          <div className="menuLayout">
            <section className="menuMain" aria-label="Menu">
              <div className="sectionHead">
                <h2 className="sectionTitle">Categories</h2>
              </div>
              <CategoryTabs active={category} onChange={setCategory} />

              <div className="sectionHead sectionHeadSpaced">
                <h2 className="sectionTitle">Food near you</h2>
                <p className="sectionMeta">
                  {filtered.length} {filtered.length === 1 ? "dish" : "dishes"}
                </p>
              </div>

              {filtered.length === 0 ? (
                <div className="stateCard">
                  <h3>No matches</h3>
                  <p className="muted">Try another search or category.</p>
                  <button
                    type="button"
                    className="ghostBtn"
                    onClick={() => {
                      setQuery("");
                      setCategory("All");
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <div className="menuGrid">
                  {filtered.map((item) => {
                    const quantity = cartState.itemsById[item.id] ?? 0;
                    return (
                      <MenuItemCard
                        key={item.id}
                        item={item}
                        quantity={quantity}
                        onQuantityChange={(next) =>
                          onQuantityChange(item.id, next, item.name)
                        }
                      />
                    );
                  })}
                </div>
              )}
            </section>

            <div className="layoutSide" ref={cartRef} id="cart-panel">
              <CartSummary
                cartItems={cartItems}
                menu={menu}
                showCheckout
                onCheckout={onCheckout}
                onBrowse={() => {
                  setCategory("All");
                  setQuery("");
                }}
              />
            </div>
          </div>
        ) : null}
      </main>

      {itemCount > 0 ? (
        <button type="button" className="mobileCartBar" onClick={onCheckout}>
          <span>
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </span>
          <span className="mobileCartTotal">${cartTotal.toFixed(2)}</span>
          <span className="mobileCartCta">Checkout →</span>
        </button>
      ) : null}
    </div>
  );
}
