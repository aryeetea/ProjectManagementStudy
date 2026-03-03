import { Link } from "react-router";
import { ArrowRight, CheckCircle, BookOpen } from "lucide-react";

const features = [
  { emoji: "🧠", title: "Smart Flashcards",      desc: "Flip through key IT PM concepts — SWOT, WBS, Agile and more!",                                 tag: "20+ cards",      link: "/flashcards",   bg: "#fef2f2", border: "#fecaca",  accent: "#dc2626" },
  { emoji: "🎯", title: "Multiple Choice Quiz",  desc: "15 questions in Normal or timed Challenge Mode. Can you beat the clock?",                      tag: "15 questions",   link: "/quiz",         bg: "#fffbeb", border: "#fde68a",  accent: "#d97706" },
  { emoji: "🔗", title: "Matching Exercise",     desc: "Match IT PM terms to definitions across 3 rounds and 30 pairs. Speed counts!",                 tag: "30 pairs",       link: "/matching",     bg: "#fff7ed", border: "#fed7aa",  accent: "#f97316" },
  { emoji: "✏️", title: "Short Answer",          desc: "Write concise answers to 20 questions with keyword detection and model answers.",              tag: "20 questions",   link: "/short-answer", bg: "#fef2f2", border: "#fca5a5",  accent: "#ef4444" },
  { emoji: "📝", title: "Open-Ended Essays",     desc: "24 deep essay questions — model answers unlock ONLY after you write yours. No cheating! 😄",   tag: "24 essays",      link: "/open-ended",   bg: "#fffbeb", border: "#fcd34d",  accent: "#f59e0b" },
  { emoji: "📊", title: "Progress Dashboard",   desc: "Track accuracy by topic, identify weak areas and monitor your study streaks.",                  tag: "Live analytics", link: "/dashboard",    bg: "#fff7ed", border: "#fdba74",  accent: "#ea580c" },
];

const stats = [
  { label: "Flashcards",     value: "20+", emoji: "🧠", bg: "#fef2f2", color: "#dc2626" },
  { label: "Quiz Questions", value: "15",  emoji: "🎯", bg: "#fffbeb", color: "#d97706" },
  { label: "Essay Prompts",  value: "24",  emoji: "📝", bg: "#fff7ed", color: "#f97316" },
  { label: "Study Modes",    value: "6",   emoji: "🚀", bg: "#fef2f2", color: "#ef4444" },
];

const topics = [
  { label: "Project Lifecycle",       emoji: "🔄" },
  { label: "Stakeholder Management",  emoji: "🤝" },
  { label: "SWOT Analysis",           emoji: "📋" },
  { label: "Scope & WBS",             emoji: "🗂️" },
  { label: "Agile & Scrum",           emoji: "🏃" },
  { label: "Waterfall Model",         emoji: "💧" },
  { label: "Gantt Charts",            emoji: "📅" },
  { label: "Risk Management",         emoji: "⚠️" },
  { label: "Earned Value (EVM)",      emoji: "💰" },
  { label: "Spiral Model",            emoji: "🌀" },
  { label: "Quality Management",      emoji: "✅" },
  { label: "Change Control",          emoji: "🔄" },
];

const howItWorks = [
  { step: "01", emoji: "🧠", title: "Study the Concepts",  desc: "Start with flashcards to build a solid foundation in IT PM terms and theory.",        bg: "#fef2f2", color: "#dc2626" },
  { step: "02", emoji: "🎯", title: "Test Your Knowledge", desc: "Challenge yourself with quizzes, matching exercises and in-depth essay questions.",   bg: "#fffbeb", color: "#d97706" },
  { step: "03", emoji: "🏆", title: "Compete & Win!",      desc: "Earn points, climb the leaderboard and become the ultimate IT PM champion! 🎉",      bg: "#fff7ed", color: "#f97316" },
];

export function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #dc2626 0%, #ef4444 28%, #f97316 65%, #fbbf24 100%)" }} />
        <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1.5px, transparent 1.5px)", backgroundSize: "32px 32px" }} />
        {/* Blobs */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-25 pointer-events-none" style={{ background: "#fbbf24", filter: "blur(60px)" }} />
        <div className="absolute -bottom-20 -left-10 w-96 h-96 rounded-full opacity-20 pointer-events-none" style={{ background: "#fca5a5", filter: "blur(80px)" }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div className="text-white">
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm"
                style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(8px)", border: "1.5px solid rgba(255,255,255,0.35)", fontWeight: 700 }}
              >
                ✨ Built for IT Students
              </div>

              <h1 className="font-display mb-5" style={{ fontSize: "clamp(2.2rem, 5vw, 3.2rem)", fontWeight: 700, lineHeight: 1.15, color: "#fff" }}>
                Master IT Project<br />Management<br />
                <span style={{ color: "#fef3c7" }}>with Confidence! 🎉</span>
              </h1>

              <p className="mb-8" style={{ color: "rgba(255,255,255,0.9)", fontSize: "1.05rem", fontWeight: 500, lineHeight: 1.7 }}>
                Your all-in-one study platform — flashcards, quizzes, essays, matching and a competitive leaderboard. Built for students who want to ace the exam.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <Link
                  to="/quiz"
                  className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl"
                  style={{ background: "#fff", color: "#b91c1c", fontWeight: 800, boxShadow: "0 6px 24px rgba(0,0,0,0.15)" }}
                >
                  🎯 Start Quiz <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  to="/flashcards"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl border-2 transition-all duration-200 hover:bg-white/10"
                  style={{ background: "rgba(255,255,255,0.12)", borderColor: "rgba(255,255,255,0.4)", color: "#fff", fontWeight: 700 }}
                >
                  🧠 Study Flashcards
                </Link>
              </div>

              <div className="flex flex-wrap gap-4">
                {["Free to use", "No login needed", "Mobile friendly"].map(t => (
                  <div key={t} className="flex items-center gap-1.5 text-sm" style={{ color: "rgba(255,255,255,0.9)", fontWeight: 600 }}>
                    <CheckCircle className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                    {t}
                  </div>
                ))}
              </div>
            </div>

            {/* Right — image */}
            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl opacity-40 blur-2xl" style={{ background: "rgba(255,255,255,0.3)" }} />
                <img
                  src="https://images.unsplash.com/photo-1758270705657-f28eec1a5694?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwdG9nZXRoZXIlMjBoYXBweSUyMGNhbXB1c3xlbnwxfHx8fDE3NzI1MTk2Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Happy students studying"
                  className="relative rounded-3xl object-cover w-full shadow-2xl"
                  style={{ height: 320, objectPosition: "center" }}
                />
                {/* Floating stat cards */}
                <div className="absolute -bottom-5 -left-6 bg-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3" style={{ border: "2px solid #fde68a" }}>
                  <span className="text-2xl">📈</span>
                  <div>
                    <div className="text-xs" style={{ color: "#9ca3af" }}>Latest Score</div>
                    <div style={{ fontWeight: 800, color: "#16a34a" }}>87% ↑</div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3" style={{ border: "2px solid #fde68a" }}>
                  <span className="text-2xl">🔥</span>
                  <div>
                    <div className="text-xs" style={{ color: "#9ca3af" }}>Study Streak</div>
                    <div style={{ fontWeight: 800, color: "#f97316" }}>7 Days!</div>
                  </div>
                </div>
                <div className="absolute top-1/2 -right-6 -translate-y-1/2 bg-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3" style={{ border: "2px solid #fecaca" }}>
                  <span className="text-2xl">🏆</span>
                  <div>
                    <div className="text-xs" style={{ color: "#9ca3af" }}>Your Rank</div>
                    <div style={{ fontWeight: 800, color: "#dc2626" }}>#1 Champion</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="bg-white" style={{ borderBottom: "2px solid #fecaca" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(({ label, value, emoji, bg, color }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: bg }}>
                  {emoji}
                </div>
                <div>
                  <div style={{ fontSize: "1.6rem", fontWeight: 900, color, lineHeight: 1 }}>{value}</div>
                  <div className="text-xs mt-0.5" style={{ color: "#9ca3af", fontWeight: 600 }}>{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES GRID ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-4"
            style={{ background: "#fef2f2", border: "2px solid #fecaca", color: "#b91c1c", fontWeight: 700 }}
          >
            ✨ 6 Awesome Study Modes
          </div>
          <h2 className="font-display mb-3" style={{ fontSize: "2.2rem", fontWeight: 700, color: "#1c0a00" }}>
            Everything You Need to Ace Your Exams 🎓
          </h2>
          <p style={{ color: "#6b7280", fontWeight: 500 }} className="max-w-xl mx-auto">
            A fun, comprehensive toolkit designed specifically for IT project management students.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {features.map(({ emoji, title, desc, bg, border, accent, link, tag }) => (
            <Link
              key={title} to={link}
              className="group relative rounded-3xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              style={{ background: bg, border: `2px solid ${border}`, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl">{emoji}</span>
                <span
                  className="text-xs px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(255,255,255,0.75)", color: accent, fontWeight: 700, border: `1px solid ${border}` }}
                >
                  {tag}
                </span>
              </div>
              <h3 className="mb-2" style={{ fontWeight: 800, color: "#1c0a00", fontSize: "1rem" }}>{title}</h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "#6b7280", fontWeight: 500 }}>{desc}</p>
              <div
                className="inline-flex items-center gap-1.5 text-sm group-hover:gap-2.5 transition-all"
                style={{ color: accent, fontWeight: 700 }}
              >
                Get started <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── TOPICS ── */}
      <section className="py-16 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #dc2626 0%, #ef4444 40%, #f97316 100%)" }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.7) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center mb-10">
          <h2 className="font-display text-white mb-2" style={{ fontSize: "2rem", fontWeight: 700 }}>Topics Covered 📚</h2>
          <p style={{ color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>Core concepts from your IT project management curriculum</p>
        </div>
        <div className="relative flex flex-wrap justify-center gap-3 px-6">
          {topics.map(({ label, emoji }) => (
            <span
              key={label}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all hover:scale-105"
              style={{
                background: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(8px)",
                border: "1.5px solid rgba(255,255,255,0.35)",
                color: "#fff",
                fontWeight: 700,
              }}
            >
              {emoji} {label}
            </span>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <h2 className="font-display mb-3" style={{ fontSize: "2.2rem", fontWeight: 700, color: "#1c0a00" }}>How It Works 🗺️</h2>
          <p style={{ color: "#6b7280", fontWeight: 500 }}>Three steps from beginner to champion!</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {howItWorks.map(({ step, emoji, title, desc, bg, color }) => (
            <div key={step} className="rounded-3xl p-8 text-center transition-all hover:-translate-y-1 hover:shadow-lg" style={{ background: bg, border: `2px solid ${color}22` }}>
              <div className="text-5xl mb-4">{emoji}</div>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color, fontWeight: 800 }}>Step {step}</div>
              <h3 className="mb-3" style={{ fontWeight: 800, color: "#1c0a00", fontSize: "1.05rem" }}>{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#6b7280", fontWeight: 500 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-4 sm:mx-6 lg:mx-8 mb-16">
        <div
          className="relative overflow-hidden rounded-3xl py-16 px-6 text-center"
          style={{ background: "linear-gradient(135deg, #fef2f2, #fffbeb, #fff7ed)", border: "2px solid #fecaca" }}
        >
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-20 pointer-events-none" style={{ background: "#fbbf24", filter: "blur(40px)", transform: "translate(30%,-30%)" }} />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-20 pointer-events-none" style={{ background: "#fca5a5", filter: "blur(40px)", transform: "translate(-30%,30%)" }} />
          <div className="relative">
            <div className="text-5xl mb-4">⏰</div>
            <h2 className="font-display mb-3" style={{ fontSize: "2.2rem", fontWeight: 700, color: "#1c0a00" }}>Start Studying in Seconds!</h2>
            <p className="mb-7 max-w-lg mx-auto" style={{ color: "#6b7280", fontWeight: 500 }}>
              No account needed. Jump straight into flashcards or take a quiz right now — your progress saves automatically. ✨
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/quiz"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl transition-all hover:-translate-y-1 hover:shadow-xl"
                style={{ background: "linear-gradient(135deg, #dc2626, #f59e0b)", color: "#fff", fontWeight: 800, boxShadow: "0 4px 20px rgba(220,38,38,0.3)" }}
              >
                🎯 Start Quiz Now <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                to="/leaderboard"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border-2 transition-all hover:bg-red-50"
                style={{ background: "#fff", borderColor: "#fecaca", color: "#b91c1c", fontWeight: 700 }}
              >
                🏆 View Leaderboard
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#1c0a00", borderTop: "2px solid #3b0d00" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #dc2626, #f59e0b)" }}>
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="font-display" style={{ color: "#fff", fontSize: "1.1rem", fontWeight: 700 }}>IT PM Study Hub ✨</span>
          </div>
          <p style={{ color: "#6b7280", fontSize: "0.85rem", fontWeight: 500 }}>© 2026 IT PM Study Hub — Built with ❤️ for IT Students</p>
          <div className="flex gap-5 text-sm">
            {[
              { to: "/quiz",        label: "🎯 Quiz" },
              { to: "/flashcards",  label: "🧠 Flashcards" },
              { to: "/leaderboard", label: "🏆 Leaderboard" },
              { to: "/dashboard",   label: "📊 Dashboard" },
            ].map(({ to, label }) => (
              <Link key={to} to={to} className="transition-colors hover:text-white" style={{ color: "#6b7280", fontWeight: 600 }}>{label}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
