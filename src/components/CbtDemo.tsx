"use client";

import React, { useEffect, useState } from "react";

const OPTIONS = [
  { label: "A", text: "2 m/s²", isCorrect: false },
  { label: "B", text: "20 m/s²", isCorrect: true },
  { label: "C", text: "50 m/s²", isCorrect: false },
  { label: "D", text: "10 m/s²", isCorrect: false },
];

export function CbtDemo() {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [timerSecs, setTimerSecs] = useState(179);

  useEffect(() => {
    if (submitted) return;
    const id = setInterval(() => {
      setTimerSecs((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [submitted]);

  const mm = String(Math.floor(timerSecs / 60)).padStart(2, "0");
  const ss = String(timerSecs % 60).padStart(2, "0");

  const handleSubmit = () => {
    if (!selected || submitted) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setSelected(null);
    setTimerSecs(179);
  };

  return (
    <div className="cbt-card">
      <div className="cbt-top">
        <div className="cbt-top-left">
          <div className="cbt-status">
            <span className="cbt-status-dot" /> Live Demo
          </div>
          <span className="cbt-label">JEE Main 2027 · Physics · Section A</span>
        </div>
        <div className="cbt-timer" id="cbtTimer">
          {mm}:{ss}
        </div>
      </div>

      <div className="cbt-body">
        <div className="cbt-q-num">Question 1 of 1 · +4 / &minus;1</div>
        <div className="cbt-q-text">
          A particle moves in a circle of radius 5 m with constant speed 10 m/s.
          What is the magnitude of centripetal acceleration?
        </div>

        <div className="cbt-options" id="cbtOptions">
          {OPTIONS.map((opt) => {
            let cls = "cbt-opt";
            if (submitted) {
              if (opt.isCorrect) cls += " correct";
              else if (selected === opt.label) cls += " wrong";
            } else if (selected === opt.label) {
              cls += " selected";
            }

            return (
              <div
                key={opt.label}
                role="button"
                tabIndex={0}
                className={cls}
                onClick={() => {
                  if (!submitted) setSelected(opt.label);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && !submitted) {
                    e.preventDefault();
                    setSelected(opt.label);
                  }
                }}
              >
                <span className="opt-label">{opt.label}</span> {opt.text}
              </div>
            );
          })}
        </div>

        {submitted && (
          <div className="cbt-result-box" id="cbtResult">
            {selected === "B" ? (
              <>
                ✓ Correct! Centripetal acceleration = v²/r = (10)²/5 ={" "}
                <strong>20 m/s²</strong>. Option B is correct. Marks awarded:
                +4.
              </>
            ) : (
              <>
                ✗ Incorrect (Selected {selected}). Centripetal acceleration =
                v²/r = (10)²/5 = <strong>20 m/s²</strong>. Option B is correct.
                Marks: &minus;1.
              </>
            )}
          </div>
        )}
      </div>

      <div className="cbt-foot">
        <span className="cbt-marking">
          Marking: +4 Correct / &minus;1 Wrong / 0 Skipped
        </span>
        <div className="cbt-actions">
          <button
            type="button"
            className="btn-cbt btn-cbt-next"
            onClick={handleReset}
          >
            ↺ Reset
          </button>
          <button
            type="button"
            className="btn-cbt btn-cbt-submit"
            onClick={handleSubmit}
          >
            Submit Answer
          </button>
        </div>
      </div>
    </div>
  );
}
