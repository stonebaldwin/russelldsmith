import { cn } from "@/lib/cn";

/**
 * A section title on the family rule: a full-width hairline with an 8px blue
 * tick at its left end. `sub` is the quieter second line, at the same size.
 */
export function SectionHead({
  id,
  title,
  sub,
  action,
  small = false,
  as: Tag = "h2",
  className,
}: {
  id?: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  /** a button or a short note at the right end */
  action?: React.ReactNode;
  /** the smaller section size, for article pages */
  small?: boolean;
  as?: "h2" | "h3";
  className?: string;
}) {
  const size = cn("h-section", small && "is-small");
  return (
    <div className={cn("rule flex flex-wrap items-end justify-between gap-x-6 gap-y-4 pb-6", className)}>
      <div className="max-w-[57.5rem]">
        <Tag id={id} className={size}>
          {title}
        </Tag>
        {sub ? <p className={cn(size, "text-ink-dim!")}>{sub}</p> : null}
      </div>
      {action ? <div className="shrink-0 text-sm text-ink-dim">{action}</div> : null}
    </div>
  );
}
