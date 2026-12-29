import type { Metadata } from "next";
import Link from "next/link";
import { AUTHOR, CONTACT, COMPLIANCE } from "@/lib/site";
import { weekdayName } from "@/lib/ask-russell";

export const metadata: Metadata = {
  title: "Contact Russell Smith",
  description:
    "Get in touch with Russell Smith to talk through your mortgage questions and homebuying options across NC, SC & VA.",
  alternates: { canonical: "/contact/" },
};

const ACTION_LINK =
  "font-serif text-[1.375rem] leading-snug font-semibold text-accent-2 underline decoration-1 underline-offset-4 hover:text-accent-deep hover:decoration-2";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:pt-16 lg:pb-24">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-20">
        <div>
          <h1 className="h-page">Let&rsquo;s talk about your mortgage</h1>
          <p className="lead mt-4 max-w-[34em]">
            Whether you&rsquo;re just getting started or comparing options, {AUTHOR.name} can help
            you understand what applies to you, with no pressure. Serving {AUTHOR.servingArea}.
          </p>

          <ul className="mt-10 border-b border-line">
            <li className="border-t border-line py-5">
              <h2 className="text-base text-muted">Call or text</h2>
              <p className="mt-1">
                <a href={CONTACT.phoneHref} className={`${ACTION_LINK} text-[1.75rem]!`}>
                  {CONTACT.phone}
                </a>
              </p>
            </li>
            {CONTACT.email && CONTACT.emailHref ? (
              <li className="border-t border-line py-5">
                <h2 className="text-base text-muted">Email</h2>
                <p className="mt-1">
                  <a href={CONTACT.emailHref} className={`${ACTION_LINK} break-words`}>
                    {CONTACT.email}
                  </a>
                </p>
              </li>
            ) : null}
            <li className="border-t border-line py-5">
              <h2 className="text-base text-muted">Ask in a live session</h2>
              <p className="mt-1">
                <Link href="/ask-russell/" className={ACTION_LINK}>
                  Join Ask Russell on {weekdayName()}s
                </Link>
              </p>
            </li>
            <li className="border-t border-line py-5">
              <h2 className="text-base text-muted">Not ready to talk yet</h2>
              <p className="mt-1">
                <Link href="/mortgage-calculators/" className={ACTION_LINK}>
                  Run your own numbers first
                </Link>
              </p>
            </li>
          </ul>

          <p className="mt-8 max-w-2xl text-base text-ink-soft">
            For your security, please do not send Social Security numbers, bank statements, tax
            returns, or other sensitive financial documents through unencrypted text or email.
          </p>
        </div>

        {/* A face on the page someone is deciding whether to call from. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- local portrait */}
        <img
          src="/media/site/russell-smith-mortgage-lender-nc-sc-va.webp"
          width={1000}
          height={1334}
          alt={`${AUTHOR.name}, ${AUTHOR.role}`}
          className="aspect-[4/5] w-full max-w-sm rounded-sm object-cover lg:max-w-none"
        />
      </div>

      {/* Individual NMLS #78989 disclosure, pending compliance sign-off (see lib/site.ts). */}
      <p className="mt-12 max-w-3xl border-t border-line pt-6 text-sm text-muted">
        {AUTHOR.name}, {AUTHOR.role}, NMLS #{COMPLIANCE.nmlsId}. {COMPLIANCE.disclaimer}
      </p>
    </div>
  );
}
