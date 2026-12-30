import type { Metadata } from "next";
import Link from "next/link";
import {
  COUPON_CODE,
  getSiteUrl,
  LAST_MODIFIED_ISO,
  REFERRAL_LINKS,
  SITE_NAME,
} from "@/lib/siteConfig";
import { SubpageNavbar } from "@/components/SiteChrome";
import { SiteFooter } from "@/components/SiteFooter";

export const revalidate = 3600;

const SITE_URL = getSiteUrl();
const PAGE_URL = `${SITE_URL}/mathongo-99-percentile-refund-scholarship`;

export const metadata: Metadata = {
  title: "MathonGo 99 Percentile Refund Scholarship 2027 Guide",
  description: `Guide to MathonGo's 100% fee refund scholarship for 99+ percentile in JEE Main 2027. Eligibility criteria, claim timeline, and MathonGo coupon code ${COUPON_CODE} validity.`,
  keywords: [
    "MathonGo 99 percentile refund",
    "MathonGo refund scholarship 2027",
    "MathonGo coupon code refund eligibility",
    COUPON_CODE,
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "MathonGo 99 Percentile Refund Scholarship 2027 Guide",
    description: `Eligibility criteria, claim steps, and verified validity with code ${COUPON_CODE} for MathonGo's 100% fee refund scholarship.`,
    images: [`${SITE_URL}/mathongo-offer-1500.jpg`],
    siteName: SITE_NAME,
  },
};

export default function ScholarshipPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Guides",
            item: `${SITE_URL}/coupon`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "MathonGo 99 Percentile Refund Scholarship 2027",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "Article",
        headline:
          "MathonGo 99 Percentile Refund Scholarship 2027 — Rules, Eligibility & How to Claim",
        author: { "@type": "Organization", name: SITE_NAME },
        datePublished: "2026-10-18",
        dateModified: LAST_MODIFIED_ISO,
        description:
          "Complete eligibility guide, claim process, and verification rules for the MathonGo 100% fee refund scholarship for JEE Main 2027 99+ percentile scorers.",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SubpageNavbar activePath="/mathongo-99-percentile-refund-scholarship" />

      <main className="article-container">
        <div className="breadcrumb">
          <Link href="/">Home</Link> &rsaquo; <Link href="/coupon">Guides</Link>{" "}
          &rsaquo; <span>99 Percentile Refund Scholarship</span>
        </div>

        <h1 className="article-h1">
          MathonGo 99 Percentile 100% Fee Refund 2027 — Eligibility &amp; Claim
          Guide
        </h1>

        <div className="direct-answer-box gold">
          <strong>Policy Overview:</strong> Scoring{" "}
          <strong>99.00+ percentile</strong> in JEE Main 2027 (Session 1 or
          Session 2) qualifies you for a <strong>100% net fee refund</strong>{" "}
          on your MathonGo Quizrr test series—even when purchased with coupon
          code <strong className="code-pill">{COUPON_CODE}</strong>. Check what
          rank corresponds to 99%ile in our{" "}
          <Link href="/jee-main-rank-predictor" className="inline-link">
            JEE Main 2027 Rank Predictor
          </Link>
          .
        </div>

        <h2 className="article-h2">
          How the 99 Percentile Refund Scholarship Works
        </h2>
        <p className="article-p">
          If you achieve a percentile of 99.00 or above in the official NTA JEE
          Main 2027 result and you are an active MathonGo test series subscriber
          for the 2026–2027 season, you are entitled to claim a full refund of
          the fee you paid. This is MathonGo&apos;s confidence guarantee in the
          quality and rigor of its mock test ecosystem.
        </p>

        <div className="article-grid-2">
          <div className="article-card">
            <h3
              className="article-h3"
              style={{ color: "var(--green)", marginTop: 0 }}
            >
              ✅ Eligibility Criteria
            </h3>
            <ul
              style={{
                listStyle: "none",
                fontSize: "0.92rem",
                color: "var(--ink-soft)",
                lineHeight: 2.1,
              }}
            >
              <li>✔ Enrolled in a MathonGo/Quizrr test series for 2027 season</li>
              <li>
                ✔ Scored 99.00+ percentile in JEE Main 2027 (January or April
                session)
              </li>
              <li>✔ Enrollment completed before the test series freeze date</li>
              <li>
                ✔ Valid for Quizrr Pass (13 exams) and Combo series purchasers
              </li>
              <li>
                ✔ Code <strong>{COUPON_CODE}</strong> purchasers are{" "}
                <strong>fully eligible</strong>
              </li>
            </ul>
          </div>

          <div className="article-card">
            <h3
              className="article-h3"
              style={{ color: "var(--red)", marginTop: 0 }}
            >
              ❌ Not Applicable If
            </h3>
            <ul
              style={{
                listStyle: "none",
                fontSize: "0.92rem",
                color: "var(--ink-soft)",
                lineHeight: 2.1,
              }}
            >
              <li>
                ✗ Purchased after the enrollment deadline stated by MathonGo
              </li>
              <li>
                ✗ Scorecard is unofficial or not downloaded from NTA portal
              </li>
              <li>✗ Claim submitted beyond the 30-day post-result window</li>
              <li>
                ✗ Account was flagged for shared access or fraudulent activity
              </li>
            </ul>
          </div>
        </div>

        <h2 className="article-h2">
          How to Claim Your Fee Refund — Step by Step
        </h2>
        <div className="bento-grid-4">
          <div className="article-card">
            <div className="step-num" style={{ marginBottom: 12 }}>
              1
            </div>
            <h3 className="article-h3" style={{ marginTop: 0 }}>
              Enroll in MathonGo 2027
            </h3>
            <p className="article-p" style={{ marginBottom: 0 }}>
              Purchase JEE Main 2027 at ₹5,800 net, Quizrr Pass at ₹13,499 net,
              or Combo at ₹8,490 net using code{" "}
              <strong className="code-pill">{COUPON_CODE}</strong>.
            </p>
          </div>
          <div className="article-card">
            <div className="step-num" style={{ marginBottom: 12 }}>
              2
            </div>
            <h3 className="article-h3" style={{ marginTop: 0 }}>
              Score 99.00+ Percentile
            </h3>
            <p className="article-p" style={{ marginBottom: 0 }}>
              Appear in JEE Main 2027 (Jan or Apr session) and download your
              official NTA scorecard from jeemain.nta.nic.in.
            </p>
          </div>
          <div className="article-card">
            <div className="step-num" style={{ marginBottom: 12 }}>
              3
            </div>
            <h3 className="article-h3" style={{ marginTop: 0 }}>
              Submit Within 30 Days
            </h3>
            <p className="article-p" style={{ marginBottom: 0 }}>
              Upload your NTA scorecard PDF, original payment receipt, and
              registered email on MathonGo&apos;s official refund claim portal.
            </p>
          </div>
          <div className="article-card">
            <div className="step-num" style={{ marginBottom: 12 }}>
              4
            </div>
            <h3 className="article-h3" style={{ marginTop: 0 }}>
              Receive 100% Refund
            </h3>
            <p className="article-p" style={{ marginBottom: 0 }}>
              MathonGo processes 100% of the net fee paid (e.g., ₹5,800 or
              ₹13,499) within 7–10 business days to your original payment
              method.
            </p>
          </div>
        </div>

        <h2 className="article-h2">Frequently Asked Questions</h2>
        <div className="accordion-group">
          <details className="accordion" open>
            <summary>
              Is the refund 100% of the price paid, including with coupon code{" "}
              {COUPON_CODE}?
            </summary>
            <div className="accordion-body">
              Yes. The refund is 100% of the net amount you actually paid. If
              you paid ₹5,800 (JEE Main 2027 offer price ₹6,000 minus ₹200 via{" "}
              <strong>{COUPON_CODE}</strong>), MathonGo refunds ₹5,800. If you
              purchased Quizrr Pass for ₹13,499 net, MathonGo refunds ₹13,499.
            </div>
          </details>
          <details className="accordion">
            <summary>
              Does the scholarship apply to both JEE Main sessions?
            </summary>
            <div className="accordion-body">
              Yes, if you score 99.00+ in either the January or April 2027
              session, you are eligible. Your highest session percentile is
              considered.
            </div>
          </details>
          <details className="accordion">
            <summary>Can Quizrr Pass subscribers claim the refund?</summary>
            <div className="accordion-body">
              Yes. Quizrr Pass subscribers are eligible for the full refund of
              the price paid (₹13,499 net with {COUPON_CODE}) if they score
              99.00+ percentile in JEE Main 2027.
            </div>
          </details>
        </div>

        <div className="cta-box">
          <h2>
            Start Prep Now — Save Up to ₹1,500 &amp; Lock 99%ile Refund
            Eligibility
          </h2>
          <p>
            Apply verified code <strong>{COUPON_CODE}</strong> at checkout to
            save instantly and remain 100% eligible for the 99 percentile fee
            refund scholarship.
          </p>
          <a
            href={REFERRAL_LINKS.jeeMain}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="cta-btn-primary"
          >
            Claim JEE Main Discount (Code {COUPON_CODE}) &rarr;
          </a>
        </div>
      </main>

      <SiteFooter variant="home" />
    </>
  );
}
