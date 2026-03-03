import { useState, useEffect, useCallback } from "react";
import {
  CheckCircle, XCircle, ChevronRight, RotateCcw, Zap, Trophy,
  Clock, BookOpen, Eye, Target, AlertTriangle, Star,
} from "lucide-react";
import { usePlayer } from "../context/PlayerContext";
import { fireConfetti } from "../utils/confetti";

interface Question {
  id: number;
  category: string;
  question: string;
  options: string[];
  correct: number; // index
  explanation: string;
}

const questions: Question[] = [
  // Basic Concept Questions
  {
    id: 1,
    category: "Basic Concepts",
    question: "What is a stakeholder?",
    options: ["A coding language", "Someone affected by the project", "A type of software", "A budget document"],
    correct: 1,
    explanation: "A stakeholder is any person or group who is affected by or has an interest in the project outcome — including clients, team members, sponsors, and end users.",
  },
  {
    id: 2,
    category: "Basic Concepts",
    question: "What is the role of stakeholders?",
    options: ["Ignore project risks", "Provide input and approve decisions", "Write all code", "Create timelines only"],
    correct: 1,
    explanation: "Stakeholders play a crucial role by providing input, approving decisions, and influencing the project. Engaging them regularly helps avoid misalignment and ensures the project meets expectations.",
  },
  {
    id: 3,
    category: "Basic Concepts",
    question: "What does SWOT stand for?",
    options: [
      "Software Workflow Organization Tool",
      "Strengths Weaknesses Opportunities Threats",
      "Strategic Web Optimization Tool",
      "System Wide Operational Test",
    ],
    correct: 1,
    explanation: "SWOT stands for Strengths, Weaknesses, Opportunities, and Threats — a strategic analysis framework used to evaluate internal and external factors affecting a project.",
  },
  {
    id: 4,
    category: "Basic Concepts",
    question: "What is scope creep?",
    options: ["Finishing early", "Adding unapproved changes", "Reducing budget", "Planning phase"],
    correct: 1,
    explanation: "Scope creep refers to the uncontrolled expansion of project scope — adding features or requirements without proper approval, which can overrun time and budget.",
  },
  {
    id: 5,
    category: "Basic Concepts",
    question: "What are the 5 project phases?",
    options: [
      "Initiation, Planning, Execution, Monitoring, Closing",
      "Design, Code, Test, Deploy, Review",
      "Research, Develop, Sell, End, Restart",
      "Plan, Do, Stop, Close, Archive",
    ],
    correct: 0,
    explanation: "The 5 phases of the standard project lifecycle (PMBOK) are: Initiation, Planning, Execution, Monitoring & Controlling, and Closing. Each phase has distinct activities and deliverables.",
  },
  // Application & Scenario-Based
  {
    id: 6,
    category: "Application & Scenarios",
    question: "A project's requirements are clearly defined and unlikely to change. Which model should be used?",
    options: ["Spiral", "Agile Scrum", "Waterfall", "Prototype"],
    correct: 2,
    explanation: "Waterfall works best when requirements are stable because it follows a strict sequential structure — each phase must be completed before the next begins, making it predictable and well-documented.",
  },
  {
    id: 7,
    category: "Application & Scenarios",
    question: "A startup is building a new app and expects frequent client feedback and changes. Which model is best?",
    options: ["Waterfall", "Spiral", "Linear", "Traditional"],
    correct: 1,
    explanation: "The Spiral model (which is Agile-based) is ideal here. It handles evolving requirements through iterative cycles with continuous feedback, allowing changes to be incorporated after each sprint.",
  },
  {
    id: 8,
    category: "Application & Scenarios",
    question: "During development, a client keeps requesting small additional features without adjusting the deadline or budget. This is an example of:",
    options: ["Risk management", "Scope creep", "Agile development", "Stakeholder engagement"],
    correct: 1,
    explanation: "This is classic scope creep — unauthorized additions to the project scope without adjusting constraints. A formal change control process should be in place to evaluate and approve such requests.",
  },
  {
    id: 9,
    category: "Application & Scenarios",
    question: "A team is working in 2-week cycles and meeting daily to discuss progress. What methodology are they using?",
    options: ["Waterfall", "Scrum", "Gantt planning", "SWOT analysis"],
    correct: 1,
    explanation: "This describes Scrum — an Agile framework using time-boxed sprints (typically 1–4 weeks) and daily standups (15-minute meetings) to track progress and remove blockers.",
  },
  {
    id: 10,
    category: "Application & Scenarios",
    question: "Which tool visually shows task timelines and dependencies?",
    options: ["WBS", "Weighted matrix", "Gantt chart", "SWOT"],
    correct: 2,
    explanation: "A Gantt chart is a bar chart that displays project tasks against a timeline, showing start/end dates, duration, and task dependencies. It's one of the most widely used project planning tools.",
  },
  // Deeper Understanding
  {
    id: 11,
    category: "Deeper Understanding",
    question: "Why is Spiral considered Agile?",
    options: ["It is linear", "It focuses on repetition and feedback", "It avoids risk", "It eliminates stakeholders"],
    correct: 1,
    explanation: "The Spiral model is considered Agile because it iterates through cycles of planning, risk analysis, engineering, and evaluation — emphasizing continuous improvement and feedback at each loop.",
  },
  {
    id: 12,
    category: "Deeper Understanding",
    question: "What is the purpose of a WBS?",
    options: ["To assign blame", "To break a large project into manageable tasks", "To increase scope", "To remove deadlines"],
    correct: 1,
    explanation: "A Work Breakdown Structure (WBS) decomposes the entire project into smaller, manageable work packages. This makes planning, scheduling, and assigning responsibilities much easier.",
  },
  {
    id: 13,
    category: "Deeper Understanding",
    question: "What is a WBS dictionary used for?",
    options: ["To define coding language", "To describe each task in detail", "To track employee attendance", "To create budgets only"],
    correct: 1,
    explanation: "The WBS dictionary provides detailed descriptions of each element in the WBS — including scope, deliverables, responsible parties, resources, and acceptance criteria.",
  },
  {
    id: 14,
    category: "Deeper Understanding",
    question: "What is a deliverable?",
    options: ["A project meeting", "A completed output", "A stakeholder", "A timeline"],
    correct: 1,
    explanation: "A deliverable is any measurable, tangible, or verifiable outcome, output, or result produced by a project or phase. Examples include software, reports, designs, or documentation.",
  },
  {
    id: 15,
    category: "Deeper Understanding",
    question: "What is the main purpose of a weighted matrix?",
    options: ["To track time", "To compare options based on importance", "To manage scope", "To schedule sprints"],
    correct: 1,
    explanation: "A weighted decision matrix assigns importance weights to evaluation criteria, then scores alternatives against those criteria. This provides an objective, structured way to compare and select the best option.",
  },
];

type Phase = "start" | "quiz" | "result" | "review";

const CHALLENGE_TIME = 30; // seconds per question

const categoryColors: Record<string, string> = {
  "Basic Concepts": "bg-blue-100 text-blue-700",
  "Application & Scenarios": "bg-indigo-100 text-indigo-700",
  "Deeper Understanding": "bg-purple-100 text-purple-700",
};

export function QuizPage() {
  const [phase, setPhase] = useState<Phase>("start");
  const [challengeMode, setChallengeMode] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(CHALLENGE_TIME);
  const [timedOut, setTimedOut] = useState(false);
  const [pointsEarned, setPointsEarned] = useState(0);
  const { addScore } = usePlayer();

  const handleTimeout = useCallback(() => {
    if (!submitted) {
      setTimedOut(true);
      setSubmitted(true);
      setAnswers(prev => { const a = [...prev]; a[currentQ] = -1; return a; });
    }
  }, [submitted, currentQ]);

  useEffect(() => {
    if (phase === "quiz" && challengeMode && !submitted) {
      setTimeLeft(CHALLENGE_TIME);
      const interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            handleTimeout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [phase, challengeMode, submitted, currentQ, handleTimeout]);

  const startQuiz = () => {
    setPhase("quiz");
    setCurrentQ(0);
    setSelected(null);
    setSubmitted(false);
    setAnswers(Array(questions.length).fill(null));
    setTimedOut(false);
  };

  const handleSelect = (idx: number) => {
    if (submitted) return;
    setSelected(idx);
  };

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    setAnswers(prev => { const a = [...prev]; a[currentQ] = selected; return a; });
    // Award points
    const q = questions[currentQ];
    if (selected === q.correct) {
      const pts = challengeMode && timeLeft > 10 ? 15 : 10;
      setPointsEarned(prev => prev + pts);
    }
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(q => q + 1);
      setSelected(null);
      setSubmitted(false);
      setTimedOut(false);
    } else {
      // Add session score on quiz complete
      addScore(pointsEarned);
      if (pct >= 80) {
        fireConfetti({ particleCount: 160, colors: ["#3b82f6", "#8b5cf6", "#f59e0b", "#10b981"] });
      }
      setPhase("result");
    }
  };

  const score = answers.filter((a, i) => a === questions[i].correct).length;
  const pct = Math.round((score / questions.length) * 100);

  const getScoreColor = () => {
    if (pct >= 80) return "text-green-600";
    if (pct >= 60) return "text-amber-600";
    return "text-red-600";
  };

  const getOptionStyle = (idx: number) => {
    if (!submitted) {
      return selected === idx
        ? "border-red-400 bg-red-50 text-red-800"
        : "border-slate-200 bg-white text-slate-700 hover:border-red-300 hover:bg-red-50 cursor-pointer";
    }
    const q = questions[currentQ];
    if (idx === q.correct) return "border-green-400 bg-green-50 text-green-800";
    if (idx === selected && selected !== q.correct) return "border-red-400 bg-red-50 text-red-700";
    return "border-slate-200 bg-white text-slate-400";
  };

  const progress = ((currentQ + 1) / questions.length) * 100;

  // ---- START SCREEN ----
  if (phase === "start") {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-5xl mb-3 float-bob inline-block">🎯</div>
            <h1 className="font-display mb-2" style={{ fontSize: "2.2rem", fontWeight: 700, color: "#1c0a00" }}>
              IT PM Quiz
            </h1>
            <p style={{ color: "#6b7280", fontWeight: 600 }}>15 questions across 3 categories. Can you ace it? 🚀</p>
          </div>

          <div className="bg-white rounded-3xl border-2 border-red-100 p-6 mb-5" style={{ boxShadow: "0 4px 24px rgba(220,38,38,0.07)" }}>
            <h3 className="mb-4" style={{ fontWeight: 800, color: "#1c0a00" }}>Quiz Info 📊</h3>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: "Questions", value: "15", emoji: "❓" },
                { label: "Categories", value: "3",  emoji: "📚" },
                { label: "Time Limit", value: challengeMode ? "30s / Q" : "Unlimited", emoji: "⏱️" },
              ].map(({ label, value, emoji }) => (
                <div key={label} className="text-center p-3 rounded-2xl" style={{ background: "#fef2f2", border: "2px solid #fecaca" }}>
                  <div className="text-xl mb-1">{emoji}</div>
                  <div style={{ color: "#dc2626", fontSize: "1.2rem", fontWeight: 900 }}>{value}</div>
                  <div className="text-xs" style={{ color: "#9ca3af", fontWeight: 600 }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Challenge Mode Toggle */}
            <div
              className="flex items-center justify-between p-4 rounded-2xl border-2 transition-all"
              style={{ borderColor: challengeMode ? "#fbbf24" : "#fecaca", background: challengeMode ? "#fffbeb" : "#fef2f2" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl"
                  style={{ background: challengeMode ? "linear-gradient(135deg, #f59e0b, #d97706)" : "#f3f4f6" }}
                >
                  {challengeMode ? "⚡" : "😌"}
                </div>
                <div>
                  <div style={{ fontWeight: 800, color: "#1c0a00" }}>Challenge Mode</div>
                  <div className="text-xs" style={{ color: "#9ca3af", fontWeight: 600 }}>30s per question + bonus points!</div>
                </div>
              </div>
              <button
                onClick={() => setChallengeMode(!challengeMode)}
                className="w-12 h-6 rounded-full transition-all relative"
                style={{ background: challengeMode ? "#f59e0b" : "#d1d5db" }}
              >
                <div
                  className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all"
                  style={{ left: challengeMode ? "26px" : "2px" }}
                />
              </button>
            </div>
          </div>

          {/* Categories */}
          <div className="bg-white rounded-3xl border-2 border-amber-100 p-6 mb-5" style={{ boxShadow: "0 4px 24px rgba(245,158,11,0.06)" }}>
            <h3 className="mb-3" style={{ fontWeight: 800, color: "#1c0a00" }}>Categories 📂</h3>
            {["Basic Concepts", "Application & Scenarios", "Deeper Understanding"].map(cat => (
              <div key={cat} className="flex items-center justify-between py-2.5 border-b-2 border-dashed last:border-0" style={{ borderColor: "#fde68a" }}>
                <span className={`text-xs px-3 py-1 rounded-full ${categoryColors[cat]}`} style={{ fontWeight: 700 }}>{cat}</span>
                <span className="text-sm" style={{ color: "#9ca3af", fontWeight: 700 }}>
                  {questions.filter(q => q.category === cat).length} questions
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={startQuiz}
            className="w-full py-4 rounded-2xl flex items-center justify-center gap-2 transition-all hover:-translate-y-1 hover:shadow-xl"
            style={{ background: "linear-gradient(135deg, #dc2626, #f59e0b)", color: "#fff", fontWeight: 800, fontSize: "1rem", boxShadow: "0 4px 20px rgba(220,38,38,0.3)" }}
          >
            🚀 Let's Quiz! <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // ---- QUIZ SCREEN ----
  if (phase === "quiz") {
    const q = questions[currentQ];
    const isCorrect = submitted && selected === q.correct;

    return (
      <div className="min-h-screen py-10 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm" style={{ color: "#9ca3af", fontWeight: 700 }}>
              Q{currentQ + 1} / {questions.length}
            </span>
            <div className="flex items-center gap-2">
              {challengeMode && (
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border-2 ${timeLeft <= 10 ? "border-red-300 bg-red-50 text-red-600" : "border-amber-300 bg-amber-50 text-amber-700"}`} style={{ fontWeight: 700 }}>
                  <Clock className="w-3.5 h-3.5" />
                  {timeLeft}s
                </div>
              )}
              <span className="text-xs px-3 py-1.5 rounded-full" style={{ background: "#fef2f2", color: "#b91c1c", border: "2px solid #fecaca", fontWeight: 700 }}>{q.category}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full rounded-full h-3 mb-4 overflow-hidden" style={{ background: "#fee2e2" }}>
            <div
              className="h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%`, background: "linear-gradient(90deg, #dc2626, #f59e0b)" }}
            />
          </div>

          {/* Challenge timer bar */}
          {challengeMode && !submitted && (
            <div className="w-full rounded-full h-1.5 mb-4 overflow-hidden" style={{ background: "#fde68a" }}>
              <div
                className="h-1.5 rounded-full transition-all"
                style={{ width: `${(timeLeft / CHALLENGE_TIME) * 100}%`, background: timeLeft <= 10 ? "#ef4444" : "#f59e0b" }}
              />
            </div>
          )}

          {/* Question Card */}
          <div className="bg-white rounded-3xl p-6 mb-4 border-2" style={{ borderColor: "#fecaca", boxShadow: "0 4px 24px rgba(220,38,38,0.08)" }}>
            <h2 className="mb-5" style={{ fontSize: "1.1rem", fontWeight: 800, lineHeight: 1.6, color: "#1c0a00" }}>
              {q.question}
            </h2>

            {timedOut && (
              <div className="flex items-center gap-2 p-3 rounded-2xl border-2 border-red-200 bg-red-50 mb-4 text-sm" style={{ color: "#dc2626", fontWeight: 600 }}>
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                Time's up! ⏰ The correct answer is highlighted below.
              </div>
            )}

            <div className="flex flex-col gap-2.5">
              {q.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all text-sm ${getOptionStyle(idx)}`}
                  style={{ fontWeight: 600 }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 text-xs"
                      style={{
                        fontWeight: 800,
                        background: submitted && idx === q.correct ? "#22c55e"
                          : submitted && idx === selected && selected !== q.correct ? "#ef4444"
                          : selected === idx && !submitted ? "#dc2626"
                          : "#f3f4f6",
                        color: (submitted && idx === q.correct) || (submitted && idx === selected && selected !== q.correct) || (selected === idx && !submitted) ? "#fff" : "#9ca3af",
                      }}
                    >
                      {["A", "B", "C", "D"][idx]}
                    </div>
                    <span>{opt}</span>
                    {submitted && idx === q.correct && <span className="ml-auto text-base">✅</span>}
                    {submitted && idx === selected && selected !== q.correct && <span className="ml-auto text-base">❌</span>}
                  </div>
                </button>
              ))}
            </div>

            {submitted && (
              <div className={`mt-4 p-4 rounded-2xl border-2 text-sm ${isCorrect ? "border-green-200 bg-green-50" : "border-amber-100 bg-amber-50"}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-base">💡</span>
                  <span style={{ fontWeight: 800, color: "#b91c1c" }}>Explanation</span>
                </div>
                <p style={{ color: "#374151", lineHeight: 1.7, fontWeight: 500 }}>{q.explanation}</p>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            {!submitted && !timedOut ? (
              <button
                onClick={handleSubmit}
                disabled={selected === null}
                className="flex-1 py-4 rounded-2xl disabled:opacity-40 disabled:cursor-not-allowed transition-all hover:-translate-y-0.5"
                style={{ background: "linear-gradient(135deg, #dc2626, #f59e0b)", color: "#fff", fontWeight: 800, boxShadow: "0 4px 16px rgba(220,38,38,0.28)" }}
              >
                Submit Answer ✅
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
                style={{ background: "linear-gradient(135deg, #dc2626, #f59e0b)", color: "#fff", fontWeight: 800, boxShadow: "0 4px 16px rgba(220,38,38,0.28)" }}
              >
                {currentQ < questions.length - 1 ? "Next Question ➡️" : "See Results 🎉"}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ---- RESULT SCREEN ----
  if (phase === "result") {
    const emoji = pct >= 80 ? "🎉" : pct >= 60 ? "👍" : "💪";
    return (
      <div className="min-h-screen py-10 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl border-2 p-8 text-center mb-6" style={{ borderColor: "#fecaca", boxShadow: "0 4px 24px rgba(220,38,38,0.09)" }}>
            <div className="text-5xl mb-3 float-bob inline-block">{emoji}</div>
            <h2 className="font-display mb-1" style={{ fontSize: "2rem", fontWeight: 700, color: "#1c0a00" }}>Quiz Complete!</h2>
            <p className="mb-4 text-sm" style={{ color: "#6b7280", fontWeight: 600 }}>
              {pct >= 80 ? "Excellent work! You're ready for the exam. 🌟" : pct >= 60 ? "Good effort! Review the flagged topics. 📚" : "Keep studying! Focus on weak areas. 🔥"}
            </p>

            {pointsEarned > 0 && (
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl mb-4 border-2" style={{ background: "#fffbeb", borderColor: "#fde68a" }}>
                <span className="text-lg">⭐</span>
                <span style={{ color: "#d97706", fontWeight: 800 }}>+{pointsEarned} pts earned!</span>
              </div>
            )}

            <div style={{ fontSize: "3.5rem", fontWeight: 900, color: pct >= 80 ? "#22c55e" : pct >= 60 ? "#f59e0b" : "#ef4444", lineHeight: 1 }}>
              {pct}%
            </div>
            <div className="mt-1 mb-5" style={{ color: "#9ca3af", fontWeight: 700 }}>{score} of {questions.length} correct</div>

            <div className="w-full rounded-full h-4 mb-6 overflow-hidden" style={{ background: "#f3f4f6" }}>
              <div
                className="h-4 rounded-full transition-all duration-700"
                style={{ width: `${pct}%`, background: pct >= 80 ? "linear-gradient(90deg, #22c55e, #16a34a)" : pct >= 60 ? "linear-gradient(90deg, #f59e0b, #d97706)" : "linear-gradient(90deg, #ef4444, #dc2626)" }}
              />
            </div>

            <div className="text-left mb-6">
              <h3 className="mb-3" style={{ fontWeight: 800, color: "#1c0a00" }}>Score by Category 📊</h3>
              {["Basic Concepts", "Application & Scenarios", "Deeper Understanding"].map(cat => {
                const catQs = questions.filter(q => q.category === cat);
                const catCorrect = catQs.filter(q => answers[q.id - 1] === q.correct).length;
                const catPct = Math.round((catCorrect / catQs.length) * 100);
                return (
                  <div key={cat} className="mb-3">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs px-3 py-1 rounded-full" style={{ background: "#fef2f2", color: "#b91c1c", border: "1.5px solid #fecaca", fontWeight: 700 }}>{cat}</span>
                      <span className="text-sm" style={{ fontWeight: 700, color: "#374151" }}>{catCorrect}/{catQs.length}</span>
                    </div>
                    <div className="w-full rounded-full h-2 overflow-hidden" style={{ background: "#f3f4f6" }}>
                      <div className="h-2 rounded-full" style={{ width: `${catPct}%`, background: catPct >= 80 ? "#22c55e" : catPct >= 60 ? "#f59e0b" : "#ef4444" }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setPhase("review")}
                className="flex-1 py-3 rounded-2xl border-2 text-sm transition-all hover:-translate-y-0.5"
                style={{ background: "#fef2f2", borderColor: "#fecaca", color: "#b91c1c", fontWeight: 700 }}
              >
                <Eye className="w-4 h-4 inline mr-1.5" /> Review Answers
              </button>
              <button
                onClick={() => { setPhase("start"); setPointsEarned(0); }}
                className="flex-1 py-3 rounded-2xl text-sm transition-all hover:-translate-y-0.5"
                style={{ background: "linear-gradient(135deg, #dc2626, #f59e0b)", color: "#fff", fontWeight: 700, boxShadow: "0 3px 12px rgba(220,38,38,0.28)" }}
              >
                <RotateCcw className="w-4 h-4 inline mr-1.5" /> Retake Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---- REVIEW SCREEN ----
  if (phase === "review") {
    return (
      <div className="min-h-screen py-10 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display" style={{ fontWeight: 700, fontSize: "1.6rem", color: "#1c0a00" }}>Answer Review 📋</h2>
              <p className="text-sm" style={{ color: "#9ca3af", fontWeight: 600 }}>Score: {score}/{questions.length} ({pct}%)</p>
            </div>
            <button
              onClick={() => setPhase("result")}
              className="px-4 py-2 rounded-2xl border-2 text-sm transition-all hover:-translate-y-0.5"
              style={{ background: "#fef2f2", borderColor: "#fecaca", color: "#b91c1c", fontWeight: 700 }}
            >
              Back
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {questions.map((q, i) => {
              const userAnswer = answers[i];
              const correct = userAnswer === q.correct;
              const timedOutQ = userAnswer === -1;
              return (
                <div
                  key={q.id}
                  className="bg-white rounded-3xl border-l-4 border-2 p-5"
                  style={{ borderColor: timedOutQ ? "#fdba74" : correct ? "#86efac" : "#fca5a5", borderLeftColor: timedOutQ ? "#f97316" : correct ? "#22c55e" : "#ef4444", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: "#fef2f2", color: "#b91c1c", border: "1.5px solid #fecaca", fontWeight: 700 }}>
                      Q{i + 1} · {q.category}
                    </span>
                    <span className="text-sm flex-shrink-0" style={{ fontWeight: 700, color: timedOutQ ? "#f97316" : correct ? "#16a34a" : "#ef4444" }}>
                      {timedOutQ ? "⏰ Timed Out" : correct ? "✅ Correct" : "❌ Wrong"}
                    </span>
                  </div>
                  <p className="text-sm mb-3" style={{ fontWeight: 700, color: "#1c0a00", lineHeight: 1.6 }}>{q.question}</p>
                  {!timedOutQ && userAnswer !== null && userAnswer !== q.correct && (
                    <div className="text-xs mb-1.5" style={{ color: "#ef4444", fontWeight: 700 }}>❌ Your answer: {q.options[userAnswer as number]}</div>
                  )}
                  <div className="text-xs mb-3" style={{ color: "#16a34a", fontWeight: 700 }}>✅ Correct: {q.options[q.correct]}</div>
                  <div className="p-3 rounded-2xl border-2 text-xs" style={{ background: "#fffbeb", borderColor: "#fde68a", color: "#374151", lineHeight: 1.7, fontWeight: 500 }}>
                    <span style={{ color: "#d97706", fontWeight: 800 }}>💡 Explanation: </span>{q.explanation}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex gap-3">
            <button onClick={() => setPhase("result")} className="flex-1 py-3 rounded-2xl border-2 text-sm transition-all hover:-translate-y-0.5" style={{ background: "#fff", borderColor: "#fecaca", color: "#b91c1c", fontWeight: 700 }}>Back to Results</button>
            <button onClick={() => setPhase("start")} className="flex-1 py-3 rounded-2xl text-sm transition-all hover:-translate-y-0.5" style={{ background: "linear-gradient(135deg, #dc2626, #f59e0b)", color: "#fff", fontWeight: 700, boxShadow: "0 3px 12px rgba(220,38,38,0.28)" }}>
              <RotateCcw className="w-4 h-4 inline mr-1.5" /> Retake
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}