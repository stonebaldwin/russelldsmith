import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage } from "@/components/PolicyPage";
import { CONTACT, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} uses contact information, analytics, cookies, and advertising services.`,
  alternates: { canonical: "/privacy/" },
};

const emailLink =
  CONTACT.email && CONTACT.emailHref ? (
    <>
      {" "}or email <a href={CONTACT.emailHref}>{CONTACT.email}</a>
    </>
  ) : null;

// TODO(compliance): Russell and compliance need to approve this wording. Compare the
// advertising part with the live AdSense settings on the day ads are turned on.
export default function PrivacyPage() {
  return (
    <PolicyPage
      path="/privacy/"
      title="Privacy policy"
      intro="What this website collects when you visit, who else receives it, and how to turn parts of it off."
      updated="2026-12-29"
    >
      <h2>What you send us</h2>
      <p>
        If you call, text or send a registration form, we use what you give us to answer you or to
        run the session or event. The forms ask for your name, email address and phone number, and a
        few questions about you and the session. They reach us by email, and the website doesn&rsquo;t keep a copy.
        We don&rsquo;t sell what you send us.
      </p>
      <p>
        Please don&rsquo;t send Social Security numbers, bank statements or tax returns by text,
        email or web form.
      </p>

      <h2>Hosting</h2>
      <p>
        Cloudflare hosts this site. It handles every page request, so it receives your IP address,
        your browser type and the page you asked for. It uses them to deliver the page and to block
        attacks. See <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare&rsquo;s privacy policy</a>.
      </p>

      <h2>Analytics</h2>
      <p>
        Google Analytics and Ahrefs Web Analytics count visits and show us which pages people read.
        They receive your IP address, your browser and device type, the pages you open and what you
        click. Google Analytics uses cookies to tell one visitor from another.
      </p>
      <p>
        Google explains{" "}
        <a href="https://policies.google.com/technologies/partner-sites">
          how it uses information from sites like this one
        </a>
        . To keep Google Analytics from counting you on any site, install{" "}
        <a href="https://tools.google.com/dlpage/gaoptout">Google&rsquo;s opt-out add-on</a>.
      </p>

      <h2>Advertising</h2>
      <p>
        This site doesn&rsquo;t show ads today. We plan to use Google AdSense. This is what will
        happen when we do.
      </p>
      <p>
        Outside vendors, including Google, use cookies to serve ads based on your earlier visits to
        this site and other sites. Google&rsquo;s advertising cookies let Google and its partners
        show you ads based on those visits.
      </p>
      <p>
        <strong>Personalized ads</strong> are chosen from things like the sites you have visited,
        your past searches and your location.
      </p>
      <p>
        <strong>Non-personalized ads</strong> are chosen from the page you are reading and your
        general area, such as your city. They still use cookies, to limit how often you see the same
        ad and to count views.
      </p>
      <p>
        You can turn personalized ads off in{" "}
        <a href="https://myadcenter.google.com/">Google&rsquo;s My Ad Center</a>. Many other ad
        companies let you opt out at <a href="https://optout.aboutads.info/">YourAdChoices</a>.
        Google lists{" "}
        <a href="https://support.google.com/adsense/answer/9012903">
          the ad companies it works with
        </a>{" "}
        and explains <a href="https://support.google.com/adsense/answer/7549925">AdSense cookies</a>.
      </p>

      <h2>Ad choices where you live</h2>
      <p>
        <strong>European Economic Area, United Kingdom and Switzerland.</strong> On pages with ads, a
        message from Google will ask for your consent before cookies are used for ads. You can agree,
        or open the options and choose for yourself. A privacy link on those pages will let you
        change your answer later.
      </p>
      <p>
        <strong>United States.</strong> Some states give you the right to opt out of having your
        information sold or shared for targeted ads. In those states, pages with ads will have a
        privacy choices link where you can do that.
      </p>
      <p>
        These messages cover advertising only. They don&rsquo;t turn off the analytics described
        above.
      </p>

      <h2>YouTube</h2>
      <p>
        Pages with videos load the preview pictures from YouTube, which Google owns. Google receives
        your IP address when they load. The player itself loads only after you press play. From then
        on YouTube may collect information about what you watch and may use cookies, under{" "}
        <a href="https://policies.google.com/privacy">Google&rsquo;s privacy policy</a>.
      </p>

      <h2>Links to other sites</h2>
      <p>
        We link to government agencies, social media, review sites and Microsoft Teams. Each one has
        its own privacy policy.
      </p>

      <h2>Your choices</h2>
      <p>
        You can block or delete cookies in your browser. The guides and calculators will still work.
        To ask what we have from you, or to have it deleted, use the{" "}
        <Link href="/contact/">contact page</Link>
        {emailLink}.
      </p>
    </PolicyPage>
  );
}
