import { cn } from "@/lib/cn";
import { AUTHOR } from "@/lib/site";
import type { Post } from "@/lib/content";
import { formatDate, isoDate } from "@/lib/format";

/**
 * Who wrote it, how fresh it is and what it rests on: one fact to a column,
 * divided by hairlines. Shows a review date only when the post has been reviewed;
 * the CMS "updated" stamp changes on every save, so it is not shown as one.
 * TODO(compliance): job title and NMLS #78989 are pending sign-off (lib/site.ts).
 */
export function ArticleFacts({
  post,
}: {
  post: Pick<Post, "date" | "reviewed" | "readingTimeMinutes" | "sources">;
}) {
  const shown = post.reviewed ?? post.date;
  const sources = post.sources.length;
  return (
    <ul className="grid grid-cols-2 gap-x-6 border-b border-line lg:grid-cols-4">
      <li
        className={cn(
          "col-span-2 flex items-center gap-4 py-3.5 max-lg:border-b lg:py-3 max-lg:border-line",
          sources ? "lg:col-span-1" : null,
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- small static headshot */}
        <img
          src={AUTHOR.studioPhoto}
          alt=""
          width={48}
          height={48}
          className="size-12 shrink-0 rounded-sm"
        />
        <div>
          <p className="font-medium lg:leading-5">{AUTHOR.name}</p>
          <p className="text-sm text-ink-dim">
            <span className="lg:block">
              {AUTHOR.role}
              <span className="lg:hidden">,</span>
            </span>{" "}
            <span className="whitespace-nowrap">NMLS #{AUTHOR.nmls}</span>
          </p>
        </div>
      </li>
      <Fact label={post.reviewed ? "Reviewed" : "Written"} className="lg:-ml-6 lg:border-l lg:pl-6">
        <time dateTime={isoDate(shown)}>{formatDate(shown)}</time>
      </Fact>
      <Fact label="Reading time" className="-ml-6 border-l pl-6">
        {post.readingTimeMinutes} {post.readingTimeMinutes === 1 ? "minute" : "minutes"}
      </Fact>
      {sources ? (
        <Fact
          label="Sources"
          className="max-lg:col-span-2 max-lg:border-t lg:-ml-6 lg:border-l lg:pl-6"
        >
          <a href="#sources-h" className="link inline-block">
            {sources} listed below
          </a>
        </Fact>
      ) : null}
    </ul>
  );
}

function Fact({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <li className={cn("flex flex-col justify-center border-line py-3.5", className)}>
      <p className="text-sm text-ink-dim">{label}</p>
      <p className="font-medium">{children}</p>
    </li>
  );
}
