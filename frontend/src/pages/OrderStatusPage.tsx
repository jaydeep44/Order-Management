import React, { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { useOrder } from "../hooks/useOrder";
import { useToast } from "../state/toast";
import { OrderTimeline } from "../components/OrderTimeline";
import { OrderSkeleton } from "../components/Skeleton";
import { AppHeader } from "../components/AppHeader";

export function OrderStatusPage() {
  const { id } = useParams<{ id: string }>();
  const { order, status, loading, error } = useOrder(id);
  const { push } = useToast();
  const lastStatusRef = useRef<string | null>(null);

  useEffect(() => {
    if (!status) return;
    if (lastStatusRef.current === status) return;
    if (lastStatusRef.current !== null) {
      push(`Status updated: ${status}`, "info");
    }
    lastStatusRef.current = status;
  }, [status, push]);

  const current = status ?? "Order Received";

  return (
    <div className="appShell">
      <AppHeader showSearch={false} />
      <main className="page">
        <div className="sectionHead">
          <h1 className="pageTitle">Order Tracking</h1>
          <Link className="textLink" to="/">
            New order
          </Link>
        </div>

        {loading ? <OrderSkeleton /> : null}

        {error ? (
          <div className="stateCard errorState" role="alert">
            <h2>Something went wrong</h2>
            <p>We couldn&apos;t load this order.</p>
          </div>
        ) : null}

        {order ? (
          <div className="timelineCard">
            <OrderTimeline current={current} />
            <div className="orderMeta">
              <div>
                <div className="metaLabel">Order ID</div>
                <div className="metaValue">{order.id}</div>
              </div>
              <div>
                <div className="metaLabel">Delivery</div>
                <div className="metaValue">
                  {order.delivery.name} • {order.delivery.phone}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}
