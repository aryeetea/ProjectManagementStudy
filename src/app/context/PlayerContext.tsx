import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface LeaderboardEntry {
  name: string;
  score: number;
  title: string;
  date: string;
}

interface PlayerContextValue {
  playerName: string;
  setPlayerName: (name: string) => void;
  sessionScore: number;
  addScore: (pts: number) => void;
  resetSessionScore: () => void;
  leaderboard: LeaderboardEntry[];
  submitToLeaderboard: (score: number) => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

function getTitle(score: number): string {
  if (score >= 200) return "Project Manager Level";
  if (score >= 130) return "Agile Strategist";
  if (score >= 80)  return "Risk Master";
  if (score >= 40)  return "Scope Expert";
  return "Planning Rookie";
}

const LS_NAME = "itpm_player_name";
const LS_BOARD = "itpm_leaderboard";

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [playerName, setPlayerNameState] = useState<string>(() => {
    try { return localStorage.getItem(LS_NAME) || ""; } catch { return ""; }
  });
  const [sessionScore, setSessionScore] = useState(0);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => {
    try {
      const raw = localStorage.getItem(LS_BOARD);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  });

  const setPlayerName = (name: string) => {
    setPlayerNameState(name);
    try { localStorage.setItem(LS_NAME, name); } catch {}
  };

  const addScore = (pts: number) => setSessionScore(s => s + pts);
  const resetSessionScore = () => setSessionScore(0);

  const submitToLeaderboard = (score: number) => {
    if (!playerName.trim() || score === 0) return;
    const entry: LeaderboardEntry = {
      name: playerName.trim(),
      score,
      title: getTitle(score),
      date: new Date().toLocaleDateString("en-AU", { day: "numeric", month: "short" }),
    };
    setLeaderboard(prev => {
      // Replace existing entry for this player if the new score is higher
      const filtered = prev.filter(e => e.name.toLowerCase() !== entry.name.toLowerCase());
      const existing = prev.find(e => e.name.toLowerCase() === entry.name.toLowerCase());
      const finalEntry = existing && existing.score > score ? existing : entry;
      const updated = [...filtered, finalEntry]
        .sort((a, b) => b.score - a.score)
        .slice(0, 20);
      try { localStorage.setItem(LS_BOARD, JSON.stringify(updated)); } catch {}
      return updated;
    });
  };

  return (
    <PlayerContext.Provider value={{ playerName, setPlayerName, sessionScore, addScore, resetSessionScore, leaderboard, submitToLeaderboard }}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside PlayerProvider");
  return ctx;
}

export { getTitle };
