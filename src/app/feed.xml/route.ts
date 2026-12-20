import {
  COUPON_CODE,
  getSiteUrl,
  LAST_MODIFIED_ISO,
  SHORT_MONTH_YEAR,
  SITE_NAME,
} from "@/lib/siteConfig";

export const revalidate = 3600;

export function GET() {
  const siteUrl = getSiteUrl();
  const pubDate = new Date(LAST_MODIFIED_ISO).toUTCString();

  const items = [
    {
      title: `MathonGo Coupon 2027 (${COUPON_CODE}) — Verified Quizrr Coupon & JEE Lab`,
      link: `${siteUrl}/`,
      description: `Verified MathonGo coupon (${COUPON_CODE}) for ${SHORT_MONTH_YEAR}: ₹1,000 OFF Quizrr Pass (₹13,999), ₹500 OFF Combo & NEET, ₹200 OFF JEE Main (₹5,800), plus 3-subject NTA CBT demo and JEE Mock Lab.`,
    },
    {
      title: `MathonGo Coupon Code ${COUPON_CODE} — Batch Checkout (${SHORT_MONTH_YEAR})`,
      link: `${siteUrl}/coupon`,
      description: `Direct Quizrr batch checkout links, net fee breakdown, and troubleshooting for MathonGo coupon code ${COUPON_CODE}.`,
    },
    {
      title: `JEE Main Rank Predictor 2027 — Free JEE Mains Rank & Percentile Calculator`,
      link: `${siteUrl}/jee-main-rank-predictor`,
      description: `Predict your JEE Main 2027 CRL rank and category rank (General, OBC-NCL, EWS, SC, ST) from marks or NTA percentile.`,
    },
    {
      title: `Quizrr Pass Review 2027 — 13-Exam Coverage & ₹1,000 OFF Coupon (${COUPON_CODE})`,
      link: `${siteUrl}/quizrr-pass-review-2027`,
      description: `Complete breakdown of Quizrr Pass 2027 covering 2,500+ tests across 13 exams and ₹1,000 extra savings with ${COUPON_CODE}.`,
    },
    {
      title: `MathonGo 99 Percentile 100% Fee Refund 2027 — Eligibility & Claim Guide`,
      link: `${siteUrl}/mathongo-99-percentile-refund-scholarship`,
      description: `How to claim MathonGo's 100% fee refund after scoring 99+ percentile in JEE Main 2027 using code ${COUPON_CODE}.`,
    },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>MathonGo Coupons &amp; ${SITE_NAME}</title>
    <link>${siteUrl}/</link>
    <description>Independent student guide to verified MathonGo coupons (${COUPON_CODE}), Quizrr 2027 batch discounts, and free JEE Main Rank &amp; Percentile tools.</description>
    <language>en-in</language>
    <lastBuildDate>${pubDate}</lastBuildDate>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
${items
  .map(
    (item) => `    <item>
      <title><![CDATA[${item.title}]]></title>
      <link>${item.link}</link>
      <guid isPermaLink="true">${item.link}</guid>
      <pubDate>${pubDate}</pubDate>
      <description><![CDATA[${item.description}]]></description>
    </item>`
  )
  .join("\n")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control":
        "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
