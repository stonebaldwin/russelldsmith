import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT } from "@/lib/site";
import { formatEventDate, pastEvents, upcomingEvents } from "@/lib/events";
import { NextSessionText } from "@/components/AskRussell";
import { EventRegistrationForm } from "@/components/EventRegistration";

/**
 * /events: Russell's in-person events. Every event is an entry in EVENTS
 * (lib/events.ts); registrations are emailed by /api/events/register/.
 */

const TITLE = "Events | Russell Smith";
const DESCRIPTION =
  "Free in-person mortgage sessions with Russell Smith for buyers, Realtors, investors and builders, plus a weekly live Q&A online.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/events/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/events/" },
};

const WRAP = "mx-auto max-w-6xl px-4 sm:px-6";
const ROW =
  "grid scroll-mt-20 gap-6 border-t border-line py-12 lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-16 lg:py-16";

export default function EventsPage() {
  const upcoming = upcomingEvents();
  const past = pastEvents();

  return (
    <div id="events">
      <header className={`${WRAP} py-12 lg:py-16`}>
        <h1 className="h-page">Events</h1>
        <p className="lead mt-4 max-w-2xl">
          Free sessions on how mortgage financing works. In person when one is scheduled, and online
          every week.
        </p>
        {upcoming.length > 0 ? (
          <a href="#register" className="btn btn-primary mt-7">
            Register
          </a>
        ) : null}
      </header>

      <div className={`${WRAP} pb-6`}>
        <section aria-labelledby="upcoming-h" className={ROW}>
          <h2 id="upcoming-h" className="h-section">
            Coming up
          </h2>
          {upcoming.length ? (
            <div className="space-y-16">
              {upcoming.map((ev) => (
                <article key={ev.slug} id={ev.slug} className="scroll-mt-24">
                  <p className="text-base text-muted">{ev.audience}</p>
                  <h3 className="mt-1 font-serif text-[1.75rem] leading-tight font-semibold text-accent-deep">
                    {ev.title}
                  </h3>

                  <dl className="mt-6 grid gap-x-8 border-b border-line sm:grid-cols-3 sm:border-y">
                    <div className="border-t border-line py-3.5 sm:border-t-0">
                      <dt className="text-base text-muted">Date</dt>
                      <dd className="mt-0.5 font-semibold text-ink">{formatEventDate(ev.date)}</dd>
                    </div>
                    <div className="border-t border-line py-3.5 sm:border-t-0">
                      <dt className="text-base text-muted">Time</dt>
                      <dd className="mt-0.5 font-semibold text-ink">
                        {ev.time ?? "To be announced"}
                      </dd>
                    </div>
                    <div className="border-t border-line py-3.5 sm:border-t-0">
                      <dt className="text-base text-muted">Location</dt>
                      <dd className="mt-0.5 font-semibold text-ink">
                        {ev.venue ?? "Venue to be announced"}
                        <br />
                        {ev.city}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-6 max-w-2xl text-lg text-ink-soft">{ev.summary}</p>

                  <h4 className="mt-8 text-lg font-semibold text-ink">What we&rsquo;ll cover</h4>
                  <ul className="mt-2 max-w-2xl list-disc space-y-1.5 pl-5 text-lg text-ink-soft marker:text-muted">
                    {ev.topics.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>

                  {ev.speakers && ev.speakers.length > 0 ? (
                    <>
                      <h4 className="mt-8 text-lg font-semibold text-ink">Speakers</h4>
                      <p className="mt-1 text-lg text-ink-soft">
                        {ev.speakers
                          .map((sp) => (sp.org ? `${sp.name} (${sp.org})` : sp.name))
                          .join(", ")}
                      </p>
                    </>
                  ) : null}

                  {!ev.time || !ev.venue ? (
                    <p className="mt-6 max-w-2xl text-base text-ink-soft">
                      Register below and Russell will email you the exact time and venue as soon as
                      they&rsquo;re set.
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl">
              <p className="text-lg text-ink-soft">
                Nothing in person is scheduled right now. Ask Russell runs online every week, and
                anyone can join. The next session is <NextSessionText className="font-semibold text-ink" />.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
                <Link href="/ask-russell/" className="btn btn-primary">
                  See how to join
                </Link>
                <Link href="/contact/" className="link inline-flex min-h-11 items-center font-medium">
                  Ask about the next event
                </Link>
              </div>
            </div>
          )}
        </section>

        {upcoming.length > 0 ? (
          <section id="register" aria-labelledby="register-h" className={ROW}>
            <h2 id="register-h" className="h-section">
              Register
            </h2>
            <div className="max-w-2xl">
              <p className="text-lg text-ink-soft">
                Attendance is free, and registering saves your spot. If you know someone else who
                would get value from this, tell us below and Russell will send them an invitation.
              </p>
              <div className="mt-7">
                <EventRegistrationForm events={upcoming} />
              </div>
              <p className="mt-6 text-base text-ink-soft">
                Questions? Call or text Russell at{" "}
                <a href={CONTACT.phoneHref} className="link">
                  {CONTACT.phone}
                </a>
                .
              </p>
            </div>
          </section>
        ) : null}

        {past.length > 0 ? (
          <section aria-labelledby="past-h" className={ROW}>
            <h2 id="past-h" className="h-section">
              Past events
            </h2>
            <ul className="border-b border-line">
              {past.map((ev) => (
                <li key={ev.slug} className="border-t border-line py-4">
                  <p className="text-lg font-semibold text-ink">{ev.title}</p>
                  <p className="mt-0.5 text-base text-muted">
                    {formatEventDate(ev.date)}, {ev.city}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <p className="max-w-2xl border-t border-line py-8 text-base text-muted">
          Events are educational. Information presented is not a commitment to lend. All loans are
          subject to credit approval, underwriting and property eligibility.
        </p>
      </div>
    </div>
  );
}
