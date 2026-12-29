import Link from "next/link";
import { AUTHOR } from "@/lib/site";
import { Arrow } from "./Arrow";

/**
 * About the author, at the end of every article.
 * TODO(compliance): job title, NMLS #78989 and the disclaimer wording are pending
 * sign-off (lib/site.ts).
 */
export function AuthorBox() {
  return (
    <section
      aria-labelledby="author-h"
      className="overflow-hidden rounded-sm border border-line-strong sm:grid sm:grid-cols-[13rem_minmax(0,1fr)]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- small static headshot */}
      <img
        src="/media/site/russell-smith-studio-card.webp"
        alt={AUTHOR.name}
        width={480}
        height={762}
        loading="lazy"
        className="h-64 w-full bg-[#0a0a0a] object-contain object-bottom sm:h-full sm:object-cover"
      />
      <div className="p-6">
        <h2 id="author-h" className="h-item">
          About {AUTHOR.name}
        </h2>
        <p className="mt-1 text-sm text-ink-dim">
          {AUTHOR.role}, NMLS #{AUTHOR.nmls}
        </p>
        <p className="mt-4">
          Russell has worked in mortgages for 32 years and lives in Whiteville, North Carolina. He
          works with buyers in North Carolina, South Carolina and Virginia, and is known for
          financing unusual properties, large acreage and farmland.
        </p>
        <Link
          href="/about/"
          className="mt-3 inline-flex items-center gap-2 py-1 font-medium hover:text-link"
        >
          More about Russell
          <Arrow />
        </Link>
        <p className="mt-4 border-t border-line pt-4 text-sm text-ink-dim">
          This guide is general education. It is not a commitment to lend, or legal or financial
          advice for your situation.
        </p>
      </div>
    </section>
  );
}
