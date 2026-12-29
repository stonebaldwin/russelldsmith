import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANDING_PAGES, LANDING_SLUGS } from "@/lib/routes";
import { CTA } from "@/lib/site";
import { getPostsMatching } from "@/lib/content";
import { SectionRail } from "@/components/SectionRail";
import { CtaBlock } from "@/components/CtaBlock";
import { ApplyLink } from "@/components/ApplyLink";
import { CalculatorLinks } from "@/components/CalculatorCards";
import { VAFundingFeeTable } from "@/components/VAFundingFeeTable";
import { TopicVideos } from "@/components/TopicVideos";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANDING_SLUGS.map((landing) => ({ landing }));
}

function findPage(slug: string) {
  return LANDING_PAGES.find((p) => p.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ landing: string }>;
}): Promise<Metadata> {
  const { landing } = await params;
  const page = findPage(landing);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${page.slug}/` },
  };
}

// Extra keyword hints for surfacing related guides per landing page.
const KEYWORDS: Record<string, string[]> = {
  "va-loans": ["va", "veteran", "irrrl", "funding fee"],
  "usda-loans": ["usda", "rural", "income limit"],
  "fha-loans": ["fha", "pmi", "credit score"],
  "renovation-loans": ["renovation", "rehab", "203k", "construction"],
  "construction-perm": ["construction", "build", "lot", "modular", "manufactured"],
  "down-payment-assistance": ["down payment", "assistance", "dpa", "grant", "first-time"],
  "reverse-mortgages": ["reverse", "hecm", "62"],
  "jumbo-loans": ["jumbo", "conforming loan limit", "high balance"],
  "investment-property-loans": ["rental", "investment", "dscr", "multifamily", "brrrr"],
  "va-funding-fee-tables": ["va", "funding fee", "irrrl"],
};

/** Per-page heading for the video section (falls back to the page title). */
const VIDEO_HEADINGS: Record<string, string> = {
  "investment-property-loans": "Watch: Russell’s real estate investor series",
};

export default async function LandingPage({
  params,
}: {
  params: Promise<{ landing: string }>;
}) {
  const { landing } = await params;
  const page = findPage(landing);
  if (!page) notFound();

  const related = getPostsMatching(KEYWORDS[page.slug] ?? [page.slug.replace(/-/g, " ")], {
    category: page.category,
    limit: 6,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:pt-16 lg:pb-24">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: page.title, url: `/${page.slug}/` },
        ])}
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-16">
        <header className="max-w-2xl">
          <h1 className="h-page">{page.title}</h1>
          <p className="lead mt-4">{page.description}</p>
          <ApplyLink className="btn btn-primary mt-7">{CTA.label}</ApplyLink>
        </header>
        {page.calculators?.length ? (
          <CalculatorLinks slugs={page.calculators} className="lg:pt-2" />
        ) : null}
      </div>

      {/* Natural aspect, width-constrained: these are real photos where the
          subject (a banner, a sign) is often the point, and a fixed-ratio crop
          slices the very thing worth showing. */}
      {page.hero ? (
        <figure className="mt-10 max-w-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element -- local photo */}
          <img src={page.hero.src} alt={page.hero.alt} className="w-full rounded-sm" />
          {page.hero.caption ? (
            <figcaption className="mt-2 text-sm text-muted">{page.hero.caption}</figcaption>
          ) : null}
        </figure>
      ) : null}

      {page.slug === "va-funding-fee-tables" ? (
        <div className="mt-12">
          <VAFundingFeeTable />
        </div>
      ) : null}

      {/* Video ahead of the article rail: it's Russell's newest content. */}
      <TopicVideos
        className="mt-16"
        topic={page.slug}
        heading={VIDEO_HEADINGS[page.slug] ?? `Watch: ${page.title} on video`}
      />

      {related.length ? (
        <div className="mt-16">
          <SectionRail
            title="Related guides"
            href={page.category ? `/blog/category/${page.category}/` : "/blog/"}
            posts={related}
          />
        </div>
      ) : null}

      <CtaBlock className="mt-16" />
    </div>
  );
}
