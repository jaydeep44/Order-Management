import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { CheckoutForm } from "../components/CheckoutForm";

describe("CheckoutForm validation", () => {
  it("shows validation errors for invalid input", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<CheckoutForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText("Name"), "J");
    await user.type(screen.getByLabelText("Address"), "123");
    await user.type(screen.getByLabelText("Phone"), "abc");

    await user.click(screen.getByRole("button", { name: /place order/i }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(await screen.findByText(/Name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/Address is required/i)).toBeInTheDocument();
    expect(screen.getByText(/invalid characters/i)).toBeInTheDocument();
  });
});
