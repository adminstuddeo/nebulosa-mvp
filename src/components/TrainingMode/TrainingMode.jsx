"use client";

import { useState } from "react";
import { QUESTIONS, NODES, MOD } from "@/constants/nebulosa-data";
import { shuffle } from "@/lib/utils";

export default function TrainingMode({ onFinish, theme, onCycleTheme }) {
  const [qi, setQi] = useState(0);
  const [answers, setAnswers] = useState({});
  const [sel, setSel] = useState(null);
  const [showResult, setShowResult] = useState(false);
  // Shuffle question order AND option order per question at mount
  const [prepared] = useState(() => {
    const qs = shuffle(QUESTIONS);
    return qs.map(q => ({ ...q, shuffledOpts: shuffle(q.opts) }));
  });

  const total = prepared.length;
  const current = prepared[qi];
  const progress = qi / total;

  const pick = (optText) => {
    if (showResult) return;
    setSel(optText);
    setShowResult(true);
    const correct = optText === current.answer;
    setAnswers(prev => {
      const node = current.node;
      const existing = prev[node] || { correct: 0, total: 0 };
      return { ...prev, [node]: { correct: existing.correct + (correct ? 1 : 0), total: existing.total + 1 } };
    });
  };

  const next = () => {
    if (qi + 1 >= total) {
      onFinish(answers);
    } else {
      setSel(null);
      setShowResult(false);
      setQi(qi + 1);
    }
  };

  const isCorrect = sel === current.answer;

  // Studdeo palette — dark / fullDark / light
  const isLight = theme === "light";
  const isFull = theme === "fullDark";
  const brandPrimary = "#2C216D";

  const bgPage = isLight ? "#FFFFFF" : isFull ? "#000000" : "#110E24";
  const textMain = isLight ? "#2C216D" : "#FFFFFF";
  const textDim = isLight ? "#8578AC" : isFull ? "rgba(255,255,255,0.30)" : "rgba(255,255,255,0.38)";
  const borderSubtle = isLight ? "rgba(44,33,109,0.08)" : isFull ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.06)";
  const optBg = isLight ? "rgba(44,33,109,0.03)" : isFull ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.03)";
  const optBd = isLight ? "rgba(44,33,109,0.1)" : isFull ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.07)";
  const optText = isLight ? "#4A4270" : isFull ? "rgba(255,255,255,0.75)" : "#E0DAF0";
  const optHoverBg = isLight ? "rgba(44,33,109,0.07)" : isFull ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.07)";
  const optHoverBd = isLight ? "rgba(44,33,109,0.18)" : isFull ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.14)";
  const optIdxBg = isLight ? "rgba(44,33,109,0.06)" : isFull ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.05)";
  const optIdxColor = isLight ? "#8578AC" : isFull ? "rgba(255,255,255,0.35)" : "#8578AC";
  const dimmedOpt = isLight ? "#B0A6CC" : isFull ? "rgba(255,255,255,0.20)" : "#475569";
  const progressBg = isLight ? "rgba(44,33,109,0.08)" : isFull ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.06)";
  const continueGradA = isLight ? "rgba(44,33,109,0.06)" : isFull ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.08)";
  const continueGradB = isLight ? "rgba(44,33,109,0.03)" : isFull ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.04)";
  const continueHoverA = isLight ? "rgba(44,33,109,0.1)" : isFull ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.12)";
  const continueHoverB = isLight ? "rgba(44,33,109,0.05)" : isFull ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.06)";
  const toggleBorder = isLight ? "1.5px solid rgba(44,33,109,0.15)" : isFull ? "1.5px solid rgba(255,255,255,0.08)" : "1.5px solid rgba(255,255,255,0.12)";
  const toggleBg = isLight ? "rgba(44,33,109,0.06)" : isFull ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.06)";
  const toggleColor = isLight ? brandPrimary : "#FFFFFF";
  const toggleLabel = theme === "dark" ? "● Full Dark" : isFull ? "☀ Claro" : "☾ Oscuro";
  const correctColor = isLight ? "#16a34a" : "#86efac";
  const incorrectColor = isLight ? "#dc2626" : "#fca5a5";

  return (
    <div style={{ minHeight: "100vh", background: bgPage, color: textMain, fontFamily: "'Montserrat',-apple-system,system-ui,sans-serif", display: "flex", flexDirection: "column", transition: "background-color 0.25s ease, color 0.25s ease" }}>
      {/* Theme toggle */}
      <button onClick={onCycleTheme} style={{
        position: "fixed", top: 16, right: 16, zIndex: 50,
        display: "inline-flex", alignItems: "center", gap: 6,
        height: 36, padding: "0 14px", borderRadius: 8,
        border: toggleBorder, background: toggleBg, color: toggleColor,
        fontSize: 13, fontWeight: 600, cursor: "pointer",
        transition: "all 0.2s ease",
      }}>
        {toggleLabel}
      </button>

      {/* Top bar */}
      <div style={{ padding: "16px 24px", borderBottom: `1px solid ${borderSubtle}`, display: "flex", alignItems: "center", gap: 16, flexShrink: 0 }}>
        <div style={{ flex: 1 }}>
          <div style={{ height: 4, background: progressBg, borderRadius: 2, overflow: "hidden" }}>
            <div style={{ height: "100%", background: "linear-gradient(90deg, #2C216D, #FFB703)", width: `${progress * 100}%`, transition: "width 0.4s cubic-bezier(.4,0,.2,1)", borderRadius: 2 }} />
          </div>
        </div>
        <div style={{ fontSize: 13, color: textDim, fontWeight: 600, minWidth: 70, textAlign: "right" }}>
          {qi + 1} / {total}
        </div>
      </div>

      {/* Card */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 20px" }}>
        <div style={{ maxWidth: 560, width: "100%" }}>
          {/* Question */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: MOD[NODES.find(n => n.id === current.node)?.group]?.hex || textDim, textTransform: "uppercase", marginBottom: 10, opacity: 0.7 }}>
              {NODES.find(n => n.id === current.node)?.name}
            </div>
            <div style={{ fontSize: 20, fontWeight: 600, color: textMain, lineHeight: 1.6 }}>
              {current.q}
            </div>
          </div>

          {/* Options */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {current.shuffledOpts.map((opt, i) => {
              let bg = optBg;
              let bd = optBd;
              let cl = optText;
              let icon = null;

              if (showResult) {
                if (opt === current.answer) {
                  bg = "rgba(34,197,94,0.12)"; bd = "rgba(34,197,94,0.35)"; cl = correctColor; icon = "✓";
                } else if (opt === sel) {
                  bg = "rgba(239,68,68,0.12)"; bd = "rgba(239,68,68,0.35)"; cl = incorrectColor; icon = "✗";
                } else {
                  cl = dimmedOpt;
                }
              }

              return (
                <button key={i} onClick={() => pick(opt)} style={{
                  background: bg, border: `1px solid ${bd}`, borderRadius: 14,
                  padding: "16px 20px", textAlign: "left", fontSize: 16, color: cl,
                  cursor: showResult ? "default" : "pointer", transition: "all 0.25s",
                  fontWeight: 500, display: "flex", alignItems: "center", gap: 12,
                  position: "relative",
                }}
                  onMouseEnter={e => { if (!showResult) { e.currentTarget.style.background = optHoverBg; e.currentTarget.style.borderColor = optHoverBd; } }}
                  onMouseLeave={e => { if (!showResult) { e.currentTarget.style.background = bg; e.currentTarget.style.borderColor = bd; } }}
                >
                  <span style={{ width: 28, height: 28, borderRadius: 8, background: showResult && opt === current.answer ? "rgba(34,197,94,0.2)" : showResult && opt === sel ? "rgba(239,68,68,0.2)" : optIdxBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: showResult && opt === current.answer ? "#22c55e" : showResult && opt === sel ? "#ef4444" : optIdxColor, flexShrink: 0 }}>
                    {icon || String.fromCharCode(65 + i)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Continue button */}
          {showResult && (
            <div style={{ marginTop: 24, animation: "fu .3s ease" }}>
              <div style={{ fontSize: 14, color: isCorrect ? "#22c55e" : "#ef4444", fontWeight: 600, marginBottom: 16, textAlign: "center" }}>
                {isCorrect ? "✓ Correcto" : "✗ Incorrecto"}
              </div>
              <button onClick={next} style={{
                width: "100%", padding: "16px", borderRadius: 14, border: "none",
                background: `linear-gradient(135deg, ${continueGradA}, ${continueGradB})`,
                color: textMain, fontSize: 16, fontWeight: 700, cursor: "pointer",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.background = `linear-gradient(135deg, ${continueHoverA}, ${continueHoverB})`}
                onMouseLeave={e => e.currentTarget.style.background = `linear-gradient(135deg, ${continueGradA}, ${continueGradB})`}
              >
                {qi + 1 >= total ? "Ver radiografía →" : "Siguiente →"}
              </button>
            </div>
          )}
        </div>
      </div>
      <style>{`@keyframes fu{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
}
