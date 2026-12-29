"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { PRIMARY_NAV } from "@/lib/routes";

/** Header links. The page you are on is in full ink; the rest are quiet. */
export function NavLinks() {
  const pathname = usePathname();
  return PRIMARY_NAV.map((item) => {
    const current = pathname === item.href || `${pathname}/` === item.href;
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={current ? "page" : undefined}
        className={cn(
          "inline-flex min-h-11 items-center whitespace-nowrap transition-colors hover:text-ink",
          current ? "text-ink" : "text-ink-dim",
        )}
      >
        {item.label}
      </Link>
    );
  });
}
