import type { Metadata } from "next";
import Link from "next/link";
import {
  BATCH_PACKAGES,
  COUPON_CODE,
  getSiteUrl,
  LAST_MODIFIED_ISO,
  REFERRAL_LINKS,
  SITE_NAME,
} from "@/lib/siteConfig";
import { SubpageNavbar } from "@/components/SiteChrome";
import { SiteFooter } from "@/components/SiteFooter";

export const dynamic = "force-dynamic";

const SITE_URL = getSiteUrl();
const PAGE_URL = `${SITE_URL}/quizrr-pass-review-2027`;

export const metadata: Metadata = {
  title: `Quizrr Pass Review 2027: MathonGo Coupon Code ${COUPON_CODE} (₹1,000 OFF)`,
  description: `Honest Quizrr Pass 2027 review for 13 engineering exams. Features, 2,500+ tests, 99%ile refund, and verified ₹13,999 net checkout with MathonGo discount code ${COUPON_CODE}.`,
  keywords: [
    "Quizrr Pass coupon code",
    "Quizrr Pass review 2027",
    "MathonGo Quizrr Pass discount",
    COUPON_CODE,
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: `Quizrr Pass Review 2027: Code ${COUPON_CODE} Discount & Net Fee`,
    description: `Honest Quizrr Pass 2027 review covering 13 engineering exams, 2,500+ tests, and ₹13,999 net checkout with code ${COUPON_CODE}.`,
    images: [`${SITE_URL}/mathongo-offer.jpg`],
    siteName: SITE_NAME,
  },
};

export default function QuizrrPassReviewPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Guides",
            item: `${SITE_URL}/coupon`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Quizrr Pass Review 2027",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "Article",
        headline:
          "Quizrr Pass Review 2027 — Is MathonGo Quizrr Pass Worth It for JEE, BITSAT & UGEE?",
        author: { "@type": "Organization", name: SITE_NAME },
        datePublished: "2026-10-18",
        dateModified: LAST_MODIFIED_ISO,
        description: `Comprehensive review of MathonGo Quizrr Pass 2027 covering 13 engineering exams, 2,500+ tests, analytics depth, 99%ile refund, pricing, and how to save ₹1,000 with code ${COUPON_CODE}.`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SubpageNavbar activePath="/quizrr-pass-review-2027" />

      <main className="article-container">
        <div className="breadcrumb">
          <Link href="/">Home</Link> &rsaquo; <Link href="/coupon">Guides</Link>{" "}
          &rsaquo; <span>Quizrr Pass Review 2027</span>
        </div>

        <h1 className="article-h1">
          Quizrr Pass Review 2027 — Is MathonGo Quizrr Pass Worth It?
        </h1>

        <div className="direct-answer-box">
          <strong>Verdict:</strong> <strong>Yes, Quizrr Pass is worth it</strong>{" "}
          for multi-exam engineering aspirants targeting JEE Main, JEE Advanced,
          and BITSAT. At <strong>₹13,999 net</strong> with code{" "}
          <strong className="code-pill">{COUPON_CODE}</strong> (₹1,000 EXTRA OFF
          the ₹14,999 standard offer price / ₹33,990 official MRP), you unlock{" "}
          <strong>2,500+ tests</strong> across 13 engineering entrance exams —
          including 935+ JEE Main tests, Advanced tests, BITSAT simulators, and
          15-page diagnostic analytics.
        </div>

        <h2 className="article-h2">What Is Quizrr Pass?</h2>
        <p className="article-p">
          Quizrr Pass is MathonGo&apos;s all-access subscription that bundles
          every engineering test series on the Quizrr platform into one
          purchase. Instead of buying JEE Main, JEE Advanced, BITSAT, and
          regional exam packages separately, students get unified access to
          2,500+ tests spanning full QAFTs, PYQ shift mocks (2021–2026),
          chapter-wise tests, and subject tests for all 13 exams.
        </p>

        <h2 className="article-h2">
          Quizrr Pass vs Individual Series — What You Get
        </h2>
        <div className="article-grid-2">
          <div className="article-card">
            <h3
              className="article-h3"
              style={{ color: "var(--primary-600)", marginTop: 0 }}
            >
              Tests Included in Quizrr Pass
            </h3>
            <ul
              style={{
                listStyle: "none",
                fontSize: "0.92rem",
                color: "var(--ink-soft)",
                lineHeight: 2.1,
              }}
            >
              <li>🎯 30 Full Syllabus QAFTs (JEE Main)</li>
              <li>📐 127 PYQ Shift-Wise Mocks (2021–2026)</li>
              <li>📚 275 PYQ Chapter Tests</li>
              <li>🔢 471 Chapter Tests (Physics + Chem + Math)</li>
              <li>🚀 JEE Advanced Paper 1 &amp; 2 Mocks</li>
              <li>⚡ BITSAT 130-Question Speed &amp; Bonus Simulators</li>
              <li>🏛 UGEE REAP &amp; SUPR, VITEEE, MET, WBJEE Portals</li>
            </ul>
          </div>

          <div className="article-card">
            <h3
              className="article-h3"
              style={{ color: "var(--green)", marginTop: 0 }}
            >
              Analytics Per Test
            </h3>
            <ul
              style={{
                listStyle: "none",
                fontSize: "0.92rem",
                color: "var(--ink-soft)",
                lineHeight: 2.1,
              }}
            >
              <li>📊 Predicted JEE Percentile &amp; Shift Rank</li>
              <li>⏱ Time Spent on Each Wrong Question</li>
              <li>🏷 Silly Mistake Tagging</li>
              <li>📓 Automated Error Notebook</li>
              <li>📈 Subject &amp; Topic Accuracy Matrix</li>
              <li>🔍 Comparison vs 50,000+ peer pool</li>
              <li>🎓 15-Page Post-Test Report PDF</li>
            </ul>
          </div>
        </div>

        <h2 className="article-h2">
          Quizrr Pass Pricing &amp; Tiered Discount with {COUPON_CODE}
        </h2>
        <div className="table-wrap">
          <table className="comp-table">
            <thead>
              <tr>
                <th>Package</th>
                <th>Official MRP</th>
                <th>Standard Offer</th>
                <th>Code {COUPON_CODE} Extra OFF</th>
                <th className="featured">Net Checkout Price</th>
                <th>Referral Link</th>
              </tr>
            </thead>
            <tbody>
              {BATCH_PACKAGES.map((pkg) => (
                <tr key={pkg.key}>
                  <td className="metric">
                    <strong>{pkg.name}</strong>
                  </td>
                  <td
                    style={{
                      color: "var(--muted)",
                      textDecoration: "line-through",
                    }}
                  >
                    {pkg.mrp}
                  </td>
                  <td>{pkg.offer}</td>
                  <td style={{ color: "var(--yellow-text)", fontWeight: 800 }}>
                    {pkg.discountPill}
                  </td>
                  <td
                    className="featured"
                    style={{
                      color: "var(--green)",
                      fontWeight: 800,
                      fontFamily: "var(--mono)",
                    }}
                  >
                    {pkg.net}
                  </td>
                  <td>
                    <a
                      href={pkg.referralLink}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="badge-em"
                    >
                      Open Link ↗
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="article-h2">Who Should Buy Quizrr Pass?</h2>
        <div className="article-grid-2">
          <div className="article-card">
            <h3
              className="article-h3"
              style={{ color: "var(--green)", marginTop: 0 }}
            >
              ✅ Best For
            </h3>
            <ul
              style={{
                fontSize: "0.92rem",
                color: "var(--ink-soft)",
                lineHeight: 2.05,
                listStyle: "none",
              }}
            >
              <li>🎓 Students attempting JEE Main + Advanced both</li>
              <li>⚡ BITSAT aspirants alongside JEE prep</li>
              <li>
                📊 Students targeting backup exams like UGEE, VITEEE, WBJEE
              </li>
              <li>💡 Drop-year students needing full multi-exam breadth</li>
            </ul>
          </div>
          <div className="article-card">
            <h3
              className="article-h3"
              style={{ color: "var(--red)", marginTop: 0 }}
            >
              ❌ Skip If
            </h3>
            <ul
              style={{
                fontSize: "0.92rem",
                color: "var(--ink-soft)",
                lineHeight: 2.05,
                listStyle: "none",
              }}
            >
              <li>
                🎯 Only targeting JEE Main (buy JEE Main standalone series at
                ₹5,800 net)
              </li>
              <li>
                📅 Less than 2 months left and focusing purely on one single
                syllabus
              </li>
              <li>
                💸 Tight budget — the standalone JEE Main series covers 935+
                tests at ₹5,800 net
              </li>
            </ul>
          </div>
        </div>

        <div className="article-card" style={{ margin: "24px 0" }}>
          <p className="article-p" style={{ marginBottom: 12 }}>
            To test your shift score or simulate negative marking deductions
            before enrolling, visit our homepage{" "}
            <Link href="/" className="inline-link">
              MathonGo Coupon Code 2027 ({COUPON_CODE})
            </Link>
            . To view individual test batches with code pre-applied, browse our{" "}
            <Link href="/coupon" className="inline-link">
              Verified Quizrr Checkout Directory
            </Link>
            .
          </p>
          <p className="article-p" style={{ marginBottom: 0 }}>
            Related Guides: Compare Quizrr against offline alternatives in our{" "}
            <Link
              href="/allen-vs-motion-vs-mathongo-test-series"
              className="inline-link"
            >
              Allen vs Motion vs MathonGo Guide
            </Link>
            , or check timing strategies in our{" "}
            <Link
              href="/when-to-buy-mathongo-test-series-diwali-sale"
              className="inline-link"
            >
              When to Buy MathonGo Test Series Guide
            </Link>
            .
          </p>
        </div>

        <div className="cta-box">
          <h2>Get Quizrr Pass with ₹1,000 OFF</h2>
          <p>
            Apply verified code <strong>{COUPON_CODE}</strong> at checkout on
            Quizrr to get ₹1,000 EXTRA OFF on Quizrr Pass (net ₹13,999). 100%
            refund scholarship eligible on 99.00+ percentile.
          </p>
          <a
            href={REFERRAL_LINKS.quizrrPass}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="cta-btn-primary"
          >
            Claim Quizrr Pass Discount (Code {COUPON_CODE}) &rarr;
          </a>
        </div>
      </main>

      <SiteFooter variant="home" />
    </>
  );
}
