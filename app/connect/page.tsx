import type { Metadata } from "next";
import Link from "next/link";
import { AUTHOR, CONTACT, SOCIAL, COMPLIANCE } from "@/lib/site";
import { getPlaylists, getChannel } from "@/lib/youtube";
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
  title: "Connect with Russell Smith | The Mortgage Strategist",
  description:
    "Everything in one place: video masterclasses, mortgage calculators, loan programs, and how to reach Russell Smith directly.",
  alternates: { canonical: "/connect/" },
  openGraph: {
    title: "Connect with Russell Smith | The Mortgage Strategist",
    description:
      "Video masterclasses, mortgage calculators, loan programs and direct contact in one place.",
    url: "/connect/",
    type: "profile",
  },
};

/** Playlist to lead with — the investor series matches the Realtor/REO talks. */
const FEATURED_PLAYLIST = "PLodXDSBT4h5573or_KBO0OUN_aPuF8QAM";

const QUICK_LINKS: { label: string; note: string; href: string }[] = [
  {
    label: "About Russell",
    note: "Where I work, what I work on, and how I got here",
    href: "/about/",
  },
  {
    label: "Payment calculators",
    note: "Payment, affordability, refinance, DSCR, seller net",
    href: "/mortgage-calculators/",
  },
  {
    label: "Investor loan programs",
    note: "DSCR, purchase-renovation, rentals and portfolio financing",
    href: "/investment-property-loans/",
  },
  {
    label: "Guides and articles",
    note: "More than 300 articles, by loan type and situation",
    href: "/blog/",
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
    <div>
      <section className="on-dark bg-accent-deep text-white">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="flex items-center gap-5 sm:gap-7">
            {/* eslint-disable-next-line @next/next/no-img-element -- small static asset, no optimizer dependency */}
            <img
              src={AUTHOR.photo}
              alt={AUTHOR.name}
              width={320}
              height={320}
              className="h-24 w-24 shrink-0 rounded-sm sm:h-32 sm:w-32"
            />
            <div>
              <h1 className="h-page">{AUTHOR.name}</h1>
              <p className="mt-1 text-lg text-accent-light">{AUTHOR.tagline}</p>
            </div>
          </div>
          <p className="mt-5 text-base text-mist">
            {AUTHOR.role}, NMLS #{AUTHOR.nmls}. {AUTHOR.servingArea}.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <a href={CONTACT.phoneHref} className="btn btn-on-dark">
              Call {CONTACT.phone}
            </a>
            <Link href="/contact/" className="btn btn-outline-on-dark">
              Contact Russell
            </Link>
            {CONTACT.email && CONTACT.emailHref ? (
              <a href={CONTACT.emailHref} className="btn btn-outline-on-dark">
                Email me
              </a>
            ) : (
              <Link href="/ask-russell/" className="btn btn-outline-on-dark">
                Ask Russell Q&amp;A
              </Link>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <section>
          <h2 className="h-section">Start here</h2>
          <ul className="mt-5 border-b border-line">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group block border-t border-line py-4">
                  <span className="block font-serif text-xl font-semibold text-accent-2 underline decoration-1 underline-offset-4 group-hover:text-accent-deep group-hover:decoration-2">
                    {l.label}
                  </span>
                  <span className="mt-1 block text-base text-muted">{l.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {featured ? (
          <section className="mt-14">
            <h2 className="h-section">Videos</h2>
            <p className="mt-3 text-lg text-ink-soft">
              Video series by loan type. They&rsquo;re free, and fine to share with your clients.
            </p>

            <a
              href={featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 block"
            >
              <Thumb src={featured.thumb} alt="" ratio="16/9" className="rounded-sm" />
              <span className="mt-3 block font-serif text-xl leading-snug font-semibold text-accent-2 underline decoration-1 underline-offset-4 group-hover:text-accent-deep group-hover:decoration-2">
                {featured.title}
              </span>
              <span className="mt-1 block text-base text-muted">
                {featured.count} videos. A good one to start with.
              </span>
            </a>

            <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {rest.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex gap-4"
                  >
                    <Thumb src={p.thumb} alt="" ratio="16/9" className="h-fit w-32 shrink-0 rounded-sm" />
                    <span className="min-w-0">
                      <span className="block text-base leading-snug font-semibold text-accent-2 underline decoration-1 underline-offset-[3px] group-hover:text-accent-deep">
                        {p.title.split("|")[0].trim()}
                      </span>
                      <span className="mt-1 block text-sm text-muted">{p.count} videos</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-7">
              <a
                href={`${channel.url}/playlists`}
                target="_blank"
                rel="noopener noreferrer"
                className="link font-medium"
              >
                All playlists on YouTube
              </a>
            </p>
          </section>
        ) : null}

        <section className="mt-14">
          <h2 className="h-section">Follow along</h2>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-1">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link inline-flex min-h-11 items-center text-lg"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 border-t border-line pt-8">
          <h2 className="h-section">Realtor or investor?</h2>
          <p className="mt-3 text-lg text-ink-soft">
            Call before the offer goes in and we&rsquo;ll talk through the financing.
          </p>
          <a href={CONTACT.phoneHref} className="btn btn-primary mt-5">
            Call {CONTACT.phone}
          </a>
        </section>

        {/* Individual NMLS #78989 disclosure, pending compliance sign-off (see lib/site.ts). */}
        <p className="mt-12 text-sm text-muted">
          {AUTHOR.name}, {AUTHOR.role}, NMLS #{COMPLIANCE.nmlsId}. {COMPLIANCE.equalHousing}.{" "}
          {COMPLIANCE.disclaimer}
        </p>
      </div>
    </div>
  );
}
