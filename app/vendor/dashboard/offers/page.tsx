"use client";

import { useCallback, useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api-client";
import { formatNaira } from "@/lib/mock-data";
import { hoursLeft, OFFER_STATE_LABELS, type ApiOffer } from "@/lib/offers";

type Setting = { productId: string; name: string; price: number; enabled: boolean; minPrice: number | null };
const message = (err: unknown) => (err instanceof ApiError ? err.message : "That didn't work. Try again.");
const inputClass = "w-36 rounded-card border border-graphite-300 bg-white px-3 py-2 text-sm text-graphite-900";

export default function VendorOffersPage() {
  const [offers, setOffers] = useState<ApiOffer[] | null>(null);
  const [products, setProducts] = useState<Setting[] | null>(null);
  const [counter, setCounter] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadOffers = useCallback(() => api.get<{ offers: ApiOffer[] }>("/api/offers/vendor").then((r) => setOffers(r.offers)).catch((err) => { setOffers([]); setError(message(err)); }), []);
  useEffect(() => {
    void loadOffers();
    api.get<{ products: Setting[] }>("/api/offers/vendor/products").then((r) => setProducts(r.products)).catch((err) => { setProducts([]); setError(message(err)); });
  }, [loadOffers]);

  async function respond(offer: ApiOffer, body: { action: "accept" | "decline" | "counter"; price?: number }) {
    setBusy(offer.id); setError(null);
    try { await api.post(`/api/offers/vendor/${offer.id}/respond`, body); } catch (err) { setError(message(err)); }
    await loadOffers(); setBusy(null);
  }

  return <div className="shell flex max-w-4xl flex-col gap-8 py-8">
    <div><h1 className="text-xl font-bold text-graphite-900">Offers</h1><p className="mt-1 text-sm text-graphite-600">Accepted offers are paid through TTFL Store at exactly the agreed price. Commission applies to that price.</p></div>
    {error && <p role="alert" className="text-sm text-sale-600">{error}</p>}

    <section><h2 className="text-sm font-bold text-graphite-900">From buyers</h2>
      {offers === null ? <p className="mt-3 text-sm text-graphite-600">Loading…</p> : offers.length === 0 ? <p className="mt-3 text-sm text-graphite-600">No offers yet. Turn offers on for a product below.</p>
      : <ul className="mt-3 flex flex-col gap-3">{offers.map((offer) => {
        const buyerPrice = offer.buyerCounterPrice ?? offer.offerPrice;
        return <li key={offer.id} className="rounded-card border border-graphite-200 p-4">
          <div className="flex items-start justify-between gap-3"><p className="text-sm font-semibold text-graphite-900">{offer.productName}{offer.variantLabel ? `, ${offer.variantLabel}` : ""} × {offer.quantity}</p><span className="shrink-0 text-xs font-bold text-graphite-700">{offer.state === "PENDING" ? "Your turn" : offer.state === "COUNTERED" ? "Waiting for buyer" : OFFER_STATE_LABELS[offer.state]}</span></div>
          <p className="mt-1 text-sm text-graphite-600">Listed {formatNaira(offer.listPrice)}. Buyer offers {formatNaira(buyerPrice)} each.{offer.sellerCounterPrice !== null && ` You asked ${formatNaira(offer.sellerCounterPrice)}.`}{offer.agreedPrice !== null && ` Agreed at ${formatNaira(offer.agreedPrice)} each.`}</p>
          {offer.state === "PENDING" && <><p className="mt-1 text-xs text-graphite-500">{hoursLeft(offer.expiresAt)}</p><div className="mt-3 flex flex-wrap items-center gap-2">
            <button disabled={busy === offer.id} onClick={() => respond(offer, { action: "accept" })} className="btn-primary">Accept {formatNaira(buyerPrice)}</button>
            <button disabled={busy === offer.id} onClick={() => respond(offer, { action: "decline" })} className="btn-secondary">Decline</button>
            {offer.sellerCounterPrice === null && <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); void respond(offer, { action: "counter", price: Number(counter[offer.id]) }); }}>
              <input type="number" step="0.01" min="1" required aria-label="Your counter price in naira" placeholder="Your price (₦)" value={counter[offer.id] ?? ""} onChange={(e) => setCounter({ ...counter, [offer.id]: e.target.value })} className={inputClass} />
              <button disabled={busy === offer.id} className="btn-secondary">Counter</button>
            </form>}
          </div></>}
        </li>;
      })}</ul>}
    </section>

    <section><h2 className="text-sm font-bold text-graphite-900">Products open to offers</h2><p className="mt-1 text-sm text-graphite-600">Buyers never see your lowest price. Anything below it is declined automatically.</p>
      {products === null ? <p className="mt-3 text-sm text-graphite-600">Loading…</p> : products.length === 0 ? <p className="mt-3 text-sm text-graphite-600">Offers work on products sold through TTFL Store checkout. You have none yet.</p>
      : <ul className="mt-3 divide-y divide-graphite-200 rounded-card border border-graphite-200">{products.map((product) => <SettingRow key={product.productId} product={product} />)}</ul>}
    </section>
  </div>;
}

function SettingRow({ product }: { product: Setting }) {
  const [enabled, setEnabled] = useState(product.enabled);
  const [minPrice, setMinPrice] = useState(product.minPrice === null ? "" : String(product.minPrice));
  const [status, setStatus] = useState<string | null>(null);
  async function save(e: React.FormEvent) {
    e.preventDefault(); setStatus("Saving…");
    try { await api.put(`/api/offers/vendor/products/${product.productId}`, { enabled, minPrice: Number(minPrice) }); setStatus("Saved"); }
    catch (err) { setStatus(message(err)); }
  }
  return <li className="p-4"><form onSubmit={save} className="flex flex-wrap items-center gap-3">
    <div className="min-w-[12rem] flex-1"><p className="text-sm font-semibold text-graphite-900">{product.name}</p><p className="text-xs text-graphite-600">Listed {formatNaira(product.price)}</p></div>
    <label className="flex items-center gap-2 text-sm text-graphite-800"><input type="checkbox" checked={enabled} onChange={(e) => { setEnabled(e.target.checked); setStatus(null); }} />Accept offers</label>
    <input type="number" step="0.01" min="1" max={product.price} required aria-label={`Lowest price for ${product.name}`} placeholder="Lowest price (₦)" value={minPrice} onChange={(e) => { setMinPrice(e.target.value); setStatus(null); }} className={inputClass} />
    <button className="btn-secondary">Save</button>
    {status && <p role="status" className="w-full text-xs text-graphite-600">{status}</p>}
  </form></li>;
}
