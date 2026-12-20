export const COUPON_CODE = "MG27WFX";

export const SITE_NAME = "MathonGo Coupons";
export const SITE_DOMAIN = "mathongo.co.in";
export const SITE_HOST = "www.mathongo.co.in";
export const DEFAULT_SITE_URL = "https://www.mathongo.co.in";
export const LAST_VERIFIED_DATE = "December 21, 2026";
export const SHORT_MONTH_YEAR = "Dec 2026";
export const LAST_MODIFIED_ISO = "2026-12-21T01:56:58+05:30";

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, "");
}

export type BatchKey = "jee-main" | "jee-combo" | "quizrr-pass" | "neet";

export interface BatchPackage {
  key: BatchKey;
  shortLabel: string;
  name: string;
  badge: string;
  badgeClass: "badge-pop" | "badge-adv" | "badge-all" | "badge-med";
  testCountLabel: string;
  description: string;
  mrp: string;
  offer: string;
  discount: string;
  discountPill: string;
  net: string;
  numericPrice: string;
  scholarshipTerm: string;
  referralLink: string;
  featured?: boolean;
}

export const BATCH_PACKAGES: BatchPackage[] = [
  {
    key: "jee-main",
    shortLabel: "JEE Main 2027",
    name: "JEE Main 2027 Test Series",
    badge: "Most Popular",
    badgeClass: "badge-pop",
    testCountLabel: "935+ Tests",
    description:
      "30 Full QAFTs, 471 chapter-wise, 127 PYQ shift papers & 15-page AI analytics.",
    mrp: "₹12,000",
    offer: "₹6,000",
    discount: "− ₹200",
    discountPill: "₹200 OFF",
    net: "₹5,800",
    numericPrice: "5800.00",
    scholarshipTerm: "100% net refund on 99.00+ percentile",
    referralLink:
      "https://www.quizrr.in/jee-main-test-series?amount_to_pay=5800&discount_value=6200&coupon=MG27WFX",
    featured: true,
  },
  {
    key: "jee-combo",
    shortLabel: "JEE Main + Adv",
    name: "JEE Main + Advanced 2027 Combo",
    badge: "Dual Prep",
    badgeClass: "badge-adv",
    testCountLabel: "Main + Adv",
    description:
      "Complete dual console coverage with Advanced subjective pattern & multi-correct tests.",
    mrp: "₹18,000",
    offer: "₹8,990",
    discount: "− ₹500",
    discountPill: "₹500 OFF",
    net: "₹8,490",
    numericPrice: "8490.00",
    scholarshipTerm: "Up to 100% refund on top JEE performance",
    referralLink:
      "https://www.quizrr.in/jee-main-advanced-test-series?amount_to_pay=8490&discount_value=12500&coupon=MG27WFX",
  },
  {
    key: "quizrr-pass",
    shortLabel: "Quizrr Pass (13 Exams)",
    name: "Quizrr Pass 2027",
    badge: "All-Exam Access",
    badgeClass: "badge-all",
    testCountLabel: "13 Exams",
    description:
      "Single pass unlocking JEE Main, JEE Adv, BITSAT, UGEE & NEET series simultaneously.",
    mrp: "₹33,990",
    offer: "₹14,999",
    discount: "− ₹1,000",
    discountPill: "₹1,000 OFF",
    net: "₹13,999",
    numericPrice: "13999.00",
    scholarshipTerm: "Complete 13-exam access; eligible for 99%ile refund",
    referralLink: "https://www.quizrr.in/pass?coupon=MG27WFX",
  },
  {
    key: "neet",
    shortLabel: "NEET 2027",
    name: "NEET 2027 Test Series",
    badge: "Medical",
    badgeClass: "badge-med",
    testCountLabel: "800+ Tests",
    description:
      "100% NCERT line-by-line PCB mock test papers with Section A & B simulation.",
    mrp: "₹12,000",
    offer: "₹6,000",
    discount: "− ₹500",
    discountPill: "₹500 OFF",
    net: "₹5,500",
    numericPrice: "5500.00",
    scholarshipTerm: "100% net refund for AIR under 10,000",
    referralLink:
      "https://www.quizrr.in/neet-test-series?amount_to_pay=5500&discount_value=6500&coupon=MG27WFX",
  },
];

export const REFERRAL_LINKS = {
  jeeMain:
    "https://www.quizrr.in/jee-main-test-series?amount_to_pay=5800&discount_value=6200&coupon=MG27WFX",
  jeeCombo:
    "https://www.quizrr.in/jee-main-advanced-test-series?amount_to_pay=8490&discount_value=12500&coupon=MG27WFX",
  quizrrPass: "https://www.quizrr.in/pass?coupon=MG27WFX",
  neet: "https://www.quizrr.in/neet-test-series?amount_to_pay=5500&discount_value=6500&coupon=MG27WFX",
} as const;
