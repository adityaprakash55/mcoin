import type { Metadata } from "next";
import Link from "next/link";
import {
  BATCH_PACKAGES,
  COUPON_CODE,
  getSiteUrl,
  LAST_MODIFIED_ISO,
  SITE_NAME,
} from "@/lib/siteConfig";
import { SubpageNavbar } from "@/components/SiteChrome";
import { SiteFooter } from "@/components/SiteFooter";

export const dynamic = "force-dynamic";

const SITE_URL = getSiteUrl();
const PAGE_URL = `${SITE_URL}/editorial-policy`;

export const metadata: Metadata = {
  title: `Editorial & Pricing Verification Policy — ${SITE_NAME}`,
  description:
    "Our editorial standards for verifying Quizrr pricing, NTA CBT test counts, 99 percentile scholarship refund rules, and transparent affiliate disclosures.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: `Editorial & Pricing Verification Policy — ${SITE_NAME}`,
    description:
      "Our editorial standards for verifying Quizrr pricing, NTA CBT test counts, 99 percentile scholarship refund rules, and transparent affiliate disclosures.",
    images: [`${SITE_URL}/mathongo-offer.jpg`],
    siteName: SITE_NAME,
  },
};

export default function EditorialPolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: `Editorial & Pricing Verification Policy — ${SITE_NAME}`,
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Editorial Policy",
              item: PAGE_URL,
            },
          ],
        },
      },
      {
        "@type": "Article",
        headline: `Editorial & Pricing Verification Policy — ${SITE_NAME}`,
        author: { "@type": "Organization", name: SITE_NAME },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: `${SITE_URL}/`,
        },
        datePublished: "2026-10-18T12:00:00+05:30",
        dateModified: LAST_MODIFIED_ISO,
        mainEntityOfPage: PAGE_URL,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SubpageNavbar activePath="/editorial-policy" />

      <main className="article-narrow">
        <span className="section-tag">
          E-E-A-T Compliance &bull; Editorial Standards
        </span>
        <h1 className="article-h1">
          Editorial Standards &amp; Pricing Verification Policy
        </h1>

        <div className="article-card" style={{ marginBottom: 28 }}>
          <h2 className="article-h2" style={{ marginTop: 0 }}>
            1. Verification Methodology: Direct Quizrr &amp; NTA Auditing
          </h2>
          <p className="article-p">
            Accuracy and student trust are the cornerstones of {SITE_NAME}{" "}
            (<strong>www.mathongo.co.in</strong>). Every fee tier, discount
            amount, coupon code, and syllabus claim published on this portal
            undergoes strict verification:
          </p>
          <ul
            style={{
              color: "var(--ink-soft)",
              paddingLeft: 20,
              lineHeight: 1.85,
            }}
          >
            <li>
              <strong>Direct Quizrr Checkout Audits:</strong> We do not rely on
              third-party aggregators or hearsay. Referral code{" "}
              <strong className="code-pill">{COUPON_CODE}</strong> and its direct
              shareable links are verified directly against official checkout
              flows on <code>quizrr.in</code> and <code>mathongo.com</code>.
            </li>
            <li>
              <strong>NTA Information Bulletin Cross-Referencing:</strong> Exam
              patterns, question distributions (75 questions, +4/&minus;1
              marking, numerical answer limits), and shift normalization
              methodologies are checked against official releases from the
              National Testing Agency (
              <a
                href="https://jeemain.nta.nic.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                jeemain.nta.nic.in
              </a>
              ).
            </li>
            <li>
              <strong>Anti-Piracy Policy:</strong> We uphold intellectual
              property rights. We never host, link to, or distribute pirated
              coaching test papers or PDFs. All mock test references connect
              students to official NTA mock interfaces (
              <a
                href="https://nta.ac.in/Quiz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                nta.ac.in/Quiz
              </a>
              ).
            </li>
          </ul>
        </div>

        <h2 className="article-h2">
          2. Single Source of Truth Pricing Registry
        </h2>
        <div className="article-card" style={{ marginBottom: 28 }}>
          <p className="article-p">
            Many online coupon portals publish unverified blanket statements
            like &ldquo;Flat ₹1,000 OFF on all courses&rdquo;. We strictly
            reject this practice. Our site adheres to a single source of truth
            configuration reflecting the verified 2027 Quizrr fee structure:
          </p>
          <div className="table-wrap" style={{ marginBottom: 16 }}>
            <table className="comp-table" style={{ minWidth: 520 }}>
              <thead>
                <tr>
                  <th>Test Series Package</th>
                  <th>Official MRP</th>
                  <th>Standard Offer</th>
                  <th>Code {COUPON_CODE} Discount</th>
                  <th className="featured">Net Checkout Price</th>
                </tr>
              </thead>
              <tbody>
                {BATCH_PACKAGES.map((pkg) => (
                  <tr key={pkg.key}>
                    <td className="metric">{pkg.name}</td>
                    <td>{pkg.mrp}</td>
                    <td>{pkg.offer}</td>
                    <td style={{ color: "var(--green)", fontWeight: 700 }}>
                      {pkg.discountPill}
                    </td>
                    <td
                      className="featured"
                      style={{ color: "var(--primary-600)", fontWeight: 800 }}
                    >
                      {pkg.net}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p
            style={{
              fontSize: "0.9rem",
              color: "var(--muted)",
              margin: 0,
            }}
          >
            Every comparison table, FAQ, and schema markup across this site is
            strictly synchronized to this matrix.
          </p>
        </div>

        <h2 className="article-h2">
          3. 100% Fee Refund Scholarship Claim Rules
        </h2>
        <div className="article-card" style={{ marginBottom: 28 }}>
          <p className="article-p">
            MathonGo operates a widely recognized performance scholarship: a{" "}
            <strong>100% net fee refund</strong> for students scoring 99.00+
            percentile in JEE Main 2027 Session 1 or Session 2. Our editorial
            team verifies that:
          </p>
          <ul
            style={{
              color: "var(--ink-soft)",
              paddingLeft: 20,
              lineHeight: 1.85,
            }}
          >
            <li>
              Applying peer referral code <strong>{COUPON_CODE}</strong> does
              NOT void or compromise scholarship eligibility.
            </li>
            <li>
              The refund applies to the net amount paid at checkout (e.g.,
              ₹5,800 net for JEE Main or ₹13,999 net for Quizrr Pass).
            </li>
            <li>
              The claim window requires submitting your official NTA scorecard
              and registered roll number within 30 days of result declaration on
              MathonGo&apos;s scholarship portal.
            </li>
          </ul>
          <p className="article-p" style={{ marginTop: 12, marginBottom: 0 }}>
            Read our full breakdown in the{" "}
            <Link
              href="/mathongo-99-percentile-refund-scholarship"
              className="inline-link"
            >
              MathonGo 99 Percentile Refund Scholarship Guide
            </Link>
            .
          </p>
        </div>

        <h2 className="article-h2">
          4. Affiliate &amp; Referral Transparency (FTC &amp; ASCI Compliance)
        </h2>
        <div className="article-card">
          <p className="article-p">
            In accordance with Federal Trade Commission (FTC) guidelines and
            Advertising Standards Council of India (ASCI) digital media
            disclosure standards:
          </p>
          <ul
            style={{
              color: "var(--ink-soft)",
              paddingLeft: 20,
              lineHeight: 1.85,
              marginBottom: 14,
            }}
          >
            <li>
              <strong>Referral Relationship:</strong> Outbound batch links on
              this website are student referral links paired with authorized
              referral code <strong className="code-pill">{COUPON_CODE}</strong>
              .
            </li>
            <li>
              <strong>Student Savings:</strong> Using this code reduces the
              student&apos;s checkout price by ₹200 to ₹1,000 extra beneath the
              standard offer price.
            </li>
            <li>
              <strong>Sponsored Tagging:</strong> All outbound commercial
              buttons and links are explicitly tagged with{" "}
              <code>rel=&quot;noopener noreferrer sponsored&quot;</code>.
            </li>
          </ul>
          <p className="article-p" style={{ marginBottom: 0 }}>
            For batch selection with code pre-applied, visit our{" "}
            <Link href="/coupon" className="inline-link">
              Verified Quizrr Checkout Directory
            </Link>{" "}
            or practice on our{" "}
            <Link href="/" className="inline-link">
              MathonGo Coupon Code 2027 ({COUPON_CODE})
            </Link>{" "}
            landing page.
          </p>
        </div>
      </main>

      <SiteFooter variant="home" />
    </>
  );
}
