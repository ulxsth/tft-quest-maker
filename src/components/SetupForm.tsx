"use client";

import { useState } from "react";
import styles from "./SetupForm.module.css";
import { PlayerRequest } from "@/utils/gachaSystem";

interface SetupFormProps {
  onGenerate: (players: PlayerRequest[]) => void;
}

export default function SetupForm({ onGenerate }: SetupFormProps) {
  const [players, setPlayers] = useState<PlayerRequest[]>([
    { id: "1", name: "Player 1", rank: "Gold", questCount: 3 },
  ]);

  const addPlayer = () => {
    if (players.length >= 8) return;
    const newId = String(Date.now());
    setPlayers([
      ...players,
      {
        id: newId,
        name: `Player ${players.length + 1}`,
        rank: "Gold",
        questCount: 3,
      },
    ]);
  };

  const removePlayer = (id: string) => {
    if (players.length <= 1) return;
    setPlayers(players.filter((p) => p.id !== id));
  };

  const updatePlayer = (
    id: string,
    field: keyof PlayerRequest,
    value: string | number
  ) => {
    setPlayers(
      players.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>メンバー設定 (1-8名)</h2>
      <div className={styles.playerList}>
        {players.map((player, index) => (
          <div key={player.id} className={styles.playerRow}>
            <span className={styles.playerIndex}>#{index + 1}</span>

            <div className={styles.inputGroup}>
              <label>名前</label>
              <input
                type="text"
                value={player.name}
                onChange={(e) =>
                  updatePlayer(player.id, "name", e.target.value)
                }
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label>ランク</label>
              <select
                value={player.rank}
                onChange={(e) =>
                  updatePlayer(player.id, "rank", e.target.value)
                }
                className={styles.select}
              >
                <option value="Iron">アイアン</option>
                <option value="Bronze">ブロンズ</option>
                <option value="Silver">シルバー</option>
                <option value="Gold">ゴールド</option>
                <option value="Platinum">プラチナ</option>
                <option value="Diamond">ダイアモンド</option>
                <option value="Master">マスター</option>
                <option value="GrandMaster">グランドマスター</option>
                <option value="Challenger">チャレンジャー</option>
              </select>
            </div>

            <div className={styles.inputGroup}>
              <label>縛り数</label>
              <input
                type="number"
                min="1"
                max="10"
                value={player.questCount}
                onChange={(e) =>
                  updatePlayer(
                    player.id,
                    "questCount",
                    parseInt(e.target.value) || 1
                  )
                }
                className={styles.numberInput}
              />
            </div>

            {players.length > 1 && (
              <button
                onClick={() => removePlayer(player.id)}
                className={styles.removeButton}
                aria-label="削除"
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>

      <div className={styles.actions}>
        <button
          onClick={addPlayer}
          disabled={players.length >= 8}
          className={styles.addButton}
        >
          + メンバー追加
        </button>
        <button
          onClick={() => onGenerate(players)}
          className={styles.generateButton}
        >
          ガチャる！
        </button>
      </div>
    </div>
  );
}
