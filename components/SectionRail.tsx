import Link from "next/link";
import type { Post } from "@/lib/content";
import { ArticleRow } from "./ArticleRow";
import { SectionHead } from "./SectionHead";

/** A titled list of guides. */
export function SectionRail({
  title,
  href,
  posts,
  viewAllLabel = "All guides",
  small,
}: {
  title: string;
  href?: string;
  posts: Post[];
  viewAllLabel?: string;
  small?: boolean;
}) {
  if (!posts.length) return null;
  return (
    <section>
      <SectionHead
        title={title}
        small={small}
        action={
          href ? (
            <Link href={href} className="btn btn-key">
              {viewAllLabel}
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
