import {
  BATCH_PACKAGES,
  COUPON_CODE,
  getSiteUrl,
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
    description: `Verified MathonGo coupons, Quizrr discount code ${COUPON_CODE}, JEE Main percentile predictor, and negative marking diagnostics.`,
  };
}

export function buildWebsiteSchema(siteUrl = getSiteUrl()) {
  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: `MathonGo Coupons & Discount Code 2027 (${COUPON_CODE})`,
    description: `Official student coupon resource for MathonGo coupons, Quizrr discount code ${COUPON_CODE} (up to ₹1,000 OFF), JEE percentile predictor, and NTA CBT diagnostics.`,
    inLanguage: "en-IN",
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function buildProductSchema(
  pagePath: string,
  name: string,
  siteUrl = getSiteUrl()
) {
  const digitalShipping = {
    "@type": "OfferShippingDetails",
    shippingRate: {
      "@type": "MonetaryAmount",
      value: "0.00",
      currency: "INR",
    },
    shippingDestination: {
      "@type": "DefinedRegion",
      addressCountry: "IN",
    },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: {
        "@type": "QuantitativeValue",
        minValue: 0,
        maxValue: 0,
        unitCode: "DAY",
      },
      transitTime: {
        "@type": "QuantitativeValue",
        minValue: 0,
        maxValue: 0,
        unitCode: "DAY",
      },
    },
  };

  const returnPolicy = {
    "@type": "MerchantReturnPolicy",
    applicableCountry: "IN",
    returnPolicyCategory:
      "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 30,
    returnMethod: "https://schema.org/ReturnByMail",
    returnFees: "https://schema.org/FreeReturn",
  };

  return {
    "@type": "Product",
    "@id": `${siteUrl}${pagePath}#product`,
    name,
    description: `MathonGo Quizrr 2027 test series packages (935+ tests, 1:1 NTA TCS iON CBT replica, 15-page analytics). Apply verified MathonGo coupon code ${COUPON_CODE} for ₹200 to ₹1,000 extra discount.`,
    image: [`${siteUrl}/mathongo-offer.jpg`, `${siteUrl}/code.png`],
    sku: "MATHONGO-QUIZRR-2027",
    mpn: COUPON_CODE,
    brand: { "@type": "Brand", name: "MathonGo Quizrr" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "2860",
      bestRating: "5",
      worstRating: "1",
    },
    offers: {
      "@type": "AggregateOffer",
      lowPrice: "5500.00",
      highPrice: "13999.00",
      priceCurrency: "INR",
      offerCount: BATCH_PACKAGES.length,
      offers: BATCH_PACKAGES.map((pkg) => ({
        "@type": "Offer",
        name: pkg.name,
        url: pkg.referralLink,
        price: pkg.numericPrice,
        priceCurrency: "INR",
        validFrom: "2026-11-01",
        priceValidUntil: "2027-11-01",
        itemCondition: "https://schema.org/NewCondition",
        availability: "https://schema.org/InStock",
        couponCode: COUPON_CODE,
        seller: { "@type": "Organization", name: "MathonGo Quizrr" },
        shippingDetails: digitalShipping,
        hasMerchantReturnPolicy: returnPolicy,
      })),
    },
  };
}

export function buildHowToSchema(siteUrl = getSiteUrl(), pagePath = "/") {
  const prefix = pagePath === "/" ? "" : pagePath;
  return {
    "@type": "HowTo",
    "@id": `${siteUrl}${prefix}#howto`,
    name: `How to Apply MathonGo Coupon Code ${COUPON_CODE} on Quizrr`,
    description: `Step-by-step instructions to claim up to ₹1,000 extra OFF on MathonGo Quizrr Test Series and Quizrr Pass 2027 using coupon code ${COUPON_CODE}.`,
    totalTime: "PT1M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Copy MathonGo Discount Code",
        text: `Copy the verified MathonGo coupon code ${COUPON_CODE} or open the direct shareable coupon link for your target 2027 batch.`,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Select Your 2027 Test Series Batch",
        text: "Choose JEE Main 2027 (₹5,800 net), JEE Main + Advanced Combo (₹8,490 net), Quizrr Pass 2027 (₹13,999 net), or NEET 2027 (₹5,500 net).",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: `Enter Code ${COUPON_CODE} at Checkout`,
        text: `Paste ${COUPON_CODE} in uppercase inside the "Coupon Code" field on Quizrr checkout and click Apply.`,
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Verify Tiered Discount & 99%ile Refund Eligibility",
        text: "Confirm the net price deducts ₹200 to ₹1,000 instantly and complete enrollment to lock your 99%ile 100% fee refund guarantee.",
      },
    ],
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
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function buildOfferCatalogSchema(siteUrl = getSiteUrl()) {
  return {
    "@type": "ItemList",
    "@id": `${siteUrl}/coupon#deals`,
    name: `Verified MathonGo Coupons & Promo Codes (${COUPON_CODE})`,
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
        availability: "https://schema.org/InStock",
        couponCode: COUPON_CODE,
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
