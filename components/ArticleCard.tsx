import Link from "next/link";
import type { Post } from "@/lib/content";
import { Thumb } from "./Thumb";
import { ReviewDate } from "./PostMeta";

export function ArticleCard({
  post,
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: {
  post: Post;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <article className="flex flex-col">
      <Link href={post.url} tabIndex={-1} aria-hidden="true" className="block">
        <Thumb src={post.hero} alt="" sizes={sizes} priority={priority} className="rounded-sm" />
      </Link>
      <h3 className="mt-4 font-serif text-xl leading-snug font-semibold text-accent-deep">
        <Link
          href={post.url}
          className="decoration-1 underline-offset-4 hover:text-accent-2 hover:underline"
        >
          {post.title}
        </Link>
      </h3>
      {post.description ? (
        <p className="mt-2 line-clamp-2 text-base text-ink-soft">{post.description}</p>
      ) : null}
      <ReviewDate post={post} className="mt-2" />
    </article>
  );
}
