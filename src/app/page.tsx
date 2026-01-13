"use client";

import { useState } from "react";
import SetupForm from "@/components/SetupForm";
import ResultView from "@/components/ResultView";
import {
  PlayerRequest,
  PlayerResult,
  generateQuests,
} from "@/utils/gachaSystem";
import styles from "./page.module.css";

type Step = "setup" | "result";

export default function Home() {
  const [step, setStep] = useState<Step>("setup");
  const [results, setResults] = useState<PlayerResult[]>([]);

  const handleGenerate = (players: PlayerRequest[]) => {
    // Generate quests
    const generated = generateQuests(players);
    setResults(generated);
    setStep("result");
  };

  const handleReset = () => {
    setStep("setup");
    setResults([]);
  };

  return (
    <main className={styles.main}>
      <h1 className={styles.appTitle}>TFT Quest Maker</h1>

      {step === "setup" ? (
        <SetupForm onGenerate={handleGenerate} />
      ) : (
        <ResultView results={results} onReset={handleReset} />
      )}

      <div className={styles.backgroundDecoration}></div>
    </main>
  );
}
