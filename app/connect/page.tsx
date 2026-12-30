import type { Metadata } from "next";
import Link from "next/link";
import { AUTHOR, CONTACT, SOCIAL, COMPLIANCE, SITE, OPEN_GRAPH } from "@/lib/site";
import { getPlaylists, getChannel } from "@/lib/youtube";
import { weekdayName } from "@/lib/ask-russell";
import { Arrow } from "@/components/Arrow";
import { SectionHead } from "@/components/SectionHead";
import { Thumb } from "@/components/Thumb";

/**
 * /connect — the one-page resource hub Russell points audiences to.
 *
 * This is the destination behind the QR code on the closing slide of his
 * Realtor presentations ("Connect to build your business"), so it is built
 * phone-first: everything above the fold is a tap target, nothing needs
 * pinch-zoom, and the whole page is a single scroll. Because the QR is printed
 * into decks and handouts, THE PATH /connect/ MUST NOT CHANGE — update what is
 * on the page, never its URL, or every deck already in the wild breaks.
 */

export const metadata: Metadata = {
  title: { absolute: `Connect with ${SITE.name} | The Mortgage Strategist` },
  description:
    "Russell Smith's phone number, loan programs, mortgage calculators and guides, plus his free weekly Q&A on Teams.",
  alternates: { canonical: "/connect/" },
  openGraph: {
    ...OPEN_GRAPH,
    title: `Connect with ${SITE.name} | The Mortgage Strategist`,
    description:
      "Russell Smith's phone number, loan programs, mortgage calculators and guides, plus his free weekly Q&A on Teams.",
    url: "/connect/",
    type: "profile",
  },
};

/** Playlist to lead with — the investor series matches the Realtor/REO talks. */
const FEATURED_PLAYLIST = "PLodXDSBT4h5573or_KBO0OUN_aPuF8QAM";

const QUICK_LINKS: { label: string; note: string; href: string }[] = [
  {
    label: "About Russell",
    note: "Mortgage loan officer in Whiteville, NC, 32 years in the business",
    href: "/about/",
  },
  {
    label: "Ask Russell",
    note: `Free live Q&A on Microsoft Teams every ${weekdayName()}`,
    href: "/ask-russell/",
  },
  {
    label: "Mortgage calculators",
    note: "Monthly payment, affordability, refinance, DSCR and seller net",
    href: "/mortgage-calculators/",
  },
  {
    label: "Investor loan programs",
    note: "DSCR loans, purchase and renovation, and portfolio loans",
    href: "/investment-property-loans/",
  },
  {
    label: "Guides and articles",
    note: "More than 300, by loan type",
    href: "/blog/",
  },
  {
    label: "Events",
    note: "In-person classes when scheduled",
    href: "/events/",
  },
];

const SOCIALS: { label: string; href: string }[] = [
  { label: "YouTube", href: SOCIAL.youtube },
  { label: "Facebook", href: SOCIAL.facebook },
  { label: "Instagram", href: SOCIAL.instagram },
  { label: "LinkedIn", href: SOCIAL.linkedin },
];

export default function ConnectPage() {
  const channel = getChannel();
  const playlists = getPlaylists().filter((p) => p.videos.length);
  const featured = playlists.find((p) => p.id === FEATURED_PLAYLIST) ?? playlists[0];
  const rest = playlists.filter((p) => p.id !== featured?.id).slice(0, 6);

  return (
    <div className="wrap stack pb-16 lg:pb-28">
      <header className="rule cols items-end gap-y-6! pt-6 pb-8 lg:pt-20 lg:pb-10">
        <div className="flex items-center gap-4 lg:col-span-2 lg:gap-6">
          {/* eslint-disable-next-line @next/next/no-img-element -- small static asset, no optimizer dependency */}
          <img
            src={AUTHOR.photo}
            alt={AUTHOR.name}
            width={320}
            height={320}
            className="size-24 shrink-0 rounded-sm lg:size-32"
          />
          <div>
            <h1 className="h-page">{AUTHOR.name}</h1>
            <p className="text-lg text-ink-dim">{AUTHOR.tagline}</p>
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="grid gap-2 sm:grid-cols-3 lg:flex">
            <a href={CONTACT.phoneHref} className="btn btn-primary">
              Call {CONTACT.phone}
            </a>
            <Link href="/contact/" className="btn btn-key">
              Contact Russell
            </Link>
            {CONTACT.email && CONTACT.emailHref ? (
              <a href={CONTACT.emailHref} className="btn btn-key">
                Email Russell
              </a>
            ) : (
              <Link href="/ask-russell/" className="btn btn-key">
                Ask Russell Q&amp;A
              </Link>
            )}
          </div>
          <p className="mt-4 text-sm text-ink-dim">
            {AUTHOR.role}, NMLS #{AUTHOR.nmls}. {AUTHOR.servingArea}.
          </p>
        </div>
      </header>

      <section className="mt-10! lg:mt-16!">
        <SectionHead title="Start here" />
        <ul className="rows">
          {QUICK_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="row grid-cols-[minmax(0,1fr)_auto]! items-center gap-x-4! lg:grid-cols-[minmax(0,1fr)_calc(50%-3.25rem)_1rem]! lg:gap-x-6!"
              >
                <h3 className="h-sub">{l.label}</h3>
                <p className="text-ink-dim max-lg:row-start-2">{l.note}</p>
                <Arrow className="text-ink-dim max-lg:row-span-2" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {featured ? (
        <section>
          <SectionHead
            title="Videos"
            sub="Free, and fine to share with your clients"
            action={
              <a
                href={`${channel.url}/playlists`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-key"
              >
                All playlists on YouTube
              </a>
            }
          />
          <div className="cols mt-6 gap-y-8!">
            <a
              href={featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className="cell self-start overflow-hidden rounded-sm p-0! lg:col-span-2"
            >
              <Thumb src={featured.thumb} alt="" ratio="16/9" />
              <div className="p-6">
                <h3 className="h-section is-small">{featured.title.split("|")[0].trim()}</h3>
                <p className="mt-1 text-ink-dim">
                  {featured.count} videos. A good one to start with.
                </p>
              </div>
            </a>
            <ul className="rows border-t border-line lg:col-span-2">
              {rest.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="row grid-cols-[6rem_minmax(0,1fr)] items-center gap-x-4! py-3! before:inset-x-0!"
                  >
                    <Thumb src={p.thumb} alt="" ratio="16/9" className="rounded-sm" />
                    <div>
                      <h3 className="h-sub">{p.title.split("|")[0].trim()}</h3>
                      <p className="text-sm text-ink-dim">{p.count} videos</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section>
        <SectionHead title="Social media" />
        <ul className="cells mt-6 grid-cols-2 lg:grid-cols-4">
          {SOCIALS.map((s) => (
            <li key={s.label} className="flex">
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cell h-sub w-full flex-row! items-center justify-between"
              >
                {s.label}
                <Arrow out className="text-ink-dim" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <SectionHead
          title="Realtors and investors"
          sub="Call before the offer goes in and we&rsquo;ll go over the financing."
          small
        />
        <a href={CONTACT.phoneHref} className="btn btn-primary mt-6">
          Call {CONTACT.phone}
        </a>
        {/* Individual NMLS #78989 disclosure, pending compliance sign-off (see lib/site.ts). */}
        <p className="mt-12 max-w-[45rem] text-sm text-ink-dim">
          {AUTHOR.name}, {AUTHOR.role}, NMLS #{COMPLIANCE.nmlsId}. {COMPLIANCE.equalHousing}.{" "}
          {COMPLIANCE.disclaimer}
        </p>
      </section>
    </div>
  );
}
