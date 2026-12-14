import React from "react";
import Link from "next/link";
import { BATCH_PACKAGES, COUPON_CODE } from "@/lib/siteConfig";

export function SiteFooter({ variant = "home" }: { variant?: "home" | "coupon" }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <div className="footer-brand">
            <img
              src="/favicon.svg"
              alt="MathonGo Icon"
              width={26}
              height={26}
              style={{ borderRadius: 6 }}
            />
            JEE 2027 Mock Analytics Lab
          </div>
          <div className="footer-desc">
            {variant === "coupon"
              ? `Independent student peer portal for JEE 2027 aspirants. Not an official MathonGo corporate website. Verified Coupon Code: ${COUPON_CODE} supports free open academic utilities.`
              : `Independent student analytics & coupon resource — not affiliated with MathonGo Pvt. Ltd. MathonGo & Quizrr are trademarks of their respective owners. • Verified Coupon Code: ${COUPON_CODE}`}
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
                    rel="noopener noreferrer sponsored"
                  >
                    {pkg.shortLabel} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="footer-col">
            <h4>Tools</h4>
            <ul>
              <li>
                <a href="#percentile">Percentile Predictor</a>
              </li>
              <li>
                <Link href="/jee-main-rank-predictor">
                  JEE Main Rank Predictor 2027
                </Link>
              </li>
              <li>
                <a href="#negative-marking">Negative Marking Simulator</a>
              </li>
              <li>
                <a href="#fee-calculator">Fee Calculator</a>
              </li>
              <li>
                <a href="#mock-lab">NTA Mock Lab</a>
              </li>
              <li>
                <a href="#cbt-demo">CBT Simulator</a>
              </li>
            </ul>
          </div>
        )}

        <div className="footer-col">
          <h4>Guides &amp; Batches</h4>
          <ul>
            <li>
              <Link href="/coupon">
                MathonGo Coupon Code ({COUPON_CODE})
              </Link>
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
        Independent student analytics &amp; coupon resource — not affiliated
        with MathonGo Pvt. Ltd. MathonGo &amp; Quizrr are trademarks of their
        respective owners. &nbsp;·&nbsp; Verified Coupon Code:{" "}
        <strong style={{ color: "#FFFFFF" }}>{COUPON_CODE}</strong> &nbsp;·&nbsp;{" "}
        <Link href="/coupon" style={{ color: "#7AB7FF", fontWeight: 700 }}>
          View All 4 Test Series Batches &amp; Apply Code ↗
        </Link>
      </div>
    </footer>
  );
}
