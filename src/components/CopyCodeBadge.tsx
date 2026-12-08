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
      title="Click to copy referral code"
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
        copyText(url, `Shareable referral link copied: ${url}`)
      }
      title={`Copy direct shareable referral link: ${url}`}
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
      Copy Referral Link
    </button>
  );
}
