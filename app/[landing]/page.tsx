import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANDING_PAGES, LANDING_SLUGS, sentenceCase } from "@/lib/routes";
import { getPostsMatching } from "@/lib/content";
import { getLoanGuide } from "@/lib/loan-guides";
import { SectionRail } from "@/components/SectionRail";
import { CtaBlock } from "@/components/CtaBlock";
import { PageHead } from "@/components/PageHead";
import { CalculatorLinks } from "@/components/CalculatorCards";
import { LoanGuide } from "@/components/LoanGuide";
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

// Keywords that pick the guides on a page with no hand-picked list of its own
// (the loan pages have theirs in content/loans).
const KEYWORDS: Record<string, string[]> = {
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

  const guide = getLoanGuide(page.slug);
  const related = guide?.posts ?? getPostsMatching(KEYWORDS[page.slug] ?? [page.slug.replace(/-/g, " ")], {
    category: page.category,
    limit: 6,
  });

  return (
    <div className="wrap stack pb-16 lg:pb-28">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: page.title, url: `/${page.slug}/` },
        ])}
      />

      <div>
        <PageHead title={sentenceCase(page.title)} intro={page.description} />
        {/* Natural aspect, width-constrained: these are real photos where the
            subject (a banner, a sign) is often the point, and a fixed-ratio crop
            slices the very thing worth showing. */}
        {page.hero ? (
          <figure className="mt-6 max-w-[57.5rem]">
            {/* eslint-disable-next-line @next/next/no-img-element -- local photo */}
            <img src={page.hero.src} alt={page.hero.alt} className="w-full rounded-sm" />
            {page.hero.caption ? (
              <figcaption className="mt-2 text-sm text-ink-dim">{page.hero.caption}</figcaption>
            ) : null}
          </figure>
        ) : null}
        {guide ? <LoanGuide guide={guide} /> : null}
      </div>

      {page.slug === "va-funding-fee-tables" ? <VAFundingFeeTable /> : null}

      {page.calculators?.length ? <CalculatorLinks slugs={page.calculators} /> : null}

      {/* Video ahead of the article rail: it's Russell's newest content. */}
      <TopicVideos
        topic={page.slug}
        heading={VIDEO_HEADINGS[page.slug] ?? `Watch: ${page.title} on video`}
      />

      <SectionRail
        title="Guides"
        href={page.category ? `/blog/category/${page.category}/` : "/blog/"}
        posts={related}
      />

      <CtaBlock />
    </div>
  );
}
