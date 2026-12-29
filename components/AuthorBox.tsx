import Link from "next/link";
import { AUTHOR } from "@/lib/site";

/**
 * About the author, at the end of every article.
 * TODO(compliance): job title, NMLS #78989 and the disclaimer wording are pending
 * sign-off (lib/site.ts).
 */
export function AuthorBox() {
  return (
    <section aria-labelledby="author-h" className="flex flex-col gap-5 border-y border-line py-8 sm:flex-row sm:gap-7">
      {/* eslint-disable-next-line @next/next/no-img-element -- small static headshot */}
      <img
        src={AUTHOR.photo}
        alt={AUTHOR.name}
        width={112}
        height={112}
        loading="lazy"
        className="h-28 w-28 shrink-0 rounded-sm object-cover"
      />
      <div>
        <h2 id="author-h" className="h-sub">
          About {AUTHOR.name}
        </h2>
        <p className="mt-1 text-base font-medium text-ink">
          {AUTHOR.role}, NMLS #{AUTHOR.nmls}
        </p>
        <p className="mt-3 text-base text-ink-soft">
          Russell has worked in mortgages for 32 years and lives in Whiteville, North Carolina. He
          works with buyers in North Carolina, South Carolina and Virginia, and is known for
          financing unusual properties, large acreage and farmland.
        </p>
        <p className="mt-3 text-base">
          <Link href="/about/" className="link">
            More about Russell
          </Link>
        </p>
        <p className="mt-4 text-sm text-muted">
          This guide is general education. It is not a commitment to lend, or legal or financial
          advice for your situation.
        </p>
      </div>
    </section>
  );
}
