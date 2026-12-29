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
import { AuthorByline } from "@/components/AuthorByline";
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
    <article className="mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-6 sm:pt-9 lg:pb-24">
      <JsonLd data={articleJsonLd(post)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-x-2">
          <li>
            <Link href="/" className="link inline-block py-1">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/blog/" className="link inline-block py-1">
              Guides
            </Link>
          </li>
          {category ? (
            <>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/blog/category/${category}/`} className="link inline-block py-1">
                  {categoryLabel(category)}
                </Link>
              </li>
            </>
          ) : null}
        </ol>
      </nav>

      {/* Title, introduction and body share one left edge and one measure. */}
      <div className="mt-4 lg:grid lg:grid-cols-[minmax(0,38rem)_16.25rem] lg:gap-x-24">
        <div className="mx-auto max-w-[38rem] min-w-0 lg:mx-0">
          <header>
            <h1 className="h-page">{post.title}</h1>
            {post.description ? <p className="lead mt-4">{post.description}</p> : null}
            <div className="mt-6">
              <AuthorByline post={post} />
            </div>
          </header>

          <div className="mt-7 space-y-7 empty:hidden">
            <MobileTableOfContents items={toc} />
            {post.archived ? <ArchiveNotice post={post} /> : null}
            {post.reviewed ? <KeyTakeaways items={post.keyTakeaways} /> : null}
          </div>

          <MarkdownBody markdown={post.body} className="mt-8" />

          <div className="mt-14 space-y-10">
            <Sources items={post.sources} />
            <AuthorBox />
            {post.archived ? null : <CtaBlock className="border-t-0! pt-0!" />}
          </div>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pb-4">
            <TableOfContents items={toc} />
          </div>
        </aside>
      </div>

      {related.length ? (
        <div className="mt-16 border-t border-line pt-12">
          <SectionRail title="Related guides" posts={related} />
        </div>
      ) : null}
    </article>
  );
}
