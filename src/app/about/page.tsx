import type { Metadata } from "next";
import Link from "next/link";
import { COUPON_CODE, getSiteUrl, SITE_DOMAIN, SITE_NAME } from "@/lib/siteConfig";
import { buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seoSchema";
import { SubpageNavbar } from "@/components/SiteChrome";
import { SiteFooter } from "@/components/SiteFooter";

export const dynamic = "force-dynamic";

const SITE_URL = getSiteUrl();
const PAGE_URL = `${SITE_URL}/about`;

export const metadata: Metadata = {
  title: `About Us — ${SITE_NAME}`,
  description: `Independent student peer resource providing free NTA mock diagnostics, score analytics, and verified Quizrr coupon code ${COUPON_CODE} verification.`,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: `About Us — ${SITE_NAME}`,
    description: `Independent student peer resource providing free NTA mock diagnostics, score analytics, and verified Quizrr coupon code ${COUPON_CODE} verification.`,
    images: [`${SITE_URL}/mathongo-offer.jpg`],
    siteName: SITE_NAME,
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: `About Us — ${SITE_NAME}`,
        description: `Independent student peer resource providing free NTA mock diagnostics, score analytics, and verified Quizrr coupon code ${COUPON_CODE} verification.`,
        breadcrumb: buildBreadcrumbSchema(
          [
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
          ],
          SITE_URL
        ),
      },
      buildOrganizationSchema(SITE_URL),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SubpageNavbar activePath="/about" />

      <main className="article-narrow">
        <span className="section-tag">
          E-E-A-T Transparency &bull; Independent Project
        </span>
        <h1 className="article-h1">About JEE 2027 Mock Analytics Lab</h1>

        <div className="article-card" style={{ marginBottom: 24 }}>
          <h2 className="article-h2" style={{ marginTop: 0 }}>
            Who We Are &amp; Why This Portal Exists
          </h2>
          <p className="article-p">
            {SITE_NAME} (<strong>{SITE_DOMAIN}</strong>) is an independent
            peer-to-peer student initiative built by engineering aspirants and
            senior JEE qualifiers. Having navigated the high-stakes journey of
            JEE Main and JEE Advanced preparation, we recognized that students
            often struggle with three critical pain points:
          </p>
          <ul
            style={{
              color: "var(--ink-soft)",
              paddingLeft: 20,
              lineHeight: 1.85,
              marginBottom: 16,
            }}
          >
            <li>
              <strong>Confusing Coupon Claims:</strong> Third-party coupon
              aggregator sites frequently publish expired codes, misleading
              &ldquo;Flat ₹1,000 OFF on everything&rdquo; headlines, or
              non-functional redirect loops.
            </li>
            <li>
              <strong>Hidden Fee Structures:</strong> Lack of clear,
              side-by-side visibility into the actual net checkout price across
              different exam batches (JEE Main vs Combo vs Quizrr Pass vs NEET).
            </li>
            <li>
              <strong>Opaque Diagnostic Analytics:</strong> Aspirants need
              realistic NTA score-to-percentile normalization and
              negative-marking risk simulations without paywalls.
            </li>
          </ul>
          <p className="article-p" style={{ marginBottom: 0 }}>
            Our portal was built to solve these exact challenges: providing open
            diagnostic tools like our Percentile Predictor and Negative Marking
            Simulator, while maintaining a 100% verified directory of active
            Quizrr student referral discounts.
          </p>
        </div>

        <div className="disclaimer-box">
          <h3
            style={{
              color: "var(--red)",
              marginBottom: 8,
              fontSize: "1.08rem",
              fontWeight: 800,
            }}
          >
            Independent Status &amp; Legal Non-Affiliation
          </h3>
          <p
            style={{
              color: "#9f1239",
              fontSize: "0.92rem",
              margin: 0,
              lineHeight: 1.65,
            }}
          >
            <strong>Important Notice:</strong> This website is an independent
            student analytics and referral portal. We are{" "}
            <strong>
              NOT affiliated, associated, authorized, endorsed by, or in any way
              officially connected with MathonGo Pvt. Ltd., Quizrr, or the
              National Testing Agency (NTA)
            </strong>
            . MathonGo, Quizrr, and all related brand names, logos, and
            trademarks belong exclusively to their respective owners. Outbound
            referral links direct students to official MathonGo/Quizrr
            checkouts and may earn peer referral commissions that support our
            free diagnostic tools.
          </p>
        </div>

        <h2 className="article-h2">Our Verification Standards</h2>
        <div className="article-card" style={{ marginBottom: 24 }}>
          <p className="article-p">
            To ensure students never encounter invalid codes or incorrect fee
            structures, our team audits all information under rigorous
            verification guidelines:
          </p>
          <ul
            style={{
              color: "var(--ink-soft)",
              paddingLeft: 20,
              lineHeight: 1.85,
            }}
          >
            <li>
              <strong>Live Checkout Verification:</strong> We regularly test
              peer referral code{" "}
              <strong className="code-pill">{COUPON_CODE}</strong> directly on
              the official <code>quizrr.in</code> checkout engine to confirm
              active status and exact net checkout amounts.
            </li>
            <li>
              <strong>Tiered Pricing Transparency:</strong> We publish exact fee
              tiers: ₹200 off JEE Main 2027 (net ₹5,800), ₹500 off Combo (net
              ₹8,490), ₹1,000 off Quizrr Pass (net ₹13,999), and ₹500 off NEET
              (net ₹5,500).
            </li>
            <li>
              <strong>Scholarship Verification:</strong> We monitor
              MathonGo&apos;s official 100% net fee refund policy for 99.00+
              percentile scorers to ensure students using referral codes retain
              full scholarship eligibility.
            </li>
            <li>
              <strong>Zero Piracy Guardrail:</strong> We never host, link to, or
              distribute pirated coaching test papers or PDFs. All mock practice
              links point directly to official NTA portals (
              <a
                href="https://nta.ac.in/Quiz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                nta.ac.in/Quiz
              </a>
              ) or our original interactive diagnostic widgets.
            </li>
          </ul>
          <p className="article-p" style={{ marginTop: 14, marginBottom: 0 }}>
            For detailed verification protocols and affiliate disclosures,
            review our full{" "}
            <Link href="/editorial-policy" className="inline-link">
              Editorial &amp; Pricing Verification Policy
            </Link>
            .
          </p>
        </div>

        <h2 className="article-h2">Explore Our Resources</h2>
        <div className="article-grid-2">
          <div className="article-card">
            <h3
              className="article-h3"
              style={{ color: "var(--primary-600)", marginTop: 0 }}
            >
              Interactive Mock Lab
            </h3>
            <p className="article-p" style={{ marginBottom: 12 }}>
              Test your JEE score against shift normalization curves and
              calculate negative marking penalties.
            </p>
            <Link href="/" className="inline-link">
              Open NTA Mock Lab &rarr;
            </Link>
          </div>
          <div className="article-card">
            <h3
              className="article-h3"
              style={{ color: "var(--green)", marginTop: 0 }}
            >
              Coupon Code Directory
            </h3>
            <p className="article-p" style={{ marginBottom: 12 }}>
              Verify code {COUPON_CODE} and explore direct checkout links for
              all 4 Quizrr test series batches.
            </p>
            <Link
              href="/coupon"
              style={{
                color: "var(--green)",
                fontWeight: 700,
                textDecoration: "underline",
              }}
            >
              Open Coupon Directory &rarr;
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter variant="home" />
    </>
  );
}
