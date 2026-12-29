import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CALCULATOR_SLUGS, calculatorPath, getCalculator } from "@/lib/calculators";
import { getPostsMatching } from "@/lib/content";
import { renderCalculator } from "@/components/calc/renderCalculator";
import { CalculatorSection } from "@/components/CalculatorCards";
import { PageHead } from "@/components/PageHead";
import { SectionHead } from "@/components/SectionHead";
import { SectionRail } from "@/components/SectionRail";
import { CtaBlock } from "@/components/CtaBlock";
import { JsonLd } from "@/components/JsonLd";
import { sentenceCase } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/seo";

/** One page per calculator, each for its own search intent. */

export const dynamicParams = false;

export function generateStaticParams() {
  return CALCULATOR_SLUGS.map((tool) => ({ tool }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tool: string }>;
}): Promise<Metadata> {
  const { tool } = await params;
  const calc = getCalculator(tool);
  if (!calc) return {};
  return {
    title: calc.title,
    description: calc.description,
    alternates: { canonical: calculatorPath(calc.slug) },
  };
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ tool: string }>;
}) {
  const { tool } = await params;
  const calc = getCalculator(tool);
  if (!calc) notFound();

  const calculator = renderCalculator(calc.slug);
  const related = getPostsMatching(calc.keywords, { limit: 3 });

  return (
    <div className="wrap stack pb-16 lg:pb-28">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Mortgage Calculators", url: "/mortgage-calculators/" },
          { name: calc.title, url: calculatorPath(calc.slug) },
        ])}
      />

      <div>
        <nav aria-label="Breadcrumb" className="pt-6 text-sm text-ink-dim">
          <Link href="/mortgage-calculators/" className="inline-block py-1 hover:text-ink">
            All calculators
          </Link>
        </nav>
        <PageHead title={sentenceCase(calc.title)} intro={calc.description} className="pt-6! lg:pt-10!" />

        <section className="mt-8" aria-labelledby="calc-h">
          <h2 id="calc-h" className="sr-only">
            {calc.answers}
          </h2>
          {calculator}
        </section>
      </div>

      <div className="cols gap-y-12!">
        <section className="lg:col-span-2">
          <SectionHead title="What it shows" small className="pb-4!" />
          <ul className="rows">
            {calc.highlights.map((h) => (
              <li key={h} className="py-3 text-ink-dim">
                {h}
              </li>
            ))}
          </ul>
        </section>
        {calc.seeAlso?.length ? (
          <section className="lg:col-span-2">
            <SectionHead title="Read next" small className="pb-4!" />
            <ul className="rows">
              {calc.seeAlso.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="row h-sub py-3! before:inset-x-0!">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      <CalculatorSection title="Other calculators" exclude={calc.slug} />

      <SectionRail title="Guides" href="/blog/" posts={related} />

      <CtaBlock />
    </div>
  );
}
