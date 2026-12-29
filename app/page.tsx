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

const TOPICS = ["va-loans", "usda", "fha", "1st-time-buyers", "constuction-to-perm", "condos"];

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
        <ul className="cells mt-6 sm:grid-cols-2 lg:grid-cols-3">
          {TASKS.map((t) => (
            <li key={t.href} className="flex">
              <Link href={t.href} className="cell w-full justify-between gap-6 lg:min-h-44">
                <h3 className="h-section is-small">{t.label}</h3>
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
            className="cell overflow-hidden rounded-sm p-0! lg:grid lg:grid-cols-[calc(50%-12px)_minmax(0,1fr)] lg:gap-x-6"
          >
            <div className="flex flex-col p-6">
              <h3 className="h-section">{lead.post.title}</h3>
              <p className="mt-3 max-w-[32rem] text-ink-dim">{lead.blurb}</p>
              <ReviewDate post={lead.post} className="mt-auto pt-10" />
            </div>
            {excerpt ? (
              // A look at the page: its own first table, cut off by the edge of the card.
              <div aria-hidden="true" className="h-64 overflow-hidden pl-6 max-lg:-mt-2 lg:h-auto lg:max-h-80 lg:pt-6 lg:pl-0">
                <div className="h-full w-[48rem] overflow-hidden rounded-tl-sm bg-ground pt-4 pl-6">
                  <p className="h-sub">{excerpt.caption}</p>
                  <div
                    className="mt-3 grid"
                    style={{ gridTemplateColumns: `minmax(0,3fr) repeat(${excerpt.head.length - 1}, minmax(0,1fr))` }}
                  >
                    {excerpt.head.map((h) => (
                      <span key={h} className="border-b border-ink pb-2 text-sm text-ink-dim">
                        {h}
                      </span>
                    ))}
                    {excerpt.rows.flatMap((row) =>
                      row.map((c, i) => (
                        <span
                          key={`${row[0]}-${i}`}
                          className={`border-b border-line py-3 ${i ? "num" : "truncate pr-4"}`}
                        >
                          {c}
                        </span>
                      )),
                    )}
                  </div>
                </div>
              </div>
            ) : null}
          </Link>
        </article>

        <ul className="rows mt-2">
          {others.map(({ post, blurb }) => (
            <ArticleRow key={post.slug} post={post} blurb={blurb} />
          ))}
        </ul>

        <h3 className="h-sub mt-10">By topic</h3>
        <ul className="mt-2 grid border-t border-line sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3">
          {TOPICS.map((slug) => (
            <li key={slug} className="border-b border-line">
              <Link href={`/blog/category/${slug}/`} className="row grid-cols-[minmax(0,1fr)_auto] sm:before:inset-x-0!">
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
            <p className="h-section is-small max-w-[36rem]">
              Russell grew up in southeastern North Carolina and lives in Whiteville.{" "}
              <span className="dim">
                He has been in the mortgage business for 32 years, and he is known for the loans that
                don&rsquo;t fit a standard box: unusual properties, large acreage and farmland.
              </span>
            </p>
            <figure className="max-w-[35rem] max-lg:mt-10 lg:mt-auto">
              <blockquote className="text-lg">&ldquo;{HOME_TESTIMONIAL.body}&rdquo;</blockquote>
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
