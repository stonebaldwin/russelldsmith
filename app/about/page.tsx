import type { Metadata } from "next";
import { AUTHOR } from "@/lib/site";
import { CtaBlock } from "@/components/CtaBlock";
import { PageHead } from "@/components/PageHead";
import { SectionHead } from "@/components/SectionHead";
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

/** Everything Russell says in his own voice starts at the page's midline. */
const PROSE = "max-w-[35rem] space-y-5 text-lg lg:col-span-2 lg:col-start-3";

export default function AboutPage() {
  return (
    <div className="wrap stack pb-16 lg:pb-28">
      <JsonLd data={personJsonLd()} />

      <div>
        <PageHead
          title={AUTHOR.name}
          intro="Mortgage strategist. Family man. Business builder. Lifelong improver. Professional problem-solver."
        />
        <div className="cols mt-6 gap-y-8!">
          {/* eslint-disable-next-line @next/next/no-img-element -- local portrait */}
          <img
            src="/media/site/russell-smith-portrait-bw-720.webp"
            srcSet="/media/site/russell-smith-portrait-bw-720.webp 720w, /media/site/russell-smith-portrait-bw.webp 1232w"
            sizes="(min-width: 1024px) 604px, 100vw"
            width={1232}
            height={1008}
            fetchPriority="high"
            alt="Russell Smith, smiling, sitting on a gray sofa in his office"
            className="aspect-[4/3] w-full rounded-sm object-cover object-[60%_40%] lg:col-span-2 lg:aspect-[11/9]"
          />
          <div className="flex flex-col lg:col-span-2">
            <div className="max-w-[35rem] space-y-5 text-lg">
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
            <div className="mt-10 grid gap-6 text-sm sm:grid-cols-2 lg:mt-auto">
              <p>
                {AUTHOR.role}, NMLS #{AUTHOR.nmls}
                <span className="block text-ink-dim">Serving {AUTHOR.servingArea}</span>
              </p>
              <RatingBadge />
            </div>
          </div>
        </div>
      </div>

      {/* Russell's own closing line: the most persuasive thing on the page, so
          it sits high rather than buried at the bottom. */}
      <figure className="rule pb-10">
        <blockquote className="h-section is-small max-w-[57.5rem] sm:text-[2rem]! sm:leading-10!">
          &ldquo;After 32 years in the mortgage industry, I am now helping my clients&rsquo; children
          achieve their real estate dreams.{" "}
          <span className="dim">
            I am looking forward to working with you for maybe your first home, your second, and
            possibly your investment home. As we get to know one another, just know it is a sincere
            privilege to become your loan officer for life.&rdquo;
          </span>
        </blockquote>
        <figcaption className="mt-6 text-ink-dim">{AUTHOR.name}</figcaption>
      </figure>

      <section>
        <SectionHead title="How I work" />
        <div className="cols mt-6">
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
        </div>
      </section>

      <section>
        <SectionHead title="Working with Realtors" />
        <div className="cols mt-6 gap-y-8!">
          <figure className="lg:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element -- local photo */}
            <img
              src="/media/site/russell-smith-mortgage-education-panel.webp"
              width={1400}
              height={1050}
              alt="Russell Smith recording an industry panel discussion with other mortgage professionals"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-sm object-cover"
            />
            <figcaption className="mt-2 text-sm text-ink-dim">
              Talking strategy with fellow industry professionals.
            </figcaption>
          </figure>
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
        </div>
      </section>

      <section>
        <SectionHead title="The personal side of Russell" />
        <figure className="mt-6">
          {/* eslint-disable-next-line @next/next/no-img-element -- local family photo */}
          <img
            src="/media/site/russell-smith-family-coastal-carolina.webp"
            width={1600}
            height={1065}
            alt="Russell Smith with his family at a coastal North Carolina venue"
            loading="lazy"
            className="h-auto w-full rounded-sm"
          />
          <figcaption className="mt-2 text-sm text-ink-dim">
            Family is the good part. Home on the Carolina coast.
          </figcaption>
        </figure>
        <p className="h-section is-small mt-10 max-w-[57.5rem]">
          Many know me through business, and that I work extremely hard to build an amazing mortgage
          experience for clients and business partners.{" "}
          <span className="dim">And I do. But let&rsquo;s skip to the good part!</span>
        </p>
        <div className="rows mt-6 border-t border-line">
          {PERSONAL.map((p) => (
            <div key={p.title} className="cols gap-y-2! py-6">
              <h3 className="h-sub lg:col-span-2">{p.title}</h3>
              <p className="max-w-[35rem] text-lg lg:col-span-2">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHead title="What matters most to me" />
        <div className="cols mt-6 gap-y-10!">
          <p className="max-w-[28rem] text-lg lg:col-span-2">
            My constant goal is to surprise my wife, make sure my family knows they are loved and
            supported, and work extremely hard, and smart, to help my clients, team members, and
            business partners achieve their goals.
          </p>
          <div className="lg:col-span-2">
            <h3 className="h-sub">Words I come back to</h3>
            <ul className="rows mt-3 border-t border-line">
              {QUOTES.map((q) => (
                <li key={q.cite} className="py-4">
                  <blockquote className="max-w-[35rem] text-lg">&ldquo;{q.text}&rdquo;</blockquote>
                  <p className="mt-1 text-ink-dim">{q.cite}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Testimonials limit={6} />

      <CtaBlock title="Ready to get started?" />
    </div>
  );
}
