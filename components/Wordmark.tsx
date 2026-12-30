import Link from "next/link";
import { cn } from "@/lib/cn";
import { SITE } from "@/lib/site";

export function Wordmark({ compact, className }: { compact?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${SITE.name}, home`}
      className={cn("inline-flex min-h-11 min-w-11 items-center", className)}
    >
      <picture>
        {compact && <source media="(width < 360px)" srcSet={SITE.mark} />}
        <img
          src={SITE.logo}
          width={1500}
          height={180}
          alt={SITE.name}
          className={compact ? "h-auto w-8 min-[360px]:max-sm:w-[164px] sm:w-[212px]" : "h-auto w-[212px]"}
        />
      </picture>
    </Link>
  );
}
