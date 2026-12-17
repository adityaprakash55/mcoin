import type { MetadataRoute } from "next";
import { getSiteUrl, LAST_MODIFIED_ISO } from "@/lib/siteConfig";

export const revalidate = 3600;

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
        `${siteUrl}/code.webp`,
        `${siteUrl}/code-mobile.webp`,
        `${siteUrl}/mathongo-offer.jpg`,
      ],
    },
    {
      url: `${siteUrl}/coupon`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.9,
      images: [
        `${siteUrl}/mathongo-offer.jpg`,
        `${siteUrl}/code.webp`,
      ],
    },
    {
      url: `${siteUrl}/jee-main-rank-predictor`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/allen-vs-motion-vs-mathongo-test-series`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/quizrr-pass-review-2027`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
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
      priority: 0.5,
    },
    {
      url: `${siteUrl}/editorial-policy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
