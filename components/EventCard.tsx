import Link from "next/link";
import { formatEventDate, type SiteEvent } from "@/lib/events";

/** Compact event teaser for the homepage. Links to the event on /events/. */
export function EventTeaser({ event }: { event: SiteEvent }) {
  return (
    <li>
      <Link href={`/events/#${event.slug}`} className="row lg:grid-cols-4 lg:py-5">
        <h3 className="h-sub text-pretty lg:col-span-2 lg:pr-12">{event.title}</h3>
        <p className="text-ink-dim">{event.audience}</p>
        <p className="text-ink-dim">
          <time dateTime={event.date}>{formatEventDate(event.date)}</time>, {event.city}
          {event.time ? `, ${event.time}` : ""}
        </p>
      </Link>
    </li>
  );
}
