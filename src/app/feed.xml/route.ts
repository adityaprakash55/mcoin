import {
  COUPON_CODE,
  getSiteUrl,
  LAST_MODIFIED_ISO,
  SITE_NAME,
} from "@/lib/siteConfig";

export const revalidate = 3600;

export function GET() {
  const siteUrl = getSiteUrl();
  const pubDate = new Date(LAST_MODIFIED_ISO).toUTCString();

  const items = [
    {
      title: `MathonGo Coupon Code (${COUPON_CODE}) — MathonGo Coupon & Discount Dec 2026`,
      link: `${siteUrl}/coupon`,
      description: `Verified MathonGo coupon and MathonGo coupon code ${COUPON_CODE}: ₹1,000 extra OFF Quizrr Pass (₹13,999 net), ₹500 extra OFF JEE Main + Advanced Combo & NEET, and ₹200 extra OFF JEE Main 2027 (₹5,800 net).`,
    },
    {
      title: `MathonGo Coupon Code 2027 (${COUPON_CODE}) | MathonGo Coupon & JEE Mock Lab`,
      link: `${siteUrl}/`,
      description: `Free JEE Main 2027 Percentile Predictor, Negative Marking Simulator, TCS iON CBT Demo, and Fee Calculator with code ${COUPON_CODE}.`,
    },
    {
      title: `JEE Main Rank Predictor 2027 — Free JEE Mains Rank & Percentile Calculator`,
      link: `${siteUrl}/jee-main-rank-predictor`,
      description: `Predict your JEE Main 2027 CRL rank and category rank (General, OBC-NCL, EWS, SC, ST) from marks or NTA percentile.`,
    },
    {
      title: `Quizrr Pass 2027 Review — 13-Exam Coverage & ₹1,000 OFF Coupon (${COUPON_CODE})`,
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
    <title>${SITE_NAME}</title>
    <link>${siteUrl}/</link>
    <description>Verified MathonGo coupon code ${COUPON_CODE}, Quizrr 2027 test series discounts, and free JEE Main Rank &amp; Percentile Predictor tools.</description>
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
