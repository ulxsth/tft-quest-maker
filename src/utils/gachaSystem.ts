import questsData from '@/data/quests.json';

export type QuestType = 'unit' | 'synergy';

export interface Quest {
  id: string;
  type: QuestType;
  text: string;
  difficulty: number;
}

export interface PlayerRequest {
  id: string; // e.g., 'Player 1'
  name: string;
  rank: string; // Purely decorative for now
  questCount: number;
}

export interface PlayerResult {
  player: PlayerRequest;
  quests: Quest[];
}

export function generateQuests(players: PlayerRequest[]): PlayerResult[] {
  // Load quests (in a real app, this might come from an API or database)
  const allQuests: Quest[] = questsData as Quest[];

  return players.map((player) => {
    // Basic randomization logic: shuffle and pick N
    // Improvement: Ensure no duplicates if N < total quests? Yes.
    // Logic: Shuffle array, take first N.

    // We create a copy to avoid mutating the original array if we were modifying it, 
    // but here we just shuffle a new array of indices or the array itself.
    const shuffled = [...allQuests].sort(() => 0.5 - Math.random());
    const selectedQuests = shuffled.slice(0, player.questCount);

    return {
      player,
      quests: selectedQuests,
    };
  });
}
