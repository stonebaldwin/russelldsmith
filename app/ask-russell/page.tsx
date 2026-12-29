import type { Metadata } from "next";
import { AUTHOR } from "@/lib/site";
import { ASK_RUSSELL, EXAMPLE_QUESTIONS, slotLabel, sortedRecordings } from "@/lib/ask-russell";
import {
  CalendarOptions,
  JoinButton,
  NextSessionText,
  RecordingCard,
  RegistrationForm,
} from "@/components/AskRussell";

/**
 * /ask-russell: the permanent home of Russell's weekly live Teams Q&A for
 * bankers, Realtors, investors, CPAs and other partners. Register, put the
 * weekly series on your calendar, join, and watch past sessions.
 *
 * Everything about the meeting (join link, weekly slot, form endpoint) lives in
 * the ASK_RUSSELL config in lib/ask-russell.ts; recordings are the RECORDINGS
 * array in the same file.
 */

const TITLE = "Ask Russell — Weekly Live Mortgage Q&A | Russell Smith";
const DESCRIPTION =
  "A free weekly live Q&A on Microsoft Teams for bankers, Realtors, investors, CPAs, and real-estate partners. Bring any mortgage scenario and get a straight answer from Russell Smith.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/ask-russell/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/ask-russell/" },
};

const STEPS = [
  {
    title: "Register once",
    body: "Tell us who you are and, if you like, the scenario you want Russell to tackle.",
  },
  {
    title: "Put the series on your calendar",
    body: "One entry covers every weekly session, with reminders.",
  },
  {
    title: "Join live and ask",
    body: "Bring your question to the call, or send it on the form ahead of time.",
  },
];

const FAQ = [
  { q: "Is it free?", a: "Yes. There is no cost to attend or to submit a question." },
  {
    q: "Do I need a Teams account or the app?",
    a: "No. The join link opens in your web browser, with no account or download required.",
  },
  {
    q: "Can I submit a question without attending?",
    a: "Yes. Add it to the registration form and Russell will cover it on the call. The recording is posted here afterward.",
  },
  {
    q: "Will sessions be recorded?",
    a: "Yes. Sessions are recorded and posted on this page, so you can catch up on any you miss.",
  },
];

const WRAP = "mx-auto max-w-6xl px-4 sm:px-6";
const ROW =
  "grid scroll-mt-20 gap-6 border-t border-line py-12 lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-16 lg:py-16";

export default function AskRussellPage() {
  const recordings = sortedRecordings();

  return (
    <div id="ask-russell">
      <section className="on-dark bg-accent-deep text-white">
        <div className={`${WRAP} grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-16 lg:py-16`}>
          <div>
            <h1 className="h-page">Ask Russell</h1>
            <p className="lead mt-4 max-w-2xl text-accent-light!">
              A free weekly live Q&amp;A for bankers, Realtors, investors, CPAs and other
              real-estate partners. Bring any mortgage scenario and get a straight answer from{" "}
              {AUTHOR.name}, {AUTHOR.role}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <JoinButton className="btn-on-dark" />
              <a href="#register" className="btn btn-outline-on-dark">
                Register
              </a>
              <a href="#calendar" className="btn btn-outline-on-dark">
                Add to your calendar
              </a>
            </div>
          </div>
          <dl className="self-start border-t border-line-dark text-base">
            <div className="border-b border-line-dark py-3.5">
              <dt className="text-mist">Next session</dt>
              <dd className="mt-0.5 text-lg font-semibold">
                <NextSessionText />
              </dd>
            </div>
            <div className="border-b border-line-dark py-3.5">
              <dt className="text-mist">Length</dt>
              <dd className="mt-0.5 text-lg font-semibold">{ASK_RUSSELL.DURATION_MINUTES} minutes</dd>
            </div>
            <div className="border-b border-line-dark py-3.5">
              <dt className="text-mist">Where</dt>
              <dd className="mt-0.5 text-lg font-semibold">Microsoft Teams, in your browser</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className={`${WRAP} pb-6`}>
        <section aria-labelledby="how" className={`${ROW} border-t-0`}>
          <h2 id="how" className="h-section">
            How it works
          </h2>
          <div>
            <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <h3 className="text-lg font-semibold text-ink">
                    <span className="num">{i + 1}.</span> {s.title}
                  </h3>
                  <p className="mt-1 text-base text-ink-soft">{s.body}</p>
                </li>
              ))}
            </ol>

            <h3 className="h-sub mt-12">Who it&rsquo;s for</h3>
            <p className="mt-2 max-w-2xl text-lg text-ink-soft">
              Bankers, Realtors, investors, CPAs, financial advisors, and anyone else who helps
              clients buy, sell or finance real estate. If a mortgage question is holding up a deal
              or a conversation, bring it.
            </p>

            <h3 className="h-sub mt-12">Questions like these</h3>
            <ul className="mt-3 border-b border-line">
              {EXAMPLE_QUESTIONS.map((q) => (
                <li key={q} className="border-t border-line py-3.5 text-lg text-ink-soft">
                  {q}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="calendar" aria-labelledby="calendar-h" className={ROW}>
          <h2 id="calendar-h" className="h-section">
            Add it to your calendar
          </h2>
          <div>
            <p className="max-w-2xl text-lg text-ink-soft">
              One entry covers every session, {slotLabel()}, with the join link inside and reminders
              a day and an hour before.
            </p>
            <div className="mt-6">
              <CalendarOptions />
            </div>
          </div>
        </section>

        <section id="register" aria-labelledby="register-h" className={ROW}>
          <h2 id="register-h" className="h-section">
            Register
          </h2>
          <div>
            <p className="max-w-2xl text-lg text-ink-soft">
              Registration is optional, and the join link above works without it. Registering lets
              Russell know you&rsquo;re coming and gives you a place to send your question in
              advance.
            </p>
            <div className="mt-7 max-w-2xl">
              <RegistrationForm />
            </div>
          </div>
        </section>

        <section aria-labelledby="recordings-h" className={ROW}>
          <h2 id="recordings-h" className="h-section">
            Previous sessions
          </h2>
          <div>
            {recordings.length ? (
              <div className="grid gap-12">
                {recordings.map((r) => (
                  <RecordingCard key={`${r.date}-${r.title}`} recording={r} />
                ))}
              </div>
            ) : (
              <p className="max-w-2xl text-lg text-ink-soft">
                No recordings are posted yet. When one is, it will appear here with the questions it
                covers.
              </p>
            )}
            <p className="mt-4 max-w-2xl text-base text-muted">
              Sessions are general education, not financial or legal advice for your specific
              situation.
            </p>
          </div>
        </section>

        <section aria-labelledby="faq-h" className={ROW}>
          <h2 id="faq-h" className="h-section">
            Before you join
          </h2>
          <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {FAQ.map((f) => (
              <div key={f.q}>
                <dt className="text-lg font-semibold text-ink">{f.q}</dt>
                <dd className="mt-1 text-base text-ink-soft">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
