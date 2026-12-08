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
const PAGE_URL = `${SITE_URL}/when-to-buy-mathongo-test-series-diwali-sale`;

export const metadata: Metadata = {
  title: `When to Buy MathonGo Test Series: 2027 Sale & Coupon Code ${COUPON_CODE}`,
  description: `Best time to purchase MathonGo Quizrr test series for JEE 2027: discount windows, launch dates, price trends, and year-round savings with MathonGo discount code ${COUPON_CODE}.`,
  keywords: [
    "When to buy MathonGo test series",
    "MathonGo sale discount 2027",
    "MathonGo coupons",
    COUPON_CODE,
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "When to Buy MathonGo Test Series: 2027 Sale & Timing",
    description: `Data-driven guide on the best time to purchase MathonGo Quizrr test series for JEE 2027 and verified year-round savings with code ${COUPON_CODE}.`,
    images: [`${SITE_URL}/mathongo-offer.jpg`],
    siteName: SITE_NAME,
  },
};

export default function SaleTimingPage() {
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
            name: "When to Buy MathonGo Test Series 2027",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "Article",
        headline:
          "When to Buy MathonGo Test Series — Offers, Launch Windows & Best Discount Timing 2027",
        author: { "@type": "Organization", name: SITE_NAME },
        datePublished: "2026-10-18",
        dateModified: LAST_MODIFIED_ISO,
        description: `Data-driven guide on the best time to purchase MathonGo Quizrr test series for JEE 2027 and code ${COUPON_CODE}.`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SubpageNavbar activePath="/when-to-buy-mathongo-test-series-diwali-sale" />

      <main className="article-container">
        <div className="breadcrumb">
          <Link href="/">Home</Link> &rsaquo; <Link href="/coupon">Guides</Link>{" "}
          &rsaquo; <span>When to Buy MathonGo Test Series</span>
        </div>

        <h1 className="article-h1">
          When to Buy MathonGo Test Series — Offers &amp; Best Discount Timing
          2027
        </h1>

        <div className="direct-answer-box gold">
          <strong>Short Answer:</strong> The best time to buy MathonGo Quizrr
          test series is <strong>now</strong> — before the January 2027 Session
          1 sprint — to maximize mock test attempts. Use code{" "}
          <strong className="code-pill">{COUPON_CODE}</strong> at checkout for
          verified extra discounts (JEE Main 2027 net ₹5,800, Combo net ₹8,490,
          Quizrr Pass net ₹13,999, NEET net ₹5,500). This code works year-round
          without waiting for flash sales.
        </div>

        <h2 className="article-h2">
          MathonGo Price &amp; Sale Timeline — Late 2026 to April 2027
        </h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot gold" />
            <div className="timeline-content">
              <div className="timeline-month">
                November – December 2026 (Pre-January Window)
              </div>
              <h3 className="article-h3" style={{ marginTop: 4 }}>
                Prime Enrollment Window — Best Time to Buy
              </h3>
              <p className="article-p" style={{ marginBottom: 0 }}>
                MathonGo offers active 2027 batches. Stack code{" "}
                <strong className="code-pill">{COUPON_CODE}</strong> on top of
                standard offer prices for extra savings. JEE Main 2027 net
                checkout is <strong>₹5,800</strong> (from ₹6,000 offer / ₹12,000
                MRP).
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-content">
              <div className="timeline-month">Late December 2026</div>
              <h3 className="article-h3" style={{ marginTop: 4 }}>
                Final Pre-Session 1 Sprint
              </h3>
              <p className="article-p" style={{ marginBottom: 0 }}>
                Test frequency ramps up with Full-Syllabus QAFTs. Code{" "}
                <strong>{COUPON_CODE}</strong> continues to work. Enrolling now
                gives critical weeks of mock practice before January exams.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-content">
              <div className="timeline-month">January 2027</div>
              <h3 className="article-h3" style={{ marginTop: 4 }}>
                JEE Main Session 1 — Final Days
              </h3>
              <p className="article-p" style={{ marginBottom: 0 }}>
                Last-minute enrollments focus primarily on Shift PYQ mocks
                (2021–2026) and the Error Notebook to eliminate silly mistakes
                before D-day.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot green" />
            <div className="timeline-content">
              <div className="timeline-month">February – April 2027</div>
              <h3 className="article-h3" style={{ marginTop: 4 }}>
                Session 2 &amp; Advanced Prep Window
              </h3>
              <p className="article-p" style={{ marginBottom: 0 }}>
                Code <strong>{COUPON_CODE}</strong> remains active for Session 2
                and JEE Advanced enrollments. Students aiming to boost their
                percentile use diagnostic analytics to plug weak chapter gaps.
              </p>
            </div>
          </div>
        </div>

        <h2 className="article-h2">
          Why Code {COUPON_CODE} Beats Waiting for a Sale
        </h2>
        <div className="article-grid-3">
          <div className="article-card">
            <h3
              className="article-h3"
              style={{ color: "var(--yellow-text)", marginTop: 0 }}
            >
              Works Year-Round
            </h3>
            <p className="article-p" style={{ marginBottom: 0 }}>
              Unlike temporary flash offers that expire quickly, {COUPON_CODE} is
              an active public student code — apply it any day to unlock
              verified extra discounts.
            </p>
          </div>
          <div className="article-card">
            <h3
              className="article-h3"
              style={{ color: "var(--green)", marginTop: 0 }}
            >
              Guaranteed Net Savings
            </h3>
            <p className="article-p" style={{ marginBottom: 0 }}>
              Code {COUPON_CODE} takes ₹200 OFF JEE Main (₹5,800 net), ₹500 OFF
              Combo (₹8,490 net), and ₹1,000 OFF Quizrr Pass (₹13,999 net)
              directly at checkout.
            </p>
          </div>
          <div className="article-card">
            <h3
              className="article-h3"
              style={{ color: "var(--primary-600)", marginTop: 0 }}
            >
              Early Enrollment = More Tests
            </h3>
            <p className="article-p" style={{ marginBottom: 0 }}>
              The 935+ Quizrr tests follow an optimal preparation schedule.
              Enrolling early gives you time to attempt full-length QAFTs and
              master the NTA TCS iON interface.
            </p>
          </div>
        </div>

        <h2 className="article-h2">
          Verified 2027 Price Summary with Code {COUPON_CODE}
        </h2>
        <div className="table-wrap">
          <table className="comp-table">
            <thead>
              <tr>
                <th>Package</th>
                <th>Standard Offer</th>
                <th className="featured">With {COUPON_CODE}</th>
                <th>Extra Discount</th>
                <th>Direct Link</th>
              </tr>
            </thead>
            <tbody>
              {BATCH_PACKAGES.map((pkg) => (
                <tr key={pkg.key}>
                  <td className="metric">{pkg.name}</td>
                  <td
                    style={{
                      color: "var(--muted)",
                      textDecoration: "line-through",
                    }}
                  >
                    {pkg.offer}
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
                  <td style={{ color: "var(--yellow-text)", fontWeight: 800 }}>
                    {pkg.discountPill}
                  </td>
                  <td>
                    <a
                      href={pkg.referralLink}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="badge-em"
                    >
                      Claim ↗
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="cta-box">
          <h2>Lock in Verified Code {COUPON_CODE} Savings Now</h2>
          <p>
            Apply code <strong>{COUPON_CODE}</strong> at checkout today. The
            earlier you enroll, the more full-length test data and analytics
            feedback you have before January 2027.
          </p>
          <a
            href={REFERRAL_LINKS.jeeMain}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="cta-btn-primary"
          >
            Claim MathonGo Test Series Discount (Code {COUPON_CODE}) &rarr;
          </a>
        </div>
      </main>

      <SiteFooter variant="home" />
    </>
  );
}
