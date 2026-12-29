import Link from "next/link";
import { cn } from "@/lib/cn";
import { SITE } from "@/lib/site";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "font-serif text-[1.3125rem] leading-none font-bold tracking-[-0.02em] whitespace-nowrap text-accent-deep sm:text-[1.4375rem]",
        className,
      )}
    >
      {SITE.wordmark}
      <span className="sr-only">, home</span>
    </Link>
  );
}
