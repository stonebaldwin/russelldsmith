import type { Metadata } from "next";
import Link from "next/link";
import { categoryLabel, getAllPosts, getPostsByCategory } from "@/lib/content";
import { getFeaturedGuides } from "@/lib/featured";
import { CALCULATORS, calculatorPath } from "@/lib/calculators";
import { EXAMPLE_QUESTIONS, weekdayName } from "@/lib/ask-russell";
import { HOME_TESTIMONIAL } from "@/lib/reviews";
import { upcomingEvents } from "@/lib/events";
import { firstTable, type TableExcerpt } from "@/lib/first-table";
import { websiteJsonLd, localBusinessJsonLd } from "@/lib/seo";
import { HomeHero } from "@/components/HomeHero";
import { ProgramFigures } from "@/components/ProgramFigures";
import { NextSessionText } from "@/components/AskRussell";
import { Arrow } from "@/components/Arrow";
import { allCalculators, CalculatorRows } from "@/components/CalculatorCards";
import { EventTeaser } from "@/components/EventCard";
import { IndexGrid, IndexTile } from "@/components/IndexGrid";
import { ReviewDate } from "@/components/PostMeta";
import { QuickPayment } from "@/components/QuickPayment";
import { SectionHead } from "@/components/SectionHead";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const TASKS = [
  {
    title: "Buying a first home",
    note: "What to save, what to fix, what order to do it in",
    href: "/blog/category/1st-time-buyers/",
  },
  { title: "Using a VA loan", note: "Entitlement, funding fee, appraisal issues", href: "/va-loans/" },
  {
    title: "Buying in the country",
    note: "USDA eligibility, acreage, manufactured homes",
    href: "/usda-loans/",
  },
  { title: "Building on your own land", note: "Construction loans, lots and draws", href: "/construction-perm/" },
  {
    title: "Refinancing or taking cash out",
    note: "When it pays for itself and when it doesn’t",
    href: calculatorPath("refinance"),
  },
  {
    title: "Helping a client",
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
    <>
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={localBusinessJsonLd()} />
      <HomeHero />
      <ProgramFigures />

      <div className="wrap stack py-16 lg:py-28">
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

        <IndexGrid
          id="tasks-h"
          title="What are you working on?"
          sub="Start with the page written for it"
          items={TASKS}
        />

        <section aria-labelledby="calculators-h">
          <SectionHead
            id="calculators-h"
            title="Which number do you need?"
            sub="Seven calculators, nothing to sign up for"
            action={allCalculators}
          />
          <div className="cols mt-6 gap-y-8!">
            <div className="lg:col-span-2">
              <QuickPayment />
            </div>
            {/* The seven rows share the panel's height. */}
            <CalculatorRows
              list={CALCULATORS}
              className="border-t border-line lg:col-span-2 lg:flex lg:flex-col lg:*:flex-1"
              rowClassName="lg:h-full"
            />
          </div>
        </section>
      </div>

      <section aria-labelledby="ask-h" className="on-dark bg-ground">
        <div className="wrap pt-16 lg:pt-24">
          <SectionHead
            id="ask-h"
            title="Ask Russell"
            sub={`A free hour on Microsoft Teams, live every ${weekdayName()}`}
          />
          <div className="cols gap-y-12! pt-8 pb-12 lg:pt-10 lg:pb-20">
            <div className="flex flex-col lg:col-span-2 lg:pr-12">
              <h3 className="text-ink-dim">Next session</h3>
              <p className="h-section mt-3 text-wrap">
                <NextSessionText />
              </p>
              <div className="mt-8 lg:mt-auto lg:pt-12">
                <p className="max-w-[28rem] text-ink-dim">
                  For Realtors, bankers, investors and CPAs. Bring the scenario that is holding up a
                  deal and work it through on the call.
                </p>
                <Link href="/ask-russell/" className="btn btn-large btn-primary mt-6">
                  See how to join
                  <Arrow />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-2">
              <h3 className="text-ink-dim">Questions like these</h3>
              {/* On desktop the ticks hang in the gutter, so the questions keep to the column. */}
              <ul className="ticks mt-4 space-y-5">
                {EXAMPLE_QUESTIONS.slice(0, 4).map((q) => (
                  <li
                    key={q}
                    className="h-item lg:pl-0! lg:before:-left-6!"
                  >
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="cols items-center gap-y-4! border-t border-line py-8 lg:py-10">
            <h3 className="h-item">Buying for yourself?</h3>
            <p className="max-w-[30rem] text-ink-dim lg:col-span-2">
              Call, or write down the property and the plan and send it to Russell.
            </p>
            <Link href="/contact/" className="btn btn-key w-fit lg:justify-self-end">
              Contact Russell
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="guides-h" className="wrap py-16 lg:py-28">
        <SectionHead
          id="guides-h"
          title="Guides to start with"
          sub="Fees, credit, eligibility and construction"
          action={
            <Link href="/blog/" className="btn btn-key">
              All {archiveCount} guides
              <Arrow />
            </Link>
          }
        />

        {/* The lead guide, beside real figures from its own first table. */}
        <article className="tile lead-guide">
          <div className="flex flex-col lg:col-span-2 lg:py-10 lg:pr-6">
            <h3 className="h-section">
              <Link href={lead.post.url} className="cell-link">
                {lead.post.title}
              </Link>
            </h3>
            <p className="h-section text-ink-dim!">{lead.blurb}</p>
            <p className="mt-6 flex items-center gap-2 font-medium lg:mt-auto lg:pt-10">
              Read the guide
              <Arrow className="text-ink-dim" />
            </p>
            <ReviewDate post={lead.post} className="mt-1" />
          </div>
          {excerpt ? <LeadTable excerpt={excerpt} /> : null}
        </article>

        <ul className="tiles tiles-4">
          {others.map(({ post, blurb }) => (
            <IndexTile
              key={post.slug}
              className="sm:min-h-64"
              item={{
                href: post.url,
                title: post.title,
                note: blurb,
                meta: <ReviewDate post={post} className="mt-3" />,
              }}
            />
          ))}
        </ul>

        <h3 className="h-item mt-12 lg:mt-16">By topic</h3>
        <ul className="mt-4 grid sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
          {TOPICS.map((slug) => (
            <li
              key={slug}
              className="border-b border-line first:border-t sm:nth-[2]:border-t lg:nth-[-n+4]:border-t"
            >
              <Link
                href={`/blog/category/${slug}/`}
                className="row grid-cols-[minmax(0,1fr)_auto] max-sm:py-3! sm:before:-inset-x-3!"
              >
                <span>{categoryLabel(slug)}</span>
                <span className="num text-ink-dim">{getPostsByCategory(slug).length}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* The hero turned around: photo from the window's left edge to the end of the
          second column, words on the third and fourth. */}
      <section
        aria-labelledby="about-h"
        className="border-t border-line lg:grid lg:min-h-[46rem] lg:grid-cols-[calc(50%-0.75rem)_minmax(0,1fr)]"
      >
        <div className="relative h-[24rem] sm:h-[36rem] lg:h-auto">
          {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized local photo */}
          <img
            src="/media/site/russell-smith-office-bw-720.webp"
            srcSet="/media/site/russell-smith-office-bw-720.webp 720w, /media/site/russell-smith-office-bw.webp 1024w"
            sizes="(min-width: 1024px) 50vw, 100vw"
            width={1024}
            height={1024}
            loading="lazy"
            alt="Russell Smith leaning forward on a sofa, chin on his hand"
            className="absolute inset-0 size-full object-cover object-[50%_30%]"
          />
        </div>
        <div className="flex flex-col px-4 pt-12 pb-12 sm:px-6 lg:pt-24 lg:pr-[max(1.5rem,calc(100%-39.25rem))] lg:pb-16 lg:pl-6">
          <SectionHead
            id="about-h"
            title="About Russell"
            action={
              <Link href="/about/" className="btn btn-key">
                More about Russell
                <Arrow />
              </Link>
            }
          />
          <p className="h-section mt-8">
            Russell lives in Whiteville, North Carolina.{" "}
            <span className="dim">
              Known for the loans that don&rsquo;t fit a standard box: unusual properties, large
              acreage and farmland.
            </span>
          </p>
          <figure className="mt-12 border-t border-line pt-6 lg:mt-auto">
            <blockquote className="max-w-[33rem]">
              &ldquo;{HOME_TESTIMONIAL.body}&rdquo;
            </blockquote>
            <figcaption className="mt-3 text-sm text-ink-dim">{HOME_TESTIMONIAL.author}</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}

/** "Virginia, 5 higher-fee counties": when it needs two lines, it breaks after the state. */
function Place({ name }: { name: string }) {
  const [state, ...rest] = name.split(", ");
  if (!rest.length) return name;
  return (
    <>
      {state}, <span className="inline-block">{rest.join(", ")}</span>
    </>
  );
}

/** The lead guide's first table, cut to the columns that fit. Hidden from screen
    readers, who get the whole table one link away. */
function LeadTable({ excerpt }: { excerpt: TableExcerpt }) {
  const cols =
    excerpt.head.length >= 5 ? [0, 1, excerpt.head.length - 2] : excerpt.head.map((_, i) => i);
  return (
    <div aria-hidden="true" className="max-lg:mt-10 lg:col-span-2 lg:-ml-6 lg:border-l lg:border-line lg:py-10 lg:pl-6">
      {excerpt.caption ? <p className="h-sub">{excerpt.caption}</p> : null}
      <table className="mt-4 w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-ink text-sm text-ink-dim">
            {cols.map((col, i) => (
              <th
                key={excerpt.head[col]}
                className={`pb-2 font-normal ${i ? "pl-4 text-right whitespace-nowrap" : "pr-2"}`}
              >
                {excerpt.head[col]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {excerpt.rows.map((row) => (
            <tr key={row[0]} className="border-b border-line last:border-b-0">
              {cols.map((col, i) => (
                <td
                  key={col}
                  className={`py-3.5 align-baseline ${i ? "num pl-4 text-right whitespace-nowrap lg:text-[1.25rem]" : "pr-2"}`}
                >
                  {i ? row[col] : <Place name={row[col]} />}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
