import { AUTHOR } from "@/lib/site";
import { formatDate, isoDate } from "@/lib/format";
import type { Post } from "@/lib/content";

/**
 * Who wrote it and how fresh it is. Shows a review date only when the post has
 * been reviewed; the CMS "updated" stamp changes on every save, so it is not
 * shown as if it were one.
 * TODO(compliance): job title and NMLS #78989 are pending sign-off (lib/site.ts).
 */
export function AuthorByline({
  post,
}: {
  post: Pick<Post, "date" | "reviewed" | "readingTimeMinutes">;
}) {
  const shown = post.reviewed ?? post.date;
  return (
    <div className="flex items-center gap-3.5">
      {/* eslint-disable-next-line @next/next/no-img-element -- small static headshot */}
      <img
        src={AUTHOR.photo}
        alt=""
        width={52}
        height={52}
        className="h-13 w-13 shrink-0 rounded-full object-cover"
      />
      <div className="text-base leading-normal text-muted">
        <p>
          <strong className="font-semibold text-ink">{AUTHOR.name}</strong>, {AUTHOR.role}, NMLS #
          {AUTHOR.nmls}
        </p>
        <p>
          {post.reviewed ? "Reviewed" : "Written"}{" "}
          <time dateTime={isoDate(shown)}>{formatDate(shown)}</time>.{" "}
          <span className="whitespace-nowrap">{post.readingTimeMinutes} minute read</span>
        </p>
      </div>
    </div>
  );
}
