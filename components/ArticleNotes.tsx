import Link from "next/link";
import type { Post } from "@/lib/content";
import { FIGURES_YEAR } from "@/lib/program-figures";
import { formatDate, formatMonthYear } from "@/lib/format";

/** Opens every pre-2022 post that nobody has reviewed. */
export function ArchiveNotice({ post }: { post: Pick<Post, "date" | "supersededBy"> }) {
  return (
    <aside aria-label="Older article" className="rounded-sm border border-line bg-deck px-6 py-5">
      <p className="text-ink-dim">
        <span className="text-ink">
          This was written in {formatMonthYear(post.date)}, and limits, fees and rules have changed
          since then.
        </span>{" "}
        {post.supersededBy ? (
          <>
            <Link href={post.supersededBy} className="link">
              Read the current version
            </Link>
            .
          </>
        ) : (
          <>
            See the{" "}
            <Link href="/#figures-h" className="link">
              {FIGURES_YEAR} limits and fees
            </Link>
            , or{" "}
            <Link href="/contact/" className="link">
              ask Russell
            </Link>{" "}
            what applies now.
          </>
        )}
      </p>
    </aside>
  );
}

/** The answer in three to five sentences. Reviewed posts only. */
export function KeyTakeaways({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <section
      aria-labelledby="takeaways-h"
      className="rounded-r-sm border border-l-2 border-line border-l-brand bg-deck px-6 py-4"
    >
      <h2 id="takeaways-h" className="h-sub">
        Key takeaways
      </h2>
      <ul className="mt-1 divide-y divide-line">
        {items.map((t) => (
          <li key={t} className="py-2.5 text-base text-pretty last:pb-0">
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Where the numbers and rules came from. */
export function Sources({ items }: { items: Post["sources"] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="sources-h">
      <h2 id="sources-h" className="h-sub">
        Sources
      </h2>
      <ul className="rows mt-3 border-t border-line text-sm">
        {items.map((s) => (
          <li key={s.url} className="py-3 last:border-b-0">
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="link">
              {s.label}
            </a>
            {s.checked ? <span className="block text-ink-dim">Checked {formatDate(s.checked)}</span> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
