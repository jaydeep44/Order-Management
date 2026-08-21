import React, { useState } from "react";
import type { DeliveryDetails } from "../types";

function validate(input: DeliveryDetails): Partial<Record<keyof DeliveryDetails, string>> {
  const errors: Partial<Record<keyof DeliveryDetails, string>> = {};
  if (input.name.trim().length < 2) errors.name = "Name is required (min 2 chars).";
  if (input.address.trim().length < 5) errors.address = "Address is required (min 5 chars).";
  const phone = input.phone.trim();
  if (phone.length < 10 || phone.length > 20) errors.phone = "Phone must be 10-20 characters.";
  const normalizedPhone = phone.replace(/\s+/g, " ").trim();
  if (!/^[0-9+()\- ]+$/.test(normalizedPhone)) {
    errors.phone = "Phone contains invalid characters.";
  }
  return errors;
}

export function CheckoutForm({
  onSubmit
}: {
  onSubmit: (details: DeliveryDetails) => Promise<void> | void;
}) {
  const [values, setValues] = useState<DeliveryDetails>({
    name: "",
    address: "",
    phone: ""
  });
  const [errors, setErrors] = useState<Partial<Record<keyof DeliveryDetails, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      setSubmitting(true);
      await onSubmit(values);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="checkoutForm" onSubmit={handleSubmit} noValidate>
      <h2>Checkout</h2>

      <label className="field">
        <span>Name</span>
        <input
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name ? <div className="error">{errors.name}</div> : null}
      </label>

      <label className="field">
        <span>Address</span>
        <input
          value={values.address}
          onChange={(e) => setValues((v) => ({ ...v, address: e.target.value }))}
          aria-invalid={Boolean(errors.address)}
        />
        {errors.address ? <div className="error">{errors.address}</div> : null}
      </label>

      <label className="field">
        <span>Phone</span>
        <input
          value={values.phone}
          onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
          aria-invalid={Boolean(errors.phone)}
          inputMode="tel"
        />
        {errors.phone ? <div className="error">{errors.phone}</div> : null}
      </label>

      <button className="primaryBtn" disabled={submitting} type="submit">
        {submitting ? "Placing order..." : "Place Order"}
      </button>
    </form>
  );
}
