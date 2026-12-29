import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CALCULATOR_SLUGS, calculatorPath, getCalculator } from "@/lib/calculators";
import { getPostsMatching } from "@/lib/content";
import { renderCalculator } from "@/components/calc/renderCalculator";
import { CalculatorList } from "@/components/CalculatorCards";
import { SectionRail } from "@/components/SectionRail";
import { CtaBlock } from "@/components/CtaBlock";
import { JsonLd } from "@/components/JsonLd";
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
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 lg:pt-10 lg:pb-24">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Mortgage Calculators", url: "/mortgage-calculators/" },
          { name: calc.title, url: calculatorPath(calc.slug) },
        ])}
      />

      <nav aria-label="Breadcrumb" className="text-base">
        <Link href="/mortgage-calculators/" className="link inline-flex min-h-11 items-center">
          All calculators
        </Link>
      </nav>

      <header className="mt-3 max-w-3xl">
        <h1 className="h-page">{calc.title}</h1>
        <p className="lead mt-4">{calc.description}</p>
      </header>

      <section className="mt-10" aria-labelledby="calc-h">
        <h2 id="calc-h" className="sr-only">
          {calc.answers}
        </h2>
        {calculator}
      </section>

      <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-16">
        <section aria-labelledby="shows-h">
          <h2 id="shows-h" className="h-sub">
            What this calculator covers
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-lg text-ink-soft marker:text-muted">
            {calc.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>
        {calc.seeAlso?.length ? (
          <section aria-labelledby="read-h">
            <h2 id="read-h" className="h-sub">
              Read next
            </h2>
            <ul className="mt-3 border-b border-line">
              {calc.seeAlso.map((s) => (
                <li key={s.href} className="border-t border-line py-3">
                  <Link href={s.href} className="link text-lg font-medium">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      <section className="mt-16" aria-labelledby="others-h">
        <h2 id="others-h" className="h-section">
          Other questions you can answer here
        </h2>
        <div className="mt-6">
          <CalculatorList exclude={calc.slug} />
        </div>
      </section>

      {related.length ? (
        <div className="mt-16">
          <SectionRail title="Related guides" href="/blog/" posts={related} />
        </div>
      ) : null}

      <CtaBlock className="mt-16" />
    </div>
  );
}
