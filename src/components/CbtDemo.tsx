"use client";

import React, { useEffect, useState } from "react";

interface CbtQuestion {
  id: number;
  subject: "Physics" | "Chemistry" | "Mathematics";
  prompt: string;
  options: { label: string; text: string; isCorrect: boolean }[];
  explanation: string;
}

const QUESTIONS: CbtQuestion[] = [
  {
    id: 1,
    subject: "Physics",
    prompt:
      "A uniform solid sphere of mass M and radius R rolls without slipping down an inclined plane of angle θ. What is its linear acceleration down the incline?",
    options: [
      { label: "A", text: "(5/7) g sin θ", isCorrect: true },
      { label: "B", text: "(2/3) g sin θ", isCorrect: false },
      { label: "C", text: "(1/2) g sin θ", isCorrect: false },
      { label: "D", text: "(3/5) g sin θ", isCorrect: false },
    ],
    explanation:
      "For pure rolling, a = g sin θ / (1 + I/(MR²)). For a solid sphere, I = (2/5)MR², so a = g sin θ / (1 + 2/5) = (5/7) g sin θ.",
  },
  {
    id: 2,
    subject: "Chemistry",
    prompt:
      "For an ideal gas undergoing a reversible isothermal expansion from volume V₁ to V₂ at temperature T, which thermodynamic relation is correct?",
    options: [
      { label: "A", text: "ΔU > 0 and q = 0", isCorrect: false },
      { label: "B", text: "ΔU = 0 and q = nRT ln(V₂/V₁)", isCorrect: true },
      { label: "C", text: "ΔH = nRT ln(V₂/V₁) and w = 0", isCorrect: false },
      { label: "D", text: "ΔS = 0 and ΔG = 0", isCorrect: false },
    ],
    explanation:
      "For an ideal gas, internal energy U depends only on temperature, so ΔU = 0 in an isothermal process. By the first law, q = −w = nRT ln(V₂/V₁).",
  },
  {
    id: 3,
    subject: "Mathematics",
    prompt:
      "If the sum of the first n terms of an arithmetic progression is Sₙ = 3n² + 5n, what is the common difference of the AP?",
    options: [
      { label: "A", text: "3", isCorrect: false },
      { label: "B", text: "5", isCorrect: false },
      { label: "C", text: "6", isCorrect: true },
      { label: "D", text: "8", isCorrect: false },
    ],
    explanation:
      "Since Sₙ = (d/2)n² + (a − d/2)n, comparing the n² coefficient gives d/2 = 3, hence common difference d = 6 (a₁ = 8, a₂ = 14).",
  },
];

export function CbtDemo() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [marked, setMarked] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timerSecs, setTimerSecs] = useState(300);

  useEffect(() => {
    if (submitted) return;
    const id = setInterval(() => {
      setTimerSecs((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [submitted]);

  const q = QUESTIONS[currentIdx];
  const selected = answers[q.id] ?? null;

  const mm = String(Math.floor(timerSecs / 60)).padStart(2, "0");
  const ss = String(timerSecs % 60).padStart(2, "0");

  const totalScore = QUESTIONS.reduce((sum, item) => {
    const picked = answers[item.id];
    if (!picked) return sum;
    const correctOpt = item.options.find((o) => o.isCorrect)?.label;
    return sum + (picked === correctOpt ? 4 : -1);
  }, 0);

  const handleSelect = (label: string) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [q.id]: label }));
  };

  const handleToggleMark = () => {
    if (submitted) return;
    setMarked((prev) => ({ ...prev, [q.id]: !prev[q.id] }));
  };

  const handleReset = () => {
    setSubmitted(false);
    setAnswers({});
    setMarked({});
    setCurrentIdx(0);
    setTimerSecs(300);
  };

  return (
    <div className="cbt-card">
      <div className="cbt-top">
        <div className="cbt-top-left">
          <div className="cbt-status">
            <span className="cbt-status-dot" /> Live NTA CBT
          </div>
          <span className="cbt-label">
            JEE Main 2027 · {q.subject} · Q{q.id} of {QUESTIONS.length}
          </span>
        </div>
        <div className="cbt-timer" id="cbtTimer">
          {mm}:{ss}
        </div>
      </div>

      <div className="cbt-body">
        {/* Subject & Palette Switcher */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            marginBottom: 16,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {QUESTIONS.map((item, idx) => {
              const isActive = idx === currentIdx;
              const isAnswered = Boolean(answers[item.id]);
              const isMarked = Boolean(marked[item.id]);
              let bg = "var(--bg-soft)";
              let color = "var(--ink-soft)";
              let border = "1px solid var(--border-strong)";

              if (isMarked) {
                bg = "var(--purple-bg)";
                color = "var(--purple)";
                border = "1px solid var(--purple)";
              } else if (isAnswered) {
                bg = "var(--green-bg)";
                color = "var(--green)";
                border = "1px solid var(--green-border)";
              }
              if (isActive) {
                border = "2px solid var(--primary-500)";
                color = "var(--primary-700)";
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 8,
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    background: bg,
                    color,
                    border,
                  }}
                >
                  Q{item.id} · {item.subject}
                </button>
              );
            })}
          </div>

          {!submitted && (
            <button
              type="button"
              onClick={handleToggleMark}
              style={{
                padding: "6px 11px",
                borderRadius: 8,
                fontSize: "0.76rem",
                fontWeight: 700,
                cursor: "pointer",
                background: marked[q.id] ? "var(--purple-bg)" : "#fff",
                color: marked[q.id] ? "var(--purple)" : "var(--ink-soft)",
                border: "1px solid var(--border-strong)",
              }}
            >
              {marked[q.id] ? "★ Marked for Review" : "☆ Mark for Review"}
            </button>
          )}
        </div>

        <div className="cbt-q-num">
          Question {q.id} of {QUESTIONS.length} · {q.subject} · +4 / &minus;1
        </div>
        <div className="cbt-q-text">{q.prompt}</div>

        <div className="cbt-options" id="cbtOptions">
          {q.options.map((opt) => {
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
                onClick={() => handleSelect(opt.label)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(opt.label);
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
            <strong>
              Total Mini-Mock Score: {totalScore} / {QUESTIONS.length * 4}
            </strong>{" "}
            &middot; {q.explanation}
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
          {currentIdx < QUESTIONS.length - 1 && (
            <button
              type="button"
              className="btn-cbt btn-cbt-next"
              onClick={() => setCurrentIdx((i) => Math.min(QUESTIONS.length - 1, i + 1))}
            >
              Next Q &rarr;
            </button>
          )}
          <button
            type="button"
            className="btn-cbt btn-cbt-submit"
            onClick={() => setSubmitted(true)}
          >
            {submitted ? "Scored ✓" : "Submit Mini-Mock"}
          </button>
        </div>
      </div>
    </div>
  );
}
