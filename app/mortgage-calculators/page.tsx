import type { Metadata } from "next";
import Link from "next/link";
import { CALCULATORS, calculatorPath, getCalculator } from "@/lib/calculators";
import { getPostsBySlugs } from "@/lib/content";
import { Arrow } from "@/components/Arrow";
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
    "Free mortgage calculators from Russell Smith for monthly payments, VA loans, home affordability, refinancing, renting vs. buying, DSCR rentals and seller proceeds.",
  alternates: { canonical: "/mortgage-calculators/" },
};

/** Hand-picked: the parts of a payment these calculators ask about, not the newest posts. */
const GUIDES = [
  "how-to-buy-a-house",
  "mortgage-credit-score",
  "fha-pmi",
  "down-payment-gift",
  "homeowners-insurance-tips-for-buyers",
  "real-estate-closing-checklist",
];

export default function CalculatorsHub() {
  const primary = getCalculator("payment")!;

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
        title="Mortgage calculators"
        intro="Estimate monthly payments, VA loans, affordability, refinancing, rental cash flow and seller proceeds. Free, with no sign-up."
      />

      <section aria-labelledby="payment-h" className="mt-10! lg:mt-16!">
        <SectionHead
          id="payment-h"
          title="Monthly payment"
          action={
            <Link href={calculatorPath(primary.slug)} className="btn btn-key">
              Open on its own page
              <Arrow />
            </Link>
          }
        />
        <div className="mt-6">{renderCalculator(primary.slug)}</div>
      </section>

      <CalculatorSection title="Other calculators" exclude={primary.slug} />

      <SectionRail title="Guides" href="/blog/" posts={getPostsBySlugs(GUIDES)} />

      <CtaBlock
        title="Check your numbers with Russell"
        body="Call or text Russell to go over your numbers."
      />
    </div>
  );
}
