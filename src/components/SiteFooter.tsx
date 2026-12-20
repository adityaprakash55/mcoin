import React from "react";
import Link from "next/link";
import { BATCH_PACKAGES, COUPON_CODE, SITE_NAME } from "@/lib/siteConfig";

export function SiteFooter({ variant = "home" }: { variant?: "home" | "coupon" }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <div className="footer-brand">
            <img
              src="/favicon.svg"
              alt="MathonGo Logo"
              width={26}
              height={26}
              style={{ borderRadius: 6 }}
            />
            {SITE_NAME}
          </div>
          <div className="footer-desc">
            {variant === "coupon"
              ? `Independent student coupon & JEE analytics guide — not affiliated with MathonGo Pvt. Ltd. Verified Coupon Code: ${COUPON_CODE} supports free open academic utilities.`
              : `Independent student coupon & JEE analytics guide — not affiliated with MathonGo Pvt. Ltd. MathonGo & Quizrr are trademarks of their respective owners. • Verified Coupon Code: ${COUPON_CODE}`}
          </div>
        </div>

        {variant === "coupon" ? (
          <div className="footer-col">
            <h4>Direct Batches</h4>
            <ul>
              {BATCH_PACKAGES.map((pkg) => (
                <li key={pkg.key}>
                  <a
                    href={pkg.referralLink}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                  >
                    {pkg.shortLabel} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="footer-col">
            <h4>Platforms &amp; Programs</h4>
            <ul>
              <li>
                <a href="#test-series">Quizrr Test Series</a>
              </li>
              <li>
                <a href="#courses">Crash Courses</a>
              </li>
              <li>
                <a href="#results">2,868 99%ilers Results</a>
              </li>
              <li>
                <a href="#pyq-books">Free PYQs &amp; MARKS App</a>
              </li>
              <li>
                <Link href="/jee-main-rank-predictor">
                  JEE Main Rank Predictor 2027
                </Link>
              </li>
              <li>
                <Link href="/coupon">MathonGo Coupons ({COUPON_CODE})</Link>
              </li>
            </ul>
          </div>
        )}

        <div className="footer-col">
          <h4>Guides &amp; Batches</h4>
          <ul>
            <li>
              <Link href="/">MathonGo Coupons Hub ({COUPON_CODE})</Link>
            </li>
            <li>
              <Link href="/coupon">Quizrr Batch Checkout Directory</Link>
            </li>
            <li>
              <Link href="/jee-main-rank-predictor">
                JEE Main Rank Predictor 2027
              </Link>
            </li>
            <li>
              <Link href="/quizrr-pass-review-2027">
                Quizrr Pass Review (13 Exams)
              </Link>
            </li>
            <li>
              <Link href="/allen-vs-motion-vs-mathongo-test-series">
                Allen vs Motion vs MathonGo
              </Link>
            </li>
            <li>
              <Link href="/mathongo-99-percentile-refund-scholarship">
                99%ile Scholarship Terms
              </Link>
            </li>
            <li>
              <Link href="/when-to-buy-mathongo-test-series-diwali-sale">
                Sale &amp; Timing Guide
              </Link>
            </li>
            <li>
              <Link href="/about">About Us</Link>
            </li>
            <li>
              <Link href="/editorial-policy">Editorial Policy</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        Independent student coupon &amp; analytics guide — not affiliated with
        MathonGo Pvt. Ltd. MathonGo &amp; Quizrr are trademarks of their
        respective owners. &nbsp;·&nbsp; Verified Coupon Code:{" "}
        <strong style={{ color: "#FFFFFF" }}>{COUPON_CODE}</strong> &nbsp;·&nbsp;{" "}
        <Link href="/coupon" style={{ color: "#7AB7FF", fontWeight: 700 }}>
          Open Batch Checkout Directory ↗
        </Link>
      </div>
    </footer>
  );
}
