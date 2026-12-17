import type { Metadata } from "next";
import Link from "next/link";
import {
  BATCH_PACKAGES,
  COUPON_CODE,
  getSiteUrl,
  LAST_MODIFIED_ISO,
  LAST_VERIFIED_DATE,
  SHORT_MONTH_YEAR,
  SITE_DOMAIN,
  SITE_NAME,
} from "@/lib/siteConfig";
import {
  buildFaqSchema,
  buildOfferCatalogSchema,
  buildOrganizationSchema,
  buildWebPageSchema,
  buildWebsiteSchema,
  type FaqEntry,
} from "@/lib/seoSchema";
import { HomeNavbar, MobileFloatingDock } from "@/components/SiteChrome";
import { SiteFooter } from "@/components/SiteFooter";
import { PercentileEstimator } from "@/components/PercentileEstimator";
import { NegativeMarkingSim } from "@/components/NegativeMarkingSim";
import { FeeCalculator } from "@/components/FeeCalculator";
import { CbtDemo } from "@/components/CbtDemo";
import { CopyCodeBadge, HeroCouponStrip } from "@/components/CopyCodeBadge";

export const revalidate = 3600;

const SITE_URL = getSiteUrl();

export const metadata: Metadata = {
  title: `MathonGo Coupons 2027 (${COUPON_CODE}) — Verified Quizrr Discount Codes`,
  description: `Verified MathonGo coupons & discount code ${COUPON_CODE} (${SHORT_MONTH_YEAR}): Save ₹1,000 OFF Quizrr Pass (₹13,999), ₹500 OFF JEE Combo & NEET, ₹200 OFF JEE Main (₹5,800) + JEE Mock Lab.`,
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      "en-IN": `${SITE_URL}/`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    title: `MathonGo Coupons 2027 (${COUPON_CODE}) — Verified Quizrr Discount Codes`,
    description: `Active MathonGo coupons for 2027: apply code ${COUPON_CODE} at Quizrr checkout for ₹5,800 net JEE Main, ₹8,490 JEE Combo, ₹13,999 Quizrr Pass, and ₹5,500 NEET.`,
    images: [
      {
        url: `${SITE_URL}/mathongo-offer.jpg`,
        width: 1200,
        height: 630,
        alt: `MathonGo Coupons 2027 ${COUPON_CODE} — Quizrr Test Series Savings`,
      },
    ],
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: `MathonGo Coupons 2027 (${COUPON_CODE}) — Up to ₹1,000 OFF`,
    description: `Working MathonGo coupons (${COUPON_CODE}): ₹1,000 OFF Quizrr Pass, ₹500 OFF Combo & NEET, ₹200 OFF JEE Main 2027.`,
    images: [`${SITE_URL}/mathongo-offer.jpg`],
  },
};

const HOME_FAQS: FaqEntry[] = [
  {
    q: `Which MathonGo coupon code is working in ${SHORT_MONTH_YEAR} for 2027 batches?`,
    a: `The verified working code across MathonGo and Quizrr 2027 test series is ${COUPON_CODE}. Applying ${COUPON_CODE} at checkout deducts ₹1,000 extra on Quizrr Pass (₹13,999 net), ₹500 extra on JEE Main + Advanced Combo (₹8,490 net) and NEET 2027 (₹5,500 net), and ₹200 extra on JEE Main 2027 (₹5,800 net).`,
  },
  {
    q: `Why do different MathonGo coupons give ₹200, ₹500, or ₹1,000 OFF instead of one flat rate?`,
    a: `Quizrr calculates referral and student coupon deductions by batch tier rather than one flat rupee amount. Standalone JEE Main 2027 receives ₹200 extra OFF beneath its ₹6,000 standard offer, mid-tier JEE Combo and NEET receive ₹500 extra OFF, and the 13-exam Quizrr Pass unlocks the full ₹1,000 extra OFF.`,
  },
  {
    q: `Does applying ${COUPON_CODE} cancel the MathonGo 99 percentile fee refund?`,
    a: `No. Students who enroll using ${COUPON_CODE} remain fully eligible for MathonGo's performance refund. When you score 99.00 percentile or higher in JEE Main 2027 (Session 1 or Session 2) and submit your NTA scorecard within the claim window, 100% of your net paid checkout fee is refunded—making your effective test series cost ₹0.`,
  },
  {
    q: "What is the lowest net price for MathonGo JEE Main 2027 Test Series?",
    a: `After the standard offer reduction from ₹12,000 MRP to ₹6,000, entering ${COUPON_CODE} drops your net checkout fee to ₹5,800. That unlocks 935+ tests (30 full QAFTs, 471 chapter-wise mocks, and 127 shift PYQ papers) plus 15-page diagnostic analytics.`,
  },
  {
    q: "Can I use MathonGo coupons for BITSAT, UGEE, or WBJEE test series?",
    a: `Yes. Individual BITSAT, UGEE, VITEEE, MET, and WBJEE test series are bundled inside Quizrr Pass 2027 (13 engineering exams total). Entering ${COUPON_CODE} deducts ₹1,000 from the ₹14,999 offer price for a net total of ₹13,999.`,
  },
  {
    q: "How can students practice MathonGo or NTA-pattern mocks for free before buying?",
    a: "Before purchasing a paid Quizrr batch, aspirants can write MathonGo's free nationwide AYJR (Are You JEE Ready) open mock tests, solve chapter-wise PYQs on the MARKS App, use the official NTA Abhyas portal (nta.ac.in/Quiz), and test their accuracy using our free 3-subject CBT simulator and Rank Predictor.",
  },
  {
    q: "Why do promo codes such as MATH10, QUIZRR500, or JEE2026 show invalid at checkout?",
    a: `Older promotional codes from past admission cycles and short-lived festive flash sales have been retired on Quizrr's payment gateway. Use ${COUPON_CODE} in uppercase without trailing spaces, or launch your batch directly from our verified discount links.`,
  },
  {
    q: "Is MathonGo Quizrr better than Allen Digital or Motion for JEE Main 2027?",
    a: "For JEE Main specifically, Quizrr closely matches NTA's actual TCS iON difficulty curve and UI instead of skewing overly tough like Olympiad-heavy offline series. Combined with automated error tagging, 935+ tests, and the 99%ile full refund policy, it delivers stronger value per rupee for most self-study and coaching aspirants.",
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(SITE_URL),
      buildWebsiteSchema(SITE_URL),
      buildWebPageSchema({
        path: "/",
        name: `MathonGo Coupons 2027 (${COUPON_CODE}) — Verified Quizrr Discount Codes`,
        description: `Independent student hub for verified MathonGo coupons (${COUPON_CODE}), batch-wise net Quizrr pricing, 99%ile refund rules, and free JEE 2027 diagnostic tools.`,
        datePublished: "2026-10-18T12:00:00+05:30",
        dateModified: LAST_MODIFIED_ISO,
        speakableSelectors: [".hero-h1", ".answer-capsule-text"],
        siteUrl: SITE_URL,
      }),
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#app`,
        name: "JEE 2027 Score, Negative Marking & Fee Lab",
        applicationCategory: "EducationalApplication",
        operatingSystem: "All",
        url: `${SITE_URL}/`,
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        description: `Free interactive JEE Main 2027 score-to-percentile estimator, negative marking penalty calculator, 3-subject NTA CBT simulator, and Quizrr net fee calculator with coupon ${COUPON_CODE}.`,
      },
      buildOfferCatalogSchema(SITE_URL, "/#coupons"),
      buildFaqSchema(HOME_FAQS, `${SITE_URL}/#faq`),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HomeNavbar />

      <main>
        {/* Hero Surface */}
        <div className="hero-surface">
          <div className="container">
            <div className="banner-img-wrap">
              <Link
                href="/coupon"
                title={`MathonGo Coupons 2027 — Apply Verified Code ${COUPON_CODE} for ₹200 to ₹1,000 Off`}
              >
                <picture>
                  <source
                    media="(max-width: 640px)"
                    srcSet="/code-mobile.webp"
                    type="image/webp"
                  />
                  <source srcSet="/code.webp" type="image/webp" />
                  <img
                    src="/code.png"
                    alt={`MathonGo Coupons 2027 — Verified Quizrr Discount Code ${COUPON_CODE} Savings Banner`}
                    className="promo-banner-img"
                    width={1400}
                    height={468}
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
              </Link>
            </div>

            <section id="percentile">
              <div className="hero">
                <div>
                  <div className="hero-eyebrow">
                    <span className="dot-live" />
                    MathonGo Coupons · {SITE_DOMAIN} · Checked {LAST_VERIFIED_DATE}
                  </div>

                  <h1 className="hero-h1">
                    MathonGo Coupons 2027 (
                    <span className="accent">{COUPON_CODE}</span>): Verified
                    Quizrr Discount Codes &amp; JEE Mock Lab
                  </h1>

                  {/* Immediate Above-the-Fold Copy & Jump Strip */}
                  <HeroCouponStrip />

                  <div className="answer-capsule-box">
                    <p className="answer-capsule-text">
                      Looking for working <strong>MathonGo coupons</strong> in{" "}
                      {SHORT_MONTH_YEAR}? Enter student-verified code{" "}
                      <strong>{COUPON_CODE}</strong> at Quizrr checkout to
                      unlock tiered extra savings on top of standard offers:{" "}
                      <strong>₹1,000 OFF</strong> Quizrr Pass (₹13,999 net),{" "}
                      <strong>₹500 OFF</strong> JEE Main + Advanced Combo
                      (₹8,490 net) &amp; NEET 2027 (₹5,500 net), and{" "}
                      <strong>₹200 OFF</strong> JEE Main 2027 (₹5,800 net). All
                      JEE enrollments keep full 99+ percentile 100% fee refund
                      eligibility.
                    </p>
                    <dl className="quick-facts-grid">
                      <div className="qf-item">
                        <dt>Active Coupon Code</dt>
                        <dd className="qf-code">{COUPON_CODE}</dd>
                      </div>
                      <div className="qf-item">
                        <dt>Savings Range</dt>
                        <dd>₹200 – ₹1,000 Extra OFF</dd>
                      </div>
                      <div className="qf-item">
                        <dt>Eligible Batches</dt>
                        <dd>JEE Main, Combo, Pass, NEET</dd>
                      </div>
                      <div className="qf-item">
                        <dt>Effective 99%ile Cost</dt>
                        <dd>₹0 (100% Net Fee Refund)</dd>
                      </div>
                      <div className="qf-item">
                        <dt>Checked On</dt>
                        <dd id="summary-verified-date">{LAST_VERIFIED_DATE}</dd>
                      </div>
                    </dl>
                  </div>

                  <p className="hero-sub">
                    Compare all 4 batch discounts below, estimate your{" "}
                    <Link href="/jee-main-rank-predictor" className="inline-link">
                      JEE Main 2027 Rank
                    </Link>
                    , check{" "}
                    <Link
                      href="/mathongo-99-percentile-refund-scholarship"
                      className="inline-link"
                    >
                      99%ile refund rules
                    </Link>
                    , or open our{" "}
                    <Link href="/coupon" className="inline-link">
                      Batch Checkout Directory
                    </Link>
                    .
                  </p>

                  <div className="hero-stats">
                    <div className="hero-stat">
                      <span className="hero-stat-num">2,860+</span>
                      <span className="hero-stat-label">
                        99+ %ile Scorers (2026)
                      </span>
                    </div>
                    <div className="hero-stat">
                      <span className="hero-stat-num">935+</span>
                      <span className="hero-stat-label">
                        Tests in Quizrr Suite
                      </span>
                    </div>
                    <div className="hero-stat">
                      <span className="hero-stat-num highlight">
                        {COUPON_CODE}
                      </span>
                      <span
                        className="hero-stat-label"
                        style={{ color: "var(--green)" }}
                      >
                        Up to ₹1,000 OFF
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Interactive Percentile Predictor */}
                <PercentileEstimator />
              </div>
            </section>
          </div>
        </div>

        {/* Main Content */}
        <div className="container">
          {/* SECTION 1: ALL MATHONGO COUPONS & BATCH NET PRICES */}
          <section id="mathongo-coupons" className="fan-out-section">
            <span className="section-tag">
              Verified {LAST_VERIFIED_DATE}
            </span>
            <h2 className="section-h2">
              All Active MathonGo Coupons &amp; 2027 Batch Net Prices (Code{" "}
              {COUPON_CODE})
            </h2>
            <div className="fan-direct-answer">
              Every official Quizrr 2027 test series uses tiered pricing instead
              of a misleading single-value coupon claim. Below is the exact
              checkout breakdown when applying <strong>{COUPON_CODE}</strong>,
              including your net fee if you qualify for MathonGo&apos;s 99.00+
              percentile scholarship refund.
            </div>

            <div className="table-wrap">
              <table className="comp-table">
                <thead>
                  <tr>
                    <th>Test Series Package</th>
                    <th>MRP</th>
                    <th>Standard Offer</th>
                    <th>Code {COUPON_CODE} Savings</th>
                    <th className="featured">Final Checkout Fee</th>
                    <th>If 99%ile Refunded</th>
                    <th>Apply Coupon</th>
                  </tr>
                </thead>
                <tbody>
                  {BATCH_PACKAGES.map((pkg) => (
                    <tr key={pkg.key}>
                      <td className="metric">
                        <strong>{pkg.name}</strong> ({pkg.testCountLabel})
                      </td>
                      <td
                        style={{
                          textDecoration: "line-through",
                          color: "var(--muted)",
                        }}
                      >
                        {pkg.mrp}
                      </td>
                      <td>{pkg.offer}</td>
                      <td
                        style={{
                          color: "var(--yellow-text)",
                          fontWeight: 800,
                        }}
                      >
                        {pkg.discountPill}
                      </td>
                      <td
                        className="featured"
                        style={{
                          color: "var(--green)",
                          fontWeight: 800,
                          fontFamily: "var(--mono)",
                          fontSize: "1rem",
                        }}
                      >
                        {pkg.net}
                      </td>
                      <td style={{ fontWeight: 700, color: "var(--primary-700)" }}>
                        {pkg.key === "neet"
                          ? "₹0 (AIR < 10K)"
                          : "₹0 (100% Refund)"}
                      </td>
                      <td>
                        <a
                          href={pkg.referralLink}
                          target="_blank"
                          rel="noopener noreferrer sponsored"
                          className="badge-em"
                        >
                          Unlock {pkg.net} &rarr;
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="divider" />

          {/* SECTION 2: MATHONGO & QUIZRR RESULTS + PLATFORM ECOSYSTEM */}
          <section id="mathongo-results" className="section-block">
            <span className="section-tag">
              MathonGo &amp; Quizrr Track Record
            </span>
            <h2 className="section-h2">
              MathonGo JEE Main Results &amp; Inside the Quizrr Platform
            </h2>
            <p className="section-desc">
              Founded by Anup Gupta Sir, MathonGo powers the Quizrr CBT
              platform, the MARKS PYQ app, and nationwide AYJR open mock
              tests—delivering consistent 99+ and 100 percentile results.
            </p>

            <div className="bento-grid-4" style={{ marginTop: 22, marginBottom: 24 }}>
              <div className="bento-card">
                <div className="bento-icon blue">🏆</div>
                <div className="bento-title">2,860+ Scored 99+ %ile</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Over <strong>2,860+ Quizrr &amp; MathonGo test takers</strong>{" "}
                  crossed the <strong>99+ percentile</strong> mark in JEE Main
                  2026, including <strong>100 percentile</strong> (Shreyas
                  Mishra) and 99.9+ %ile top rankers.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon emerald">💸</div>
                <div className="bento-title">100% Fee Refunded</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Every student scoring <strong>99.00+ percentile</strong> in
                  JEE Main Session 1 or 2 receives a full 100% refund of their
                  net fee—even when enrolled with code{" "}
                  <strong className="code-pill">{COUPON_CODE}</strong>.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon amber">📊</div>
                <div className="bento-title">15-Page AI Analytics</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Quizrr pinpoints silly mistakes vs. conceptual gaps, tracks
                  per-question time wastage, and builds your automated{" "}
                  <strong>My Mistakes Notebook</strong> after every mock.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon blue">📘</div>
                <div className="bento-title">Revision Kit &amp; MARKS</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Includes Formula Revision Sheets, Physics Graphs, Organic
                  Reaction Mechanisms &amp; NCERT Chemistry Tables alongside
                  free <strong>AYJR</strong> &amp; <strong>MARKS App</strong>{" "}
                  PYQs.
                </p>
              </div>
            </div>

            <div className="table-wrap">
              <table className="comp-table">
                <thead>
                  <tr>
                    <th>MathonGo / Quizrr Highlight</th>
                    <th>2026–2027 Verified Metric</th>
                    <th>Student Benefit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="metric">JEE Main 99+ Percentile Achievers</td>
                    <td className="featured" style={{ color: "var(--green)", fontWeight: 800 }}>
                      2,860+ Students (incl. 100 %ile &amp; 99.9+ %ile)
                    </td>
                    <td>Benchmarked against 54,000+ serious JEE aspirants</td>
                  </tr>
                  <tr>
                    <td className="metric">Quizrr Test Library (JEE Main)</td>
                    <td className="featured">
                      935+ Tests (30 QFTs + 471 Chapter + 127 PYQ Shifts)
                    </td>
                    <td>1:1 NTA TCS iON CBT interface &amp; shift normalization</td>
                  </tr>
                  <tr>
                    <td className="metric">Quizrr Pass Coverage</td>
                    <td className="featured">
                      2,500+ Tests across 13 Engineering Exams
                    </td>
                    <td>Covers JEE Main, Adv, BITSAT, UGEE, VITEEE, MET &amp; WBJEE</td>
                  </tr>
                  <tr>
                    <td className="metric">Revision &amp; Error Diagnostics</td>
                    <td className="featured">
                      15-Page Report + My Mistakes + Formula Booklets
                    </td>
                    <td>Targets +25–40 mark improvement by eliminating negative guesses</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="divider" />

          {/* SECTION 3: ACTIVE VS RETIRED CODES */}
          <section id="coupon-status" className="fan-out-section">
            <span className="section-tag">Code Audit Ledger</span>
            <h2 className="section-h2">
              Working vs Retired MathonGo Coupon Codes ({SHORT_MONTH_YEAR})
            </h2>
            <div className="fan-direct-answer">
              Coupon aggregators frequently list expired promo strings from
              2024–2026 campaigns that reject at Quizrr checkout. Only active
              2027 student codes such as <strong>{COUPON_CODE}</strong>{" "}
              validate live without redemption caps.
            </div>

            <div className="table-wrap">
              <table className="comp-table">
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Checkout Status</th>
                    <th>Discount Behavior</th>
                    <th>Supported Batches</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <code className="code-pill" style={{ fontSize: "1rem" }}>
                        {COUPON_CODE}
                      </code>
                    </td>
                    <td>
                      <span className="status-badge status-active">
                        ✓ Active Today
                      </span>
                    </td>
                    <td style={{ color: "var(--green)", fontWeight: 700 }}>
                      ₹200 – ₹1,000 Extra OFF
                    </td>
                    <td>JEE Main, JEE Combo, Quizrr Pass, NEET</td>
                    <td>No usage cap; keeps 99%ile refund intact</td>
                  </tr>
                  <tr>
                    <td>
                      <code style={{ fontFamily: "var(--mono)", color: "var(--muted)" }}>
                        MATH10
                      </code>
                    </td>
                    <td>
                      <span className="status-badge status-expired">
                        ✗ Deactivated
                      </span>
                    </td>
                    <td>Legacy percentage campaign</td>
                    <td>None</td>
                    <td>Retired 2024 promotional string</td>
                  </tr>
                  <tr>
                    <td>
                      <code style={{ fontFamily: "var(--mono)", color: "var(--muted)" }}>
                        JEE2026
                      </code>
                    </td>
                    <td>
                      <span className="status-badge status-expired">
                        ✗ Deactivated
                      </span>
                    </td>
                    <td>Previous exam cycle promo</td>
                    <td>None</td>
                    <td>Replaced by 2027 batch codes</td>
                  </tr>
                  <tr>
                    <td>
                      <code style={{ fontFamily: "var(--mono)", color: "var(--muted)" }}>
                        QUIZRR500
                      </code>
                    </td>
                    <td>
                      <span className="status-badge status-expired">
                        ✗ Deactivated
                      </span>
                    </td>
                    <td>Old pilot flat discount</td>
                    <td>None</td>
                    <td>Fails validation on 2027 carts</td>
                  </tr>
                  <tr>
                    <td>
                      <code style={{ fontFamily: "var(--mono)", color: "var(--muted)" }}>
                        DIWALI2026
                      </code>
                    </td>
                    <td>
                      <span className="status-badge status-expired">
                        ✗ Expired
                      </span>
                    </td>
                    <td>Short-window festive code</td>
                    <td>None</td>
                    <td>Window closed post-sale</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="divider" />

          {/* SECTION 3: HOW TO REDEEM + FREE ALTERNATIVES */}
          <section id="how-to-use-coupons" className="fan-out-section">
            <span className="section-tag">Checkout Walkthrough</span>
            <h2 className="section-h2">
              Redeeming MathonGo Coupons on Quizrr in 4 Quick Steps
            </h2>
            <div className="fan-direct-answer">
              Enter <strong>{COUPON_CODE}</strong> strictly in uppercase with
              zero leading or trailing spaces inside the &ldquo;Have a Coupon
              Code?&rdquo; field on Quizrr before completing UPI, card, or
              net-banking payment.
            </div>

            <div className="bento-grid-4">
              <div className="bento-card">
                <div className="bento-icon blue">1</div>
                <div className="bento-title">Pick Your Target Exam</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Choose standalone <strong>JEE Main</strong> (₹5,800 net),{" "}
                  <strong>Main + Adv Combo</strong> (₹8,490),{" "}
                  <strong>Quizrr Pass</strong> (₹13,999), or{" "}
                  <strong>NEET</strong> (₹5,500).
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon emerald">2</div>
                <div className="bento-title">Sign In on Quizrr</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Use your active student mobile number and email—your test
                  portal and 99%ile scholarship tracking bind to this account.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon amber">3</div>
                <div className="bento-title">Apply {COUPON_CODE}</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Paste <strong className="code-pill">{COUPON_CODE}</strong> in
                  capital letters in the coupon input and click{" "}
                  <strong>Apply</strong> (or open our direct batch links).
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon blue">4</div>
                <div className="bento-title">Confirm Lower Total</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Verify the payable amount drops by ₹200–₹1,000 before paying,
                  and save your receipt for the 99%ile refund claim window.
                </p>
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* TOOL #3: FEE CALCULATOR */}
          <section id="fee-calculator" className="section-block">
            <div className="fee-calc-grid" id="feeCalcGrid">
              <div>
                <span className="section-tag">Interactive Savings Tool</span>
                <h2 className="section-h2">
                  Quizrr Net Fee &amp; Coupon Savings Calculator
                </h2>
                <p className="section-desc" style={{ marginBottom: 18 }}>
                  Switch between the four 2027 batches to inspect exact MRP,
                  standard offer price, and your net payable amount after code{" "}
                  <strong>{COUPON_CODE}</strong>.
                </p>
                <div className="context-para">
                  If you are writing only JEE Main 2027, the standalone series
                  at <strong>₹5,800 net</strong> saves ₹6,200 off MRP. If you
                  also appear for JEE Advanced, BITSAT, UGEE, or WBJEE,{" "}
                  <strong>Quizrr Pass 2027</strong> at{" "}
                  <strong>₹13,999 net</strong> (with the full ₹1,000 coupon
                  deduction) costs less than buying two separate series—and
                  still qualifies for the 99+ percentile full fee refund.
                </div>
              </div>

              <FeeCalculator />
            </div>
          </section>

          <div className="divider" />

          {/* TOOL #2: NEGATIVE MARKING SIMULATOR */}
          <section id="negative-marking" className="section-block">
            <span className="section-tag">Accuracy &amp; Rank Diagnostic</span>
            <h2 className="section-h2">
              JEE Main Negative Marking Penalty Calculator
            </h2>
            <p className="section-desc">
              Under NTA&apos;s +4 / &minus;1 scoring scheme, each wrong guess
              costs 5 net marks relative to a correct attempt. Test how cutting
              4–6 unforced errors shifts your All India Rank.
            </p>
            <NegativeMarkingSim />
          </section>

          <div className="divider" />

          {/* CBT SIMULATOR */}
          <section id="cbt-demo" className="section-block">
            <span className="section-tag">3-Subject NTA Interface Practice</span>
            <h2 className="section-h2">
              Live JEE Main 2027 CBT Mini-Mock (Physics, Chemistry &amp; Maths)
            </h2>
            <p className="section-desc">
              Test question palette navigation, Mark for Review, and +4/&minus;1
              scoring across Physics, Chemistry, and Mathematics. Want official
              government mock papers? Visit{" "}
              <a
                href="https://nta.ac.in/Quiz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                nta.ac.in/Quiz
              </a>{" "}
              or MathonGo&apos;s free AYJR &amp; MARKS PYQ ecosystem.
            </p>
            <CbtDemo />
          </section>

          <div className="divider" />

          {/* COMPARISON TABLE */}
          <section id="comparison" className="section-block">
            <span className="section-tag">2027 Platform Audit</span>
            <h2 className="section-h2">
              Quizrr by MathonGo vs Allen Digital vs Aakash iTutor
            </h2>
            <p className="section-desc">
              Side-by-side look at test volume, interface fidelity, analytics,
              scholarship refunds, and post-coupon net cost.
            </p>

            <div className="table-wrap">
              <table className="comp-table">
                <thead>
                  <tr>
                    <th>Evaluation Criterion</th>
                    <th className="featured">Quizrr (MathonGo)</th>
                    <th>Allen Digital</th>
                    <th>Aakash iTutor</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="metric">Total JEE Main Tests</td>
                    <td className="featured">
                      935+ (30 QAFTs + 471 Chapter + 127 PYQ Shifts)
                    </td>
                    <td>~400 tests</td>
                    <td>~300 tests</td>
                  </tr>
                  <tr>
                    <td className="metric">Exam UI Fidelity</td>
                    <td className="featured">
                      <span className="badge-yes">✓ 1:1 TCS iON Replica</span>
                    </td>
                    <td>Custom test UI</td>
                    <td>Custom test UI</td>
                  </tr>
                  <tr>
                    <td className="metric">Post-Test Diagnostics</td>
                    <td className="featured">
                      <span className="badge-yes">
                        ✓ 15-Page Report + Error Notebook
                      </span>
                    </td>
                    <td>Basic accuracy summary</td>
                    <td>Basic accuracy summary</td>
                  </tr>
                  <tr>
                    <td className="metric">99%ile Fee Refund</td>
                    <td className="featured">
                      <span className="badge-yes">
                        ✓ 100% Net Fee Refund
                      </span>
                    </td>
                    <td>
                      <span className="badge-no">✗ None</span>
                    </td>
                    <td>
                      <span className="badge-no">✗ None</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="metric">Coupon Discount Code</td>
                    <td className="featured">
                      <CopyCodeBadge label={`${COUPON_CODE} (Up to −₹1,000)`} />
                    </td>
                    <td>
                      <span className="badge-no">✗ None</span>
                    </td>
                    <td>
                      <span className="badge-no">✗ None</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="metric">Net Price After Coupon</td>
                    <td
                      className="featured"
                      style={{
                        color: "var(--green)",
                        fontSize: "0.95rem",
                        fontWeight: 800,
                      }}
                    >
                      ₹5,800 (Main) · ₹13,999 (Pass)
                    </td>
                    <td style={{ color: "var(--muted)" }}>₹7,999</td>
                    <td style={{ color: "var(--muted)" }}>₹8,499</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="divider" />

          {/* GUIDES & INTERNAL LINKING HUB */}
          <section id="guides" className="section-block">
            <span className="section-tag">Deep-Dive Resources</span>
            <h2 className="section-h2">
              Complete JEE 2027 &amp; MathonGo Coupon Resource Hub
            </h2>
            <p className="section-desc">
              Explore batch-specific checkout details, rank prediction tables,
              refund rules, and unbiased coaching comparisons.
            </p>

            <div className="bento-grid">
              <div className="bento-card">
                <div className="bento-icon blue">🎟️</div>
                <div className="bento-title">
                  Batch Checkout &amp; Code Verification
                </div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Step-by-step batch cards, live testing log for{" "}
                  <strong>{COUPON_CODE}</strong>, and shareable direct links.
                </p>
                <Link href="/coupon" className="inline-link" style={{ marginTop: "auto" }}>
                  Open Batch Checkout Directory &rarr;
                </Link>
              </div>

              <div className="bento-card">
                <div className="bento-icon emerald">📈</div>
                <div className="bento-title">
                  JEE Main Rank Predictor 2027
                </div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Convert expected marks (0–300) or NTA percentile into CRL &amp;
                  category ranks across 13.5L–15L candidates.
                </p>
                <Link
                  href="/jee-main-rank-predictor"
                  className="inline-link"
                  style={{ marginTop: "auto" }}
                >
                  Launch Rank Predictor &rarr;
                </Link>
              </div>

              <div className="bento-card">
                <div className="bento-icon amber">⚡</div>
                <div className="bento-title">
                  Quizrr Pass 2027 Review (13 Exams)
                </div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Should you buy standalone JEE Main or unlock 2,500+ tests for
                  JEE, BITSAT &amp; UGEE with ₹1,000 OFF?
                </p>
                <Link
                  href="/quizrr-pass-review-2027"
                  className="inline-link"
                  style={{ marginTop: "auto" }}
                >
                  Read Quizrr Pass Review &rarr;
                </Link>
              </div>

              <div className="bento-card">
                <div className="bento-icon blue">⚖️</div>
                <div className="bento-title">
                  Allen vs Motion vs MathonGo vs PW
                </div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Technical comparison of question calibration, reattempt rules,
                  analytics depth, and net pricing.
                </p>
                <Link
                  href="/allen-vs-motion-vs-mathongo-test-series"
                  className="inline-link"
                  style={{ marginTop: "auto" }}
                >
                  Compare Test Series &rarr;
                </Link>
              </div>

              <div className="bento-card">
                <div className="bento-icon emerald">🎓</div>
                <div className="bento-title">
                  99 Percentile 100% Refund Rules
                </div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Full eligibility checklist, 30-day claim window, and proof that
                  coupon {COUPON_CODE} preserves your refund.
                </p>
                <Link
                  href="/mathongo-99-percentile-refund-scholarship"
                  className="inline-link"
                  style={{ marginTop: "auto" }}
                >
                  Check Refund Scholarship Rules &rarr;
                </Link>
              </div>

              <div className="bento-card">
                <div className="bento-icon amber">📅</div>
                <div className="bento-title">
                  Best Time to Buy &amp; Sale Tracker
                </div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  When QAFT schedules begin, how seasonal offers compare to
                  year-round code {COUPON_CODE}, and our editorial standards.
                </p>
                <Link
                  href="/when-to-buy-mathongo-test-series-diwali-sale"
                  className="inline-link"
                  style={{ marginTop: "auto" }}
                >
                  View Purchase Timing Guide &rarr;
                </Link>
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* FAQ ACCORDIONS */}
          <section id="faq" className="section-block">
            <span className="section-tag">Frequently Asked Questions</span>
            <h2 className="section-h2">
              MathonGo Coupons &amp; Discount Code {COUPON_CODE} — FAQs
            </h2>
            <p className="section-desc">
              Clear answers on active coupon tiers, expired legacy codes, free
              practice options, and 99%ile refund protection.
            </p>

            <div className="accordion-group" style={{ maxWidth: 920 }}>
              {HOME_FAQS.map((item, idx) => (
                <details key={item.q} className="accordion" open={idx === 0}>
                  <summary>
                    <h3
                      style={{
                        fontSize: "0.94rem",
                        fontWeight: 700,
                        color: "inherit",
                        margin: 0,
                        display: "inline",
                      }}
                    >
                      {item.q}
                    </h3>
                  </summary>
                  <div className="accordion-body">{item.a}</div>
                </details>
              ))}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter variant="home" />
      <MobileFloatingDock ctaHref="/coupon" ctaLabel="Batch Checkout ↗" />
    </>
  );
}
