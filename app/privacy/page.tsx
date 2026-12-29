import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { CONTACT, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} uses contact information, analytics, cookies, and advertising services.`,
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <div className="wrap pb-16 lg:pb-28">
      <PageHead
        title="Privacy Policy"
        intro={
          <>
            This policy describes how {SITE.name} handles information when you visit this website.
            For questions, visit our{" "}
            <Link className="link" href="/contact/">
              contact page
            </Link>
            {CONTACT.email && CONTACT.emailHref ? (
              <>
                {" "}or email{" "}
                <a className="link" href={CONTACT.emailHref}>
                  {CONTACT.email}
                </a>
              </>
            ) : null}
            .
          </>
        }
      />

      <div className="article-body mt-10 lg:ml-[calc(50%+12px)]">
        <h2>Information you provide</h2>
        <p>
          This site provides phone contact information and optional registration forms for live
          Q&amp;A sessions and educational events. If you contact us or submit a registration form,
          we use the information you provide only to respond to your inquiry or coordinate the
          session. Registration details are delivered by email and are not stored in a public
          database on this site. Please do not send Social Security numbers, bank statements, or
          other sensitive financial information through ordinary email or web forms.
        </p>

        <h2>Analytics and site operation</h2>
        <p>
          We use Google Analytics and Ahrefs Web Analytics to understand site traffic and improve
          the website. These services may receive information such as your IP address, browser,
          device, pages visited, and interactions. They may use cookies or similar technologies.
          Our hosting provider may also process technical request data for security and delivery.
          You can manage cookies in your browser. For information about Google&apos;s use of data on
          partner sites, see <a href="https://policies.google.com/technologies/partner-sites">Google&apos;s explanation</a>.
        </p>

        <h2>Advertising</h2>
        <p>
          We plan to use Google AdSense to display ads. When advertising is enabled, third-party
          vendors, including Google, may use cookies to serve ads based on your visits to this and
          other websites. Google&apos;s advertising cookies enable Google and its partners to show
          ads based on those visits. Other ad technology providers may also participate in ad
          delivery. See Google&apos;s <a href="https://support.google.com/adsense/answer/9012903">ad technology partner information</a>
          {" "}for provider details and links to their privacy practices. You can manage personalized ads in <a href="https://myadcenter.google.com/">Google&apos;s Ad Center</a>
          {" "}and opt out of some other vendors at <a href="https://optout.aboutads.info/">YourAdChoices</a>.
          Learn more about <a href="https://support.google.com/adsense/answer/7549925">AdSense cookies</a>.
        </p>

        <h2>Embedded media and outside sites</h2>
        <p>
          Video thumbnails may load from YouTube, and playing a video loads a YouTube embed. Those
          services may receive technical information and use their own cookies. Links to social
          media, review platforms, meeting platforms, and other outside websites take you to
          services with their own privacy practices.
        </p>

        <h2>Your choices and questions</h2>
        <p>
          Browser settings can block or delete cookies, though some features may work differently.
          Where required, an advertising consent message will provide additional choices before
          ads are served. For questions about information you have sent directly to us, please
          visit our <Link href="/contact/">contact page</Link>
          {CONTACT.email && CONTACT.emailHref ? (
            <>
              {" "}or email <a href={CONTACT.emailHref}>{CONTACT.email}</a>
            </>
          ) : null}
          .
        </p>
      </div>
    </div>
  );
}
