"use client";

import { useEffect, useState } from "react";

export function DeliveryEstimate({ days = 7, orderedAt }: { days?: number; orderedAt?: string }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const timer = window.setInterval(() => setNow(new Date()), 30000); return () => window.clearInterval(timer); }, []);
  const base = orderedAt ? new Date(orderedAt) : now;
  const date = new Date(base.getTime() + days * 86400000);
  return <p className="text-xs leading-snug text-graphite-600">Delivery by <span className="font-semibold text-graphite-900">{date.toLocaleDateString("en-NG", { weekday: "short", day: "numeric", month: "short" })}</span></p>;
}
