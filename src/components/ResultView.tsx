"use client";

import { useState } from "react";
import styles from "./ResultView.module.css";
import { PlayerResult } from "@/utils/gachaSystem";

interface ResultViewProps {
  results: PlayerResult[];
  onReset: () => void;
}

export default function ResultView({ results, onReset }: ResultViewProps) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const toggleReveal = (id: string) => {
    setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAll = () => {
    const allIds = results.flatMap((r) =>
      r.quests.map((q, i) => `${r.player.id}-${i}`)
    );
    const newState = allIds.reduce((acc, id) => ({ ...acc, [id]: true }), {});
    setRevealed(newState);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>クエスト生成結果</h2>
        <button onClick={revealAll} className={styles.revealAllButton}>
          全てめくる
        </button>
      </div>

      <div className={styles.grid}>
        {results.map((result) => (
          <div key={result.player.id} className={styles.playerCard}>
            <div className={styles.playerHeader}>
              <span className={styles.playerName}>{result.player.name}</span>
              <span className={styles.playerRank}>{result.player.rank}</span>
            </div>

            <div className={styles.questList}>
              {result.quests.map((quest, index) => {
                const uniqueId = `${result.player.id}-${index}`;
                const isRevealed = revealed[uniqueId];

                return (
                  <div
                    key={uniqueId}
                    className={`${styles.questItem} ${
                      isRevealed ? styles.revealed : ""
                    }`}
                    onClick={() => toggleReveal(uniqueId)}
                  >
                    <div className={styles.cardFront}>?</div>
                    <div className={styles.cardBack}>
                      <span className={`quest-type-${quest.type}`}>
                        {quest.text}
                      </span>
                      <div className={styles.difficulty}>
                        {"★".repeat(quest.difficulty)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.footer}>
        <button onClick={onReset} className={styles.retryButton}>
          もう一度設定する
        </button>
      </div>
    </div>
  );
}
