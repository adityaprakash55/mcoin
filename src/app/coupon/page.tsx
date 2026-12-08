import type { Metadata } from "next";
import Link from "next/link";
import {
  BATCH_PACKAGES,
  COUPON_CODE,
  getSiteUrl,
  SITE_NAME,
} from "@/lib/siteConfig";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildHowToSchema,
  buildOrganizationSchema,
  buildProductSchema,
  buildWebsiteSchema,
  type FaqEntry,
} from "@/lib/seoSchema";
import { MobileFloatingDock } from "@/components/SiteChrome";
import { SiteFooter } from "@/components/SiteFooter";
import {
  CopyReferralLinkButton,
  CouponActionButtons,
} from "@/components/CopyCodeBadge";

export const dynamic = "force-dynamic";

const SITE_URL = getSiteUrl();

type SearchParamsInput = Promise<{ [key: string]: string | string[] | undefined }>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParamsInput;
}): Promise<Metadata> {
  const sp = await searchParams;
  const hasSearchQuery = Boolean(sp?.q || sp?.search_term_string);

  return {
    title: `MathonGo Coupons & Discount Code 2027 (${COUPON_CODE}) | Up to ₹1,000 OFF`,
    description: `Verified MathonGo coupons & Quizrr discount code ${COUPON_CODE} for 2027 batches. Unlock ₹1,000 OFF Quizrr Pass (₹13,999), ₹500 OFF JEE Combo & NEET, and ₹200 OFF JEE Main (₹5,800).`,
    keywords: [
      "MathonGo coupons",
      "Mathongo discount coupon code 2027",
      "Mathongo Coupon Code",
      "Mathongo Coupon Code 2027",
      "MathonGo Discount Code",
      "Mathongo Test Series Coupon Code",
      "Coupon Code for Mathongo Test Series",
      "MathonGo Referral Code",
      COUPON_CODE,
      "Quizrr coupon code",
      "quizrr pass discount code",
    ],
    alternates: {
      canonical: `${SITE_URL}/coupon`,
      languages: { "en-IN": `${SITE_URL}/coupon` },
    },
    ...(hasSearchQuery
      ? { robots: { index: false, follow: false } }
      : {}),
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: `${SITE_URL}/coupon`,
      title: `MathonGo Coupons & Discount Code 2027 (${COUPON_CODE}) | Up to ₹1,000 OFF`,
      description: `Verified directory for MathonGo Quizrr 2027 test series: discount code ${COUPON_CODE}, tiered savings, and direct shareable checkout links.`,
      images: [
        {
          url: `${SITE_URL}/mathongo-offer.jpg`,
          width: 1200,
          height: 630,
          alt: `MathonGo Coupons & Discount Code ${COUPON_CODE}`,
        },
      ],
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title: `MathonGo Coupons & Discount Code 2027 (${COUPON_CODE})`,
      description: `Verified MathonGo Quizrr referral code ${COUPON_CODE}: tiered savings up to ₹1,000 extra OFF on Quizrr Pass, JEE Main 2027, Combo & NEET.`,
      images: [`${SITE_URL}/mathongo-offer.jpg`],
    },
  };
}

const COUPON_FAQS: FaqEntry[] = [
  {
    q: "1. What is the latest MathonGo Coupon Code for 2026–2027?",
    a: `The MathonGo coupon code to use is ${COUPON_CODE}. Eligible students can get up to ₹1,000 OFF on the MathonGo Quizrr Pass, depending on the applicable offer. Other test series offer ₹500 OFF (JEE Combo / NEET) or ₹200 OFF (JEE Main). Apply the code at checkout to see your final discount.`,
  },
  {
    q: "2. How do I get a ₹1,000 discount on MathonGo Test Series?",
    a: `Simply copy the coupon code ${COUPON_CODE} from this page or use our direct Quizrr Pass referral link. Visit MathonGo/Quizrr, select Quizrr Pass 2027, and enter ${COUPON_CODE} in the coupon code field during checkout to unlock ₹1,000 extra OFF.`,
  },
  {
    q: `3. Does coupon code ${COUPON_CODE} work for MathonGo Quizrr Pass?`,
    a: `Yes, code ${COUPON_CODE} provides ₹1,000 OFF on the Quizrr Pass 2027 (bringing net fee from ₹14,999 to ₹13,999). The discount differs by tier for individual test series batches.`,
  },
  {
    q: `4. Does ${COUPON_CODE} work for JEE Main, JEE Advanced, NEET and BITSAT Test Series?`,
    a: `Yes. ${COUPON_CODE} applies to JEE Main 2027 (net ₹5,800), JEE Main + Advanced Combo (net ₹8,490), Quizrr Pass 2027 covering 13 engineering exams including BITSAT & UGEE (net ₹13,999), and NEET 2027 (net ₹5,500).`,
  },
  {
    q: "5. Can I combine the MathonGo referral code with existing discounts?",
    a: `Yes. ${COUPON_CODE} applies an extra referral deduction on top of Quizrr's standard offer pricing (e.g., deducting ₹200 off the ₹6,000 standard JEE Main offer price).`,
  },
  {
    q: "6. Are there any 100% free MathonGo Test Series coupon codes?",
    a: `No legitimate coupon code makes the full paid Quizrr test series completely free. However, ${COUPON_CODE} gives the maximum official referral discount (up to ₹1,000 OFF) and preserves 100% fee refund eligibility if you score 99.00+ percentile in JEE Main 2027.`,
  },
  {
    q: `7. What should I do if MathonGo coupon code ${COUPON_CODE} does not work?`,
    a: `Make sure you enter ${COUPON_CODE} in capital letters without any extra spaces, or open the direct shareable referral link for your chosen batch above so the referral code applies seamlessly.`,
  },
  {
    q: "8. Is MathonGo Test Series worth it for JEE Main and JEE Advanced preparation?",
    a: "MathonGo offers 935+ tests designed for competitive exam preparation, including chapter-wise tests, 30 Full QAFT mock tests, 1:1 TCS iON replica console, 15-page post-test analytics, and video solutions.",
  },
  {
    q: `9. Does ${COUPON_CODE} work if I search for Mathongo coupons, Mathnogo coupons or Mathango discount codes?`,
    a: `Yes, students searching for variations such as MathonGo coupon code, Mathnogo coupons, Mathango discount, or MathonGo Test Series discount can use ${COUPON_CODE} at checkout across all 4 official batches.`,
  },
  {
    q: `10. How long is MathonGo coupon code ${COUPON_CODE} valid?`,
    a: `${COUPON_CODE} is an active 2026–2027 student referral code with no redemption limit. Click any batch's Get Discount link above to verify live checkout pricing.`,
  },
  {
    q: `11. Does using referral code ${COUPON_CODE} affect my 100% fee refund scholarship?`,
    a: `No. You remain 100% eligible for MathonGo's full fee refund scholarship when using code ${COUPON_CODE}. If you score 99.00+ percentile in JEE Main 2027, you can submit your scorecard within 30 days of results to receive a 100% refund of your net payment.`,
  },
];

export default function CouponDirectoryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(SITE_URL),
      buildWebsiteSchema(SITE_URL),
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/coupon#webpage`,
        url: `${SITE_URL}/coupon`,
        name: `MathonGo Coupons & Discount Code Directory (${COUPON_CODE}) | 2027`,
        description: `Official referral directory and checkout verification for MathonGo Quizrr 2027 test series. Code ${COUPON_CODE} unlocks verified tiered discounts.`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      buildBreadcrumbSchema(
        [
          { name: "Home", path: "/" },
          { name: `MathonGo Coupons (${COUPON_CODE})`, path: "/coupon" },
        ],
        SITE_URL
      ),
      buildProductSchema(
        "/coupon",
        "MathonGo Quizrr Test Series & Pass Checkout Directory",
        SITE_URL
      ),
      buildHowToSchema(SITE_URL),
      buildFaqSchema(COUPON_FAQS, `${SITE_URL}/coupon#faq`),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="hero-surface" style={{ paddingBottom: 32 }}>
        <div className="container">
          <div className="top-nav-row">
            <Link href="/" className="back-link">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
              Back to JEE Mock Lab &amp; Percentile Predictor
            </Link>
            <span className="top-ref-pill">
              ✓ Referral Code: <strong>{COUPON_CODE}</strong> (Verified Active
              on Quizrr)
            </span>
          </div>

          <section className="coupon-top-hero">
            <div className="breadcrumb" style={{ marginBottom: 10 }}>
              <Link href="/">Home</Link> &rsaquo;{" "}
              <span>MathonGo Coupons &amp; Discount Code ({COUPON_CODE})</span>
            </div>

            <div className="hero-eyebrow">
              <span className="dot-live" />
              Tested &amp; Verified Active Today • Official Quizrr Checkout
              (2026–2027)
            </div>

            <h1 className="coupon-h1">
              MathonGo Coupons &amp; Discount Code Directory (
              <span className="accent-blue">{COUPON_CODE}</span>)
            </h1>
            <p className="coupon-sub">
              Direct checkout verification directory for MathonGo Quizrr test
              series and Quizrr Pass. Verified student referral discount code{" "}
              <strong>{COUPON_CODE}</strong> unlocks tiered savings up to ₹1,000
              extra OFF at checkout. Select your exam batch below to open
              official Quizrr checkout via your direct shareable referral link.
            </p>

            {/* Primary Top Action Card */}
            <div className="top-action-card">
              <div className="code-headline-row">
                <div className="code-label-group">
                  <span className="code-tag">Available Referral Discount</span>
                  <div className="code-save-text">
                    Tiered Discounts: ₹200 to ₹1,000 OFF •{" "}
                    <span>Quizrr Pass, JEE Main, Combo &amp; NEET</span>
                  </div>
                </div>
                <div className="badge-status">✓ Tested &amp; Working Today</div>
              </div>

              <div className="code-controls-grid">
                <div className="code-display-box">
                  <span className="code-avail-label">
                    Your Referral Coupon Code
                  </span>
                  <div className="code-val-row">
                    <span className="code-mono-text" id="mainCodeDisplay">
                      {COUPON_CODE}
                    </span>
                    <span className="code-sub-badge">
                      100% Scholarship Refund Eligible
                    </span>
                  </div>
                </div>

                <CouponActionButtons />
              </div>

              {/* 4 Batch Cards */}
              <div className="tabs-heading-row" id="test-series-tabs">
                <div className="tabs-heading">
                  Select Your Target Batch{" "}
                  <span>
                    (Opens Specific Test Series via Direct Shareable Referral
                    Link)
                  </span>
                  :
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
        {/* 4-Step Checkout Guide */}
        <section id="how-to-apply" className="section-block">
          <span className="section-tag">Zero Confusion Checkout</span>
          <h2 className="section-h2">How to Apply MathonGo Coupon Code</h2>
          <p className="section-desc" style={{ marginBottom: 22 }}>
            Follow these 4 simple steps to redeem your student fee waiver on
            mathongo.com or quizrr.in:
          </p>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-num">1</div>
              <div className="step-title">Copy Coupon</div>
              <div className="step-text">
                Click the blue <strong>Copy Coupon</strong> button above to copy{" "}
                <strong>{COUPON_CODE}</strong> to your clipboard.
              </div>
            </div>
            <div className="step-card">
              <div className="step-num">2</div>
              <div className="step-title">Choose Your Batch</div>
              <div className="step-text">
                Click the yellow <strong>Get Discount →</strong> button on any
                batch tab above to open your target test series directly.
              </div>
            </div>
            <div className="step-card">
              <div className="step-num">3</div>
              <div className="step-title">Paste at Checkout</div>
              <div className="step-text">
                In the &ldquo;Have a Coupon Code?&rdquo; box, paste{" "}
                <strong>{COUPON_CODE}</strong> and hit Apply.
              </div>
            </div>
            <div className="step-card">
              <div className="step-num">4</div>
              <div className="step-title">Tiered Discount Deducts</div>
              <div className="step-text">
                Your net checkout drops immediately (up to ₹1,000 OFF). Complete
                enrollment and lock the 99%ile refund guarantee.
              </div>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* Comparison Table */}
        <section id="comparison" className="section-block">
          <span className="section-tag">Objective Benchmark</span>
          <h2 className="section-h2">MathonGo Quizrr vs Allen vs Motion</h2>
          <p className="section-desc">
            Why 54,000+ serious JEE Main aspirants choose MathonGo Quizrr for
            CBT preparation.
          </p>

          <div className="table-wrap">
            <table className="comp-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th className="featured">
                    Quizrr (MathonGo) with {COUPON_CODE}
                  </th>
                  <th>Allen Digital</th>
                  <th>Motion Test Series</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="metric">Total Tests Included</td>
                  <td
                    className="featured"
                    style={{ color: "var(--green)", fontWeight: 700 }}
                  >
                    935+ (Full QAFTs + PYQ Mocks + Chapter Tests)
                  </td>
                  <td>25–30 Tests</td>
                  <td>20–25 Tests</td>
                </tr>
                <tr>
                  <td className="metric">CBT Exam Interface</td>
                  <td
                    className="featured"
                    style={{ color: "var(--green)", fontWeight: 700 }}
                  >
                    ✓ 1:1 Exact TCS iON Exam Console
                  </td>
                  <td>Proprietary Web UI</td>
                  <td>Standard Portal</td>
                </tr>
                <tr>
                  <td className="metric">Standard Price</td>
                  <td className="featured">₹6,000</td>
                  <td>₹9,000 – ₹12,000</td>
                  <td>₹6,000 – ₹8,500</td>
                </tr>
                <tr>
                  <td className="metric">Price with Code {COUPON_CODE}</td>
                  <td
                    className="featured"
                    style={{
                      color: "var(--green)",
                      fontSize: "1rem",
                      fontWeight: 800,
                    }}
                  >
                    ₹5,800 Net (₹200 OFF) • Pass ₹13,999 (₹1,000 OFF)
                  </td>
                  <td>
                    <span className="badge-no">No peer code</span>
                  </td>
                  <td>
                    <span className="badge-no">No peer code</span>
                  </td>
                </tr>
                <tr>
                  <td className="metric">100% Fee Refund on 99%ile</td>
                  <td
                    className="featured"
                    style={{ color: "var(--green)", fontWeight: 700 }}
                  >
                    ✓ Yes (Full fee refunded)
                  </td>
                  <td>✗ Not offered</td>
                  <td>✗ Not offered</td>
                </tr>
                <tr>
                  <td className="metric">Deep Analytics &amp; Error Log</td>
                  <td
                    className="featured"
                    style={{ color: "var(--green)", fontWeight: 700 }}
                  >
                    ✓ 15-Page Shift-Normalized Report
                  </td>
                  <td>Basic scorecard</td>
                  <td>Marks breakdown</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <div className="divider" />

        {/* FAQ Accordions */}
        <section id="faq" className="section-block">
          <span className="section-tag">Frequently Asked Questions</span>
          <h2 className="section-h2">
            Frequently Asked Questions – MathonGo Coupons &amp; Discount Code
            2026–2027
          </h2>
          <p className="section-desc">
            Everything you need to know about applying MathonGo referral code{" "}
            {COUPON_CODE} for MathonGo &amp; Quizrr test series.
          </p>

          <div className="accordion-group">
            {COUPON_FAQS.map((item, idx) => (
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
        ctaLabel="Get Discount →"
      />
    </>
  );
}
