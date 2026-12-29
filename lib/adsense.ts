/** The authorized account's public publisher ID. An env var can override it at build time. */
const configuredId =
  process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim() || "pub-7753187048644576";

export const ADSENSE_PUBLISHER_ID = /^pub-\d{16}$/.test(configuredId)
  ? configuredId
  : null;

export const ADSENSE_CLIENT = ADSENSE_PUBLISHER_ID
  ? `ca-${ADSENSE_PUBLISHER_ID}`
  : null;

/** The one ad unit on the site, from AdSense → Ads → By ad unit. Digits only. */
const configuredSlot = process.env.NEXT_PUBLIC_ADSENSE_ARTICLE_SLOT?.trim() ?? "";

/**
 * The ad for reviewed articles, or null while ads are off. Verification can go live
 * before ads: turn this on only after AdSense approves the site and the consent
 * messages are published there (docs/ADSENSE-SETUP.md).
 */
export const ARTICLE_AD =
  ADSENSE_CLIENT &&
  process.env.NEXT_PUBLIC_ADSENSE_ENABLE_ADS === "true" &&
  /^\d{6,}$/.test(configuredSlot)
    ? { client: ADSENSE_CLIENT, slot: configuredSlot }
    : null;
