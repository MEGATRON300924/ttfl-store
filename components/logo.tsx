import Link from "next/link";
import Image from "next/image";

/** The existing TTFL Store cart mark, trimmed so it reads at header size. */
export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const onDark = variant === "light";
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="TTFL Store home">
      <Image src={onDark ? "/logo-mark-white.png" : "/logo-mark.png"} alt="" width={44} height={36} priority className={`h-8 w-auto sm:h-9 ${onDark ? "" : "dark:invert"}`} />
      <span className={`font-display text-[17px] font-extrabold leading-none tracking-tight sm:text-xl ${onDark ? "text-white" : "text-graphite-900 dark:text-white"}`}>TTFL Store</span>
    </Link>
  );
}
