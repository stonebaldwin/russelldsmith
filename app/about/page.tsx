import type { Metadata } from "next";
import Link from "next/link";
import { weekdayName } from "@/lib/ask-russell";
import { AUTHOR } from "@/lib/site";
import { CtaBlock } from "@/components/CtaBlock";
import { PageHead } from "@/components/PageHead";
import { SectionHead } from "@/components/SectionHead";
import { Testimonials } from "@/components/Testimonials";
import { RatingBadge } from "@/components/RatingBadge";
import { JsonLd } from "@/components/JsonLd";
import { personJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: `About ${AUTHOR.name}` },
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
    body: "I’m newly married to my blessing, Caroline. Between us we have Andrew (also a loan officer on our team), Anna Lake, Brynnan, Drayton and Harper, plus two grandchildren, Oakland and Ollie. We also have Kash the Goldendoodle, Buddy the Yorkiepoo, Neko the cat and, right now, six ducks.",
  },
  {
    title: "Roots",
    body: "Born in Danville, Virginia, and raised in southeastern North Carolina. Whiteville is Baseball Town USA. There were twelve of us in my class at Waccamaw Academy, and we still keep up with each other. I went to Southeastern Community College and graduated from UNC Wilmington.",
  },
  {
    title: "Faith and parents",
    body: "My faith in Jesus guides my life, and I love noticing the everyday moments when “We Saw God Today.” My parents, Dwight Smith and Libba Tait, taught me early that effort costs nothing, so work hard and treat people right. I’m one of three kids. My brother Jason is a Marine Corps veteran and musician, and my sister Amy leads our mortgage team as its sharpest processor.",
  },
  {
    title: "Outside the office",
    body: "I work out, golf and swim. I play Bingo with my wife (it’s a sport) and make-believe with Harper, where I’m known as “Big Russ.” I love traveling with my family. We go to Bald Head Island, Charleston, Savannah, Disney and Nashville, and we ski in Utah. I also invented Take the Lake Extreme, because apparently enjoying a lake wasn’t challenging enough.",
  },
];

/** What Russell says about the job, in his own words. */
const WORK = [
  {
    title: "Creative financing",
    body: "This is the part I geek out over. When a property won’t fit the usual loan, I like finding one that works.",
  },
  {
    title: "Rocky",
    body: "I always pull for the underdog. That’s probably why I love Rocky. He keeps getting up. I quote him all the time, so ask me for a Rockyism.",
  },
];

/** A name on the left and what Russell says about it on the right. */
function TextRows({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="rows">
      {items.map((p) => (
        <div key={p.title} className="cols gap-y-2! py-6">
          <h3 className="h-sub lg:col-span-2">{p.title}</h3>
          <p className="max-w-[35rem] text-lg lg:col-span-2">{p.body}</p>
        </div>
      ))}
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="wrap stack pb-16 lg:pb-28">
      <JsonLd data={personJsonLd()} />

      <div>
        <PageHead
          title={AUTHOR.name}
          intro="I’m a mortgage loan officer. My wife, Caroline, and I live in Whiteville, North Carolina."
        />
        <div className="cols mt-6 gap-y-8!">
          {/* eslint-disable-next-line @next/next/no-img-element -- local portrait */}
          <img
            src="/media/site/russell-smith-portrait-bw-720.webp"
            srcSet="/media/site/russell-smith-portrait-bw-720.webp 720w, /media/site/russell-smith-portrait-bw-1200.webp 1200w, /media/site/russell-smith-portrait-bw.webp 1985w"
            sizes="(min-width: 1024px) 604px, 100vw"
            width={1985}
            height={1650}
            fetchPriority="high"
            alt={AUTHOR.name}
            className="aspect-[6/5] w-full rounded-sm object-cover lg:col-span-2"
          />
          <div className="flex flex-col lg:col-span-2">
            <div className="max-w-[35rem] space-y-5 text-lg">
              <p>
                I help people buy, build, refinance and fix up houses. I also work with investors
                and with real estate agents.
              </p>
              <p>
                When you call, I&rsquo;ll ask what you&rsquo;re trying to do and what you want to
                spend. Then we&rsquo;ll go over the loans that fit.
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
      <figure>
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
        <SectionHead title="At work" />
        <TextRows items={WORK} />
      </section>

      <section>
        <SectionHead title="Working with real estate agents" />
        <div className="cols mt-6 items-center gap-y-8!">
          <figure className="lg:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element -- local photo */}
            <img
              src="/media/site/russell-smith-mortgage-education-panel.webp"
              width={1400}
              height={1050}
              alt="Russell Smith and three others at a table with microphones"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-sm object-cover"
            />
            <figcaption className="mt-2 text-sm text-ink-dim">
              Recording a panel with other people in the business
            </figcaption>
          </figure>
          <div className="max-w-[35rem] space-y-5 text-lg lg:col-span-2">
            <p>
              A sale often goes better when we talk about the financing before the buyer starts
              looking. If you know which loans could work and what could go wrong, you can tell your
              buyer or seller early.
            </p>
            <p>
              I also take questions live every {weekdayName()} on{" "}
              <Link href="/ask-russell/" className="link">
                Ask Russell
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section>
        <SectionHead
          title="At home"
          sub="Most people know me from work. Here’s the rest."
        />
        <figure className="mt-6">
          {/* eslint-disable-next-line @next/next/no-img-element -- local family photo */}
          <img
            src="/media/site/russell-smith-family-coastal-carolina.webp"
            width={1600}
            height={1065}
            alt="Russell Smith with his family"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-sm object-cover object-[50%_35%] sm:aspect-[21/9]"
          />
          <figcaption className="mt-2 text-sm text-ink-dim">
            With my family on the Carolina coast
          </figcaption>
        </figure>
        <div className="mt-6 border-t border-line">
          <TextRows items={PERSONAL} />
        </div>
      </section>

      <section>
        <SectionHead title="What matters to me" />
        <div className="cols mt-6 gap-y-10!">
          <p className="max-w-[28rem] text-lg lg:col-span-2">
            I try to keep surprising my wife, and I want my family to know they&rsquo;re loved. The
            rest of the time I&rsquo;m working hard for my clients and my team.
          </p>
          <div className="lg:col-span-2">
            <h3 className="h-sub">Quotes I like</h3>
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

      <Testimonials title="Reviews" />

      <CtaBlock />
    </div>
  );
}
