import type { Metadata } from "next";
import { AUTHOR } from "@/lib/site";
import { CtaBlock } from "@/components/CtaBlock";
import { Testimonials } from "@/components/Testimonials";
import { RatingBadge } from "@/components/RatingBadge";
import { JsonLd } from "@/components/JsonLd";
import { personJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Russell Smith",
  description: AUTHOR.bio,
  alternates: { canonical: "/about/" },
};

const QUOTES = [
  {
    text: "Arise, shine; for thy light is come, and the glory of the Lord is risen upon thee.",
    cite: "Isaiah 60:1",
  },
  {
    text: "Going in one more round when you don't think you can. That's what makes all the difference in your life.",
    cite: "Rocky Balboa",
  },
  {
    text: "I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.",
    cite: "Maya Angelou",
  },
];

const PERSONAL = [
  {
    title: "Family",
    body: "Newly married to my blessing, Caroline. Together we’re building a blended family with Andrew (also a loan officer on our team), Anna Lake, Brynnan, Drayton, and Harper, plus grandchildren Oakland and Ollie. At home, it’s a happy houseful: Kash the Goldendoodle, Buddy the Yorkiepoo, Neko the cat, and currently six ducks.",
  },
  {
    title: "Roots",
    body: "Born in Danville, Virginia, and raised in southeastern North Carolina. Caroline and I call Whiteville home. It’s Baseball Town USA, where my Waccamaw Academy class of twelve still stays connected today. I’m a UNC Wilmington graduate, by way of Southeastern Community College.",
  },
  {
    title: "Faith and foundation",
    body: "My faith in Jesus guides my life, and I love recognizing the everyday moments when “We Saw God Today.” My parents, Dwight Smith and Libba Tait, taught me early: effort costs nothing, so work hard and treat people right. I’m one of three kids. My brother Jason is a Marine Corps veteran and musician, and my sister Amy leads our mortgage team as its sharpest processor.",
  },
  {
    title: "Outside the office",
    body: "Staying active keeps me young: working out, golfing, swimming, Bingo with my wife (it’s a sport), or a game of make-believe with Harper, where I’m known as “Big Russ.” I love traveling with my family, from Bald Head Island to Charleston, Savannah, Disney, Nashville, and skiing in Utah. I also invented Take the Lake Extreme, because apparently enjoying a lake wasn’t challenging enough.",
  },
];

const WRAP = "mx-auto max-w-6xl px-4 sm:px-6";
const PROSE = "max-w-[38rem] space-y-5 text-lg leading-[1.7] text-ink";

export default function AboutPage() {
  return (
    <div className="pb-16 lg:pb-24">
      <JsonLd data={personJsonLd()} />

      <header
        className={`${WRAP} grid items-center gap-10 pt-12 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-16 lg:pt-16`}
      >
        <div>
          <h1 className="h-page">{AUTHOR.name}</h1>
          <p className="mt-2 text-base text-muted">
            {AUTHOR.role}, NMLS #{AUTHOR.nmls}. Serving {AUTHOR.servingArea}.
          </p>
          <p className="lead mt-6 max-w-[34em]">
            Mortgage strategist. Family man. Business builder. Lifelong improver. Professional
            problem-solver.
          </p>
          <div className={`${PROSE} mt-5`}>
            <p>
              Thinking about buying, building, refinancing, renovating, or investing? Choose my
              team&rsquo;s top-notch experience. Reach out to start a discussion and experience the
              difference in communication, responsiveness, efficiency, and execution.
            </p>
            <p>
              I want to get to know our clients and their needs so that we can create a strategic
              plan. Our goal is to provide the solutions that make home ownership a reality and
              affordable for more people.
            </p>
          </div>
          <RatingBadge className="mt-7" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- local portrait */}
        <img
          src="/media/site/russell-smith-portrait-640.webp"
          srcSet="/media/site/russell-smith-portrait-640.webp 640w, /media/site/russell-smith-portrait.webp 1100w"
          sizes="(min-width: 1024px) 560px, 100vw"
          width={1100}
          height={900}
          alt="Russell Smith, smiling, sitting on a gray sofa in his office"
          className="aspect-[4/3] w-full rounded-sm object-cover object-[60%_40%] lg:aspect-[5/6]"
        />
      </header>

      {/* Russell's own closing line: the most persuasive thing on the page, so
          it sits high rather than buried at the bottom. */}
      <section className="on-dark mt-14 bg-accent-deep text-white lg:mt-20">
        <figure className={`${WRAP} py-12 lg:py-16`}>
          <blockquote className="max-w-4xl font-serif text-xl leading-normal font-medium text-balance sm:text-2xl sm:leading-normal">
            &ldquo;After 32 years in the mortgage industry, I am now helping my clients&rsquo;
            children achieve their real estate dreams. I am looking forward to working with you for
            maybe your first home, your second, and possibly your investment home. As we get to know
            one another, just know it is a sincere privilege to become your loan officer for
            life.&rdquo;
          </blockquote>
          <figcaption className="mt-5 text-base text-mist">{AUTHOR.name}</figcaption>
        </figure>
      </section>

      <div className={WRAP}>
        <section className="grid gap-5 py-14 lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-16 lg:py-20">
          <h2 className="h-section">How I work</h2>
          <div className={PROSE}>
            <p>
              I&rsquo;m a lifelong improver, always looking for a better way to run an experience, a
              process, or myself. I geek out over creative financing strategies and the details that
              help people reach their goals.
            </p>
            <p>
              I always pull for the underdog. That&rsquo;s probably why I love Rocky, who fights
              through adversity and never stops moving forward. I&rsquo;m constantly quoting
              &ldquo;Rockyisms.&rdquo; Ask me about them.
            </p>
          </div>
        </section>

        <section className="grid gap-5 border-t border-line py-14 lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-16 lg:py-20">
          <h2 className="h-section">Working with Realtors</h2>
          <div>
            <div className={PROSE}>
              <p>
                Another area I focus on is providing top-level service and education to real estate
                professionals. Often a successful real estate sale starts with a high-level strategy
                discussion, even before the purchase process begins. By explaining potential
                strategies and pitfalls, a Realtor can pass that valuable information along to their
                buyer or seller. Realtors who provide education win more business, and I&rsquo;m here
                to help you do exactly that.
              </p>
            </div>
            <figure className="mt-8 max-w-[44rem]">
              {/* eslint-disable-next-line @next/next/no-img-element -- local photo */}
              <img
                src="/media/site/russell-smith-mortgage-education-panel.webp"
                width={1400}
                height={1050}
                alt="Russell Smith recording an industry panel discussion with other mortgage professionals"
                loading="lazy"
                className="aspect-[16/10] w-full rounded-sm object-cover"
              />
              <figcaption className="mt-2 text-base text-muted">
                Talking strategy with fellow industry professionals.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="border-t border-line py-14 lg:py-20">
          <h2 className="h-section">The personal side of Russell</h2>
          <p className={`${PROSE} mt-5`}>
            Many know me through business, and that I work extremely hard to build an amazing
            mortgage experience for clients and business partners. And I do. But let&rsquo;s skip to
            the good part!
          </p>
          <figure className="mt-9">
            {/* eslint-disable-next-line @next/next/no-img-element -- local family photo */}
            <img
              src="/media/site/russell-smith-family-coastal-carolina.webp"
              width={1600}
              height={1065}
              alt="Russell Smith with his family at a coastal North Carolina venue"
              loading="lazy"
              className="h-auto w-full rounded-sm"
            />
            <figcaption className="mt-2 text-base text-muted">
              Family is the good part. Home on the Carolina coast.
            </figcaption>
          </figure>
          <div className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {PERSONAL.map((p) => (
              <div key={p.title}>
                <h3 className="h-sub">{p.title}</h3>
                <p className="mt-2 text-lg text-ink-soft">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-5 border-t border-line py-14 lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-16 lg:py-20">
          <h2 className="h-section">What matters most to me</h2>
          <div>
            <p className={PROSE}>
              My constant goal is to surprise my wife, make sure my family knows they are loved and
              supported, and work extremely hard, and smart, to help my clients, team members, and
              business partners achieve their goals.
            </p>
            <h3 className="h-sub mt-10">Words I come back to</h3>
            <ul className="mt-3 max-w-[44rem] border-b border-line">
              {QUOTES.map((q) => (
                <li key={q.cite} className="border-t border-line py-4">
                  <blockquote className="text-lg text-ink-soft">&ldquo;{q.text}&rdquo;</blockquote>
                  <p className="mt-1 text-base text-muted">{q.cite}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Testimonials limit={6} />

        <CtaBlock className="mt-16" title="Ready to get started?" />
      </div>
    </div>
  );
}
