"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { COUPON_CODE } from "@/lib/siteConfig";
import { useToast } from "./ToastProvider";

export function ScrollProgressBar() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0) {
        setWidth((window.scrollY / max) * 100);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <div id="scroll-bar" style={{ width: `${width}%` }} />;
}

export function HomeNavbar() {
  const [open, setOpen] = useState(false);
  const { copyText } = useToast();

  const closeNav = () => setOpen(false);

  return (
    <>
      <div className="independence-bar">
        <strong>
          Independent student coupon &amp; JEE analytics guide — not affiliated
          with MathonGo Pvt. Ltd. MathonGo &amp; Quizrr are trademarks of their
          respective owners.
        </strong>
      </div>
      <header className="navbar">
        <div className="nav-inner">
          <Link href="/" className="brand">
            <div className="brand-mark">
              <img
                src="/favicon.svg"
                alt="JEE Codes & Mock Lab Icon"
                width={36}
                height={36}
              />
            </div>
            <span className="brand-label">
              JEE <span className="brand-accent">CODES</span>
            </span>
          </Link>

          <button
            type="button"
            className="nav-toggle"
            id="navToggle"
            aria-label="Toggle Navigation Menu"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`nav-links ${open ? "open" : ""}`} id="navLinks">
            <a href="#mathongo-coupons" className="nav-link" onClick={closeNav}>
              MathonGo Coupons
            </a>
            <a href="#percentile" className="nav-link" onClick={closeNav}>
              Percentile Predictor
            </a>
            <Link href="/jee-main-rank-predictor" className="nav-link" onClick={closeNav}>
              Rank Predictor
            </Link>
            <a href="#fee-calculator" className="nav-link" onClick={closeNav}>
              Fee Calculator
            </a>
            <a href="#cbt-demo" className="nav-link" onClick={closeNav}>
              CBT Demo
            </a>
            <a href="#guides" className="nav-link" onClick={closeNav}>
              Guides
            </a>
            <Link href="/coupon" className="nav-link nav-link-dir" onClick={closeNav}>
              Batch Checkout →
            </Link>
          </nav>

          <button
            type="button"
            className="nav-cta"
            onClick={() => copyText(COUPON_CODE)}
          >
            Copy Code <span className="code-chip">{COUPON_CODE}</span> Up to ₹1K Off
          </button>
        </div>
      </header>
    </>
  );
}

export function SubpageNavbar({ activePath }: { activePath: string }) {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "MathonGo Coupons" },
    { href: "/coupon", label: "Batch Checkout" },
    { href: "/jee-main-rank-predictor", label: "Rank Predictor" },
    {
      href: "/allen-vs-motion-vs-mathongo-test-series",
      label: "Allen vs MathonGo",
    },
    { href: "/quizrr-pass-review-2027", label: "Quizrr Pass Review" },
    {
      href: "/mathongo-99-percentile-refund-scholarship",
      label: "99%ile Refund",
    },
    {
      href: "/when-to-buy-mathongo-test-series-diwali-sale",
      label: "Sale Timing",
    },
    { href: "/about", label: "About" },
  ];

  return (
    <>
      <div className="independence-bar">
        <strong>
          Independent student coupon &amp; JEE analytics guide — not affiliated
          with MathonGo Pvt. Ltd. MathonGo &amp; Quizrr are trademarks of their
          respective owners.
        </strong>
      </div>
      <header className="navbar">
        <div className="nav-inner">
          <Link href="/" className="brand">
            <div className="brand-mark">
              <img
                src="/favicon.svg"
                alt="JEE Codes & Mock Lab Icon"
                width={36}
                height={36}
              />
            </div>
            <span className="brand-label">
              JEE Lab <span className="brand-accent">2027</span>
            </span>
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-label="Toggle Navigation Menu"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`nav-links ${open ? "open" : ""}`}>
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                style={
                  activePath === item.href
                    ? { color: "var(--primary-600)", fontWeight: 800, background: "var(--primary-50)" }
                    : undefined
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/coupon" className="nav-cta">
            Coupon Code <span className="code-chip">{COUPON_CODE}</span> Up to ₹1K Off
          </Link>
        </div>
      </header>
    </>
  );
}

export function MobileFloatingDock({
  ctaHref = "/coupon",
  ctaLabel = "Choose Batch ↗",
}: {
  ctaHref?: string;
  ctaLabel?: string;
}) {
  const { copyText } = useToast();

  return (
    <div id="mobile-bar">
      <div className="mob-info-col">
        <span className="mob-code">{COUPON_CODE}</span>
        <span className="mob-save">Up to ₹1,000 OFF</span>
      </div>
      <div className="mob-actions">
        <button
          type="button"
          className="btn-mob btn-mob-copy"
          onClick={() => copyText(COUPON_CODE)}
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
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          Copy Code
        </button>
        {ctaHref.startsWith("#") ? (
          <a href={ctaHref} className="btn-mob btn-mob-cta">
            {ctaLabel}
          </a>
        ) : (
          <Link href={ctaHref} className="btn-mob btn-mob-cta">
            {ctaLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
