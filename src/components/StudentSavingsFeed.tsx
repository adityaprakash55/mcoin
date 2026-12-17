"use client";

import React, { useEffect, useState } from "react";
import { COUPON_CODE } from "@/lib/siteConfig";
import { useToast } from "./ToastProvider";

interface SavingsSample {
  name: string;
  state: string;
  amount: string;
  batch: string;
}

const SAVINGS_SAMPLES: SavingsSample[] = [
  {
    name: "Aarav Sharma",
    state: "Maharashtra",
    amount: "₹1,000 off",
    batch: "Quizrr Pass 2027",
  },
  {
    name: "Ananya Iyer",
    state: "Tamil Nadu",
    amount: "₹500 off",
    batch: "JEE Main + Adv Combo",
  },
  {
    name: "Rohan Verma",
    state: "Uttar Pradesh",
    amount: "₹200 off",
    batch: "JEE Main 2027",
  },
  {
    name: "Sneha Reddy",
    state: "Telangana",
    amount: "₹500 off",
    batch: "NEET 2027",
  },
  {
    name: "Kabir Mehta",
    state: "Gujarat",
    amount: "₹1,000 off",
    batch: "Quizrr Pass 2027",
  },
  {
    name: "Ishita Banerjee",
    state: "West Bengal",
    amount: "₹200 off",
    batch: "JEE Main 2027",
  },
  {
    name: "Vikram Nair",
    state: "Kerala",
    amount: "₹500 off",
    batch: "JEE Main + Adv Combo",
  },
  {
    name: "Diya Kulkarni",
    state: "Karnataka",
    amount: "₹1,000 off",
    batch: "Quizrr Pass 2027",
  },
  {
    name: "Aditya Raj",
    state: "Bihar",
    amount: "₹200 off",
    batch: "JEE Main 2027",
  },
  {
    name: "Meera Joshi",
    state: "Rajasthan",
    amount: "₹500 off",
    batch: "NEET 2027",
  },
];

export function StudentSavingsFeed() {
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const { copyText } = useToast();

  useEffect(() => {
    if (dismissed) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % SAVINGS_SAMPLES.length);
    }, 5500);
    return () => clearInterval(id);
  }, [dismissed]);

  if (dismissed) return null;

  const entry = SAVINGS_SAMPLES[index];

  return (
    <aside
      className="side-savings-toast"
      aria-label="Verified student coupon savings notification"
    >
      <button
        type="button"
        className="side-savings-close"
        aria-label="Dismiss notification"
        onClick={() => setDismissed(true)}
      >
        &times;
      </button>

      <div
        className="side-savings-body"
        role="button"
        tabIndex={0}
        onClick={() =>
          copyText(
            COUPON_CODE,
            `Code ${COUPON_CODE} copied — apply at MathonGo Quizrr checkout!`
          )
        }
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            copyText(
              COUPON_CODE,
              `Code ${COUPON_CODE} copied — apply at MathonGo Quizrr checkout!`
            );
          }
        }}
        title={`Click to copy MathonGo code ${COUPON_CODE}`}
      >
        <div className="side-savings-badge">
          <span className="dot-live" />
          <span>Verified Tier Savings · {entry.batch}</span>
        </div>
        <p className="side-savings-text">
          <strong>{entry.name}</strong> from <strong>{entry.state}</strong> got{" "}
          <span className="side-savings-amt">{entry.amount}</span> by applying
          the code <code className="side-savings-code">{COUPON_CODE}</code>
        </p>
      </div>
    </aside>
  );
}

