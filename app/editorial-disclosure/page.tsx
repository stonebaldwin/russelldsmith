import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage } from "@/components/PolicyPage";
import { AUTHOR, COMPLIANCE, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Editorial and Financial Disclosure",
  description: `How guides on ${SITE.name}'s website are written and checked, what the dates on them mean, and how the site and ${SITE.name} make money.`,
  alternates: { canonical: "/editorial-disclosure/" },
};

// TODO(compliance): Russell and compliance need to approve this wording, the part about
// how he is paid most of all. Update "Advertising" on the day ads are turned on.
export default function EditorialDisclosurePage() {
  return (
    <PolicyPage
      path="/editorial-disclosure/"
      title="Editorial and financial disclosure"
      intro="How the guides are written and checked, what the dates on them mean, and who pays for the site."
      updated="2026-12-29"
    >
      <h2>The guides are education</h2>
      <p>
        They explain how home loans work and what the rules say. They can&rsquo;t tell you which loan
        is right for you, and they aren&rsquo;t legal, tax or financial advice. Nothing here is a
        loan offer, a rate quote or a commitment to lend.
      </p>

      <h2>How Russell is paid</h2>
      <p>
        {AUTHOR.name} is a {AUTHOR.role.toLowerCase()}, NMLS #{COMPLIANCE.nmlsId}. He may be paid if
        you get a loan through him. Get a quote from at least one other lender before you choose.
      </p>

      <h2>How the guides are written and checked</h2>
      <p>
        A limit, fee, ratio or rule in a loan guide has to come from the agency that sets it. That
        means VA, HUD, USDA, the Federal Housing Finance Agency, the Consumer Financial Protection
        Bureau, Fannie Mae, Freddie Mac, or a state housing agency. Each guide lists those pages
        under Sources, with the date they were checked.
      </p>
      <p>
        We use AI software to help draft and check some pages. The figures are compared with the
        agency&rsquo;s own page before they are published. A few of the older articles came from guest
        writers.
      </p>

      <h2>What the dates mean</h2>
      <div className="table-scroll" role="region" aria-label="What the dates mean" tabIndex={0}>
        <table className="data-table" data-cols="2">
          <thead>
            <tr>
              <th scope="col">On the page</th>
              <th scope="col">What it means</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Reviewed</th>
              <td>The whole article was read again on that date and its facts checked against its sources.</td>
            </tr>
            <tr>
              <th scope="row">Figures and rules checked</th>
              <td>On that date, the numbers and rules on a loan page matched the agency pages it lists.</td>
            </tr>
            <tr>
              <th scope="row">Written</th>
              <td>When the article first came out. It has not been reviewed since.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Most articles in the <Link href="/blog/">guide library</Link>{" "}
        were written between 2014 and 2021 for an earlier website. The ones nobody has reviewed open with a notice that says when
        they were written. The background may still help, but don&rsquo;t rely on an old limit, fee
        or rate. The loan pages and the <Link href="/#figures-h">homepage figures</Link> have the
        current ones.
      </p>

      <h2>Advertising</h2>
      <p>
        This site doesn&rsquo;t show ads today. We plan to use Google AdSense, which pays us when ads
        are seen or clicked. When it starts:
      </p>
      <ul>
        <li>Ads will be labeled and kept apart from the text.</li>
        <li>They will appear only on articles that have been reviewed.</li>
        <li>Google will choose them. Some may be for lenders, and an ad is not a recommendation.</li>
        <li>Buying an ad won&rsquo;t give a company any say in a guide.</li>
      </ul>
      <p>
        The <Link href="/privacy/">privacy policy</Link> explains how Google uses cookies for ads and
        how to turn personalized ads off.
      </p>

      <h2>Corrections</h2>
      <p>
        If something here is wrong or out of date, please tell us through the{" "}
        <Link href="/contact/">contact page</Link>. We correct the page and change its date.
      </p>
    </PolicyPage>
  );
}
