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
      {/* On phones the photo comes in until his shoulders reach both edges. */}
      <div className="relative h-64 overflow-clip sm:h-full">
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized local photo */}
        <img
          src="/media/site/russell-smith-portrait-bw-720.webp"
          srcSet="/media/site/russell-smith-portrait-bw-720.webp 720w, /media/site/russell-smith-portrait-bw-1200.webp 1200w"
          sizes="430px"
          alt={AUTHOR.name}
          width={1985}
          height={1650}
          loading="lazy"
          className="absolute inset-x-0 -top-[6%] h-[125%] w-full object-cover object-[74%_12%] sm:top-0 sm:h-full"
        />
      </div>
      <div className="p-6">
        <h2 id="author-h" className="h-item">
          About {AUTHOR.name}
        </h2>
        <p className="mt-1 text-sm text-ink-dim">
          {AUTHOR.role}, NMLS #{AUTHOR.nmls}
        </p>
        <p className="mt-4">
          Russell has been doing mortgages for 32 years. He lives in Whiteville, North Carolina,
          and works with buyers across the Carolinas and Virginia.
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
