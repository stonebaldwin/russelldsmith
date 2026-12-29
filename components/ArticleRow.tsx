import Link from "next/link";
import { plainText, type Post } from "@/lib/content";
import { Arrow } from "./Arrow";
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
          {blurb ? <p className="line-clamp-2 text-ink-dim lg:line-clamp-1">{plainText(blurb)}</p> : null}
        </div>
        <div className="flex items-start justify-between gap-4">
          <ReviewDate post={post} className="lg:text-base" />
          <Arrow className="mt-1 text-ink-dim max-lg:hidden" />
        </div>
      </Link>
    </li>
  );
}
