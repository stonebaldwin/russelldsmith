import Link from "next/link";
import { ApplyLink } from "./ApplyLink";
import { RatingBadge } from "./RatingBadge";

/**
 * Homepage introduction, in Russell's own voice, beside his portrait.
 * TODO(verification): Russell confirms the 32 years and the three states.
 */
export function HomeHero() {
  return (
    <section>
      <div className="rule pt-12 pb-8 lg:pt-20 lg:pb-10">
        <h1 className="h-page">
          Buying a home in the Carolinas or Virginia?{" "}
          <span className="dim lg:block">Start with a straight answer.</span>
        </h1>
      </div>

      <div className="cols pt-6">
        <div className="flex flex-col gap-8 md:max-lg:flex-row md:max-lg:items-start md:max-lg:justify-between">
          <div className="max-w-[35rem]">
            <p>
              I&rsquo;m Russell Smith.{" "}
              <span className="dim">
                I&rsquo;ve spent 32 years working out mortgages for first-time buyers, veterans, farm
                owners and people building on their own land. Read the guides, run your numbers, or
                ask me.
              </span>
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <ApplyLink className="btn btn-primary">Ask Russell a question</ApplyLink>
              <Link href="/mortgage-calculators/" className="btn btn-key">
                Run your numbers
              </Link>
            </div>
          </div>
          <RatingBadge className="lg:mt-auto" />
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element -- LCP image, served directly without the optimizer */}
        <img
          src="/media/site/russell-smith-portrait-640.webp"
          srcSet="/media/site/russell-smith-portrait-640.webp 640w, /media/site/russell-smith-portrait.webp 1100w"
          sizes="(min-width: 1280px) 918px, (min-width: 1024px) 75vw, 100vw"
          width={1100}
          height={900}
          alt="Russell Smith, smiling, sitting on a gray sofa in his office"
          fetchPriority="high"
          className="aspect-[4/3] w-full rounded-sm object-cover object-[60%_40%] sm:aspect-video lg:col-span-3 lg:object-[50%_30%]"
        />
      </div>
    </section>
  );
}
