import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllCategories,
  getPostsByCategory,
  categoryLabel,
  categoryTitle,
  isIndexedCategory,
  NOINDEX_FOLLOW,
} from "@/lib/content";
import { BlogListing } from "@/components/BlogListing";
import { TopicVideos } from "@/components/TopicVideos";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCategories().map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const count = getPostsByCategory(category).length;
  return {
    title: categoryTitle(category),
    description: `${countOf(count)} from Russell Smith's mortgage blog, filed under ${categoryLabel(category)}.`,
    alternates: { canonical: `/blog/category/${category}/` },
    robots: isIndexedCategory(category) ? undefined : NOINDEX_FOLLOW,
  };
}

const countOf = (n: number) => `${n} ${n === 1 ? "guide" : "guides"}`;

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const posts = getPostsByCategory(category);
  if (!posts.length) notFound();
  const reviewed = posts.some((p) => p.reviewed);
  return (
    <BlogListing
      title={categoryLabel(category)}
      description={`${countOf(posts.length)}. ${
        reviewed ? "Reviewed guides come first, then the newest." : "The newest come first."
      }`}
      posts={posts}
      rootPath={`/blog/category/${category}/`}
      aboveGrid={<TopicVideos className="border-b border-line pt-10 pb-12 lg:pt-16 lg:pb-16" topic={category} />}
    />
  );
}
