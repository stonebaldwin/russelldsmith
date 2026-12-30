import Link from "next/link";
import { RATING } from "@/lib/reviews";
import { AUTHOR, CONTACT, CTA } from "@/lib/site";
import { ApplyLink } from "./ApplyLink";
import { Arrow } from "./Arrow";
import { Stars } from "./RatingBadge";

/** Starts on the page grid's left edge at every width: half the window less half of .wrap. */
const LEFT_HALF = "px-4 sm:px-6 lg:pl-[max(1.5rem,calc(100%-38.5rem))]";

/**
 * Homepage introduction, in Russell's own voice, beside his portrait. On a
 * desktop the two halves fill the first screen.
 * TODO(verification): Russell confirms the 32 years and the three states.
 */
export function HomeHero() {
  return (
    <section className="grid lg:min-h-[clamp(40rem,calc(100svh-4rem),53rem)] lg:grid-cols-2 lg:grid-rows-[1fr_auto]">
      <div className={`${LEFT_HALF} py-12 lg:self-center`}>
        <h1 className="h-display">
          Home loans in the Carolinas and&nbsp;Virginia{" "}
          <span className="dim block">with {AUTHOR.name}</span>
        </h1>
        <p className="mt-6 max-w-[30rem] text-lg lg:mt-8">
          I&rsquo;ve been doing this for 32 years.{" "}
          <span className="dim">
            I work with first-time buyers, veterans, farm owners and people building on their own
            land.
          </span>
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          <ApplyLink className="btn btn-large btn-primary">
            {CTA.label}
            <Arrow />
          </ApplyLink>
          <Link href="/mortgage-calculators/" className="btn btn-large btn-key">
            Estimate a payment
          </Link>
        </div>
        <p className="mt-6 text-sm text-ink-dim">
          {AUTHOR.role}, NMLS #{AUTHOR.nmls}
        </p>
      </div>

      {/* The photo as taken, edge to edge. His face sits 61% of the way across it, so
          narrow panels hold the crop to the right. Phones come in to his shoulders. */}
      <div className="relative h-80 overflow-clip bg-well sm:h-[30rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-auto">
        {/* eslint-disable-next-line @next/next/no-img-element -- LCP image, served directly without the optimizer */}
        <img
          src="/media/site/russell-smith-portrait-bw-1200.webp"
          srcSet="/media/site/russell-smith-portrait-bw-720.webp 720w, /media/site/russell-smith-portrait-bw-1200.webp 1200w, /media/site/russell-smith-portrait-bw.webp 1985w"
          sizes="(min-width: 1024px) 1020px, (min-width: 640px) 100vw, 480px"
          width={1985}
          height={1650}
          alt={AUTHOR.name}
          fetchPriority="high"
          className="absolute inset-x-0 -top-[6%] h-[125%] w-full object-cover object-[85%_12%] sm:top-0 sm:h-full"
        />
      </div>

      {/* Two whole-cell links on the page's first two columns, under one line that
          runs on to the portrait. */}
      <div className={LEFT_HALF}>
        <div className="tiles border-line *:after:border-b-0 lg:-mr-6 lg:border-t lg:pr-3">
          <div className="tile gap-1 max-sm:border-b max-sm:border-line">
            <p className="flex justify-between gap-4 text-sm text-ink-dim">
              {RATING.count.toLocaleString("en-US")} reviews on {RATING.source}
              <Arrow out />
            </p>
            <a
              href={RATING.url}
              target="_blank"
              rel="noopener noreferrer"
              className="cell-link h-item flex flex-wrap items-center gap-x-3"
            >
              <span>
                <span className="num">{RATING.value}</span> out of {RATING.max}
              </span>
              <Stars value={RATING.value} className="h-3.5 w-[4.375rem]" />
              <span className="sr-only">on {RATING.source}</span>
            </a>
          </div>
          <div className="tile gap-1 lg:before:-right-3!">
            <p className="flex justify-between gap-4 text-sm text-ink-dim lg:pr-3">
              Call or text
              <Arrow />
            </p>
            <a href={CONTACT.phoneHref} className="cell-link h-item num w-fit">
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
