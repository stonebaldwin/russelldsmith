import { AUTHOR } from "@/lib/site";
import type { Post } from "@/lib/content";
import { formatDate, isoDate } from "@/lib/format";

/**
 * Who wrote it and how fresh it is, one fact to a column. Shows a review date
 * only when the post has been reviewed; the CMS "updated" stamp changes on every
 * save, so it is not shown as if it were one.
 * TODO(compliance): job title and NMLS #78989 are pending sign-off (lib/site.ts).
 */
export function ArticleFacts({
  post,
}: {
  post: Pick<Post, "date" | "reviewed" | "readingTimeMinutes">;
}) {
  const shown = post.reviewed ?? post.date;
  const facts = [
    {
      value: <time dateTime={isoDate(shown)}>{formatDate(shown)}</time>,
      label: post.reviewed ? "Reviewed" : "Written",
    },
    { value: `${post.readingTimeMinutes} minutes`, label: "Reading time" },
  ];
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-4 border-b border-line py-4 text-sm lg:grid-cols-4">
      <li className="col-span-2">
        <p>{AUTHOR.name}</p>
        <p className="text-ink-dim">
          {AUTHOR.role}, NMLS #{AUTHOR.nmls}
        </p>
      </li>
      {facts.map((f) => (
        <li key={f.label}>
          <p>{f.value}</p>
          <p className="text-ink-dim">{f.label}</p>
        </li>
      ))}
    </ul>
  );
}
