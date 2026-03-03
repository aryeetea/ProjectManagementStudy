import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw, BookOpen, CheckCircle, XCircle, Shuffle } from "lucide-react";

interface Flashcard {
  id: number;
  topic: string;
  front: string;
  back: string;
}

const flashcards: Flashcard[] = [
  { id: 1, topic: "Stakeholder Management", front: "What is a Stakeholder?", back: "A person or group that is affected by or has an interest in a project. They can influence the project's outcome and include clients, team members, and sponsors." },
  { id: 2, topic: "Stakeholder Management", front: "What is the role of Stakeholders?", back: "Stakeholders provide input, approve decisions, offer feedback, and support or challenge the project. Engaging them is critical to project success." },
  { id: 3, topic: "Analysis Tools", front: "What does SWOT stand for?", back: "Strengths, Weaknesses, Opportunities, Threats. It's a strategic planning tool used to evaluate a project or organization's position." },
  { id: 4, topic: "Scope Management", front: "What is Scope Creep?", back: "The gradual, unauthorized expansion of project scope without adjusting time, cost, or resources. It's one of the biggest risks in project management." },
  { id: 5, topic: "Project Lifecycle", front: "What are the 5 Project Phases?", back: "1. Initiation\n2. Planning\n3. Execution\n4. Monitoring & Controlling\n5. Closing\n\nThese form the standard project management lifecycle (PMBOK)." },
  { id: 6, topic: "Methodologies", front: "What is the Waterfall Model?", back: "A linear, sequential approach where each phase must be completed before the next begins. Best for projects with stable, well-defined requirements." },
  { id: 7, topic: "Methodologies", front: "What is Agile / Scrum?", back: "An iterative methodology using short sprints (1–4 weeks). Daily standups, sprint reviews, and continuous feedback are core practices. Best for evolving requirements." },
  { id: 8, topic: "Methodologies", front: "What is the Spiral Model?", back: "A risk-driven model that combines iterative development with systematic design. It spirals through planning, risk analysis, engineering, and evaluation phases." },
  { id: 9, topic: "Scope Management", front: "What is a WBS?", back: "Work Breakdown Structure — a hierarchical decomposition of the total work needed to complete a project. Breaks large tasks into manageable pieces." },
  { id: 10, topic: "Scope Management", front: "What is a WBS Dictionary?", back: "A companion document to the WBS that describes each task in detail, including scope, owner, resources needed, and acceptance criteria." },
  { id: 11, topic: "Project Planning", front: "What is a Gantt Chart?", back: "A bar chart that shows a project schedule with tasks on the Y-axis and time on the X-axis. It visually represents task durations, dependencies, and milestones." },
  { id: 12, topic: "Project Planning", front: "What is a Weighted Matrix?", back: "A decision tool that assigns weights (importance) to criteria, then scores options against those criteria. Used to objectively compare alternatives." },
  { id: 13, topic: "Project Deliverables", front: "What is a Deliverable?", back: "A tangible or intangible output produced as a result of project activities. Examples: software, reports, presentations, prototypes, or documentation." },
  { id: 14, topic: "Risk Management", front: "What is Risk Management?", back: "The process of identifying, analyzing, and responding to potential risks. It aims to minimize negative impacts and maximize positive opportunities in a project." },
  { id: 15, topic: "Methodologies", front: "What is the Spiral Model's relationship to Agile?", back: "The Spiral model is considered Agile because it focuses on repetition and continuous feedback loops. Each spiral cycle refines the product incrementally." },
  { id: 16, topic: "Project Lifecycle", front: "What happens in the Initiation Phase?", back: "The project is defined at a broad level. Key activities: defining the project charter, identifying stakeholders, and getting formal authorization to proceed." },
  { id: 17, topic: "Project Lifecycle", front: "What happens in the Closing Phase?", back: "Formal project closure including delivering final outputs, releasing resources, documenting lessons learned, and getting formal sign-off from stakeholders." },
  { id: 18, topic: "Analysis Tools", front: "What is a Stakeholder Analysis?", back: "A technique to identify stakeholders and assess their interests, influence, and impact on the project. Helps prioritize communication and engagement strategies." },
  { id: 19, topic: "Scope Management", front: "How do you prevent Scope Creep?", back: "Define clear requirements upfront, use a formal change control process, document all scope changes, get approval before implementing changes, and communicate regularly." },
  { id: 20, topic: "Project Planning", front: "What is Critical Path Method (CPM)?", back: "A technique used to identify the longest sequence of dependent tasks that determines the minimum project duration. Tasks on the critical path cannot be delayed." },
];

const topics = ["All Topics", ...Array.from(new Set(flashcards.map(f => f.topic)))];

const topicColors: Record<string, string> = {
  "Stakeholder Management": "bg-purple-100 text-purple-700",
  "Analysis Tools": "bg-amber-100 text-amber-700",
  "Scope Management": "bg-rose-100 text-rose-700",
  "Project Lifecycle": "bg-green-100 text-green-700",
  "Methodologies": "bg-blue-100 text-blue-700",
  "Project Planning": "bg-indigo-100 text-indigo-700",
  "Project Deliverables": "bg-sky-100 text-sky-700",
  "Risk Management": "bg-orange-100 text-orange-700",
};

export function FlashcardsPage() {
  const [selectedTopic, setSelectedTopic] = useState("All Topics");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<Set<number>>(new Set());
  const [reviewing, setReviewing] = useState<Set<number>>(new Set());
  const [shuffled, setShuffled] = useState(false);
  const [cardOrder, setCardOrder] = useState<number[]>(flashcards.map((_, i) => i));

  const filtered = selectedTopic === "All Topics"
    ? flashcards
    : flashcards.filter(f => f.topic === selectedTopic);

  const displayCards = cardOrder.map(i => flashcards[i]).filter(f =>
    selectedTopic === "All Topics" || f.topic === selectedTopic
  );

  const current = displayCards[currentIndex];

  const goNext = () => {
    setFlipped(false);
    setTimeout(() => setCurrentIndex(i => Math.min(i + 1, displayCards.length - 1)), 150);
  };

  const goPrev = () => {
    setFlipped(false);
    setTimeout(() => setCurrentIndex(i => Math.max(i - 1, 0)), 150);
  };

  const markKnown = () => {
    setKnown(prev => new Set([...prev, current.id]));
    setReviewing(prev => { const s = new Set(prev); s.delete(current.id); return s; });
    goNext();
  };

  const markReview = () => {
    setReviewing(prev => new Set([...prev, current.id]));
    setKnown(prev => { const s = new Set(prev); s.delete(current.id); return s; });
    goNext();
  };

  const handleShuffle = () => {
    const indices = filtered.map(f => flashcards.indexOf(f));
    const shuffledIndices = [...indices].sort(() => Math.random() - 0.5);
    setCardOrder(shuffledIndices);
    setCurrentIndex(0);
    setFlipped(false);
    setShuffled(true);
  };

  const handleTopicChange = (topic: string) => {
    setSelectedTopic(topic);
    setCurrentIndex(0);
    setFlipped(false);
    setCardOrder(flashcards.map((_, i) => i));
    setShuffled(false);
  };

  const reset = () => {
    setCurrentIndex(0);
    setFlipped(false);
    setKnown(new Set());
    setReviewing(new Set());
    setCardOrder(flashcards.map((_, i) => i));
    setShuffled(false);
  };

  const progress = displayCards.length > 0 ? ((currentIndex + 1) / displayCards.length) * 100 : 0;

  if (!current) return null;

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3 float-bob inline-block">🧠</div>
          <h1 className="font-display mb-2" style={{ fontSize: "2.2rem", fontWeight: 700, color: "#1c0a00" }}>
            Flashcards
          </h1>
          <p style={{ color: "#6b7280", fontWeight: 600 }}>Tap a card to flip it! Mark what you know and what needs review. 📚</p>
        </div>

        {/* Topic Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {topics.map(topic => (
            <button
              key={topic}
              onClick={() => handleTopicChange(topic)}
              className="px-4 py-2 rounded-full text-sm transition-all duration-200 hover:-translate-y-0.5"
              style={selectedTopic === topic
                ? { background: "linear-gradient(135deg, #dc2626, #f59e0b)", color: "#fff", fontWeight: 700, boxShadow: "0 3px 10px rgba(220,38,38,0.3)" }
                : { background: "#fff", color: "#b91c1c", border: "2px solid #fecaca", fontWeight: 600 }}
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Progress + Controls */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm" style={{ color: "#9ca3af", fontWeight: 700 }}>
            Card {currentIndex + 1} / {displayCards.length}
          </span>
          <div className="flex items-center gap-3">
            <span className="text-sm" style={{ color: "#10b981", fontWeight: 700 }}>✅ {known.size} known</span>
            <span className="text-sm" style={{ color: "#f97316", fontWeight: 700 }}>🔁 {reviewing.size} review</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full rounded-full h-3 mb-6 overflow-hidden" style={{ background: "#fee2e2" }}>
          <div
            className="h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%`, background: "linear-gradient(90deg, #dc2626, #f59e0b)" }}
          />
        </div>

        {/* Card */}
        <div
          className="cursor-pointer mb-6"
          style={{ perspective: "1000px" }}
          onClick={() => setFlipped(f => !f)}
        >
          <div
            className="relative w-full transition-transform duration-500"
            style={{ transformStyle: "preserve-3d", transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)", height: "280px" }}
          >
            {/* Front */}
            <div
              className="absolute inset-0 rounded-3xl flex flex-col items-center justify-center p-8 text-center"
              style={{ backfaceVisibility: "hidden", background: "#fff", border: "2px solid #fecaca", boxShadow: "0 8px 32px rgba(220,38,38,0.1)" }}
            >
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs mb-4"
                style={{ background: "#fef2f2", color: "#b91c1c", border: "1.5px solid #fecaca", fontWeight: 700 }}
              >
                📚 {current.topic}
              </span>
              <h2 style={{ fontSize: "1.2rem", fontWeight: 800, lineHeight: 1.5, color: "#1c0a00" }}>
                {current.front}
              </h2>
              <p className="text-sm mt-4" style={{ color: "#fca5a5", fontWeight: 600 }}>👆 Tap to reveal answer</p>
            </div>

            {/* Back */}
            <div
              className="absolute inset-0 rounded-3xl flex flex-col items-center justify-center p-8 text-center"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)", background: "linear-gradient(135deg, #dc2626, #ef4444, #f59e0b)", boxShadow: "0 8px 32px rgba(220,38,38,0.25)" }}
            >
              <div className="text-xs mb-4 uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.7)", fontWeight: 700 }}>✨ Answer</div>
              <p className="text-white whitespace-pre-line" style={{ fontSize: "1rem", lineHeight: 1.7, fontWeight: 600 }}>
                {current.back}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <button
            onClick={goPrev}
            disabled={currentIndex === 0}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border-2 text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5"
            style={{ borderColor: "#fecaca", color: "#b91c1c", fontWeight: 700, background: "#fff" }}
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={markKnown}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border-2 text-sm transition-all hover:-translate-y-0.5"
              style={{ background: "#f0fdf4", borderColor: "#86efac", color: "#16a34a", fontWeight: 700 }}
            >
              ✅ Got it!
            </button>
            <button
              onClick={markReview}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border-2 text-sm transition-all hover:-translate-y-0.5"
              style={{ background: "#fff7ed", borderColor: "#fed7aa", color: "#ea580c", fontWeight: 700 }}
            >
              🔁 Review
            </button>
          </div>

          <button
            onClick={goNext}
            disabled={currentIndex === displayCards.length - 1}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border-2 text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5"
            style={{ borderColor: "#fecaca", color: "#b91c1c", fontWeight: 700, background: "#fff" }}
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Extra Controls */}
        <div className="flex justify-center gap-3">
          <button
            onClick={handleShuffle}
            className="flex items-center gap-1.5 px-4 py-2 rounded-2xl border-2 text-sm transition-all hover:-translate-y-0.5"
            style={{ borderColor: "#fecaca", color: "#b91c1c", fontWeight: 700, background: "#fff" }}
          >
            <Shuffle className="w-4 h-4" /> 🔀 Shuffle
          </button>
          <button
            onClick={reset}
            className="flex items-center gap-1.5 px-4 py-2 rounded-2xl border-2 text-sm transition-all hover:-translate-y-0.5"
            style={{ borderColor: "#fde68a", color: "#d97706", fontWeight: 700, background: "#fff" }}
          >
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
        </div>

        {/* Card Grid Preview */}
        <div className="mt-12">
          <h3 className="mb-4" style={{ fontWeight: 800, color: "#1c0a00", fontSize: "1rem" }}>📋 All Cards</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {displayCards.map((card, i) => (
              <button
                key={card.id}
                onClick={() => { setCurrentIndex(i); setFlipped(false); }}
                className="text-left p-3 rounded-2xl border-2 transition-all text-sm hover:-translate-y-0.5"
                style={
                  i === currentIndex
                    ? { borderColor: "#ef4444", background: "#fef2f2" }
                    : known.has(card.id)
                    ? { borderColor: "#86efac", background: "#f0fdf4" }
                    : reviewing.has(card.id)
                    ? { borderColor: "#fed7aa", background: "#fff7ed" }
                    : { borderColor: "#fecaca", background: "#fff" }
                }
              >
                <div className="text-xs mb-1 px-2 py-0.5 rounded-full inline-block" style={{ fontSize: "0.65rem", background: "#fef2f2", color: "#b91c1c", fontWeight: 700 }}>
                  {card.topic}
                </div>
                <div className="line-clamp-2" style={{ fontWeight: 700, fontSize: "0.8rem", color: "#374151" }}>{card.front}</div>
                {known.has(card.id) && <div className="text-xs mt-1" style={{ color: "#16a34a", fontWeight: 700 }}>✅ Known</div>}
                {reviewing.has(card.id) && <div className="text-xs mt-1" style={{ color: "#ea580c", fontWeight: 700 }}>🔁 Review</div>}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}