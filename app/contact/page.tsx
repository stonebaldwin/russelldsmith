import type { Metadata } from "next";
import Link from "next/link";
import { AUTHOR, CONTACT, COMPLIANCE } from "@/lib/site";
import { weekdayName } from "@/lib/ask-russell";
import { Arrow } from "@/components/Arrow";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = {
  title: { absolute: `Contact ${AUTHOR.name}` },
  description:
    "Call or text Russell Smith at (910) 352-6344 about a home loan in North Carolina, South Carolina or Virginia.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const ways = [
    { label: "Call or text", action: CONTACT.phone, href: CONTACT.phoneHref },
    ...(CONTACT.email && CONTACT.emailHref
      ? [{ label: "Email", action: CONTACT.email, href: CONTACT.emailHref }]
      : []),
    {
      label: `Live on Teams every ${weekdayName()}`,
      action: "Ask Russell",
      href: "/ask-russell/",
    },
    {
      label: "Estimate a payment yourself",
      action: "Mortgage calculators",
      href: "/mortgage-calculators/",
    },
  ];

  return (
    <div className="wrap pb-16 lg:pb-28">
      <PageHead
        title="Contact Russell"
        intro="Call or text about a home loan in North Carolina, South Carolina or Virginia."
      />

      <div className="cols mt-6 gap-y-10!">
        <div className="lg:order-2 lg:col-span-2">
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
          {/* Individual NMLS #78989 disclosure, pending compliance sign-off (see lib/site.ts). */}
          <p className="mt-4 max-w-[35rem] text-sm text-ink-dim">
            {AUTHOR.name}, {AUTHOR.role}, NMLS #{COMPLIANCE.nmlsId}. {COMPLIANCE.disclaimer}
          </p>
        </div>

        {/* A face on the page someone is deciding whether to call from. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- local portrait */}
        <img
          src="/media/site/russell-smith-office-bw-720.webp"
          srcSet="/media/site/russell-smith-office-bw-720.webp 720w, /media/site/russell-smith-office-bw.webp 1080w"
          sizes="(min-width: 1024px) 604px, 100vw"
          width={1080}
          height={1080}
          alt={AUTHOR.name}
          className="aspect-square w-full rounded-sm object-cover lg:col-span-2"
        />
      </div>
    </div>
  );
}
