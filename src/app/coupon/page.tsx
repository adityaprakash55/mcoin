import type { Metadata } from "next";
import Link from "next/link";
import {
  BATCH_PACKAGES,
  COUPON_CODE,
  getSiteUrl,
  LAST_MODIFIED_ISO,
  LAST_VERIFIED_DATE,
  SHORT_MONTH_YEAR,
  SITE_NAME,
} from "@/lib/siteConfig";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebPageSchema,
  buildWebsiteSchema,
  type FaqEntry,
} from "@/lib/seoSchema";
import { MobileFloatingDock, SubpageNavbar } from "@/components/SiteChrome";
import { SiteFooter } from "@/components/SiteFooter";
import {
  CopyReferralLinkButton,
  CouponActionButtons,
} from "@/components/CopyCodeBadge";

export const revalidate = 3600;

const SITE_URL = getSiteUrl();

const BATCH_ICON_STYLES: Record<string, { code: string; bg: string; fg: string }> = {
  "jee-main": { code: "JM", bg: "#EBF4FF", fg: "#0065DB" },
  "jee-combo": { code: "JA", bg: "#EEFBF4", fg: "#16A36A" },
  "quizrr-pass": { code: "13X", bg: "#FFF9EB", fg: "#92400E" },
  neet: { code: "NT", bg: "#FFF1F4", fg: "#F3164E" },
};

export const metadata: Metadata = {
  title: `MathonGo Coupon Code ${COUPON_CODE} — Batch Checkout (${SHORT_MONTH_YEAR})`,
  description: `Apply MathonGo coupon code ${COUPON_CODE} (${SHORT_MONTH_YEAR}): ₹1,000 OFF Quizrr Pass (₹13,999), ₹500 OFF JEE Combo & NEET, and ₹200 OFF JEE Main (₹5,800).`,
  alternates: {
    canonical: `${SITE_URL}/coupon`,
    languages: { "en-IN": `${SITE_URL}/coupon` },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/coupon`,
    title: `MathonGo Coupons 2027 (${COUPON_CODE}) — Verified Quizrr Discount Codes`,
    description: `Copy MathonGo coupon ${COUPON_CODE} and open direct Quizrr 2027 batch checkout links for ₹200 to ₹1,000 extra OFF.`,
    images: [
      {
        url: `${SITE_URL}/mathongo-offer.jpg`,
        width: 1200,
        height: 630,
        alt: `MathonGo Coupons 2027 — Code ${COUPON_CODE}`,
      },
    ],
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: `MathonGo Coupons 2027 (${COUPON_CODE})`,
    description: `Save ₹200 to ₹1,000 extra on Quizrr Pass, JEE Main 2027, Combo & NEET.`,
    images: [`${SITE_URL}/mathongo-offer.jpg`],
  },
};

const CHECKOUT_FAQS: FaqEntry[] = [
  {
    q: `How much discount does MathonGo coupon code ${COUPON_CODE} give?`,
    a: `${COUPON_CODE} gives ₹1,000 OFF Quizrr Pass (₹13,999 net), ₹500 OFF JEE Main + Advanced Combo (₹8,490 net) and NEET 2027 (₹5,500 net), and ₹200 OFF JEE Main 2027 (₹5,800 net).`,
  },
  {
    q: `Does ${COUPON_CODE} keep my 99%ile 100% fee refund active?`,
    a: `Yes. Students scoring 99.00+ percentile in JEE Main 2027 Session 1 or Session 2 receive a 100% refund of their net paid amount upon submitting their NTA scorecard.`,
  },
  {
    q: `What if ${COUPON_CODE} shows invalid at Quizrr checkout?`,
    a: `Enter ${COUPON_CODE} in uppercase with no extra spaces, or click the yellow Get Discount button on your batch card above to load Quizrr with the coupon parameter pre-filled.`,
  },
  {
    q: "Does Quizrr Pass cover BITSAT, UGEE, MHT CET, and WBJEE?",
    a: `Yes. Quizrr Pass 2027 includes 13 engineering exams (JEE Main, Advanced, BITSAT, UGEE, WBJEE, VITEEE, MHT CET, COMEDK & MET) with ₹1,000 extra OFF.`,
  },
  {
    q: "Where do I enter the coupon code—MARKS App or Quizrr?",
    a: `Redeem ${COUPON_CODE} on the Quizrr web checkout screen (quizrr.in) inside the "Have a Coupon Code?" box before payment—not inside the free MARKS PYQ app.`,
  },
  {
    q: "Why do legacy codes like MATH10 or QUIZRR500 fail?",
    a: `Older campaign strings from 2024–2026 are deactivated. Use active 2027 code ${COUPON_CODE} or launch your batch directly from the cards above.`,
  },
];

export default function CouponDirectoryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(SITE_URL),
      buildWebsiteSchema(SITE_URL),
      buildWebPageSchema({
        path: "/coupon",
        name: `MathonGo Coupons 2027 (${COUPON_CODE}) — Verified Quizrr Discount Codes`,
        description: `Copy MathonGo coupon ${COUPON_CODE} and claim verified batch discounts on Quizrr 2027 test series.`,
        datePublished: "2026-11-01T09:00:00+05:30",
        dateModified: LAST_MODIFIED_ISO,
        speakableSelectors: [".coupon-h1", ".coupon-sub", ".code-mono-text"],
        siteUrl: SITE_URL,
      }),
      buildBreadcrumbSchema(
        [
          { name: "MathonGo", path: "/" },
          { name: `MathonGo Coupons (${COUPON_CODE})`, path: "/coupon" },
        ],
        SITE_URL
      ),
      buildFaqSchema(CHECKOUT_FAQS, `${SITE_URL}/coupon#faq`),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SubpageNavbar activePath="/coupon" />

      <div className="hero-surface" style={{ paddingBottom: 36 }}>
        <div className="container">
          <div className="banner-img-wrap">
            <a
              href="#test-series-tabs"
              title={`MathonGo Coupons 2027 — Code ${COUPON_CODE}`}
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
                  alt={`MathonGo Coupons 2027 — Verified Quizrr Discount Code ${COUPON_CODE}`}
                  className="promo-banner-img"
                  width={1400}
                  height={468}
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
            </a>
          </div>

          <section className="coupon-top-hero">
            <div className="hero-eyebrow">
              <span className="dot-live" />
              Verified Active {LAST_VERIFIED_DATE}
            </div>

            <h1 className="coupon-h1">
              MathonGo Coupons 2027 (
              <span className="accent-blue">{COUPON_CODE}</span>)
            </h1>
            <p className="coupon-sub">
              Copy verified code <strong>{COUPON_CODE}</strong> or pick your
              Quizrr 2027 batch below for ₹200 to ₹1,000 extra savings—with full
              99%ile refund protection.
            </p>

            {/* Primary Action Card */}
            <div className="top-action-card">
              <div className="code-headline-row">
                <div className="code-label-group">
                  <span className="code-tag">Active Student Code</span>
                  <div className="code-save-text">
                    Up to ₹1,000 Extra OFF &bull;{" "}
                    <span>Quizrr Pass, JEE Main, Combo &amp; NEET</span>
                  </div>
                </div>
                <div className="badge-status">✓ Verified {SHORT_MONTH_YEAR}</div>
              </div>

              <div className="code-controls-grid">
                <div className="code-display-box">
                  <span className="code-avail-label">Coupon Code</span>
                  <div className="code-val-row">
                    <span className="code-mono-text" id="mainCodeDisplay">
                      {COUPON_CODE}
                    </span>
                    <span className="code-sub-badge">
                      99%ile Refund Eligible
                    </span>
                  </div>
                </div>

                <CouponActionButtons />
              </div>

              <div className="tabs-heading-row" id="test-series-tabs">
                <div className="tabs-heading">
                  Select Your 2027 Test Series Batch:
                </div>
              </div>

              <div className="test-series-tabs-grid">
                {BATCH_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.key}
                    id={pkg.key}
                    className={`ts-tab-card ${pkg.featured ? "featured" : ""}`}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginBottom: 10,
                        }}
                      >
                        <span
                          style={{
                            width: 42,
                            height: 42,
                            borderRadius: 10,
                            background: (BATCH_ICON_STYLES[pkg.key] || BATCH_ICON_STYLES["jee-main"]).bg,
                            color: (BATCH_ICON_STYLES[pkg.key] || BATCH_ICON_STYLES["jee-main"]).fg,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: "var(--mono)",
                            fontSize: "0.85rem",
                            fontWeight: 800,
                          }}
                        >
                          {(BATCH_ICON_STYLES[pkg.key] || BATCH_ICON_STYLES["jee-main"]).code}
                        </span>
                        <span className={`ts-badge ${pkg.badgeClass}`}>
                          {pkg.badge}
                        </span>
                      </div>
                      <div className="ts-tab-title">{pkg.shortLabel}</div>
                      <div className="ts-tab-desc">{pkg.testCountLabel}</div>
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
                        rel="nofollow sponsored noopener noreferrer"
                        className="btn-tab-direct"
                      >
                        Get Discount →
                      </a>
                      <CopyReferralLinkButton url={pkg.referralLink} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      <main className="container">
        {/* Quick 4-Step Guide */}
        <section id="how-to-apply" className="section-block">
          <span className="section-tag">30-Second Checkout</span>
          <h2 className="section-h2">How to Apply {COUPON_CODE} on Quizrr</h2>
          <div className="steps-grid" style={{ marginTop: 20 }}>
            <div className="step-card">
              <div className="step-num">1</div>
              <div className="step-title">Copy Code</div>
              <div className="step-text">
                Tap <strong>Copy Coupon ({COUPON_CODE})</strong> above.
              </div>
            </div>
            <div className="step-card">
              <div className="step-num">2</div>
              <div className="step-title">Pick Batch</div>
              <div className="step-text">
                Click <strong>Get Discount →</strong> on your target series.
              </div>
            </div>
            <div className="step-card">
              <div className="step-num">3</div>
              <div className="step-title">Paste at Checkout</div>
              <div className="step-text">
                Enter <strong>{COUPON_CODE}</strong> in uppercase and Apply.
              </div>
            </div>
            <div className="step-card">
              <div className="step-num">4</div>
              <div className="step-title">Save &amp; Enroll</div>
              <div className="step-text">
                Confirm ₹200–₹1,000 OFF and lock 99%ile refund eligibility.
              </div>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* Concise Value & Net Fee Matrix */}
        <section id="value-breakdown" className="section-block">
          <span className="section-tag">2027 Savings Summary</span>
          <h2 className="section-h2">
            Net Fee &amp; Cost-Per-Test Breakdown ({COUPON_CODE})
          </h2>
          <p className="section-desc" style={{ marginBottom: 18 }}>
            Exact rupee savings and scholarship refund eligibility across all
            four Quizrr 2027 packages when applying{" "}
            <strong>{COUPON_CODE}</strong>.
          </p>
          <div className="table-wrap">
            <table className="comp-table">
              <thead>
                <tr>
                  <th>Batch</th>
                  <th>Test Count</th>
                  <th>Offer Fee</th>
                  <th>Code {COUPON_CODE}</th>
                  <th className="featured">Net Payable</th>
                  <th>99%ile Refund</th>
                </tr>
              </thead>
              <tbody>
                {BATCH_PACKAGES.map((pkg) => (
                  <tr key={`val-${pkg.key}`}>
                    <td className="metric">
                      <strong>{pkg.name}</strong>
                    </td>
                    <td>{pkg.testCountLabel}</td>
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
                    <td>{pkg.scholarshipTerm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="divider" />

        {/* Concise FAQs */}
        <section id="faq" className="section-block">
          <span className="section-tag">Quick Answers</span>
          <h2 className="section-h2">MathonGo Coupons — FAQs</h2>
          <div className="accordion-group" style={{ marginTop: 18 }}>
            {CHECKOUT_FAQS.map((item, idx) => (
              <details key={item.q} className="accordion" open={idx === 0}>
                <summary>{item.q}</summary>
                <div className="accordion-body">{item.a}</div>
              </details>
            ))}
          </div>

          <p style={{ marginTop: 22, fontSize: "0.9rem", color: "var(--muted)" }}>
            Explore{" "}
            <Link href="/" className="inline-link">
              MathonGo Test Series &amp; 2,868 Results
            </Link>{" "}
            or try the{" "}
            <Link href="/jee-main-rank-predictor" className="inline-link">
              JEE Main Rank Predictor 2027
            </Link>
            .
          </p>
        </section>
      </main>

      <SiteFooter variant="coupon" />
      <MobileFloatingDock
        ctaHref="#test-series-tabs"
        ctaLabel="Select Batch →"
      />
    </>
  );
}
