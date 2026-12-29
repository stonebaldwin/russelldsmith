import Link from "next/link";
import { cn } from "@/lib/cn";
import { SITE } from "@/lib/site";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${SITE.name} — home`}
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-7 w-9 shrink-0 items-center justify-center rounded bg-ink font-serif text-xs font-semibold tracking-wider text-white"
      >
        {SITE.shortName}
      </span>
      <span className="font-poppins text-base leading-none font-semibold tracking-[0.02em] whitespace-nowrap text-accent uppercase lg:text-lg">
        Russell D. Smith
      </span>
    </Link>
  );
}
