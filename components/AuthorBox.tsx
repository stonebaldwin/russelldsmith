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
      className="overflow-hidden rounded-sm border border-line-strong sm:grid sm:grid-cols-[14rem_minmax(0,1fr)]"
    >
      {/* Phones get the wide photo, drawn in until his shoulders reach both edges. */}
      <picture className="block h-64 overflow-clip sm:h-full">
        <source media="(min-width: 640px)" srcSet="/media/site/russell-smith-studio-card.webp" />
        <img
          src="/media/site/russell-smith-studio-1024.webp"
          alt={AUTHOR.name}
          width={1024}
          height={700}
          loading="lazy"
          className="-mt-4 h-80 w-full max-w-none object-cover object-[67%_50%] sm:mt-0 sm:h-full sm:object-[50%_18%]"
        />
      </picture>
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
