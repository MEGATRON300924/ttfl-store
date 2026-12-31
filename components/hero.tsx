import Link from "next/link";
import { BadgeCheck, Store } from "lucide-react";
import { api } from "@/lib/api-client";

type HeroStore = { id: string; name: string; slug: string; customUrl?: string | null; logoUrl?: string | null };

// The avatar, speech pill and round yellow badge of a TikTok repost, used for verified stores.
function StoreBubble({ store }: { store: HeroStore | null }) {
  const body = (
    <>
      <span className="relative shrink-0">
        {store?.logoUrl
          ? <img src={store.logoUrl} alt="" className="h-14 w-14 rounded-full border border-graphite-200 bg-white object-cover" />
          : <span className="grid h-14 w-14 place-items-center rounded-full bg-graphite-900 text-lg font-extrabold text-white dark:bg-graphite-700">{store ? store.name.charAt(0).toUpperCase() : <Store className="h-6 w-6" aria-hidden="true" />}</span>}
        <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-danfo text-ink dark:border-graphite-900"><BadgeCheck className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" /></span>
      </span>
      {store
        ? <span className="min-w-0 rounded-full rounded-bl-md bg-cloud-100 px-4 py-2 text-sm text-graphite-600 dark:bg-graphite-800 dark:text-graphite-300"><span className="block truncate font-bold text-graphite-900 dark:text-white">{store.name}</span><span className="block text-xs">verified store</span></span>
        : <span aria-hidden="true" className="h-12 w-40 rounded-full rounded-bl-md bg-cloud-100 dark:bg-graphite-800" />}
    </>
  );
  return store
    ? <Link href={`/store/${store.customUrl || store.slug}`} className="flex items-center gap-3 hover:opacity-80">{body}</Link>
    : <div className="flex items-center gap-3">{body}</div>;
}

export async function Hero() {
  let verifiedStoreCount = 0;
  let stores: HeroStore[] = [];
  try {
    const response = await api.get<{ stores?: HeroStore[]; pagination?: { total?: number } }>(
      "/api/store-profile/public/directory?verified=true&limit=3&page=1",
      { cache: "no-store" },
    );
    verifiedStoreCount = Number(response.pagination?.total ?? response.stores?.length ?? 0);
    stores = (response.stores ?? []).slice(0, 3);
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
            <ul className="flex flex-col gap-4">
              {(stores.length ? stores : [null, null, null]).map((store, index) => (
                <li key={store?.id ?? index} className={index === 1 ? "pl-6 sm:pl-10" : ""}><StoreBubble store={store} /></li>
              ))}
            </ul>
            <Link href="/stores" className="mt-5 block rounded-card bg-cloud-100 px-3 py-2.5 text-center text-sm font-bold text-graphite-900 hover:bg-graphite-200 dark:bg-graphite-800 dark:text-white">{storesLabel}</Link>
          </div>
        </div>
        <div className="danfo-stripes" aria-hidden="true" />
      </section>
    </>
  );
}
