import Link from "next/link";
import { ApplyLink } from "./ApplyLink";
import { RatingBadge } from "./RatingBadge";

/**
 * Homepage introduction, in Russell's own voice, beside his portrait.
 * TODO(verification): Russell confirms the 32 years and the three states.
 */
export function HomeHero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_29.375rem] lg:gap-16 lg:pt-14 lg:pb-16">
      <div>
        <h1 className="h-home">
          Buying a home in the Carolinas or Virginia? Start with a straight answer.
        </h1>
        <p className="lead mt-6 max-w-[34em]">
          I&rsquo;m Russell Smith. I&rsquo;ve spent 32 years working out mortgages for first-time
          buyers, veterans, farm owners and people building on their own land. Read the guides, run
          your numbers, or ask me.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <ApplyLink className="btn btn-primary">Ask Russell a question</ApplyLink>
          <Link href="/mortgage-calculators/" className="link inline-flex min-h-11 items-center font-medium">
            Run your numbers
          </Link>
        </div>
        <RatingBadge className="mt-8" />
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element -- LCP image, served directly without the optimizer */}
      <img
        src="/media/site/russell-smith-portrait-640.webp"
        srcSet="/media/site/russell-smith-portrait-640.webp 640w, /media/site/russell-smith-portrait.webp 1100w"
        sizes="(min-width: 1024px) 526px, 100vw"
        width={1100}
        height={900}
        alt="Russell Smith, smiling, sitting on a gray sofa in his office"
        fetchPriority="high"
        className="aspect-[4/3] w-full rounded-sm object-cover object-[60%_40%] lg:aspect-auto lg:h-[27rem]"
      />
    </section>
  );
}
