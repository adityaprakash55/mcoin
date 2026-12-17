import type { Metadata } from "next";
import Link from "next/link";
import {
  COUPON_CODE,
  getSiteUrl,
  LAST_MODIFIED_ISO,
  REFERRAL_LINKS,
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

export const revalidate = 3600;

const SITE_URL = getSiteUrl();

export const metadata: Metadata = {
  title: `MathonGo — JEE Main, JEE Advanced & NEET Test Series | MathonGo Coupons (${COUPON_CODE})`,
  description: `India's most trusted platform for JEE & NEET preparation. Explore MathonGo Quizrr 2027 Test Series (2,868+ 99 Percentilers), Crash Courses, MARKS App, and MathonGo Coupons (${COUPON_CODE}).`,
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
    title: `MathonGo — JEE Main, JEE Advanced & NEET Test Series & Coupons`,
    description: `2,868+ 99 Percentilers chose MathonGo Quizrr Test Series. Explore JEE Main, JEE Advanced, NEET, BITSAT, Crash Courses, MARKS App & MathonGo Coupons (${COUPON_CODE}).`,
    images: [
      {
        url: `${SITE_URL}/mathongo-offer.jpg`,
        width: 1200,
        height: 630,
        alt: "MathonGo — JEE Main, JEE Advanced & NEET Test Series",
      },
    ],
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: "MathonGo — JEE Main, JEE Advanced & NEET Test Series",
    description: `2,868+ 99 Percentilers chose MathonGo Quizrr. Explore 2027 Test Series, Crash Courses & MathonGo Coupons (${COUPON_CODE}).`,
    images: [`${SITE_URL}/mathongo-offer.jpg`],
  },
};

const TEST_SERIES_CARDS = [
  {
    badge: "Most Popular",
    badgeClass: "badge-pop",
    title: "JEE Main 2027",
    meta: "935+ Tests · 30 Full QFTs",
    desc: "Exact 1:1 NTA TCS iON CBT interface, 471 chapter tests, 127 PYQ shift mocks & 15-page analytics.",
    price: "₹5,800",
    orig: "₹6,000",
    save: "₹200 OFF",
    href: REFERRAL_LINKS.jeeMain,
    featured: true,
  },
  {
    badge: "Dual Prep",
    badgeClass: "badge-adv",
    title: "JEE Main + Advanced 2027",
    meta: "Main + Adv Papers",
    desc: "Complete dual CBT console covering JEE Main full tests plus JEE Advanced Paper 1 & Paper 2 mocks.",
    price: "₹8,490",
    orig: "₹8,990",
    save: "₹500 OFF",
    href: REFERRAL_LINKS.jeeCombo,
  },
  {
    badge: "Advanced",
    badgeClass: "badge-adv",
    title: "JEE Advanced 2027",
    meta: "Paper 1 & Paper 2",
    desc: "Multi-correct, integer, matrix-match & paragraph mocks calibrated for top IIT rank preparation.",
    price: "₹8,490",
    orig: "₹8,990",
    save: "₹500 OFF",
    href: REFERRAL_LINKS.jeeCombo,
  },
  {
    badge: "Medical",
    badgeClass: "badge-med",
    title: "NEET 2027 CBT",
    meta: "800+ NCERT Tests",
    desc: "100% NCERT line-by-line Physics, Chemistry & Biology mock test series with AIR under 10,000 refund.",
    price: "₹5,500",
    orig: "₹6,000",
    save: "₹500 OFF",
    href: REFERRAL_LINKS.neet,
  },
  {
    badge: "Speed Exam",
    badgeClass: "badge-all",
    title: "BITSAT 2027",
    meta: "Included in Quizrr Pass",
    desc: "130-question speed & bonus-question simulators covering English, Logical Reasoning & PCM.",
    price: "₹13,999",
    orig: "₹14,999",
    save: "₹1,000 OFF",
    href: REFERRAL_LINKS.quizrrPass,
  },
  {
    badge: "State CET",
    badgeClass: "badge-all",
    title: "MHT CET 2027",
    meta: "Included in Quizrr Pass",
    desc: "High-speed PCM state engineering mock tests with instant accuracy & time-per-question tracking.",
    price: "₹13,999",
    orig: "₹14,999",
    save: "₹1,000 OFF",
    href: REFERRAL_LINKS.quizrrPass,
  },
  {
    badge: "2-Year Prep",
    badgeClass: "badge-adv",
    title: "JEE Main + Advanced 2028",
    meta: "Class 11 + 12 Track",
    desc: "Structured 2-year chapter-wise and full-syllabus practice built on Quizrr's diagnostic engine.",
    price: "₹8,490",
    orig: "₹8,990",
    save: "₹500 OFF",
    href: REFERRAL_LINKS.jeeCombo,
  },
];

const UPCOMING_SERIES = [
  "UGEE 2027 Test Series",
  "WBJEE 2027 Test Series",
  "IAT & NEST 2027 Test Series",
  "COMEDK & KCET 2027 Test Series",
  "VITEEE, MET & SRMJEEE 2027 Test Series",
];

const CRASH_COURSES = [
  {
    title: "JEE Main 2027 Crash Course",
    desc: "High-yield revision lectures, structured daily DPPs, and speed-problem solving workshops for maximum percentile jump.",
    href: REFERRAL_LINKS.jeeMain,
  },
  {
    title: "MHT CET 2027 Crash Course",
    desc: "Focused state-board + CET speed drills covering high-weightage Physics, Chemistry, and Mathematics chapters.",
    href: REFERRAL_LINKS.quizrrPass,
  },
  {
    title: "JEE Advanced 2027 Crash Course",
    desc: "Deep conceptual problem-solving modules designed for Paper 1 & Paper 2 multi-concept mastery.",
    href: REFERRAL_LINKS.jeeCombo,
  },
  {
    title: "BITSAT 2027 Crash Course",
    desc: "Rapid revision plus English Proficiency & Logical Reasoning drills tailored for BITS Pilani admissions.",
    href: REFERRAL_LINKS.quizrrPass,
  },
];

const HOME_FAQS: FaqEntry[] = [
  {
    q: "How many 99 Percentilers chose MathonGo's Test Series?",
    a: "2,868 students from MathonGo's Quizrr test series scored 99+ percentile in JEE Main 2026, including 100 percentile achievers such as Shreyas Mishra and numerous 99.9+ percentile rankers.",
  },
  {
    q: `How do I get an extra discount on MathonGo Test Series?`,
    a: `Use verified MathonGo coupon code ${COUPON_CODE} at Quizrr checkout or select your batch from our Test Series menu or the MathonGo Coupons page (/coupon) to save ₹200 on JEE Main, ₹500 on JEE Combo & NEET, and ₹1,000 on Quizrr Pass.`,
  },
  {
    q: "What is Quizrr Pass?",
    a: `Quizrr Pass is MathonGo's all-in-one pass unlocking 2,500+ mock tests across 13 engineering exams—including JEE Main, JEE Advanced, BITSAT, UGEE, WBJEE, MHT CET, COMEDK, VITEEE, and MET.`,
  },
  {
    q: "Does MathonGo still offer the 99 Percentile 100% Fee Refund?",
    a: `Yes. Students scoring 99.00+ percentile in JEE Main 2027 Session 1 or Session 2 remain 100% eligible for a full net fee refund—even when enrolling with coupon code ${COUPON_CODE}.`,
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
        name: "MathonGo — JEE Main, JEE Advanced & NEET Test Series",
        description:
          "India's most trusted platform for JEE & NEET preparation: Quizrr 2027 Test Series, Crash Courses, MARKS App, and verified MathonGo Coupons.",
        datePublished: "2026-10-18T12:00:00+05:30",
        dateModified: LAST_MODIFIED_ISO,
        speakableSelectors: [".mg-hero-title", ".mg-hero-sub"],
        siteUrl: SITE_URL,
      }),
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
        {/* ── HERO SECTION (MathonGo.com Style) ── */}
        <section className="hero-surface" id="hero">
          <div className="container">
            <div className="mg-hero-wrap animate-fade-up">
              <div className="hero-eyebrow" style={{ margin: "0 auto" }}>
                <span className="dot-live" />
                Quizrr 2027 &bull; MARKS App &bull; AYJR Open Mocks
              </div>

              <h1 className="mg-hero-title">
                India&apos;s <span className="shine-text">Most Trusted</span>{" "}
                Platform for JEE &amp; NEET
              </h1>

              <p className="mg-hero-sub">
                From 2,868+ 99 Percentilers in JEE Main to top rankers in JEE
                Advanced, BITSAT &amp; NEET — train on India&apos;s most
                accurate 1:1 NTA CBT interface with 15-page deep analytics.
              </p>

              <div className="mg-hero-cta-row">
                <a href="#test-series" className="mg-btn-primary">
                  Explore Test Series &rarr;
                </a>
                <Link href="/coupon" className="mg-btn-secondary">
                  MathonGo Coupons ({COUPON_CODE})
                </Link>
              </div>

              <div
                className="hero-stats"
                style={{ justifyContent: "center", paddingTop: 6 }}
              >
                <div className="hero-stat">
                  <span className="hero-stat-num">2,868+</span>
                  <span className="hero-stat-label">99 Percentilers (2026)</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-num">935+</span>
                  <span className="hero-stat-label">JEE Main Tests</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-num">100%</span>
                  <span className="hero-stat-label">99%ile Fee Refund</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          {/* ── CHOICE OF TOPPERS (#campus) ── */}
          <section id="campus" className="section-block animate-fade-up">
            <span className="section-tag">Toppers Across Premier Campuses</span>
            <h2 className="section-h2">
              MathonGo is the{" "}
              <span className="shine-text">Choice of Toppers</span>
            </h2>
            <p className="section-desc">
              Students from MathonGo&apos;s Quizrr test series consistently
              secure seats across IIT Bombay, IIT Delhi, IIT Madras, Top NITs,
              IIIT Hyderabad, and BITS Pilani.
            </p>

            <div className="bento-grid-4" style={{ marginTop: 22 }}>
              <div className="bento-card">
                <div className="bento-icon blue">🏛️</div>
                <div className="bento-title">IITs &amp; 100 %ile Achievers</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Shreyas Mishra (100 %ile) and hundreds of 99.9+ %ile toppers
                  relied on Quizrr QFTs for shift-level accuracy.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon emerald">🎯</div>
                <div className="bento-title">Top NITs &amp; IIITs CSE</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Data-driven weak-chapter diagnostics turn 140–160 mock scores
                  into 99+ percentile admissions at NIT Trichy, Surathkal &amp;
                  Warangal.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon amber">⚡</div>
                <div className="bento-title">BITS Pilani &amp; IIIT-H</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  Dedicated BITSAT 130-question speed drills &amp; UGEE REAP +
                  SUPR mocks inside Quizrr Pass.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon blue">🩺</div>
                <div className="bento-title">AIIMS &amp; Govt. Medical</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", lineHeight: 1.6 }}>
                  NEET 2027 CBT line-by-line NCERT series with 800+ mocks and
                  100% refund for AIR under 10,000.
                </p>
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* ── PROOF / RESULTS (#results) ── */}
          <section id="results" className="section-block">
            <div className="mg-proof-banner">
              <div
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#ADD3FF",
                  marginBottom: 8,
                }}
              >
                Verified JEE Main 2026 Track Record
              </div>
              <h2
                style={{
                  fontSize: "clamp(1.65rem, 3.2vw, 2.45rem)",
                  fontWeight: 800,
                  lineHeight: 1.25,
                  marginBottom: 12,
                }}
              >
                <span className="mg-proof-count">2,868</span>{" "}
                <span style={{ color: "#FFFFFF" }}>99 Percentilers</span>
                <br />
                chose MathonGo&apos;s Test Series
              </h2>
              <p
                style={{
                  color: "#D6E9FF",
                  maxWidth: 640,
                  margin: "0 auto 24px",
                  fontSize: "0.96rem",
                  lineHeight: 1.6,
                }}
              >
                Backed by 54,000+ active peer test takers, 15-page post-test
                analytics, My Mistakes notebook, and the 99%ile 100% fee refund
                guarantee.
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: 12,
                }}
              >
                <a href="#test-series" className="btn-tab-direct" style={{ width: "auto", padding: "12px 22px" }}>
                  Join 2027 Test Series &rarr;
                </a>
                <Link
                  href="/mathongo-99-percentile-refund-scholarship"
                  className="btn-tab-copy-link"
                  style={{
                    width: "auto",
                    padding: "12px 20px",
                    textDecoration: "none",
                    background: "rgba(255,255,255,0.1)",
                    color: "#FFFFFF",
                    borderColor: "rgba(255,255,255,0.3)",
                  }}
                >
                  View 99%ile Refund Rules &rarr;
                </Link>
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* ── OUR TEST SERIES (#test-series) ── */}
          <section id="test-series" className="section-block">
            <span className="section-tag">Quizrr 2027 Test Series</span>
            <h2 className="section-h2">
              Our <span className="shine-text">Test Series</span>
            </h2>
            <p className="section-desc">
              Every test series runs on Quizrr&apos;s 1:1 NTA TCS iON CBT
              platform. Select any batch below to enroll directly.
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
                  Quizrr Pass 2027 · 13 Engineering Exams
                </span>
                <h3
                  style={{
                    fontSize: "clamp(1.35rem, 2.5vw, 1.85rem)",
                    fontWeight: 800,
                    marginBottom: 8,
                    lineHeight: 1.2,
                  }}
                >
                  One pass for every engineering exam
                </h3>
                <p
                  style={{
                    color: "#D6E9FF",
                    fontSize: "0.94rem",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  Unlock JEE Main, JEE Advanced, BITSAT, UGEE, WBJEE, MHT CET,
                  COMEDK, VITEEE &amp; MET (2,500+ tests). Net fee{" "}
                  <strong>₹13,999</strong> with code{" "}
                  <strong>{COUPON_CODE}</strong> (₹1,000 extra OFF).
                </p>
              </div>
              <div>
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
                  Get Quizrr Pass &rarr;
                </a>
              </div>
            </div>

            {/* 7 Test Series Cards */}
            <div className="mg-series-grid">
              {TEST_SERIES_CARDS.map((card) => (
                <div
                  key={card.title}
                  className={`mg-series-card ${card.featured ? "featured" : ""}`}
                >
                  <div>
                    <div className="ts-tab-top">
                      <span className={`ts-badge ${card.badgeClass}`}>
                        {card.badge}
                      </span>
                      <span
                        style={{
                          fontSize: "0.72rem",
                          color: "var(--muted)",
                          fontFamily: "var(--mono)",
                          fontWeight: 700,
                        }}
                      >
                        {card.meta}
                      </span>
                    </div>
                    <h3
                      style={{
                        fontSize: "1.12rem",
                        fontWeight: 800,
                        marginBottom: 6,
                        color: "var(--ink)",
                      }}
                    >
                      {card.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.86rem",
                        color: "var(--ink-soft)",
                        lineHeight: 1.55,
                        margin: 0,
                      }}
                    >
                      {card.desc}
                    </p>
                  </div>

                  <div>
                    <div className="ts-orig-price">Offer {card.orig}</div>
                    <div className="ts-net-price">
                      {card.price}{" "}
                      <span className="ts-save-pill">{card.save}</span>
                    </div>
                    <a
                      href={card.href}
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

            {/* More Test Series */}
            <div style={{ marginTop: 26 }}>
              <h3
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 800,
                  color: "var(--ink)",
                  marginBottom: 6,
                }}
              >
                More test series on the way (All included in Quizrr Pass)
              </h3>
              <div className="exam-pill-strip">
                {UPCOMING_SERIES.map((item) => (
                  <a
                    key={item}
                    href={REFERRAL_LINKS.quizrrPass}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="exam-pill-link"
                  >
                    {item} &rarr;
                  </a>
                ))}
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* ── OUR COURSES (#courses) ── */}
          <section id="courses" className="section-block">
            <span className="section-tag">Structured Revision Batches</span>
            <h2 className="section-h2">
              Our <span className="shine-text">Courses</span>
            </h2>
            <p className="section-desc">
              Focused crash courses engineered for rapid syllabus revision,
              high-weightage problem drills, and score maximization.
            </p>

            <div className="bento-grid-4" style={{ marginTop: 22 }}>
              {CRASH_COURSES.map((course) => (
                <div key={course.title} className="bento-card">
                  <div className="bento-icon blue">📚</div>
                  <h3 className="bento-title" style={{ margin: 0 }}>
                    {course.title}
                  </h3>
                  <p
                    style={{
                      color: "var(--ink-soft)",
                      fontSize: "0.86rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {course.desc}
                  </p>
                  <a
                    href={course.href}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-link"
                    style={{ marginTop: "auto" }}
                  >
                    Explore Batch &rarr;
                  </a>
                </div>
              ))}
            </div>
          </section>

          <div className="divider" />

          {/* ── FREE BITSAT PRACTICE + PRINTED BOOKS + PYQ PDFS ── */}
          <section id="bitsat-daily" className="section-block">
            <div className="bento-grid">
              <div className="bento-card" id="printed-books">
                <span className="section-tag" style={{ width: "fit-content" }}>
                  Free BITSAT Practice
                </span>
                <h2 className="bento-title" style={{ fontSize: "1.15rem" }}>
                  Free BITSAT Daily Practice
                </h2>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.88rem" }}>
                  <strong>
                    BITSAT 2027 Daily English &amp; Logical Reasoning Practice
                  </strong>{" "}
                  — sharpen speed and non-PCM accuracy alongside full mocks.
                </p>
                <a
                  href={REFERRAL_LINKS.quizrrPass}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-link"
                  style={{ marginTop: "auto" }}
                >
                  Practice with Quizrr Pass &rarr;
                </a>
              </div>

              <div className="bento-card">
                <span className="section-tag" style={{ width: "fit-content" }}>
                  Printed Books
                </span>
                <h2 className="bento-title" style={{ fontSize: "1.15rem" }}>
                  Printed Books &amp; Question Banks
                </h2>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.88rem" }}>
                  <strong>
                    JEE Main Inorganic Chemistry Most Relevant Question Bank
                  </strong>{" "}
                  &amp; high-yield NCERT reaction mechanisms and revision
                  booklets.
                </p>
                <Link
                  href="/quizrr-pass-review-2027"
                  className="inline-link"
                  style={{ marginTop: "auto" }}
                >
                  See Included Revision Kit &rarr;
                </Link>
              </div>

              <div className="bento-card" id="pyq-books">
                <span className="section-tag" style={{ width: "fit-content" }}>
                  Free PYQ Book PDFs
                </span>
                <h2 className="bento-title" style={{ fontSize: "1.15rem" }}>
                  JEE Main Physics, Chemistry &amp; Maths PYQs
                </h2>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.88rem" }}>
                  Chapter-wise JEE Main Physics, Chemistry &amp; Mathematics
                  PYQs plus free official practice via{" "}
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
                <Link
                  href="/jee-main-rank-predictor"
                  className="inline-link"
                  style={{ marginTop: "auto" }}
                >
                  Try Free Rank Predictor &rarr;
                </Link>
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* ── EXPLORE OUR PLATFORMS + YOUTUBE ── */}
          <section id="products" className="section-block">
            <span className="section-tag">Our Learning Ecosystem</span>
            <h2 className="section-h2">
              Explore Our <span className="shine-text">Platforms</span> &amp;
              YouTube Community
            </h2>
            <div className="bento-grid-4" style={{ marginTop: 22 }} id="youtube">
              <div className="bento-card">
                <div className="bento-icon blue">⚡</div>
                <div className="bento-title">Quizrr</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  1:1 NTA TCS iON CBT test engine, 15-page diagnostic analytics,
                  and automated My Mistakes notebook.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon emerald">📱</div>
                <div className="bento-title">MARKS App</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  India&apos;s favorite chapter-wise PYQ practice app with
                  custom test generation and bookmarking.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon amber">🎯</div>
                <div className="bento-title">AYJR Open Mocks</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Are You JEE Ready — nationwide pre-exam open mock series
                  benchmarking lakhs of aspirants before D-day.
                </p>
              </div>
              <div className="bento-card">
                <div className="bento-icon blue">▶️</div>
                <div className="bento-title">YouTube Channels</div>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Join India&apos;s largest community of serious aspirants for
                  marks-vs-percentile data &amp; strategy by Anup Gupta Sir.
                </p>
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* ── FAQS ── */}
          <section id="faq" className="section-block">
            <span className="section-tag">Frequently Asked Questions</span>
            <h2 className="section-h2">
              MathonGo Test Series, Results &amp; Coupons — FAQs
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
