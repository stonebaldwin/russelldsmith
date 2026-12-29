import { cn } from "@/lib/cn";
import { formatDate, formatMonthYear, isoDate } from "@/lib/format";
import type { Post } from "@/lib/content";

/** "Reviewed December 29, 2026", or when it was written if nobody has reviewed it. */
export function ReviewDate({
  post,
  className,
}: {
  post: Pick<Post, "date" | "reviewed">;
  className?: string;
}) {
  return (
    <p className={cn("text-sm text-ink-dim", className)}>
      {post.reviewed ? (
        <>
          Reviewed <time dateTime={isoDate(post.reviewed)}>{formatDate(post.reviewed)}</time>
        </>
      ) : (
        <>
          Written in <time dateTime={isoDate(post.date)}>{formatMonthYear(post.date)}</time>
        </>
      )}
    </p>
  );
}
