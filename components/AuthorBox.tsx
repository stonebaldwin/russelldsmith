import Link from "next/link";
import { AUTHOR, SITE } from "@/lib/site";
import { Arrow } from "./Arrow";

/** Shared by mortgage guides and the article archive. */
export function AuthorBox() {
  return (
    <section aria-labelledby="author-h" className="border-y border-line py-6">
      <div className="flex items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element -- local portrait */}
        <img
          src={AUTHOR.photo}
          alt=""
          width={80}
          height={80}
          loading="lazy"
          className="size-16 rounded-full sm:size-20"
        />
        <div>
          <h2 id="author-h" className="h-item">
            <Link href="/about/" className="inline-flex items-center gap-2 hover:text-link">
              {SITE.wordmark} <Arrow />
            </Link>
          </h2>
          <p className="mt-1 text-sm text-ink-dim">{AUTHOR.role} · NMLS #{AUTHOR.nmls}</p>
          <p className="text-sm text-ink-dim">Whiteville, North Carolina</p>
        </div>
      </div>
      <p className="mt-5 text-sm text-ink-dim">
        This guide is general education. It is not a commitment to lend, or legal or financial
        advice for your situation.
      </p>
    </section>
  );
}
