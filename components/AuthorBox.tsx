import Link from "next/link";
import { AUTHOR } from "@/lib/site";

/**
 * About the author, at the end of every article.
 * TODO(compliance): job title, NMLS #78989 and the disclaimer wording are pending
 * sign-off (lib/site.ts).
 */
export function AuthorBox() {
  return (
    <section aria-labelledby="author-h" className="flex gap-6 border-t border-line pt-6 max-sm:flex-col">
      {/* eslint-disable-next-line @next/next/no-img-element -- small static headshot */}
      <img
        src={AUTHOR.photo}
        alt={AUTHOR.name}
        width={96}
        height={96}
        loading="lazy"
        className="size-24 shrink-0 rounded-sm object-cover"
      />
      <div>
        <h2 id="author-h" className="h-sub">
          About {AUTHOR.name}
        </h2>
        <p className="text-ink-dim">
          {AUTHOR.role}, NMLS #{AUTHOR.nmls}
        </p>
        <p className="mt-3">
          Russell has worked in mortgages for 32 years and lives in Whiteville, North Carolina. He
          works with buyers in North Carolina, South Carolina and Virginia, and is known for
          financing unusual properties, large acreage and farmland.{" "}
          <Link href="/about/" className="link">
            More about Russell
          </Link>
        </p>
        <p className="mt-3 text-sm text-ink-dim">
          This guide is general education. It is not a commitment to lend, or legal or financial
          advice for your situation.
        </p>
      </div>
    </section>
  );
}
