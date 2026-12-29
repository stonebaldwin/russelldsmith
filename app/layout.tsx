import type { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ChromeGate } from "@/components/ChromeGate";
import { ADSENSE_ADS_ENABLED, ADSENSE_CLIENT } from "@/lib/adsense";
import { AdSenseLoader } from "@/components/AdSenseLoader";

// Both are variable fonts, downloaded and self-hosted at build time. The mono
// is only for figures in text, tables and inputs; the largest ones use the sans
// (.kpi in globals.css).
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const OG_DEFAULT = {
  url: "/media/site/og-default-v2.jpg",
  width: 1200,
  height: 630,
  alt: "Russell D. Smith. Plain answers about home loans in the Carolinas and Virginia.",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://russelldsmith.com"),
  title: {
    default: "Russell Smith — Mortgage Guides & Loan Insights",
    template: "%s — Russell Smith",
  },
  description:
    "Clear, trustworthy mortgage guidance from Russell Smith: VA, USDA, FHA, first-time buyer, construction, and jumbo loan guides.",
  // Default social card. Pages inherit this unless they set their own
  // openGraph (blog posts override images with their hero). og:title /
  // og:description are auto-derived from each page's title/description.
  openGraph: {
    type: "website",
    siteName: "Russell D. Smith",
    locale: "en_US",
    url: "/",
    images: [OG_DEFAULT],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_DEFAULT.url],
  },
  other: ADSENSE_CLIENT ? { "google-adsense-account": ADSENSE_CLIENT } : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${instrumentSans.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ChromeGate>
          <SiteHeader />
        </ChromeGate>
        <main id="main" className="flex-1">
          {children}
        </main>
        <ChromeGate>
          <SiteFooter />
        </ChromeGate>
        {ADSENSE_ADS_ENABLED && ADSENSE_CLIENT ? (
          <AdSenseLoader client={ADSENSE_CLIENT} />
        ) : null}
        {/* Ahrefs Web Analytics */}
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="pK2hhObpJZFKI+oDtQn16w"
          strategy="afterInteractive"
        />
        {/* Google tag (gtag.js) — GA4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-8G606TGQ2B"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-8G606TGQ2B');`}
        </Script>
      </body>
    </html>
  );
}
