import Link from "next/link";
import { cn } from "@/lib/cn";
import { SITE } from "@/lib/site";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex min-h-11 items-center gap-2 text-lg leading-none font-semibold tracking-[-0.02em] whitespace-nowrap text-ink",
        className,
      )}
    >
      <svg width="34" height="32" viewBox="0 0 34 32" fill="none" aria-hidden="true">
        <path d="M1 16 17 2l16 14v4L17 6 1 20Z" fill="var(--brand)" />
        <path d="M5 20 17 10l12 10v9h-9V18h-6v11H5Z" fill="currentColor" />
      </svg>
      {SITE.wordmark}
      <span className="sr-only">, home</span>
    </Link>
  );
}
