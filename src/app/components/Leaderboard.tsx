import { usePlayer } from "../context/PlayerContext";
import { Star, RotateCcw, Upload } from "lucide-react";

function titleStyle(title: string): { bg: string; color: string } {
  if (title === "Project Manager Level") return { bg: "#fef2f2", color: "#b91c1c" };
  if (title === "Agile Strategist")      return { bg: "#fffbeb", color: "#d97706" };
  if (title === "Risk Master")           return { bg: "#fff7ed", color: "#c2410c" };
  if (title === "Scope Expert")          return { bg: "#fef2f2", color: "#dc2626" };
  return                                        { bg: "#f9fafb", color: "#6b7280" };
}

const RANK_MEDALS = ["🥇", "🥈", "🥉"];

export function Leaderboard() {
  const { leaderboard, playerName, sessionScore, submitToLeaderboard, resetSessionScore } = usePlayer();
  const hasSession = sessionScore > 0;

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-6xl mb-3 float-bob inline-block">🏆</div>
          <h1 className="font-display mb-2" style={{ fontSize: "2.4rem", fontWeight: 700, color: "#1c0a00" }}>
            Leaderboard
          </h1>
          <p style={{ color: "#6b7280", fontWeight: 600 }}>Who's the IT PM champion? 👑</p>
        </div>

        {/* Session submit banner */}
        {hasSession && (
          <div
            className="relative rounded-3xl p-5 mb-8 overflow-hidden"
            style={{ background: "linear-gradient(135deg, #dc2626, #f59e0b)", boxShadow: "0 8px 32px rgba(220,38,38,0.28)" }}
          >
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10 pointer-events-none" style={{ background: "#fff", transform: "translate(30%,-30%)" }} />
            <div className="relative flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">⚡</span>
                  <span className="text-white" style={{ fontWeight: 800 }}>Session Score: {sessionScore} pts</span>
                </div>
                <p style={{ color: "rgba(255,255,255,0.8)", fontWeight: 500, fontSize: "0.9rem" }}>Submit to save your score! 🎉</p>
              </div>
              <div className="flex flex-col gap-2 flex-shrink-0">
                <button
                  onClick={() => { submitToLeaderboard(sessionScore); resetSessionScore(); }}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl transition-all hover:-translate-y-0.5 hover:shadow-lg"
                  style={{ background: "#fff", color: "#b91c1c", fontWeight: 800, fontSize: "0.85rem" }}
                >
                  <Upload className="w-3.5 h-3.5" /> Submit Score
                </button>
                <button
                  onClick={resetSessionScore}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs justify-center"
                  style={{ background: "rgba(255,255,255,0.2)", color: "#fff", fontWeight: 700 }}
                >
                  <RotateCcw className="w-3 h-3" /> Clear
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Empty state */}
        {leaderboard.length === 0 ? (
          <div className="rounded-3xl p-14 text-center" style={{ background: "#fef2f2", border: "2px dashed #fecaca" }}>
            <div className="text-5xl mb-4">👀</div>
            <h3 className="mb-2" style={{ fontWeight: 800, color: "#1c0a00", fontSize: "1.1rem" }}>No scores yet!</h3>
            <p style={{ color: "#9ca3af", fontWeight: 500 }}>Be the first on the board — complete a quiz and submit your score! 🚀</p>
          </div>
        ) : (
          <>
            {/* Podium */}
            {leaderboard.length >= 1 && (
              <div className="mb-8">
                <div className="grid grid-cols-3 gap-3 items-end">
                  {/* 2nd */}
                  {leaderboard.length >= 2 ? (
                    <div
                      className="rounded-2xl p-4 text-center transition-all hover:-translate-y-1"
                      style={{ background: "#f8fafc", border: "2px solid #e2e8f0", boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}
                    >
                      <div className="text-3xl mb-2">🥈</div>
                      <div className="text-xs mb-0.5" style={{ color: "#94a3b8", fontWeight: 800 }}>SILVER</div>
                      <div className="truncate text-sm" style={{ fontWeight: 800, color: "#334155" }}>{leaderboard[1].name}</div>
                      <div className="mt-1" style={{ fontWeight: 700, color: "#64748b" }}>{leaderboard[1].score} pts</div>
                      <div className="mt-1.5 text-xs px-2 py-0.5 rounded-full inline-block" style={{ background: titleStyle(leaderboard[1].title).bg, color: titleStyle(leaderboard[1].title).color, fontWeight: 700 }}>
                        {leaderboard[1].title}
                      </div>
                    </div>
                  ) : <div />}

                  {/* 1st */}
                  <div
                    className="rounded-2xl p-5 text-center -mt-4 transition-all hover:-translate-y-2"
                    style={{ background: "linear-gradient(160deg, #fffbeb, #fef3c7)", border: "2px solid #fcd34d", boxShadow: "0 8px 32px rgba(245,158,11,0.2)" }}
                  >
                    <div className="text-4xl mb-2">🥇</div>
                    <div className="text-xs mb-0.5" style={{ color: "#d97706", fontWeight: 800 }}>CHAMPION!</div>
                    <div className="truncate" style={{ fontWeight: 900, color: "#1c0a00", fontSize: "0.95rem" }}>{leaderboard[0].name}</div>
                    <div style={{ fontWeight: 900, color: "#d97706", fontSize: "1.2rem" }}>{leaderboard[0].score}</div>
                    <div className="text-xs" style={{ color: "#f59e0b" }}>pts</div>
                    <div className="mt-1.5 text-xs px-2 py-0.5 rounded-full inline-block" style={{ background: titleStyle(leaderboard[0].title).bg, color: titleStyle(leaderboard[0].title).color, fontWeight: 700 }}>
                      {leaderboard[0].title}
                    </div>
                  </div>

                  {/* 3rd */}
                  {leaderboard.length >= 3 ? (
                    <div
                      className="rounded-2xl p-4 text-center transition-all hover:-translate-y-1"
                      style={{ background: "#fff7ed", border: "2px solid #fed7aa", boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}
                    >
                      <div className="text-3xl mb-2">🥉</div>
                      <div className="text-xs mb-0.5" style={{ color: "#ea580c", fontWeight: 800 }}>BRONZE</div>
                      <div className="truncate text-sm" style={{ fontWeight: 800, color: "#431407" }}>{leaderboard[2].name}</div>
                      <div className="mt-1" style={{ fontWeight: 700, color: "#ea580c" }}>{leaderboard[2].score} pts</div>
                      <div className="mt-1.5 text-xs px-2 py-0.5 rounded-full inline-block" style={{ background: titleStyle(leaderboard[2].title).bg, color: titleStyle(leaderboard[2].title).color, fontWeight: 700 }}>
                        {leaderboard[2].title}
                      </div>
                    </div>
                  ) : <div />}
                </div>
              </div>
            )}

            {/* Full list */}
            <div
              className="rounded-3xl overflow-hidden"
              style={{ background: "#fff", border: "2px solid #fecaca", boxShadow: "0 4px 24px rgba(220,38,38,0.07)" }}
            >
              <div
                className="px-5 py-3.5 flex items-center justify-between"
                style={{ background: "linear-gradient(90deg, #fef2f2, #fffbeb)", borderBottom: "2px solid #fecaca" }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">🎖️</span>
                  <span style={{ fontWeight: 800, color: "#b91c1c", fontSize: "0.9rem" }}>All Competitors</span>
                </div>
                <span style={{ color: "#9ca3af", fontSize: "0.8rem", fontWeight: 700 }}>
                  {leaderboard.length} player{leaderboard.length !== 1 ? "s" : ""}
                </span>
              </div>

              {leaderboard.map((entry, i) => {
                const isMe = entry.name.toLowerCase() === playerName.toLowerCase();
                const ts = titleStyle(entry.title);
                return (
                  <div
                    key={`${entry.name}-${i}`}
                    className="flex items-center gap-4 px-5 py-4 border-b last:border-0 transition-all hover:bg-red-50/40"
                    style={{ borderColor: "#fecaca", background: isMe ? "#fef2f2" : "transparent" }}
                  >
                    <div
                      className="w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0 text-xl"
                      style={{ background: i === 0 ? "#fef3c7" : i === 1 ? "#f1f5f9" : i === 2 ? "#fff7ed" : "#f9fafb" }}
                    >
                      {i < 3 ? RANK_MEDALS[i] : <span style={{ fontWeight: 800, color: "#94a3b8", fontSize: "0.8rem" }}>#{i + 1}</span>}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="truncate text-sm" style={{ fontWeight: 800, color: isMe ? "#b91c1c" : "#1c0a00" }}>{entry.name}</span>
                        {isMe && (
                          <span className="text-xs px-2 py-0.5 rounded-full flex-shrink-0" style={{ background: "linear-gradient(135deg, #dc2626, #f59e0b)", color: "#fff", fontWeight: 800 }}>
                            You ⭐
                          </span>
                        )}
                      </div>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: ts.bg, color: ts.color, fontWeight: 700 }}>
                        {entry.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Star className="w-3.5 h-3.5 text-amber-400" />
                      <span style={{ fontWeight: 900, color: "#1c0a00", fontSize: "0.9rem" }}>{entry.score}</span>
                      <span style={{ color: "#9ca3af", fontSize: "0.75rem", fontWeight: 600 }}>pts</span>
                    </div>

                    <div className="hidden sm:block text-xs flex-shrink-0" style={{ color: "#9ca3af", fontWeight: 600 }}>{entry.date}</div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
