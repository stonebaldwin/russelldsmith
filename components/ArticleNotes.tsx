import Link from "next/link";
import type { Post } from "@/lib/content";
import { FIGURES_YEAR } from "@/lib/program-figures";
import { formatDate, formatMonthYear } from "@/lib/format";
import { Arrow } from "./Arrow";

/** Opens every pre-2022 post that nobody has reviewed. */
export function ArchiveNotice({ post }: { post: Pick<Post, "date" | "supersededBy"> }) {
  return (
    <aside aria-label="Older article" className="rounded-sm border border-line-strong px-5 py-5 sm:px-6">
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
    <section aria-labelledby="takeaways-h" className="rounded-sm border border-line-strong">
      <h2 id="takeaways-h" className="h-item border-b border-line px-5 py-4 sm:px-6">
        Key takeaways
      </h2>
      <ul className="divide-y divide-line px-5 sm:px-6">
        {items.map((t) => (
          <li
            key={t}
            className="relative py-4 pl-6 text-pretty before:absolute before:top-[1.6875rem] before:left-0 before:h-0.5 before:w-2 before:bg-brand"
          >
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Where the numbers and rules came from. Each row opens the source. */
export function Sources({ items }: { items: Post["sources"] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="sources-h">
      <h2 id="sources-h" className="h-item scroll-mt-24 border-b border-ink pb-3">
        Sources
      </h2>
      <ul className="rows">
        {items.map((s) => (
          <li key={s.url}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="row grid-cols-[minmax(0,1fr)_auto]"
            >
              <span className="font-medium text-pretty">
                {s.label}
                <span className="mt-1 block text-sm font-normal text-ink-dim">
                  {new URL(s.url).hostname.replace(/^www\./, "")}
                  {s.checked ? `, checked ${formatDate(s.checked)}` : null}
                </span>
              </span>
              <Arrow out className="mt-1 text-ink-dim" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
