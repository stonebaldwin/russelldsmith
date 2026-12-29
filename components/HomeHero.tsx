import Link from "next/link";
import { Newsreader } from "next/font/google";
import { AUTHOR, CONTACT, SITE } from "@/lib/site";
import { Arrow } from "./Arrow";

const newsreader = Newsreader({
  style: "italic",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export function HomeHero() {
  return (
    <section className="home-intro" aria-labelledby="intro-heading">
      {/* eslint-disable-next-line @next/next/no-img-element -- static Workers assets */}
      <img
        alt=""
        width={2021}
        height={778}
        className="porch"
        src="/media/site/carolina-porch-2021.webp"
        srcSet="/media/site/carolina-porch-1200.webp 1200w, /media/site/carolina-porch-2021.webp 2021w"
        sizes="(max-width: 700px) 900px, (max-width: 1300px) 1400px, 100vw"
        fetchPriority="high"
      />
      <div className="wrap">
        <Link href="/about/" className="intro-byline">
          {/* eslint-disable-next-line @next/next/no-img-element -- local headshot */}
          <img src={AUTHOR.photo} alt="" width="72" height="72" />
          <span>
            <span className="block text-xl font-semibold tracking-tight">{SITE.wordmark}</span>
            <span className="text-sm">{AUTHOR.role} · NMLS #{AUTHOR.nmls}</span>
          </span>
        </Link>
        <h1 id="intro-heading">
          Home loans in the{" "}
          <em className={newsreader.className}>Carolinas &amp; Virginia</em>
        </h1>
        <p>
          Send me the listing and tell me what you’d like to spend each month.
          We’ll work out the payment and what you’d need at closing.
        </p>
        <div className="intro-actions">
          <a href="#payment" className="btn btn-invert">
            Estimate a payment <Arrow />
          </a>
          <a href={CONTACT.phoneHref} className="intro-phone">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6.2 3h2L10 8.2 7.6 10a14 14 0 0 0 6.4 6.4l1.8-2.4L21 15.8v2a3.2 3.2 0 0 1-3.6 3.1A17.4 17.4 0 0 1 3.1 6.6 3.2 3.2 0 0 1 6.2 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            </svg>
            {CONTACT.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
