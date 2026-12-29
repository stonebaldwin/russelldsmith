import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPostBySlug,
  getPublishedSlugs,
  getRelatedPosts,
  categoryLabel,
} from "@/lib/content";
import { extractToc } from "@/lib/toc";
import { articleJsonLd, breadcrumbJsonLd, absoluteUrl, lastModified } from "@/lib/seo";
import { MarkdownBody } from "@/components/MarkdownBody";
import { AuthorBox } from "@/components/AuthorBox";
import { ArticleFacts } from "@/components/ArticleFacts";
import { ArchiveNotice, KeyTakeaways, Sources } from "@/components/ArticleNotes";
import { MobileTableOfContents, TableOfContents } from "@/components/TableOfContents";
import { SectionRail } from "@/components/SectionRail";
import { CtaBlock } from "@/components/CtaBlock";
import { JsonLd } from "@/components/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  let post;
  try {
    post = getPostBySlug(slug);
  } catch {
    return {};
  }
  const url = absoluteUrl(post.url);
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: post.canonical || url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: lastModified(post),
      authors: ["Russell Smith"],
      images: post.hero ? [{ url: absoluteUrl(post.hero) }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: post.hero ? [absoluteUrl(post.hero)] : undefined,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post;
  try {
    post = getPostBySlug(slug);
  } catch {
    notFound();
  }
  if (post.draft) notFound();

  const toc = extractToc(post.body);
  const related = getRelatedPosts(post, 3);
  const category = post.categories[0];

  const crumbs = [
    { name: "Home", url: "/" },
    { name: "Guides", url: "/blog/" },
    ...(category
      ? [{ name: categoryLabel(category), url: `/blog/category/${category}/` }]
      : []),
    { name: post.title, url: post.url },
  ];

  return (
    <article className="wrap pb-16 lg:pb-28">
      <JsonLd data={articleJsonLd(post)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <nav aria-label="Breadcrumb" className="pt-6 text-sm text-ink-dim">
        <ol className="flex flex-wrap items-center gap-x-2">
          {crumbs.slice(0, -1).map((c, i) => (
            <li key={c.url} className="flex items-center gap-x-2">
              {i ? <span aria-hidden="true">/</span> : null}
              <Link href={c.url} className="inline-block py-1 hover:text-ink">
                {c.name}
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <header className="rule cols gap-y-4! pt-6 pb-8 lg:pt-10 lg:pb-10">
        <h1 className="h-page lg:col-span-3">{post.title}</h1>
        {post.description ? (
          <p className="max-w-[42rem] text-lg text-pretty text-ink-dim lg:col-span-3 lg:col-start-1">
            {post.description}
          </p>
        ) : null}
      </header>
      <ArticleFacts post={post} />

      {/* Contents in the first column; everything you read starts at the second. */}
      <div className="cols mt-8 lg:mt-16">
        <aside className="hidden lg:block">
          <div className="sticky top-24 -ml-4 max-h-[calc(100dvh-7rem)] overflow-y-auto pr-4 pb-4 pl-4">
            <TableOfContents items={toc} />
          </div>
        </aside>

        <div className="mx-auto w-full max-w-[35rem] min-w-0 lg:col-span-2 lg:mx-0 lg:max-w-none">
          <div className="mb-10 space-y-6 empty:hidden">
            <MobileTableOfContents items={toc} />
            {post.archived ? <ArchiveNotice post={post} /> : null}
            {post.reviewed ? <KeyTakeaways items={post.keyTakeaways} /> : null}
          </div>

          <MarkdownBody markdown={post.body} />

          <div className="mt-16 space-y-12">
            <Sources items={post.sources} />
            <AuthorBox />
          </div>
        </div>
      </div>

      {post.archived ? null : <CtaBlock className="mt-16 lg:mt-24" />}

      {related.length ? (
        <div className="mt-16 lg:mt-28">
          <SectionRail title="Related guides" posts={related} small />
        </div>
      ) : null}
    </article>
  );
}
