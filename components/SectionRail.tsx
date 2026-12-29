import Link from "next/link";
import type { Post } from "@/lib/content";
import { ArticleCard } from "./ArticleCard";

/** A titled row of article cards. */
export function SectionRail({
  title,
  href,
  posts,
  viewAllLabel = "See all guides",
}: {
  title: string;
  href?: string;
  posts: Post[];
  viewAllLabel?: string;
}) {
  if (!posts.length) return null;
  return (
    <section>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="h-section">{title}</h2>
        {href ? (
          <Link href={href} className="link font-medium">
            {viewAllLabel}
          </Link>
        ) : null}
      </div>
      <div className="mt-7 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <ArticleCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
