import type { Metadata } from "next";
import Link from "next/link";
import { AUTHOR, CONTACT, COMPLIANCE } from "@/lib/site";
import { weekdayName } from "@/lib/ask-russell";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = {
  title: "Contact Russell Smith",
  description:
    "Get in touch with Russell Smith to talk through your mortgage questions and homebuying options across NC, SC & VA.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const ways = [
    { label: "Call or text", action: CONTACT.phone, href: CONTACT.phoneHref },
    ...(CONTACT.email && CONTACT.emailHref
      ? [{ label: "Email", action: CONTACT.email, href: CONTACT.emailHref }]
      : []),
    {
      label: "Ask in a live session",
      action: `Join Ask Russell on ${weekdayName()}s`,
      href: "/ask-russell/",
    },
    {
      label: "Not ready to talk yet",
      action: "Run your own numbers first",
      href: "/mortgage-calculators/",
    },
  ];

  return (
    <div className="wrap pb-16 lg:pb-28">
      <PageHead
        title="Let&rsquo;s talk about your mortgage"
        intro={
          <>
            Whether you&rsquo;re just getting started or comparing options, {AUTHOR.name} can help
            you understand what applies to you, with no pressure. Serving {AUTHOR.servingArea}.
          </>
        }
      />

      <div className="cols gap-y-10!">
        <div className="lg:order-2 lg:col-span-2">
          <ul className="rows">
            {ways.map((w) => (
              <li key={w.href}>
                <Link href={w.href} className="row py-5!">
                  <h2 className="text-ink-dim">{w.label}</h2>
                  <p className="h-section is-small">{w.action}</p>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[35rem] text-sm text-ink-dim">
            For your security, please do not send Social Security numbers, bank statements, tax
            returns, or other sensitive financial documents through unencrypted text or email.
          </p>
          {/* Individual NMLS #78989 disclosure, pending compliance sign-off (see lib/site.ts). */}
          <p className="mt-4 max-w-[35rem] text-sm text-ink-dim">
            {AUTHOR.name}, {AUTHOR.role}, NMLS #{COMPLIANCE.nmlsId}. {COMPLIANCE.disclaimer}
          </p>
        </div>

        {/* A face on the page someone is deciding whether to call from. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- local portrait */}
        <img
          src="/media/site/russell-smith-mortgage-lender-nc-sc-va.webp"
          width={1000}
          height={1334}
          alt={`${AUTHOR.name}, ${AUTHOR.role}`}
          className="aspect-square w-full rounded-sm object-cover lg:col-span-2 lg:mt-6"
        />
      </div>
    </div>
  );
}
