"use client";

import React, { useMemo, useState } from "react";

type Difficulty = "easy" | "moderate" | "tough";

const PERCENTILE_DATA: Record<Difficulty, { curve: number[] }> = {
  easy: {
    curve: [
      0, 5, 15, 30, 50, 65, 76, 84, 90, 94, 96.5, 97.5, 98.3, 98.9, 99.2, 99.5,
      99.7, 99.82, 99.9, 99.95, 99.99,
    ],
  },
  moderate: {
    curve: [
      0, 8, 20, 40, 58, 72, 81, 88, 92, 95, 97, 97.9, 98.5, 99, 99.3, 99.6,
      99.75, 99.87, 99.93, 99.97, 99.99,
    ],
  },
  tough: {
    curve: [
      0, 12, 28, 50, 68, 79, 87, 92, 95, 97, 98, 98.6, 99, 99.3, 99.55, 99.72,
      99.83, 99.9, 99.95, 99.98, 99.99,
    ],
  },
};

const TIER_DATA = [
  {
    max: 50,
    tier: "Below qualification threshold",
    advice: "Start from basics — NCERT + chapter-wise tests daily.",
  },
  {
    max: 80,
    tier: "State NIT (lower rank cutoff)",
    advice:
      "Focus on accuracy in strong chapters before attempting full mocks.",
  },
  {
    max: 110,
    tier: "NIT Bhopal / NIT Rourkela Range",
    advice: "Work on speed — time per question must come down significantly.",
  },
  {
    max: 140,
    tier: "NIT Warangal / IIIT Allahabad Range",
    advice: "Chapter-wise PYQ drilling for Physics errors is key priority.",
  },
  {
    max: 165,
    tier: "NIT Trichy / IIIT Hyderabad Range",
    advice:
      "Focus on full-length CBT mocks for exam stamina and question order strategy.",
  },
  {
    max: 190,
    tier: "IIT (JEE Advanced eligible) Range",
    advice: "Work on JEE Advanced level questions in Maths and Physics.",
  },
  {
    max: 220,
    tier: "99%ile Zone — NIT/IIIT Top Branches",
    advice:
      "Refine time management — you are exam-ready. Attempt full series under timed conditions.",
  },
  {
    max: 300,
    tier: "99.9%ile+ — Top IIT CSE / EE Range",
    advice:
      "Elite territory — maintain consistency and attempt JEE Advanced series.",
  },
];

export function PercentileEstimator() {
  const [score, setScore] = useState(150);
  const [diff, setDiff] = useState<Difficulty>("easy");

  const { displayPercentile, tierEntry } = useMemo(() => {
    const idx = Math.min(20, Math.floor(score / 15));
    const curve = PERCENTILE_DATA[diff].curve;
    const next = curve[Math.min(20, idx + 1)] ?? curve[idx];
    const pct = curve[idx] + ((score % 15) / 15) * (next - curve[idx]);
    const entry =
      TIER_DATA.find((t) => score <= t.max) || TIER_DATA[TIER_DATA.length - 1];
    return {
      displayPercentile: Math.min(99.99, pct).toFixed(1),
      tierEntry: entry,
    };
  }, [score, diff]);

  return (
    <div className="tool-card">
      <div className="tool-card-label">Interactive Tool #1</div>
      <div className="tool-card-title">Mock Score → Percentile Estimator</div>

      <div className="slider-wrap">
        <div className="slider-label-row">
          <span className="slider-label">Average Mock Score (out of 300)</span>
          <span className="slider-val" id="scoreDisplay">
            {score}
          </span>
        </div>
        <input
          type="range"
          id="scoreSlider"
          min={0}
          max={300}
          value={score}
          step={1}
          onChange={(e) => setScore(Number(e.target.value))}
          aria-label="Mock score selector"
        />
      </div>

      <div className="slider-label" style={{ marginBottom: 8 }}>
        Shift Difficulty
      </div>
      <div className="seg-control">
        {(["easy", "moderate", "tough"] as Difficulty[]).map((d) => (
          <button
            key={d}
            type="button"
            className={`seg-btn ${diff === d ? "active" : ""}`}
            onClick={() => setDiff(d)}
          >
            {d.charAt(0).toUpperCase() + d.slice(1)}
          </button>
        ))}
      </div>

      <div className="result-card">
        <div className="result-percentile" id="percentileOut">
          {displayPercentile}
        </div>
        <div className="result-label">Estimated JEE Main Percentile</div>
        <div className="result-tier" id="tierOut">
          {tierEntry.tier}
        </div>
        <div className="result-advice" id="adviceOut">
          {tierEntry.advice}
        </div>
      </div>
    </div>
  );
}
