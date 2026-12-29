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
import { PageHead } from "@/components/PageHead";
import { SectionHead } from "@/components/SectionHead";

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

export default function AskRussellPage() {
  const recordings = sortedRecordings();

  return (
    <div id="ask-russell" className="wrap stack pb-16 lg:pb-28">
      <div>
        <PageHead
          title="Ask Russell"
          intro={
            <>
              A free weekly live Q&amp;A for bankers, Realtors, investors, CPAs and other real-estate
              partners. Bring any mortgage scenario and get a straight answer from {AUTHOR.name},{" "}
              {AUTHOR.role}.
            </>
          }
        >
          <a href="#register" className="btn btn-primary">
            Register
          </a>
          <a href="#calendar" className="btn btn-key">
            Add to your calendar
          </a>
        </PageHead>

        <div className="cells mt-6 lg:grid-cols-4">
          <div className="on-dark cell lg:col-span-2 lg:min-h-72">
            <p className="text-ink-dim">Next session</p>
            <p className="h-section mt-1 text-wrap">
              <NextSessionText />
            </p>
            <div className="mt-auto pt-12">
              <JoinButton className="btn-primary" />
            </div>
          </div>
          <div className="cell justify-between gap-6">
            <p className="text-ink-dim">Length</p>
            <p className="h-section is-small">{ASK_RUSSELL.DURATION_MINUTES} minutes</p>
          </div>
          <div className="cell justify-between gap-6">
            <p className="text-ink-dim">Where</p>
            <p className="h-section is-small">Microsoft Teams, in your browser</p>
          </div>
        </div>
      </div>

      <section aria-labelledby="how">
        <SectionHead id="how" title="How it works" />
        <ol className="rows">
          {STEPS.map((s) => (
            <li key={s.title} className="cols gap-y-1! py-5">
              <h3 className="h-sub lg:col-span-2">{s.title}</h3>
              <p className="text-ink-dim lg:col-span-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="who">
        <SectionHead id="who" title="Who it&rsquo;s for" />
        <div className="cols mt-6 gap-y-10!">
          <p className="max-w-[28rem] text-lg lg:col-span-2">
            Bankers, Realtors, investors, CPAs, financial advisors, and anyone else who helps clients
            buy, sell or finance real estate.{" "}
            <span className="dim">
              If a mortgage question is holding up a deal or a conversation, bring it.
            </span>
          </p>
          <div className="lg:col-span-2">
            <h3 className="h-sub">Questions like these</h3>
            <ul className="ticks mt-4 space-y-3 text-ink-dim">
              {EXAMPLE_QUESTIONS.map((q) => (
                <li key={q} className="lg:pl-0! lg:before:-left-6!">
                  {q}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="calendar" aria-labelledby="calendar-h" className="scroll-mt-24">
        <SectionHead id="calendar-h" title="Add it to your calendar" />
        <div className="cols mt-6">
          <p className="max-w-[28rem] text-lg lg:col-span-2">
            One entry covers every session, {slotLabel()}, with the join link inside and reminders a
            day and an hour before.
          </p>
          <div className="lg:col-span-2">
            <CalendarOptions />
          </div>
        </div>
      </section>

      <section id="register" aria-labelledby="register-h" className="scroll-mt-24">
        <SectionHead id="register-h" title="Register" />
        <div className="cols mt-6 gap-y-10!">
          <p className="max-w-[28rem] text-lg lg:col-span-2">
            Registration is optional, and the join link above works without it.{" "}
            <span className="dim">
              Registering lets Russell know you&rsquo;re coming and gives you a place to send your
              question in advance.
            </span>
          </p>
          <div className="lg:col-span-2">
            <RegistrationForm />
          </div>
        </div>
      </section>

      <section aria-labelledby="recordings-h">
        <SectionHead id="recordings-h" title="Previous sessions" />
        {recordings.length ? (
          <div className="mt-6 grid gap-x-6 gap-y-12 lg:grid-cols-2">
            {recordings.map((r) => (
              <RecordingCard key={`${r.date}-${r.title}`} recording={r} />
            ))}
          </div>
        ) : (
          <p className="mt-6 max-w-[35rem] text-lg">
            No recordings are posted yet.{" "}
            <span className="dim">
              When one is, it will appear here with the questions it covers.
            </span>
          </p>
        )}
        <p className="mt-6 text-sm text-ink-dim">
          Sessions are general education, not financial or legal advice for your specific situation.
        </p>
      </section>

      <section aria-labelledby="faq-h">
        <SectionHead id="faq-h" title="Before you join" />
        <dl className="rows">
          {FAQ.map((f) => (
            <div key={f.q} className="cols gap-y-1! py-5">
              <dt className="h-sub lg:col-span-2">{f.q}</dt>
              <dd className="text-ink-dim lg:col-span-2">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
