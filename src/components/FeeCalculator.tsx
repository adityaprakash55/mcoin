"use client";

import React, { useState } from "react";
import { BATCH_PACKAGES, BatchKey, COUPON_CODE } from "@/lib/siteConfig";
import { useToast } from "./ToastProvider";

export function FeeCalculator() {
  const [selectedBatch, setSelectedBatch] = useState<BatchKey>("jee-main");
  const { copyText } = useToast();

  const current =
    BATCH_PACKAGES.find((p) => p.key === selectedBatch) || BATCH_PACKAGES[0];

  return (
    <div className="tool-card">
      <div className="tool-card-label">Fee Calculator</div>
      <div className="tool-card-title">Select Batch</div>

      <div className="batch-grid">
        {BATCH_PACKAGES.map((pkg) => (
          <button
            key={pkg.key}
            type="button"
            className={`batch-btn ${selectedBatch === pkg.key ? "active" : ""}`}
            onClick={() => setSelectedBatch(pkg.key)}
          >
            {pkg.shortLabel}
          </button>
        ))}
      </div>

      <div className="fee-breakdown">
        <div className="fee-row">
          <span className="fee-row-label">Official MRP</span>
          <span className="fee-row-val strike" id="fMrp">
            {current.mrp}
          </span>
        </div>
        <div className="fee-row">
          <span className="fee-row-label">Standard Offer Price</span>
          <span className="fee-row-val" id="fOffer">
            {current.offer}
          </span>
        </div>
        <div className="fee-row">
          <span className="fee-row-label">Code {COUPON_CODE} Extra Discount</span>
          <span className="fee-row-val emerald" id="fDiscount">
            {current.discount}
          </span>
        </div>
        <div className="fee-divider" />
        <div
          className="fee-row"
          style={{ fontSize: "0.78rem", color: "var(--muted)" }}
        >
          <span>99%ile Scholarship</span>
          <span style={{ color: "var(--green)", fontWeight: 700 }}>
            100% Fee Refund Eligible ✓
          </span>
        </div>
      </div>

      <div className="fee-net">
        <span className="fee-net-label">Net Checkout Price</span>
        <span className="fee-net-val" id="fNet">
          {current.net}
        </span>
      </div>

      <div className="calc-action-buttons">
        <button
          type="button"
          className="btn-calc-action btn-calc-copy"
          onClick={() => copyText(COUPON_CODE)}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          Copy {COUPON_CODE}
        </button>
        <a
          id="directPortalLink"
          href={current.referralLink}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="btn-calc-action btn-calc-direct"
        >
          Open with Code Applied ↗
        </a>
      </div>
    </div>
  );
}
