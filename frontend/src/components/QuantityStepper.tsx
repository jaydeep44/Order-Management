import React from "react";

export function QuantityStepper({
  value,
  onChange
}: {
  value: number;
  onChange: (next: number) => void;
}) {
  if (value <= 0) {
    return (
      <button
        type="button"
        className="addBtn"
        onClick={() => onChange(1)}
        aria-label="Add to cart"
      >
        + Add
      </button>
    );
  }

  return (
    <div className="qtyStepper" aria-label="quantity">
      <button
        type="button"
        onClick={() => onChange(Math.max(0, value - 1))}
        aria-label="decrease quantity"
      >
        −
      </button>
      <div className="qtyValue" aria-live="polite">
        {value}
      </div>
      <button type="button" onClick={() => onChange(value + 1)} aria-label="increase quantity">
        +
      </button>
    </div>
  );
}
