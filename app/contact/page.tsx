import type { Metadata } from "next";
import Link from "next/link";
import { AUTHOR, CONTACT, COMPLIANCE } from "@/lib/site";
import { weekdayName } from "@/lib/ask-russell";
import { Arrow } from "@/components/Arrow";

export const metadata: Metadata = {
  title: "Contact Russell Smith",
  description:
    "Call or text Russell Smith at (910) 352-6344 about a home loan in North Carolina, South Carolina or Virginia.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const ways = [
    ...(CONTACT.email && CONTACT.emailHref
      ? [{ label: "Email", action: CONTACT.email, href: CONTACT.emailHref }]
      : []),
    {
      label: `Live on Teams every ${weekdayName()}`,
      action: "Ask Russell",
      href: "/ask-russell/",
    },
    {
      label: "Check a payment",
      action: "Mortgage calculators",
      href: "/mortgage-calculators/",
    },
  ];

  return (
    <div className="wrap pb-16 lg:pb-28">
      <div className="profile-intro contact-intro">
        <div>
          <h1 className="h-page">Contact Russell</h1>
          <p className="mt-5 max-w-[31rem] text-[1.125rem] leading-relaxed">
            My number is{" "}
            <a className="link whitespace-nowrap" href={CONTACT.phoneHref}>{CONTACT.phone}</a>.
            If you’ve found a house, send me the listing. Still looking? Tell me where
            you’d like to live and what you’d like to pay each month.
          </p>
          <div className="mt-6 mb-8 flex flex-wrap gap-3">
            <a className="btn btn-primary btn-large" href={CONTACT.phoneHref}>Call Russell</a>
            <a className="btn btn-key btn-large" href={CONTACT.phoneHref.replace("tel:", "sms:")}>Send a text</a>
          </div>
          <ul className="rows border-t border-line">
            {ways.map((w) => (
              <li key={w.href}>
                <Link
                  href={w.href}
                  className="row grid-cols-[minmax(0,1fr)_auto]! items-center gap-x-4! py-5!"
                >
                  <div>
                    <h2 className="text-ink-dim">{w.label}</h2>
                    <p className="h-section is-small">{w.action}</p>
                  </div>
                  <Arrow className="text-ink-dim" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[35rem] text-sm text-ink-dim">
            Please don&rsquo;t text or email your Social Security number, bank statements or tax
            returns. Regular text and email aren&rsquo;t secure.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- local portrait */}
        <img
          src="/media/site/russell-smith-portrait-bw-720.webp"
          srcSet="/media/site/russell-smith-portrait-bw-720.webp 720w, /media/site/russell-smith-portrait-bw-1200.webp 1200w"
          sizes="(min-width: 960px) 480px, 100vw"
          width={1985}
          height={1650}
          alt={AUTHOR.name}
          className="office-photo object-[100%_center]!"
        />
      </div>
      <p className="border-t border-line pt-6 text-sm text-ink-dim">
        {AUTHOR.name}, {AUTHOR.role}, NMLS #{COMPLIANCE.nmlsId}. {COMPLIANCE.disclaimer}
      </p>
    </div>
  );
}
