import Link from "next/link";
import { cn } from "@/lib/cn";
import { SITE } from "@/lib/site";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex min-h-11 items-center text-lg leading-none font-semibold tracking-[-0.02em] whitespace-nowrap text-ink",
        className,
      )}
    >
      {SITE.wordmark}
      <span className="sr-only">, home</span>
    </Link>
  );
}
