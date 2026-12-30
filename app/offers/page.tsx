"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";
import { formatNaira } from "@/lib/mock-data";
import { hoursLeft, OFFER_STATE_LABELS, type ApiOffer } from "@/lib/offers";

export default function MyOffersPage() {
  const { user, loading } = useAuth();
  const [offers, setOffers] = useState<ApiOffer[] | null>(null);
  const [counter, setCounter] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => api.get<{ offers: ApiOffer[] }>("/api/offers/mine").then((r) => setOffers(r.offers)).catch((err) => { setOffers([]); setError(err instanceof ApiError ? err.message : "Could not load your offers."); }), []);
  useEffect(() => { if (user) void load(); }, [user, load]);

  async function act(offer: ApiOffer, path: string, body?: unknown) {
    setBusy(offer.id); setError(null);
    try { await api.post(`/api/offers/${offer.id}/${path}`, body); }
    catch (err) { setError(err instanceof ApiError ? err.message : "That didn't work. Try again."); }
    await load(); setBusy(null);
  }

  if (!loading && !user) return <div className="shell py-16 text-center"><h1 className="text-lg font-bold text-graphite-900">Log in to see your offers</h1><Link href="/login?next=/offers" className="btn-primary mt-4 inline-block">Log in</Link></div>;

  return <div className="shell max-w-3xl py-8">
    <h1 className="text-xl font-bold text-graphite-900">My offers</h1>
    {error && <p role="alert" className="mt-3 text-sm text-sale-600">{error}</p>}
    {offers === null ? <p className="mt-6 text-sm text-graphite-600">Loading…</p>
      : offers.length === 0 ? <p className="mt-6 text-sm text-graphite-600">No offers yet. Open a product that accepts offers and tap &ldquo;Make an offer&rdquo;.</p>
      : <ul className="mt-6 flex flex-col gap-3">{offers.map((offer) => <li key={offer.id} className="rounded-card border border-graphite-200 p-4">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/products/${offer.productSlug}`} className="text-sm font-semibold text-graphite-900 hover:underline">{offer.productName}{offer.variantLabel ? `, ${offer.variantLabel}` : ""} × {offer.quantity}</Link>
          <span className="shrink-0 text-xs font-bold text-graphite-700">{OFFER_STATE_LABELS[offer.state]}</span>
        </div>
        <p className="mt-1 text-sm text-graphite-600">Listed {formatNaira(offer.listPrice)}. You offered {formatNaira(offer.buyerCounterPrice ?? offer.offerPrice)} each.
          {offer.state === "COUNTERED" && offer.sellerCounterPrice !== null && ` Seller asks ${formatNaira(offer.sellerCounterPrice)}.`}
          {offer.agreedPrice !== null && ` Agreed at ${formatNaira(offer.agreedPrice)} each.`}</p>
        {["PENDING", "COUNTERED", "ACCEPTED"].includes(offer.state) && <p className="mt-1 text-xs text-graphite-500">{hoursLeft(offer.expiresAt)}</p>}
        {offer.state === "COUNTERED" && offer.sellerCounterPrice !== null && <div className="mt-3 flex flex-wrap items-center gap-2">
          <button disabled={busy === offer.id} onClick={() => act(offer, "respond", { action: "accept" })} className="btn-primary">Accept {formatNaira(offer.sellerCounterPrice)}</button>
          <button disabled={busy === offer.id} onClick={() => act(offer, "respond", { action: "decline" })} className="btn-secondary">Decline</button>
          {offer.buyerCounterPrice === null && <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); void act(offer, "respond", { action: "counter", price: Number(counter[offer.id]) }); }}>
            <input type="number" step="0.01" min="1" required aria-label="Your counter price in naira" placeholder="Your price (₦)" value={counter[offer.id] ?? ""} onChange={(e) => setCounter({ ...counter, [offer.id]: e.target.value })} className="w-36 rounded-card border border-graphite-300 bg-white px-3 text-sm text-graphite-900" />
            <button disabled={busy === offer.id} className="btn-secondary">Counter</button>
          </form>}
        </div>}
        {(offer.state === "ACCEPTED" || offer.state === "PAYMENT_STARTED") && offer.agreedPrice !== null && <Link href={`/checkout?offer=${offer.id}`} className="btn-primary mt-3 inline-block">Pay {formatNaira(offer.agreedPrice * offer.quantity)} + delivery</Link>}
        {offer.state === "PENDING" && <button disabled={busy === offer.id} onClick={() => act(offer, "cancel")} className="mt-3 text-sm font-semibold text-graphite-600 underline">Withdraw offer</button>}
      </li>)}</ul>}
  </div>;
}
