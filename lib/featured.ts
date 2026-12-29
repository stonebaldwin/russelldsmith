import { getPostBySlug, type Post } from "./content";

/**
 * The five guides on the homepage: one lead, then four. Hand-picked, because the
 * newest posts are not the most useful ones.
 *
 * A post with a `reviewed` date should always lead. As more guides are reviewed,
 * swap them in for the unreviewed ones, which are labeled with the year they
 * were written.
 */
const FEATURED: { slug: string; blurb: string }[] = [
  {
    slug: "va-appraisal-fees",
    blurb:
      "VA caps what an appraiser can charge, by state and by type of property. Here are the current amounts for North Carolina, South Carolina and Virginia, and the charges a veteran never pays.",
  },
  {
    slug: "mortgage-credit-score",
    blurb: "The score on your phone and the score a lender pulls come from different formulas.",
  },
  {
    slug: "usda-eligibility-map",
    blurb: "How to check whether an address counts as rural, step by step.",
  },
  {
    slug: "manufactured-home-foundation",
    blurb: "What FHA, VA and Fannie Mae look for under a doublewide.",
  },
  {
    slug: "construction-loan-process",
    blurb: "What happens in what order when you build, from application to moving in.",
  },
];

export interface FeaturedGuide {
  post: Post;
  blurb: string;
}

/** Throws at build time if a slug repeats, is missing, or is a draft. */
export function getFeaturedGuides(): FeaturedGuide[] {
  const used = new Set<string>();
  return FEATURED.map(({ slug, blurb }) => {
    if (used.has(slug)) throw new Error(`lib/featured.ts lists "${slug}" twice`);
    used.add(slug);
    const post = getPostBySlug(slug);
    if (post.draft) throw new Error(`lib/featured.ts lists "${slug}", which is a draft`);
    return { post, blurb };
  });
}
