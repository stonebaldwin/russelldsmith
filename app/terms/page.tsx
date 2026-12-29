import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage } from "@/components/PolicyPage";
import { AUTHOR, COMPLIANCE, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `The terms for using ${SITE.name}'s website: what the guides and calculators are for, and what they are not.`,
  alternates: { canonical: "/terms/" },
};

// TODO(compliance): Russell and compliance (or a lawyer) need to approve this wording.
export default function TermsPage() {
  return (
    <PolicyPage
      path="/terms/"
      title="Terms of use"
      intro="By using this website you agree to these terms. If you don’t agree with them, please don’t use the site."
      updated="2026-12-29"
    >
      <h2>What this site is for</h2>
      <p>
        The guides, calculators and videos here teach people how home loans work. They are general
        information. They are not legal, tax or financial advice, and they don&rsquo;t take your own
        situation into account.
      </p>
      <p>
        Nothing on this site is a loan offer, a loan approval, a rate quote or a commitment to lend.
        You can&rsquo;t apply for a loan here. Reading a guide, using a calculator or signing up for
        a session doesn&rsquo;t make you a client or a borrower.
      </p>
      <p>
        {AUTHOR.name} is a {AUTHOR.role.toLowerCase()}, NMLS #{COMPLIANCE.nmlsId}.
      </p>

      <h2>Calculators</h2>
      <p>
        The calculators work from the numbers you type in and the assumptions shown beside them. The
        result is an estimate. Your lender&rsquo;s figures will be different, because taxes,
        insurance, fees and rates depend on the property and on you.
      </p>

      <h2>Limits, fees and rules change</h2>
      <p>
        Loan limits, fees and program rules change, some of them every year. Check a figure with the
        agency that sets it, or with your lender, before you rely on it. Many of the older articles
        describe rules as they were when the article was written. The{" "}
        <Link href="/editorial-disclosure/">editorial and financial disclosure</Link> explains how
        to tell which is which.
      </p>

      <h2>Links to other sites</h2>
      <p>
        We link to government agencies, YouTube, Microsoft Teams and other sites we don&rsquo;t run.
        We aren&rsquo;t responsible for what they say or how they handle your information. A link is
        not an endorsement.
      </p>

      <h2>Using our content</h2>
      <p>
        You can read, print and share links to anything here for your own use. Please ask before you
        republish an article, a photo or a video. Names and logos of agencies and other companies
        belong to their owners.
      </p>

      <h2>Things you can&rsquo;t do</h2>
      <p>
        Don&rsquo;t try to break into the site, overload it, or use it to break the law. Don&rsquo;t
        send us someone else&rsquo;s information without their permission. Don&rsquo;t copy the site
        in bulk with software.
      </p>

      <h2>No warranty</h2>
      <p>
        We try to keep the site correct and working, but we don&rsquo;t promise that it is complete,
        current or free of mistakes. You use it at your own risk. As far as the law allows, we
        aren&rsquo;t responsible for a loss that comes from relying on it.
      </p>

      <h2>Privacy and changes</h2>
      <p>
        The <Link href="/privacy/">privacy policy</Link> covers cookies, analytics and advertising.
        We may change these terms, and the date at the top shows when we last did.
      </p>
      <p>
        Questions go to the <Link href="/contact/">contact page</Link>.
      </p>
    </PolicyPage>
  );
}
