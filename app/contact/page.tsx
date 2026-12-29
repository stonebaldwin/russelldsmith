import type { Metadata } from "next";
import Link from "next/link";
import { AUTHOR, CONTACT, COMPLIANCE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Russell Smith",
  description:
    "Get in touch with Russell Smith to talk through your mortgage questions and homebuying options across NC, SC & VA.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      {/* A face on the page someone is deciding whether to call from. */}
      <div className="grid gap-8 sm:grid-cols-[1fr_220px] sm:items-start">
        <div>
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink">
            Let&rsquo;s talk about your mortgage
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
            Whether you&rsquo;re just getting started or comparing options, {AUTHOR.name} can help
            you understand your options — with no pressure. Serving {AUTHOR.servingArea}.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- local portrait */}
        <img
          src="/media/site/russell-smith-mortgage-lender-nc-sc-va.webp"
          alt={`${AUTHOR.name}, ${AUTHOR.role}`}
          className="w-full rounded-xl border border-line object-cover"
        />
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <a
          href={CONTACT.phoneHref}
          className="block rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Call or text</h2>
          <p className="mt-2 text-lg font-medium text-accent">{CONTACT.phone}</p>
        </a>
        {CONTACT.email && CONTACT.emailHref ? (
          <a
            href={CONTACT.emailHref}
            className="block rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent"
          >
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Email</h2>
            <p className="mt-2 text-lg font-medium break-words text-accent">{CONTACT.email}</p>
          </a>
        ) : (
          <Link
            href="/ask-russell/"
            className="block rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent"
          >
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Weekly live Q&amp;A</h2>
            <p className="mt-2 text-lg font-medium text-accent">Join Ask Russell on Wednesdays &rarr;</p>
          </Link>
        )}
      </div>

      <div className="mt-6 rounded-xl border border-line bg-accent-pale p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <h2 className="font-serif text-xl font-medium text-accent">Run your numbers first</h2>
          <p className="mt-1 text-ink-soft">
            Explore our free mortgage calculators and loan guides before we talk.
          </p>
        </div>
        <Link
          href="/mortgage-calculators/"
          className="mt-4 inline-flex shrink-0 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-2-hover sm:mt-0"
        >
          Open calculators
        </Link>
      </div>

      <p className="mt-6 text-sm text-muted">
        For your security, please do not send Social Security numbers, bank statements, tax returns,
        or other sensitive financial documents through unencrypted text or email.
      </p>

      {/* Individual NMLS #78989 disclosure — pending compliance sign-off (see lib/site.ts). */}
      <p className="mt-8 max-w-2xl text-xs leading-5 text-muted">
        {AUTHOR.name}, {AUTHOR.role} · NMLS #{COMPLIANCE.nmlsId}. {COMPLIANCE.disclaimer}
      </p>
    </div>
  );
}
