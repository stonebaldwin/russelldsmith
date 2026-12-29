import Link from "next/link";
import type { Post } from "@/lib/content";
import { ReviewDate } from "./PostMeta";

/** One guide in a list: title and what it covers, with its date on the right. One link. */
export function ArticleRow({
  post,
  blurb = post.description,
  as: Title = "h3",
}: {
  post: Post;
  /** replaces the post's own description */
  blurb?: string;
  as?: "h2" | "h3";
}) {
  return (
    <li>
      <Link href={post.url} className="row lg:grid-cols-4 lg:py-5">
        <div className="lg:col-span-3 lg:pr-12">
          <Title className="h-sub text-pretty">{post.title}</Title>
          {blurb ? <p className="line-clamp-2 text-ink-dim lg:line-clamp-1">{blurb}</p> : null}
        </div>
        <ReviewDate post={post} className="lg:text-base" />
      </Link>
    </li>
  );
}
