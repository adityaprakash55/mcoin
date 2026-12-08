"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { COUPON_CODE, REFERRAL_LINKS } from "@/lib/siteConfig";

type InputMode = "marks" | "percentile";
type Difficulty = "easy" | "moderate" | "tough";
type Category = "general" | "obc" | "ews" | "sc" | "st";

const PERCENTILE_CURVES: Record<Difficulty, number[]> = {
  easy: [
    0, 5, 15, 30, 50, 65, 76, 84, 90, 94, 96.5, 97.5, 98.3, 98.9, 99.2, 99.5,
    99.7, 99.82, 99.9, 99.95, 99.99,
  ],
  moderate: [
    0, 8, 20, 40, 58, 72, 81, 88, 92, 95, 97, 97.9, 98.5, 99, 99.3, 99.6,
    99.75, 99.87, 99.93, 99.97, 99.99,
  ],
  tough: [
    0, 12, 28, 50, 68, 79, 87, 92, 95, 97, 98, 98.6, 99, 99.3, 99.55, 99.72,
    99.83, 99.9, 99.95, 99.98, 99.99,
  ],
};

const CATEGORY_CONFIG: Record<
  Category,
  { label: string; ratio: number; cutoffPct: number }
> = {
  general: { label: "General (CRL)", ratio: 1, cutoffPct: 93.2 },
  obc: { label: "OBC-NCL", ratio: 0.36, cutoffPct: 79.7 },
  ews: { label: "GEN-EWS", ratio: 0.14, cutoffPct: 81.3 },
  sc: { label: "SC", ratio: 0.15, cutoffPct: 60.1 },
  st: { label: "ST", ratio: 0.075, cutoffPct: 46.7 },
};

function getCollegeTier(percentile: number): { tier: string; advice: string } {
  if (percentile >= 99.7) {
    return {
      tier: "Top 3 NITs (Trichy / Surathkal / Warangal) CSE & IIIT-H",
      advice:
        "Elite top-0.3% bracket. Prioritize JEE Advanced full mocks while locking top NIT CSE backups.",
    };
  }
  if (percentile >= 99.0) {
    return {
      tier: "Top NITs (ECE/EEE/CSE) & IIIT Allahabad / DTU / NSUT",
      advice:
        "Safe 99+ percentile zone! Also eligible for MathonGo's 100% fee refund scholarship.",
    };
  }
  if (percentile >= 97.5) {
    return {
      tier: "Mid NITs (Calicut, Jaipur, Bhopal, Kurukshetra) & Top IIITs",
      advice:
        "Strong JoSAA Round 1–5 prospects. Shaving 4–5 negative guesses can push you into 99%ile.",
    };
  }
  if (percentile >= 94.0) {
    return {
      tier: "Newer NITs, IIITs & Top GFTIs (Core Branches)",
      advice:
        "Competitive state/HS quota & CSAB rounds. Focus on full-length CBT mocks for +25 marks.",
    };
  }
  if (percentile >= 85.0) {
    return {
      tier: "State Engineering Colleges & GFTIs / Private Counselling",
      advice:
        "Target high-yield NCERT Chemistry + Physics PYQs to cross the 95+ percentile threshold.",
    };
  }
  return {
    tier: "Foundation Stage — Focus on Chapter-Wise PYQs",
    advice:
      "Master high-weightage chapters first using chapter-wise tests before full mocks.",
  };
}

export function RankPredictorTool() {
  const [mode, setMode] = useState<InputMode>("marks");
  const [marks, setMarks] = useState(185);
  const [percentileInput, setPercentileInput] = useState("98.80");
  const [difficulty, setDifficulty] = useState<Difficulty>("moderate");
  const [category, setCategory] = useState<Category>("general");
  const [candidates, setCandidates] = useState(1450000);

  const result = useMemo(() => {
    let estPercentile: number;
    if (mode === "marks") {
      const idx = Math.min(20, Math.floor(marks / 15));
      const curve = PERCENTILE_CURVES[difficulty];
      const next = curve[Math.min(20, idx + 1)] ?? curve[idx];
      estPercentile = Math.min(
        99.99,
        curve[idx] + ((marks % 15) / 15) * (next - curve[idx])
      );
    } else {
      const parsed = parseFloat(percentileInput);
      estPercentile = Number.isFinite(parsed)
        ? Math.min(100, Math.max(0, parsed))
        : 95;
    }

    const crlRank = Math.max(
      1,
      Math.round(((100 - estPercentile) / 100) * candidates + 1)
    );
    const bandLow = Math.max(1, Math.round(crlRank * 0.92));
    const bandHigh = Math.max(bandLow + 1, Math.round(crlRank * 1.08));

    const catInfo = CATEGORY_CONFIG[category];
    const catRank =
      category === "general"
        ? crlRank
        : Math.max(1, Math.round(crlRank * catInfo.ratio));

    const advQualified = estPercentile >= catInfo.cutoffPct;
    const college = getCollegeTier(estPercentile);

    return {
      estPercentile: estPercentile.toFixed(2),
      crlRank,
      bandLow,
      bandHigh,
      catRank,
      catLabel: catInfo.label,
      cutoffPct: catInfo.cutoffPct,
      advQualified,
      college,
    };
  }, [mode, marks, percentileInput, difficulty, category, candidates]);

  return (
    <div className="neg-sim-grid" style={{ marginTop: 20 }}>
      {/* Left Controls */}
      <div>
        <div className="tool-card-label">Free Interactive Calculator</div>
        <div className="tool-card-title" style={{ marginBottom: 14 }}>
          JEE Main 2027 Rank Predictor
        </div>

        <div className="seg-control" style={{ marginBottom: 18 }}>
          <button
            type="button"
            className={`seg-btn ${mode === "marks" ? "active" : ""}`}
            onClick={() => setMode("marks")}
          >
            Predict by Marks (0–300)
          </button>
          <button
            type="button"
            className={`seg-btn ${mode === "percentile" ? "active" : ""}`}
            onClick={() => setMode("percentile")}
          >
            Predict by Percentile
          </button>
        </div>

        {mode === "marks" ? (
          <>
            <div className="slider-wrap" style={{ marginBottom: 16 }}>
              <div className="slider-label-row">
                <span className="slider-label">
                  Expected JEE Main Score (out of 300)
                </span>
                <span className="slider-val" id="rankMarksOut">
                  {marks}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={300}
                step={1}
                value={marks}
                onChange={(e) => setMarks(Number(e.target.value))}
                aria-label="Expected JEE Main marks"
              />
            </div>

            <div className="slider-label" style={{ marginBottom: 8 }}>
              Shift Difficulty Level
            </div>
            <div className="seg-control" style={{ marginBottom: 18 }}>
              {(["easy", "moderate", "tough"] as Difficulty[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`seg-btn ${difficulty === d ? "active" : ""}`}
                  onClick={() => setDifficulty(d)}
                >
                  {d.charAt(0).toUpperCase() + d.slice(1)}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div style={{ marginBottom: 18 }}>
            <label
              htmlFor="percentileInput"
              className="slider-label"
              style={{ display: "block", marginBottom: 8 }}
            >
              Enter NTA JEE Main Percentile (0.00 – 100.00)
            </label>
            <input
              id="percentileInput"
              type="number"
              min={0}
              max={100}
              step={0.01}
              value={percentileInput}
              onChange={(e) => setPercentileInput(e.target.value)}
              style={{
                width: "100%",
                minHeight: 46,
                padding: "10px 14px",
                borderRadius: "var(--r-sm)",
                border: "1px solid var(--border-strong)",
                fontFamily: "var(--mono)",
                fontSize: "1.15rem",
                fontWeight: 800,
                color: "var(--primary-600)",
                background: "var(--bg-soft)",
              }}
            />
          </div>
        )}

        <div className="slider-label" style={{ marginBottom: 8 }}>
          Category
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(92px, 1fr))",
            gap: 8,
            marginBottom: 18,
          }}
        >
          {(Object.keys(CATEGORY_CONFIG) as Category[]).map((cat) => (
            <button
              key={cat}
              type="button"
              className={`batch-btn ${category === cat ? "active" : ""}`}
              style={{ textAlign: "center", padding: "10px 8px" }}
              onClick={() => setCategory(cat)}
            >
              {cat === "general" ? "General" : cat.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="slider-label" style={{ marginBottom: 8 }}>
          Expected Unique Candidates (2027)
        </div>
        <div className="seg-control" style={{ marginBottom: 0 }}>
          {[
            { label: "13.5 Lakh", val: 1350000 },
            { label: "14.5 Lakh", val: 1450000 },
            { label: "15.0 Lakh", val: 1500000 },
          ].map((opt) => (
            <button
              key={opt.val}
              type="button"
              className={`seg-btn ${candidates === opt.val ? "active" : ""}`}
              onClick={() => setCandidates(opt.val)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Right Results */}
      <div>
        <div
          className="result-card"
          style={{ marginBottom: 14, textAlign: "left" }}
        >
          <div
            style={{
              fontSize: "0.74rem",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "var(--primary-600)",
            }}
          >
            Predicted All India CRL Rank
          </div>
          <div
            className="result-percentile"
            id="crlRankOut"
            style={{ fontSize: "clamp(2rem, 4vw, 2.7rem)", marginTop: 4 }}
          >
            #{result.crlRank.toLocaleString("en-IN")}
          </div>
          <div
            style={{
              fontSize: "0.84rem",
              color: "var(--ink-soft)",
              marginTop: 4,
              fontWeight: 600,
            }}
          >
            Expected Range: #{result.bandLow.toLocaleString("en-IN")} – #
            {result.bandHigh.toLocaleString("en-IN")}
          </div>
        </div>

        <div className="neg-stats-grid" style={{ marginTop: 0 }}>
          <div className="neg-stat-box">
            <div className="neg-stat-label">Estimated Percentile</div>
            <div className="neg-stat-val gross">{result.estPercentile}%ile</div>
            <div style={{ fontSize: "0.74rem", color: "var(--muted)", marginTop: 2 }}>
              {mode === "marks" ? `${difficulty} shift curve` : "Direct NTA input"}
            </div>
          </div>

          <div className="neg-stat-box">
            <div className="neg-stat-label">
              {category === "general" ? "CRL Rank" : `${result.catLabel} Rank`}
            </div>
            <div className="neg-stat-val net">
              ~#{result.catRank.toLocaleString("en-IN")}
            </div>
            <div style={{ fontSize: "0.74rem", color: "var(--muted)", marginTop: 2 }}>
              {category === "general"
                ? "Common Rank List"
                : "Estimated category rank"}
            </div>
          </div>
        </div>

        <div
          className={`neg-advice-banner ${
            result.advQualified ? "clean" : "warning"
          }`}
          style={{ marginTop: 14 }}
        >
          <strong>
            {result.advQualified
              ? "✓ JEE Advanced 2027 Eligible:"
              : "⚠ Below Typical JEE Advanced Cutoff:"}
          </strong>{" "}
          {result.catLabel} recent qualifying cutoff is ~{result.cutoffPct}
          %ile. <strong>Target Colleges:</strong> {result.college.tier}.{" "}
          {result.college.advice}
        </div>

        <div className="calc-action-buttons" style={{ marginTop: 14 }}>
          <a
            href={REFERRAL_LINKS.jeeMain}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="btn-calc-action btn-calc-direct"
          >
            Boost Rank with Quizrr ({COUPON_CODE}) ↗
          </a>
          <Link href="/coupon" className="btn-calc-action btn-calc-copy">
            View All Coupon Offers →
          </Link>
        </div>
      </div>
    </div>
  );
}
