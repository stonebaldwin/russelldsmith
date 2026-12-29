import Link from "next/link";
import type { Post } from "@/lib/content";
import { FIGURES_YEAR } from "@/lib/program-figures";
import { formatDate, formatMonthYear } from "@/lib/format";

/** Opens every pre-2022 post that nobody has reviewed. */
export function ArchiveNotice({ post }: { post: Pick<Post, "date" | "supersededBy"> }) {
  return (
    <aside
      aria-label="Older article"
      className="rounded-sm bg-gold-pale px-5 py-4 text-base text-ink sm:px-6 sm:py-5"
    >
      <p>
        <strong className="font-semibold">Older article.</strong> This was written in{" "}
        {formatMonthYear(post.date)}. Limits, fees and rules have changed since then.{" "}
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
    <section aria-labelledby="takeaways-h" className="rounded-sm bg-accent-light p-5 sm:px-7 sm:py-6">
      <h2 id="takeaways-h" className="h-sub">
        Key takeaways
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-[1.0625rem] leading-[1.55] marker:text-muted">
        {items.map((t) => (
          <li key={t}>{t}</li>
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
      <ul className="mt-3 space-y-2 text-base text-muted">
        {items.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="link">
              {s.label}
            </a>
            {s.checked ? <>. Checked {formatDate(s.checked)}</> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
