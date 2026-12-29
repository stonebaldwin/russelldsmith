import type { Metadata } from "next";
import Link from "next/link";
import { categoryLabel, getAllPosts, getPostsByCategory } from "@/lib/content";
import { getFeaturedGuides } from "@/lib/featured";
import { CALCULATORS, CALCULATORS_ROOT, calculatorPath } from "@/lib/calculators";
import { EXAMPLE_QUESTIONS, weekdayName } from "@/lib/ask-russell";
import { HOME_TESTIMONIAL } from "@/lib/reviews";
import { upcomingEvents } from "@/lib/events";
import { formatMonthYear } from "@/lib/format";
import { websiteJsonLd, localBusinessJsonLd } from "@/lib/seo";
import { HomeHero } from "@/components/HomeHero";
import { ProgramFigures } from "@/components/ProgramFigures";
import { NextSessionText } from "@/components/AskRussell";
import { EventTeaser } from "@/components/EventCard";
import { ReviewDate } from "@/components/PostMeta";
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

const WRAP = "mx-auto max-w-6xl px-4 sm:px-6";
const TITLE_LINK =
  "font-serif text-xl leading-snug font-semibold text-accent-2 underline decoration-1 underline-offset-4 hover:text-accent-deep hover:decoration-2";

export default function Home() {
  const [lead, ...others] = getFeaturedGuides();
  const archiveCount = getAllPosts().length;
  const events = upcomingEvents().slice(0, 2);

  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={localBusinessJsonLd()} />
      <HomeHero />
      <ProgramFigures />

      {/* Only when an event is ahead (lib/events.ts). */}
      {events.length > 0 ? (
        <section aria-labelledby="events-h" className={`${WRAP} pt-12 lg:pt-16`}>
          <h2 id="events-h" className="h-section">
            Coming up in person
          </h2>
          <div className="mt-6 grid gap-8">
            {events.map((ev) => (
              <EventTeaser key={ev.slug} event={ev} />
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="tasks-h" className={`${WRAP} py-12 lg:py-16`}>
        <h2 id="tasks-h" className="h-section">
          What are you working on?
        </h2>
        <ul className="mt-6 grid gap-x-16 border-b border-line md:grid-cols-2">
          {TASKS.map((t) => (
            <li key={t.href} className="border-t border-line py-4">
              <Link href={t.href} className={TITLE_LINK}>
                {t.label}
              </Link>
              <p className="mt-1 text-base text-muted">{t.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="calculators-h" className="bg-accent-pale">
        <div className={`${WRAP} grid gap-8 py-12 lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-16 lg:py-16`}>
          <div>
            <h2 id="calculators-h" className="h-section">
              Which number do you need?
            </h2>
            <p className="mt-4 text-base text-ink-soft">
              Seven calculators, listed by the question each one answers. Nothing to sign up for.
            </p>
            <p className="mt-4">
              <Link href={`${CALCULATORS_ROOT}/`} className="link font-medium">
                All mortgage calculators
              </Link>
            </p>
          </div>
          <ul className="border-b border-line">
            {CALCULATORS.map((c) => (
              <li
                key={c.slug}
                className="gap-x-6 border-t border-line py-3.5 sm:flex sm:items-baseline sm:justify-between"
              >
                <Link href={calculatorPath(c.slug)} className={TITLE_LINK}>
                  {c.answers}
                </Link>
                <p className="mt-1 shrink-0 text-base text-muted sm:mt-0">{c.nav}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="ask-h" className={`${WRAP} grid gap-8 py-12 lg:grid-cols-2 lg:gap-16 lg:py-16`}>
        <div>
          <h2 id="ask-h" className="h-section">
            Ask Russell, live every {weekdayName()}
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            A free hour on Microsoft Teams for Realtors, bankers, investors and CPAs. Bring the
            scenario that is holding up a deal and work it through on the call.
          </p>
          <p className="mt-4 text-base text-ink-soft">
            Next session: <NextSessionText className="font-semibold text-ink" />
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href="/ask-russell/" className="btn btn-primary">
              See how to join
            </Link>
            <Link href="/contact/" className="link inline-flex min-h-11 items-center font-medium">
              Buying for yourself? Contact Russell
            </Link>
          </div>
        </div>
        <div>
          <h3 className="h-sub">Questions like these</h3>
          <ul className="mt-3 border-b border-line">
            {EXAMPLE_QUESTIONS.slice(1, 5).map((q) => (
              <li key={q} className="border-t border-line py-3.5 text-lg text-ink-soft">
                {q}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="guides-h" className={WRAP}>
        <div className="border-t border-line py-12 lg:py-16">
          <h2 id="guides-h" className="h-section">
            Guides to start with
          </h2>
          <div className="mt-7 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <article>
              <h3 className="font-serif text-[1.625rem] leading-[1.2] font-semibold tracking-[-0.012em] text-balance sm:text-[2rem]">
                <Link
                  href={lead.post.url}
                  className="text-accent-2 underline decoration-1 underline-offset-[5px] hover:text-accent-deep hover:decoration-2"
                >
                  {lead.post.title}
                </Link>
              </h3>
              <p className="lead mt-4">{lead.blurb}</p>
              <ReviewDate post={lead.post} className="mt-4" />
            </article>
            <ul className="border-b border-line">
              {others.map(({ post, blurb }) => (
                <li key={post.slug} className="border-t border-line py-4">
                  <h3>
                    <Link href={post.url} className={TITLE_LINK}>
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-base text-ink-soft">{blurb}</p>
                  <p className="mt-1 text-sm text-muted">Written in {formatMonthYear(post.date)}</p>
                </li>
              ))}
            </ul>
          </div>

          <h3 className="h-sub mt-12">Browse by topic</h3>
          <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-1">
            {TOPICS.map((slug) => (
              <li key={slug}>
                <Link href={`/blog/category/${slug}/`} className="link inline-block py-2">
                  {categoryLabel(slug)}
                </Link>{" "}
                <span className="num text-sm text-muted">{getPostsByCategory(slug).length}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-base text-ink-soft">
            Most of the archive was written between 2014 and 2021. Older articles say so at the top.{" "}
            <Link href="/blog/" className="link">
              Browse all {archiveCount} guides
            </Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="about-h" className="bg-accent-pale">
        <div className={`${WRAP} grid items-center gap-10 py-12 md:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16 lg:py-16`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized local photo */}
          <img
            src="/media/site/russell-smith-office-480.webp"
            srcSet="/media/site/russell-smith-office-480.webp 480w, /media/site/russell-smith-office-840.webp 840w"
            sizes="(min-width: 768px) 320px, 100vw"
            width={840}
            height={1120}
            loading="lazy"
            alt="Russell Smith leaning forward on a sofa, chin on his hand"
            className="aspect-[4/5] w-full rounded-sm object-cover object-[50%_60%] max-md:aspect-[4/3] max-md:object-[50%_42%]"
          />
          <div className="max-w-2xl">
            <h2 id="about-h" className="h-section">
              Who you&rsquo;re asking
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              Russell grew up in southeastern North Carolina and lives in Whiteville. He has been in
              the mortgage business for 32 years, and he is known for the loans that don&rsquo;t fit a
              standard box: unusual properties, large acreage and farmland.
            </p>
            <figure className="mt-7">
              <blockquote className="font-serif text-xl leading-normal font-medium text-accent-deep">
                &ldquo;{HOME_TESTIMONIAL.body}&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-base text-muted">
                {HOME_TESTIMONIAL.author}
              </figcaption>
            </figure>
            <p className="mt-7">
              <Link href="/about/" className="link font-medium">
                More about Russell
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
