import type { Metadata } from "next";
import Link from "next/link";
import { weekdayName } from "@/lib/ask-russell";
import { AUTHOR } from "@/lib/site";
import { CtaBlock } from "@/components/CtaBlock";
import { Arrow } from "@/components/Arrow";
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
    body: "Caroline and I have Andrew (also a loan officer on our team), Anna Lake, Brynnan, Drayton and Harper, plus two grandchildren, Oakland and Ollie. We also have Kash the Goldendoodle, Buddy the Yorkiepoo, Neko the cat and, right now, six ducks.",
  },
  {
    title: "Roots",
    body: "Born in Danville, Virginia, and raised in southeastern North Carolina. Whiteville is Baseball Town USA. There were twelve of us in my graduating class at Waccamaw Academy. We still keep in touch. I went to Southeastern Community College and graduated from UNC Wilmington.",
  },
  {
    title: "Faith and parents",
    body: "My faith in Jesus guides my life, and I love noticing the everyday moments when “We Saw God Today.” My parents, Dwight Smith and Libba Tait, taught me early that effort costs nothing, so work hard and treat people right. I’m one of three kids. My brother Jason is a Marine Corps veteran and musician, and my sister Amy leads processing for our mortgage team.",
  },
  {
    title: "Outside the office",
    body: "I work out, golf and swim. I’m also a Rocky fan. Ask anyone in my family how often I quote him. I play Bingo with my wife (it’s a sport) and make-believe with Harper, where I’m known as “Big Russ.” I love traveling with my family. We go to Bald Head Island, Charleston, Savannah, Disney and Nashville, and we ski in Utah. I also came up with Take the Lake Extreme.",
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

      <header className="profile-intro">
        <div>
          <h1 className="h-page">I’m {AUTHOR.name}.</h1>
          <p className="mt-4 text-ink-dim">{AUTHOR.role} · NMLS #{AUTHOR.nmls}</p>
          <div className="mt-7 max-w-[33rem] space-y-5 text-[1.125rem] leading-relaxed">
            <p>
              My wife, Caroline, and I live in Whiteville, North Carolina. I work with
              homebuyers across the Carolinas and Virginia.
            </p>
            <p>
              I’ve spent 32 years working on home loans. These days I get calls from
              people whose parents I helped buy a house. Now it’s their turn.
            </p>
            <p>
              I’ve always liked working on loans for houses with acreage. When someone
              calls about twenty acres, I’m curious what they’ll do with it. They might
              want to farm, or they might just want some room between neighbors.
            </p>
          </div>
          <Link href="/contact/" className="btn btn-primary btn-large mt-7">
            Get in touch <Arrow />
          </Link>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- local portrait */}
        <img
          src="/media/site/russell-smith-mortgage-strategist-office.webp"
          className="office-photo"
          width={1536}
          height={2048}
          fetchPriority="high"
          alt="Russell Smith in his office"
        />
      </header>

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
              Recording a mortgage panel
            </figcaption>
          </figure>
          <div className="max-w-[35rem] space-y-5 text-lg lg:col-span-2">
            <p>
              If your buyer wants to use a VA loan on a house that needs repairs, call me
              before you write the offer. We can go over the work the house needs and
              who’s going to pay for it.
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
        <SectionHead title="At home" />
        <figure className="mx-auto mt-6 max-w-[58rem]">
          {/* eslint-disable-next-line @next/next/no-img-element -- local family photo */}
          <img
            src="/media/site/russell-smith-family-coastal-carolina.webp"
            width={1600}
            height={1065}
            alt="Russell Smith with his family"
            loading="lazy"
            className="h-auto w-full rounded-sm"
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
        <SectionHead title="Quotes I like" />
        <ul className="rows">
          {QUOTES.map((q) => (
            <li key={q.cite} className="cols gap-y-3! py-6">
              <p className="font-medium lg:col-span-2">{q.cite}</p>
              <blockquote className="max-w-[35rem] text-lg lg:col-span-2">“{q.text}”</blockquote>
            </li>
          ))}
        </ul>
      </section>

      <div>
        <Testimonials title="Reviews" />
        <RatingBadge className="mt-5" />
      </div>

      <CtaBlock />
    </div>
  );
}
