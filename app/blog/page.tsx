import type { Metadata } from "next";
import { getAllPosts } from "@/lib/content";
import { POSTS_PER_PAGE } from "@/lib/routes";
import { BlogListing } from "@/components/BlogListing";

export const metadata: Metadata = {
  title: "Mortgage Guides",
  description:
    "Mortgage guides from Russell Smith on VA, USDA, FHA, first-time buyer, construction and investment property loans.",
  alternates: { canonical: "/blog/" },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  return (
    <BlogListing
      title="Mortgage guides"
      description={`${posts.length} guides, newest first. A guide marked Reviewed was checked on that date.`}
      posts={posts.slice(0, POSTS_PER_PAGE)}
      page={1}
      totalPages={totalPages}
      rootPath="/blog/"
    />
  );
}
