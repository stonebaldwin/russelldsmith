import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT, OPEN_GRAPH, SITE } from "@/lib/site";
import { weekdayName } from "@/lib/ask-russell";
import { formatEventDate, pastEvents, upcomingEvents } from "@/lib/events";
import { NextSessionText } from "@/components/AskRussell";
import { Arrow } from "@/components/Arrow";
import { EventRegistrationForm } from "@/components/EventRegistration";
import { PageHead } from "@/components/PageHead";
import { SectionHead } from "@/components/SectionHead";

/**
 * /events: Russell's in-person events. Every event is an entry in EVENTS
 * (lib/events.ts); registrations are emailed by /api/events/register/.
 */

const TITLE = `Events | ${SITE.name}`;
const DESCRIPTION =
  "Free in-person mortgage classes with Russell Smith for buyers, Realtors, investors and builders, plus a live Q&A online every week.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/events/" },
  openGraph: { ...OPEN_GRAPH, title: TITLE, description: DESCRIPTION, url: "/events/" },
};

export default function EventsPage() {
  const upcoming = upcomingEvents();
  const past = pastEvents();

  return (
    <div id="events" className="wrap stack pb-16 lg:pb-28">
      <PageHead
        title="Events"
        intro={`Free in-person classes when scheduled, and Ask Russell online every ${weekdayName()}.`}
      >
        {upcoming.length > 0 ? (
          <a href="#register" className="btn btn-primary">
            Register
          </a>
        ) : null}
      </PageHead>

      <section aria-labelledby="upcoming-h" className="mt-10! lg:mt-16!">
        <SectionHead id="upcoming-h" title="Coming up" />
        {upcoming.length ? (
          <div className="mt-6 space-y-16">
            {upcoming.map((ev) => {
              const facts = [
                { label: "Date", value: formatEventDate(ev.date) },
                { label: "Time", value: ev.time ?? "To be announced" },
                { label: "Location", value: `${ev.venue ?? "Venue to be announced"}, ${ev.city}` },
              ];
              return (
                <article key={ev.slug} id={ev.slug} className="scroll-mt-24">
                  <h3 className="h-section is-small max-w-[45rem]">{ev.title}</h3>
                  <p className="mt-1 text-ink-dim">{ev.audience}</p>

                  <dl className="cells mt-6 sm:grid-cols-3">
                    {facts.map((f) => (
                      <div key={f.label} className="cell">
                        <dt className="text-ink-dim">{f.label}</dt>
                        <dd className="font-medium">{f.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="cols mt-8 gap-y-8!">
                    <div className="max-w-[35rem] lg:col-span-2 lg:pr-12">
                      <p className="text-lg">{ev.summary}</p>
                      {ev.speakers && ev.speakers.length > 0 ? (
                        <>
                          <h4 className="h-sub mt-6">Speakers</h4>
                          <p className="text-ink-dim">
                            {ev.speakers
                              .map((sp) => (sp.org ? `${sp.name} (${sp.org})` : sp.name))
                              .join(", ")}
                          </p>
                        </>
                      ) : null}
                      {!ev.time || !ev.venue ? (
                        <p className="mt-6 text-ink-dim">
                          Register below and Russell will email you the time and place once
                          they&rsquo;re set.
                        </p>
                      ) : null}
                    </div>
                    <div className="lg:col-span-2">
                      <h4 className="h-sub">What we&rsquo;ll cover</h4>
                      <ul className="rows mt-3 border-t border-line">
                        {ev.topics.map((t) => (
                          <li key={t} className="py-3 text-ink-dim">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="on-dark brand-lines cell mt-6 rounded-sm lg:min-h-80">
            <p className="text-ink-dim">Next online session</p>
            <h3 className="h-section mt-1 text-wrap">
              <NextSessionText />
            </h3>
            <div className="mt-auto pt-12">
              <p className="text-ink-dim">
                No in-person events are scheduled right now. Ask Russell is free and open to
                anyone.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Link href="/ask-russell/" className="btn btn-primary">
                  See how to join
                  <Arrow />
                </Link>
                <Link href="/contact/" className="btn btn-key">
                  Ask about the next event
                  <Arrow />
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      {upcoming.length > 0 ? (
        <section id="register" aria-labelledby="register-h" className="scroll-mt-24">
          <SectionHead id="register-h" title="Register" />
          <div className="cols mt-6 gap-y-10!">
            <div className="max-w-[28rem] lg:col-span-2">
              <p className="text-lg">
                It&rsquo;s free, and registering saves your spot.{" "}
                <span className="dim">
                  If you know someone else who should come, put them on the form and Russell will
                  send an invitation.
                </span>
              </p>
              <p className="mt-6 text-ink-dim">
                Questions? Call or text Russell at{" "}
                <a href={CONTACT.phoneHref} className="link">
                  {CONTACT.phone}
                </a>
                .
              </p>
            </div>
            <div className="lg:col-span-2">
              <EventRegistrationForm events={upcoming} />
            </div>
          </div>
        </section>
      ) : null}

      {past.length > 0 ? (
        <section aria-labelledby="past-h">
          <SectionHead id="past-h" title="Past events" />
          <ul className="rows">
            {past.map((ev) => (
              <li key={ev.slug} className="cols gap-y-1! py-5">
                <p className="h-sub lg:col-span-2">{ev.title}</p>
                <p className="text-ink-dim">{ev.city}</p>
                <p className="text-ink-dim">{formatEventDate(ev.date)}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <p className="max-w-[45rem] text-sm text-ink-dim">
        Events are educational. Information presented is not a commitment to lend. All loans are
        subject to credit approval, underwriting and property eligibility.
      </p>
    </div>
  );
}
