import React, { useState } from "react";
import { Link } from "react-router-dom";
import { env } from "../config/env";
import { useTheme } from "../hooks/useTheme";
import { useCart } from "../state/cart";

const LOCATIONS = ["Downtown", "Midtown", "Riverside", "Uptown"];

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
  );
}

export function AppHeader({
  searchValue,
  onSearchChange,
  onCartClick,
  showSearch = true
}: {
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onCartClick?: () => void;
  showSearch?: boolean;
}) {
  const { resolved, toggle } = useTheme();
  const { cartItems } = useCart();
  const [location, setLocation] = useState(LOCATIONS[0]);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="siteHeader">
      <div className="siteHeaderInner">
        <Link to="/" className="brandLink" aria-label={`${env.appName} home`}>
          <span className="brandMark" aria-hidden="true">
            S
          </span>
          <span className="brandText">{env.appName}</span>
        </Link>

        {showSearch ? (
          <label className="headerSearch">
            <span className="srOnly">Search menu</span>
            <span className="headerSearchIcon">
              <SearchIcon />
            </span>
            <input
              type="search"
              placeholder="Search dishes..."
              value={searchValue ?? ""}
              onChange={(e) => onSearchChange?.(e.target.value)}
            />
          </label>
        ) : (
          <div className="headerSearchSpacer" />
        )}

        <div className="headerActions">
          <label className="locationSelect">
            <span className="srOnly">Delivery location</span>
            <PinIcon />
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              aria-label="Delivery location"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className="iconBtn"
            onClick={toggle}
            aria-label={resolved === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {resolved === "dark" ? "Light" : "Dark"}
          </button>

          <button
            type="button"
            className="iconBtn cartIconBtn"
            onClick={onCartClick}
            aria-label={`Cart, ${itemCount} items`}
          >
            <CartIcon />
            {itemCount > 0 ? <span className="cartBadge">{itemCount}</span> : null}
          </button>
        </div>
      </div>
    </header>
  );
}
