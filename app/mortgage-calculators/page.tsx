import type { Metadata } from "next";
import Link from "next/link";
import { CALCULATORS, calculatorPath, getCalculator } from "@/lib/calculators";
import { getPostsMatching } from "@/lib/content";
import { CalculatorList } from "@/components/CalculatorCards";
import { renderCalculator } from "@/components/calc/renderCalculator";
import { SectionRail } from "@/components/SectionRail";
import { CtaBlock } from "@/components/CtaBlock";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, absoluteUrl } from "@/lib/seo";

/**
 * /mortgage-calculators/ — the calculator hub.
 *
 * This URL is a 301 destination for the old site's /mortgage-calculators/
 * (68 referring domains), so it must stay a live 200 forever. It runs the
 * payment calculator inline — that's what most visitors to this URL came for —
 * and links out to the rest, each on its own page so it can rank for its own
 * intent ("VA loan calculator", "DSCR calculator", …).
 *
 * NB: "mortgage-calculators" is deliberately excluded from the [landing] route's
 * static params (see CUSTOM_LANDING_ROUTES in lib/routes.ts) so this static
 * route owns the path.
 */

export const metadata: Metadata = {
  title: "Mortgage Calculators",
  description:
    "Free mortgage calculators from Russell Smith: monthly payment, VA loan, home affordability, refinance, rent vs. buy, DSCR rental, and seller net proceeds.",
  alternates: { canonical: "/mortgage-calculators/" },
};

export default function CalculatorsHub() {
  const primary = getCalculator("payment")!;
  const related = getPostsMatching(["calculator", "payment", "afford", "closing costs"], {
    limit: 6,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:pt-16 lg:pb-24">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Mortgage Calculators", url: "/mortgage-calculators/" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Mortgage calculators",
          itemListElement: CALCULATORS.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.title,
            url: absoluteUrl(calculatorPath(c.slug)),
          })),
        }}
      />

      <header className="max-w-3xl">
        <h1 className="h-page">Mortgage Calculators</h1>
        <p className="lead mt-4">
          Run your own numbers before you talk to anyone. Seven calculators cover the questions
          buyers, sellers and investors ask most. They&rsquo;re free, with nothing to sign up for.
        </p>
      </header>

      <section className="mt-12" aria-labelledby="payment-h">
        <h2 id="payment-h" className="h-section">
          What will my monthly payment be?
        </h2>
        <div className="mt-7">{renderCalculator(primary.slug)}</div>
        <p className="mt-6">
          <Link href={calculatorPath(primary.slug)} className="link">
            Open this calculator on its own page
          </Link>
        </p>
      </section>

      <section className="mt-16" aria-labelledby="more-h">
        <h2 id="more-h" className="h-section">
          Other questions you can answer here
        </h2>
        <div className="mt-6">
          <CalculatorList exclude={primary.slug} />
        </div>
      </section>

      {related.length ? (
        <div className="mt-16">
          <SectionRail title="Related guides" href="/blog/" posts={related} />
        </div>
      ) : null}

      <CtaBlock
        className="mt-16"
        title="Want someone to check your numbers?"
        body="Send Russell your scenario and he will tell you which programs fit it."
      />
    </div>
  );
}
