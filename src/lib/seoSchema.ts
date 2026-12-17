import {
  BATCH_PACKAGES,
  COUPON_CODE,
  getSiteUrl,
  LAST_MODIFIED_ISO,
  SITE_NAME,
} from "./siteConfig";

export interface FaqEntry {
  q: string;
  a: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildOrganizationSchema(siteUrl = getSiteUrl()) {
  return {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: SITE_NAME,
    url: `${siteUrl}/`,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/web-app-manifest-512x512.png`,
      width: 512,
      height: 512,
    },
    description: `Independent student portal tracking verified MathonGo coupons (code ${COUPON_CODE}), Quizrr 2027 test series net fees, JEE rank prediction, and negative marking analytics.`,
  };
}

export function buildWebsiteSchema(siteUrl = getSiteUrl()) {
  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: SITE_NAME,
    alternateName: ["MathonGo", "www.mathongo.co.in"],
    description: `Independent student guide for verified MathonGo coupons, Quizrr discount code ${COUPON_CODE} (₹200 to ₹1,000 extra OFF), JEE Main 2027 percentile & rank tools.`,
    inLanguage: "en-IN",
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function buildWebPageSchema({
  path,
  name,
  description,
  datePublished = "2026-10-18T12:00:00+05:30",
  dateModified = LAST_MODIFIED_ISO,
  speakableSelectors,
  siteUrl = getSiteUrl(),
}: {
  path: string;
  name: string;
  description: string;
  datePublished?: string;
  dateModified?: string;
  speakableSelectors?: string[];
  siteUrl?: string;
}) {
  const fullUrl = path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`;
  return {
    "@type": "WebPage",
    "@id": `${fullUrl}#webpage`,
    url: fullUrl,
    name,
    description,
    datePublished,
    dateModified,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: {
      "@type": "Thing",
      name: "MathonGo Quizrr Test Series Coupons",
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${siteUrl}/mathongo-offer.jpg`,
    },
    ...(speakableSelectors?.length
      ? {
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: speakableSelectors,
          },
        }
      : {}),
  };
}

export function buildBreadcrumbSchema(
  items: BreadcrumbItem[],
  siteUrl = getSiteUrl()
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? `${siteUrl}/` : `${siteUrl}${item.path}`,
    })),
  };
}

export function buildOfferCatalogSchema(
  siteUrl = getSiteUrl(),
  idPath = "/#coupons"
) {
  return {
    "@type": "OfferCatalog",
    "@id": `${siteUrl}${idPath}`,
    name: `Verified MathonGo Coupons & Quizrr 2027 Discounts (${COUPON_CODE})`,
    numberOfItems: BATCH_PACKAGES.length,
    itemListElement: BATCH_PACKAGES.map((pkg, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Offer",
        name: `${pkg.name} — ${pkg.discountPill} with Code ${COUPON_CODE}`,
        url: pkg.referralLink,
        price: pkg.numericPrice,
        priceCurrency: "INR",
        validFrom: "2026-11-01",
        priceValidUntil: "2027-11-01",
        availability: "https://schema.org/InStock",
        seller: { "@type": "Organization", name: "MathonGo Quizrr" },
      },
    })),
  };
}

export function buildFaqSchema(faqs: FaqEntry[], idUrl?: string) {
  return {
    "@type": "FAQPage",
    ...(idUrl ? { "@id": idUrl } : {}),
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}
