import { useState } from "react";
import {
  TrendingUp,
  Flame,
  Clock,
  Brain,
  AlertTriangle,
  CheckCircle,
  BookOpen,
  Target,
  Calendar,
  Award,
  ArrowRight,
  BarChart2,
} from "lucide-react";
import { Link } from "react-router";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

const topicData = [
  { topic: "Basic Concepts", accuracy: 72, questions: 5, correct: 4, color: "#3B82F6" },
  { topic: "Project Lifecycle", accuracy: 85, questions: 4, correct: 3, color: "#6366F1" },
  { topic: "Methodologies", accuracy: 60, questions: 6, correct: 4, color: "#8B5CF6" },
  { topic: "Scope & WBS", accuracy: 50, questions: 4, correct: 2, color: "#0EA5E9" },
  { topic: "Risk Management", accuracy: 90, questions: 3, correct: 3, color: "#10B981" },
  { topic: "Planning Tools", accuracy: 65, questions: 4, correct: 3, color: "#F59E0B" },
];

const radarData = topicData.map(t => ({ topic: t.topic.split(" ")[0], accuracy: t.accuracy }));

const weekData = [
  { day: "Mon", score: 60 },
  { day: "Tue", score: 75 },
  { day: "Wed", score: 68 },
  { day: "Thu", score: 82 },
  { day: "Fri", score: 90 },
  { day: "Sat", score: 78 },
  { day: "Sun", score: 87 },
];

const recommendedCards = [
  { topic: "Scope & WBS", card: "What is a WBS Dictionary?", reason: "You got this wrong twice" },
  { topic: "Methodologies", card: "Why is Spiral considered Agile?", reason: "Low accuracy on this topic" },
  { topic: "Scope & WBS", card: "How do you prevent Scope Creep?", reason: "Weakest topic" },
  { topic: "Planning Tools", card: "What is Critical Path Method?", reason: "Not reviewed recently" },
];

const activityData = [
  { date: "Feb 24", quizzes: 2, flashcards: 10, time: 25 },
  { date: "Feb 25", quizzes: 1, flashcards: 15, time: 30 },
  { date: "Feb 26", quizzes: 0, flashcards: 8, time: 12 },
  { date: "Feb 27", quizzes: 3, flashcards: 20, time: 45 },
  { date: "Feb 28", quizzes: 2, flashcards: 12, time: 35 },
  { date: "Mar 1", quizzes: 1, flashcards: 18, time: 28 },
  { date: "Mar 2", quizzes: 2, flashcards: 14, time: 32 },
];

const weakestTopic = topicData.reduce((min, t) => (t.accuracy < min.accuracy ? t : min), topicData[0]);
const bestTopic = topicData.reduce((max, t) => (t.accuracy > max.accuracy ? t : max), topicData[0]);
const avgAccuracy = Math.round(topicData.reduce((sum, t) => sum + t.accuracy, 0) / topicData.length);

export function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "topics" | "activity">("overview");

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="font-display mb-1" style={{ fontSize: "2.2rem", fontWeight: 700, color: "#1c0a00" }}>
              📊 My Dashboard
            </h1>
            <p style={{ color: "#6b7280", fontWeight: 600 }}>Track your IT PM study progress and performance 🚀</p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <Link
              to="/quiz"
              className="flex items-center gap-1.5 px-4 py-2 rounded-2xl text-sm transition-all hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg, #dc2626, #f59e0b)", color: "#fff", fontWeight: 700, boxShadow: "0 3px 10px rgba(220,38,38,0.28)" }}
            >
              🎯 Take Quiz <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/flashcards"
              className="flex items-center gap-1.5 px-4 py-2 rounded-2xl text-sm border-2 transition-all hover:-translate-y-0.5"
              style={{ background: "#fff", color: "#b91c1c", borderColor: "#fecaca", fontWeight: 700 }}
            >
              🧠 Flashcards
            </Link>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            {
              icon: Flame,
              label: "Study Streak",
              value: "7 days",
              sub: "Personal best: 12",
              color: "bg-orange-50 text-orange-600",
              ring: "border-orange-200",
            },
            {
              icon: Target,
              label: "Avg. Accuracy",
              value: `${avgAccuracy}%`,
              sub: "+5% from last week",
              color: "bg-blue-50 text-blue-600",
              ring: "border-blue-200",
            },
            {
              icon: Clock,
              label: "Study Time",
              value: "3h 42m",
              sub: "This week",
              color: "bg-indigo-50 text-indigo-600",
              ring: "border-indigo-200",
            },
            {
              icon: Award,
              label: "Quizzes Taken",
              value: "11",
              sub: "87% avg score",
              color: "bg-green-50 text-green-600",
              ring: "border-green-200",
            },
          ].map(({ icon: Icon, label, value, sub, color, ring }) => (
            <div key={label} className={`bg-white rounded-2xl border ${ring} shadow-sm p-4`}>
              <div className={`w-9 h-9 ${color} rounded-xl flex items-center justify-center mb-3`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="text-slate-900 mb-0.5" style={{ fontWeight: 700, fontSize: "1.3rem" }}>{value}</div>
              <div className="text-slate-700 text-sm" style={{ fontWeight: 500 }}>{label}</div>
              <div className="text-slate-400 text-xs mt-0.5">{sub}</div>
            </div>
          ))}
        </div>

        {/* Alert: Weakest Topic */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 flex items-start gap-3">
          <div className="w-8 h-8 bg-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <div className="text-amber-800 text-sm mb-0.5" style={{ fontWeight: 600 }}>
              Weakest Topic: {weakestTopic.topic}
            </div>
            <div className="text-amber-700 text-xs">
              Only {weakestTopic.accuracy}% accuracy. We've recommended flashcards to help you improve.
            </div>
          </div>
          <Link
            to="/flashcards"
            className="text-amber-700 text-xs px-3 py-1.5 bg-amber-100 rounded-lg border border-amber-300 hover:bg-amber-200 transition-all flex-shrink-0"
            style={{ fontWeight: 600 }}
          >
            Study Now
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-2xl mb-6 w-fit" style={{ background: "#fef2f2", border: "2px solid #fecaca" }}>
          {(["overview", "topics", "activity"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-4 py-2 rounded-xl text-sm capitalize transition-all"
              style={activeTab === tab
                ? { background: "linear-gradient(135deg, #dc2626, #f59e0b)", color: "#fff", fontWeight: 700, boxShadow: "0 2px 8px rgba(220,38,38,0.28)" }
                : { color: "#b91c1c", fontWeight: 600 }}
            >
              {tab === "overview" ? "📊 " : tab === "topics" ? "📚 " : "📅 "}{tab}
            </button>
          ))}
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="grid md:grid-cols-3 gap-6">
            {/* Radar Chart */}
            <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-blue-100 p-5">
              <div className="flex items-center gap-2 mb-4">
                <BarChart2 className="w-4 h-4 text-blue-600" />
                <h3 className="text-slate-800 text-sm" style={{ fontWeight: 600 }}>Accuracy by Topic (Radar)</h3>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#E2E8F0" />
                  <PolarAngleAxis dataKey="topic" tick={{ fontSize: 11, fill: "#64748B" }} />
                  <Radar name="Accuracy" dataKey="accuracy" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-col gap-4">
              {/* Best Topic */}
              <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-slate-700 text-sm" style={{ fontWeight: 600 }}>Best Topic</span>
                </div>
                <div className="text-green-700" style={{ fontWeight: 700, fontSize: "1rem" }}>{bestTopic.topic}</div>
                <div className="text-green-600 text-sm">{bestTopic.accuracy}% accuracy</div>
                <div className="w-full bg-green-100 rounded-full h-1.5 mt-2">
                  <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${bestTopic.accuracy}%` }} />
                </div>
              </div>

              {/* Streak Calendar */}
              <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span className="text-slate-700 text-sm" style={{ fontWeight: 600 }}>This Week</span>
                </div>
                <div className="flex gap-1.5">
                  {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className={`w-full aspect-square rounded-md ${
                          i < 6 ? "bg-blue-500" : "bg-blue-200"
                        }`}
                        style={{ minWidth: "20px" }}
                      />
                      <span className="text-slate-400 text-xs">{day}</span>
                    </div>
                  ))}
                </div>
                <div className="text-slate-500 text-xs mt-2">6/7 days active this week</div>
              </div>

              {/* Total time */}
              <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-indigo-600" />
                  <span className="text-slate-700 text-sm" style={{ fontWeight: 600 }}>Study Time This Week</span>
                </div>
                <div className="text-indigo-700" style={{ fontWeight: 700, fontSize: "1.3rem" }}>3h 42m</div>
                <div className="text-indigo-500 text-xs">Goal: 5 hours/week</div>
                <div className="w-full bg-indigo-100 rounded-full h-1.5 mt-2">
                  <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: "74%" }} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TOPICS TAB */}
        {activeTab === "topics" && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Bar Chart */}
            <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-blue-100 p-5">
              <h3 className="text-slate-800 text-sm mb-4" style={{ fontWeight: 600 }}>Accuracy by Topic</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={topicData} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="topic" tick={{ fontSize: 10, fill: "#64748B" }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "#64748B" }} />
                  <Tooltip
                    contentStyle={{ borderRadius: "12px", border: "1px solid #E2E8F0", fontSize: "12px" }}
                    formatter={(v) => [`${v}%`, "Accuracy"]}
                  />
                  <Bar dataKey="accuracy" radius={[6, 6, 0, 0]}>
                    {topicData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.accuracy >= 80 ? "#10B981" : entry.accuracy >= 65 ? "#3B82F6" : "#F59E0B"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Topic Cards */}
            {topicData.map(t => (
              <div key={t.topic} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-slate-800 text-sm" style={{ fontWeight: 600 }}>{t.topic}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      t.accuracy >= 80 ? "bg-green-100 text-green-700" : t.accuracy >= 65 ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {t.accuracy >= 80 ? "Strong" : t.accuracy >= 65 ? "Good" : "Needs Work"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-slate-500">{t.correct}/{t.questions} correct</span>
                  <span className="text-slate-700" style={{ fontWeight: 600 }}>{t.accuracy}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${t.accuracy >= 80 ? "bg-green-500" : t.accuracy >= 65 ? "bg-blue-500" : "bg-amber-500"}`}
                    style={{ width: `${t.accuracy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ACTIVITY TAB */}
        {activeTab === "activity" && (
          <div className="grid md:grid-cols-3 gap-6">
            {/* Activity Chart */}
            <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-blue-100 p-5">
              <h3 className="text-slate-800 text-sm mb-4" style={{ fontWeight: 600 }}>Study Time (Last 7 Days)</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={activityData} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#64748B" }} />
                  <YAxis tick={{ fontSize: 10, fill: "#64748B" }} />
                  <Tooltip
                    contentStyle={{ borderRadius: "12px", border: "1px solid #E2E8F0", fontSize: "12px" }}
                    formatter={(v) => [`${v} min`, "Study Time"]}
                  />
                  <Bar dataKey="time" fill="#3B82F6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Activity Log */}
            <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-5">
              <h3 className="text-slate-800 text-sm mb-4" style={{ fontWeight: 600 }}>Recent Activity</h3>
              <div className="flex flex-col gap-3">
                {activityData.slice().reverse().map((a, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                    <div>
                      <div className="text-slate-700 text-sm" style={{ fontWeight: 500 }}>{a.date}</div>
                      <div className="text-slate-400 text-xs">{a.quizzes} quizzes · {a.flashcards} cards</div>
                    </div>
                    <div className="text-blue-600 text-sm" style={{ fontWeight: 600 }}>{a.time}m</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Recommended Flashcards */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-blue-600" />
              <h3 className="text-slate-800 text-sm" style={{ fontWeight: 600 }}>Recommended Flashcards</h3>
            </div>
            <Link to="/flashcards" className="text-blue-600 text-xs hover:text-blue-700 flex items-center gap-0.5">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {recommendedCards.map((card, i) => (
              <Link
                key={i}
                to="/flashcards"
                className="bg-white rounded-xl shadow-sm border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-1.5 mb-2">
                  <BookOpen className="w-3 h-3 text-blue-500" />
                  <span className="text-blue-600 text-xs">{card.topic}</span>
                </div>
                <div className="text-slate-700 text-sm mb-2" style={{ fontWeight: 500, lineHeight: 1.4 }}>{card.card}</div>
                <div className="text-slate-400 text-xs flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3 text-amber-400" />
                  {card.reason}
                </div>
                <div className="mt-3 text-blue-600 text-xs flex items-center gap-0.5 group-hover:gap-1.5 transition-all">
                  Study card <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-8 rounded-3xl p-6" style={{ background: "linear-gradient(135deg, #dc2626, #ef4444, #f59e0b)", boxShadow: "0 4px 24px rgba(220,38,38,0.25)" }}>
          <h3 className="font-display mb-4" style={{ fontWeight: 700, fontSize: "1.2rem", color: "#fff" }}>🏅 Achievements</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: "🔥", label: "7-Day Streak",   unlocked: true  },
              { icon: "🎯", label: "First Quiz",      unlocked: true  },
              { icon: "⚡", label: "Challenge Mode",  unlocked: true  },
              { icon: "🏆", label: "80%+ Score",      unlocked: false },
            ].map(({ icon, label, unlocked }) => (
              <div
                key={label}
                className="flex flex-col items-center p-3 rounded-2xl text-center transition-all"
                style={unlocked
                  ? { background: "rgba(255,255,255,0.2)", border: "2px solid rgba(255,255,255,0.35)" }
                  : { background: "rgba(255,255,255,0.06)", border: "2px solid rgba(255,255,255,0.1)", opacity: 0.5 }}
              >
                <span style={{ fontSize: "1.8rem" }}>{icon}</span>
                <span className="text-white text-xs mt-1" style={{ fontWeight: 700 }}>{label}</span>
                {!unlocked && <span className="text-yellow-200 text-xs">Locked 🔒</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}