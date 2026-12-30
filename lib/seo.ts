import type { Post } from "./content";
import { SITE_URL, categoryLabel } from "./content";
import { SITE, AUTHOR, CONTACT, SOCIAL } from "./site";
import { RATING, HOME_TESTIMONIAL } from "./reviews";

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return SITE_URL + (path.startsWith("/") ? path : "/" + path);
}

/**
 * The date we tell search engines a post last changed. A review counts; the
 * CMS "updated" stamp is kept for posts that have not been reviewed.
 */
export function lastModified(post: Post): string {
  return [post.reviewed, post.updated, post.date].filter((d): d is string => !!d).sort().at(-1)!;
}

export interface Crumb {
  name: string;
  url: string;
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.url),
    })),
  };
}

export function articleJsonLd(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: lastModified(post),
    ...(post.hero ? { image: [absoluteUrl(post.hero)] } : {}),
    author: {
      "@type": "Person",
      name: AUTHOR.name,
      jobTitle: AUTHOR.role,
      url: absoluteUrl("/about/"),
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: absoluteUrl(SITE.logo),
      url: SITE_URL,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(post.url) },
    ...(post.categories[0] ? { articleSection: categoryLabel(post.categories[0]) } : {}),
  };
}

/** Loan-officer entity for the About page / site identity. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: AUTHOR.name,
    jobTitle: AUTHOR.role,
    description: AUTHOR.bio,
    image: absoluteUrl(AUTHOR.photo),
    url: absoluteUrl("/about/"),
    telephone: CONTACT.phone,
    ...(CONTACT.email ? { email: CONTACT.email } : {}),
    // Individual NMLS ID — pending compliance sign-off (see lib/site.ts).
    identifier: `NMLS #${AUTHOR.nmls}`,
    areaServed: AUTHOR.servingArea,
    sameAs: [SOCIAL.facebook, SOCIAL.youtube],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE_URL,
    description: SITE.description,
  };
}

/** Loan-officer business entity with the Experience.com aggregate rating. */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["FinancialService", "LocalBusiness"],
    name: SITE.name,
    logo: absoluteUrl(SITE.logo),
    image: absoluteUrl(AUTHOR.photo),
    url: SITE_URL,
    telephone: CONTACT.phone,
    ...(CONTACT.email ? { email: CONTACT.email } : {}),
    areaServed: AUTHOR.servingArea,
    priceRange: "$$",
    sameAs: [SOCIAL.facebook, SOCIAL.youtube, RATING.url],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: RATING.value,
      reviewCount: RATING.count,
      bestRating: RATING.max,
    },
    // Structured data may only describe reviews a visitor can see on the page.
    review: [
      {
        "@type": "Review",
        reviewRating: { "@type": "Rating", ratingValue: 5, bestRating: 5 },
        author: { "@type": "Person", name: HOME_TESTIMONIAL.author },
        reviewBody: HOME_TESTIMONIAL.body,
      },
    ],
  };
}
