"use client";

import React, { useState } from "react";

export function NegativeMarkingSim() {
  const [correct, setCorrect] = useState(45);
  const [wrong, setWrong] = useState(12);

  const handleCorrectChange = (val: number) => {
    setCorrect(val);
    if (val + wrong > 75) {
      setWrong(75 - val);
    }
  };

  const handleWrongChange = (val: number) => {
    if (correct + val > 75) {
      setWrong(75 - correct);
    } else {
      setWrong(val);
    }
  };

  const unattempted = Math.max(0, 75 - (correct + wrong));
  const gross = correct * 4;
  const penalty = wrong * 1;
  const net = gross - penalty;
  const sacrificed = wrong * 4 + penalty;
  const lostRanks = Math.min(65000, Math.round(wrong * 1150));

  return (
    <div className="neg-sim-grid">
      <div>
        <div className="slider-wrap" style={{ marginBottom: 20 }}>
          <div className="slider-label-row">
            <span className="slider-label">Correct Questions (+4 Marks Each)</span>
            <span
              className="slider-val"
              id="correctDisplay"
              style={{ color: "var(--green)" }}
            >
              {correct}
            </span>
          </div>
          <input
            type="range"
            id="correctSlider"
            min={0}
            max={75}
            value={correct}
            step={1}
            onChange={(e) => handleCorrectChange(Number(e.target.value))}
            aria-label="Correct attempts selector"
          />
        </div>

        <div className="slider-wrap">
          <div className="slider-label-row">
            <span className="slider-label">
              Incorrect / Guessed Questions (-1 Penalty Mark)
            </span>
            <span
              className="slider-val"
              id="wrongDisplay"
              style={{ color: "var(--red)" }}
            >
              {wrong}
            </span>
          </div>
          <input
            type="range"
            id="wrongSlider"
            min={0}
            max={75}
            value={wrong}
            step={1}
            onChange={(e) => handleWrongChange(Number(e.target.value))}
            aria-label="Incorrect attempts selector"
          />
        </div>

        <div
          style={{
            marginTop: 16,
            fontSize: "0.86rem",
            color: "var(--ink-soft)",
          }}
        >
          Unattempted:{" "}
          <span
            id="unattemptedDisplay"
            style={{ fontWeight: 800, color: "var(--ink)" }}
          >
            {unattempted}
          </span>{" "}
          / 75 questions (0 marks deducted)
        </div>
      </div>

      <div>
        <div className="neg-stats-grid">
          <div className="neg-stat-box">
            <div className="neg-stat-label">Gross Raw Marks</div>
            <div className="neg-stat-val gross" id="grossOut">
              {gross}
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: 2 }}>
              {correct} &times; 4 marks
            </div>
          </div>

          <div className="neg-stat-box">
            <div className="neg-stat-label">Negative Deduction</div>
            <div className="neg-stat-val penalty" id="penaltyOut">
              {penalty > 0 ? `-${penalty}` : "0"}
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: 2 }}>
              {wrong} &times; -1 penalty
            </div>
          </div>

          <div className="neg-stat-box">
            <div className="neg-stat-label">Final Net Score</div>
            <div className="neg-stat-val net" id="netScoreOut">
              {net}
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: 2 }}>
              out of 300
            </div>
          </div>

          <div className="neg-stat-box">
            <div className="neg-stat-label">Marks Sacrificed</div>
            <div className="neg-stat-val sacrificed" id="sacrificedOut">
              {sacrificed}
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: 2 }}>
              {penalty} lost + {wrong * 4} missed
            </div>
          </div>
        </div>

        {wrong === 0 ? (
          <div className="neg-advice-banner clean" id="negAdviceOut">
            Zero negative deductions! Flawless accuracy preserved all{" "}
            <strong>{gross} marks</strong> (approx net score {net}/300).
          </div>
        ) : (
          <div className="neg-advice-banner warning" id="negAdviceOut">
            Negative marking dragged your score from <strong>{gross}</strong>{" "}
            down to <strong>{net}</strong> (&minus;{penalty} penalty, plus{" "}
            {wrong * 4} marks missed opportunity) — sacrificing an estimated{" "}
            <strong>~{lostRanks.toLocaleString()} All India Ranks</strong> on
            typical moderate shifts.
          </div>
        )}
      </div>
    </div>
  );
}
