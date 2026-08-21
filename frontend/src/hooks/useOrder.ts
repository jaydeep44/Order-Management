import { useEffect, useRef, useState } from "react";
import { api } from "../api/client";
import type { Order, OrderStatus } from "../types";

export function useOrder(orderId: string | undefined) {
  const [order, setOrder] = useState<Order | null>(null);
  const [status, setStatus] = useState<OrderStatus | null>(null);
  const [loading, setLoading] = useState(Boolean(orderId));
  const [error, setError] = useState<string | null>(null);
  const eventSourceRef = useRef<EventSource | null>(null);

  useEffect(() => {
    if (!orderId) return;

    let mounted = true;
    const controller = new AbortController();

    (async () => {
      try {
        setLoading(true);
        setError(null);
        const o = await api.getOrder(orderId, controller.signal);
        if (!mounted) return;
        setOrder(o);
        setStatus(o.status);
      } catch (e: unknown) {
        if (!mounted || controller.signal.aborted) return;
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        if (mounted && !controller.signal.aborted) {
          setLoading(false);
        }
      }
    })();

    const es = new EventSource(api.statusStreamUrl(orderId));
    eventSourceRef.current = es;
    es.addEventListener("status", (event: MessageEvent) => {
      try {
        const data = JSON.parse(String(event.data)) as { status: OrderStatus };
        setStatus(data.status);
      } catch {
        // Ignore malformed events.
      }
    });

    return () => {
      mounted = false;
      controller.abort();
      es.close();
      eventSourceRef.current = null;
    };
  }, [orderId]);

  return {
    order,
    status: status ?? order?.status ?? null,
    loading,
    error
  };
}
