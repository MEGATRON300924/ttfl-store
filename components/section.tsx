import Link from "next/link";

export function Section({ title, subtitle, href, hrefLabel = "See all", children }: {
  title: string; subtitle?: string; href?: string; hrefLabel?: string; children: React.ReactNode;
}) {
  return (
    <section className="py-7 sm:py-10">
      <div className="shell">
        <div className="mb-4 flex items-end justify-between gap-4 sm:mb-6">
          <div>
            <h2 className="text-[22px] font-extrabold leading-tight text-graphite-900 sm:text-[28px]">{title}</h2>
            {subtitle && <p className="mt-1 text-sm text-graphite-600">{subtitle}</p>}
          </div>
          {href && (
            <Link href={href} className="shrink-0 text-sm font-semibold text-graphite-900 underline decoration-danfo decoration-[3px] underline-offset-4 hover:decoration-graphite-900">
              {hrefLabel}
            </Link>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
