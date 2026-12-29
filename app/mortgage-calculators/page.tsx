import type { Metadata } from "next";
import Link from "next/link";
import { CALCULATORS, calculatorPath, getCalculator } from "@/lib/calculators";
import { getPostsMatching } from "@/lib/content";
import { CalculatorSection } from "@/components/CalculatorCards";
import { PageHead } from "@/components/PageHead";
import { SectionHead } from "@/components/SectionHead";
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
    <div className="wrap stack pb-16 lg:pb-28">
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

      <PageHead
        title="Mortgage Calculators"
        intro="Run your own numbers before you talk to anyone. Seven calculators cover the questions buyers, sellers and investors ask most. They’re free, with nothing to sign up for."
      />

      <section aria-labelledby="payment-h" className="mt-10! lg:mt-16!">
        <SectionHead
          id="payment-h"
          title="What will my monthly payment be?"
          action={
            <Link href={calculatorPath(primary.slug)} className="btn btn-key">
              Open on its own page
            </Link>
          }
        />
        <div className="mt-6">{renderCalculator(primary.slug)}</div>
      </section>

      <CalculatorSection title="Other questions you can answer here" exclude={primary.slug} />

      <SectionRail title="Related guides" href="/blog/" posts={related} />

      <CtaBlock
        title="Want someone to check your numbers?"
        body="Send Russell your scenario and he will tell you which programs fit it."
      />
    </div>
  );
}
