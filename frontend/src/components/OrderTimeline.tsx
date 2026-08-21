import React from "react";
import type { OrderStatus } from "../types";

const steps: OrderStatus[] = ["Order Received", "Preparing", "Out for Delivery", "Delivered"];

export function OrderTimeline({ current }: { current: OrderStatus }) {
  const currentIndex = steps.indexOf(current);
  return (
    <div className="timeline" aria-label="order timeline">
      {steps.map((s, idx) => {
        const done = idx <= currentIndex;
        return (
          <div key={s} className={`timelineStep ${done ? "timelineStepDone" : ""}`}>
            <div className="timelineDot" aria-hidden="true" />
            <div className="timelineLabel">{s}</div>
          </div>
        );
      })}
    </div>
  );
}
