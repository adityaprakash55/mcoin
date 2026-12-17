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
const CDN = "https://cdn.mathongo.com/homepage/assets/img";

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
    title: `MathonGo — JEE Main, JEE Advanced & NEET Test Series`,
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

const CAMPUS_ROW_1 = [
  { name: "IIT Madras", img: `${CDN}/campus/iit-madras.webp` },
  { name: "IIT Bombay", img: `${CDN}/campus/iit-bombay.webp` },
  { name: "IIT Kharagpur", img: `${CDN}/campus/iit-kharagpur.webp` },
  { name: "IIT Guwahati", img: `${CDN}/campus/iit-guwahati.webp` },
  { name: "IIT BHU", img: `${CDN}/campus/iit-bhu-varanasi.webp` },
  { name: "IIT Indore", img: `${CDN}/campus/iit-indore.webp` },
  { name: "IIT Ropar", img: `${CDN}/campus/iit-ropar.webp` },
  { name: "IIT Jodhpur", img: `${CDN}/campus/iit-jodhpur.webp` },
  { name: "NIT Surathkal", img: `${CDN}/campus/nit-karnataka.webp` },
  { name: "NIT Rourkela", img: `${CDN}/campus/nit-rourkela.webp` },
  { name: "BITS Goa", img: `${CDN}/campus/bits-goa.webp` },
];

const CAMPUS_ROW_2 = [
  { name: "IIT Delhi", img: `${CDN}/campus/iit-delhi.webp` },
  { name: "IIT Kanpur", img: `${CDN}/campus/iit-kanpur.webp` },
  { name: "IIT Roorkee", img: `${CDN}/campus/iit-roorkee.webp` },
  { name: "IIT Hyderabad", img: `${CDN}/campus/iit-hyderabad.webp` },
  { name: "IIT Dhanbad", img: `${CDN}/campus/iit-ism-dhanbad.webp` },
  { name: "IIT Gandhinagar", img: `${CDN}/campus/iit-gandhinagar.webp` },
  { name: "NIT Trichy", img: `${CDN}/campus/nit-tiruchirappalli.webp` },
  { name: "NIT Warangal", img: `${CDN}/campus/nit-warangal.webp` },
  { name: "NIT Calicut", img: `${CDN}/campus/nit-calicut.webp` },
  { name: "BITS Pilani", img: `${CDN}/campus/bits-pilani.webp` },
  { name: "BITS Hyderabad", img: `${CDN}/campus/bits-hyderabad.webp` },
];

const FELICITATED_TOPPERS = [
  { name: "Shreyas Mishra", tag: "100 %ile JEE Main", img: `${CDN}/toppers/shreyas.webp` },
  { name: "Vivan Sharma", tag: "Top 99.9+ %iler", img: `${CDN}/toppers/vivan.webp` },
  { name: "Shreyansh Dixit", tag: "99.97 %ile", img: `${CDN}/toppers/shreyansh.webp` },
  { name: "Rohan Rao", tag: "Top 99.9+ %iler", img: `${CDN}/toppers/rohan.webp` },
  { name: "Shivansh Sinha", tag: "99.91 %ile", img: `${CDN}/toppers/shivansh.webp` },
  { name: "Pulkit Jain", tag: "Top 99.9+ %iler", img: `${CDN}/toppers/pulkit.webp` },
  { name: "Saksham Bidani", tag: "Top 99.9+ %iler", img: `${CDN}/toppers/saksham.webp` },
  { name: "Shivang Gupta", tag: "99.91 %ile", img: `${CDN}/toppers/shivang.webp` },
  { name: "Aarav Gautam", tag: "Top 99.9+ %iler", img: `${CDN}/toppers/aarav.webp` },
  { name: "Aaditya Agarwal", tag: "Top 99.9+ %iler", img: `${CDN}/toppers/aaditya.webp` },
];

const PERCENTILERS_WALL = [
  { name: "Shreyas", pct: "100.00 %ile", img: `${CDN}/percentilers/01-shreyas.webp` },
  { name: "Kuntal", pct: "99.99 %ile", img: `${CDN}/percentilers/02-kuntal.webp` },
  { name: "Snehal", pct: "99.99 %ile", img: `${CDN}/percentilers/03-snehal.webp` },
  { name: "Sidharth", pct: "99.99 %ile", img: `${CDN}/percentilers/04-sidharth.webp` },
  { name: "Arjun", pct: "99.99 %ile", img: `${CDN}/percentilers/05-arjun.webp` },
  { name: "Kavya", pct: "99.98 %ile", img: `${CDN}/percentilers/06-kavya.webp` },
  { name: "Abigail", pct: "99.98 %ile", img: `${CDN}/percentilers/07-abigail.webp` },
  { name: "Samar", pct: "99.98 %ile", img: `${CDN}/percentilers/08-samar.webp` },
  { name: "Anish", pct: "99.98 %ile", img: `${CDN}/percentilers/09-anish.webp` },
  { name: "Shreyansh", pct: "99.97 %ile", img: `${CDN}/percentilers/10-shreyansh.webp` },
  { name: "Arnav", pct: "99.97 %ile", img: `${CDN}/percentilers/11-arnav.webp` },
  { name: "Suryansh", pct: "99.97 %ile", img: `${CDN}/percentilers/12-suryansh.webp` },
  { name: "Prakhar", pct: "99.97 %ile", img: `${CDN}/percentilers/13-prakhar.webp` },
  { name: "Aditya", pct: "99.97 %ile", img: `${CDN}/percentilers/14-aditya.webp` },
  { name: "Abhishikta", pct: "99.96 %ile", img: `${CDN}/percentilers/15-abhishikta.webp` },
  { name: "Aryan", pct: "99.96 %ile", img: `${CDN}/percentilers/16-aryan.webp` },
  { name: "Tushar", pct: "99.96 %ile", img: `${CDN}/percentilers/17-tushar.webp` },
  { name: "Madhav", pct: "99.96 %ile", img: `${CDN}/percentilers/18-madhav.webp` },
  { name: "Gaurav", pct: "99.96 %ile", img: `${CDN}/percentilers/19-gaurav.webp` },
  { name: "Harshita", pct: "99.95 %ile", img: `${CDN}/percentilers/20-harshita.webp` },
];

const TEST_SERIES_CARDS = [
  {
    badge: "Most Popular",
    badgeClass: "badge-pop",
    title: "JEE Main 2027",
    meta: "935+ Tests · 30 Full QFTs",
    icon: `${CDN}/exams/jee_main.webp`,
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
    icon: `${CDN}/exams/jee_advanced.webp`,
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
    icon: `${CDN}/exams/jee_advanced.webp`,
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
    icon: `${CDN}/exams/neet.webp`,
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
    icon: `${CDN}/exams/bitsat.webp`,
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
    icon: `${CDN}/exams/mht_cet.webp`,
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
    icon: `${CDN}/exams/jee_main.webp`,
    desc: "Structured 2-year chapter-wise and full-syllabus practice built on Quizrr's diagnostic engine.",
    price: "₹8,490",
    orig: "₹8,990",
    save: "₹500 OFF",
    href: REFERRAL_LINKS.jeeCombo,
  },
];

const UPCOMING_SERIES = [
  { name: "UGEE 2027 Test Series", icon: `${CDN}/exams/ugee.webp` },
  { name: "WBJEE 2027 Test Series", icon: `${CDN}/exams/wbjee.webp` },
  { name: "IAT & NEST 2027 Test Series", icon: `${CDN}/exams/iat.webp` },
  { name: "COMEDK & KCET 2027 Test Series", icon: `${CDN}/exams/comedk.webp` },
  { name: "VITEEE, MET & SRMJEEE 2027", icon: `${CDN}/exams/viteee.webp` },
];

const CRASH_COURSES = [
  {
    title: "JEE Main 2027 Crash Course",
    icon: `${CDN}/exams/jee_main.webp`,
    desc: "High-yield revision lectures, structured daily DPPs, and speed-problem solving workshops.",
    href: REFERRAL_LINKS.jeeMain,
  },
  {
    title: "MHT CET 2027 Crash Course",
    icon: `${CDN}/exams/mht_cet.webp`,
    desc: "Focused state-board + CET speed drills covering high-weightage PCM chapters.",
    href: REFERRAL_LINKS.quizrrPass,
  },
  {
    title: "JEE Advanced 2027 Crash Course",
    icon: `${CDN}/exams/jee_advanced.webp`,
    desc: "Deep conceptual problem-solving modules designed for Paper 1 & Paper 2 mastery.",
    href: REFERRAL_LINKS.jeeCombo,
  },
  {
    title: "BITSAT 2027 Crash Course",
    icon: `${CDN}/exams/bitsat.webp`,
    desc: "Rapid revision plus English Proficiency & Logical Reasoning drills for BITS Pilani.",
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
        {/* ── HERO SECTION (1:1 MathonGo.com Visual Split) ── */}
        <section className="hero-surface" id="hero">
          <div className="container">
            <div className="mg-hero-split animate-fade-up">
              <div>
                <div className="hero-eyebrow">
                  <span className="dot-live" />
                  Quizrr 2027 &bull; MARKS App &bull; AYJR Open Mocks
                </div>

                <h1 className="mg-hero-title">
                  India&apos;s <span className="shine-text">Most Trusted</span>{" "}
                  Platform for JEE &amp; NEET
                </h1>

                <p className="mg-hero-sub" style={{ marginLeft: 0 }}>
                  From <strong>2,868+ 99 Percentilers</strong> in JEE Main to
                  top rankers in JEE Advanced, BITSAT &amp; NEET — train on
                  India&apos;s most accurate 1:1 NTA CBT interface with 15-page
                  deep analytics.
                </p>

                <div
                  className="mg-hero-cta-row"
                  style={{ justifyContent: "flex-start" }}
                >
                  <a href="#test-series" className="mg-btn-primary">
                    Explore Test Series &rarr;
                  </a>
                  <Link href="/coupon" className="mg-btn-secondary">
                    MathonGo Coupons ({COUPON_CODE})
                  </Link>
                </div>

                <div className="hero-stats" style={{ paddingTop: 4 }}>
                  <div className="hero-stat">
                    <span className="hero-stat-num">2,868+</span>
                    <span className="hero-stat-label">99 Percentilers</span>
                  </div>
                  <div className="hero-stat">
                    <span className="hero-stat-num">935+</span>
                    <span className="hero-stat-label">JEE Main Tests</span>
                  </div>
                  <div className="hero-stat">
                    <span className="hero-stat-num">100%</span>
                    <span className="hero-stat-label">99%ile Refund</span>
                  </div>
                </div>
              </div>

              <div className="mg-hero-visual">
                <img
                  src={`${CDN}/photos/shreyas-mishra-100-percentile.webp`}
                  alt="Shreyas Mishra receiving his JEE Main 2026 achievement award from Anup sir"
                  className="mg-hero-photo"
                  width={536}
                  height={446}
                  fetchPriority="high"
                />
                <img
                  src={`${CDN}/photos/shreyas-mishra-100-percentile-tag.svg`}
                  alt="Shreyas Mishra — 100 percentile in JEE Main 2026"
                  className="mg-hero-tag"
                  width={225}
                  height={149}
                />
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          {/* ── CAMPUS MARQUEE: CHOICE OF TOPPERS (#campus) ── */}
          <section id="campus" className="section-block">
            <span className="section-tag">Toppers Across Premier Campuses</span>
            <h2 className="section-h2">
              MathonGo is the{" "}
              <span className="shine-text">Choice of Toppers</span>
            </h2>
            <p className="section-desc">
              Students from MathonGo&apos;s Quizrr test series reach India&apos;s
              premier IITs, NITs, IIITs, and BITS campuses every year.
            </p>

            <div className="mg-marquee-wrap">
              <div className="mg-marquee-track">
                {[...CAMPUS_ROW_1, ...CAMPUS_ROW_1].map((c, idx) => (
                  <div key={`r1-${idx}`} className="mg-campus-item">
                    <img
                      src={c.img}
                      alt={`${c.name} logo`}
                      width={62}
                      height={62}
                      loading="lazy"
                    />
                    <span className="mg-campus-name">{c.name}</span>
                  </div>
                ))}
              </div>
              <div className="mg-marquee-track reverse">
                {[...CAMPUS_ROW_2, ...CAMPUS_ROW_2].map((c, idx) => (
                  <div key={`r2-${idx}`} className="mg-campus-item">
                    <img
                      src={c.img}
                      alt={`${c.name} logo`}
                      width={62}
                      height={62}
                      loading="lazy"
                    />
                    <span className="mg-campus-name">{c.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* ── PROOF / RESULTS WITH FACES (#results) ── */}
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
                  fontSize: "clamp(1.65rem, 3.2vw, 2.5rem)",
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
                  margin: "0 auto",
                  fontSize: "0.96rem",
                  lineHeight: 1.6,
                }}
              >
                Real students, real felicitation ceremonies, and real 100% net
                fee refunds for 99+ percentile scorers.
              </p>

              <img
                src={`${CDN}/photos/result-celebration.webp`}
                alt="MathonGo students and mentors celebrating the JEE 2026 results"
                className="mg-celebration-img"
                width={920}
                height={420}
                loading="lazy"
              />
            </div>

            {/* Felicitated Toppers with Faces */}
            <h3
              style={{
                fontSize: "1.25rem",
                fontWeight: 800,
                marginTop: 32,
                color: "var(--ink)",
              }}
            >
              JEE 2026 Felicitation &amp; Top Scorers
            </h3>
            <div className="mg-toppers-strip">
              {FELICITATED_TOPPERS.map((t) => (
                <div key={t.name} className="mg-topper-card">
                  <img
                    src={t.img}
                    alt={`${t.name} receiving his MathonGo JEE 2026 felicitation`}
                    loading="lazy"
                  />
                  <div className="mg-topper-info">
                    <div className="mg-topper-name">{t.name}</div>
                    <div className="mg-topper-sub">{t.tag}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* 99.9+ Percentilers Wall of Faces */}
            <h3
              style={{
                fontSize: "1.25rem",
                fontWeight: 800,
                marginTop: 34,
                color: "var(--ink)",
              }}
            >
              99.9+ Percentilers Wall of Achievers
            </h3>
            <div className="mg-face-wall">
              {PERCENTILERS_WALL.map((p) => (
                <div key={p.img} className="mg-face-tile">
                  <img
                    src={p.img}
                    alt={`${p.name}, ${p.pct} in JEE Main 2026 — MathonGo student`}
                    loading="lazy"
                  />
                  <div className="mg-face-name">{p.name}</div>
                  <div className="mg-face-pct">{p.pct}</div>
                </div>
              ))}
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

            {/* Quizrr Pass Spotlight with official card image */}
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
                    margin: "0 0 16px",
                  }}
                >
                  Unlock JEE Main, JEE Advanced, BITSAT, UGEE, WBJEE, MHT CET,
                  COMEDK, VITEEE &amp; MET (2,500+ tests). Net fee{" "}
                  <strong>₹13,999</strong> with code{" "}
                  <strong>{COUPON_CODE}</strong> (₹1,000 extra OFF).
                </p>
                <a
                  href={REFERRAL_LINKS.quizrrPass}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="btn-tab-direct"
                  style={{ width: "auto", padding: "12px 22px" }}
                >
                  Get Quizrr Pass (₹13,999) &rarr;
                </a>
              </div>
              <div style={{ textAlign: "center" }}>
                <img
                  src={`${CDN}/photos/quizrr-pass.webp`}
                  alt="Quizrr Engineering Pass card — 13 exams included, valid for the 2027 batch"
                  style={{
                    width: "100%",
                    maxWidth: 340,
                    height: "auto",
                    borderRadius: 14,
                    boxShadow: "0 14px 30px rgba(0,0,0,0.3)",
                  }}
                  loading="lazy"
                />
              </div>
            </div>

            {/* 7 Test Series Cards with Exam Icons */}
            <div className="mg-series-grid">
              {TEST_SERIES_CARDS.map((card) => (
                <div
                  key={card.title}
                  className={`mg-series-card ${card.featured ? "featured" : ""}`}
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
                      <img
                        src={card.icon}
                        alt={`${card.title} logo`}
                        className="mg-exam-icon"
                        width={52}
                        height={52}
                        loading="lazy"
                      />
                      <span className={`ts-badge ${card.badgeClass}`}>
                        {card.badge}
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
                      {card.title}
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
                      {card.meta}
                    </div>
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

            {/* More Test Series with Exam Icons */}
            <div style={{ marginTop: 28 }}>
              <h3
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 800,
                  color: "var(--ink)",
                  marginBottom: 6,
                }}
              >
                More test series on the way (Included in Quizrr Pass)
              </h3>
              <div className="exam-pill-strip">
                {UPCOMING_SERIES.map((item) => (
                  <a
                    key={item.name}
                    href={REFERRAL_LINKS.quizrrPass}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="exam-pill-link"
                  >
                    <img
                      src={item.icon}
                      alt={item.name}
                      width={22}
                      height={22}
                      style={{ borderRadius: 4, objectFit: "contain" }}
                      loading="lazy"
                    />
                    {item.name} &rarr;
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
                  <img
                    src={course.icon}
                    alt={course.title}
                    className="mg-exam-icon"
                    width={48}
                    height={48}
                    loading="lazy"
                  />
                  <h3 className="bento-title" style={{ margin: "6px 0 0" }}>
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

          {/* ── FREE BITSAT DAILY PRACTICE (#bitsat-daily) ── */}
          <section id="bitsat-daily" className="section-block">
            <div className="pass-spotlight-card" style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)" }}>
              <div>
                <span
                  style={{
                    display: "inline-block",
                    background: "var(--green-bright)",
                    color: "#062e1e",
                    fontSize: "0.72rem",
                    fontWeight: 800,
                    padding: "4px 10px",
                    borderRadius: 999,
                    textTransform: "uppercase",
                    marginBottom: 10,
                  }}
                >
                  Free BITSAT Daily Practice
                </span>
                <h2 style={{ fontSize: "clamp(1.35rem, 2.4vw, 1.85rem)", fontWeight: 800, marginBottom: 8 }}>
                  BITSAT 2027 Daily English &amp; Logical Reasoning Practice
                </h2>
                <p style={{ color: "#D6E9FF", fontSize: "0.94rem", lineHeight: 1.6, margin: "0 0 16px" }}>
                  Build effortless speed on non-PCM scoring sections alongside
                  full 130-question BITSAT mock tests inside Quizrr Pass.
                </p>
                <a
                  href={REFERRAL_LINKS.quizrrPass}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="btn-tab-direct"
                  style={{ width: "auto", padding: "11px 20px" }}
                >
                  Unlock BITSAT Practice &rarr;
                </a>
              </div>
              <div style={{ textAlign: "center" }}>
                <img
                  src={`${CDN}/banners/bitsat_daily_desktop_side_image_v2.webp`}
                  alt="BITSAT Daily Challenge: English and Logical Reasoning practice"
                  style={{ width: "100%", maxWidth: 320, height: "auto", borderRadius: 12 }}
                  loading="lazy"
                />
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* ── PRINTED BOOKS & FREE PYQ BOOK PDFS (#printed-books / #pyq-books) ── */}
          <section id="printed-books" className="section-block">
            <span className="section-tag">Books &amp; Free PYQ Question Banks</span>
            <h2 className="section-h2">
              Printed Books &amp; <span className="shine-text">Free PYQ Book PDFs</span>
            </h2>

            <div className="bento-grid-4" style={{ marginTop: 22 }} id="pyq-books">
              <div className="mg-book-card">
                <img
                  src={`${CDN}/question-bank-books/jee_main_inorganic_chemistry_qbank_2027.webp`}
                  alt="MathonGo JEE Main Inorganic Chemistry Most Relevant Question Bank 2027"
                  className="mg-book-cover"
                  loading="lazy"
                />
                <h3 style={{ fontSize: "0.96rem", fontWeight: 800 }}>
                  Inorganic Chemistry Question Bank
                </h3>
                <p style={{ fontSize: "0.82rem", color: "var(--ink-soft)" }}>
                  800 most relevant JEE Main chapter-wise NCERT questions.
                </p>
              </div>

              <div className="mg-book-card">
                <img
                  src={`${CDN}/pyq-books/pyq_book_2019_2025_physics.webp`}
                  alt="MathonGo free JEE Main Physics PYQ book 2019-2025"
                  className="mg-book-cover"
                  loading="lazy"
                />
                <h3 style={{ fontSize: "0.96rem", fontWeight: 800 }}>
                  JEE Main Physics PYQs
                </h3>
                <p style={{ fontSize: "0.82rem", color: "var(--ink-soft)" }}>
                  2019–2025 chapter-wise shift PYQs with detailed solutions.
                </p>
              </div>

              <div className="mg-book-card">
                <img
                  src={`${CDN}/pyq-books/pyq_book_2019_2025_chemistry.webp`}
                  alt="MathonGo free JEE Main Chemistry PYQ book 2019-2025"
                  className="mg-book-cover"
                  loading="lazy"
                />
                <h3 style={{ fontSize: "0.96rem", fontWeight: 800 }}>
                  JEE Main Chemistry PYQs
                </h3>
                <p style={{ fontSize: "0.82rem", color: "var(--ink-soft)" }}>
                  Complete Physical, Organic &amp; Inorganic NCERT PYQ bank.
                </p>
              </div>

              <div className="mg-book-card">
                <img
                  src={`${CDN}/pyq-books/pyq_book_2019_2025_mathematics.webp`}
                  alt="MathonGo free JEE Main Mathematics PYQ book 2019-2025"
                  className="mg-book-cover"
                  loading="lazy"
                />
                <h3 style={{ fontSize: "0.96rem", fontWeight: 800 }}>
                  JEE Main Mathematics PYQs
                </h3>
                <p style={{ fontSize: "0.82rem", color: "var(--ink-soft)" }}>
                  High-weightage Calculus, Algebra &amp; Coordinate PYQ collection.
                </p>
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* ── EXPLORE OUR PLATFORMS (#products) ── */}
          <section id="products" className="section-block">
            <span className="section-tag">MathonGo Product Suite</span>
            <h2 className="section-h2">
              Explore Our <span className="shine-text">Platforms</span>
            </h2>
            <div className="bento-grid-4" style={{ marginTop: 22 }}>
              <div className="bento-card" style={{ alignItems: "flex-start" }}>
                <img
                  src={`${CDN}/brand/products/logo-quizrr.svg`}
                  alt="Quizrr"
                  height={34}
                  style={{ height: 34, width: "auto", marginBottom: 8 }}
                  loading="lazy"
                />
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  India&apos;s most realistic 1:1 NTA TCS iON CBT test platform
                  with 15-page post-test analytics &amp; My Mistakes notebook.
                </p>
                <a
                  href={REFERRAL_LINKS.jeeMain}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-link"
                  style={{ marginTop: "auto" }}
                >
                  Open Quizrr &rarr;
                </a>
              </div>
              <div className="bento-card" style={{ alignItems: "flex-start" }}>
                <img
                  src={`${CDN}/brand/products/logo-marks-jee.svg`}
                  alt="MARKS JEE"
                  height={34}
                  style={{ height: 34, width: "auto", marginBottom: 8 }}
                  loading="lazy"
                />
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Free chapter-wise JEE Main &amp; Advanced PYQ practice app
                  with custom test builder and formula revision.
                </p>
              </div>
              <div className="bento-card" style={{ alignItems: "flex-start" }}>
                <img
                  src={`${CDN}/brand/products/logo-marks-neet.svg`}
                  alt="MARKS NEET"
                  height={34}
                  style={{ height: 34, width: "auto", marginBottom: 8 }}
                  loading="lazy"
                />
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Dedicated NCERT line-by-line &amp; NEET PYQ practice engine
                  for medical aspirants.
                </p>
              </div>
              <div className="bento-card" style={{ alignItems: "flex-start" }}>
                <img
                  src={`${CDN}/brand/products/logo-marks-upsc.svg`}
                  alt="MARKS UPSC"
                  height={34}
                  style={{ height: 34, width: "auto", marginBottom: 8 }}
                  loading="lazy"
                />
                <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                  Structured previous-year question practice for Civil
                  Services aspirants.
                </p>
              </div>
            </div>
          </section>

          <div className="divider" />

          {/* ── OUR YOUTUBE CHANNELS (#youtube) ── */}
          <section id="youtube" className="section-block">
            <span className="section-tag">India&apos;s Largest Aspirant Community</span>
            <h2 className="section-h2">
              Our <span className="shine-text">YouTube</span> Channels
            </h2>
            <div className="mg-yt-hero">
              <div>
                <h3
                  style={{
                    fontSize: "clamp(1.25rem, 2.2vw, 1.65rem)",
                    fontWeight: 800,
                    marginBottom: 10,
                    color: "var(--ink)",
                  }}
                >
                  Join India&apos;s Largest Community of Serious Aspirants
                </h3>
                <p
                  style={{
                    color: "var(--ink-soft)",
                    fontSize: "0.94rem",
                    lineHeight: 1.65,
                    marginBottom: 18,
                  }}
                >
                  Led by <strong>Anup Gupta Sir</strong>, MathonGo&apos;s
                  YouTube channels bring data-backed paper analyses,
                  marks-vs-percentile insights, and chapter-weightage strategies
                  to millions of students.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
                  <img
                    src={`${CDN}/brand/products/logo-jeeongo.svg`}
                    alt="JEEonGo by MathonGo"
                    height={30}
                    style={{ height: 30, width: "auto" }}
                    loading="lazy"
                  />
                  <img
                    src={`${CDN}/brand/products/logo-neetongo.svg`}
                    alt="NEETonGo"
                    height={30}
                    style={{ height: 30, width: "auto" }}
                    loading="lazy"
                  />
                  <img
                    src={`${CDN}/brand/products/logo-upscongo.svg`}
                    alt="UPSConGo"
                    height={30}
                    style={{ height: 30, width: "auto" }}
                    loading="lazy"
                  />
                </div>
              </div>
              <div style={{ textAlign: "center" }}>
                <img
                  src={`${CDN}/photos/anup-gupta-sir.webp`}
                  alt="Anup Gupta sir, founder of MathonGo"
                  style={{
                    width: "100%",
                    maxWidth: 320,
                    height: "auto",
                    borderRadius: 16,
                    boxShadow: "var(--shadow-lg)",
                  }}
                  loading="lazy"
                />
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
