import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { ToastProvider } from "@/components/ToastProvider";
import { ScrollProgressBar } from "@/components/SiteChrome";
import { StudentSavingsFeed } from "@/components/StudentSavingsFeed";
import { COUPON_CODE, getSiteUrl, SITE_NAME } from "@/lib/siteConfig";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0075FF",
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `MathonGo Coupons 2027 (Code ${COUPON_CODE}) — Verified Quizrr Discount Codes`,
    template: "%s",
  },
  description: `Verified MathonGo coupons & discount code ${COUPON_CODE} for 2027: Save ₹1,000 OFF Quizrr Pass (₹13,999 net), ₹500 OFF JEE Combo & NEET, and ₹200 OFF JEE Main (₹5,800 net).`,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: getSiteUrl() }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Education",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/web-app-manifest-192x192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "rCZt0Gu0gyhqMYj1KanPKDN0bveSJC_rKryXqfJHR8U",
  },
  other: {
    "geo.region": "IN",
    "geo.country": "India",
    language: "en-IN",
    "content-language": "en-IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <head>
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/inter-latin.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/jetbrains-mono-latin.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs.txt"
          href="/llms.txt"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="MathonGo Coupons &amp; JEE 2027 Updates"
          href="/feed.xml"
        />
      </head>
      <body>
        <ToastProvider>
          <ScrollProgressBar />
          {children}
          <StudentSavingsFeed />
        </ToastProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
