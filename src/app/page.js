"use client";

import { useState } from "react";
import { NODES } from "@/constants/nebulosa-data";
import Home from "@/components/Home/Home";
import TrainingMode from "@/components/TrainingMode/TrainingMode";
import ResultsMap from "@/components/ResultsMap/ResultsMap";

export default function Page() {
  const [phase, setPhase] = useState("home");
  const [scores, setScores] = useState({});
  const [theme, setTheme] = useState("dark"); // "dark" | "fullDark" | "light"

  const cycleTheme = () => setTheme(prev =>
    prev === "dark" ? "fullDark" : prev === "fullDark" ? "light" : "dark"
  );

  const handleFinish = (answers) => {
    const nodeScores = {};
    NODES.forEach(n => { nodeScores[n.id] = null; });
    Object.entries(answers).forEach(([nodeId, data]) => {
      nodeScores[nodeId] = Math.round((data.correct / data.total) * 100);
    });
    setScores(nodeScores);
    setPhase("results");
  };

  const handleRetrain = () => {
    setScores({});
    setPhase("training");
  };

  if (phase === "home") return <Home onStart={() => setPhase("training")} theme={theme} onCycleTheme={cycleTheme} />;
  if (phase === "training") return <TrainingMode onFinish={handleFinish} theme={theme} onCycleTheme={cycleTheme} />;
  return <ResultsMap scores={scores} onRetrain={handleRetrain} theme={theme} onCycleTheme={cycleTheme} />;
}
