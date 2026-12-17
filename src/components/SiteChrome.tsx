"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BATCH_PACKAGES, COUPON_CODE, REFERRAL_LINKS } from "@/lib/siteConfig";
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

const DROPDOWN_ICONS: Record<string, string> = {
  "jee-main": "https://cdn.mathongo.com/homepage/assets/img/exams/jee_main.webp",
  "jee-combo": "https://cdn.mathongo.com/homepage/assets/img/exams/jee_advanced.webp",
  "quizrr-pass": "https://cdn.mathongo.com/homepage/assets/img/exams/bitsat.webp",
  neet: "https://cdn.mathongo.com/homepage/assets/img/exams/neet.webp",
};

function TestSeriesDropdown({ onNavigate }: { onNavigate: () => void }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div
      className="nav-dropdown-wrap"
      onMouseLeave={() => setDropdownOpen(false)}
    >
      <button
        type="button"
        className="nav-link nav-dropdown-trigger"
        aria-expanded={dropdownOpen}
        onClick={() => setDropdownOpen((prev) => !prev)}
      >
        Test Series <span aria-hidden="true">▾</span>
      </button>

      <div className={`nav-dropdown-menu ${dropdownOpen ? "open" : ""}`}>
        {BATCH_PACKAGES.map((pkg) => (
          <a
            key={pkg.key}
            href={pkg.referralLink}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="nav-dropdown-item"
            onClick={() => {
              setDropdownOpen(false);
              onNavigate();
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <img
                src={DROPDOWN_ICONS[pkg.key] || DROPDOWN_ICONS["jee-main"]}
                alt={pkg.shortLabel}
                width={28}
                height={28}
                style={{ borderRadius: 6, objectFit: "contain" }}
              />
              <span>
                <span className="nav-dropdown-title">{pkg.shortLabel}</span>
                <span className="nav-dropdown-sub">
                  {pkg.testCountLabel} · Net {pkg.net}
                </span>
              </span>
            </span>
            <span className="nav-dropdown-badge">{pkg.discountPill}</span>
          </a>
        ))}
        <a
          href={REFERRAL_LINKS.jeeCombo}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="nav-dropdown-item"
          onClick={() => {
            setDropdownOpen(false);
            onNavigate();
          }}
        >
          <span>
            <span className="nav-dropdown-title">JEE Advanced 2027</span>
            <span className="nav-dropdown-sub">Paper 1 &amp; 2 Mocks</span>
          </span>
          <span className="nav-dropdown-badge">₹500 OFF</span>
        </a>
        <a
          href={REFERRAL_LINKS.quizrrPass}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="nav-dropdown-item"
          onClick={() => {
            setDropdownOpen(false);
            onNavigate();
          }}
        >
          <span>
            <span className="nav-dropdown-title">
              BITSAT / MHT CET / UGEE / WBJEE
            </span>
            <span className="nav-dropdown-sub">
              Included in Quizrr Pass (13 Exams)
            </span>
          </span>
          <span className="nav-dropdown-badge">₹1,000 OFF</span>
        </a>
      </div>
    </div>
  );
}

export function HomeNavbar() {
  const [open, setOpen] = useState(false);
  const { copyText } = useToast();

  const closeNav = () => setOpen(false);

  return (
    <>
      <div className="hello-bar">
        <Link href="/coupon">
          <span>
            Quizrr 2027 Test Series Offer Live: Apply Coupon{" "}
            <span className="hello-bar-pill">{COUPON_CODE}</span> for up to
            ₹1,000 Extra OFF &amp; 99%ile 100% Fee Refund &rarr;
          </span>
        </Link>
      </div>

      <header className="navbar">
        <div className="nav-inner">
          <Link href="/" className="brand" aria-label="MathonGo home">
            <img
              src="https://cdn.mathongo.com/homepage/assets/img/brand/logo.svg"
              alt="MathonGo"
              width={148}
              height={36}
              style={{ height: 34, width: "auto" }}
            />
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
            <TestSeriesDropdown onNavigate={closeNav} />
            <a href="#courses" className="nav-link" onClick={closeNav}>
              Courses
            </a>
            <a href="#results" className="nav-link" onClick={closeNav}>
              Results
            </a>
            <a href="#pyq-books" className="nav-link" onClick={closeNav}>
              Free Resources
            </a>
            <Link
              href="/jee-main-rank-predictor"
              className="nav-link"
              onClick={closeNav}
            >
              Rank Predictor
            </Link>
            <Link
              href="/coupon"
              className="nav-link nav-link-dir"
              onClick={closeNav}
            >
              MathonGo Coupons →
            </Link>
          </nav>

          <button
            type="button"
            className="nav-cta"
            onClick={() => copyText(COUPON_CODE)}
          >
            Code <span className="code-chip">{COUPON_CODE}</span> Up to ₹1K Off
          </button>
        </div>
      </header>
    </>
  );
}

export function SubpageNavbar({ activePath }: { activePath: string }) {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "MathonGo Home" },
    { href: "/coupon", label: "MathonGo Coupons" },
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
  ];

  return (
    <>
      <div className="hello-bar">
        <Link href="/coupon">
          <span>
            Verified Quizrr 2027 Coupon{" "}
            <span className="hello-bar-pill">{COUPON_CODE}</span> — Up to ₹1,000
            Extra OFF on JEE, BITSAT &amp; NEET &rarr;
          </span>
        </Link>
      </div>

      <header className="navbar">
        <div className="nav-inner">
          <Link href="/" className="brand" aria-label="MathonGo home">
            <img
              src="https://cdn.mathongo.com/homepage/assets/img/brand/logo.svg"
              alt="MathonGo"
              width={148}
              height={36}
              style={{ height: 34, width: "auto" }}
            />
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
            <TestSeriesDropdown onNavigate={() => setOpen(false)} />
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                style={
                  activePath === item.href
                    ? {
                        color: "var(--primary-600)",
                        fontWeight: 800,
                        background: "var(--primary-50)",
                      }
                    : undefined
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/coupon" className="nav-cta">
            MathonGo Coupons <span className="code-chip">{COUPON_CODE}</span>
          </Link>
        </div>
      </header>
    </>
  );
}

export function MobileFloatingDock({
  ctaHref = "/coupon",
  ctaLabel = "MathonGo Coupons ↗",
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
