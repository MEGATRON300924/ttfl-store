"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingCart, User, Menu, X, MapPin, Store, Gift, Wrench } from "lucide-react";
import { NotificationsBell } from "@/components/notifications-bell";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { SearchAutocomplete } from "@/components/search-autocomplete";
import { categories } from "@/lib/mock-data";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const { user, wishlistIds } = useAuth();
  const accountHref = !user ? "/login" : user.role === "ADMIN" ? "/admin" : "/account";
  const isVendor = user?.role === "VENDOR";

  return (
    <header className="sticky top-0 z-40 border-b border-graphite-200 bg-white dark:border-graphite-700 dark:bg-graphite-950">
      <div className="hidden bg-danfo font-medium text-ink md:block">
        <div className="shell flex h-9 items-center justify-between text-[13px]">
          <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /><span>Deliver to Nigeria</span></div>
          <nav className="flex items-center gap-5">
            <Link href="/services" className="flex items-center gap-1.5 hover:underline"><Wrench className="h-3.5 w-3.5" />Services</Link>
            <Link href="/sell" className="hover:underline">Sell on TTFL Store</Link>
            <Link href="https://cars.ttflstore.name.ng" className="hover:underline">Sell Cars on TTFL Store</Link>
            <Link href="/support" className="hover:underline">Support</Link>
            <Link href="/vendor/login" className="hover:underline">Vendor login</Link>
          </nav>
        </div>
      </div>

      <div className="shell flex h-14 items-center gap-2 sm:h-16 sm:gap-4">
        <button className="grid h-9 w-9 shrink-0 place-items-center rounded-card text-graphite-700 dark:text-graphite-200 md:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>

        <Logo />

        <div className="hidden flex-1 items-center md:flex"><SearchAutocomplete /></div>

        <div className="ml-auto flex min-w-0 shrink-0 items-center gap-0.5 sm:gap-1 md:ml-0">
          <div className="hidden md:block"><ThemeToggle /></div>

          <Link href="/rewards" className="hidden h-9 items-center gap-1.5 rounded-card px-2.5 text-ember-600 hover:bg-ember-50 sm:flex" aria-label="TTFL Rewards">
            <span className="rewards-icon-wrap"><Gift className="rewards-icon h-5 w-5" /></span><span className="hidden text-sm font-semibold lg:inline">Rewards</span>
          </Link>

          <Link href="/wishlist" className="hidden h-9 w-9 place-items-center rounded-card text-graphite-700 hover:bg-cloud-100 dark:text-graphite-200 dark:hover:bg-graphite-800 sm:grid" aria-label={`Wishlist${wishlistIds.size ? ` (${wishlistIds.size})` : ""}`}><Heart className="h-5 w-5" /></Link>

          <NotificationsBell />

          {isVendor && (
            <Link href="/vendor/dashboard" className="flex h-9 shrink-0 items-center gap-1 rounded-card px-1.5 text-ember-600 hover:bg-ember-100 sm:gap-1.5 sm:px-2.5" aria-label="Vendor dashboard">
              <Store className="h-5 w-5" /><span className="hidden text-sm font-semibold sm:inline">Vendor</span>
            </Link>
          )}

          <Link href={accountHref} className="grid h-9 w-9 shrink-0 place-items-center rounded-card text-graphite-700 hover:bg-cloud-100 dark:text-graphite-200 dark:hover:bg-graphite-800" aria-label="Profile">
            <User className="h-5 w-5" />
          </Link>

          <Link href="/cart" className="relative grid h-9 w-9 shrink-0 place-items-center rounded-card text-graphite-700 hover:bg-cloud-100 dark:text-graphite-200 dark:hover:bg-graphite-800 sm:flex sm:h-9 sm:w-auto sm:items-center sm:gap-1.5 sm:px-2.5" aria-label="Cart">
            <ShoppingCart className="h-5 w-5" /><span className="hidden text-sm font-medium sm:inline">Cart</span>
            {totalItems > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-danfo px-1 text-[10px] font-bold text-ink">{totalItems}</span>}
          </Link>
        </div>
      </div>

      <div className="shell pb-2.5 sm:pb-3 md:hidden"><SearchAutocomplete mobile /></div>

      <nav aria-label="Categories" className="flex gap-2 overflow-x-auto px-4 pb-2.5 md:hidden">
        {categories.map((c) => <Link key={c.id} href={`/categories/${c.slug}`} className="shrink-0 rounded-card bg-cloud-100 px-3 py-1.5 text-[13px] font-medium text-graphite-800 dark:bg-graphite-800 dark:text-graphite-200">{c.name}</Link>)}
      </nav>

      <nav aria-label="Categories" className="hidden border-t border-graphite-200 dark:border-graphite-800 md:block">
        <div className="shell flex h-11 items-center gap-6 overflow-x-auto text-[13px] font-medium text-graphite-700 dark:text-graphite-300">
          {categories.map((c) => <Link key={c.id} href={`/categories/${c.slug}`} className="shrink-0 hover:text-ember-600">{c.name}</Link>)}
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button className="absolute inset-0 bg-graphite-950/50" aria-label="Close menu" onClick={() => setMenuOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[82%] max-w-xs flex-col bg-white p-5 dark:bg-graphite-950">
            <div className="mb-6 flex items-center justify-between">
              <Logo />
              <button onClick={() => setMenuOpen(false)} aria-label="Close menu"><X className="h-5 w-5 text-graphite-700 dark:text-graphite-200" /></button>
            </div>
            <div className="flex flex-col gap-1 text-[15px] font-medium text-graphite-900 dark:text-graphite-100">
              {categories.map((c) => <Link key={c.id} href={`/categories/${c.slug}`} className="rounded-card px-2 py-2.5 hover:bg-cloud-100 dark:hover:bg-graphite-800" onClick={() => setMenuOpen(false)}>{c.name}</Link>)}
            </div>
            <div className="mt-auto flex flex-col gap-1 border-t border-graphite-200 pt-4 text-sm text-graphite-700 dark:border-graphite-700 dark:text-graphite-300">
              <Link href="/rewards" className="rewards-action flex items-center gap-2 py-2 font-semibold text-ember-600" onClick={() => setMenuOpen(false)}><Gift className="h-4 w-4" />TTFL Rewards</Link>
              <Link href={accountHref} className="py-2 font-semibold text-ember-600" onClick={() => setMenuOpen(false)}>My account</Link>
              {isVendor && <Link href="/vendor/dashboard" className="flex items-center gap-2 py-2 font-semibold text-ember-600" onClick={() => setMenuOpen(false)}><Store className="h-4 w-4" />Vendor dashboard</Link>}
              <Link href="/sell" className="py-2" onClick={() => setMenuOpen(false)}>Sell on TTFL Store</Link>
              <Link href="https://cars.ttflstore.name.ng" className="py-2" onClick={() => setMenuOpen(false)}>Sell Cars on TTFL Store</Link>
              <Link href="/vendor/login" className="py-2" onClick={() => setMenuOpen(false)}>Vendor login</Link>
              <Link href="/support" className="py-2" onClick={() => setMenuOpen(false)}>Support</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}