import Link from "next/link";
import * as Icons from "lucide-react";
import type { Category } from "@/lib/mock-data";

export function CategoryGrid({
  categories,
}: {
  categories: Category[];
}) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-3 lg:grid-cols-9">
      {categories.map((category) => {
        const Icon = (Icons as any)[category.icon] ?? Icons.Package;
        return (
          <Link
            key={category.id}
            href={`/shop?category=${encodeURIComponent(category.slug)}`}
            className="group flex min-h-24 flex-col justify-between gap-3 rounded-card bg-cloud-100 p-2.5 transition-colors hover:bg-danfo dark:bg-graphite-800 sm:p-3"
          >
            <Icon className="h-6 w-6 text-graphite-900 group-hover:text-ink dark:text-white" strokeWidth={1.6} />
            <span className="text-[11.5px] font-semibold leading-tight text-graphite-800 group-hover:text-ink sm:text-[13px]">{category.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
