"use client";

import React from "react";
import { COUPON_CODE } from "@/lib/siteConfig";
import { useToast } from "./ToastProvider";

export function CopyCodeBadge({
  label = `${COUPON_CODE} (Up to −₹1,000)`,
}: {
  label?: string;
}) {
  const { copyText } = useToast();

  return (
    <button
      type="button"
      className="badge-em"
      onClick={() => copyText(COUPON_CODE)}
      title="Click to copy coupon code"
    >
      <svg
        width="10"
        height="10"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        aria-hidden="true"
      >
        <rect x="9" y="9" width="13" height="13" rx="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </svg>
      {label}
    </button>
  );
}

export function CouponActionButtons() {
  const { copyText } = useToast();

  const handleCopyShareLink = () => {
    const url = `${window.location.origin}/coupon?code=${COUPON_CODE}`;
    copyText(url, "Direct coupon link copied to clipboard!");
  };

  return (
    <div className="code-btns-row">
      <button
        type="button"
        className="btn-action-primary"
        onClick={() =>
          copyText(COUPON_CODE, `Coupon code ${COUPON_CODE} copied to clipboard!`)
        }
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
        Copy Coupon ({COUPON_CODE})
      </button>

      <button
        type="button"
        className="btn-action-share"
        onClick={handleCopyShareLink}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
          <polyline points="16 6 12 2 8 6" />
          <line x1="12" y1="2" x2="12" y2="15" />
        </svg>
        Copy Direct Link
      </button>
    </div>
  );
}

export function CopyReferralLinkButton({ url }: { url: string }) {
  const { copyText } = useToast();

  return (
    <button
      type="button"
      className="btn-tab-copy-link"
      onClick={() =>
        copyText(url, `Direct coupon link copied: ${url}`)
      }
      title={`Copy direct coupon link: ${url}`}
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        aria-hidden="true"
      >
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
      Copy Coupon Link
    </button>
  );
}

export function HeroCouponStrip() {
  const { copyText } = useToast();

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 10,
        margin: "16px 0 18px",
        padding: "12px 14px",
        background: "#ffffff",
        border: "1.5px solid var(--border-blue)",
        borderRadius: "var(--r-md)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, flex: "1 1 200px" }}>
        <span
          style={{
            fontSize: "0.72rem",
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "var(--muted)",
          }}
        >
          Verified Code
        </span>
        <span
          style={{
            fontFamily: "var(--mono)",
            fontSize: "1.1rem",
            fontWeight: 800,
            color: "var(--primary-600)",
            background: "var(--primary-50)",
            padding: "4px 10px",
            borderRadius: 6,
            border: "1px dashed var(--primary-300)",
          }}
        >
          {COUPON_CODE}
        </span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <button
          type="button"
          className="btn-tab-direct"
          style={{ width: "auto", padding: "9px 16px", cursor: "pointer" }}
          onClick={() =>
            copyText(
              COUPON_CODE,
              `MathonGo coupon code ${COUPON_CODE} copied — paste at Quizrr checkout!`
            )
          }
        >
          Copy {COUPON_CODE}
        </button>
        <a
          href="#mathongo-coupons"
          className="btn-tab-copy-link"
          style={{ width: "auto", padding: "9px 14px", textDecoration: "none" }}
        >
          See All 4 Discounts ↓
        </a>
      </div>
    </div>
  );
}
