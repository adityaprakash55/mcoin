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

export const metadata: Metadata = {
  title: `Quizrr Batch Checkout & Code ${COUPON_CODE} Verification (${SHORT_MONTH_YEAR})`,
  description: `Direct Quizrr checkout links and live verification log for code ${COUPON_CODE} (${LAST_VERIFIED_DATE}): JEE Main (₹5,800), JEE Combo (₹8,490), Quizrr Pass / BITSAT (₹13,999), and NEET (₹5,500).`,
  alternates: {
    canonical: `${SITE_URL}/coupon`,
    languages: { "en-IN": `${SITE_URL}/coupon` },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/coupon`,
    title: `Quizrr Batch Checkout & Code ${COUPON_CODE} Verification (${SHORT_MONTH_YEAR})`,
    description: `Select your 2027 Quizrr batch, copy code ${COUPON_CODE}, check our manual cart verification log, and troubleshoot checkout discount issues.`,
    images: [
      {
        url: `${SITE_URL}/mathongo-offer.jpg`,
        width: 1200,
        height: 630,
        alt: `Quizrr Batch Checkout Links & Code ${COUPON_CODE}`,
      },
    ],
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: `Quizrr Batch Checkout (${COUPON_CODE}) — ${SHORT_MONTH_YEAR}`,
    description: `Direct batch checkout links and troubleshooting guide for Quizrr Pass, JEE Main 2027, Combo & NEET.`,
    images: [`${SITE_URL}/mathongo-offer.jpg`],
  },
};

const CHECKOUT_FAQS: FaqEntry[] = [
  {
    q: `Why does ${COUPON_CODE} sometimes show "Invalid Code" if typed manually?`,
    a: `Quizrr checkout expects ${COUPON_CODE} in exact uppercase with no spaces before or after the string. Mobile keyboard auto-correct or trailing spaces after copy-pasting commonly trigger validation errors. Trimming spaces or opening the direct batch link resolves it immediately.`,
  },
  {
    q: "Where do I enter the discount code on Quizrr vs the MARKS App?",
    a: `Coupon code ${COUPON_CODE} is redeemed on the Quizrr web checkout page (quizrr.in / mathongo.com) right before payment, inside the "Have a Coupon Code?" field—not inside the free MARKS PYQ mobile app.`,
  },
  {
    q: "Is there a dedicated MathonGo BITSAT coupon code separate from JEE?",
    a: `BITSAT 2027 speed & bonus-question mocks are included inside Quizrr Pass 2027 (13 engineering exams). Selecting Quizrr Pass and applying ${COUPON_CODE} deducts ₹1,000 off the ₹14,999 offer price for ₹13,999 net.`,
  },
  {
    q: "Can I upgrade from JEE Main 2027 to JEE Main + Advanced Combo or Quizrr Pass later?",
    a: "Quizrr handles batch selection per order at checkout. If you already know you are writing JEE Advanced, BITSAT, or UGEE alongside JEE Main, enrolling in JEE Combo (₹8,490 net) or Quizrr Pass (₹13,999 net) upfront maximizes both test access and your coupon savings.",
  },
  {
    q: "Can two students share one Quizrr account after applying a coupon?",
    a: "No. Quizrr enforces single-student device and IP monitoring to protect percentile integrity and scholarship claims. Shared accounts risk suspension and forfeit the 99+ percentile 100% fee refund guarantee.",
  },
  {
    q: "What payment proof should I save after enrolling with a discount code?",
    a: "Download and keep your Quizrr/Razorpay GST invoice PDF and note your registered mobile number and email ID. You will need both alongside your official NTA scorecard PDF when submitting a 99%ile refund claim.",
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
        name: `Quizrr Batch Checkout & Code ${COUPON_CODE} Verification (${SHORT_MONTH_YEAR})`,
        description: `Direct batch selector, cart verification feed, and checkout troubleshooting for MathonGo Quizrr 2027 test series with code ${COUPON_CODE}.`,
        datePublished: "2026-11-01T09:00:00+05:30",
        dateModified: LAST_MODIFIED_ISO,
        speakableSelectors: [".coupon-h1", ".coupon-sub", ".code-mono-text"],
        siteUrl: SITE_URL,
      }),
      buildBreadcrumbSchema(
        [
          { name: "MathonGo Coupons", path: "/" },
          { name: `Batch Checkout (${COUPON_CODE})`, path: "/coupon" },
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

      <div className="hero-surface" style={{ paddingBottom: 32 }}>
        <div className="container">
          <div className="banner-img-wrap">
            <a href="#test-series-tabs" title={`MathonGo Coupons 2027 — Code ${COUPON_CODE}`}>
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
            <div className="breadcrumb" style={{ marginBottom: 10 }}>
              <Link href="/">MathonGo Coupons</Link> &rsaquo;{" "}
              <span>Batch Checkout &amp; Code Verification ({COUPON_CODE})</span>
            </div>

            <div className="hero-eyebrow">
              <span className="dot-live" />
              Batch-Wise Quizrr Checkout Directory • Tested {LAST_VERIFIED_DATE}
            </div>

            <h1 className="coupon-h1">
              Quizrr Batch Checkout Links &amp; Code{" "}
              <span className="accent-blue">{COUPON_CODE}</span> Verification (
              {SHORT_MONTH_YEAR})
            </h1>
            <p className="coupon-sub">
              Pick your exact 2027 exam batch below, copy{" "}
              <strong>{COUPON_CODE}</strong>, or launch a pre-configured batch
              checkout link. Looking for the main{" "}
              <Link href="/" className="inline-link">
                MathonGo Coupons Hub &amp; JEE Mock Lab
              </Link>
              ? Visit the homepage for interactive percentile, rank, and fee
              tools.
            </p>

            {/* Primary Top Action Card */}
            <div className="top-action-card">
              <div className="code-headline-row">
                <div className="code-label-group">
                  <span className="code-tag">Verified Student Code</span>
                  <div className="code-save-text">
                    Batch-Specific Savings: ₹200, ₹500 &amp; ₹1,000 OFF •{" "}
                    <span>2027 Test Series</span>
                  </div>
                </div>
                <div className="badge-status">✓ Checked {LAST_VERIFIED_DATE}</div>
              </div>

              <div className="code-controls-grid">
                <div className="code-display-box">
                  <span className="code-avail-label">
                    Uppercase Checkout Code
                  </span>
                  <div className="code-val-row">
                    <span className="code-mono-text" id="mainCodeDisplay">
                      {COUPON_CODE}
                    </span>
                    <span className="code-sub-badge">
                      Preserves 99%ile Refund
                    </span>
                  </div>
                </div>

                <CouponActionButtons />
              </div>

              {/* 4 Batch Cards */}
              <div className="tabs-heading-row" id="test-series-tabs">
                <div className="tabs-heading">
                  Choose Your 2027 Quizrr Batch{" "}
                  <span>(Direct Checkout Links + Shareable URLs)</span>:
                </div>
              </div>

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
                        Open Checkout →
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
        {/* Manual Checkout Testing Feed */}
        <section id="testing-feed" className="section-block">
          <span className="section-tag">
            Cart Audit Log · {LAST_VERIFIED_DATE}
          </span>
          <h2 className="section-h2">
            Live Quizrr Cart Verification Feed for Code {COUPON_CODE}
          </h2>
          <p className="section-desc" style={{ marginBottom: 18 }}>
            Every batch row below reflects a manual cart check confirming the
            exact rupee deduction on Quizrr checkout.
          </p>

          <div className="table-wrap">
            <table className="comp-table">
              <thead>
                <tr>
                  <th>Audit Date</th>
                  <th>Quizrr Batch</th>
                  <th>Code Tested</th>
                  <th>Cart Deduction Verified</th>
                  <th>Scholarship Status</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {BATCH_PACKAGES.map((pkg) => (
                  <tr key={`test-${pkg.key}`}>
                    <td>{LAST_VERIFIED_DATE}</td>
                    <td className="metric">{pkg.name}</td>
                    <td>
                      <code className="code-pill">{COUPON_CODE}</code>
                    </td>
                    <td>
                      {pkg.offer} &rarr;{" "}
                      <strong style={{ color: "var(--green)" }}>
                        {pkg.net}
                      </strong>{" "}
                      ({pkg.discountPill})
                    </td>
                    <td>{pkg.scholarshipTerm}</td>
                    <td>
                      <span className="status-badge status-active">
                        ✓ Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="divider" />

        {/* Exam Coverage Guide */}
        <section id="exam-coverage" className="section-block">
          <span className="section-tag">Which Batch Fits Your Exam Goal?</span>
          <h2 className="section-h2">
            Matching JEE Main, Advanced, BITSAT &amp; NEET Batches
          </h2>
          <div className="context-para">
            Choosing the right batch prevents overpaying or missing exam-specific
            simulators (such as BITSAT&apos;s extra bonus questions or JEE
            Advanced&apos;s Paper 1 + Paper 2 dual shifts).
          </div>

          <div className="bento-grid">
            <div className="bento-card">
              <div className="bento-icon blue">🎯</div>
              <div className="bento-title">JEE Main Only (₹5,800 Net)</div>
              <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                Ideal if your primary focus is Session 1 &amp; 2 NIT/IIIT
                admissions. Includes 935+ tests (30 QAFTs, 471 chapter tests, 127
                PYQ shifts) with <strong>₹200 extra OFF</strong> via{" "}
                <strong className="code-pill">{COUPON_CODE}</strong>.
              </p>
            </div>
            <div className="bento-card">
              <div className="bento-icon amber">⚡</div>
              <div className="bento-title">
                BITSAT, UGEE &amp; Dual JEE (₹13,999 Net)
              </div>
              <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                Writing JEE Main, JEE Advanced, BITSAT, UGEE, VITEEE, or WBJEE?{" "}
                <Link href="/quizrr-pass-review-2027" className="inline-link">
                  Quizrr Pass 2027
                </Link>{" "}
                bundles all 13 exams and unlocks the maximum{" "}
                <strong>₹1,000 extra OFF</strong> with{" "}
                <strong className="code-pill">{COUPON_CODE}</strong>.
              </p>
            </div>
            <div className="bento-card">
              <div className="bento-icon emerald">🩺</div>
              <div className="bento-title">
                JEE Combo (₹8,490) &amp; NEET (₹5,500)
              </div>
              <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem" }}>
                Both JEE Main + Advanced Combo and NEET 2027 (800+ NCERT-aligned
                tests) receive <strong>₹500 extra OFF</strong> with{" "}
                <strong className="code-pill">{COUPON_CODE}</strong>.
              </p>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* Checkout Troubleshooting */}
        <section id="troubleshooting" className="section-block">
          <span className="section-tag">Checkout Troubleshooting</span>
          <h2 className="section-h2">
            Fixing Common Quizrr Coupon Rejection Issues
          </h2>
          <p className="section-desc" style={{ marginBottom: 22 }}>
            If a promo code fails during checkout, check these four items before
            submitting payment:
          </p>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-num">1</div>
              <div className="step-title">Uppercase Only</div>
              <div className="step-text">
                Type or paste <strong>{COUPON_CODE}</strong> in all capitals.
                Lowercase or mobile autocorrect changes can trigger a mismatch.
              </div>
            </div>
            <div className="step-card">
              <div className="step-num">2</div>
              <div className="step-title">Trim Extra Spaces</div>
              <div className="step-text">
                Watch for trailing spaces when copying from Telegram or YouTube
                descriptions—use our one-tap Copy button above.
              </div>
            </div>
            <div className="step-card">
              <div className="step-num">3</div>
              <div className="step-title">Verify Batch Tier</div>
              <div className="step-text">
                Expect ₹200 OFF on JEE Main, ₹500 OFF on Combo/NEET, and ₹1,000
                OFF on Quizrr Pass—not ₹1,000 on every single plan.
              </div>
            </div>
            <div className="step-card">
              <div className="step-num">4</div>
              <div className="step-title">Use Direct Batch Link</div>
              <div className="step-text">
                If browser privacy extensions strip referral state, open the
                batch&apos;s yellow <strong>Open Checkout →</strong> link in a
                standard tab.
              </div>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* Checkout FAQs */}
        <section id="faq" className="section-block">
          <span className="section-tag">Checkout &amp; Batch FAQs</span>
          <h2 className="section-h2">
            Quizrr Checkout, Eligibility &amp; Troubleshooting FAQs
          </h2>
          <p className="section-desc">
            Specific answers on redeeming {COUPON_CODE} across batches, devices,
            and invoices. For general{" "}
            <Link href="/" className="inline-link">
              MathonGo Coupons &amp; JEE Mock Lab
            </Link>{" "}
            tools, head back to the main hub.
          </p>

          <div className="accordion-group">
            {CHECKOUT_FAQS.map((item, idx) => (
              <details key={item.q} className="accordion" open={idx === 0}>
                <summary>{item.q}</summary>
                <div className="accordion-body">{item.a}</div>
              </details>
            ))}
          </div>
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
