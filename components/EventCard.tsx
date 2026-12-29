import Link from "next/link";
import { formatEventDate, type SiteEvent } from "@/lib/events";

/** Compact event teaser for the homepage. Links to the event on /events/. */
export function EventTeaser({ event }: { event: SiteEvent }) {
  return (
    <article className="border-t border-line pt-5">
      <p className="text-base text-muted">
        <time dateTime={event.date}>{formatEventDate(event.date)}</time>, {event.city}
        {event.time ? `, ${event.time}` : ""}
      </p>
      <h3 className="h-sub mt-1">
        <Link
          href={`/events/#${event.slug}`}
          className="text-accent-2 underline decoration-1 underline-offset-4 hover:text-accent-deep hover:decoration-2"
        >
          {event.title}
        </Link>
      </h3>
      <p className="mt-2 max-w-3xl text-lg text-ink-soft">{event.summary}</p>
    </article>
  );
}
