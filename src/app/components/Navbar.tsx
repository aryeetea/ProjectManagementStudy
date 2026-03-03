import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router";
import {
  BookOpen, LayoutDashboard, Brain, HelpCircle, Menu, X,
  ChevronDown, Link2, Pencil, FileText, Star,
} from "lucide-react";
import { usePlayer } from "../context/PlayerContext";

const practiceLinks = [
  { to: "/quiz",         label: "Multiple Choice", icon: HelpCircle, desc: "15 MCQ questions",      emoji: "🎯" },
  { to: "/matching",     label: "Matching",         icon: Link2,      desc: "Match terms & defs",    emoji: "🔗" },
  { to: "/short-answer", label: "Short Answer",     icon: Pencil,     desc: "Written recall",        emoji: "✏️" },
  { to: "/open-ended",   label: "Open Ended",       icon: FileText,   desc: "Essays & case studies", emoji: "📝" },
];

export function Navbar() {
  const location = useLocation();
  const { playerName, sessionScore } = usePlayer();
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isPracticeActive = practiceLinks.some(l => location.pathname === l.to);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node))
        setPracticeOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const isActive = (to: string, exact = false) =>
    exact ? location.pathname === to : location.pathname.startsWith(to) && to !== "/";

  const linkStyle = (active: boolean) =>
    active
      ? { background: "linear-gradient(135deg, #dc2626, #f59e0b)", color: "#fff", fontWeight: 700, boxShadow: "0 3px 10px rgba(220,38,38,0.3)" }
      : { color: "#b91c1c", fontWeight: 600 };

  return (
    <nav
      className="sticky top-0 z-50"
      style={{
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(20px)",
        borderBottom: "2px solid #fecaca",
        boxShadow: "0 2px 16px rgba(220,38,38,0.08)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-3">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div
              className="w-9 h-9 rounded-2xl flex items-center justify-center shadow-md transition-transform group-hover:scale-110 group-hover:rotate-3"
              style={{ background: "linear-gradient(135deg, #dc2626, #f59e0b)" }}
            >
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="hidden sm:block font-display" style={{ fontSize: "1.15rem", color: "#b91c1c", fontWeight: 700 }}>
              IT PM Study Hub ✨
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {/* Home */}
            <Link
              to="/"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm transition-all duration-200"
              style={linkStyle(location.pathname === "/")}
            >
              <BookOpen className="w-3.5 h-3.5" /> Home
            </Link>

            {/* Flashcards */}
            <Link
              to="/flashcards"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm transition-all duration-200"
              style={linkStyle(isActive("/flashcards"))}
            >
              <Brain className="w-3.5 h-3.5" /> Flashcards
            </Link>

            {/* Practice dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setPracticeOpen(o => !o)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm transition-all duration-200 select-none"
                style={linkStyle(isPracticeActive)}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                Practice
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${practiceOpen ? "rotate-180" : ""}`} />
              </button>

              {practiceOpen && (
                <div
                  className="absolute top-full left-0 mt-2 w-64 rounded-2xl overflow-hidden"
                  style={{
                    background: "#fff",
                    border: "2px solid #fecaca",
                    boxShadow: "0 16px 48px rgba(220,38,38,0.13), 0 4px 16px rgba(0,0,0,0.07)",
                  }}
                >
                  <div className="p-2 flex flex-col gap-1">
                    {practiceLinks.map(({ to, label, icon: Icon, desc, emoji }) => {
                      const active = location.pathname === to;
                      return (
                        <Link
                          key={to} to={to}
                          onClick={() => setPracticeOpen(false)}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150"
                          style={active ? { background: "#fef2f2" } : {}}
                        >
                          <div
                            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-base"
                            style={{ background: active ? "linear-gradient(135deg, #dc2626, #f59e0b)" : "#f3f4f6" }}
                          >
                            {active ? <Icon className="w-4 h-4 text-white" /> : <span>{emoji}</span>}
                          </div>
                          <div>
                            <div className="text-sm" style={{ fontWeight: 700, color: active ? "#b91c1c" : "#374151" }}>{label}</div>
                            <div className="text-xs" style={{ color: "#9ca3af" }}>{desc}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Dashboard */}
            <Link
              to="/dashboard"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm transition-all duration-200"
              style={linkStyle(isActive("/dashboard"))}
            >
              <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
            </Link>

            {/* Leaderboard */}
            <Link
              to="/leaderboard"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm transition-all duration-200"
              style={location.pathname === "/leaderboard"
                ? { background: "linear-gradient(135deg, #f59e0b, #fbbf24)", color: "#fff", fontWeight: 700, boxShadow: "0 3px 10px rgba(245,158,11,0.35)" }
                : { color: "#d97706", fontWeight: 700 }}
            >
              🏆 Leaderboard
            </Link>
          </div>

          {/* Player chip */}
          {playerName && (
            <div
              className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-full flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #dc2626, #f59e0b)", boxShadow: "0 3px 12px rgba(220,38,38,0.3)" }}
            >
              <span className="text-lg">⚡</span>
              <div>
                <div className="text-red-100 text-xs leading-none">{playerName}</div>
                <div className="flex items-center gap-1 mt-0.5">
                  <Star className="w-3 h-3 text-yellow-300" />
                  <span className="text-white text-xs" style={{ fontWeight: 800 }}>{sessionScore} pts</span>
                </div>
              </div>
            </div>
          )}

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center transition-all"
            style={{ background: mobileOpen ? "#fee2e2" : "transparent", color: "#dc2626" }}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden py-3 pb-5 border-t-2 flex flex-col gap-1" style={{ borderColor: "#fecaca" }}>
            {playerName && (
              <div
                className="flex items-center gap-2 px-4 py-3 rounded-2xl mb-3"
                style={{ background: "linear-gradient(135deg, #dc2626, #f59e0b)" }}
              >
                <span className="text-xl">⚡</span>
                <span className="text-white text-sm" style={{ fontWeight: 700 }}>{playerName}</span>
                <div className="ml-auto flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-300" />
                  <span className="text-white text-sm" style={{ fontWeight: 800 }}>{sessionScore} pts</span>
                </div>
              </div>
            )}

            {[
              { to: "/",            label: "🏠 Home",        exact: true  },
              { to: "/flashcards",  label: "🧠 Flashcards",  exact: false },
              { to: "/dashboard",   label: "📊 Dashboard",   exact: false },
              { to: "/leaderboard", label: "🏆 Leaderboard", exact: false },
            ].map(({ to, label, exact }) => {
              const active = exact ? location.pathname === to : location.pathname === to;
              return (
                <Link key={to} to={to}
                  className="px-4 py-2.5 rounded-xl text-sm transition-all"
                  style={active
                    ? { background: "linear-gradient(135deg, #dc2626, #f59e0b)", color: "#fff", fontWeight: 700 }
                    : { color: "#b91c1c", fontWeight: 600 }}
                >
                  {label}
                </Link>
              );
            })}

            <div className="px-4 pt-3 pb-1">
              <div className="text-xs uppercase tracking-widest" style={{ color: "#dc2626", fontWeight: 800 }}>Practice Modes</div>
            </div>
            {practiceLinks.map(({ to, label, emoji }) => {
              const active = location.pathname === to;
              return (
                <Link key={to} to={to}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all"
                  style={active
                    ? { background: "#fef2f2", color: "#b91c1c", fontWeight: 700 }
                    : { color: "#6b7280", fontWeight: 600 }}
                >
                  <span className="text-base">{emoji}</span> {label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
