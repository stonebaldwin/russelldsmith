import Link from "next/link";
import type { Post } from "@/lib/content";
import { Arrow } from "./Arrow";
import { ArticleRow } from "./ArticleRow";
import { SectionHead } from "./SectionHead";

/** A titled list of guides. */
export function SectionRail({
  title,
  href,
  posts,
  viewAllLabel = "All guides",
}: {
  title: string;
  href?: string;
  posts: Post[];
  viewAllLabel?: string;
}) {
  if (!posts.length) return null;
  return (
    <section>
      <SectionHead
        title={title}
        action={
          href ? (
            <Link href={href} className="btn btn-key">
              {viewAllLabel}
              <Arrow />
            </Link>
          ) : null
        }
      />
      <ul className="rows">
        {posts.map((post) => (
          <ArticleRow key={post.slug} post={post} />
        ))}
      </ul>
    </section>
  );
}
