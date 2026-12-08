import type { Metadata } from "next";
import Link from "next/link";
import {
  BATCH_PACKAGES,
  COUPON_CODE,
  getSiteUrl,
  LAST_VERIFIED_DATE,
  SITE_DOMAIN,
  SITE_NAME,
} from "@/lib/siteConfig";
import {
  buildFaqSchema,
  buildHowToSchema,
  buildOrganizationSchema,
  buildProductSchema,
  buildWebsiteSchema,
  type FaqEntry,
} from "@/lib/seoSchema";
import { HomeNavbar, MobileFloatingDock } from "@/components/SiteChrome";
import { SiteFooter } from "@/components/SiteFooter";
import { PercentileEstimator } from "@/components/PercentileEstimator";
import { NegativeMarkingSim } from "@/components/NegativeMarkingSim";
import { FeeCalculator } from "@/components/FeeCalculator";
import { CbtDemo } from "@/components/CbtDemo";
import { CopyCodeBadge } from "@/components/CopyCodeBadge";

export const revalidate = 3600;

const SITE_URL = getSiteUrl();

export const metadata: Metadata = {
  title: `MathonGo Coupon Code 2027 (${COUPON_CODE}) — MathonGo Coupons & Discount Code`,
  description: `Verified MathonGo coupons & discount code ${COUPON_CODE} for 2027: Save ₹1,000 OFF Quizrr Pass (₹13,999 net), ₹500 OFF JEE Combo & NEET, ₹200 OFF JEE Main (₹5,800 net) + interactive JEE Mock Lab.`,
  keywords: [
    "MathonGo coupons",
    "MathonGo coupon code",
    "MathonGo coupon code 2027",
    "MathonGo discount code",
    "MathonGo discount coupon code",
    "MathonGo referral code",
    "Quizrr coupon code",
    "Quizrr discount code",
    COUPON_CODE,
    "MathonGo test series discount",
    "JEE Main 2027 test series coupon",
    "Quizrr Pass coupon code",
    "MathonGo NEET test series discount",
    "JEE percentile calculator",
    "negative marking simulator",
  ],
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
    title: `MathonGo Coupon Code 2027 (${COUPON_CODE}) — MathonGo Coupons & Discount Code`,
    description: `Verified MathonGo Quizrr coupons & discount code ${COUPON_CODE}. JEE Main 2027 net ₹5,800, Quizrr Pass net ₹13,999, plus interactive score percentile predictor.`,
    images: [
      {
        url: `${SITE_URL}/mathongo-offer.jpg`,
        width: 1200,
        height: 630,
        alt: `MathonGo Coupon Code 2027 ${COUPON_CODE} — Up to ₹1,000 OFF on Quizrr Test Series`,
      },
    ],
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: `MathonGo Coupon Code 2027 (${COUPON_CODE}) — Up to ₹1,000 OFF`,
    description: `Verified MathonGo coupons & discount code ${COUPON_CODE}: ₹1,000 OFF Quizrr Pass, ₹500 OFF Combo & NEET, ₹200 OFF JEE Main 2027.`,
    images: [`${SITE_URL}/mathongo-offer.jpg`],
  },
};

const FAQ_ITEMS: FaqEntry[] = [
  {
    q: `What is the verified MathonGo coupon code and discount code for 2027?`,
    a: `The active verified MathonGo coupon code for 2027 is ${COUPON_CODE}. Entering ${COUPON_CODE} at Quizrr checkout gives ₹1,000 extra OFF on Quizrr Pass (₹13,999 net), ₹500 extra OFF on JEE Main + Advanced Combo (₹8,490 net) and NEET 2027 (₹5,500 net), and ₹200 extra OFF on JEE Main 2027 (₹5,800 net).`,
  },
  {
    q: `Is coupon code ${COUPON_CODE} valid for the JEE Main 2027 Test Series?`,
    a: `Yes, MathonGo coupon code ${COUPON_CODE} is verified and active on Quizrr for the JEE Main 2027 Test Series. Applying ${COUPON_CODE} at checkout deducts ₹200 extra from the ₹6,000 standard offer price, making your net checkout price ₹5,800 (from ₹12,000 official MRP).`,
  },
  {
    q: `What is the net checkout price for MathonGo JEE Main 2027 with code ${COUPON_CODE}?`,
    a: `The net checkout price is ₹5,800. The official MRP is ₹12,000, the standard offer price is ₹6,000, and entering referral code ${COUPON_CODE} provides an instant ₹200 extra discount. It includes access to all 935+ mock tests and the 100% refund scholarship on 99.00+ percentile.`,
  },
  {
    q: `How much discount does MathonGo discount code ${COUPON_CODE} give on Quizrr Pass?`,
    a: `On Quizrr Pass 2027 (covering 13 engineering entrance exams including JEE Main, JEE Advanced, BITSAT, and UGEE), code ${COUPON_CODE} gives the full ₹1,000 EXTRA discount, bringing the net checkout price from ₹14,999 down to ₹13,999 (from ₹33,990 official MRP).`,
  },
  {
    q: `Does applying referral code ${COUPON_CODE} void the 100% fee refund on scoring 99+ percentile?`,
    a: `No, applying referral code ${COUPON_CODE} does not void your scholarship. MathonGo provides a 100% refund of the net amount you actually paid (₹5,800 on JEE Main or ₹13,999 on Quizrr Pass) if you score 99.00+ percentile in JEE Main 2027 Session 1 or Session 2.`,
  },
  {
    q: `Can I use code ${COUPON_CODE} for the JEE Main + Advanced Combo or NEET series?`,
    a: `Yes. On the JEE Main + Advanced 2027 Combo, code ${COUPON_CODE} deducts ₹500 extra (net ₹8,490 from ₹8,990 offer). On the NEET 2027 Test Series, code ${COUPON_CODE} deducts ₹500 extra (net ₹5,500 from ₹6,000 offer).`,
  },
  {
    q: "Why is my MathonGo coupon code showing an invalid error on Quizrr?",
    a: `Ensure you type ${COUPON_CODE} in all capital letters without spaces. Older promotional codes like MATH10, JEE2026, or QUIZRR500 have expired. Code ${COUPON_CODE} is currently active and verified with zero redemption limits.`,
  },
  {
    q: "Does MathonGo offer free mock test PDFs?",
    a: "MathonGo's 935+ test suite is an interactive Computer Based Test (CBT) portal on Quizrr with dynamic TCS iON replica navigation and 15-page diagnostic reports. For free official papers, students can access the government NTA mock portal at nta.ac.in/Quiz and use the free interactive diagnostic tools on this page.",
  },
  {
    q: "What makes MathonGo Quizrr different from Allen Leader CBT or PW RTS?",
    a: "MathonGo Quizrr provides an exact 1:1 clone of the NTA TCS iON exam hall interface, shift-calibrated question relevance without out-of-syllabus Olympiad traps, a 15-page post-test diagnostic report, an automated Error Notebook, and a 100% fee refund guarantee for 99+ percentile scorers.",
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(SITE_URL),
      buildWebsiteSchema(SITE_URL),
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#app`,
        name: "JEE 2027 Mock Score & Fee Analytics Lab",
        applicationCategory: "EducationalApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        description: `Interactive tools: mock score to percentile estimator, negative marking penalty simulator, effective fee calculator with MathonGo referral discount code ${COUPON_CODE}, and NTA CBT comparison matrix.`,
      },
      buildProductSchema(
        "/",
        "MathonGo Quizrr Test Series & Quizrr Pass 2027",
        SITE_URL
      ),
      buildHowToSchema(SITE_URL),
      buildFaqSchema(FAQ_ITEMS, `${SITE_URL}/#faq`),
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
        {/* ── Hero Gradient Surface (MathonGo Brand Backdrop) ── */}
        <div className="hero-surface">
          <div className="container">
            {/* Top Banner: code.png clickable to /coupon */}
            <div className="banner-img-wrap">
              <Link
                href="/coupon"
                title={`MathonGo Coupons & Discount Code 2027 : ${COUPON_CODE} — Tap to Apply Up to ₹1,000 Off`}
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
                    alt={`MathonGo Coupons & Discount Code 2027 : ${COUPON_CODE} — Verified Tiered Extra Discounts on Quizrr Test Series`}
                    className="promo-banner-img"
                    width={1400}
                    height={468}
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
              </Link>
            </div>

            {/* Hero Split Column */}
            <section id="percentile">
              <div className="hero">
                <div>
                  <div className="hero-eyebrow">
                    <span className="dot-live" />
                    MathonGo Coupons · {SITE_DOMAIN} · 2027 Verified
                  </div>

                  <h1 className="hero-h1">
                    MathonGo Coupon Code 2027 (
                    <span className="accent">{COUPON_CODE}</span>): MathonGo
                    Coupons, Discount Links &amp; JEE Mock Lab
                  </h1>

                  <div className="answer-capsule-box">
                    <p className="answer-capsule-text">
                      Looking for verified <strong>MathonGo coupons</strong> or
                      a working <strong>MathonGo discount code</strong> for
                      2027? Use official referral code{" "}
                      <strong>{COUPON_CODE}</strong> to unlock ₹1,000 extra off
                      Quizrr Pass (₹13,999 net), ₹500 extra off JEE Main +
                      Advanced Combo (₹8,490 net) and NEET 2027 (₹5,500 net),
                      and ₹200 extra off JEE Main 2027 (₹5,800 net), verified on{" "}
                      {LAST_VERIFIED_DATE}.
                    </p>
                    <dl className="quick-facts-grid">
                      <div className="qf-item">
                        <dt>MathonGo Referral Code</dt>
                        <dd className="qf-code">{COUPON_CODE}</dd>
                      </div>
                      <div className="qf-item">
                        <dt>Discount Tiers</dt>
                        <dd>₹200 to ₹1,000 Extra OFF</dd>
                      </div>
                      <div className="qf-item">
                        <dt>Valid MathonGo Batches</dt>
                        <dd>JEE Main, Advanced, Pass, NEET</dd>
                      </div>
                      <div className="qf-item">
                        <dt>99%ile Scholarship</dt>
                        <dd>100% Full Fee Refund Eligible</dd>
                      </div>
                      <div className="qf-item">
                        <dt>Last Verified</dt>
                        <dd id="summary-verified-date">{LAST_VERIFIED_DATE}</dd>
                      </div>
                    </dl>
                  </div>

                  <p className="hero-sub">
                    Predict your JEE Main 2027 percentile, calculate your{" "}
                    <Link href="/jee-main-rank-predictor" className="inline-link">
                      JEE Main 2027 Rank
                    </Link>
                    , simulate negative marking penalty impacts, calculate exact
                    net MathonGo test series fees with discount code{" "}
                    <strong>{COUPON_CODE}</strong>, and claim direct referral
                    links.
                  </p>

                  <div className="hero-stats">
                    <div className="hero-stat">
                      <span className="hero-stat-num">935+</span>
                      <span className="hero-stat-label">
                        Tests in Quizrr Suite
                      </span>
                    </div>
                    <div className="hero-stat">
                      <span className="hero-stat-num">54K+</span>
                      <span className="hero-stat-label">
                        Peer Benchmark Pool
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

        {/* ── Main Content Sections ── */}
        <div className="container">
          {/* TOOL #2: Negative Marking Simulator */}
          <section id="negative-marking" className="section-block">
            <span className="section-tag">Interactive Diagnostic Tool #2</span>
            <h2 className="section-h2">
              JEE Negative Marking Penalty Simulator
            </h2>
            <p className="section-desc">
              Every incorrect attempt in JEE Main deducts 1 penalty mark and
              sacrifices 4 potential marks. Quantify the true percentile and
              rank penalty of unforced errors.
            </p>
            <NegativeMarkingSim />
          </section>

          <div className="divider" />

          {/* TOOL #3: Fee Calculator */}
          <section id="fee-calculator" className="section-block">
            <div className="fee-calc-grid" id="feeCalcGrid">
              <div>
                <span className="section-tag">Interactive Tool #3</span>
                <h2 className="section-h2">
                  MathonGo Test Series Effective Fee Calculator
                </h2>
                <p className="section-desc" style={{ marginBottom: 18 }}>
                  Select your exam batch. See the net payable cost after
                  MathonGo Quizrr&apos;s official standard offer price plus
                  referral coupon code discount.
                </p>
                <div className="context-para">
                  Applying verified MathonGo referral code{" "}
                  <strong>{COUPON_CODE}</strong> at checkout deducts tiered
                  discounts: <strong>₹200 extra OFF</strong> on JEE Main 2027
                  (net <strong>₹5,800</strong> from ₹6,000 offer / ₹12,000 MRP),{" "}
                  <strong>₹500 extra OFF</strong> on JEE Combo (net{" "}
                  <strong>₹8,490</strong>) and NEET (net <strong>₹5,500</strong>
                  ), and <strong>₹1,000 extra OFF</strong> on Quizrr Pass (net{" "}
                  <strong>₹13,999</strong> from ₹14,999 offer). All students
                  scoring{" "}
                  <strong>
                    99+ percentile remain eligible for 100% full fee refund
                  </strong>
                  .
                </div>
              </div>

              <FeeCalculator />
            </div>
          </section>

          <div className="divider" />

          {/* QUERY FAN-OUT 1: Pricing Tiers */}
          <section id="pricing-tiers" className="fan-out-section">
            <span className="section-tag">Single Source of Truth</span>
            <h2 className="section-h2">
              MathonGo Discount Code {COUPON_CODE}: Verified 2027 Pricing &amp;
              Direct Referral Links
            </h2>
            <div className="fan-direct-answer">
              Many third-party coupon sites advertise misleading &ldquo;Flat
              ₹1,000 OFF on every series&rdquo;, whereas MathonGo Quizrr applies
              tiered referral discounts. On JEE Main 2027, code{" "}
              <strong>{COUPON_CODE}</strong> deducts ₹200 off the ₹6,000 offer
              price for ₹5,800 net; on JEE Main + Advanced and NEET 2027 it
              deducts ₹500 off; and on Quizrr Pass 2027 it unlocks the full
              ₹1,000 extra discount.
            </div>

            <div className="table-wrap">
              <table className="comp-table">
                <thead>
                  <tr>
                    <th>MathonGo / Quizrr Package</th>
                    <th>Official MRP</th>
                    <th>Standard Offer</th>
                    <th>Code {COUPON_CODE} Extra Discount</th>
                    <th className="featured">Net Checkout Price</th>
                    <th>Scholarship Terms</th>
                    <th>Direct Shareable Referral Link</th>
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
                      <td>{pkg.scholarshipTerm}</td>
                      <td>
                        <a
                          href={pkg.referralLink}
                          target="_blank"
                          rel="noopener noreferrer sponsored"
                          className="badge-em"
                        >
                          Checkout {pkg.net} &rarr;
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="divider" />

          {/* QUERY FAN-OUT 2: Active vs Expired Registry */}
          <section id="code-registry" className="fan-out-section">
            <span className="section-tag">Verification Ledger</span>
            <h2 className="section-h2">
              Active vs Expired MathonGo Coupon Codes Registry (2026–2027)
            </h2>
            <div className="fan-direct-answer">
              Students frequently search for expired MathonGo coupons like
              MATH10, JEE2026, or QUIZRR500 that no longer validate at
              checkout. The verified active student referral discount code
              across MathonGo &amp; Quizrr in 2026–2027 is{" "}
              <strong>{COUPON_CODE}</strong>, carrying zero redemption limits
              and preserving 100% fee refund eligibility.
            </div>

            <div className="table-wrap">
              <table className="comp-table">
                <thead>
                  <tr>
                    <th>Coupon / Referral Code</th>
                    <th>Status</th>
                    <th>Applicable Discount</th>
                    <th>Eligible Batches</th>
                    <th>Redemption Cap</th>
                    <th>Last Checked</th>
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
                        ✓ Active &amp; Verified
                      </span>
                    </td>
                    <td style={{ color: "var(--green)", fontWeight: 700 }}>
                      Tiered ₹200 to ₹1,000 OFF
                    </td>
                    <td>JEE Main, Advanced Combo, Quizrr Pass, NEET</td>
                    <td>None (Unlimited use)</td>
                    <td>{LAST_VERIFIED_DATE}</td>
                  </tr>
                  <tr>
                    <td>
                      <code
                        style={{
                          fontFamily: "var(--mono)",
                          color: "var(--muted)",
                        }}
                      >
                        MATH10
                      </code>
                    </td>
                    <td>
                      <span className="status-badge status-expired">
                        ✗ Expired
                      </span>
                    </td>
                    <td>10% OFF (Legacy 2024 campaign)</td>
                    <td>None</td>
                    <td>Expired</td>
                    <td>Invalid at checkout</td>
                  </tr>
                  <tr>
                    <td>
                      <code
                        style={{
                          fontFamily: "var(--mono)",
                          color: "var(--muted)",
                        }}
                      >
                        JEE2026
                      </code>
                    </td>
                    <td>
                      <span className="status-badge status-expired">
                        ✗ Expired
                      </span>
                    </td>
                    <td>₹500 OFF (2026 Session promotion)</td>
                    <td>None</td>
                    <td>Expired</td>
                    <td>Invalid at checkout</td>
                  </tr>
                  <tr>
                    <td>
                      <code
                        style={{
                          fontFamily: "var(--mono)",
                          color: "var(--muted)",
                        }}
                      >
                        QUIZRR500
                      </code>
                    </td>
                    <td>
                      <span className="status-badge status-expired">
                        ✗ Expired
                      </span>
                    </td>
                    <td>Flat ₹500 OFF (2025 pilot code)</td>
                    <td>None</td>
                    <td>Expired</td>
                    <td>Invalid at checkout</td>
                  </tr>
                  <tr>
                    <td>
                      <code
                        style={{
                          fontFamily: "var(--mono)",
                          color: "var(--muted)",
                        }}
                      >
                        DIWALI2026
                      </code>
                    </td>
                    <td>
                      <span className="status-badge status-expired">
                        ✗ Expired
                      </span>
                    </td>
                    <td>Limited 48h flash discount</td>
                    <td>None</td>
                    <td>Expired</td>
                    <td>Invalid at checkout</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="divider" />

          {/* QUERY FAN-OUT 3: 4-Step Checkout Guide */}
          <section id="checkout-steps" className="fan-out-section">
            <span className="section-tag">Zero Confusion Checkout</span>
            <h2 className="section-h2">
              How to Apply MathonGo Coupon Code {COUPON_CODE} on Quizrr: 4-Step
              Guide
            </h2>
            <div className="fan-direct-answer">
              Applying MathonGo referral code <strong>{COUPON_CODE}</strong>{" "}
              takes less than 30 seconds. Choose your target 2027 test series
              batch using our verified referral links, proceed to the order
              summary, enter <strong>{COUPON_CODE}</strong> in the coupon input
              box if not pre-filled, and verify that your net payable price
              reflects the tiered discount before completing payment.
            </div>

            <div className="bento-grid-4">
              <div className="bento-card">
                <div className="bento-icon blue">1</div>
                <div className="bento-title">Select Your 2027 Batch</div>
                <p
                  style={{
                    color: "var(--ink-soft)",
                    fontSize: "0.86rem",
                    lineHeight: 1.6,
                  }}
                >
                  Choose <strong>JEE Main 2027</strong>,{" "}
                  <strong>JEE Combo</strong>, <strong>Quizrr Pass</strong>, or{" "}
                  <strong>NEET</strong> using our direct referral links.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon emerald">2</div>
                <div className="bento-title">Proceed to Checkout</div>
                <p
                  style={{
                    color: "var(--ink-soft)",
                    fontSize: "0.86rem",
                    lineHeight: 1.6,
                  }}
                >
                  Click Enroll Now / Proceed to Checkout to enter your
                  registered student mobile number and email ID.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon amber">3</div>
                <div className="bento-title">Enter Code {COUPON_CODE}</div>
                <p
                  style={{
                    color: "var(--ink-soft)",
                    fontSize: "0.86rem",
                    lineHeight: 1.6,
                  }}
                >
                  In the Referral / Coupon Code field, input{" "}
                  <strong className="code-pill">{COUPON_CODE}</strong> in
                  capital letters and click <strong>Apply</strong>.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon blue">4</div>
                <div className="bento-title">Verify Net Price &amp; Enroll</div>
                <p
                  style={{
                    color: "var(--ink-soft)",
                    fontSize: "0.86rem",
                    lineHeight: 1.6,
                  }}
                >
                  Confirm your cart updates (e.g. ₹5,800 net for JEE Main,
                  ₹13,999 for Pass) and pay securely to lock your 99%ile refund
                  guarantee.
                </p>
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* COMPARISON TABLE */}
          <section id="comparison" className="section-block">
            <span className="section-tag">Benchmark Directory</span>
            <h2 className="section-h2">
              2026–2027 JEE Mock Test Series Benchmark &amp; MathonGo Fee Waiver
              Directory
            </h2>
            <p className="section-desc">
              Objective comparison across the top platforms for JEE Main &amp;
              Advanced 2027 preparation.
            </p>

            <div className="context-para">
              Among major JEE 2027 test series platforms,{" "}
              <strong>Quizrr by MathonGo</strong> (935+ tests: 30 Full QAFTs,
              471 chapter-wise, 127 PYQ papers) is the only platform offering an
              authentic 1:1 NTA TCS iON replica, verified MathonGo coupon savings
              (code <strong>{COUPON_CODE}</strong> gives tiered discounts up to
              ₹1,000 extra OFF), and a{" "}
              <strong>
                100% net fee refund scholarship for 99+ percentile scorers
              </strong>
              .
            </div>

            <div className="table-wrap">
              <table className="comp-table">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th className="featured">Quizrr by MathonGo</th>
                    <th>Allen Digital</th>
                    <th>Aakash iTutor</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="metric">Total Tests</td>
                    <td className="featured">
                      935+ (30 Full + 471 Ch-wise + 127 PYQ + 19 JEE 2026)
                    </td>
                    <td>~400 tests</td>
                    <td>~300 tests</td>
                  </tr>
                  <tr>
                    <td className="metric">NTA CBT Interface Accuracy</td>
                    <td className="featured">
                      <span className="badge-yes">✓ 1:1 TCS iON Replica</span>
                    </td>
                    <td>Partial replica</td>
                    <td>Partial replica</td>
                  </tr>
                  <tr>
                    <td className="metric">Post-Test Analytics Depth</td>
                    <td className="featured">
                      <span className="badge-yes">
                        ✓ 15-page analytics report
                      </span>
                    </td>
                    <td>Basic breakdown</td>
                    <td>Basic breakdown</td>
                  </tr>
                  <tr>
                    <td className="metric">99%ile Fee Refund Policy</td>
                    <td className="featured">
                      <span className="badge-yes">
                        ✓ 100% refund eligible
                      </span>
                    </td>
                    <td>
                      <span className="badge-no">✗ Not offered</span>
                    </td>
                    <td>
                      <span className="badge-no">✗ Not offered</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="metric">Standard Offer Price</td>
                    <td className="featured">
                      ₹6,000 (JEE Main) / ₹14,999 (Pass)
                    </td>
                    <td>₹7,999</td>
                    <td>₹8,499</td>
                  </tr>
                  <tr>
                    <td className="metric">MathonGo Referral Code</td>
                    <td className="featured">
                      <CopyCodeBadge label={`${COUPON_CODE} (Up to −₹1,000)`} />
                    </td>
                    <td>
                      <span className="badge-no">✗ No referral program</span>
                    </td>
                    <td>
                      <span className="badge-no">✗ No referral program</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="metric">Net Effective Price</td>
                    <td
                      className="featured"
                      style={{
                        color: "var(--green)",
                        fontSize: "0.95rem",
                        fontWeight: 800,
                      }}
                    >
                      ₹5,800 Net (Main) • ₹13,999 (Pass)
                    </td>
                    <td style={{ color: "var(--muted)" }}>₹7,999</td>
                    <td style={{ color: "var(--muted)" }}>₹8,499</td>
                  </tr>
                  <tr>
                    <td className="metric">Direct Referral Portal</td>
                    <td className="featured">
                      <Link
                        href="/coupon#test-series-tabs"
                        className="inline-link"
                      >
                        View All 4 Batches &amp; Apply Code ↗
                      </Link>
                    </td>
                    <td>
                      <span className="badge-no">N/A</span>
                    </td>
                    <td>
                      <span className="badge-no">N/A</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="comp-guide-banner">
              <div>
                <div
                  style={{ fontWeight: 800, color: "#fff", fontSize: "1.08rem" }}
                >
                  Deep-Dive Guide: Allen CBT vs Motion vs MathonGo vs PW
                </div>
                <div
                  style={{
                    color: "#D6E9FF",
                    fontSize: "0.88rem",
                    marginTop: 4,
                  }}
                >
                  In-depth technical breakdown of NTA interface accuracy, 935+
                  test count, reattempt rules, and net pricing.
                </div>
              </div>
              <Link
                href="/allen-vs-motion-vs-mathongo-test-series"
                style={{
                  background: "var(--yellow)",
                  color: "var(--ink)",
                  fontWeight: 800,
                  padding: "11px 20px",
                  borderRadius: 8,
                  fontSize: "0.88rem",
                  whiteSpace: "nowrap",
                  display: "inline-block",
                }}
              >
                Read Full 2027 Guide &rarr;
              </Link>
            </div>
          </section>

          {/* 3-CARD BENTO GRID */}
          <section className="section-block">
            <span className="section-tag">Student Insights</span>
            <h2 className="section-h2">What You Need to Know About MathonGo</h2>

            <div className="bento-grid">
              <div className="bento-card">
                <div className="bento-icon blue">📊</div>
                <div className="bento-title">Who Should Buy MathonGo Quizrr</div>
                <ul className="bento-bullets">
                  <li>Targeting 98–99.9%ile in JEE Main 2027</li>
                  <li>Need NTA-accurate interface practice weekly</li>
                  <li>Want shift-normalized percentile benchmarking</li>
                  <li>Prefer data-driven error analysis over raw revision</li>
                  <li>Open to 100% fee back if you crack 99%ile</li>
                </ul>
              </div>

              <div className="bento-card">
                <div className="bento-icon emerald">🔬</div>
                <div className="bento-title">
                  How the 15-Page Analytics Works
                </div>
                <ul className="bento-bullets">
                  <li>Speed vs accuracy breakdown per subject</li>
                  <li>Weak chapter auto-tagging post each mock</li>
                  <li>Peer percentile position in 54K+ pool</li>
                  <li>Shift difficulty normalizer for fair comparison</li>
                  <li>Topic-wise time wastage heat map</li>
                </ul>
              </div>

              <div className="bento-card">
                <div className="bento-icon amber">🎟️</div>
                <div className="bento-title">
                  How to Apply MathonGo Coupon Code
                </div>
                <ul className="bento-bullets">
                  <li>
                    Visit mathongo.com or quizrr.in via our direct links
                  </li>
                  <li>Click &ldquo;Proceed to Pay&rdquo; on the checkout page</li>
                  <li>
                    Enter code{" "}
                    <strong className="code-pill">{COUPON_CODE}</strong> in
                    referral field
                  </li>
                  <li>
                    Tiered discount deducts instantly with zero restrictions
                  </li>
                  <li>
                    Or select your batch directly:{" "}
                    <Link
                      href="/coupon#test-series-tabs"
                      className="inline-link"
                    >
                      All 4 Batches with Code Pre-Applied ↗
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* OFFICIAL NTA FREE PRACTICE & MOCK LAB */}
          <section id="mock-lab" className="section-block">
            <span className="section-tag">Interactive Academic Diagnostics</span>
            <h2 className="section-h2">
              Official NTA Free Practice &amp; Interactive JEE Mock Diagnostic
            </h2>
            <p className="section-desc">
              Practice on official National Testing Agency mock interfaces and
              diagnose score stamina with our original simulation engines. 100%
              free, interactive, and copyright-compliant.
            </p>

            <div className="bento-grid" style={{ marginTop: 28 }}>
              <div className="bento-card">
                <div className="bento-icon blue">🏛️</div>
                <div className="bento-title">
                  Official NTA Mock Practice Portal
                </div>
                <p
                  style={{
                    color: "var(--ink-soft)",
                    fontSize: "0.88rem",
                    lineHeight: 1.6,
                  }}
                >
                  Attempt officially released NTA sample papers directly on the
                  National Test Abhyas / NTA Mock Test interface without
                  third-party fees.
                </p>
                <a
                  href="https://nta.ac.in/Quiz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link"
                  style={{ marginTop: "auto" }}
                >
                  Launch Official NTA Mock Portal (nta.ac.in/Quiz) &rarr;
                </a>
              </div>

              <div className="bento-card">
                <div className="bento-icon emerald">💻</div>
                <div className="bento-title">TCS iON CBT Console Simulator</div>
                <p
                  style={{
                    color: "var(--ink-soft)",
                    fontSize: "0.88rem",
                    lineHeight: 1.6,
                  }}
                >
                  Experience the real question palette colors,
                  marked-for-review navigation, and numeric entry keypad used in
                  actual JEE Main sessions.
                </p>
                <a
                  href="#cbt-demo"
                  style={{
                    marginTop: "auto",
                    color: "var(--green)",
                    fontWeight: 700,
                    textDecoration: "underline",
                  }}
                >
                  Launch In-Browser CBT Demo &rarr;
                </a>
              </div>

              <div className="bento-card">
                <div className="bento-icon amber">📉</div>
                <div className="bento-title">
                  Negative Marking Penalty Simulator
                </div>
                <p
                  style={{
                    color: "var(--ink-soft)",
                    fontSize: "0.88rem",
                    lineHeight: 1.6,
                  }}
                >
                  Quantify exactly how unforced negative guesses drag your rank
                  down from top NITs to below cutoff thresholds.
                </p>
                <a
                  href="#negative-marking"
                  style={{
                    marginTop: "auto",
                    color: "var(--yellow-text)",
                    fontWeight: 700,
                    textDecoration: "underline",
                  }}
                >
                  Open Negative Penalty Simulator &rarr;
                </a>
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* LIVE CBT DEMO */}
          <section id="cbt-demo" className="section-block">
            <span className="section-tag">NTA Interface Simulator</span>
            <h2 className="section-h2">Live CBT Demo — TCS iON Replica</h2>
            <p className="section-desc">
              Experience the exact exam interface. Select an answer, then submit
              to see solution and explanation.
            </p>
            <CbtDemo />
          </section>

          <div className="divider" />

          {/* FAQ ACCORDIONS */}
          <section id="faq" className="section-block">
            <span className="section-tag">Frequently Asked Questions</span>
            <h2 className="section-h2">
              Frequently Asked Questions: MathonGo Coupons, Code {COUPON_CODE}{" "}
              &amp; Quizrr Pricing
            </h2>
            <p className="section-desc">
              Direct answers to the most common queries regarding MathonGo
              coupons, discount code {COUPON_CODE}, test series tiers, and
              refund eligibility.
            </p>

            <div className="accordion-group" style={{ maxWidth: 920 }}>
              {FAQ_ITEMS.map((item) => (
                <details key={item.q} className="accordion">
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
      <MobileFloatingDock ctaHref="/coupon" ctaLabel="Choose Batch ↗" />
    </>
  );
}
