import { useState, useEffect } from "react";
import { CheckCircle, XCircle, RotateCcw, Trophy, ChevronRight, Shuffle, Link2 } from "lucide-react";

interface Pair {
  id: number;
  term: string;
  definition: string;
}

interface Round {
  title: string;
  subtitle: string;
  pairs: Pair[];
}

const rounds: Round[] = [
  {
    title: "Round 1 — Core Concepts",
    subtitle: "Match each IT PM term to its correct definition.",
    pairs: [
      { id: 1, term: "Stakeholder", definition: "Any person or group affected by or interested in a project's outcome." },
      { id: 2, term: "Scope Creep", definition: "Uncontrolled expansion of project scope without adjusting time, cost, or resources." },
      { id: 3, term: "WBS", definition: "A hierarchical decomposition of all work needed to complete a project." },
      { id: 4, term: "Deliverable", definition: "A measurable, tangible output produced as a result of project activities." },
      { id: 5, term: "SWOT", definition: "A strategic analysis framework: Strengths, Weaknesses, Opportunities, Threats." },
      { id: 6, term: "Gantt Chart", definition: "A bar chart that visually shows task timelines, durations, and dependencies." },
      { id: 7, term: "Risk Management", definition: "The process of identifying, analyzing, and responding to potential project risks." },
      { id: 8, term: "Milestone", definition: "A significant point or event in a project timeline used to measure progress." },
      { id: 9, term: "Project Charter", definition: "A formal document authorizing the project and outlining its objectives and scope." },
      { id: 10, term: "Critical Path", definition: "The longest sequence of dependent tasks that determines the minimum project duration." },
    ],
  },
  {
    title: "Round 2 — Methodologies",
    subtitle: "Match each project management methodology to its key characteristic.",
    pairs: [
      { id: 11, term: "Waterfall", definition: "A linear, sequential model where each phase must be completed before the next begins." },
      { id: 12, term: "Agile", definition: "An iterative approach focused on flexibility, collaboration, and continuous delivery." },
      { id: 13, term: "Scrum", definition: "An Agile framework using short sprints and daily standups to manage work." },
      { id: 14, term: "Spiral Model", definition: "A risk-driven iterative model that cycles through planning, risk analysis, and engineering." },
      { id: 15, term: "Prototype Model", definition: "Builds a preliminary version of the system to gather user feedback before full development." },
      { id: 16, term: "Sprint", definition: "A time-boxed iteration in Scrum, typically lasting 1–4 weeks, to deliver a product increment." },
      { id: 17, term: "Product Backlog", definition: "A prioritized list of features, changes, and fixes needed for the product." },
      { id: 18, term: "Daily Standup", definition: "A short 15-minute daily meeting to discuss progress, plans, and blockers." },
      { id: 19, term: "Kanban", definition: "A visual workflow management method using boards and cards to track task progress." },
      { id: 20, term: "Retrospective", definition: "A Scrum ceremony where the team reflects on the sprint to identify improvements." },
    ],
  },
  {
    title: "Round 3 — Planning & Control",
    subtitle: "Match each planning concept to its definition.",
    pairs: [
      { id: 21, term: "WBS Dictionary", definition: "A document describing each WBS element in detail including scope, resources, and acceptance criteria." },
      { id: 22, term: "Weighted Matrix", definition: "A decision tool that scores options against weighted criteria to objectively compare alternatives." },
      { id: 23, term: "Change Control", definition: "A formal process to evaluate, approve, and implement changes to a project's scope, schedule, or cost." },
      { id: 24, term: "Baseline", definition: "The approved version of a project plan used as a reference point to measure performance." },
      { id: 25, term: "Resource Leveling", definition: "Adjusting the project schedule to resolve resource over-allocation or conflicts." },
      { id: 26, term: "Float / Slack", definition: "The amount of time a task can be delayed without affecting the project end date." },
      { id: 27, term: "Earned Value", definition: "A method to measure project performance by comparing planned vs actual work completed." },
      { id: 28, term: "Stakeholder Register", definition: "A document that lists all stakeholders along with their interest, influence, and communication needs." },
      { id: 29, term: "Risk Register", definition: "A log of identified risks, their probability, impact, and mitigation strategies." },
      { id: 30, term: "Lessons Learned", definition: "Documentation of what went well and what could be improved, captured during project closing." },
    ],
  },
];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

type MatchResult = { termId: number; defId: number; correct: boolean } | null;

export function MatchingPage() {
  const [roundIndex, setRoundIndex] = useState(0);
  const [shuffledTerms, setShuffledTerms] = useState<Pair[]>([]);
  const [shuffledDefs, setShuffledDefs] = useState<Pair[]>([]);
  const [selectedTerm, setSelectedTerm] = useState<number | null>(null);
  const [matches, setMatches] = useState<Record<number, number>>({}); // termId -> defId
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState<"playing" | "result" | "complete">("playing");
  const [roundScores, setRoundScores] = useState<number[]>([]);

  const round = rounds[roundIndex];

  const initRound = () => {
    setShuffledTerms(shuffle(round.pairs));
    setShuffledDefs(shuffle(round.pairs));
    setSelectedTerm(null);
    setMatches({});
    setSubmitted(false);
    setScore(0);
    setPhase("playing");
  };

  useEffect(() => { initRound(); }, [roundIndex]);

  const handleTermClick = (id: number) => {
    if (submitted) return;
    setSelectedTerm(id === selectedTerm ? null : id);
  };

  const handleDefClick = (defId: number) => {
    if (submitted || selectedTerm === null) return;
    // If this def is already matched to another term, unlink it
    const existingTerm = Object.entries(matches).find(([, v]) => v === defId);
    if (existingTerm) {
      const updated = { ...matches };
      delete updated[parseInt(existingTerm[0])];
      updated[selectedTerm] = defId;
      setMatches(updated);
    } else {
      setMatches(prev => ({ ...prev, [selectedTerm]: defId }));
    }
    setSelectedTerm(null);
  };

  const handleSubmit = () => {
    let correct = 0;
    round.pairs.forEach(p => {
      if (matches[p.id] === p.id) correct++;
    });
    setScore(correct);
    setSubmitted(true);
    setPhase("result");
    setRoundScores(prev => [...prev, correct]);
  };

  const handleNext = () => {
    if (roundIndex < rounds.length - 1) {
      setRoundIndex(i => i + 1);
    } else {
      setPhase("complete");
    }
  };

  const getTermStyle = (termId: number) => {
    if (submitted) {
      const correct = matches[termId] === termId;
      return correct
        ? "border-green-500 bg-green-50 text-green-800"
        : matches[termId] !== undefined
        ? "border-red-400 bg-red-50 text-red-700"
        : "border-slate-200 bg-slate-50 text-slate-400";
    }
    if (selectedTerm === termId) return "border-blue-600 bg-blue-50 text-blue-800 shadow-sm";
    if (matches[termId] !== undefined) return "border-indigo-300 bg-indigo-50 text-indigo-700";
    return "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50 cursor-pointer";
  };

  const getDefStyle = (defId: number) => {
    const isMatchedBySelected = selectedTerm !== null && matches[selectedTerm] === defId;
    const matchedTermId = Object.entries(matches).find(([, v]) => v === defId)?.[0];
    if (submitted) {
      const correct = matchedTermId && parseInt(matchedTermId) === defId;
      if (!matchedTermId) return "border-slate-200 bg-slate-50 text-slate-400";
      return correct
        ? "border-green-500 bg-green-50 text-green-800"
        : "border-red-400 bg-red-50 text-red-700";
    }
    if (selectedTerm !== null) return "border-blue-200 bg-blue-50/50 text-slate-700 hover:border-blue-500 hover:bg-blue-100 cursor-pointer";
    if (matchedTermId) return "border-indigo-300 bg-indigo-50 text-indigo-700";
    return "border-slate-200 bg-white text-slate-700";
  };

  const matchedCount = Object.keys(matches).length;
  const pct = Math.round((score / round.pairs.length) * 100);

  // Complete screen
  if (phase === "complete") {
    const totalScore = roundScores.reduce((a, b) => a + b, 0);
    const totalPossible = rounds.reduce((a, r) => a + r.pairs.length, 0);
    const totalPct = Math.round((totalScore / totalPossible) * 100);
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-lg mx-auto text-center">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg ${totalPct >= 80 ? "bg-green-500" : totalPct >= 60 ? "bg-amber-500" : "bg-blue-500"}`}>
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-slate-900 mb-2" style={{ fontSize: "1.8rem", fontWeight: 700 }}>All Rounds Complete!</h1>
          <p className="text-slate-500 mb-8">
            {totalPct >= 80 ? "Excellent matching skills!" : totalPct >= 60 ? "Good work — review the tricky ones." : "Keep practicing to strengthen your memory."}
          </p>
          <div className={`mb-2 ${totalPct >= 80 ? "text-green-600" : totalPct >= 60 ? "text-amber-600" : "text-red-500"}`} style={{ fontSize: "3.5rem", fontWeight: 700 }}>{totalPct}%</div>
          <p className="text-slate-500 mb-8">{totalScore} / {totalPossible} correct across {rounds.length} rounds</p>
          <div className="flex flex-col gap-2 mb-8">
            {rounds.map((r, i) => (
              <div key={i} className="flex items-center justify-between bg-white rounded-xl border border-slate-100 p-3 shadow-sm text-sm">
                <span className="text-slate-600">{r.title}</span>
                <span className={`${roundScores[i] >= r.pairs.length * 0.8 ? "text-green-600" : "text-amber-600"}`} style={{ fontWeight: 600 }}>
                  {roundScores[i]}/{r.pairs.length}
                </span>
              </div>
            ))}
          </div>
          <button
            onClick={() => { setRoundIndex(0); setRoundScores([]); setPhase("playing"); initRound(); }}
            className="w-full py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
            style={{ fontWeight: 600 }}
          >
            <RotateCcw className="w-4 h-4" /> Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-full text-xs mb-3" style={{ fontWeight: 600 }}>
            <Link2 className="w-3.5 h-3.5" />
            Round {roundIndex + 1} of {rounds.length}
          </div>
          <h1 className="text-slate-900 mb-1" style={{ fontSize: "1.8rem", fontWeight: 700 }}>{round.title}</h1>
          <p className="text-slate-500">{round.subtitle}</p>
        </div>

        {/* Round progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          {rounds.map((_, i) => (
            <div key={i} className={`h-2 rounded-full transition-all ${i === roundIndex ? "w-8 bg-blue-600" : i < roundIndex ? "w-2 bg-green-500" : "w-2 bg-slate-200"}`} />
          ))}
        </div>

        {/* Instructions */}
        {selectedTerm !== null && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 mb-4 text-sm text-blue-700 text-center">
            Term selected — now click the matching definition on the right ➜
          </div>
        )}

        {/* Progress bar */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-slate-500 text-sm">{matchedCount}/{round.pairs.length} matched</span>
          {submitted && (
            <span className={`text-sm ${pct >= 80 ? "text-green-600" : pct >= 60 ? "text-amber-600" : "text-red-500"}`} style={{ fontWeight: 600 }}>
              Score: {score}/{round.pairs.length}
            </span>
          )}
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2 mb-6">
          <div className="bg-blue-500 h-2 rounded-full transition-all" style={{ width: `${(matchedCount / round.pairs.length) * 100}%` }} />
        </div>

        {/* Matching Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          {/* Terms column */}
          <div className="flex flex-col gap-2">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-1 px-1" style={{ fontWeight: 600 }}>Terms</div>
            {shuffledTerms.map(pair => {
              const matchedDefId = matches[pair.id];
              const matchedDef = matchedDefId !== undefined ? round.pairs.find(p => p.id === matchedDefId) : null;
              return (
                <button
                  key={pair.id}
                  onClick={() => handleTermClick(pair.id)}
                  className={`relative w-full text-left px-4 py-3 rounded-xl border-2 transition-all text-sm ${getTermStyle(pair.id)}`}
                >
                  <div style={{ fontWeight: 600 }}>{pair.term}</div>
                  {matchedDef && !submitted && (
                    <div className="text-indigo-500 text-xs mt-0.5 truncate">→ {matchedDef.definition.slice(0, 45)}…</div>
                  )}
                  {submitted && matches[pair.id] !== undefined && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      {matches[pair.id] === pair.id
                        ? <CheckCircle className="w-4 h-4 text-green-500" />
                        : <XCircle className="w-4 h-4 text-red-400" />}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Definitions column */}
          <div className="flex flex-col gap-2">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-1 px-1" style={{ fontWeight: 600 }}>Definitions</div>
            {shuffledDefs.map(pair => {
              const isMatched = Object.values(matches).includes(pair.id);
              return (
                <button
                  key={pair.id}
                  onClick={() => handleDefClick(pair.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all text-sm leading-snug ${getDefStyle(pair.id)}`}
                >
                  {pair.definition}
                  {submitted && isMatched && (
                    <div className="mt-1 text-xs" style={{ fontWeight: 600 }}>
                      {Object.entries(matches).find(([, v]) => v === pair.id)?.[0] === String(pair.id)
                        ? <span className="text-green-600">✓ Correct match</span>
                        : <span className="text-red-500">✗ Correct: {round.pairs.find(p => p.id === pair.id)?.term}</span>}
                    </div>
                  )}
                  {submitted && !isMatched && (
                    <div className="mt-1 text-xs text-slate-400">Not matched — Correct: <span className="text-blue-600">{round.pairs.find(p => p.id === pair.id)?.term}</span></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Summary (after submit) */}
        {submitted && phase === "result" && (
          <div className={`rounded-2xl p-5 mb-6 border ${pct >= 80 ? "bg-green-50 border-green-200" : pct >= 60 ? "bg-amber-50 border-amber-200" : "bg-red-50 border-red-200"}`}>
            <div className="flex items-center justify-between">
              <div>
                <div className={`mb-1 ${pct >= 80 ? "text-green-700" : pct >= 60 ? "text-amber-700" : "text-red-700"}`} style={{ fontSize: "1.5rem", fontWeight: 700 }}>
                  {pct}% — {score}/{round.pairs.length} correct
                </div>
                <p className={`text-sm ${pct >= 80 ? "text-green-600" : pct >= 60 ? "text-amber-600" : "text-red-600"}`}>
                  {pct >= 80 ? "Excellent! You've mastered this round." : pct >= 60 ? "Good effort! Review the incorrect pairs." : "Keep practicing — check the correct matches above."}
                </p>
              </div>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${pct >= 80 ? "bg-green-500" : pct >= 60 ? "bg-amber-500" : "bg-red-500"}`}>
                <Trophy className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={initRound}
            className="flex items-center gap-1.5 px-4 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all text-sm"
          >
            <Shuffle className="w-4 h-4" /> Reshuffle
          </button>

          {!submitted ? (
            <button
              onClick={handleSubmit}
              disabled={matchedCount < round.pairs.length}
              className="flex-1 py-3 bg-blue-600 text-white rounded-xl shadow-sm hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              style={{ fontWeight: 600 }}
            >
              Submit {matchedCount < round.pairs.length ? `(${matchedCount}/${round.pairs.length} matched)` : "Answers"}
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex-1 py-3 bg-blue-600 text-white rounded-xl shadow-sm hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
              style={{ fontWeight: 600 }}
            >
              {roundIndex < rounds.length - 1 ? "Next Round" : "See Final Results"}
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
