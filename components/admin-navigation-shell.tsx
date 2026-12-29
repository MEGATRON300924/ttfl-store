"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  BarChart3,
  BellRing,
  CalendarDays,
  Flame,
  FileText,
  Gift,
  Layers,
  Mail,
  Megaphone,
  Menu,
  Newspaper,
  MessageCircle,
  Package,
  Send,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Ticket,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const GROUPS = [
  { label: "Overview", links: [["/admin", "Overview", BarChart3]] as const },
  { label: "Marketplace", links: [
    ["/admin/vendors", "Vendors", Users],
    ["/admin/store-verification", "Store verification", ShieldCheck],
    ["/admin/products", "Products", Package],
    ["/admin/orders", "Orders & refunds", ShoppingBag],
    ["/admin/categories", "Categories", Layers],
    ["/admin/coupons", "Coupons", Ticket],
    ["/admin/featured", "Featured listings", Megaphone],
    ["/admin/black-friday", "Black Friday Special", Flame],
  ] as const },
  { label: "Growth", links: [
    ["/admin/affiliates", "Affiliates", Users],
    ["/admin/analytics", "Analytics", BarChart3],
    ["/admin/plans", "Vendor plans", Layers],
    ["/admin/payouts", "Payouts", Wallet],
    ["/admin/rewards", "TTFL Rewards", Gift],
    ["/admin/broadcast", "Broadcast center", Send],
  ] as const },
  { label: "Operations", links: [
    ["/admin/events", "Partner events", CalendarDays],
    ["/admin/waitlists", "Coming Soon", BellRing],
    ["/admin/news", "News articles", Newspaper],
    ["/admin/support", "Support", MessageCircle],
    ["/admin/store-reports", "Store reports", FileText],
  ] as const },
  { label: "System", links: [
    ["/admin/settings", "Platform settings", Settings],
    ["/admin/email-settings", "Email configuration", Mail],
    ["/admin/email-logs", "Email logs", Mail],
    ["/admin/error-logs", "Error logs", AlertTriangle],
    ["/admin/audit-logs", "Audit logs", FileText],
  ] as const },
];

export default function AdminNavigationShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Keep the page behind the mobile drawer stationary while its menu scrolls.
  useEffect(() => {
    if (!open) return;

    const html = document.documentElement;
    const body = document.body;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousOverscroll = html.style.overscrollBehavior;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
      html.style.overscrollBehavior = previousOverscroll;
    };
  }, [open]);

  return (
    <div className="min-h-[calc(100vh-80px)] bg-cloud-50">
      {open && <button aria-label="Close admin menu" onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-black/20 lg:hidden" />}
      <div className="flex min-h-[calc(100vh-80px)]">
        <aside className={`fixed left-0 top-20 z-40 flex h-[calc(100vh-5rem)] min-h-0 w-72 flex-col overflow-hidden overscroll-none bg-ink px-4 py-5 transition-transform supports-[height:100dvh]:h-[calc(100dvh-5rem)] lg:sticky lg:top-20 lg:h-[calc(100vh-5rem)] lg:self-start ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
          <div className="mb-5 flex shrink-0 items-center justify-between px-2 lg:hidden">
            <span className="text-sm font-bold text-white">Admin workspace</span>
            <button onClick={() => setOpen(false)} className="rounded-card p-2 text-white hover:bg-white/10" aria-label="Close admin menu"><X className="h-5 w-5" /></button>
          </div>
          <div className="admin-sidebar-scroll min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-y-contain pr-1 touch-pan-y">
            {GROUPS.map((group) => (
              <div key={group.label}>
                <p className="px-2 pb-2 text-xs font-semibold text-graphite-400">{group.label}</p>
                <nav className="space-y-1">
                  {group.links.map(([href, label, Icon]) => {
                    const active = href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
                    return (
                      <Link key={href} href={href} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-card px-3 py-2.5 text-sm font-medium ${active ? "bg-danfo font-bold text-ink" : "text-graphite-300 hover:bg-white/10 hover:text-white"}`}>
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{label}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>
            ))}
          </div>
          <div className="mt-4 shrink-0 border-t border-white/15 pt-4">
            <Link href="/admin/broadcast" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-card px-3 py-2 text-sm font-semibold text-graphite-300 hover:bg-white/10"><Send className="h-4 w-4" /> Broadcast center</Link>
            <Link href="/" className="mt-1 flex items-center gap-2 rounded-card px-3 py-2 text-sm font-semibold text-graphite-300 hover:bg-white/10"><ShoppingBag className="h-4 w-4" /> Back to TTFL Store</Link>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3 border-b border-graphite-200 bg-white px-4 py-3 lg:hidden">
            <button onClick={() => setOpen(true)} className="rounded-card border border-graphite-200 p-2 text-graphite-700" aria-label="Open admin menu"><Menu className="h-5 w-5" /></button>
            <p className="font-bold text-graphite-900">Admin menu</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
