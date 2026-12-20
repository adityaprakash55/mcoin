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
import { HeroCouponStrip } from "@/components/CopyCodeBadge";
import { PercentileEstimator } from "@/components/PercentileEstimator";
import { NegativeMarkingSim } from "@/components/NegativeMarkingSim";
import { FeeCalculator } from "@/components/FeeCalculator";
import { CbtDemo } from "@/components/CbtDemo";

export const revalidate = 3600;

const SITE_URL = getSiteUrl();

export const metadata: Metadata = {
  title: `MathonGo Coupons 2027 (${COUPON_CODE}) — Quizrr Discounts & JEE Prep`,
  description: `Verified MathonGo coupons (${COUPON_CODE}) for ${SHORT_MONTH_YEAR}: save ₹1,000 OFF Quizrr Pass (₹13,999 net), ₹500 OFF JEE Combo & NEET, ₹200 OFF JEE Main (₹5,800) + JEE Rank Predictor & guides.`,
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
    title: `MathonGo Coupons 2027 (${COUPON_CODE}) — Quizrr Discounts & JEE Prep`,
    description: `Apply student-verified MathonGo coupon ${COUPON_CODE} for tiered Quizrr 2027 discounts, explore JEE Main 99%ile refund rules, and predict your JEE 2027 rank.`,
    images: [
      {
        url: `${SITE_URL}/jee-toppers-hero.jpg`,
        width: 1200,
        height: 800,
        alt: `MathonGo Coupons 2027 (${COUPON_CODE}) — JEE & NEET Student Savings`,
      },
    ],
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: `MathonGo Coupons 2027 (${COUPON_CODE}) — Up to ₹1,000 OFF`,
    description: `Working MathonGo coupons (${COUPON_CODE}) across JEE Main, JEE Combo, Quizrr Pass (13 exams) & NEET 2027.`,
    images: [`${SITE_URL}/jee-toppers-hero.jpg`],
  },
};

const PREMIER_INSTITUTES = [
  "IIT Bombay",
  "IIT Delhi",
  "IIT Madras",
  "IIT Kanpur",
  "IIT Kharagpur",
  "IIT Roorkee",
  "IIT Guwahati",
  "IIT Hyderabad",
  "NIT Trichy",
  "NIT Surathkal",
  "NIT Warangal",
  "BITS Pilani",
  "IIIT Hyderabad",
  "DTU Delhi",
];

const EXAM_BADGE_MAP: Record<string, { code: string; bg: string; fg: string }> = {
  "jee-main": { code: "JM", bg: "#EBF4FF", fg: "#0065DB" },
  "jee-combo": { code: "JA", bg: "#EEFBF4", fg: "#16A36A" },
  "quizrr-pass": { code: "13X", bg: "#FFF9EB", fg: "#92400E" },
  neet: { code: "NT", bg: "#FFF1F4", fg: "#F3164E" },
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

const REVISION_TRACKS = [
  {
    code: "JM",
    title: "JEE Main 2027 Crash Course",
    desc: "Topic-wise rapid revision modules, daily practice problems, and shift-level speed drills.",
    href: REFERRAL_LINKS.jeeMain,
  },
  {
    code: "MC",
    title: "MHT CET 2027 Revision Track",
    desc: "State-syllabus PCM speed tests focused on accuracy under strict time pressure.",
    href: REFERRAL_LINKS.quizrrPass,
  },
  {
    code: "JA",
    title: "JEE Advanced 2027 Problem Lab",
    desc: "Multi-concept Paper 1 & Paper 2 practice for students targeting top IIT ranks.",
    href: REFERRAL_LINKS.jeeCombo,
  },
  {
    code: "BT",
    title: "BITSAT 2027 Speed & LR Drills",
    desc: "130-question speed pacing plus English Proficiency and Logical Reasoning sets.",
    href: REFERRAL_LINKS.quizrrPass,
  },
];

const HOME_FAQS: FaqEntry[] = [
  {
    q: `Which MathonGo coupon code gives the maximum discount in ${SHORT_MONTH_YEAR}?`,
    a: `Code ${COUPON_CODE} is verified active for 2027 enrollments. It applies tiered savings on top of Quizrr offer prices: ₹1,000 extra OFF on Quizrr Pass (₹13,999 net), ₹500 extra OFF on JEE Main + Advanced Combo (₹8,490 net) and NEET 2027 (₹5,500 net), and ₹200 extra OFF on JEE Main 2027 (₹5,800 net).`,
  },
  {
    q: `Does using ${COUPON_CODE} affect the 99 percentile 100% fee refund?`,
    a: `No. Students who enroll with ${COUPON_CODE} remain fully eligible for MathonGo's performance scholarship. Scoring 99.00+ percentile in JEE Main 2027 (January or April session) qualifies for a 100% refund of the net fee paid.`,
  },
  {
    q: "Should I buy standalone JEE Main 2027 or Quizrr Pass?",
    a: "Choose standalone JEE Main 2027 (₹5,800 net) if you are only targeting NITs/IIITs via JEE Main. Choose Quizrr Pass (₹13,999 net with ₹1,000 OFF) if you also plan to write JEE Advanced, BITSAT, UGEE, WBJEE, or MHT CET—since all 13 exams are bundled inside one pass.",
  },
  {
    q: "How can I verify my JEE Main rank and practice free NTA papers?",
    a: "Use our free JEE Main Rank Predictor 2027 (/jee-main-rank-predictor) to convert marks or percentile into CRL & category ranks, and access official NTA practice mocks at nta.ac.in/Quiz alongside the MARKS PYQ app.",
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
        name: `MathonGo Coupons 2027 (${COUPON_CODE}) — Quizrr Discounts & JEE Prep`,
        description: `Student-verified hub for MathonGo coupons (${COUPON_CODE}), Quizrr 2027 batch net fees, 99%ile refund rules, and free JEE Main Rank Predictor tools.`,
        datePublished: "2026-10-18T12:00:00+05:30",
        dateModified: LAST_MODIFIED_ISO,
        speakableSelectors: [".mg-hero-title", ".mg-hero-sub"],
        siteUrl: SITE_URL,
      }),
      buildOfferCatalogSchema(SITE_URL, "/#test-series"),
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
        {/* ── HERO SECTION ── */}
        <section className="hero-surface" id="hero">
          <div className="container">
            <div className="mg-hero-split animate-fade-up">
              <div>
                <div className="hero-eyebrow">
                  <span className="dot-live" />
                  Verified {LAST_VERIFIED_DATE} &bull; Code {COUPON_CODE} Active
                </div>

                <h1 className="mg-hero-title">
                  <span className="shine-text">MathonGo Coupons</span> 2027 &amp;
                  Quizrr Test Series Savings
                </h1>

                <p className="mg-hero-sub" style={{ marginLeft: 0 }}>
                  Unlock verified tiered savings with code{" "}
                  <strong>{COUPON_CODE}</strong> across JEE Main 2027 (₹5,800
                  net), JEE Main + Advanced Combo (₹8,490 net), 13-exam Quizrr
                  Pass (₹13,999 net), and NEET 2027 (₹5,500 net)—with full
                  99%ile 100% fee refund protection.
                </p>

                <HeroCouponStrip />

                <div
                  className="mg-hero-cta-row"
                  style={{ justifyContent: "flex-start" }}
                >
                  <a href="#test-series" className="mg-btn-primary">
                    Compare All 2027 Batches &rarr;
                  </a>
                  <Link href="/coupon" className="mg-btn-secondary">
                    Open Coupon Banner &amp; Links
                  </Link>
                </div>

                <div className="hero-stats" style={{ paddingTop: 4 }}>
                  <div className="hero-stat">
                    <span className="hero-stat-num">2,860+</span>
                    <span className="hero-stat-label">99+ %ile Achievers</span>
                  </div>
                  <div className="hero-stat">
                    <span className="hero-stat-num">935+</span>
                    <span className="hero-stat-label">JEE Main Tests</span>
                  </div>
                  <div className="hero-stat">
                    <span className="hero-stat-num">₹1,000</span>
                    <span className="hero-stat-label">Max Coupon OFF</span>
                  </div>
                </div>
              </div>

              <div className="mg-hero-visual">
                <img
                  src="/jee-toppers-hero.jpg"
                  alt="Indian JEE Main 2027 aspirants celebrating 99.9+ percentile readiness"
                  className="mg-hero-photo"
                  width={1200}
                  height={800}
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          {/* ── CAMPUS & OUTCOMES SHOWCASE (#results) ── */}
          <section id="results" className="section-block">
            <span className="section-tag">
              2026–2027 Performance Outcomes
            </span>
            <h2 className="section-h2">
              Where <span className="shine-text">Quizrr 99+ Percentilers</span>{" "}
              Secure Admissions
            </h2>
            <p className="section-desc">
              Over 2,860+ MathonGo Quizrr test takers crossed the 99+
              percentile threshold in JEE Main 2026—securing seats across top
              IITs, NITs, IIITs, and BITS campuses while qualifying for 100%
              scholarship fee refunds.
            </p>

            <div className="mg-marquee-wrap" aria-label="Target engineering campuses">
              <div className="mg-marquee-track">
                {[...PREMIER_INSTITUTES, ...PREMIER_INSTITUTES].map(
                  (inst, idx) => (
                    <div
                      key={`inst-${idx}`}
                      className="exam-pill-link"
                      style={{ flexShrink: 0 }}
                    >
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          background: "var(--primary-500)",
                        }}
                      />
                      {inst}
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="bento-grid-4" style={{ marginTop: 22 }}>
              <div className="bento-card">
                <div className="bento-icon blue">🏆</div>
                <div className="bento-title">99+ &amp; 100 %ile Track Record</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  2,860+ learners achieved 99+ percentile using Quizrr QFTs,
                  chapter drills, and 54K+ All-India peer shift normalization.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon emerald">💸</div>
                <div className="bento-title">₹0 Effective Cost on 99%ile</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Enroll with code <strong className="code-pill">{COUPON_CODE}</strong>{" "}
                  and get 100% of your net checkout fee refunded if you cross
                  99.00%ile in Session 1 or 2.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon amber">🔬</div>
                <div className="bento-title">15-Page Diagnostic Analytics</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Automatically separates silly errors from conceptual gaps and
                  compiles a personalized Error Notebook after every test.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon blue">💻</div>
                <div className="bento-title">1:1 NTA TCS iON Console</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Matches the real exam-day question palette, numeric keypad,
                  and section navigation to eliminate CBT surprises.
                </p>
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* ── QUIZRR TEST SERIES & COUPONS (#test-series) ── */}
          <section id="test-series" className="section-block">
            <span className="section-tag">
              Verified Net Checkout Pricing &bull; Code {COUPON_CODE}
            </span>
            <h2 className="section-h2">
              Quizrr 2027 Test Series &amp;{" "}
              <span className="shine-text">Coupon Savings</span>
            </h2>
            <p className="section-desc">
              Choose your target exam package below. Every link applies verified
              student pricing, or visit{" "}
              <Link href="/coupon" className="inline-link">
                MathonGo Coupons (/coupon)
              </Link>{" "}
              for direct shareable links.
            </p>

            {/* Quizrr Pass Spotlight */}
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
                  Maximum Savings &bull; 13 Engineering Exams &bull; ₹1,000 OFF
                </span>
                <h3
                  style={{
                    fontSize: "clamp(1.35rem, 2.5vw, 1.85rem)",
                    fontWeight: 800,
                    marginBottom: 8,
                    lineHeight: 1.2,
                  }}
                >
                  All-Exam Access with Quizrr Pass 2027
                </h3>
                <p
                  style={{
                    color: "#D6E9FF",
                    fontSize: "0.94rem",
                    lineHeight: 1.6,
                    margin: "0 0 16px",
                  }}
                >
                  Covers JEE Main, JEE Advanced, BITSAT, UGEE, WBJEE, MHT CET,
                  COMEDK, VITEEE &amp; MET (2,500+ mock tests) at{" "}
                  <strong>₹13,999 net</strong> using code{" "}
                  <strong>{COUPON_CODE}</strong>.
                </p>
                <a
                  href={REFERRAL_LINKS.quizrrPass}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="btn-tab-direct"
                  style={{ width: "auto", padding: "12px 22px" }}
                >
                  Claim ₹1,000 OFF Quizrr Pass &rarr;
                </a>
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: 14,
                  padding: 20,
                  border: "1px solid rgba(255,255,255,0.22)",
                }}
              >
                <div style={{ fontSize: "0.8rem", color: "#ADD3FF", fontWeight: 700 }}>
                  MRP ₹33,990 &bull; Offer ₹14,999
                </div>
                <div
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "2.1rem",
                    fontWeight: 800,
                    margin: "6px 0",
                  }}
                >
                  ₹13,999{" "}
                  <span style={{ fontSize: "0.9rem", color: "var(--yellow)" }}>
                    Net
                  </span>
                </div>
                <div style={{ fontSize: "0.82rem", color: "#D6E9FF" }}>
                  Code <strong>{COUPON_CODE}</strong> &bull; 99%ile Refund Eligible
                </div>
              </div>
            </div>

            {/* 4 Batch Cards */}
            <div className="mg-series-grid">
              {BATCH_PACKAGES.map((pkg) => {
                const badgeStyle =
                  EXAM_BADGE_MAP[pkg.key] || EXAM_BADGE_MAP["jee-main"];
                return (
                  <div
                    key={pkg.key}
                    className={`mg-series-card ${pkg.featured ? "featured" : ""}`}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 10,
                          marginBottom: 12,
                        }}
                      >
                        <span
                          style={{
                            width: 44,
                            height: 44,
                            borderRadius: 10,
                            background: badgeStyle.bg,
                            color: badgeStyle.fg,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: "var(--mono)",
                            fontWeight: 800,
                            fontSize: "0.86rem",
                          }}
                        >
                          {badgeStyle.code}
                        </span>
                        <span className={`ts-badge ${pkg.badgeClass}`}>
                          {pkg.badge}
                        </span>
                      </div>
                      <h3
                        style={{
                          fontSize: "1.12rem",
                          fontWeight: 800,
                          marginBottom: 4,
                          color: "var(--ink)",
                        }}
                      >
                        {pkg.name}
                      </h3>
                      <div
                        style={{
                          fontSize: "0.74rem",
                          color: "var(--primary-600)",
                          fontFamily: "var(--mono)",
                          fontWeight: 700,
                          marginBottom: 8,
                        }}
                      >
                        {pkg.testCountLabel} &bull; {pkg.scholarshipTerm}
                      </div>
                      <p
                        style={{
                          fontSize: "0.86rem",
                          color: "var(--ink-soft)",
                          lineHeight: 1.55,
                          margin: 0,
                        }}
                      >
                        {pkg.description}
                      </p>
                    </div>

                    <div>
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
                        rel="nofollow sponsored noopener noreferrer"
                        className="btn-tab-direct"
                      >
                        Unlock {pkg.net} &rarr;
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="exam-pill-strip">
              {MORE_EXAMS.map((exam) => (
                <Link
                  key={exam}
                  href="/quizrr-pass-review-2027"
                  className="exam-pill-link"
                >
                  {exam} &rarr;
                </Link>
              ))}
            </div>
          </section>

          <div className="divider" />

          {/* ── REVISION TRACKS (#courses) ── */}
          <section id="courses" className="section-block">
            <span className="section-tag">2027 Preparation Tracks</span>
            <h2 className="section-h2">
              Structured JEE, BITSAT &amp; MHT-CET Revision Batches
            </h2>
            <p className="section-desc">
              Combine Quizrr full-length mocks with targeted revision programs
              for Session 1, Session 2, and entrance backups.
            </p>

            <div className="bento-grid-4" style={{ marginTop: 22 }}>
              {REVISION_TRACKS.map((track) => (
                <div key={track.title} className="bento-card">
                  <div className="bento-icon blue" style={{ fontFamily: "var(--mono)", fontSize: "0.85rem", fontWeight: 800 }}>
                    {track.code}
                  </div>
                  <h3 className="bento-title" style={{ margin: "4px 0 0" }}>
                    {track.title}
                  </h3>
                  <p
                    style={{
                      color: "var(--ink-soft)",
                      fontSize: "0.86rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {track.desc}
                  </p>
                  <Link
                    href="/coupon"
                    className="inline-link"
                    style={{ marginTop: "auto" }}
                  >
                    View Batch Offer &rarr;
                  </Link>
                </div>
              ))}
            </div>
          </section>

          <div className="divider" />

          {/* ── INTERACTIVE JEE 2027 TOOLS LAB (#jee-tools) ── */}
          <section id="jee-tools" className="section-block">
            <span className="section-tag">Interactive Student Utilities</span>
            <h2 className="section-h2">
              Free JEE 2027 Percentile, Negative Marking &amp; CBT Lab
            </h2>
            <p className="section-desc">
              Benchmark your mock score against NTA shift curves, simulate
              negative-marking rank penalties, calculate net Quizrr fees, and
              practice a 3-subject CBT mini-mock.
            </p>

            <div className="fee-calc-grid" style={{ marginTop: 22 }}>
              <PercentileEstimator />
              <FeeCalculator />
            </div>

            <div style={{ marginTop: 28 }}>
              <NegativeMarkingSim />
            </div>

            <div style={{ marginTop: 28 }}>
              <CbtDemo />
            </div>
          </section>

          <div className="divider" />

          {/* ── FREE TOOLS & GUIDES HUB (#pyq-books) ── */}
          <section id="pyq-books" className="section-block">
            <span className="section-tag">Free Tools &amp; Guides</span>
            <h2 className="section-h2">
              JEE 2027 Rank Predictor, Scholarship Rules &amp; Comparisons
            </h2>
            <p className="section-desc">
              Access our free interactive JEE Main Rank Predictor, official NTA
              practice portal (
              <a
                href="https://nta.ac.in/Quiz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                nta.ac.in/Quiz
              </a>
              ), and in-depth student guides.
            </p>

            <div className="bento-grid" style={{ marginTop: 22 }}>
              <div className="bento-card">
                <div className="bento-icon blue">🎟️</div>
                <div className="bento-title">MathonGo Coupons Directory</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Copy code <strong>{COUPON_CODE}</strong>, view batch cards,
                  and apply direct checkout links.
                </p>
                <Link href="/coupon" className="inline-link" style={{ marginTop: "auto" }}>
                  Open MathonGo Coupons &rarr;
                </Link>
              </div>
              <div className="bento-card">
                <div className="bento-icon emerald">📈</div>
                <div className="bento-title">JEE Main Rank Predictor 2027</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Calculate estimated CRL &amp; category rank from expected
                  marks (0–300) or NTA percentile.
                </p>
                <Link
                  href="/jee-main-rank-predictor"
                  className="inline-link"
                  style={{ marginTop: "auto" }}
                >
                  Open Rank Predictor &rarr;
                </Link>
              </div>
              <div className="bento-card">
                <div className="bento-icon amber">⚡</div>
                <div className="bento-title">Quizrr Pass 2027 Review</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Full 13-exam coverage analysis and whether Quizrr Pass beats
                  buying standalone series.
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
                  Side-by-side comparison of CBT fidelity, difficulty curve,
                  analytics, and net fees.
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
                  Step-by-step claim checklist confirming {COUPON_CODE}{" "}
                  preserves 100% refund eligibility.
                </p>
                <Link
                  href="/mathongo-99-percentile-refund-scholarship"
                  className="inline-link"
                  style={{ marginTop: "auto" }}
                >
                  Read Refund Scholarship Guide &rarr;
                </Link>
              </div>
              <div className="bento-card">
                <div className="bento-icon amber">📅</div>
                <div className="bento-title">Best Time to Buy &amp; Policy</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Sale timing guide plus our{" "}
                  <Link href="/about" className="inline-link">
                    About
                  </Link>{" "}
                  and{" "}
                  <Link href="/editorial-policy" className="inline-link">
                    Editorial Policy
                  </Link>{" "}
                  standards.
                </p>
                <Link
                  href="/when-to-buy-mathongo-test-series-diwali-sale"
                  className="inline-link"
                  style={{ marginTop: "auto" }}
                >
                  View Sale Timing Guide &rarr;
                </Link>
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* ── FAQS ── */}
          <section id="faq" className="section-block">
            <span className="section-tag">Frequently Asked Questions</span>
            <h2 className="section-h2">
              MathonGo Coupons ({COUPON_CODE}) &amp; Quizrr 2027 — FAQs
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
