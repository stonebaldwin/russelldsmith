"use client";

import { useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { Arrow } from "./Arrow";
import {
  ASK_RUSSELL,
  buildIcs,
  formatSession,
  googleCalendarUrl,
  hasJoinUrl,
  nextSession,
  slotLabel,
  youTubeId,
  type Recording,
} from "@/lib/ask-russell";
import { PlayLabel } from "./PlayLabel";

/**
 * Client pieces of /ask-russell/. The next-session date is computed in the
 * browser (the page is statically built, so a server-rendered date would go
 * stale); before hydration it falls back to the standing slot label.
 */

let loadedAt: number | undefined;
const noSubscribe = () => () => {};

/** Current time, read once on the client; null during server render. */
function useNow() {
  return useSyncExternalStore(
    noSubscribe,
    () => (loadedAt ??= Date.now()),
    () => null,
  );
}

function useSession() {
  const now = useNow();
  return now === null ? null : nextSession(now);
}

export function NextSessionText({ className }: { className?: string }) {
  const session = useSession();
  if (!session) return <span className={className}>{slotLabel()}</span>;
  // Lines break after the weekday and before the time, never inside a date.
  const [date, time] = formatSession(session.start).split(" at ");
  const [weekday, day] = date.split(/, (.*)/);
  return (
    <span className={cn("text-wrap", className)}>
      {session.live ? "Live now: " : ""}
      {weekday}, <span className="whitespace-nowrap">{day}</span>{" "}
      <span className="whitespace-nowrap">at {time}</span>
    </span>
  );
}

export function JoinButton({ className }: { className?: string }) {
  if (!hasJoinUrl()) {
    return (
      <span aria-disabled="true" className={cn("btn cursor-default", className)}>
        Join link coming soon
      </span>
    );
  }
  return (
    <a
      href={ASK_RUSSELL.TEAMS_JOIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("btn", className)}
    >
      Join the meeting
      <Arrow out />
    </a>
  );
}

function downloadIcs() {
  const session = nextSession();
  const blob = new Blob([buildIcs(session)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "ask-russell-weekly.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Google, Outlook and Apple: the weekly series, all from the one config. */
export function CalendarOptions() {
  const session = useSession();
  return (
    <div className="flex flex-wrap gap-2">
      <a
        href={session ? googleCalendarUrl(session) : undefined}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-key"
      >
        Google Calendar
        <Arrow out />
      </a>
      <button type="button" onClick={downloadIcs} className="btn btn-key cursor-pointer">
        Outlook (.ics)
      </button>
      <button type="button" onClick={downloadIcs} className="btn btn-key cursor-pointer">
        Apple Calendar (.ics)
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Registration                                                        */
/* ------------------------------------------------------------------ */

const ROLES = ["Banker", "Realtor", "Investor", "CPA", "Other"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Errors = Partial<Record<"firstName" | "lastName" | "email" | "role", string>>;

export function RegistrationForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      firstName: String(fd.get("firstName") ?? "").trim(),
      lastName: String(fd.get("lastName") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      role: String(fd.get("role") ?? ""),
      company: String(fd.get("company") ?? "").trim(),
      question: String(fd.get("question") ?? "").trim(),
      reminders: fd.get("reminders") === "on",
      website: String(fd.get("website") ?? ""), // honeypot
    };
    const next: Errors = {};
    if (!data.firstName) next.firstName = "Please enter your first name.";
    if (!data.lastName) next.lastName = "Please enter your last name.";
    if (!EMAIL_RE.test(data.email)) next.email = "Please enter a valid email address.";
    if (!data.role) next.role = "Please choose one.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    // Registration is informational, never a gate: with no endpoint configured
    // the success state still shows.
    if (!ASK_RUSSELL.FORM_ENDPOINT) {
      setStatus("done");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(ASK_RUSSELL.FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-sm bg-card p-6">
        <h3 className="h-sub">You&rsquo;re registered for Ask Russell</h3>
        <p className="mt-1">
          Next session: <NextSessionText className="font-medium" />
        </p>
        <p className="mt-3 text-ink-dim">
          Put the weekly series on your calendar so you don&rsquo;t miss it.
        </p>
        <div className="mt-5">
          <JoinButton className="btn-primary" />
        </div>
        <div className="mt-5">
          <CalendarOptions />
        </div>
      </div>
    );
  }

  const fieldError = (name: keyof Errors) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1 text-danger">
        {errors[name]}
      </p>
    ) : null;
  const aria = (name: keyof Errors) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="relative">
      {status === "error" && (
        <div role="alert" className="mb-6 rounded-sm border border-danger p-6">
          <p className="font-medium">Sorry, your registration didn&rsquo;t go through.</p>
          <p className="mt-1 text-ink-dim">
            You don&rsquo;t need to register to attend. The next session is{" "}
            <NextSessionText />.
          </p>
          <div className="mt-3">
            <JoinButton className="btn-primary" />
          </div>
        </div>
      )}
      {/* Spam trap: hidden from people and screen readers; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="ar-website">Website</label>
        <input id="ar-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="ar-first" className="field-label">
            First name <span className="font-normal text-ink-dim">(required)</span>
          </label>
          <input id="ar-first" name="firstName" autoComplete="given-name" required className="field" {...aria("firstName")} />
          {fieldError("firstName")}
        </div>
        <div>
          <label htmlFor="ar-last" className="field-label">
            Last name <span className="font-normal text-ink-dim">(required)</span>
          </label>
          <input id="ar-last" name="lastName" autoComplete="family-name" required className="field" {...aria("lastName")} />
          {fieldError("lastName")}
        </div>
        <div>
          <label htmlFor="ar-email" className="field-label">
            Email <span className="font-normal text-ink-dim">(required)</span>
          </label>
          <input id="ar-email" name="email" type="email" autoComplete="email" inputMode="email" required className="field" {...aria("email")} />
          {fieldError("email")}
        </div>
        <div>
          <label htmlFor="ar-role" className="field-label">
            I am a&hellip; <span className="font-normal text-ink-dim">(required)</span>
          </label>
          <select id="ar-role" name="role" required defaultValue="" className="field" {...aria("role")}>
            <option value="" disabled>
              Choose one
            </option>
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          {fieldError("role")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="ar-company" className="field-label">
            Company <span className="font-normal text-ink-dim">(optional)</span>
          </label>
          <input id="ar-company" name="company" autoComplete="organization" className="field" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="ar-question" className="field-label">
            Your question for Russell <span className="font-normal text-ink-dim">(optional)</span>
          </label>
          <textarea
            id="ar-question"
            name="question"
            rows={4}
            placeholder="Please leave out names and personal details."
            className="field"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-ink-dim">
            <input
              type="checkbox"
              name="reminders"
              defaultChecked
              className="mt-0.5 h-5 w-5 shrink-0 accent-brand"
            />
            <span>Email me reminders about Ask Russell sessions</span>
          </label>
        </div>
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-primary mt-8 w-full cursor-pointer disabled:cursor-default sm:w-auto"
      >
        {status === "sending" ? "Registering…" : "Register"}
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Recordings                                                          */
/* ------------------------------------------------------------------ */

const YT_ORIGIN = "https://www.youtube-nocookie.com";

/** Thumbnail first; the iframe only loads when the viewer presses play. */
function RecordingVideo({ url, title }: { url: string; title: string }) {
  const [started, setStarted] = useState(false);
  const id = youTubeId(url);

  if (id) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-sm bg-black">
        {started ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`${YT_ORIGIN}/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setStarted(true)}
            aria-label={`Play recording: ${title}`}
            className="group absolute inset-0 h-full w-full cursor-pointer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- YouTube CDN thumbnail */}
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
            <PlayLabel>Play recording</PlayLabel>
          </button>
        )}
      </div>
    );
  }

  if (/\.(mp4|webm|m4v)(\?|$)/i.test(url)) {
    return (
      <video controls preload="none" className="aspect-video w-full rounded-sm bg-black">
        <source src={url} />
      </video>
    );
  }

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="link">
      Watch the recording
    </a>
  );
}

export function RecordingCard({ recording }: { recording: Recording }) {
  const [y, m, d] = recording.date.split("-").map(Number);
  const dateLabel = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(Date.UTC(y, m - 1, d));
  return (
    <article>
      <RecordingVideo url={recording.videoUrl} title={recording.title} />
      <p className="mt-4 text-ink-dim">
        <time dateTime={recording.date}>{dateLabel}</time>
      </p>
      <h3 className="h-sub">{recording.title}</h3>
      {recording.questionsCovered.length > 0 && (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-dim">
          {recording.questionsCovered.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      )}
      {recording.notesUrl && (
        <a
          href={recording.notesUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link mt-3 inline-block"
        >
          Session notes
        </a>
      )}
    </article>
  );
}
