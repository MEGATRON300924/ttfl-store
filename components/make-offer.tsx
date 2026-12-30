"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";
import { formatNaira } from "@/lib/mock-data";

export function MakeOffer({ productId, slug, variantKey, listPrice, quantity }: { productId: string; slug: string; variantKey?: string; listPrice: number; quantity: number }) {
  const { user } = useAuth();
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [price, setPrice] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<"PENDING" | "DECLINED" | null>(null);

  useEffect(() => {
    let active = true;
    // Offers are optional: if this check fails the product page works as before.
    api.get<{ enabled: boolean }>(`/api/offers/product/${productId}`).then((r) => { if (active) setEnabled(r.enabled); }).catch(() => undefined);
    return () => { active = false; };
  }, [productId]);

  if (!enabled) return null;

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setError(null); setSending(true);
    try {
      const response = await api.post<{ status: "PENDING" | "DECLINED" }>("/api/offers", { productId, price: Number(price), quantity, ...(variantKey ? { variantKey } : {}) });
      setResult(response.status);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not send your offer. Try again.");
    } finally { setSending(false); }
  }

  if (!open) return <button type="button" onClick={() => setOpen(true)} className="btn-secondary w-full py-3.5">Make an offer</button>;

  return <div className="rounded-card border border-graphite-200 p-4">
    {!user ? <p className="text-sm text-graphite-700"><Link href={`/login?next=/products/${slug}`} className="font-semibold underline">Log in</Link> to make an offer.</p>
      : result ? <div role="status" className="text-sm text-graphite-800">
        <p className="font-semibold">{result === "PENDING" ? "Offer sent to the seller" : "The seller won't go that low"}</p>
        <p className="mt-1 text-graphite-600">{result === "PENDING" ? "They have 24 hours to reply. We'll notify you." : "Try a higher price."}</p>
        <div className="mt-3 flex gap-3"><Link href="/offers" className="font-semibold underline">See my offers</Link>{result === "DECLINED" && <button type="button" onClick={() => setResult(null)} className="font-semibold underline">Try another price</button>}</div>
      </div>
      : <form onSubmit={send} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1 text-sm font-medium text-graphite-800">Your price for one item (₦)
          <input type="number" inputMode="decimal" min="1" step="0.01" max={listPrice} required value={price} onChange={(e) => setPrice(e.target.value)} className="rounded-card border border-graphite-300 bg-white px-3 py-2.5 text-base text-graphite-900" />
        </label>
        <p className="text-xs text-graphite-600">Listed at {formatNaira(listPrice)}. Quantity {quantity}{Number(price) > 0 ? `, so ${formatNaira(Number(price) * quantity)} before delivery` : ""}.</p>
        {error && <p role="alert" className="text-sm text-sale-600">{error}</p>}
        <div className="flex gap-2"><button type="submit" disabled={sending} className="btn-primary flex-1">{sending ? "Sending…" : "Send offer"}</button><button type="button" onClick={() => setOpen(false)} className="btn-secondary">Close</button></div>
      </form>}
  </div>;
}
