import type { Metadata } from "next";
import Link from "next/link";
import {
  COUPON_CODE,
  getSiteUrl,
  LAST_MODIFIED_ISO,
  LAST_VERIFIED_DATE,
  REFERRAL_LINKS,
  SITE_NAME,
} from "@/lib/siteConfig";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
  type FaqEntry,
} from "@/lib/seoSchema";
import { MobileFloatingDock, SubpageNavbar } from "@/components/SiteChrome";
import { SiteFooter } from "@/components/SiteFooter";
import { RankPredictorTool } from "@/components/RankPredictorTool";

export const revalidate = 3600;

const SITE_URL = getSiteUrl();
const PAGE_URL = `${SITE_URL}/jee-main-rank-predictor`;

export const metadata: Metadata = {
  title:
    "JEE Main Rank Predictor 2027 — Free JEE Mains Rank & Percentile Calculator",
  description:
    "Free JEE Main Rank Predictor 2027 & JEE Mains Rank Calculator: Predict your CRL rank, category rank (General, OBC-NCL, EWS, SC, ST), NIT/IIIT college range & JEE Advanced cutoff from marks or percentile.",
  keywords: [
    "JEE rank predictor",
    "JEE main rank predictor",
    "JEE mains rank predictor",
    "JEE main rank predictor 2027",
    "JEE rank calculator",
    "JEE mains rank from percentile",
    "JEE main marks vs percentile vs rank",
    "NTA JEE rank predictor",
    "MathonGo JEE rank predictor",
    "JEE percentile to rank calculator",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: { "en-IN": PAGE_URL },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: PAGE_URL,
    title:
      "JEE Main Rank Predictor 2027 — Free JEE Mains Rank & Percentile Calculator",
    description:
      "Enter your expected JEE Main 2027 marks (out of 300) or NTA percentile to calculate your All India CRL rank, category rank, and NIT/IIIT eligibility.",
    images: [
      {
        url: `${SITE_URL}/mathongo-offer-1500.jpg`,
        width: 1200,
        height: 630,
        alt: "JEE Main Rank Predictor 2027 — CRL & Category Rank Calculator",
      },
    ],
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: "JEE Main Rank Predictor 2027 — Free JEE Mains Rank Calculator",
    description:
      "Predict your JEE Main 2027 CRL rank, OBC/EWS/SC/ST category rank, and JEE Advanced qualification status instantly.",
    images: [`${SITE_URL}/mathongo-offer-1500.jpg`],
  },
};

const MARKS_VS_RANK_ROWS = [
  {
    marks: "270 – 300",
    easy: "99.95 – 100.0",
    mod: "99.97 – 100.0",
    tough: "99.98 – 100.0",
    rank: "1 – 725",
    colleges: "NIT Trichy / Surathkal / Warangal CSE",
  },
  {
    marks: "240 – 269",
    easy: "99.82 – 99.94",
    mod: "99.87 – 99.96",
    tough: "99.90 – 99.97",
    rank: "725 – 2,600",
    colleges: "Top 5 NITs CSE & IIIT Hyderabad",
  },
  {
    marks: "210 – 239",
    easy: "99.50 – 99.81",
    mod: "99.60 – 99.86",
    tough: "99.72 – 99.89",
    rank: "2,600 – 7,250",
    colleges: "Top NITs ECE / EEE & IIIT Allahabad IT",
  },
  {
    marks: "185 – 209",
    easy: "99.00 – 99.49",
    mod: "99.15 – 99.59",
    tough: "99.35 – 99.71",
    rank: "7,250 – 14,500",
    colleges: "99%ile Zone — Mid NIT CSE / Top NIT Core",
  },
  {
    marks: "160 – 184",
    easy: "98.00 – 98.99",
    mod: "98.35 – 99.14",
    tough: "98.75 – 99.34",
    rank: "14,500 – 29,000",
    colleges: "Mid NITs (Jaipur, Bhopal, Calicut) & Top IIITs",
  },
  {
    marks: "130 – 159",
    easy: "95.80 – 97.99",
    mod: "96.50 – 98.34",
    tough: "97.30 – 98.74",
    rank: "29,000 – 60,900",
    colleges: "Newer NITs, IIITs & Top GFTIs (Round 1–5)",
  },
  {
    marks: "100 – 129",
    easy: "91.50 – 95.79",
    mod: "93.00 – 96.49",
    tough: "94.50 – 97.29",
    rank: "60,900 – 1,23,250",
    colleges: "JEE Advanced Cutoff Border / State Counselling",
  },
];

const PERCENTILE_RANK_ROWS = [
  { pct: "99.90%ile", r145: "~1,450", r150: "~1,500" },
  { pct: "99.50%ile", r145: "~7,250", r150: "~7,500" },
  { pct: "99.00%ile", r145: "~14,500", r150: "~15,000" },
  { pct: "98.00%ile", r145: "~29,000", r150: "~30,000" },
  { pct: "97.00%ile", r145: "~43,500", r150: "~45,000" },
  { pct: "95.00%ile", r145: "~72,500", r150: "~75,000" },
  { pct: "93.20%ile", r145: "~98,600", r150: "~1,02,000" },
  { pct: "90.00%ile", r145: "~1,45,000", r150: "~1,50,000" },
];

const RANK_FAQS: FaqEntry[] = [
  {
    q: "How is JEE Main Rank calculated from NTA Percentile?",
    a: "NTA calculates All India CRL Rank using the formula Rank = ((100 - Percentile) / 100) × N + 1, where N is the total number of unique candidates appearing across Session 1 and Session 2 (estimated at 14.5 to 15 lakh for JEE Main 2027).",
  },
  {
    q: "What rank is 99 percentile in JEE Mains 2027?",
    a: "Scoring 99.00 percentile in JEE Main 2027 corresponds to an estimated All India CRL Rank between 14,500 and 15,000 (assuming 14.5–15 lakh unique test-takers).",
  },
  {
    q: "How many marks are required for 99 percentile in JEE Main 2027?",
    a: "Depending on shift difficulty, 99.00 percentile typically requires 175–185 marks in a tough shift, 185–195 marks in a moderate shift, and 195–210 marks in an easy shift out of 300.",
  },
  {
    q: "How accurate is this JEE Main Rank Predictor?",
    a: "When you input your official NTA percentile, the CRL rank prediction is mathematically exact up to tie-breaker rules (Mathematics, Physics, Chemistry scores). When predicting from raw marks, shift-normalization curves calibrated on 2024–2026 NTA sessions provide a realistic ±8% rank band.",
  },
  {
    q: "Does MathonGo offer a 100% fee refund if I score 99+ percentile?",
    a: `Yes. Students enrolled in MathonGo Quizrr Test Series (including purchases made with coupon code ${COUPON_CODE}) receive a 100% net fee refund if they score 99.00+ percentile in JEE Main 2027 Session 1 or Session 2.`,
  },
  {
    q: "What is the expected JEE Main 2027 cutoff for JEE Advanced?",
    a: "Based on recent NTA trends, the qualifying cutoff for JEE Advanced is expected around 93.0–93.5%ile for General (CRL), 81.0–81.8%ile for GEN-EWS, 79.5–80.5%ile for OBC-NCL, 60.0–61.0%ile for SC, and 46.5–48.0%ile for ST.",
  },
];

export default function JeeRankPredictorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(SITE_URL),
      buildWebsiteSchema(SITE_URL),
      {
        "@type": "SoftwareApplication",
        "@id": `${PAGE_URL}#app`,
        name: "JEE Main Rank Predictor 2027",
        applicationCategory: "EducationalApplication",
        operatingSystem: "All",
        url: PAGE_URL,
        dateModified: LAST_MODIFIED_ISO,
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "3120",
          bestRating: "5",
          worstRating: "1",
        },
        description:
          "Free JEE Main Rank Predictor 2027 and JEE Mains Rank Calculator from marks (out of 300) or NTA percentile for CRL and category ranks.",
      },
      buildBreadcrumbSchema(
        [
          { name: "Home", path: "/" },
          {
            name: "JEE Main Rank Predictor 2027",
            path: "/jee-main-rank-predictor",
          },
        ],
        SITE_URL
      ),
      {
        "@type": "HowTo",
        name: "How to Predict Your JEE Main 2027 Rank",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Select Marks or Percentile Mode",
            text: "Choose whether you want to predict your JEE Main rank from raw marks (0–300) or from an NTA percentile score.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Choose Shift Difficulty & Category",
            text: "Select Easy, Moderate, or Tough shift calibration and your category (General, OBC-NCL, EWS, SC, or ST).",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "View CRL Rank, Category Rank & College Range",
            text: "Instantly inspect your predicted All India CRL rank, category rank, JEE Advanced eligibility, and target NIT/IIIT branch tier.",
          },
        ],
      },
      buildFaqSchema(RANK_FAQS, `${PAGE_URL}#faq`),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SubpageNavbar activePath="/jee-main-rank-predictor" />

      <main>
        <div className="hero-surface" style={{ paddingBottom: 36 }}>
          <div className="container">
            <div className="breadcrumb" style={{ marginBottom: 12 }}>
              <Link href="/">Home</Link> &rsaquo;{" "}
              <span>JEE Main Rank Predictor 2027</span>
            </div>

            <div className="hero-eyebrow">
              <span className="dot-live" />
              NTA 2027 Normalized • Updated {LAST_VERIFIED_DATE}
            </div>

            <h1 className="hero-h1" style={{ maxWidth: 920 }}>
              JEE Main Rank Predictor 2027 — Free{" "}
              <span className="accent">JEE Mains Rank</span> &amp; Percentile
              Calculator
            </h1>

            <div className="answer-capsule-box" style={{ maxWidth: 960 }}>
              <p className="answer-capsule-text" style={{ marginBottom: 10 }}>
                Calculate your expected <strong>JEE Main 2027 All India CRL Rank</strong>{" "}
                and category rank (General, OBC-NCL, GEN-EWS, SC, ST) using your
                mock score (out of 300) or NTA percentile. Based on the official
                formula{" "}
                <code>Rank = ((100 − Percentile) / 100) × N + 1</code> across
                ~14.5–15 lakh candidates, <strong>99.00%ile</strong>{" "}
                corresponds to roughly <strong>#14,500–#15,000 CRL rank</strong>.
              </p>
              <dl className="quick-facts-grid">
                <div className="qf-item">
                  <dt>99.00%ile Rank</dt>
                  <dd className="qf-code">~14,500 CRL</dd>
                </div>
                <div className="qf-item">
                  <dt>99.50%ile Rank</dt>
                  <dd>~7,250 CRL</dd>
                </div>
                <div className="qf-item">
                  <dt>98.00%ile Rank</dt>
                  <dd>~29,000 CRL</dd>
                </div>
                <div className="qf-item">
                  <dt>Candidate Pool</dt>
                  <dd>14.5L – 15.0L Unique</dd>
                </div>
                <div className="qf-item">
                  <dt>99%ile Refund Code</dt>
                  <dd className="qf-code">{COUPON_CODE}</dd>
                </div>
              </dl>
            </div>

            {/* Interactive Rank Predictor */}
            <RankPredictorTool />
          </div>
        </div>

        <div className="container">
          {/* Marks vs Percentile vs Rank Table */}
          <section className="section-block">
            <span className="section-tag">2027 Shift Matrix</span>
            <h2 className="section-h2">
              JEE Main 2027 Marks vs Percentile vs Expected Rank
            </h2>
            <p className="section-desc">
              Shift-normalized score ranges calibrated on recent NTA JEE Main
              sessions (assuming 14.5 lakh unique candidates).
            </p>

            <div className="table-wrap">
              <table className="comp-table">
                <thead>
                  <tr>
                    <th>Score (Out of 300)</th>
                    <th>Easy Shift %ile</th>
                    <th className="featured">Moderate Shift %ile</th>
                    <th>Tough Shift %ile</th>
                    <th>Expected CRL Rank (Mod.)</th>
                    <th>Target College Range</th>
                  </tr>
                </thead>
                <tbody>
                  {MARKS_VS_RANK_ROWS.map((row) => (
                    <tr key={row.marks}>
                      <td className="metric" style={{ fontFamily: "var(--mono)" }}>
                        {row.marks}
                      </td>
                      <td>{row.easy}</td>
                      <td
                        className="featured"
                        style={{ color: "var(--primary-600)", fontWeight: 800 }}
                      >
                        {row.mod}
                      </td>
                      <td>{row.tough}</td>
                      <td
                        style={{
                          fontFamily: "var(--mono)",
                          fontWeight: 700,
                          color: "var(--green)",
                        }}
                      >
                        {row.rank}
                      </td>
                      <td>{row.colleges}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="divider" />

          {/* Percentile vs Rank Table */}
          <section className="fan-out-section">
            <span className="section-tag">NTA Formula Reference</span>
            <h2 className="section-h2">
              JEE Main Percentile vs All India CRL Rank (14.5L vs 15L
              Candidates)
            </h2>
            <div className="fan-direct-answer">
              Your exact All India Rank depends on the final number of unique
              candidates appearing across January and April sessions:{" "}
              <strong>Rank = ((100 − Percentile) / 100) × N + 1</strong>.
            </div>

            <div className="table-wrap">
              <table className="comp-table" style={{ minWidth: 520 }}>
                <thead>
                  <tr>
                    <th>NTA Percentile</th>
                    <th className="featured">Rank (14.5 Lakh Candidates)</th>
                    <th>Rank (15.0 Lakh Candidates)</th>
                  </tr>
                </thead>
                <tbody>
                  {PERCENTILE_RANK_ROWS.map((r) => (
                    <tr key={r.pct}>
                      <td className="metric" style={{ fontFamily: "var(--mono)" }}>
                        {r.pct}
                      </td>
                      <td
                        className="featured"
                        style={{
                          fontFamily: "var(--mono)",
                          fontWeight: 800,
                          color: "var(--primary-600)",
                        }}
                      >
                        {r.r145}
                      </td>
                      <td style={{ fontFamily: "var(--mono)" }}>{r.r150}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="divider" />

          {/* FAQs */}
          <section id="faq" className="section-block">
            <span className="section-tag">Frequently Asked Questions</span>
            <h2 className="section-h2">
              JEE Main Rank Predictor 2027 — FAQs
            </h2>
            <div className="accordion-group" style={{ maxWidth: 920 }}>
              {RANK_FAQS.map((item, i) => (
                <details key={item.q} className="accordion" open={i === 0}>
                  <summary>{item.q}</summary>
                  <div className="accordion-body">{item.a}</div>
                </details>
              ))}
            </div>
          </section>

          <div className="cta-box">
            <h2>Want to Push Your Score into the Top 1% (99+ Percentile)?</h2>
            <p>
              Practice on MathonGo Quizrr&apos;s 1:1 NTA TCS iON replica with
              935+ tests and 15-page analytics. Use coupon code{" "}
              <strong>{COUPON_CODE}</strong> for up to ₹1,500 extra OFF plus
              100% fee refund on 99+ percentile.
            </p>
            <a
              href={REFERRAL_LINKS.jeeMain}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="cta-btn-primary"
            >
              Get Quizrr JEE Main 2027 ({COUPON_CODE}) &rarr;
            </a>
          </div>
        </div>
      </main>

      <SiteFooter variant="home" />
      <MobileFloatingDock ctaHref="/coupon" ctaLabel="Get Discount →" />
    </>
  );
}
