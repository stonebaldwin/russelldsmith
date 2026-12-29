import { cn } from "@/lib/cn";

/** Points right for a page on this site, up and out for another site. Moves on hover (globals.css). */
export function Arrow({ out = false, className }: { out?: boolean; className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={cn("arrow", out && "is-out", className)}
    >
      <path
        d={out ? "M4.5 11.5l7-7M5.5 4.5h6v6" : "M2.5 8h10.5M8.75 3.75L13 8l-4.25 4.25"}
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}
