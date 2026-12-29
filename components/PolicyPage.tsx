import Link from "next/link";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format";
import { POLICY_PAGES } from "@/lib/routes";
import { PageHead } from "./PageHead";

/**
 * Terms, privacy and the editorial disclosure: the other two on the left, the text
 * on the right. TODO(compliance): all three need sign-off before public relaunch.
 */
export function PolicyPage({
  path,
  title,
  intro,
  updated,
  children,
}: {
  path: string;
  title: string;
  intro: React.ReactNode;
  /** YYYY-MM-DD. Change it whenever the wording changes. */
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="wrap pb-16 lg:pb-28">
      <PageHead title={title} intro={intro} />
      <div className="cols mt-10 gap-y-12!">
        <div className="lg:order-2 lg:col-span-2 lg:col-start-3">
          <p className="mb-8 text-sm text-ink-dim">
            Last updated <time dateTime={updated}>{formatDate(updated)}</time>
          </p>
          <div className="article-body">{children}</div>
        </div>
        <nav aria-label="Policies" className="lg:sticky lg:top-24 lg:self-start">
          <ul className="border-t border-line lg:border-t-0 lg:border-l">
            {POLICY_PAGES.map((p) => {
              const current = p.href === path;
              return (
                <li key={p.href} className="max-lg:border-b max-lg:border-line">
                  <Link
                    href={p.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center transition-colors lg:min-h-8 lg:pl-4",
                      current
                        ? "font-medium text-ink lg:-ml-px lg:border-l-2 lg:border-brand"
                        : "text-ink-dim hover:text-ink",
                    )}
                  >
                    {p.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
