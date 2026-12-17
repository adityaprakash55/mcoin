import type { Metadata } from "next";
import Link from "next/link";
import {
  BATCH_PACKAGES,
  COUPON_CODE,
  getSiteUrl,
  LAST_MODIFIED_ISO,
  LAST_VERIFIED_DATE,
  REFERRAL_LINKS,
  SHORT_MONTH_YEAR,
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
import { HeroCouponStrip } from "@/components/CopyCodeBadge";

export const revalidate = 3600;

const SITE_URL = getSiteUrl();

export const metadata: Metadata = {
  title: `MathonGo Coupons 2027 (${COUPON_CODE}) — JEE & NEET Test Series | Quizrr`,
  description: `MathonGo & Quizrr 2027 JEE Main, JEE Advanced, BITSAT & NEET Test Series + verified MathonGo coupons (${COUPON_CODE}): save ₹1,000 OFF Quizrr Pass, ₹500 OFF Combo/NEET, ₹200 OFF JEE Main.`,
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
    title: `MathonGo Coupons 2027 (${COUPON_CODE}) — JEE & NEET Test Series | Quizrr`,
    description: `Explore MathonGo Quizrr 2027 test series (2,860+ 99+ %ile scorers), interactive JEE tools, and verified MathonGo coupons (${COUPON_CODE}) for up to ₹1,000 extra OFF.`,
    images: [
      {
        url: `${SITE_URL}/mathongo-offer.jpg`,
        width: 1200,
        height: 630,
        alt: `MathonGo Quizrr 2027 Test Series & MathonGo Coupons (${COUPON_CODE})`,
      },
    ],
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: `MathonGo Coupons 2027 (${COUPON_CODE}) — Quizrr Test Series`,
    description: `2,860+ 99+ %ile JEE Main scorers on MathonGo Quizrr. Save up to ₹1,000 extra with code ${COUPON_CODE}.`,
    images: [`${SITE_URL}/mathongo-offer.jpg`],
  },
};

const MORE_EXAMS = [
  "BITSAT 2027",
  "UGEE 2027",
  "WBJEE 2027",
  "MHT CET 2027",
  "VITEEE 2027",
  "COMEDK 2027",
  "MET 2027",
  "IAT & NEST 2027",
];

const HOME_FAQS: FaqEntry[] = [
  {
    q: `What is the active MathonGo coupon code for Quizrr 2027 test series?`,
    a: `The verified working MathonGo coupon code for ${SHORT_MONTH_YEAR} is ${COUPON_CODE}. Applying ${COUPON_CODE} deducts ₹1,000 extra OFF Quizrr Pass (₹13,999 net), ₹500 extra OFF JEE Main + Advanced Combo (₹8,490 net) and NEET 2027 (₹5,500 net), and ₹200 extra OFF JEE Main 2027 (₹5,800 net).`,
  },
  {
    q: "How many MathonGo Quizrr students scored 99+ percentile in JEE Main?",
    a: "More than 2,860+ MathonGo and Quizrr test series students crossed the 99+ percentile mark in JEE Main 2026, including 100 percentile achievers (such as Shreyas Mishra) and numerous 99.9+ percentile toppers.",
  },
  {
    q: `Does applying coupon ${COUPON_CODE} keep the 99%ile 100% fee refund valid?`,
    a: `Yes. Enrolling via code ${COUPON_CODE} keeps your 100% net fee refund scholarship completely intact. If you score 99.00+ percentile in JEE Main 2027 Session 1 or Session 2, MathonGo refunds 100% of the net amount paid.`,
  },
  {
    q: "What makes Quizrr different from Allen Digital or offline coaching tests?",
    a: "Quizrr offers an exact 1:1 NTA TCS iON CBT interface, 935+ calibrated JEE Main tests (30 QFTs, 471 chapter-wise, 127 PYQ shift mocks), 15-page post-test diagnostic analytics, an automated My Mistakes notebook, and supplementary revision sheets.",
  },
  {
    q: "Which exams are unlocked inside Quizrr Pass 2027?",
    a: `Quizrr Pass 2027 unlocks 2,500+ tests across 13 engineering exams—including JEE Main, JEE Advanced, BITSAT, UGEE, WBJEE, VITEEE, MHT CET, COMEDK, and MET—for ₹13,999 net using code ${COUPON_CODE}.`,
  },
  {
    q: "How can I try MathonGo resources for free before enrolling?",
    a: "Students can practice chapter-wise PYQs for free on the MARKS App, attempt MathonGo's nationwide AYJR (Are You JEE Ready) open mock tests, or test our interactive 3-subject NTA CBT simulator and JEE Main Rank Predictor right on this portal.",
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
        name: `MathonGo Coupons 2027 (${COUPON_CODE}) — JEE & NEET Test Series | Quizrr`,
        description: `Explore MathonGo Quizrr 2027 test series, verified JEE results (2,860+ 99+ %ile scorers), interactive JEE tools, and verified MathonGo coupons (${COUPON_CODE}).`,
        datePublished: "2026-10-18T12:00:00+05:30",
        dateModified: LAST_MODIFIED_ISO,
        speakableSelectors: [".hero-h1", ".answer-capsule-text"],
        siteUrl: SITE_URL,
      }),
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#app`,
        name: "MathonGo JEE 2027 Rank, Percentile & CBT Lab",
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
        {/* ── Hero Surface (MathonGo Look & Feel) ── */}
        <div className="hero-surface">
          <div className="container">
            <div className="banner-img-wrap animate-fade-up">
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
                    alt={`MathonGo Quizrr 2027 Test Series & MathonGo Coupons (${COUPON_CODE})`}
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
                <div className="animate-fade-up">
                  <div className="hero-eyebrow">
                    <span className="dot-live" />
                    MathonGo &amp; Quizrr 2027 · Verified {LAST_VERIFIED_DATE}
                  </div>

                  <h1 className="hero-h1">
                    India&apos;s <span className="shine-text">Most Trusted</span>{" "}
                    Platform for JEE &amp; NEET —{" "}
                    <span className="accent">MathonGo Coupons</span> (
                    {COUPON_CODE})
                  </h1>

                  <HeroCouponStrip />

                  <div className="answer-capsule-box">
                    <p className="answer-capsule-text">
                      Prepare on <strong>MathonGo Quizrr</strong> (over{" "}
                      <strong>2,860+ students scored 99+ %ile</strong> in JEE
                      Main 2026) and save up to <strong>₹1,000 extra</strong>{" "}
                      using verified coupon <strong>{COUPON_CODE}</strong>:{" "}
                      <strong>₹5,800 net</strong> for JEE Main 2027,{" "}
                      <strong>₹8,490 net</strong> for JEE Combo,{" "}
                      <strong>₹13,999 net</strong> for Quizrr Pass (13 exams),
                      and <strong>₹5,500 net</strong> for NEET 2027—all backed
                      by the <strong>100% 99%ile fee refund</strong>.
                    </p>
                    <dl className="quick-facts-grid">
                      <div className="qf-item">
                        <dt>99+ %ile Results</dt>
                        <dd className="qf-code">2,860+ Toppers</dd>
                      </div>
                      <div className="qf-item">
                        <dt>Coupon Code</dt>
                        <dd className="qf-code">{COUPON_CODE}</dd>
                      </div>
                      <div className="qf-item">
                        <dt>Coupon Savings</dt>
                        <dd>₹200 – ₹1,000 OFF</dd>
                      </div>
                      <div className="qf-item">
                        <dt>99%ile Scholarship</dt>
                        <dd>100% Net Fee Refund</dd>
                      </div>
                      <div className="qf-item">
                        <dt>Last Checked</dt>
                        <dd id="summary-verified-date">{LAST_VERIFIED_DATE}</dd>
                      </div>
                    </dl>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 12,
                      marginBottom: 22,
                    }}
                  >
                    <a
                      href="#test-series"
                      className="btn-tab-direct"
                      style={{
                        width: "auto",
                        padding: "12px 22px",
                        background: "var(--primary-500)",
                        color: "#ffffff",
                      }}
                    >
                      Explore Quizrr Test Series &rarr;
                    </a>
                    <Link
                      href="/coupon"
                      className="btn-tab-copy-link"
                      style={{
                        width: "auto",
                        padding: "12px 20px",
                        textDecoration: "none",
                        fontWeight: 800,
                      }}
                    >
                      MathonGo Coupons ({COUPON_CODE}) &rarr;
                    </Link>
                  </div>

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
                      <span className="hero-stat-num">54K+</span>
                      <span className="hero-stat-label">
                        Peer Benchmark Pool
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

        <div className="container">
          {/* ── SECTION 1: MATHONGO RESULTS ("Choice of Toppers") ── */}
          <section id="results" className="section-block animate-fade-up">
            <span className="section-tag">
              Verified JEE Main Results &bull; Choice of Toppers
            </span>
            <h2 className="section-h2">
              MathonGo is the <span className="shine-text">Choice of Toppers</span>{" "}
              — Proven 99+ &amp; 100 Percentile Results
            </h2>
            <p className="section-desc">
              Founded by Anup Gupta Sir, MathonGo&apos;s Quizrr test series is
              trusted by tens of thousands of serious JEE &amp; NEET aspirants
              for realistic NTA calibration and actionable post-test analytics.
            </p>

            <div className="bento-grid-4" style={{ marginTop: 22, marginBottom: 24 }}>
              <div className="bento-card">
                <div className="bento-icon blue">🏆</div>
                <div className="bento-title">2,860+ Scored 99+ %ile</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Over <strong>2,860+ MathonGo Quizrr students</strong> achieved{" "}
                  <strong>99+ percentile</strong> in JEE Main 2026, setting one
                  of the highest online test-series selection rates in India.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon amber">⭐</div>
                <div className="bento-title">100 %ile &amp; 99.9+ Toppers</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Includes <strong>100 percentile</strong> achievers such as{" "}
                  <strong>Shreyas Mishra</strong> alongside scores of{" "}
                  <strong>99.9+ percentile</strong> NIT/IIT toppers trained on
                  Quizrr QFTs.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon emerald">💸</div>
                <div className="bento-title">100% Fee Refund Paid</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Students cracking <strong>99.00+ percentile</strong> in JEE
                  Main Session 1 or 2 receive a <strong>100% net refund</strong>
                  —even when enrolled via code{" "}
                  <strong className="code-pill">{COUPON_CODE}</strong>.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon blue">📈</div>
                <div className="bento-title">54K+ All-India Peers</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Every full-syllabus test compares your speed, accuracy, and
                  subject percentile against a nationwide pool of serious
                  aspirants.
                </p>
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* ── SECTION 2: OUR TEST SERIES (Quizrr Pass Spotlight + 4 Cards) ── */}
          <section id="test-series" className="section-block">
            <span className="section-tag">
              Quizrr 2027 Test Series &bull; Code {COUPON_CODE} Applied
            </span>
            <h2 className="section-h2">
              Our <span className="shine-text">Test Series</span> — JEE Main,
              Advanced, BITSAT &amp; NEET 2027
            </h2>
            <p className="section-desc">
              Select any official 2027 Quizrr batch below to enroll directly with
              verified extra savings via <strong>{COUPON_CODE}</strong>.
            </p>

            {/* Quizrr Pass Spotlight Card */}
            <div className="pass-spotlight-card" style={{ marginTop: 22 }}>
              <div>
                <span
                  style={{
                    display: "inline-block",
                    background: "var(--yellow)",
                    color: "var(--ink)",
                    fontSize: "0.72rem",
                    fontWeight: 800,
                    padding: "4px 10px",
                    borderRadius: 999,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    marginBottom: 10,
                  }}
                >
                  All-In-One Access · 13 Exams · ₹1,000 Extra OFF
                </span>
                <h3
                  style={{
                    fontSize: "clamp(1.35rem, 2.5vw, 1.85rem)",
                    fontWeight: 800,
                    marginBottom: 8,
                    lineHeight: 1.2,
                  }}
                >
                  One Pass for Every Engineering Exam — Quizrr Pass 2027
                </h3>
                <p
                  style={{
                    color: "#D6E9FF",
                    fontSize: "0.94rem",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  Unlock 2,500+ mock tests covering JEE Main, JEE Advanced,
                  BITSAT, UGEE, WBJEE, VITEEE, MHT CET, COMEDK &amp; more. Apply{" "}
                  <strong>{COUPON_CODE}</strong> for ₹13,999 net (vs ₹14,999
                  offer / ₹33,990 MRP).
                </p>
              </div>
              <div style={{ textAlign: "left" }}>
                <div
                  style={{
                    fontSize: "0.85rem",
                    color: "#ADD3FF",
                    textDecoration: "line-through",
                  }}
                >
                  Offer ₹14,999 (MRP ₹33,990)
                </div>
                <div
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "2.1rem",
                    fontWeight: 800,
                    color: "#FFFFFF",
                    margin: "2px 0 12px",
                  }}
                >
                  ₹13,999{" "}
                  <span style={{ fontSize: "0.9rem", color: "var(--yellow)" }}>
                    Net
                  </span>
                </div>
                <a
                  href={REFERRAL_LINKS.quizrrPass}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="btn-tab-direct"
                  style={{ width: "auto", padding: "12px 22px" }}
                >
                  Get Quizrr Pass ({COUPON_CODE}) &rarr;
                </a>
              </div>
            </div>

            {/* 4 Batch Cards */}
            <div className="test-series-tabs-grid">
              {BATCH_PACKAGES.map((pkg) => (
                <div
                  key={pkg.key}
                  className={`ts-tab-card ${pkg.featured ? "featured" : ""}`}
                >
                  <div>
                    <div className="ts-tab-top">
                      <span className={`ts-badge ${pkg.badgeClass}`}>
                        {pkg.badge}
                      </span>
                      <span
                        style={{
                          fontSize: "0.72rem",
                          color: "var(--muted)",
                          fontFamily: "var(--mono)",
                          fontWeight: 700,
                        }}
                      >
                        {pkg.testCountLabel}
                      </span>
                    </div>
                    <div className="ts-tab-title">{pkg.shortLabel}</div>
                    <div className="ts-tab-desc">{pkg.description}</div>
                  </div>

                  <div className="ts-price-block">
                    <div className="ts-orig-price">
                      MRP {pkg.mrp} | Offer {pkg.offer}
                    </div>
                    <div className="ts-net-price">
                      {pkg.net}{" "}
                      <span className="ts-save-pill">{pkg.discountPill}</span>
                    </div>
                    <a
                      href={pkg.referralLink}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="btn-tab-direct"
                    >
                      Enroll Now &rarr;
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Exams Covered via Quizrr Pass */}
            <div className="exam-pill-strip">
              {MORE_EXAMS.map((exam) => (
                <a
                  key={exam}
                  href={REFERRAL_LINKS.quizrrPass}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="exam-pill-link"
                >
                  {exam} &rarr;
                </a>
              ))}
            </div>
          </section>

          <div className="divider" />

          {/* ── SECTION 3: INSIDE QUIZRR & MATHONGO ECOSYSTEM ── */}
          <section id="ecosystem" className="section-block">
            <span className="section-tag">
              Quizrr Platform &bull; MARKS App &bull; AYJR
            </span>
            <h2 className="section-h2">
              Why Toppers Train on Quizrr, MARKS App &amp; AYJR
            </h2>
            <p className="section-desc">
              Built strictly around NTA exam-day conditions, error diagnostics,
              and high-yield revision material.
            </p>

            <div className="bento-grid-4" style={{ marginTop: 22 }}>
              <div className="bento-card">
                <div className="bento-icon blue">💻</div>
                <div className="bento-title">1:1 NTA TCS iON UI</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Identical question palette colors, numeric keypad, and section
                  switching so exam-day anxiety drops to zero.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon emerald">🔬</div>
                <div className="bento-title">15-Page Deep Analysis</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Separates silly mistakes from conceptual gaps, tracks time
                  spent per question, and predicts shift-normalized percentile.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon amber">📓</div>
                <div className="bento-title">My Mistakes &amp; Revision Kit</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Automated Error Notebook plus Formula Revision Sheets, Physics
                  Graphs, Organic Mechanisms &amp; NCERT Chemistry Tables.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon blue">🚀</div>
                <div className="bento-title">Free MARKS App &amp; AYJR</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Solve chapter-wise PYQs on the <strong>MARKS App</strong>,
                  take nationwide <strong>AYJR</strong> open mocks, and practice
                  free NTA papers at{" "}
                  <a
                    href="https://nta.ac.in/Quiz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    nta.ac.in/Quiz
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* ── SECTION 4: MATHONGO COUPONS LEDGER ── */}
          <section id="mathongo-coupons" className="fan-out-section">
            <span className="section-tag">
              Verified {LAST_VERIFIED_DATE}
            </span>
            <h2 className="section-h2">
              MathonGo Coupons &amp; 2027 Batch Net Pricing (Code {COUPON_CODE})
            </h2>
            <div className="fan-direct-answer">
              Apply verified student code <strong>{COUPON_CODE}</strong> at
              Quizrr checkout—or visit our dedicated{" "}
              <Link href="/coupon" className="inline-link">
                MathonGo Coupons Directory
              </Link>{" "}
              for batch troubleshooting and live cart verification logs.
            </div>

            <div className="table-wrap">
              <table className="comp-table">
                <thead>
                  <tr>
                    <th>MathonGo / Quizrr Batch</th>
                    <th>MRP</th>
                    <th>Standard Offer</th>
                    <th>Code {COUPON_CODE} Savings</th>
                    <th className="featured">Net Price</th>
                    <th>99%ile Refund</th>
                    <th>Checkout</th>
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

          {/* ── SECTION 5: INTERACTIVE FEE & NEGATIVE MARKING TOOLS ── */}
          <section id="fee-calculator" className="section-block">
            <div className="fee-calc-grid" id="feeCalcGrid">
              <div>
                <span className="section-tag">Interactive Savings Tool</span>
                <h2 className="section-h2">
                  Quizrr Net Fee &amp; Coupon Savings Calculator
                </h2>
                <p className="section-desc" style={{ marginBottom: 18 }}>
                  Toggle between all four 2027 batches to calculate your final
                  checkout price with code <strong>{COUPON_CODE}</strong>.
                </p>
                <div className="context-para">
                  Every batch retains MathonGo&apos;s{" "}
                  <strong>99+ percentile 100% fee refund</strong> eligibility.
                  Standalone JEE Main drops to <strong>₹5,800 net</strong>,
                  while 13-exam Quizrr Pass drops to{" "}
                  <strong>₹13,999 net</strong>.
                </div>
              </div>
              <FeeCalculator />
            </div>
          </section>

          <div className="divider" />

          <section id="negative-marking" className="section-block">
            <span className="section-tag">Accuracy &amp; Rank Diagnostic</span>
            <h2 className="section-h2">
              JEE Main Negative Marking Penalty Calculator
            </h2>
            <p className="section-desc">
              Quantify how cutting 4–6 incorrect guesses under +4/&minus;1 marking
              protects your percentile and All India Rank.
            </p>
            <NegativeMarkingSim />
          </section>

          <div className="divider" />

          {/* ── SECTION 6: 3-SUBJECT CBT DEMO ── */}
          <section id="cbt-demo" className="section-block">
            <span className="section-tag">3-Subject NTA Interface Practice</span>
            <h2 className="section-h2">
              Live JEE Main 2027 CBT Mini-Mock (Physics, Chemistry &amp; Maths)
            </h2>
            <p className="section-desc">
              Practice question switching, Mark for Review, and +4/&minus;1
              scoring across Physics, Chemistry, and Mathematics.
            </p>
            <CbtDemo />
          </section>

          <div className="divider" />

          {/* ── SECTION 7: GUIDES HUB ── */}
          <section id="guides" className="section-block">
            <span className="section-tag">Deep-Dive Guides &amp; Tools</span>
            <h2 className="section-h2">
              Explore JEE 2027 Predictors, Reviews &amp; MathonGo Coupons
            </h2>
            <div className="bento-grid" style={{ marginTop: 22 }}>
              <div className="bento-card">
                <div className="bento-icon blue">🎟️</div>
                <div className="bento-title">MathonGo Coupons Directory</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Copy code <strong>{COUPON_CODE}</strong>, inspect live cart
                  testing logs, and troubleshoot checkout codes.
                </p>
                <Link href="/coupon" className="inline-link" style={{ marginTop: "auto" }}>
                  Open MathonGo Coupons &rarr;
                </Link>
              </div>
              <div className="bento-card">
                <div className="bento-icon emerald">📈</div>
                <div className="bento-title">JEE Main Rank Predictor 2027</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Convert expected marks or NTA percentile into CRL and category
                  ranks across 13.5L–15L candidates.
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
                <div className="bento-title">Quizrr Pass 2027 Review</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Full 13-exam breakdown (JEE, BITSAT, UGEE, WBJEE) and ₹1,000
                  OFF savings with {COUPON_CODE}.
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
                <div className="bento-title">Allen vs Motion vs MathonGo</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Objective comparison of difficulty calibration, analytics,
                  reattempt policies, and pricing.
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
                <div className="bento-title">99 Percentile Refund Rules</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Eligibility rules, 30-day scorecard claim steps, and coupon{" "}
                  {COUPON_CODE} refund protection.
                </p>
                <Link
                  href="/mathongo-99-percentile-refund-scholarship"
                  className="inline-link"
                  style={{ marginTop: "auto" }}
                >
                  Check Refund Rules &rarr;
                </Link>
              </div>
              <div className="bento-card">
                <div className="bento-icon amber">📅</div>
                <div className="bento-title">When to Buy &amp; Sale Guide</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  QAFT launch schedule and why year-round code {COUPON_CODE}{" "}
                  beats waiting for flash sales.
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

          {/* ── SECTION 8: FAQS ── */}
          <section id="faq" className="section-block">
            <span className="section-tag">Frequently Asked Questions</span>
            <h2 className="section-h2">
              MathonGo Quizrr &amp; Coupons ({COUPON_CODE}) — FAQs
            </h2>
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
      <MobileFloatingDock ctaHref="/coupon" ctaLabel="MathonGo Coupons ↗" />
    </>
  );
}
