import { useState } from "react";
import {
  CheckCircle,
  XCircle,
  ChevronRight,
  RotateCcw,
  Trophy,
  Eye,
  Pencil,
  ThumbsUp,
  ThumbsDown,
  Info,
} from "lucide-react";

interface ShortQ {
  id: number;
  category: string;
  question: string;
  hint?: string;
  keywords: string[];
  modelAnswer: string;
  pointValue: number;
}

const questions: ShortQ[] = [
  // ── Basic Recall ──
  {
    id: 1,
    category: "Basic Recall",
    question: "What does WBS stand for and what is it used for?",
    hint: "Think about breaking down large tasks...",
    keywords: ["work breakdown structure", "wbs", "decompose", "breakdown", "tasks", "manageable"],
    modelAnswer: "WBS stands for Work Breakdown Structure. It is used to hierarchically decompose a project's total scope into smaller, manageable work packages, making it easier to plan, assign, and track work.",
    pointValue: 2,
  },
  {
    id: 2,
    category: "Basic Recall",
    question: "Name and briefly describe the five phases of the project management lifecycle.",
    hint: "They start with I and end with C...",
    keywords: ["initiation", "planning", "execution", "monitoring", "closing", "5", "five"],
    modelAnswer: "1. Initiation – Define the project and get authorization. 2. Planning – Develop a roadmap including schedule, budget, and scope. 3. Execution – Carry out the project plan. 4. Monitoring & Controlling – Track progress and make adjustments. 5. Closing – Formally complete and close the project.",
    pointValue: 5,
  },
  {
    id: 3,
    category: "Basic Recall",
    question: "What is scope creep, and why is it considered a risk in project management?",
    keywords: ["unapproved", "unauthorized", "changes", "expansion", "budget", "deadline", "time"],
    modelAnswer: "Scope creep is the uncontrolled addition of features or requirements to a project without proper approval or adjustment to the budget, timeline, or resources. It is a risk because it can overrun costs, cause delays, and reduce team morale.",
    pointValue: 2,
  },
  {
    id: 4,
    category: "Basic Recall",
    question: "Define 'deliverable' in the context of project management.",
    keywords: ["output", "tangible", "result", "produced", "completed", "outcome"],
    modelAnswer: "A deliverable is any measurable, tangible, or verifiable output produced as a result of project activities. Examples include software, reports, designs, or documentation that meet specified acceptance criteria.",
    pointValue: 1,
  },
  {
    id: 5,
    category: "Basic Recall",
    question: "What is a project charter and what key information does it contain?",
    keywords: ["authorization", "formal", "objective", "scope", "stakeholder", "sponsor", "project"],
    modelAnswer: "A project charter is a formal document that authorizes a project to begin. It typically contains the project's objectives, scope, stakeholders, budget, timeline, assumptions, and the project manager's authority.",
    pointValue: 2,
  },
  {
    id: 6,
    category: "Basic Recall",
    question: "What does SWOT stand for? Give one example for each letter.",
    keywords: ["strengths", "weaknesses", "opportunities", "threats"],
    modelAnswer: "SWOT stands for Strengths (e.g., experienced team), Weaknesses (e.g., limited budget), Opportunities (e.g., new market demand), Threats (e.g., competitor products). It's used for strategic analysis of internal and external factors.",
    pointValue: 4,
  },
  {
    id: 7,
    category: "Basic Recall",
    question: "What is a milestone in project management?",
    keywords: ["milestone", "significant", "event", "point", "progress", "timeline", "measure"],
    modelAnswer: "A milestone is a significant point or event in a project timeline used to mark the completion of a key phase, deliverable, or stage. Milestones have no duration — they mark moments in time and are used to measure progress.",
    pointValue: 1,
  },
  // ── Methodology ──
  {
    id: 8,
    category: "Methodologies",
    question: "Compare Waterfall and Agile methodologies. When would you use each?",
    keywords: ["waterfall", "agile", "linear", "iterative", "stable", "changing", "requirements", "sequential"],
    modelAnswer: "Waterfall is a linear, sequential method best for projects with stable, well-defined requirements (e.g., government contracts, construction software). Agile is iterative and flexible, best for projects with evolving requirements and frequent client feedback (e.g., startup apps, web platforms).",
    pointValue: 4,
  },
  {
    id: 9,
    category: "Methodologies",
    question: "What makes the Spiral model unique compared to other methodologies?",
    keywords: ["risk", "iterative", "spiral", "loop", "feedback", "cycle", "agile", "prototype"],
    modelAnswer: "The Spiral model is unique because it is risk-driven — each iteration (spiral) includes a dedicated risk analysis phase. It combines elements of Waterfall (structured phases) with iterative development, making it suitable for large, complex, high-risk projects.",
    pointValue: 2,
  },
  {
    id: 10,
    category: "Methodologies",
    question: "Describe what happens during a Scrum Sprint.",
    keywords: ["sprint", "planning", "daily", "standup", "review", "retrospective", "increment", "2 weeks", "iteration"],
    modelAnswer: "A Scrum Sprint is a time-boxed iteration (1–4 weeks) where the team completes a set of backlog items. It begins with Sprint Planning, includes Daily Standups to track progress, ends with a Sprint Review to demonstrate the increment to stakeholders, and a Retrospective to reflect on improvements.",
    pointValue: 3,
  },
  // ── Planning Tools ──
  {
    id: 11,
    category: "Planning Tools",
    question: "What is a Gantt chart and what information does it display?",
    keywords: ["bar chart", "timeline", "tasks", "duration", "dependencies", "schedule", "start", "end"],
    modelAnswer: "A Gantt chart is a horizontal bar chart used in project planning. It displays tasks on the Y-axis and time on the X-axis, showing each task's start date, end date, duration, and dependencies between tasks. It provides a visual overview of the entire project schedule.",
    pointValue: 2,
  },
  {
    id: 12,
    category: "Planning Tools",
    question: "What is the purpose of a weighted decision matrix and how does it work?",
    keywords: ["criteria", "weight", "score", "compare", "options", "decision", "objective"],
    modelAnswer: "A weighted decision matrix is a tool to compare alternatives objectively. Each evaluation criterion is assigned a weight based on its importance. Each option is scored against every criterion, and the scores are multiplied by the weights and summed. The option with the highest total score is the preferred choice.",
    pointValue: 2,
  },
  {
    id: 13,
    category: "Planning Tools",
    question: "What is Critical Path Method (CPM) and why is it important?",
    keywords: ["critical path", "longest", "sequence", "dependent", "duration", "delay", "float", "schedule"],
    modelAnswer: "CPM is a technique used to identify the longest chain of dependent tasks in a project — the critical path. This path determines the minimum project duration. Tasks on the critical path have zero float, meaning any delay directly delays the project. It helps project managers prioritize tasks and allocate resources effectively.",
    pointValue: 2,
  },
  // ── Risk & Stakeholders ──
  {
    id: 14,
    category: "Risk & Stakeholders",
    question: "What is a Risk Register and what should it include?",
    keywords: ["risk", "register", "probability", "impact", "mitigation", "log", "identify"],
    modelAnswer: "A Risk Register is a document that logs all identified project risks. It should include: a description of each risk, its probability of occurring, its potential impact, a risk rating (probability × impact), the planned mitigation or response strategy, and the risk owner responsible for monitoring it.",
    pointValue: 3,
  },
  {
    id: 15,
    category: "Risk & Stakeholders",
    question: "Why is stakeholder management important in project management?",
    keywords: ["stakeholder", "communication", "engagement", "support", "decision", "influence", "success"],
    modelAnswer: "Stakeholder management is important because stakeholders can significantly influence a project's success or failure. Engaging them ensures their needs are understood and met, reduces resistance to change, enables better decision-making, and helps gain the support and resources needed for the project to succeed.",
    pointValue: 2,
  },
  {
    id: 16,
    category: "Risk & Stakeholders",
    question: "List three strategies for preventing scope creep in a project.",
    keywords: ["change control", "requirements", "document", "approve", "baseline", "communicate", "stakeholder", "prevent"],
    modelAnswer: "Three strategies: 1. Establish a formal Change Control Process to evaluate and approve all change requests. 2. Clearly document and baseline requirements upfront so deviations are easy to identify. 3. Communicate regularly with stakeholders to align expectations and discourage informal change requests.",
    pointValue: 3,
  },
  // ── Application ──
  {
    id: 17,
    category: "Application",
    question: "A project manager notices the team is consistently missing sprint goals. What steps should they take?",
    keywords: ["retrospective", "root cause", "standup", "backlog", "communication", "estimation", "resolve", "blocker"],
    modelAnswer: "The PM should: 1. Conduct a Sprint Retrospective to identify root causes (over-commitment, unclear requirements, blockers). 2. Adjust backlog refinement and estimation practices. 3. Ensure blockers are raised and resolved during Daily Standups. 4. Break down larger stories into smaller, more manageable tasks to improve accuracy.",
    pointValue: 4,
  },
  {
    id: 18,
    category: "Application",
    question: "A client continuously adds new requirements to a project mid-development without approving budget changes. Identify the problem and propose a solution.",
    keywords: ["scope creep", "change control", "budget", "approve", "formal", "document", "impact"],
    modelAnswer: "The problem is scope creep. The PM should implement a formal Change Control Process: all new requirements must be submitted as change requests, evaluated for cost/time impact, approved by the project sponsor, and documented before implementation. The client must understand that changes affect the baseline budget and timeline.",
    pointValue: 4,
  },
  {
    id: 19,
    category: "Application",
    question: "You are starting a new software project with unclear requirements and an innovative concept. Which SDLC model would you recommend and why?",
    keywords: ["agile", "scrum", "spiral", "prototype", "iterative", "feedback", "unclear", "evolving", "flexible"],
    modelAnswer: "I would recommend Agile (Scrum) or the Prototype model. Both are suited for unclear requirements — Agile allows iterative development with continuous client feedback, enabling the team to refine requirements over time. The Prototype model helps validate ideas quickly before committing to full development.",
    pointValue: 3,
  },
  {
    id: 20,
    category: "Application",
    question: "What is 'float' (slack) in project scheduling and how does it affect your decisions?",
    keywords: ["float", "slack", "delay", "critical path", "schedule", "flexibility", "zero"],
    modelAnswer: "Float (or slack) is the amount of time a task can be delayed without delaying the overall project. Tasks on the critical path have zero float. Non-critical tasks with float give the PM scheduling flexibility to reallocate resources. Understanding float helps prioritize which tasks need the most attention.",
    pointValue: 2,
  },
];

const categories = ["All", ...Array.from(new Set(questions.map(q => q.category)))];

const catColors: Record<string, string> = {
  "Basic Recall": "bg-blue-100 text-blue-700",
  "Methodologies": "bg-indigo-100 text-indigo-700",
  "Planning Tools": "bg-sky-100 text-sky-700",
  "Risk & Stakeholders": "bg-amber-100 text-amber-700",
  "Application": "bg-purple-100 text-purple-700",
};

type Phase = "setup" | "quiz" | "results";

export function ShortAnswerPage() {
  const [phase, setPhase] = useState<Phase>("setup");
  const [selectedCat, setSelectedCat] = useState("All");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [selfGrade, setSelfGrade] = useState<Record<number, "correct" | "partial" | "incorrect">>({});
  const [showHint, setShowHint] = useState<Record<number, boolean>>({});

  const filtered = selectedCat === "All" ? questions : questions.filter(q => q.category === selectedCat);
  const current = filtered[currentIdx];

  const start = () => setPhase("quiz");

  const handleReveal = () => {
    setRevealed(prev => ({ ...prev, [current.id]: true }));
  };

  const handleGrade = (grade: "correct" | "partial" | "incorrect") => {
    setSelfGrade(prev => ({ ...prev, [current.id]: grade }));
  };

  const handleNext = () => {
    if (currentIdx < filtered.length - 1) {
      setCurrentIdx(i => i + 1);
    } else {
      setPhase("results");
    }
  };

  const handlePrev = () => setCurrentIdx(i => Math.max(0, i - 1));

  const reset = () => {
    setPhase("setup");
    setCurrentIdx(0);
    setAnswers({});
    setRevealed({});
    setSelfGrade({});
    setShowHint({});
    setSelectedCat("All");
  };

  const totalPoints = filtered.reduce((sum, q) => {
    const g = selfGrade[q.id];
    return sum + (g === "correct" ? q.pointValue : g === "partial" ? q.pointValue * 0.5 : 0);
  }, 0);
  const maxPoints = filtered.reduce((sum, q) => sum + q.pointValue, 0);
  const pct = maxPoints > 0 ? Math.round((totalPoints / maxPoints) * 100) : 0;
  const answered = Object.keys(answers).filter(k => answers[parseInt(k)]?.trim().length > 0).length;
  const graded = Object.keys(selfGrade).length;

  // ── SETUP ──
  if (phase === "setup") {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Pencil className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-slate-900 mb-2" style={{ fontSize: "1.8rem", fontWeight: 700 }}>Short Answer Practice</h1>
            <p className="text-slate-500">Type your answer, then reveal the model answer and grade yourself honestly.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 p-6 mb-6">
            <h3 className="text-slate-800 mb-4" style={{ fontWeight: 600 }}>Filter by Category</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-all ${selectedCat === cat ? "bg-indigo-600 text-white shadow-sm" : "bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"}`}
                >
                  {cat} {cat !== "All" && `(${questions.filter(q => q.category === cat).length})`}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 p-6 mb-6">
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Questions", value: selectedCat === "All" ? questions.length : questions.filter(q => q.category === selectedCat).length },
                { label: "Total Points", value: (selectedCat === "All" ? questions : questions.filter(q => q.category === selectedCat)).reduce((s, q) => s + q.pointValue, 0) },
                { label: "Categories", value: selectedCat === "All" ? categories.length - 1 : 1 },
              ].map(({ label, value }) => (
                <div key={label} className="text-center p-3 bg-indigo-50 rounded-xl">
                  <div className="text-indigo-700" style={{ fontSize: "1.4rem", fontWeight: 700 }}>{value}</div>
                  <div className="text-slate-500 text-xs">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex gap-3">
            <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-amber-700 text-sm">Write your answer first, then reveal the model answer. Grade yourself honestly — full marks, partial, or incorrect.</p>
          </div>

          <button
            onClick={start}
            className="w-full py-3.5 bg-indigo-600 text-white rounded-xl shadow-md hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
            style={{ fontWeight: 600 }}
          >
            Start Practice <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // ── QUIZ ──
  if (phase === "quiz" && current) {
    const isRevealed = revealed[current.id];
    const grade = selfGrade[current.id];
    const progress = ((currentIdx + 1) / filtered.length) * 100;
    const keywords = current.keywords;
    const userAnswer = answers[current.id] || "";
    const hasKeyword = keywords.some(k => userAnswer.toLowerCase().includes(k.toLowerCase()));

    return (
      <div className="min-h-screen py-10 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-500 text-sm">Question {currentIdx + 1} / {filtered.length}</span>
            <div className="flex items-center gap-2">
              <span className={`text-xs px-2 py-0.5 rounded-full ${catColors[current.category]}`}>{current.category}</span>
              <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{current.pointValue} pt{current.pointValue > 1 ? "s" : ""}</span>
            </div>
          </div>

          <div className="w-full bg-indigo-100 rounded-full h-2 mb-6">
            <div className="bg-indigo-600 h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>

          {/* Question */}
          <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 p-6 mb-4">
            <h2 className="text-slate-800 mb-4" style={{ fontSize: "1.1rem", fontWeight: 600, lineHeight: 1.5 }}>
              {current.question}
            </h2>

            {/* Hint */}
            {current.hint && (
              <div className="mb-4">
                {!showHint[current.id] ? (
                  <button
                    onClick={() => setShowHint(prev => ({ ...prev, [current.id]: true }))}
                    className="text-indigo-500 text-xs flex items-center gap-1 hover:text-indigo-700"
                  >
                    <Eye className="w-3.5 h-3.5" /> Show hint
                  </button>
                ) : (
                  <div className="px-3 py-2 bg-indigo-50 rounded-lg border border-indigo-100 text-indigo-600 text-sm italic">
                    💡 {current.hint}
                  </div>
                )}
              </div>
            )}

            {/* Answer area */}
            <textarea
              value={userAnswer}
              onChange={e => setAnswers(prev => ({ ...prev, [current.id]: e.target.value }))}
              disabled={isRevealed}
              placeholder="Type your answer here..."
              rows={5}
              className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-4 py-3 text-slate-700 text-sm resize-none focus:outline-none focus:border-indigo-400 focus:bg-white transition-all disabled:bg-slate-100 disabled:text-slate-500"
            />

            {/* Keyword hint */}
            {userAnswer.length > 10 && !isRevealed && (
              <div className="mt-2 text-xs text-slate-400">
                {hasKeyword
                  ? <span className="text-green-600">✓ Good — key concepts detected</span>
                  : <span className="text-amber-500">Try to include key terms in your answer</span>}
              </div>
            )}

            {/* Model Answer */}
            {isRevealed && (
              <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-700 text-sm" style={{ fontWeight: 600 }}>Model Answer</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{current.modelAnswer}</p>
              </div>
            )}

            {/* Self-grading */}
            {isRevealed && !grade && (
              <div className="mt-4">
                <p className="text-slate-700 text-sm mb-3" style={{ fontWeight: 600 }}>How did you do?</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleGrade("correct")}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border-2 border-green-300 bg-green-50 text-green-700 hover:bg-green-100 transition-all text-sm"
                    style={{ fontWeight: 600 }}
                  >
                    <ThumbsUp className="w-4 h-4" /> Correct
                  </button>
                  <button
                    onClick={() => handleGrade("partial")}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border-2 border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100 transition-all text-sm"
                    style={{ fontWeight: 600 }}
                  >
                    ≈ Partial
                  </button>
                  <button
                    onClick={() => handleGrade("incorrect")}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border-2 border-red-300 bg-red-50 text-red-700 hover:bg-red-100 transition-all text-sm"
                    style={{ fontWeight: 600 }}
                  >
                    <ThumbsDown className="w-4 h-4" /> Missed
                  </button>
                </div>
              </div>
            )}

            {grade && (
              <div className={`mt-4 px-4 py-3 rounded-xl border text-sm ${grade === "correct" ? "bg-green-50 border-green-200 text-green-700" : grade === "partial" ? "bg-amber-50 border-amber-200 text-amber-700" : "bg-red-50 border-red-200 text-red-700"}`}>
                {grade === "correct" ? `✓ Marked correct (+${current.pointValue} pts)` : grade === "partial" ? `≈ Partial credit (+${current.pointValue * 0.5} pts)` : "✗ Marked incorrect (0 pts)"}
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handlePrev}
              disabled={currentIdx === 0}
              className="px-4 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all text-sm"
            >
              ← Back
            </button>

            {!isRevealed ? (
              <button
                onClick={handleReveal}
                disabled={!userAnswer.trim()}
                className="flex-1 py-3 bg-indigo-600 text-white rounded-xl shadow-sm hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                style={{ fontWeight: 600 }}
              >
                <Eye className="w-4 h-4" /> Reveal Model Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={!grade}
                className="flex-1 py-3 bg-indigo-600 text-white rounded-xl shadow-sm hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                style={{ fontWeight: 600 }}
              >
                {currentIdx < filtered.length - 1 ? "Next Question" : "See Results"}
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Progress footer */}
          <div className="mt-4 text-center text-slate-400 text-xs">
            {answered} answered · {graded} graded · {Math.round((graded / filtered.length) * 100)}% complete
          </div>
        </div>
      </div>
    );
  }

  // ── RESULTS ──
  if (phase === "results") {
    return (
      <div className="min-h-screen py-10 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 p-8 text-center mb-6">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg ${pct >= 80 ? "bg-green-500" : pct >= 60 ? "bg-amber-500" : "bg-red-500"}`}>
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-slate-900 mb-1" style={{ fontSize: "1.5rem", fontWeight: 700 }}>Practice Complete!</h2>
            <p className="text-slate-500 text-sm mb-6">
              {pct >= 80 ? "Excellent written responses!" : pct >= 60 ? "Good work — review the missed questions." : "Keep writing — practice makes perfect."}
            </p>

            <div className={`mb-1 ${pct >= 80 ? "text-green-600" : pct >= 60 ? "text-amber-600" : "text-red-500"}`} style={{ fontSize: "3rem", fontWeight: 700 }}>{pct}%</div>
            <div className="text-slate-500 mb-6">{totalPoints.toFixed(1)} / {maxPoints} points</div>

            <div className="w-full bg-slate-100 rounded-full h-3 mb-6">
              <div className={`h-3 rounded-full transition-all ${pct >= 80 ? "bg-green-500" : pct >= 60 ? "bg-amber-500" : "bg-red-500"}`} style={{ width: `${pct}%` }} />
            </div>

            {/* Grade breakdown */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { label: "Correct", count: Object.values(selfGrade).filter(g => g === "correct").length, color: "text-green-600 bg-green-50 border-green-200" },
                { label: "Partial", count: Object.values(selfGrade).filter(g => g === "partial").length, color: "text-amber-600 bg-amber-50 border-amber-200" },
                { label: "Missed", count: Object.values(selfGrade).filter(g => g === "incorrect").length, color: "text-red-600 bg-red-50 border-red-200" },
              ].map(({ label, count, color }) => (
                <div key={label} className={`rounded-xl border p-3 ${color}`}>
                  <div style={{ fontSize: "1.5rem", fontWeight: 700 }}>{count}</div>
                  <div className="text-xs">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Review list */}
          <div className="flex flex-col gap-4 mb-6">
            {filtered.map((q, i) => {
              const g = selfGrade[q.id];
              const userAns = answers[q.id];
              return (
                <div key={q.id} className={`bg-white rounded-2xl shadow-sm border-l-4 border border-slate-100 p-5 ${g === "correct" ? "border-l-green-500" : g === "partial" ? "border-l-amber-400" : "border-l-red-400"}`}>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 text-sm">Q{i + 1}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${catColors[q.category]}`}>{q.category}</span>
                    </div>
                    <span className={`text-xs ${g === "correct" ? "text-green-600" : g === "partial" ? "text-amber-600" : "text-red-500"}`} style={{ fontWeight: 600 }}>
                      {g === "correct" ? `+${q.pointValue} pts` : g === "partial" ? `+${q.pointValue * 0.5} pts` : "0 pts"}
                    </span>
                  </div>
                  <p className="text-slate-700 text-sm mb-2" style={{ fontWeight: 500 }}>{q.question}</p>
                  {userAns && <p className="text-slate-400 text-xs mb-2 italic">Your answer: "{userAns.slice(0, 120)}{userAns.length > 120 ? "…" : ""}"</p>}
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-100 text-xs text-slate-600 leading-relaxed">
                    <span className="text-blue-700" style={{ fontWeight: 600 }}>Model: </span>{q.modelAnswer}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-3">
            <button onClick={reset} className="flex-1 py-3 bg-indigo-600 text-white rounded-xl shadow-sm hover:bg-indigo-700 transition-all flex items-center justify-center gap-2" style={{ fontWeight: 600 }}>
              <RotateCcw className="w-4 h-4" /> Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
