import Link from "next/link";
import { cn } from "@/lib/cn";
import { Arrow } from "./Arrow";

export interface IndexItem {
  href: string;
  title: string;
  note?: string;
  /** a date or other small fact at the foot of the tile */
  meta?: React.ReactNode;
}

/** One tile that is one link: title and arrow at the top, a quiet line at the foot. */
export function IndexTile({ item, className }: { item: IndexItem; className?: string }) {
  return (
    <li className={cn("tile", className)}>
      <div className="flex items-start justify-between gap-4">
        <h3 className="h-item">
          <Link href={item.href} className="cell-link">
            {item.title}
          </Link>
        </h3>
        <Arrow className="mt-1 text-ink-dim" />
      </div>
      <div className="mt-2 text-ink-dim sm:mt-auto sm:pt-8">
        {item.note ? <p className="line-clamp-3 sm:max-w-64">{item.note}</p> : null}
        {item.meta}
      </div>
    </li>
  );
}

/**
 * A short index: the title keeps the first column and the links fill the other
 * three, joined by hairlines.
 */
export function IndexGrid({
  id,
  title,
  sub,
  items,
  small = false,
}: {
  id: string;
  title: string;
  sub?: string;
  items: IndexItem[];
  /** for the foot of an article */
  small?: boolean;
}) {
  const size = cn("h-section", small && "is-small");
  return (
    <section aria-labelledby={id}>
      <div className="rule" />
      <div className="cols gap-y-0!">
        <div className="border-line pt-6 pb-8 lg:border-b lg:pr-6">
          <h2 id={id} className={size}>
            {title}
          </h2>
          {sub ? <p className={cn(size, "text-ink-dim!")}>{sub}</p> : null}
        </div>
        <ul className="tiles tiles-3 is-inset max-lg:border-t max-lg:border-line lg:col-span-3">
          {items.map((item) => (
            <IndexTile key={item.href} item={item} className="sm:min-h-56" />
          ))}
        </ul>
      </div>
    </section>
  );
}
