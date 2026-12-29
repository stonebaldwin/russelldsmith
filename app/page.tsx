import type { Metadata } from "next";
import Link from "next/link";
import { categoryLabel, getAllPosts, getPostsByCategory } from "@/lib/content";
import { getFeaturedGuides } from "@/lib/featured";
import { CALCULATORS, CALCULATORS_ROOT, calculatorPath } from "@/lib/calculators";
import { weekdayName } from "@/lib/ask-russell";
import { HOME_TESTIMONIAL } from "@/lib/reviews";
import { upcomingEvents } from "@/lib/events";
import { firstTable } from "@/lib/first-table";
import { CONTACT } from "@/lib/site";
import { websiteJsonLd, localBusinessJsonLd } from "@/lib/seo";
import { HomeHero } from "@/components/HomeHero";
import { ProgramFigures } from "@/components/ProgramFigures";
import { NextSessionText } from "@/components/AskRussell";
import { EventTeaser } from "@/components/EventCard";
import { ArticleRow } from "@/components/ArticleRow";
import { ReviewDate } from "@/components/PostMeta";
import { SectionHead } from "@/components/SectionHead";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const TASKS = [
  {
    label: "Buying a first home",
    note: "What to save, what to fix, what order to do it in",
    href: "/blog/category/1st-time-buyers/",
  },
  { label: "Using a VA loan", note: "Entitlement, funding fee, appraisal issues", href: "/va-loans/" },
  {
    label: "Buying in the country",
    note: "USDA eligibility, acreage, manufactured homes",
    href: "/usda-loans/",
  },
  { label: "Building on your own land", note: "Construction loans, lots and draws", href: "/construction-perm/" },
  {
    label: "Refinancing or taking cash out",
    note: "When it pays for itself and when it doesn’t",
    href: calculatorPath("refinance"),
  },
  {
    label: "Helping a client",
    note: "For Realtors, builders and CPAs",
    href: "/blog/category/real-estate-professionals/",
  },
];

const TOPICS = [
  "va-loans",
  "usda",
  "fha",
  "1st-time-buyers",
  "constuction-to-perm",
  "condos",
  "pmi",
  "jumbo",
];

export default function Home() {
  const [lead, ...others] = getFeaturedGuides();
  const archiveCount = getAllPosts().length;
  const events = upcomingEvents().slice(0, 2);
  const excerpt = firstTable(lead.post.body);

  return (
    <div className="wrap stack pb-16 lg:pb-28">
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={localBusinessJsonLd()} />
      <HomeHero />
      <ProgramFigures />

      {/* Only when an event is ahead (lib/events.ts). */}
      {events.length > 0 ? (
        <section aria-labelledby="events-h">
          <SectionHead id="events-h" title="Coming up in person" />
          <ul className="rows">
            {events.map((ev) => (
              <EventTeaser key={ev.slug} event={ev} />
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="tasks-h">
        <SectionHead id="tasks-h" title="What are you working on?" sub="Start with the page written for it" />
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:gap-6">
          {TASKS.map((t) => (
            <li key={t.href} className="flex">
              <Link href={t.href} className="cell w-full justify-between gap-2 rounded-sm">
                <h3 className="h-sub">{t.label}</h3>
                <p className="text-ink-dim">{t.note}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="calculators-h">
        <SectionHead
          id="calculators-h"
          title="Which number do you need?"
          sub="Seven calculators, nothing to sign up for"
          action={
            <Link href={`${CALCULATORS_ROOT}/`} className="btn btn-key">
              All calculators
            </Link>
          }
        />
        <ul className="rows">
          {CALCULATORS.map((c) => (
            <li key={c.slug}>
              <Link href={calculatorPath(c.slug)} className="row grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-4">
                <h3 className="h-sub sm:col-span-3">{c.answers}</h3>
                <p className="text-ink-dim max-sm:text-right">{c.nav}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ask-h">
        <SectionHead
          id="ask-h"
          title="Ask Russell"
          sub={`A free hour on Microsoft Teams, live every ${weekdayName()}`}
        />
        <div className="mt-6 grid gap-4 lg:grid-cols-2 lg:gap-6">
          <div className="on-dark cell rounded-sm lg:min-h-80">
            <p className="text-ink-dim">Next session</p>
            <h3 className="h-section mt-1 text-wrap">
              <NextSessionText />
            </h3>
            <div className="mt-auto pt-12">
              <p className="max-w-[28rem] text-ink-dim">
                For Realtors, bankers, investors and CPAs. Bring the scenario that is holding up a
                deal and work it through on the call.
              </p>
              <Link href="/ask-russell/" className="cell-link btn btn-invert mt-6">
                See how to join
              </Link>
            </div>
          </div>
          <div className="cell rounded-sm lg:min-h-80">
            <p className="text-ink-dim">Buying for yourself?</p>
            <h3 className="h-section mt-1">
              <a href={CONTACT.phoneHref} className="relative z-10 hover:underline hover:decoration-1 hover:underline-offset-4">
                {CONTACT.phone}
              </a>
            </h3>
            <div className="mt-auto pt-12">
              <p className="max-w-[28rem] text-ink-dim">
                Call, or write down the property and the plan and send it to Russell.
              </p>
              <Link href="/contact/" className="cell-link btn btn-key mt-6">
                Contact Russell
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="guides-h">
        <SectionHead
          id="guides-h"
          title="Guides to start with"
          sub="Older articles say so at the top"
          action={
            <Link href="/blog/" className="btn btn-key">
              All {archiveCount} guides
            </Link>
          }
        />

        <article className="mt-6">
          <Link
            href={lead.post.url}
            className="cell overflow-hidden rounded-sm p-0! lg:grid lg:grid-cols-2"
          >
            <div className="flex flex-col p-6">
              <h3 className="h-section">{lead.post.title}</h3>
              <p className="mt-3 max-w-[32rem] text-ink-dim">{lead.blurb}</p>
              <ReviewDate post={lead.post} className="mt-auto pt-10" />
            </div>
            {excerpt ? (
              // Real figures from the guide's first table, keeping only columns that fit unclipped.
              (() => {
                const cols =
                  excerpt.head.length >= 5
                    ? [0, 1, excerpt.head.length - 2]
                    : excerpt.head.map((_, i) => i);
                return (
                  <div
                    aria-hidden="true"
                    className="border-t border-line p-6 lg:border-t-0 lg:border-l"
                  >
                    {excerpt.caption ? <p className="h-sub">{excerpt.caption}</p> : null}
                    <table className="mt-3 w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-ink text-sm text-ink-dim">
                          {cols.map((col, idx) => (
                            <th
                              key={excerpt.head[col]}
                              className={`pb-2 font-normal ${idx ? "pl-4 text-right whitespace-nowrap" : "pr-2"}`}
                            >
                              {excerpt.head[col]}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {excerpt.rows.map((row) => (
                          <tr key={row[0]} className="border-b border-line last:border-b-0">
                            {cols.map((col, idx) => (
                              <td
                                key={`${row[0]}-${col}`}
                                className={`py-2.5 align-baseline ${idx ? "num pl-4 text-right whitespace-nowrap" : "pr-2"}`}
                              >
                                {row[col]}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })()
            ) : null}
          </Link>
        </article>

        <ul className="rows mt-2">
          {others.map(({ post, blurb }) => (
            <ArticleRow key={post.slug} post={post} blurb={blurb} />
          ))}
        </ul>

        <h3 className="h-sub mt-10">By topic</h3>
        <ul className="mt-2 grid border-t border-line sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
          {TOPICS.map((slug) => (
            <li key={slug} className="border-b border-line">
              <Link
                href={`/blog/category/${slug}/`}
                className="row grid-cols-[minmax(0,1fr)_auto] sm:before:-inset-x-2!"
              >
                <span>{categoryLabel(slug)}</span>
                <span className="num text-ink-dim">{getPostsByCategory(slug).length}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="about-h">
        <SectionHead
          id="about-h"
          title="About Russell"
          action={
            <Link href="/about/" className="btn btn-key">
              More about Russell
            </Link>
          }
        />
        <div className="cols mt-6 gap-y-10!">
          <div className="flex flex-col lg:col-span-2">
            <p className="h-section max-w-[36rem]">
              Russell lives in Whiteville, North Carolina.{" "}
              <span className="dim">
                Known for the loans that don&rsquo;t fit a standard box: unusual properties, large
                acreage and farmland.
              </span>
            </p>
            <figure className="max-w-[35rem] max-lg:mt-10 lg:mt-auto">
              <blockquote>&ldquo;{HOME_TESTIMONIAL.body}&rdquo;</blockquote>
              <figcaption className="mt-3 text-sm text-ink-dim">{HOME_TESTIMONIAL.author}</figcaption>
            </figure>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized local photo */}
          <img
            src="/media/site/russell-smith-office-480.webp"
            srcSet="/media/site/russell-smith-office-480.webp 480w, /media/site/russell-smith-office-840.webp 840w"
            sizes="(min-width: 1024px) 604px, 100vw"
            width={840}
            height={1120}
            loading="lazy"
            alt="Russell Smith leaning forward on a sofa, chin on his hand"
            className="aspect-[4/3] w-full rounded-sm object-cover object-[50%_42%] lg:col-span-2 lg:aspect-[6/5]"
          />
        </div>
      </section>
    </div>
  );
}
