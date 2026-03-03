import { useState, useEffect, useRef } from "react";
import { usePlayer } from "../context/PlayerContext";
import { ArrowRight } from "lucide-react";

const floatingEmojis = [
  { e: "📚", x: "6%",  y: "15%", delay: "0s",   dur: "3.5s" },
  { e: "🎯", x: "88%", y: "12%", delay: "0.6s",  dur: "4s"   },
  { e: "🚀", x: "3%",  y: "65%", delay: "1s",    dur: "3s"   },
  { e: "🏆", x: "90%", y: "60%", delay: "0.3s",  dur: "4.5s" },
  { e: "💡", x: "18%", y: "82%", delay: "0.8s",  dur: "3.8s" },
  { e: "⚡", x: "78%", y: "80%", delay: "0.5s",  dur: "3.2s" },
  { e: "🎉", x: "45%", y: "6%",  delay: "1.2s",  dur: "4.2s" },
  { e: "🌟", x: "12%", y: "42%", delay: "0.2s",  dur: "3.6s" },
  { e: "🎓", x: "82%", y: "35%", delay: "0.9s",  dur: "3.9s" },
  { e: "🔥", x: "55%", y: "88%", delay: "0.4s",  dur: "3.3s" },
];

const cyclingTitles = [
  "Project Manager Pro 🎯",
  "Agile Champion 🏅",
  "Risk Master 🛡️",
  "Scope Expert 📐",
  "IT Hero 🦸",
];

export function WelcomeScreen({ onEnter }: { onEnter: () => void }) {
  const { setPlayerName } = usePlayer();
  const [name, setName]     = useState("");
  const [error, setError]   = useState("");
  const [titleIdx, setTitleIdx] = useState(0);
  const [entered, setEntered]   = useState(false);
  const [focused, setFocused]   = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = setInterval(() => setTitleIdx(i => (i + 1) % cyclingTitles.length), 2000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 400);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed)          { setError("Please enter your name! 😊"); return; }
    if (trimmed.length < 2){ setError("A little longer please! ✍️"); return; }
    setPlayerName(trimmed);
    setEntered(true);
    setTimeout(onEnter, 700);
  };

  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center overflow-hidden transition-all duration-700 ${entered ? "opacity-0 scale-110 pointer-events-none" : "opacity-100 scale-100"}`}
    >
      {/* Red-to-yellow gradient background */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #dc2626 0%, #ef4444 30%, #f97316 65%, #fbbf24 100%)" }}
      />
      {/* Polka-dot overlay */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.7) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* Blurry blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-30 pointer-events-none" style={{ background: "#fbbf24", filter: "blur(80px)", transform: "translate(-30%, -30%)" }} />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-25 pointer-events-none" style={{ background: "#fca5a5", filter: "blur(80px)", transform: "translate(30%, 30%)" }} />

      {/* Floating emojis */}
      {floatingEmojis.map((item, i) => (
        <div
          key={i}
          className="absolute select-none pointer-events-none hidden sm:block"
          style={{
            left: item.x, top: item.y,
            fontSize: "2rem",
            filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.15))",
            animation: `floatEmoji ${item.dur} ease-in-out infinite`,
            animationDelay: item.delay,
          }}
        >
          {item.e}
        </div>
      ))}

      {/* Main card */}
      <div className="relative z-10 w-full max-w-[420px] mx-4">
        <div
          className="relative rounded-3xl overflow-hidden text-center"
          style={{
            background: "rgba(255,255,255,0.97)",
            boxShadow: "0 32px 80px rgba(220,38,38,0.25), 0 8px 32px rgba(245,158,11,0.2)",
          }}
        >
          {/* Rainbow top bar */}
          <div className="h-1.5 w-full" style={{ background: "linear-gradient(90deg, #dc2626, #ef4444, #f97316, #fbbf24, #f59e0b)" }} />

          <div className="px-8 py-10">
            <div className="text-6xl mb-4 inline-block float-bob" style={{ filter: "drop-shadow(0 4px 12px rgba(220,38,38,0.25))" }}>
              🎓
            </div>

            <h1 className="font-display mb-1" style={{ fontSize: "2.2rem", fontWeight: 700, color: "#dc2626", lineHeight: 1.15 }}>
              Enter the Challenge!
            </h1>
            <p className="mb-5" style={{ color: "#f59e0b", fontWeight: 700, fontSize: "1rem" }}>
              Compete. Learn. Have Fun. 🎉
            </p>

            {/* Cycling title */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-7"
              style={{ background: "#fff8f8", border: "2px solid #fecaca" }}
            >
              <span className="text-sm" style={{ fontWeight: 800, color: "#b91c1c" }}>
                {cyclingTitles[titleIdx]}
              </span>
            </div>

            {/* Input */}
            <div className="mb-4">
              <input
                ref={inputRef}
                type="text"
                value={name}
                onChange={e => { setName(e.target.value); setError(""); }}
                onKeyDown={e => e.key === "Enter" && handleSubmit()}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="What's your name? 👋"
                maxLength={30}
                className="w-full px-5 py-4 rounded-2xl text-center transition-all duration-200 focus:outline-none"
                style={{
                  background: "#fff8f8",
                  border: `2px solid ${focused ? "#ef4444" : "#fecaca"}`,
                  color: "#b91c1c",
                  fontSize: "1rem",
                  fontWeight: 700,
                  fontFamily: "'Nunito', sans-serif",
                  boxShadow: focused ? "0 0 0 4px rgba(239,68,68,0.12)" : "none",
                }}
              />
              {error && (
                <p className="mt-2 text-sm" style={{ color: "#f59e0b", fontWeight: 700 }}>{error}</p>
              )}
            </div>

            {/* CTA button */}
            <button
              onClick={handleSubmit}
              className="group w-full py-4 rounded-2xl flex items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-1 active:translate-y-0"
              style={{
                background: "linear-gradient(135deg, #dc2626, #f59e0b)",
                color: "#fff",
                fontWeight: 800,
                fontSize: "1rem",
                fontFamily: "'Nunito', sans-serif",
                boxShadow: "0 6px 24px rgba(220,38,38,0.35), 0 2px 8px rgba(245,158,11,0.25)",
                border: "none",
              }}
            >
              Let's Go! 🚀
              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* Feature pills */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
              {["🏆 Leaderboard", "⭐ Earn Points", "🧠 6 Modes", "🎯 Quizzes"].map(label => (
                <span
                  key={label}
                  className="px-3 py-1 rounded-full text-xs"
                  style={{ background: "#fff3cd", color: "#92400e", fontWeight: 700, border: "1.5px solid #fde68a" }}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes floatEmoji {
          0%, 100% { transform: translateY(0px) rotate(-3deg); }
          50%       { transform: translateY(-16px) rotate(3deg); }
        }
      `}</style>
    </div>
  );
}
