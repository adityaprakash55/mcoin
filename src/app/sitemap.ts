import type { MetadataRoute } from "next";
import { getSiteUrl, LAST_MODIFIED_ISO } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date(LAST_MODIFIED_ISO);

  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0,
      images: [
        `${siteUrl}/code-1500.png`,
        `${siteUrl}/mathongo-offer-1500.jpg`,
      ],
    },
    {
      url: `${siteUrl}/coupon`,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0,
      images: [
        `${siteUrl}/mathongo-offer-1500.jpg`,
        `${siteUrl}/code-1500.png`,
      ],
    },
    {
      url: `${siteUrl}/jee-main-rank-predictor`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${siteUrl}/allen-vs-motion-vs-mathongo-test-series`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/quizrr-pass-review-2027`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/mathongo-99-percentile-refund-scholarship`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${siteUrl}/when-to-buy-mathongo-test-series-diwali-sale`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${siteUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/editorial-policy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
