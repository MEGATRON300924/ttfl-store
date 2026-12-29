import Link from "next/link";
import { ExternalLink, MessageCircle, Wallet } from "lucide-react";
import { api } from "@/lib/api-client";

const waysToBuy = [
  { icon: Wallet, label: "Pay at checkout", note: "Card or bank transfer through Paystack" },
  { icon: MessageCircle, label: "Chat on WhatsApp", note: "Agree the details with the seller" },
  { icon: ExternalLink, label: "Buy from the seller's link", note: "Finish the order on their own page" },
];

export async function Hero() {
  let verifiedStoreCount = 0;
  try {
    const response = await api.get<{ stores?: unknown[]; pagination?: { total?: number } }>(
      "/api/store-profile/public/directory?verified=true&limit=1&page=1",
      { cache: "no-store" },
    );
    verifiedStoreCount = Number(response.pagination?.total ?? response.stores?.length ?? 0);
  } catch {
    verifiedStoreCount = 0;
  }

  const storesLabel = verifiedStoreCount > 1 ? `Browse ${verifiedStoreCount.toLocaleString()} verified stores` : "Browse verified stores";
  let blackFriday: { campaign: { headline: string; subheadline: string }; isLive: boolean } | null = null;
  try {
    blackFriday = await api.get<{ campaign: { headline: string; subheadline: string }; isLive: boolean }>("/api/settings/black-friday/public");
  } catch {
    blackFriday = null;
  }

  return (
    <>
      {blackFriday?.isLive && (
        <div className="bg-ink text-white">
          <div className="shell flex flex-wrap items-center justify-between gap-2 py-2.5">
            <p className="min-w-0 truncate text-sm font-semibold">{blackFriday.campaign.headline}<span className="ml-2 hidden font-normal text-white/75 sm:inline">{blackFriday.campaign.subheadline}</span></p>
            <Link href="/black-friday" className="shrink-0 rounded-card bg-danfo px-3 py-1.5 text-xs font-bold text-ink">Shop deals</Link>
          </div>
        </div>
      )}
      <section className="bg-danfo text-ink">
        <div className="shell grid gap-7 py-8 sm:py-14 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-12">
          <div>
            <h1 className="max-w-[11ch] text-[44px] font-extrabold leading-[0.95] sm:text-7xl lg:text-[84px]">Buy it from a Nigerian seller.</h1>
            <p className="mt-4 max-w-md text-[15px] font-medium leading-relaxed sm:text-lg">Compare prices across stores, then pay the way that suits you.</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link href="/shop" className="rounded-card bg-ink px-5 py-3 text-sm font-bold text-white hover:bg-black">Start shopping</Link>
              <Link href="/sell" className="rounded-card border-2 border-ink px-5 py-2.5 text-sm font-bold text-ink hover:bg-ink hover:text-white">Sell on TTFL Store</Link>
            </div>
          </div>
          <div className="rounded-card bg-white p-4 dark:bg-graphite-900 sm:p-5">
            <ul className="divide-y divide-graphite-200 dark:divide-graphite-700">
              {waysToBuy.map(({ icon: Icon, label, note }) => (
                <li key={label} className="flex items-center gap-3.5 py-3 first:pt-0">
                  <Icon className="h-6 w-6 shrink-0 text-graphite-900 dark:text-white" strokeWidth={1.6} />
                  <div>
                    <p className="text-sm font-bold text-graphite-900 dark:text-white">{label}</p>
                    <p className="text-[13px] text-graphite-600">{note}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/stores" className="mt-2 block rounded-card bg-cloud-100 px-3 py-2.5 text-center text-sm font-bold text-graphite-900 hover:bg-graphite-200 dark:bg-graphite-800 dark:text-white">{storesLabel}</Link>
          </div>
        </div>
        <div className="danfo-stripes" aria-hidden="true" />
      </section>
    </>
  );
}
