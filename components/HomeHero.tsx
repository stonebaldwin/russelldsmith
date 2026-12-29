import Link from "next/link";
import { RATING } from "@/lib/reviews";
import { AUTHOR, CONTACT } from "@/lib/site";
import { ApplyLink } from "./ApplyLink";
import { Arrow } from "./Arrow";
import { Stars } from "./RatingBadge";

/** Starts on the page grid's left edge at every width: half the window less half of .wrap. */
const LEFT_HALF = "px-4 sm:px-6 lg:pl-[max(1.5rem,calc(100%-38.5rem))]";

/**
 * Homepage introduction, in Russell's own voice, beside his portrait. On a
 * desktop the two halves fill the first screen, and the portrait's dark half
 * runs on into the band of figures below it.
 * TODO(verification): Russell confirms the 32 years and the three states.
 */
export function HomeHero() {
  return (
    <section className="grid lg:min-h-[clamp(40rem,calc(100svh-4rem),53rem)] lg:grid-cols-2 lg:grid-rows-[1fr_auto]">
      <div className={`${LEFT_HALF} py-12 lg:self-center`}>
        <h1 className="h-display">
          Buying a home in the Carolinas or&nbsp;Virginia?{" "}
          <span className="dim block">Start with a straight&nbsp;answer.</span>
        </h1>
        <p className="mt-6 max-w-[30rem] lg:mt-8">
          I&rsquo;m Russell Smith.{" "}
          <span className="dim">
            I&rsquo;ve spent 32 years working out mortgages for first-time buyers, veterans, farm
            owners and people building on their own land. Read the guides, run your numbers, or ask
            me.
          </span>
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          <ApplyLink className="btn btn-large btn-primary">
            Ask Russell a question
            <Arrow className="max-sm:hidden" />
          </ApplyLink>
          <Link href="/mortgage-calculators/" className="btn btn-large btn-key">
            Run your numbers
          </Link>
        </div>
      </div>

      <div className="on-dark relative h-80 overflow-hidden bg-ground sm:h-[30rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-auto">
        {/* Kept centered on his face, which sits 59.4% of the way across the photo. On
            phones it moves right to clear the caption, and in, so his whole face is on
            the first screen. The photo ends in the panel's own #0a0a0a. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- LCP image, served directly without the optimizer */}
        <img
          src="/media/site/russell-smith-studio-1024.webp"
          srcSet="/media/site/russell-smith-studio-1024.webp 1024w, /media/site/russell-smith-studio.webp 2048w"
          sizes="(min-width: 1024px) 1240px, (min-width: 640px) 702px, 608px"
          width={2048}
          height={1400}
          alt="Russell Smith, smiling, in an open-collared checked shirt"
          fetchPriority="high"
          className="absolute -top-8 left-[max(62%,14.5rem)] h-[26rem] w-auto max-w-none -translate-x-[59.4%] sm:top-0 sm:left-1/2 sm:h-full"
        />
        <p className="absolute top-6 left-4 text-sm sm:left-6 lg:left-3">
          {AUTHOR.name}
          <span className="block text-ink-dim">
            {AUTHOR.role}
            <br />
            NMLS #{AUTHOR.nmls}
          </span>
        </p>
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
            <p className="flex justify-between gap-4 text-sm text-ink-dim">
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
