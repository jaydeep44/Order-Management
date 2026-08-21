import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import { CartProvider } from "../state/cart";
import { ToastProvider } from "../state/toast";
import { MenuPage } from "../pages/MenuPage";

describe("MenuPage", () => {
  it("renders menu items fetched from the API", async () => {
    const menu = [
      {
        id: "pizza-margherita",
        name: "Margherita Pizza",
        description: "Classic tomato",
        price: { amount: 12.99, currency: "USD" },
        imageUrl: "http://example.com/pizza.jpg"
      },
      {
        id: "burger-cheeseburger",
        name: "Cheeseburger",
        description: "Juicy beef",
        price: { amount: 10.49, currency: "USD" },
        imageUrl: "http://example.com/burger.jpg"
      }
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => menu
      } as Response)
    );

    render(
      <ToastProvider>
        <CartProvider>
          <MemoryRouter>
            <MenuPage />
          </MemoryRouter>
        </CartProvider>
      </ToastProvider>
    );

    await waitFor(() => {
      expect(screen.getByText("Margherita Pizza")).toBeInTheDocument();
      expect(screen.getByText("Cheeseburger")).toBeInTheDocument();
    });

    expect(screen.getByTestId("menu-item-pizza-margherita")).toBeInTheDocument();
    expect(screen.getByTestId("menu-item-burger-cheeseburger")).toBeInTheDocument();
  });
});
