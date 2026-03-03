import { useState, useRef } from "react";
import {
  FileText, ChevronRight, ChevronDown, Eye, EyeOff, RotateCcw, Trophy,
  Info, BookOpen, CheckCircle, Star, Lightbulb, Target, AlertTriangle,
  Users, BarChart2, Layers, GitBranch, Shield, List, Lock, Unlock,
  DollarSign, Award, Settings, Briefcase, ClipboardList,
} from "lucide-react";

interface RubricItem { label: string; description: string; }

interface OpenQ {
  id: number;
  category: string;
  difficulty: "Foundation" | "Intermediate" | "Advanced";
  question: string;
  context?: string;
  bulletPoints?: string[];
  rubric: RubricItem[];
  modelAnswer: string;
  wordTarget: string;
  tips: string[];
  icon: React.ElementType;
}

const questions: OpenQ[] = [
  // ── PROJECT FOUNDATIONS ──
  {
    id: 1, category: "Project Foundations", difficulty: "Foundation", icon: BookOpen,
    question: "Explain the five phases of the project management lifecycle in detail. For each phase, describe its purpose, key activities, and main deliverables.",
    wordTarget: "250–400 words",
    rubric: [
      { label: "Completeness", description: "All 5 phases named and described." },
      { label: "Purpose", description: "Clear explanation of why each phase exists." },
      { label: "Key Activities", description: "At least 2 activities listed per phase." },
      { label: "Deliverables", description: "At least 1 deliverable identified per phase." },
      { label: "Clarity", description: "Well-structured and logically ordered." },
    ],
    tips: ["Use numbered headings for each phase.", "Include the PMBOK names: Initiation, Planning, Execution, Monitoring & Controlling, Closing.", "Don't just list — explain why each phase matters."],
    modelAnswer: `The five phases of the project management lifecycle are:

1. INITIATION — The project is formally defined and authorized. The PM identifies the business need, defines high-level objectives, identifies key stakeholders, and creates the Project Charter. The Charter formally authorizes the project and names the PM.

2. PLANNING — The most critical phase. The team develops a detailed roadmap covering scope, schedule, budget, resources, risk, communication, and quality. Key deliverables: Project Management Plan, WBS, Gantt chart, Risk Register. Poor planning is the most common cause of project failure.

3. EXECUTION — The project plan is carried out. The team completes work packages defined in the WBS, the PM coordinates resources and manages stakeholder expectations. Key deliverables are the actual project outputs — software, reports, products. This phase consumes the most resources and time.

4. MONITORING & CONTROLLING — Running parallel to Execution. Involves tracking actual progress against the baseline. The PM monitors scope, schedule, and cost using tools like Earned Value Analysis. Change requests are evaluated through the Change Control process. Deliverables include performance reports and change logs.

5. CLOSING — The project is formally completed. Final deliverables are handed over, stakeholder sign-off obtained, contracts closed, resources released, and Lessons Learned documented. Often neglected but essential for organizational learning.

Each phase builds on the previous one — skipping or rushing any phase significantly increases project risk.`,
  },
  {
    id: 2, category: "Project Foundations", difficulty: "Foundation", icon: Users,
    question: "Define 'stakeholder' in project management. Explain the importance of stakeholder identification and engagement throughout a project lifecycle. Use at least two real-world examples to support your answer.",
    wordTarget: "200–350 words",
    rubric: [
      { label: "Definition", description: "Accurate definition of stakeholder." },
      { label: "Identification", description: "Explains why identifying stakeholders early matters." },
      { label: "Engagement", description: "Covers ongoing communication and involvement." },
      { label: "Examples", description: "At least 2 relevant, specific real-world examples." },
      { label: "Impact on Success", description: "Links stakeholder management to project success/failure." },
    ],
    tips: ["Distinguish between internal and external stakeholders.", "Mention the Stakeholder Register as a formal tool.", "Use specific, realistic examples — not vague ones."],
    modelAnswer: `A stakeholder is any individual, group, or organization affected by or able to affect a project's outcome. Stakeholders include internal parties (team members, project sponsors, executives) and external parties (clients, end users, regulators, vendors).

Stakeholder identification is critical because failing to identify key stakeholders early leads to missed requirements, opposition during execution, and project failure. A Stakeholder Register is created during Initiation to document each stakeholder's interests, influence, and communication needs.

Ongoing engagement ensures stakeholders receive the right information at the right frequency — keeping sponsors informed through status reports, involving end users in requirements reviews, and managing resistant stakeholders proactively.

EXAMPLE 1 — Hospital IT System: A hospital implementing a new electronic health records system failed to engage nursing staff (the primary users). The resulting system didn't match clinical workflows, requiring expensive redesign. Had nurses been involved through user interviews and prototype testing, these issues would have been identified before development.

EXAMPLE 2 — City Infrastructure Project: A council planning a new road failed to consult local residents and businesses. Public protests and legal challenges caused a 6-month delay. A proper stakeholder identification and community engagement plan would have built early support and avoided the disruption.

In summary, effective stakeholder management reduces resistance, improves requirement quality, and dramatically increases the likelihood of project success.`,
  },
  {
    id: 3, category: "Project Foundations", difficulty: "Foundation", icon: Shield,
    question: "What is a Project Charter? Describe its purpose, key contents, and explain why it is considered the most important document at the start of a project.",
    wordTarget: "200–300 words",
    rubric: [
      { label: "Definition", description: "Accurately defines what a Project Charter is." },
      { label: "Purpose", description: "Explains formal authorization and PM authority." },
      { label: "Key Contents", description: "Lists at least 5 specific elements." },
      { label: "Importance", description: "Explains why it's foundational to the project." },
      { label: "Consequences", description: "Describes what happens without a charter." },
    ],
    tips: ["List the contents as bullet points for clarity.", "Emphasize that the Charter gives the PM formal authority.", "Explain real consequences of not having one."],
    modelAnswer: `A Project Charter is a formal document that officially authorizes a project to begin and grants the Project Manager authority to apply organizational resources. It is created during Initiation and signed by the project sponsor.

Key contents include:
- Project title and description
- Business justification (why this project exists)
- Project objectives and success criteria
- High-level scope (inclusions and exclusions)
- Key stakeholders and their roles
- Preliminary budget and timeline
- Assumptions and constraints
- Project Manager's name and level of authority
- Sponsor's signature (formal authorization)

The Project Charter is the most important initiation document because it serves as the foundation for all subsequent planning. Without it, the project manager has no formal authority, the project has no defined boundaries, and stakeholders have no agreed-upon expectations.

Projects without a charter often suffer from scope disputes, authority conflicts, and unclear objectives. If two departments both believe they control a software project's direction, without a charter there's no document to resolve the conflict.

A well-written charter prevents common early failures by establishing clarity, alignment, and accountability before significant work begins.`,
  },

  // ── METHODOLOGIES ──
  {
    id: 4, category: "Methodologies", difficulty: "Foundation", icon: GitBranch,
    question: "Compare and contrast the Waterfall and Agile methodologies. Discuss the advantages and disadvantages of each, and describe a specific project scenario where each would be the most appropriate choice.",
    wordTarget: "300–450 words",
    rubric: [
      { label: "Waterfall Definition", description: "Accurately describes Waterfall as linear and sequential." },
      { label: "Agile Definition", description: "Accurately describes Agile as iterative and flexible." },
      { label: "Advantages & Disadvantages", description: "At least 2 pros and 2 cons for each methodology." },
      { label: "Scenario - Waterfall", description: "A realistic, specific scenario where Waterfall fits." },
      { label: "Scenario - Agile", description: "A realistic, specific scenario where Agile fits." },
      { label: "Comparison Quality", description: "Clear, direct comparison rather than just describing both separately." },
    ],
    tips: ["Use a table to compare them — it shows strong organizational skills.", "Be specific in your scenarios — avoid generic answers like 'a software project'.", "Address the trade-offs honestly — neither is universally better."],
    modelAnswer: `WATERFALL METHODOLOGY
Waterfall is a linear, sequential model where each phase (Requirements, Design, Development, Testing, Deployment) must be completed before the next begins.

Advantages: Clear structure and documentation; easy to manage with fixed timelines; works well when requirements are stable; simple for clients to understand progress.
Disadvantages: Inflexible to changes; testing occurs late (defects found late are expensive); no working product until the end; assumes perfect requirement knowledge upfront.

Best Scenario: A government agency commissioning payroll software with strict regulatory requirements, fixed specifications, and a 12-month deadline. Requirements are clearly documented, unlikely to change, and the client doesn't need early demos.

AGILE METHODOLOGY
Agile is an iterative approach where the project is divided into short sprints (1–4 weeks). Each sprint delivers a working product increment, and requirements evolve based on continuous client feedback.

Advantages: Highly flexible; delivers working software early and often; encourages client collaboration; defects caught earlier; team morale often higher.
Disadvantages: Harder to estimate total cost and timeline; requires active client involvement; can lose focus on final deliverable; documentation sometimes neglected.

Best Scenario: A startup building a mobile food delivery app. The concept is innovative, user feedback will shape features, and the market may shift rapidly. Short sprints allow the team to release, test with real users, and pivot based on what works.

KEY DIFFERENCES:
| Aspect | Waterfall | Agile |
|---|---|---|
| Structure | Linear | Iterative |
| Flexibility | Low | High |
| Client Involvement | Limited | Continuous |
| Best For | Stable requirements | Evolving requirements |

Modern projects often blend both — using Agile for development while maintaining Waterfall-style governance.`,
  },
  {
    id: 5, category: "Methodologies", difficulty: "Intermediate", icon: GitBranch,
    question: "Explain the Spiral Model in detail. Why is it considered a risk-driven methodology? Describe each phase of the spiral cycle and explain why this model is particularly suited to large, complex, high-risk IT projects.",
    wordTarget: "300–450 words",
    rubric: [
      { label: "Model Overview", description: "Clearly explains the Spiral Model's core concept." },
      { label: "Risk-Driven Nature", description: "Explains why risk analysis is central to each cycle." },
      { label: "Four Phases", description: "Accurately describes all 4 phases of each spiral." },
      { label: "Suitability", description: "Gives specific reasons why Spiral suits large, high-risk projects." },
      { label: "Comparison", description: "Briefly contrasts with Waterfall or Agile." },
    ],
    tips: ["Label the four phases clearly: Planning, Risk Analysis, Engineering, Evaluation.", "Explain that risk analysis happens every cycle — not just once.", "Use a real industry example (defense, medical, banking)."],
    modelAnswer: `The Spiral Model is an iterative, risk-driven methodology that combines Waterfall's structured phases with Agile's iterative flexibility. Each loop of the spiral represents one complete development cycle.

THE FOUR PHASES OF EACH SPIRAL CYCLE:
1. Planning — Define objectives, alternatives, and constraints for the current cycle. Identify what the cycle aims to deliver.
2. Risk Analysis — Identify and analyze potential risks for this iteration. Develop mitigation strategies. Create prototypes to test uncertain concepts before full commitment.
3. Engineering (Development) — Design, develop, and test the product for this cycle. Output is a refined prototype or product increment.
4. Evaluation (Customer Feedback) — The client reviews the current iteration, provides feedback, and approves moving to the next spiral. Their input shapes the next cycle's objectives.

WHY IT IS RISK-DRIVEN:
Unlike Waterfall which only performs risk analysis once, the Spiral Model dedicates an entire phase of every cycle to risk identification and mitigation. Risks are continuously re-evaluated as the project evolves. High-risk elements are addressed early — often through prototyping — before significant investment is made.

SUITABILITY FOR LARGE, COMPLEX PROJECTS:
- Large government or defense IT systems where requirements evolve over years.
- Medical device software where regulatory compliance and patient safety require rigorous risk documentation.
- Banking core systems where security vulnerabilities must be identified and mitigated incrementally.

The Spiral Model is inappropriate for small, simple projects due to overhead — continuous risk analysis and documentation add significant complexity. However, for mission-critical, high-budget projects where failure is not an option, it provides a structured yet adaptable framework that balances governance with flexibility.`,
  },
  {
    id: 6, category: "Methodologies", difficulty: "Intermediate", icon: GitBranch,
    question: "Describe the Scrum framework in detail. Explain the roles, events (ceremonies), and artifacts that make up Scrum. How does Scrum enable teams to deliver high-quality software incrementally?",
    wordTarget: "350–500 words",
    rubric: [
      { label: "Roles", description: "Accurately describes all 3 Scrum roles." },
      { label: "Events", description: "Describes all 5 Scrum events." },
      { label: "Artifacts", description: "Explains Product Backlog, Sprint Backlog, and Increment." },
      { label: "Incremental Delivery", description: "Explains how Scrum enables continuous, iterative delivery." },
      { label: "Benefits", description: "Identifies specific benefits: transparency, adaptability, continuous improvement." },
    ],
    tips: ["Organize by Roles, Events, and Artifacts — use clear headings.", "Don't confuse Scrum Master with Project Manager.", "Explain why each event exists, not just what it is."],
    modelAnswer: `Scrum is an Agile framework built on three pillars: Transparency, Inspection, and Adaptation.

SCRUM ROLES:
- Product Owner (PO): Represents the client/business. Manages and prioritizes the Product Backlog, ensuring the team always works on the highest-value items.
- Scrum Master (SM): Facilitates the Scrum process, removes blockers, coaches the organization on Agile practices. A servant-leader, not a traditional manager.
- Development Team: A self-organizing, cross-functional team (3–9 people) responsible for delivering a "Done" product increment each sprint.

SCRUM EVENTS:
1. Sprint: A time-boxed iteration of 1–4 weeks delivering a potentially shippable increment.
2. Sprint Planning: At sprint start — the team selects backlog items, defines the Sprint Goal, and creates the Sprint Backlog.
3. Daily Scrum (Standup): 15-minute daily meeting — What did I do yesterday? What will I do today? Any blockers?
4. Sprint Review: At sprint end — demonstrate completed work to stakeholders for feedback.
5. Sprint Retrospective: After the Review — reflect on the process: what went well, what didn't, what to improve.

SCRUM ARTIFACTS:
- Product Backlog: A prioritized list of all features, bug fixes, and improvements. Owned by the Product Owner. Constantly refined.
- Sprint Backlog: The subset of Product Backlog items selected for the current sprint plus the plan for delivering them.
- Increment: The sum of all completed backlog items — the potentially shippable product produced each sprint.

HOW SCRUM ENABLES INCREMENTAL DELIVERY:
By delivering a working product increment every sprint, Scrum ensures value is delivered early and frequently. This means clients can use and provide feedback on real software after just 2 weeks, defects are discovered early when they're cheap to fix, requirements can evolve as the team adjusts the backlog, and teams continuously improve their process every sprint.

Scrum's power lies in its predictable cadence — a rhythm of sprints that maintains momentum, accountability, and transparency throughout the entire project.`,
  },
  {
    id: 7, category: "Methodologies", difficulty: "Foundation", icon: GitBranch,
    question: "What is the Prototype Model in software development? Explain when it is most appropriate, its advantages and disadvantages, and how it differs from both Waterfall and Agile.",
    wordTarget: "200–300 words",
    rubric: [
      { label: "Definition", description: "Accurately defines the Prototype Model." },
      { label: "When to Use", description: "Explains the right contexts for prototyping." },
      { label: "Advantages", description: "At least 3 advantages identified." },
      { label: "Disadvantages", description: "At least 2 disadvantages identified." },
      { label: "Comparison", description: "Clear contrast with Waterfall and Agile." },
    ],
    tips: ["Focus on why prototyping is good for unclear requirements.", "Mention user feedback as a central benefit.", "Don't confuse prototype with final product."],
    modelAnswer: `The Prototype Model builds a preliminary, working version of the system to gather user feedback before committing to full development. The prototype is refined through multiple iterations based on feedback until the client approves the direction — at which point full development begins.

WHEN MOST APPROPRIATE:
- Requirements are unclear or hard to articulate upfront.
- The system involves a novel user interface or experience.
- The client knows what they want but can't describe it precisely.
- High risk of building the wrong product without early validation.

ADVANTAGES:
- Reduces the risk of requirement misunderstandings — users can react to something tangible.
- Early feedback prevents expensive rework later in development.
- Improves user satisfaction because the final product matches expectations.
- Useful for demonstrating feasibility of a concept.

DISADVANTAGES:
- Can lead to scope creep — clients may keep requesting changes to the prototype.
- The prototype may give a false impression of how finished the system is.
- Poor prototypes can mislead the design process if not properly managed.
- Time and cost of building the prototype may be underestimated.

COMPARISON:
Unlike Waterfall, the Prototype Model allows changes during development based on ongoing feedback. Unlike Agile, which delivers full working increments continuously, the Prototype Model produces a preliminary model specifically for validation before full development. Agile is a delivery framework; prototyping is a validation technique.`,
  },

  // ── SCOPE & PLANNING ──
  {
    id: 8, category: "Scope & Planning", difficulty: "Foundation", icon: Layers,
    question: "What is a Work Breakdown Structure (WBS)? Explain how it is created, what makes a good WBS, and how it connects to other project planning tools like the Gantt chart and project schedule.",
    wordTarget: "250–400 words",
    rubric: [
      { label: "WBS Definition", description: "Accurate definition of WBS as a hierarchical decomposition." },
      { label: "Creation Process", description: "Explains how a WBS is built (top-down decomposition, work packages)." },
      { label: "Quality Criteria", description: "Identifies characteristics of a good WBS (100% rule, mutually exclusive, outcome-focused)." },
      { label: "Connection to Gantt", description: "Explains how WBS feeds into scheduling tools." },
      { label: "WBS Dictionary", description: "Mentions the WBS Dictionary as a companion document." },
    ],
    tips: ["Explain the 100% Rule explicitly.", "Draw the hierarchy concept with text (Level 1 > Level 2 > Work Packages).", "Connect WBS → Gantt chart → Schedule clearly."],
    modelAnswer: `A Work Breakdown Structure (WBS) is a hierarchical decomposition of the total scope of work needed to complete a project. It breaks the project into smaller, manageable work packages — the lowest level of the WBS, representing individual units of work that can be assigned, estimated, and tracked.

HOW A WBS IS CREATED (top-down decomposition):
1. Start with the final project deliverable at the top (Level 1).
2. Break into major deliverables or phases (Level 2).
3. Continue decomposing until reaching work packages (Level 3–5) — small enough to be estimated, assigned to one owner, and completed within 8–80 hours of effort.

CHARACTERISTICS OF A GOOD WBS:
- 100% Rule: Must capture 100% of project scope — nothing more, nothing less.
- Mutually Exclusive: No overlapping work packages to avoid double-counting.
- Outcome-Oriented: Organized around deliverables (what will be produced), not activities (what will be done).
- Appropriate Detail: Not too high-level (can't track) nor too granular (micromanagement).

CONNECTION TO PLANNING TOOLS:
The WBS is the foundation of project scheduling. Each work package is translated into tasks in the Gantt chart. The WBS defines what must be done; the schedule defines when. Dependencies between tasks are identified at this stage.

Work packages also provide the basis for cost estimation (bottom-up estimating), resource assignment, and risk identification.

THE WBS DICTIONARY:
A companion document describing each work package in detail — scope, acceptance criteria, responsible party, estimated duration, and cost. It prevents ambiguity and ensures a shared definition of "done".`,
  },
  {
    id: 9, category: "Scope & Planning", difficulty: "Intermediate", icon: AlertTriangle,
    question: "Scope creep is one of the most common causes of project failure. Explain what scope creep is, why it occurs, the consequences it causes, and describe a comprehensive strategy a project manager could implement to prevent and control it.",
    wordTarget: "300–450 words",
    rubric: [
      { label: "Definition", description: "Clear definition of scope creep vs. approved scope change." },
      { label: "Root Causes", description: "At least 3 causes identified." },
      { label: "Consequences", description: "At least 3 specific consequences described." },
      { label: "Prevention Strategy", description: "Detailed, multi-step strategy covering formal processes." },
      { label: "Practical Examples", description: "Uses realistic examples to illustrate points." },
    ],
    tips: ["Distinguish scope creep from approved changes — they are NOT the same.", "The change control process is the core solution — explain it in detail.", "Use the words 'baseline', 'Change Control Board', and 'scope statement'."],
    modelAnswer: `Scope creep is the uncontrolled expansion of a project's scope through unauthorized additions of features, requirements, or work — without a corresponding adjustment to time, budget, or resources. It differs from an approved scope change, which follows a formal change control process.

WHY SCOPE CREEP OCCURS:
1. Poorly defined requirements — vague scope leaves room for "just one more thing" requests.
2. Insufficient stakeholder engagement — users not involved early request features during development.
3. Lack of formal change control — team members accept informal requests from managers or clients.
4. Gold-plating — developers add features they think are helpful without authorization.
5. Political pressure — senior stakeholders pressure teams to add features outside agreed scope.

CONSEQUENCES:
- Budget overrun: Every unapproved addition consumes unallocated budget.
- Schedule delays: Teams work on new features instead of completing planned work.
- Reduced quality: Rushed additions to meet the original deadline compromise testing.
- Team burnout: Constantly shifting priorities and increased workload demoralize the team.

PREVENTION AND CONTROL STRATEGY:
1. Define scope precisely upfront: Create a detailed Scope Statement and WBS. Document what is explicitly OUT of scope.
2. Establish a formal Change Control Process: All scope change requests must be submitted in writing, evaluated for cost/time/quality impact, and approved by the Change Control Board (CCB) before implementation.
3. Create a scope baseline: Once approved, the baseline is the reference point. Any deviation requires formal change control.
4. Communicate scope boundaries: Ensure clients and team members understand the process for requesting changes.
5. Monitor scope regularly: In status meetings, actively check whether any work is occurring outside defined scope.

Example: A restaurant management system kept growing — table reservations, loyalty programs, online ordering — all added informally after project start. By implementing a change log and requiring written approval with impact assessment for each addition, the PM controlled costs and delivered on time.`,
  },
  {
    id: 10, category: "Scope & Planning", difficulty: "Intermediate", icon: BarChart2,
    question: "Explain the Critical Path Method (CPM). How is the critical path identified? What is 'float' and how does understanding float help a project manager make better scheduling decisions? Include a worked conceptual example.",
    wordTarget: "300–400 words",
    rubric: [
      { label: "CPM Definition", description: "Accurately defines CPM and its purpose." },
      { label: "Identification Process", description: "Explains how the critical path is found." },
      { label: "Float/Slack", description: "Correctly defines float and distinguishes zero float from non-zero float." },
      { label: "Decision-Making", description: "Explains how float informs resource allocation." },
      { label: "Example", description: "Includes a clear conceptual example with tasks and durations." },
    ],
    tips: ["Define 'float = 0' clearly as the defining characteristic of critical tasks.", "Walk through a simple example with real numbers.", "Connect float to resource allocation decisions."],
    modelAnswer: `The Critical Path Method (CPM) is a scheduling technique used to identify the longest sequence of dependent tasks that determines the minimum total project duration. Tasks on the critical path must be completed on time — any delay directly delays the entire project.

HOW THE CRITICAL PATH IS IDENTIFIED:
1. List all project tasks and estimate durations.
2. Identify dependencies (which tasks must finish before others can start).
3. Draw a network diagram.
4. Calculate: Earliest Start (ES) / Earliest Finish (EF) — forward pass. Latest Start (LS) / Latest Finish (LF) — backward pass.
5. Critical path = the longest path through the network where Float = 0.

WHAT IS FLOAT (SLACK)?
Float is the amount of time a task can be delayed without delaying the project end date.
- Critical tasks: Float = 0 (cannot be delayed at all)
- Non-critical tasks: Float > 0 (can be delayed by this amount without impacting the deadline)

CONCEPTUAL EXAMPLE:
Building a website:
- A: Gather requirements (3 days) → B: Design mockups (5 days) → C: Develop frontend (8 days) → D: Testing (4 days)
- E: Set up server (2 days, can start anytime, must finish before D)

Path 1 (A→B→C→D): 3+5+8+4 = 20 days ← CRITICAL PATH (Float = 0)
Path 2 (E→D): 2+4 = 6 days

Task E has float of 14 days. It can start up to 14 days late without delaying the project.

HOW FLOAT HELPS SCHEDULING DECISIONS:
- Resource allocation: Assign best developers to critical path tasks. Resources from E can be temporarily shifted to critical tasks if needed.
- Risk management: Critical tasks need the most monitoring — any blockage must be resolved immediately.
- Schedule compression: Only crashing or fast-tracking critical path tasks will reduce total project duration.`,
  },

  // ── RISK MANAGEMENT ──
  {
    id: 11, category: "Risk Management", difficulty: "Intermediate", icon: Shield,
    question: "Explain the complete risk management process in project management. Describe each step, the tools used at each step, and explain the difference between risk mitigation, avoidance, transfer, and acceptance with real-world examples of each.",
    wordTarget: "350–500 words",
    rubric: [
      { label: "Process Steps", description: "Covers all steps: Identify, Analyze (qualitative & quantitative), Plan responses, Implement, Monitor." },
      { label: "Risk Register", description: "Explains the Risk Register as the key tool." },
      { label: "Four Strategies", description: "Accurately defines and examples all 4 response strategies." },
      { label: "Probability-Impact", description: "Explains how risks are rated by probability and impact." },
      { label: "Examples", description: "Real-world examples provided for each response strategy." },
    ],
    tips: ["Use the mnemonic 'MATA' — Mitigate, Avoid, Transfer, Accept.", "Explain the Risk Register in detail.", "Give one specific example for each of the four strategies."],
    modelAnswer: `Risk management is the systematic process of identifying, analyzing, and responding to project risks to minimize negative impacts.

STEP 1 — RISK IDENTIFICATION: Brainstorm all potential risks using interviews, checklists from previous projects, SWOT analysis, and assumption analysis. All risks are recorded in the Risk Register — a living document tracking every identified risk.

STEP 2 — QUALITATIVE RISK ANALYSIS: Each risk is assessed for Probability (likelihood of occurring) and Impact (severity if it does). A Probability-Impact Matrix is used to prioritize risks — high probability/high impact risks receive the most attention.

STEP 3 — QUANTITATIVE RISK ANALYSIS (for high-priority risks): Numerical techniques like Monte Carlo simulation estimate the financial or schedule impact of top risks. Provides data-driven justification for contingency reserves.

STEP 4 — RISK RESPONSE PLANNING:

MITIGATION — Reducing the probability or impact of the risk.
Example: A software project risks losing its lead developer. Mitigation: Cross-train two other developers on the codebase so knowledge isn't siloed.

AVOIDANCE — Changing the project plan to eliminate the risk entirely.
Example: If a third-party API is unreliable, avoid it by building the functionality in-house instead.

TRANSFER — Shifting the risk to a third party.
Example: Purchasing project insurance or including penalty clauses in vendor contracts so the vendor bears the cost of delays they cause.

ACCEPTANCE — Acknowledging the risk and deciding to deal with it if it occurs (passive — do nothing, or active — set aside a contingency reserve).
Example: A project accepts minor scope changes and sets aside a 10% budget contingency reserve to handle them if they materialize.

STEP 5 — RISK MONITORING & CONTROL: Risks are continuously monitored. The Risk Register is reviewed in every status meeting. New risks are added as they emerge; resolved risks are closed out.`,
  },
  {
    id: 12, category: "Risk Management", difficulty: "Advanced", icon: Shield,
    question: "A project manager is leading a critical 12-month IT infrastructure upgrade for a hospital. Identify at least 6 significant risks, analyze each using Probability-Impact assessment, and develop a detailed risk response plan for the top 3 risks.",
    wordTarget: "400–600 words",
    bulletPoints: [
      "The hospital must remain fully operational during the upgrade.",
      "The project involves migrating 10 years of patient records to a new system.",
      "The team relies on two external vendors for specialized software.",
      "Regulatory compliance (patient data privacy laws) must be maintained throughout.",
      "The project has a fixed government-allocated budget with no contingency.",
    ],
    rubric: [
      { label: "Risk Identification", description: "At least 6 distinct, relevant risks identified." },
      { label: "P-I Assessment", description: "Each risk rated for probability and impact with justification." },
      { label: "Top 3 Response Plans", description: "Detailed, actionable response plans for the 3 highest-rated risks." },
      { label: "Healthcare Context", description: "Responses reflect the hospital/healthcare context." },
      { label: "Risk Owner Assignment", description: "Identifies who is responsible for monitoring each risk." },
      { label: "Contingency Planning", description: "Includes specific contingency actions for top risks." },
    ],
    tips: ["Rate risks using Probability × Impact (P×I scoring matrix).", "Use the hospital context — risks should be specific to healthcare IT.", "For each of the top 3, name a risk owner and a contingency action."],
    modelAnswer: `RISK REGISTER — Hospital IT Infrastructure Upgrade

Risk 1 — Patient Data Breach During Migration
Probability: 4/5 | Impact: 5/5 | Score: 20
Justification: Moving 10 years of sensitive patient records creates significant exposure to breach via cyber attack, human error, or vendor mishandling.

Risk 2 — System Downtime Affecting Patient Care
Probability: 3/5 | Impact: 5/5 | Score: 15
Justification: Any unplanned outage could disrupt clinical operations — medication systems, records access, diagnostic equipment.

Risk 3 — Vendor Delays or Failures
Probability: 3/5 | Impact: 4/5 | Score: 12
Justification: Reliance on two external vendors with no alternatives creates a single point of failure.

Risk 4 — Staff Resistance and Low Adoption
Probability: 4/5 | Impact: 3/5 | Score: 12
Justification: Clinical staff accustomed to legacy systems often resist change; low adoption makes the system ineffective.

Risk 5 — Regulatory Non-Compliance
Probability: 2/5 | Impact: 5/5 | Score: 10
Justification: Health data privacy regulations impose severe penalties for compliance failures.

Risk 6 — Budget Overrun (No Contingency)
Probability: 3/5 | Impact: 4/5 | Score: 12
Justification: Fixed government budget with no contingency means any unexpected cost cannot be absorbed.

TOP 3 RISK RESPONSE PLANS:

RISK 1 — PATIENT DATA BREACH (Score: 20) | Strategy: MITIGATION + TRANSFER
- Encrypt all patient data using AES-256 encryption during migration.
- Require all vendor staff to sign NDAs and complete data security training before project access.
- Engage a cybersecurity firm for penetration testing before and after migration.
- Transfer residual financial risk via cyber liability insurance.
- Risk Owner: IT Security Manager
- Contingency: Incident response plan activated within 1 hour of breach detection.

RISK 2 — SYSTEM DOWNTIME (Score: 15) | Strategy: MITIGATION + AVOIDANCE
- Schedule high-risk migration tasks during off-peak hours (2am–6am) and weekends.
- Maintain parallel operation of legacy and new system for 30 days post-cutover.
- Establish manual paper-based fallback procedures for critical clinical functions.
- Risk Owner: Hospital IT Director
- Contingency: Immediate rollback plan tested in staging environment before any live migration.

RISK 3 — VENDOR DELAYS (Score: 12) | Strategy: TRANSFER + MITIGATION
- Include contractual penalty clauses for vendor delivery delays ($10,000/day).
- Require vendors to provide weekly progress reports against milestones.
- Identify and onboard a backup vendor during contract negotiation.
- Risk Owner: Procurement Manager
- Contingency: Activate backup vendor if primary vendor delays exceed 5 business days.`,
  },

  // ── ANALYSIS & STRATEGY ──
  {
    id: 13, category: "Analysis & Strategy", difficulty: "Intermediate", icon: Target,
    question: "Explain the SWOT analysis framework. Describe how a project manager would use SWOT analysis in the initiation phase of an IT project. Provide a complete, realistic SWOT analysis for a university planning to build a student learning management system (LMS).",
    wordTarget: "300–450 words",
    rubric: [
      { label: "SWOT Framework", description: "Accurately defines all 4 components — including internal vs. external distinction." },
      { label: "Use in Initiation", description: "Explains when and why SWOT is used during project initiation." },
      { label: "Strengths", description: "At least 3 relevant, specific strengths for the LMS scenario." },
      { label: "Weaknesses", description: "At least 3 relevant internal weaknesses." },
      { label: "Opportunities", description: "At least 3 relevant external opportunities." },
      { label: "Threats", description: "At least 3 relevant external threats." },
      { label: "Strategic Insights", description: "Draws at least 1 strategic recommendation from the SWOT." },
    ],
    tips: ["Always clarify: Strengths/Weaknesses = internal; Opportunities/Threats = external.", "Make your SWOT items specific to the LMS scenario — not generic.", "End with a strategic insight that connects SWOT findings to a decision."],
    modelAnswer: `SWOT ANALYSIS FRAMEWORK
SWOT stands for Strengths, Weaknesses, Opportunities, and Threats. It evaluates internal capabilities (Strengths and Weaknesses — within your control) and the external environment (Opportunities and Threats — external factors to respond to).

HOW USED IN IT PROJECT INITIATION:
During initiation, SWOT helps the project team understand the broader context before committing resources. It reveals whether the organization can execute the project, whether external conditions favor it, and what could undermine success. SWOT findings inform the Project Charter's assumptions, risks, and strategic justification.

SWOT ANALYSIS — University LMS Project:

STRENGTHS (Internal):
- Existing IT infrastructure: Data center, network, and IT support team already in place.
- In-house technical staff: Developers familiar with university systems reduce vendor dependency.
- Strong faculty support: Academic leadership has endorsed the project.
- Existing digital assets: Years of course materials ready for migration.

WEAKNESSES (Internal):
- Limited PM experience: IT department lacks formal PM capability, risking scope and budget overruns.
- Tight budget: $500K may be insufficient for full custom build and ongoing maintenance.
- Resistance to change: Faculty comfortable with email and shared drives may resist adoption.
- Legacy system integration: Connecting to the existing student management system requires complex integration.

OPPORTUNITIES (External):
- Growing demand for hybrid learning: Students expect flexible online access to course materials.
- Mature LMS market: Commercial platforms (Canvas, Moodle) offer proven features reducing custom development needs.
- Government digital education funding: Grants could supplement the project budget.
- Competitive advantage: A modern LMS could improve student satisfaction and attract enrollments.

THREATS (External):
- Cybersecurity risks: Student data stored in a new system is a target for breaches.
- Rapid technology evolution: The platform chosen today may be outdated in 3–5 years.
- Vendor lock-in: Choosing a proprietary LMS creates long-term dependency on a single vendor.
- Competitive pressure: Rival universities may already offer superior digital learning experiences.

STRATEGIC RECOMMENDATION:
Given the budget weakness and cybersecurity threat, the university should evaluate adopting an open-source LMS (e.g., Moodle) — reducing cost, avoiding vendor lock-in, and allowing the in-house team to maintain and secure it. A phased rollout (piloting with 3 faculties first) mitigates the adoption resistance risk.`,
  },
  {
    id: 14, category: "Analysis & Strategy", difficulty: "Intermediate", icon: DollarSign,
    question: "Explain Earned Value Management (EVM). Define the key metrics — PV, EV, AC, CPI, and SPI — and explain what each tells a project manager about project performance. Provide a numerical example showing how EVM is used to diagnose a project's status.",
    wordTarget: "300–450 words",
    rubric: [
      { label: "EVM Overview", description: "Accurately explains what EVM is and why it is used." },
      { label: "PV, EV, AC", description: "Correctly defines all three baseline metrics with what they measure." },
      { label: "CPI and SPI", description: "Correctly defines and interprets CPI and SPI (values above/below 1.0)." },
      { label: "Numerical Example", description: "Uses real numbers to calculate and interpret EVM metrics." },
      { label: "PM Decision-Making", description: "Explains what action a PM would take based on the EVM findings." },
    ],
    tips: ["Always state what a CPI or SPI value means — don't just calculate it.", "Use a realistic example: 'Month 3 of a 12-month project, $500K budget'.", "Explain the difference between being behind schedule vs. over budget."],
    modelAnswer: `Earned Value Management (EVM) is an integrated project performance measurement technique that combines scope, schedule, and cost data to objectively measure project health at any point in time.

KEY EVM METRICS:

PV (Planned Value) — The budgeted cost of work scheduled to be done by a specific date. What should have been spent to reach this point in the plan?

EV (Earned Value) — The budgeted cost of the work actually completed. What is the completed work worth according to the plan?

AC (Actual Cost) — The actual cost incurred for the work completed. What was actually spent?

CPI (Cost Performance Index) = EV / AC
- CPI > 1.0: Under budget (getting more value per dollar spent)
- CPI < 1.0: Over budget (spending more than planned for completed work)
- CPI = 0.8: For every $1 spent, only $0.80 of value is being delivered.

SPI (Schedule Performance Index) = EV / PV
- SPI > 1.0: Ahead of schedule
- SPI < 1.0: Behind schedule
- SPI = 0.9: The team is only completing 90% of the planned work per time period.

NUMERICAL EXAMPLE:
A 12-month, $1.2M software project. After 6 months (halfway point):
- PV = $600,000 (should have completed half the work)
- EV = $480,000 (only completed $480K worth of work)
- AC = $540,000 (spent $540K to do it)

CPI = 480,000 / 540,000 = 0.89 → Over budget (spending 12% more than planned per unit of work)
SPI = 480,000 / 600,000 = 0.80 → Behind schedule (completed only 80% of planned work)

PM RESPONSE:
This project is both over budget AND behind schedule — a serious situation. The PM should:
1. Investigate root causes — is the team understaffed? Are requirements changing?
2. Request a formal project review with the sponsor.
3. Consider re-baselining the schedule with a recovery plan.
4. Implement tighter change control to prevent further scope additions.
5. Estimate at Completion (EAC) = BAC / CPI = $1,200,000 / 0.89 ≈ $1,348,000 — project will likely cost 12% more than planned.`,
  },

  // ── CASE STUDIES ──
  {
    id: 15, category: "Case Studies", difficulty: "Advanced", icon: FileText,
    question: "A major retail company attempted to implement a new ERP system. The project ran 18 months over schedule, cost 3× the original budget, and was eventually abandoned. Identify and explain at least 5 root causes that likely contributed to this failure, and propose specific corrective actions that could have prevented each.",
    wordTarget: "400–600 words",
    bulletPoints: [
      "The project had no formally appointed Project Manager — a department head managed it 'on the side'.",
      "Requirements were gathered from senior executives only, not end users.",
      "The vendor was selected based primarily on the lowest bid.",
      "The project scope was not documented in writing.",
      "The implementation team communicated mainly by email across different time zones.",
      "Testing was planned to occur only in the final 2 months of an 18-month project.",
    ],
    rubric: [
      { label: "Root Cause Identification", description: "At least 5 distinct, well-explained root causes identified from the clues." },
      { label: "Corrective Actions", description: "A specific, practical corrective action for each root cause." },
      { label: "PM Theory Application", description: "Uses PM concepts correctly." },
      { label: "Depth of Analysis", description: "Goes beyond surface-level — explains WHY each factor led to failure." },
      { label: "Lessons Learned", description: "Concludes with 2–3 generalizable lessons for future projects." },
    ],
    tips: ["Map each root cause directly to a clue in the scenario context.", "Each corrective action should be specific — not 'communicate better' but HOW.", "Use PM terminology: scope baseline, Change Control Board, WBS, stakeholder register."],
    modelAnswer: `ROOT CAUSE 1 — LACK OF A DEDICATED PROJECT MANAGER
Why it failed: Managing a multi-million dollar ERP implementation as a 'side task' guaranteed insufficient attention to scheduling, risk management, stakeholder coordination, and issue resolution.
Corrective Action: Appoint a full-time, certified Project Manager with explicit authority defined in a Project Charter. The PM role should be 100% allocated for a project of this scale.

ROOT CAUSE 2 — INCOMPLETE REQUIREMENTS (EXECUTIVE BIAS)
Why it failed: ERP systems are used by warehouse staff, accounts payable clerks, and inventory managers — not executives. By gathering requirements from only the top, critical user workflows were missed.
Corrective Action: Conduct structured requirements workshops with representatives from ALL user groups. Use use case analysis, process mapping, and prototype reviews to validate requirements with end users before development begins.

ROOT CAUSE 3 — VENDOR SELECTED ON PRICE ALONE
Why it failed: The lowest bidder may lack the technical capability or industry experience needed for a complex ERP implementation. Low bids sometimes reflect hidden costs or capability gaps that emerge during execution.
Corrective Action: Use a Weighted Decision Matrix to evaluate vendors on multiple criteria — technical capability, past ERP experience, support model, references, and then price. Include a proof-of-concept demonstration during vendor selection.

ROOT CAUSE 4 — UNDOCUMENTED SCOPE
Why it failed: Without a written Scope Statement or WBS, every stakeholder had a different mental model of what the system would deliver. This created constant scope changes, disputes, and rework.
Corrective Action: Create a detailed Scope Statement, WBS, and formal scope baseline before any development begins. Implement a Change Control Process requiring written approval for any scope modification, with impact assessment on budget and schedule.

ROOT CAUSE 5 — COMMUNICATION FAILURE (DISTRIBUTED TEAM)
Why it failed: Relying on email across timezones for a complex, dynamic project creates information silos, slow decision-making, and misunderstandings. Critical issues were delayed 24–48 hours through email chains.
Corrective Action: Develop a formal Communication Management Plan specifying: regular video call schedules (daily standups), escalation paths for urgent issues, a shared project management platform (e.g., Jira), and documented meeting minutes for all key decisions.

ROOT CAUSE 6 — TESTING LEFT TO THE END
Why it failed: Concentrating all testing in the last 2 months guarantees that defects discovered can't be fixed without delaying delivery. In an ERP, a financial processing bug found 2 months before go-live could require months of rework.
Corrective Action: Implement continuous testing throughout development — unit testing by developers, integration testing at each milestone, and User Acceptance Testing (UAT) in iterative cycles. A phased rollout further reduces go-live risk.

LESSONS LEARNED:
1. Project governance is non-negotiable: A dedicated, empowered PM is the single most important success factor.
2. Requirements must represent all users: Systems built for executives but used by front-line staff will fail adoption.
3. Vendor selection is strategic: The cheapest option is rarely the best value in complex IT implementations.`,
  },
  {
    id: 16, category: "Case Studies", difficulty: "Advanced", icon: FileText,
    question: "You are a project manager tasked with leading the development of a mobile banking app for a regional credit union. Design a comprehensive project plan overview covering: methodology selection, team structure, key risks, success criteria, and a high-level milestone schedule for a 9-month project.",
    wordTarget: "450–650 words",
    bulletPoints: [
      "The credit union has 50,000 members who currently use only in-branch and web banking.",
      "The app must comply with banking security regulations (PCI-DSS).",
      "The credit union has a fixed budget of $800,000.",
      "The target launch is in 9 months, ahead of a competitor's planned release.",
      "The credit union has an internal IT team of 4 developers but no mobile development experience.",
    ],
    rubric: [
      { label: "Methodology Justification", description: "Selects an appropriate methodology with clear justification tied to the scenario constraints." },
      { label: "Team Structure", description: "Defines roles with responsibilities — addresses the mobile skills gap." },
      { label: "Key Risks", description: "Identifies at least 4 project-specific risks with response strategies." },
      { label: "Success Criteria", description: "Defines at least 4 measurable success criteria." },
      { label: "Milestone Schedule", description: "Provides a realistic, phase-appropriate 9-month milestone plan." },
      { label: "Budget Awareness", description: "Addresses the $800K budget constraint meaningfully." },
    ],
    tips: ["Justify your methodology choice — don't just name it.", "Address the mobile skill gap — it's the most obvious problem in this scenario.", "Make success criteria measurable: use numbers, percentages, dates."],
    modelAnswer: `PROJECT PLAN OVERVIEW — Credit Union Mobile Banking App

METHODOLOGY: HYBRID AGILE (SCRUM + CONTROLLED GOVERNANCE)
Reasoning: Fixed budget and regulatory compliance (PCI-DSS) rule out pure Agile (no fixed endpoint). Pure Waterfall is too rigid for a mobile app where UX requirements will evolve. Solution: Waterfall-governed phases (Discovery, Build, Test, Launch) with Agile Scrum execution within the Build phase.

TEAM STRUCTURE:
- Project Manager (1 FTE): Budget, schedule, stakeholder communication, risk management.
- Product Owner (1): Represents credit union's business and member needs. Prioritizes backlog.
- Mobile Development Lead (1 contractor): Senior iOS/Android developer to lead mobile work and mentor internal staff.
- Internal Developers (4): Complete a 4-week mobile development bootcamp at project start.
- QA/Security Tester (1 specialist): Dedicated PCI-DSS compliance and penetration testing.
- UX Designer (1): Member-centric design, prototyping, usability testing.

KEY RISKS & RESPONSES:
Risk 1 — Mobile Skill Gap (High/High): Hire Senior Mobile Lead contractor immediately + internal team upskilling Month 1.
Risk 2 — PCI-DSS Compliance Failure (Med/Critical): Engage PCI-DSS consultant Month 1. Penetration testing Month 7.
Risk 3 — Competitor Releases First (Med/Med): Prioritize core MVP (balance, transfers, payments). Advanced features → v1.1 post-launch.
Risk 4 — Budget Overrun (Med/High): Weekly budget tracking. Fixed-price contracts for all external vendors. No scope additions without formal approval.

SUCCESS CRITERIA:
1. App launched within 9 months and within $800K budget.
2. App passes PCI-DSS compliance certification before public release.
3. App store rating ≥ 4.2 stars within 60 days of launch.
4. At least 15,000 members (30%) registered within 90 days of launch.
5. Zero critical security incidents in the first 6 months.

9-MONTH MILESTONE SCHEDULE:
Month 1–2 | DISCOVERY & SETUP: Charter signed, team assembled, mobile upskilling begins, requirements workshops, PCI-DSS architecture review, technology stack finalized.
Month 3–4 | DESIGN & FOUNDATION: UX wireframes and prototypes, member usability testing (15 members), backend API architecture, security framework implemented.
Month 5–7 | BUILD — AGILE SPRINTS: 6×2-week sprints. Core features: login, balance, transfers, bill pay. Sprint Reviews every 2 weeks with credit union stakeholders.
Month 8 | TESTING & COMPLIANCE: UAT with 50-member beta group, PCI-DSS penetration testing, performance testing (10,000 concurrent users), App Store submission.
Month 9 | LAUNCH & STABILIZATION: Phased rollout (invite-only beta Week 1 → full public Week 3), member communications campaign, post-launch monitoring team on standby, lessons learned.

BUDGET NOTE: $800K fixed. Recommend fixed-price contracts for Mobile Lead and Security Tester to protect against cost blowout. Estimated split: 50% personnel, 25% platform/infrastructure, 15% security compliance, 10% contingency.`,
  },

  // ── REFLECTIVE & CRITICAL THINKING ──
  {
    id: 17, category: "Reflective & Critical Thinking", difficulty: "Advanced", icon: Lightbulb,
    question: "Critically evaluate this statement: 'A project that delivers on time and within budget is always a successful project.' Do you agree or disagree? Support your answer with reasoning, project management theory, and at least two real-world examples.",
    wordTarget: "300–450 words",
    rubric: [
      { label: "Clear Position", description: "Takes a clear stance rather than sitting on the fence." },
      { label: "Iron Triangle Critique", description: "Engages with the Iron Triangle and its limitations." },
      { label: "Stakeholder Satisfaction", description: "Addresses stakeholder satisfaction as a dimension of success." },
      { label: "Quality & Business Value", description: "Discusses quality and whether the product delivers business value." },
      { label: "Examples", description: "Two real-world or realistic examples that support the argument." },
      { label: "Conclusion", description: "A nuanced, well-reasoned conclusion demonstrating critical thinking." },
    ],
    tips: ["Engage with WHY time/budget matter AND why they're not enough.", "The Iron Triangle is central to this question.", "Use a specific, named example — real or highly realistic."],
    modelAnswer: `I disagree with this statement. While delivering on time and within budget are important success indicators, they represent only two dimensions of the traditional 'Iron Triangle' (Time, Cost, Scope/Quality). A project can satisfy both constraints and still fail in meaningful ways.

THE IRON TRIANGLE AND ITS LIMITATIONS:
The Iron Triangle measures project management efficiency — how well the team executed against their plan. But project management success is distinct from product success. True project success must consider stakeholder satisfaction, product quality, and business value delivered.

A project delivered on time and budget but producing a product that nobody wants, doesn't work properly, or causes harm is not successful — it is an efficiently managed failure.

EXAMPLE 1 — THE SYDNEY OPERA HOUSE PARADOX (reversed):
The Sydney Opera House was famously over budget (15×) and late (10 years). By traditional measures, it was a catastrophic failure. Yet it is considered one of the world's most successful projects because it delivered extraordinary economic, cultural, and reputational value for Australia. Time and budget alone cannot define success.

EXAMPLE 2 — ON TIME, ON BUDGET, BUT REJECTED:
A common enterprise IT scenario: A company's payroll software is delivered in 12 months and within $2M budget. But because end users weren't consulted during requirements, the system doesn't match how payroll staff actually work. Adoption is poor, staff revert to spreadsheets, and the system is decommissioned a year later. On time + on budget = total failure.

A MORE COMPREHENSIVE DEFINITION OF SUCCESS:
1. Time (met the schedule)
2. Cost (met the budget)
3. Scope/Quality (delivered what was specified to required quality)
4. Stakeholder Satisfaction (do clients, users, and sponsors consider it a success?)
5. Business Value (does the product deliver the intended benefit?)
6. Team Health (was the team not burned out to achieve the deadline?)

CONCLUSION:
Delivering on time and within budget is necessary but not sufficient for project success. The best project managers don't just manage the triangle — they ensure the project delivers real, lasting value to the organization and its users.`,
  },
  {
    id: 18, category: "Reflective & Critical Thinking", difficulty: "Advanced", icon: Lightbulb,
    question: "Reflect on the role of communication in project management. Why do most project management experts argue that communication is the most important skill for a project manager? Discuss the consequences of poor communication and describe the key elements of an effective Communication Management Plan.",
    wordTarget: "300–450 words",
    rubric: [
      { label: "Communication as Core Skill", description: "Argues persuasively why communication is paramount for PMs." },
      { label: "Consequences", description: "At least 3 specific consequences of poor project communication." },
      { label: "Communication Plan Elements", description: "Identifies at least 5 elements of a Communication Management Plan." },
      { label: "Stakeholder Context", description: "Links communication to stakeholder management." },
      { label: "Evidence", description: "Uses statistics, examples, or theory to support claims." },
    ],
    tips: ["Use the '90% of time communicating' PMI statistic.", "Structure around: Why it matters → Consequences → How to do it well.", "A Communication Management Plan is a specific document — describe its contents precisely."],
    modelAnswer: `The Project Management Institute (PMI) estimates that project managers spend up to 90% of their time communicating — and that poor communication is a primary cause of project failure in 56% of projects.

WHY COMMUNICATION IS THE MOST IMPORTANT PM SKILL:
A project manager rarely controls all resources on a project. They don't own the budget, don't employ the developers, and don't make final business decisions. What they do control is the flow of information. The PM's primary value is ensuring the right people have the right information at the right time to make good decisions.

Every core PM function — stakeholder engagement, risk escalation, scope management, team motivation, change control — is fundamentally a communication act.

CONSEQUENCES OF POOR COMMUNICATION:
1. Misaligned expectations: Uninformed stakeholders develop incorrect assumptions about project status, leading to surprise and conflict at delivery.
2. Scope creep: Without clear communication of scope boundaries, stakeholders assume everything they want is included.
3. Team disengagement: Teams receiving unclear instructions, conflicting priorities, or no feedback quickly lose motivation.
4. Delayed risk response: Risks escalated through unclear channels aren't acted upon until they become crises.
5. Vendor conflicts: Miscommunication with external vendors leads to delays, rework, and disputes.

ELEMENTS OF AN EFFECTIVE COMMUNICATION MANAGEMENT PLAN:
1. Stakeholder Communication Matrix: Lists each stakeholder, what information they need, frequency, format, and responsible sender.
2. Meeting cadence: Scheduled recurring meetings (weekly status, sprint reviews, executive briefings) with defined agendas and minute-takers.
3. Reporting format: Standardized project status reports (traffic light — Red/Amber/Green) so stakeholders receive consistent, scannable updates.
4. Escalation path: Defines who to contact if an issue cannot be resolved at the project level, and within what timeframe.
5. Communication channels: Specifies which tool to use — email for formal decisions, Slack for daily coordination, project management software for task updates.
6. Lessons Learned communication: How and when project knowledge is documented and shared with the organization.

CONCLUSION: In project management, communication is not a soft skill — it is a core technical discipline. Project managers who master clear, timely, targeted communication build trust, keep teams aligned, and resolve problems before they escalate.`,
  },

  // ── COST & BUDGET MANAGEMENT ──
  {
    id: 19, category: "Cost & Budget Management", difficulty: "Intermediate", icon: DollarSign,
    question: "Explain the process of project cost management. Describe the steps of cost planning, cost estimation techniques (bottom-up, analogous, parametric), cost budgeting, and cost control. How does a project manager prevent budget overruns?",
    wordTarget: "300–450 words",
    rubric: [
      { label: "Cost Management Process", description: "Covers planning, estimating, budgeting, and controlling." },
      { label: "Estimation Techniques", description: "Accurately defines and compares at least 3 estimation techniques." },
      { label: "Cost Baseline", description: "Explains what a cost baseline is and why it matters." },
      { label: "Budget Control Methods", description: "Describes specific methods to prevent and detect overruns." },
      { label: "EVM Connection", description: "References Earned Value Management as a cost control tool." },
    ],
    tips: ["Clearly compare the 3 estimation techniques — accuracy vs. effort required.", "The cost baseline is key — it's the approved budget against which performance is measured.", "Link budget control to EVM (CPI)."],
    modelAnswer: `Project cost management is the process of planning, estimating, budgeting, financing, funding, managing, and controlling costs to complete the project within the approved budget.

STEP 1 — COST PLANNING: Developing the cost management plan — defining how costs will be estimated, budgeted, controlled, and reported. Sets the rules of the game before any estimating begins.

STEP 2 — COST ESTIMATION: Estimating the monetary resources needed to complete project work. Three key techniques:

Bottom-Up Estimating: Estimate the cost of each individual work package in the WBS, then aggregate upward. Most accurate but time-consuming. Best used when detailed requirements are known.

Analogous Estimating: Use the actual costs of a similar past project as a basis for estimation. Faster but less accurate — relies on historical similarity. Good for early-stage estimates.

Parametric Estimating: Use statistical relationships between historical data and project variables. Example: "Cost = $500 per data migration per 1,000 records." More accurate than analogous when reliable historical data exists.

STEP 3 — COST BUDGETING: Aggregating estimated costs over time to establish an authorized cost baseline. The cost baseline is the approved version of the time-phased budget — the reference point against which actual costs are compared. It includes contingency reserves but not management reserves.

STEP 4 — COST CONTROL: Monitoring and managing project finances:
- Track actual costs (AC) against the cost baseline regularly.
- Use Earned Value Management (EVM): CPI = EV/AC. If CPI < 1.0, the project is over budget and corrective action is needed.
- Implement a formal Change Control Process — any scope addition must include a budget adjustment.
- Regular budget reviews with the sponsor: weekly or fortnightly burn rate checks.
- Maintain a contingency reserve for known risks; management reserve for unknown risks.

PREVENTING BUDGET OVERRUNS:
1. Invest in thorough upfront estimation using the WBS.
2. Establish scope baseline before any development starts — every change must be formally approved.
3. Monitor CPI weekly using EVM. A CPI of 0.9 signals a warning; 0.8 signals crisis.
4. Apply fixed-price contracts to external vendors to transfer financial risk.
5. Report budget status transparently to sponsors so corrective action can happen early.`,
  },

  // ── QUALITY MANAGEMENT ──
  {
    id: 20, category: "Quality Management", difficulty: "Intermediate", icon: Award,
    question: "Explain the concept of quality management in IT projects. Distinguish between quality planning, quality assurance, and quality control. Describe at least three quality management tools or techniques and explain how a project manager would use them to deliver a high-quality IT product.",
    wordTarget: "280–400 words",
    rubric: [
      { label: "Quality Planning", description: "Accurately defines quality planning and its output." },
      { label: "QA vs QC Distinction", description: "Clearly distinguishes Quality Assurance (process-focused) from Quality Control (product-focused)." },
      { label: "Three Tools", description: "At least 3 quality tools described with how they're used." },
      { label: "PM Application", description: "Explains how PM applies quality management in practice." },
      { label: "Cost of Quality", description: "Mentions prevention vs. failure costs." },
    ],
    tips: ["QA = process (are we doing it right?), QC = product (is the result right?) — this distinction is critical.", "Tools: Pareto chart, control charts, inspection, checklists, peer review.", "Prevention cost (doing it right) is always cheaper than failure cost (fixing it later)."],
    modelAnswer: `Quality management in IT projects ensures that deliverables meet defined standards and stakeholder expectations. It consists of three interconnected processes:

QUALITY PLANNING: Identifying quality requirements and standards for the project and its deliverables. Output: the Quality Management Plan, which defines acceptance criteria, testing standards, review processes, and quality metrics (e.g., "zero critical defects at launch," "page load time < 2 seconds").

QUALITY ASSURANCE (QA): Process-oriented. QA ensures the project is following the right processes to produce quality outcomes. It is about preventing defects by auditing processes, enforcing standards, and improving development practices. QA asks: "Are we doing things the right way?"

QUALITY CONTROL (QC): Product-oriented. QC involves inspecting and testing actual deliverables to detect defects before they reach the client. QC asks: "Is the product right?"

THREE QUALITY MANAGEMENT TOOLS:

1. Inspection and Testing: Formal review of deliverables against acceptance criteria. In IT, this includes unit testing (code level), integration testing (system level), and User Acceptance Testing (UAT). The PM ensures testing occurs throughout development — not just at the end.

2. Checklists: Standardized lists of required items to verify before a deliverable is accepted. Example: A "Definition of Done" checklist in Scrum — code reviewed, tests passed, documentation updated, deployed to staging. Prevents missed steps.

3. Pareto Chart (80/20 Rule): A bar chart identifying the most frequent causes of defects. In software, analysis often reveals that 80% of bugs come from 20% of the code. The PM uses this to prioritize where to focus testing and code review resources.

COST OF QUALITY:
Prevention costs (training, planning, code standards) are always cheaper than failure costs (rework, client complaints, reputation damage, legal liability). The PM should invest heavily in quality early — it is far more expensive to fix defects after delivery.`,
  },

  // ── HUMAN RESOURCES & TEAMS ──
  {
    id: 21, category: "Human Resources & Teams", difficulty: "Intermediate", icon: Users,
    question: "Describe the key responsibilities of a project manager in building and managing a high-performing project team. Discuss team development stages (Tuckman's model), motivation theories relevant to project teams, and strategies for handling team conflict.",
    wordTarget: "300–450 words",
    rubric: [
      { label: "PM Responsibilities", description: "Covers key PM team management responsibilities." },
      { label: "Tuckman's Model", description: "Accurately describes all 5 stages: Forming, Storming, Norming, Performing, Adjourning." },
      { label: "Motivation", description: "References at least one motivation theory (Maslow, Herzberg, etc.) and applies it to project teams." },
      { label: "Conflict Resolution", description: "Describes at least 3 conflict resolution strategies." },
      { label: "High Performance", description: "Explains what a high-performing team looks like and how the PM fosters it." },
    ],
    tips: ["Tuckman's 5 stages — remember 'Adjourning' is often forgotten.", "Apply motivation theory practically — don't just describe it.", "Conflict is normal — the PM's job is to resolve it constructively, not avoid it."],
    modelAnswer: `The project manager is responsible for assembling, developing, and leading the project team throughout the project lifecycle. Key responsibilities include: defining roles and responsibilities clearly, building psychological safety, providing regular feedback, resolving conflicts, and recognizing team achievements.

TUCKMAN'S TEAM DEVELOPMENT MODEL:
1. Forming: Team members meet and roles are unclear. High dependency on the PM for direction. PM should establish norms, communication channels, and ground rules.
2. Storming: Conflict emerges as personalities clash and authority is challenged. The most difficult stage. PM must actively mediate and maintain focus on the project goals.
3. Norming: The team establishes working relationships, processes, and trust. Collaboration improves. PM can step back slightly but must maintain momentum.
4. Performing: The team is cohesive, self-organizing, and highly productive. PM focuses on removing blockers and facilitating rather than directing.
5. Adjourning (Mourning): The project ends, the team disbands. PM should acknowledge contributions, conduct Lessons Learned, and celebrate success.

MOTIVATION THEORIES:
Maslow's Hierarchy of Needs: Team members must have their basic needs met (salary, job security) before they can be motivated by higher-level needs (recognition, self-actualization). A PM who ignores workload stress (physiological/safety needs) and expects passion and creativity is unlikely to get them.

Herzberg's Two-Factor Theory: Hygiene factors (salary, working conditions) prevent dissatisfaction but don't create motivation. Motivators (achievement, recognition, meaningful work) actually drive engagement. The PM should assign challenging, meaningful tasks and recognize performance publicly.

CONFLICT RESOLUTION STRATEGIES:
1. Collaborating (Problem-Solving): The ideal approach — both parties work to find a mutually acceptable solution. Best for complex, important conflicts.
2. Compromising: Both parties give something up. Acceptable for less critical issues where time is a factor.
3. Smoothing (Accommodating): Emphasizing areas of agreement, downplaying differences. Useful as a short-term measure, not a long-term solution.
4. Forcing (Directing): Using authority to impose a decision. Appropriate in emergencies but damages team morale.
5. Withdrawal (Avoidance): Ignoring the conflict. Rarely appropriate — problems typically escalate.

A high-performing team is characterized by mutual trust, clear accountability, open communication, commitment to the project goal, and the ability to resolve conflict constructively. The PM's role is to create the environment where this is possible.`,
  },

  // ── PROCUREMENT & VENDORS ──
  {
    id: 22, category: "Procurement & Vendors", difficulty: "Intermediate", icon: Briefcase,
    question: "Explain the procurement management process in IT projects. What is the difference between a fixed-price contract, a time-and-materials contract, and a cost-reimbursable contract? When would a project manager choose each type?",
    wordTarget: "250–380 words",
    rubric: [
      { label: "Procurement Overview", description: "Covers planning, conducting, controlling, and closing procurement." },
      { label: "Fixed-Price Definition", description: "Accurately defines fixed-price and explains PM's risk position." },
      { label: "T&M Definition", description: "Accurately defines time-and-materials and explains its flexibility and risks." },
      { label: "Cost-Reimbursable", description: "Accurately defines cost-reimbursable and when it is appropriate." },
      { label: "Risk Allocation", description: "Explains who bears financial risk in each contract type." },
    ],
    tips: ["Risk allocation is the key: Fixed-Price = vendor risk; Cost-Reimbursable = buyer risk.", "Connect each contract type to a realistic IT scenario.", "Procurement isn't just signing a contract — mention monitoring vendor performance."],
    modelAnswer: `Procurement management is the process of purchasing or acquiring products, services, or results needed from outside the project team. It involves four steps: Plan Procurement (decide what to buy and how), Conduct Procurement (select vendors and sign contracts), Control Procurement (monitor vendor performance), and Close Procurement (finalize and close contracts).

THREE MAIN CONTRACT TYPES:

FIXED-PRICE CONTRACT:
The buyer pays a pre-agreed, fixed price for a defined scope of work. The vendor bears the financial risk — if costs overrun, the vendor absorbs the difference.
When to use: When the scope is clearly defined and unlikely to change. Example: Purchasing a configured CRM system with a fixed feature list.
Advantage: Predictable cost for the buyer.
Disadvantage: Vendors may cut corners to protect margin if costs rise.

TIME AND MATERIALS (T&M) CONTRACT:
The buyer pays for the actual time spent (hourly/daily rates) plus materials used. Flexible but open-ended.
When to use: When the scope is unclear or likely to evolve. Example: Hiring a UX design consultancy for a new product where the design direction will emerge through iteration.
Advantage: Flexibility to adjust direction.
Disadvantage: Cost can escalate without strong monitoring. The buyer bears most of the financial risk.

COST-REIMBURSABLE CONTRACT:
The buyer reimburses the vendor for actual costs incurred plus a fee (fixed fee, or percentage of cost).
When to use: When the scope is highly uncertain, and a fixed price would either be impossibly high (vendor risk premium) or unfair. Example: Research and development projects where deliverables are inherently uncertain.
Advantage: Vendor is not penalized for genuine uncertainty.
Disadvantage: Highest financial risk for the buyer; requires rigorous cost monitoring.

RISK SUMMARY:
Fixed-Price → Vendor bears risk | T&M → Shared risk | Cost-Reimbursable → Buyer bears most risk.

A PM should always define scope as clearly as possible before entering any contract — ambiguity always costs more in the end.`,
  },

  // ── LESSONS LEARNED & CLOSURE ──
  {
    id: 23, category: "Lessons Learned & Closure", difficulty: "Foundation", icon: ClipboardList,
    question: "Explain the importance of the project closing phase and the Lessons Learned process. What are the key activities of project closure, why is it often neglected, and how can organizations use Lessons Learned to improve future project performance?",
    wordTarget: "220–350 words",
    rubric: [
      { label: "Closing Phase Activities", description: "Identifies at least 5 key closing activities." },
      { label: "Lessons Learned Definition", description: "Accurately defines what Lessons Learned is and when it's conducted." },
      { label: "Why Neglected", description: "Explains real reasons why closing is often skipped or rushed." },
      { label: "Organizational Benefits", description: "Explains how Lessons Learned drives organizational improvement." },
      { label: "Format", description: "Describes what a Lessons Learned document typically contains." },
    ],
    tips: ["Closing is more than just 'finishing' — it's a formal, structured process.", "Lessons Learned should happen throughout the project, not just at the end.", "Explain why organizations fail to do this well — time pressure, team disbanding."],
    modelAnswer: `The Closing phase is the final phase of the project management lifecycle. Despite its importance, it is often the most neglected — teams disband, budgets are exhausted, and the next project is already starting.

KEY PROJECT CLOSING ACTIVITIES:
1. Obtain formal stakeholder sign-off on all deliverables.
2. Hand over deliverables and supporting documentation to the client or operations team.
3. Close all contracts with vendors and ensure all payments are finalized.
4. Release project resources (team members, equipment, facilities) back to the organization.
5. Archive project documents for future reference.
6. Conduct Lessons Learned session.
7. Celebrate the team's achievements and formally recognize contributions.

LESSONS LEARNED:
A Lessons Learned session is a structured retrospective where the team documents what went well, what went wrong, and what should be done differently on future projects. It should be conducted during and at the end of the project — not just once at the very end.

A good Lessons Learned document captures:
- Root causes of issues (not just what happened, but why)
- What was done well and should be repeated
- Specific recommendations for future projects
- Metrics: actual vs. planned budget, schedule, scope changes

WHY IT IS NEGLECTED:
- Budget exhaustion: The project is over budget and no time/money remains for closure.
- Team disbanding: Team members move on before closure activities are completed.
- Psychological pressure: Teams want to move on, not reflect on failures.
- Perceived lack of value: Management doesn't see immediate ROI from closure activities.

HOW ORGANIZATIONS BENEFIT:
Organizations that consistently capture and share Lessons Learned develop institutional memory — avoiding repeating the same mistakes, improving estimates over time, and building a repository of best practices that gives them a genuine competitive advantage in delivering projects successfully.`,
  },
  {
    id: 24, category: "Lessons Learned & Closure", difficulty: "Advanced", icon: Settings,
    question: "Discuss the concept of change management in IT projects. Explain the difference between project change control (managing changes to the project plan) and organizational change management (managing how people adapt to the new system). Why are both critical to IT project success?",
    wordTarget: "300–420 words",
    rubric: [
      { label: "Project Change Control", description: "Accurately defines formal change control within project management." },
      { label: "Organizational Change Management", description: "Accurately describes OCM as a people/adoption process." },
      { label: "Clear Distinction", description: "Clearly distinguishes between the two types of change management." },
      { label: "Why Both Matter", description: "Explains with examples why neglecting either leads to failure." },
      { label: "Tools/Techniques", description: "Mentions specific tools or frameworks (Change Control Board, Kotter's model, etc.)." },
    ],
    tips: ["Don't confuse these two very different types of 'change management'.", "A technically successful project can fail because users won't adopt the new system.", "Kotter's 8-step model or ADKAR are relevant OCM frameworks to mention."],
    modelAnswer: `In IT projects, "change management" refers to two distinct but equally important disciplines that are often confused:

PROJECT CHANGE CONTROL (Technical Change Management)
This refers to the formal process of managing changes to the project's scope, schedule, or cost baseline. When a stakeholder requests a new feature, the existing system proves more complex than expected, or a regulatory requirement changes, the Change Control Process is triggered:
1. A Change Request is formally submitted in writing.
2. The Change Control Board (CCB) evaluates the impact on budget, schedule, scope, and quality.
3. The CCB approves, rejects, or defers the change.
4. If approved, the project plan is updated and re-baselined.
This process prevents scope creep and ensures the project remains within its approved constraints. Without it, informal changes accumulate and derail the project.

ORGANIZATIONAL CHANGE MANAGEMENT (OCM — People Change Management)
OCM focuses on helping people within the organization adapt to the new system, process, or way of working introduced by the project. Even a technically perfect system will fail if users don't understand, accept, or adopt it.

OCM activities include:
- Stakeholder impact analysis: Identifying who is affected and how significantly.
- Communication campaigns: Explaining why the change is happening and what it means for each group.
- Training programs: Equipping users with the skills to operate the new system.
- Resistance management: Identifying and addressing concerns from resistant stakeholders.
- Change champions: Appointing influential individuals within each department to advocate for the change.

Frameworks like Kotter's 8-Step Model or ADKAR (Awareness, Desire, Knowledge, Ability, Reinforcement) provide structured approaches to OCM.

WHY BOTH ARE CRITICAL:
Neglecting project change control leads to scope creep, budget overruns, and schedule delays — the project fails technically.
Neglecting OCM leads to low adoption, workarounds, and eventual system abandonment — the project fails strategically, even if it delivered on time and on budget.

The most successful IT projects manage both: controlling technical changes rigorously while actively supporting the human side of transformation. The best project managers understand that delivering the system is only half the job — ensuring people use it effectively is the other half.`,
  },
];

const categories = ["All", ...Array.from(new Set(questions.map(q => q.category)))];
const difficulties = ["All Levels", "Foundation", "Intermediate", "Advanced"] as const;

const catColors: Record<string, string> = {
  "Project Foundations": "bg-blue-100 text-blue-700",
  "Methodologies": "bg-indigo-100 text-indigo-700",
  "Scope & Planning": "bg-sky-100 text-sky-700",
  "Risk Management": "bg-red-100 text-red-700",
  "Analysis & Strategy": "bg-purple-100 text-purple-700",
  "Cost & Budget Management": "bg-teal-100 text-teal-700",
  "Quality Management": "bg-pink-100 text-pink-700",
  "Human Resources & Teams": "bg-orange-100 text-orange-700",
  "Procurement & Vendors": "bg-cyan-100 text-cyan-700",
  "Lessons Learned & Closure": "bg-lime-100 text-lime-700",
  "Case Studies": "bg-amber-100 text-amber-700",
  "Reflective & Critical Thinking": "bg-emerald-100 text-emerald-700",
};

const diffColors = {
  Foundation: "bg-green-100 text-green-700",
  Intermediate: "bg-amber-100 text-amber-700",
  Advanced: "bg-red-100 text-red-700",
};

type Phase = "browse" | "writing" | "results";
type SelfScore = "excellent" | "good" | "developing" | "incomplete";

const selfScoreConfig: Record<SelfScore, { label: string; points: number; colorBtn: string; colorTag: string }> = {
  excellent:  { label: "Excellent",   points: 1,    colorBtn: "border-green-400 bg-green-50 text-green-700 hover:bg-green-100",   colorTag: "bg-green-50 border-green-200 text-green-700" },
  good:       { label: "Good",        points: 0.75, colorBtn: "border-blue-400 bg-blue-50 text-blue-700 hover:bg-blue-100",       colorTag: "bg-blue-50 border-blue-200 text-blue-700" },
  developing: { label: "Developing",  points: 0.5,  colorBtn: "border-amber-400 bg-amber-50 text-amber-700 hover:bg-amber-100",   colorTag: "bg-amber-50 border-amber-200 text-amber-700" },
  incomplete: { label: "Needs Work",  points: 0.2,  colorBtn: "border-red-400 bg-red-50 text-red-700 hover:bg-red-100",           colorTag: "bg-red-50 border-red-200 text-red-700" },
};

const MIN_WORDS = 30;

export function OpenEndedPage() {
  const [phase, setPhase] = useState<Phase>("browse");
  const [selectedCat, setSelectedCat] = useState("All");
  const [selectedDiff, setSelectedDiff] = useState<typeof difficulties[number]>("All Levels");
  const [activeQ, setActiveQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [scores, setScores] = useState<Record<number, SelfScore>>({});
  const [showTips, setShowTips] = useState<Record<number, boolean>>({});
  const [showRubric, setShowRubric] = useState<Record<number, boolean>>({});
  const topRef = useRef<HTMLDivElement>(null);

  const filtered = questions.filter(q => {
    const catMatch = selectedCat === "All" || q.category === selectedCat;
    const diffMatch = selectedDiff === "All Levels" || q.difficulty === selectedDiff;
    return catMatch && diffMatch;
  });

  const current = filtered[activeQ];
  const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: "smooth" });

  const handleStart = () => { setPhase("writing"); setActiveQ(0); scrollTop(); };

  const handleNext = () => {
    if (activeQ < filtered.length - 1) { setActiveQ(i => i + 1); scrollTop(); }
    else { setPhase("results"); scrollTop(); }
  };

  const handlePrev = () => { setActiveQ(i => Math.max(0, i - 1)); scrollTop(); };

  const reset = () => {
    setPhase("browse"); setActiveQ(0); setAnswers({}); setRevealed({});
    setScores({}); setShowTips({}); setShowRubric({});
    setSelectedCat("All"); setSelectedDiff("All Levels");
  };

  const totalScore = filtered.reduce((sum, q) => {
    const s = scores[q.id];
    return sum + (s ? selfScoreConfig[s].points : 0);
  }, 0);
  const maxScore = filtered.length;
  const pct = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
  const graded = Object.keys(scores).length;

  // ── BROWSE ──
  if (phase === "browse") {
    return (
      <div className="min-h-screen py-10 px-4" ref={topRef}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="relative inline-flex mb-5">
              <div className="absolute inset-0 rounded-2xl blur-xl opacity-40" style={{ background: "linear-gradient(135deg,#10b981,#059669)" }} />
              <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl" style={{ background: "linear-gradient(135deg,#10b981 0%,#059669 100%)" }}>
                <FileText className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="font-display text-slate-900 mb-2" style={{ fontSize: "2rem", fontWeight: 900, letterSpacing: "-0.02em" }}>Open-Ended Questions</h1>
            <p className="text-slate-500 max-w-xl mx-auto">
              {questions.length} in-depth essay and case study questions across {categories.length - 1} topics.
              Write your answer first — solutions unlock only after you submit.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Questions", value: questions.length, grad: "linear-gradient(135deg,#10b981,#059669)" },
              { label: "Categories", value: categories.length - 1, grad: "linear-gradient(135deg,#3b82f6,#06b6d4)" },
              { label: "Difficulty Levels", value: "3", grad: "linear-gradient(135deg,#f59e0b,#d97706)" },
              { label: "Advanced Cases", value: questions.filter(q => q.difficulty === "Advanced").length, grad: "linear-gradient(135deg,#ef4444,#dc2626)" },
            ].map(({ label, value, grad }) => (
              <div key={label} className="bg-white rounded-2xl border border-slate-100 p-5 text-center" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
                <div className="mb-1" style={{ fontSize: "2rem", fontWeight: 800, background: grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{value}</div>
                <div className="text-slate-500 text-xs">{label}</div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-6" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
            <div className="mb-4">
              <div className="text-slate-700 text-sm mb-2" style={{ fontWeight: 700 }}>Category</div>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button key={cat} onClick={() => setSelectedCat(cat)}
                    className="px-3 py-1.5 rounded-full text-sm transition-all duration-200"
                    style={selectedCat === cat
                      ? { background: "linear-gradient(135deg,#10b981,#059669)", color: "#fff", fontWeight: 600, boxShadow: "0 2px 8px rgba(16,185,129,0.35)" }
                      : { background: "#f1f5f9", color: "#64748b" }}>
                    {cat} {cat !== "All" && `(${questions.filter(q => q.category === cat).length})`}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-slate-700 text-sm mb-2" style={{ fontWeight: 700 }}>Difficulty</div>
              <div className="flex flex-wrap gap-2">
                {difficulties.map(d => (
                  <button key={d} onClick={() => setSelectedDiff(d)}
                    className="px-3 py-1.5 rounded-full text-sm transition-all duration-200"
                    style={selectedDiff === d
                      ? { background: "linear-gradient(135deg,#10b981,#059669)", color: "#fff", fontWeight: 600, boxShadow: "0 2px 8px rgba(16,185,129,0.35)" }
                      : { background: "#f1f5f9", color: "#64748b" }}>
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Question list */}
          <div className="mb-8">
            <div className="text-slate-600 mb-3 text-sm" style={{ fontWeight: 600 }}>
              {filtered.length} question{filtered.length !== 1 ? "s" : ""} matching your filters
            </div>
            <div className="flex flex-col gap-2.5">
              {filtered.map((q, i) => (
                <div key={q.id} className="bg-white rounded-2xl border border-slate-100 p-4 flex items-start gap-4 transition-all hover:shadow-md hover:border-emerald-100 hover:-translate-y-0.5" style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.15)" }}>
                    <q.icon className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${catColors[q.category]}`}>{q.category}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${diffColors[q.difficulty]}`}>{q.difficulty}</span>
                      <span className="text-slate-400 text-xs">{q.wordTarget} words</span>
                    </div>
                    <p className="text-slate-700 text-sm leading-relaxed line-clamp-2">{q.question}</p>
                  </div>
                  <div className="text-slate-300 text-sm flex-shrink-0" style={{ fontWeight: 700 }}>Q{i + 1}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Lock notice */}
          <div className="flex gap-3 p-4 rounded-2xl mb-6 border" style={{ background: "linear-gradient(90deg,rgba(245,158,11,0.06),rgba(251,191,36,0.04))", borderColor: "rgba(245,158,11,0.25)" }}>
            <Lock className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
            <div className="text-amber-700 text-sm">
              <strong>Answers are locked until you write.</strong> You must write at least {MIN_WORDS} words before the model answer is revealed. Grade yourself honestly — your growth depends on it.
            </div>
          </div>

          <button onClick={handleStart} disabled={filtered.length === 0}
            className="w-full py-4 rounded-2xl disabled:opacity-40 transition-all duration-200 flex items-center justify-center gap-2 hover:-translate-y-0.5"
            style={{ background: "linear-gradient(135deg,#10b981,#059669)", color: "#fff", fontWeight: 700, boxShadow: "0 4px 20px rgba(16,185,129,0.35)" }}>
            Begin Essay Practice ({filtered.length} Questions) <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // ── WRITING ──
  if (phase === "writing" && current) {
    const isRevealed = revealed[current.id];
    const score = scores[current.id];
    const userAnswer = answers[current.id] || "";
    const wc = wordCount(userAnswer);
    const canReveal = wc >= MIN_WORDS;
    const progress = ((activeQ + 1) / filtered.length) * 100;
    const wcPct = Math.min(100, (wc / MIN_WORDS) * 100);

    return (
      <div className="min-h-screen py-8 px-4" ref={topRef}>
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-500 text-sm">Question {activeQ + 1} / {filtered.length}</span>
            <div className="flex items-center gap-2">
              <span className={`text-xs px-2 py-0.5 rounded-full ${catColors[current.category]}`}>{current.category}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${diffColors[current.difficulty]}`}>{current.difficulty}</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-100 rounded-full h-2 mb-6" style={{ background: "rgba(16,185,129,0.12)" }}>
            <div className="h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%`, background: "linear-gradient(90deg,#10b981,#059669)" }} />
          </div>

          {/* Card */}
          <div className="bg-white rounded-2xl p-6 mb-4" style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)", border: "1px solid rgba(16,185,129,0.12)" }}>
            {/* Icon + target */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg,rgba(16,185,129,0.15),rgba(5,150,105,0.1))", border: "1px solid rgba(16,185,129,0.2)" }}>
                <current.icon className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="text-slate-400 text-xs" style={{ fontWeight: 500 }}>Target: {current.wordTarget}</span>
            </div>

            {/* Question */}
            <h2 className="text-slate-800 mb-4" style={{ fontSize: "1rem", fontWeight: 600, lineHeight: 1.65 }}>
              {current.question}
            </h2>

            {/* Context/bullets */}
            {current.context && (
              <div className="mb-4 p-3 bg-blue-50 rounded-xl border border-blue-100 text-sm text-slate-600">
                <div className="text-blue-700 text-xs mb-1" style={{ fontWeight: 600 }}>Context</div>
                {current.context}
              </div>
            )}
            {current.bulletPoints && (
              <div className="mb-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="text-slate-600 text-xs mb-2" style={{ fontWeight: 600 }}>Scenario Details:</div>
                <ul className="flex flex-col gap-1.5">
                  {current.bulletPoints.map((bp, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-600 text-sm">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0" />
                      {bp}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tips toggle */}
            <button onClick={() => setShowTips(p => ({ ...p, [current.id]: !p[current.id] }))}
              className="flex items-center gap-1.5 text-emerald-600 text-sm mb-3 hover:text-emerald-700">
              <Lightbulb className="w-3.5 h-3.5" />
              {showTips[current.id] ? "Hide tips" : "Show answer tips"}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showTips[current.id] ? "rotate-180" : ""}`} />
            </button>
            {showTips[current.id] && (
              <div className="mb-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <div className="text-emerald-700 text-xs mb-2" style={{ fontWeight: 600 }}>Writing Tips</div>
                <ul className="flex flex-col gap-1.5">
                  {current.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-emerald-700 text-sm">
                      <Star className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-emerald-500" />{tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Rubric toggle */}
            <button onClick={() => setShowRubric(p => ({ ...p, [current.id]: !p[current.id] }))}
              className="flex items-center gap-1.5 text-blue-600 text-sm mb-4 hover:text-blue-700">
              <List className="w-3.5 h-3.5" />
              {showRubric[current.id] ? "Hide rubric" : "View marking rubric"}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showRubric[current.id] ? "rotate-180" : ""}`} />
            </button>
            {showRubric[current.id] && (
              <div className="mb-4 bg-blue-50 rounded-xl border border-blue-100 overflow-hidden">
                <div className="px-4 py-2 bg-blue-100 text-blue-700 text-xs" style={{ fontWeight: 600 }}>Marking Rubric</div>
                {current.rubric.map((r, i) => (
                  <div key={i} className="px-4 py-2.5 border-b border-blue-100 last:border-0">
                    <div className="text-blue-800 text-sm" style={{ fontWeight: 600 }}>{r.label}</div>
                    <div className="text-slate-600 text-xs mt-0.5">{r.description}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Answer textarea */}
            <textarea
              value={userAnswer}
              onChange={e => setAnswers(p => ({ ...p, [current.id]: e.target.value }))}
              disabled={isRevealed}
              placeholder={`Write your essay answer here… (minimum ${MIN_WORDS} words to unlock the model answer)`}
              rows={12}
              className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-4 py-3 text-slate-700 text-sm resize-none focus:outline-none focus:border-emerald-400 focus:bg-white transition-all disabled:bg-slate-100 disabled:text-slate-500"
              style={{ lineHeight: 1.7 }}
            />

            {/* Word count + unlock progress */}
            {!isRevealed && (
              <div className="mt-3">
                <div className="flex items-center justify-between mb-1.5 text-xs">
                  <span className={wc >= MIN_WORDS ? "text-emerald-600" : "text-slate-400"}>
                    {wc} / {MIN_WORDS} words minimum {wc >= MIN_WORDS && "✓"}
                  </span>
                  <span className="text-slate-400">Target: {current.wordTarget}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full transition-all duration-300 ${canReveal ? "bg-emerald-500" : "bg-blue-400"}`}
                    style={{ width: `${wcPct}%` }}
                  />
                </div>
                {!canReveal && wc > 0 && (
                  <p className="text-slate-400 text-xs mt-1.5 flex items-center gap-1">
                    <Lock className="w-3 h-3" /> {MIN_WORDS - wc} more words to unlock the model answer
                  </p>
                )}
                {canReveal && (
                  <p className="text-emerald-600 text-xs mt-1.5 flex items-center gap-1">
                    <Unlock className="w-3 h-3" /> Answer unlocked — click "Reveal" when ready
                  </p>
                )}
              </div>
            )}

            {/* Model answer — only shown after reveal */}
            {isRevealed && (
              <div className="mt-5 border border-blue-200 rounded-xl overflow-hidden">
                <div className="px-4 py-3 bg-blue-600 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-white" />
                  <span className="text-white text-sm" style={{ fontWeight: 600 }}>Model Answer</span>
                  <span className="ml-auto text-blue-200 text-xs">Compare carefully with your response</span>
                </div>
                <div className="p-5 bg-blue-50 max-h-96 overflow-y-auto">
                  <pre className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap font-sans">{current.modelAnswer}</pre>
                </div>
              </div>
            )}

            {/* Self-grade — only after reveal */}
            {isRevealed && !score && (
              <div className="mt-5">
                <p className="text-slate-700 text-sm mb-3" style={{ fontWeight: 600 }}>
                  Compare your answer to the model. How did you do?
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(Object.entries(selfScoreConfig) as [SelfScore, typeof selfScoreConfig[SelfScore]][]).map(([key, val]) => (
                    <button key={key} onClick={() => setScores(p => ({ ...p, [current.id]: key }))}
                      className={`py-3 rounded-xl border-2 text-sm transition-all ${val.colorBtn}`}
                      style={{ fontWeight: 600 }}>
                      {val.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {score && (
              <div className={`mt-4 px-4 py-3 rounded-xl border text-sm ${selfScoreConfig[score].colorTag}`}>
                Marked as <strong>{selfScoreConfig[score].label}</strong> — review the key points you missed and make a note for your next attempt.
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex gap-3">
            <button onClick={handlePrev} disabled={activeQ === 0}
              className="px-4 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all text-sm">
              ← Back
            </button>

            {!isRevealed ? (
              <button onClick={() => setRevealed(p => ({ ...p, [current.id]: true }))} disabled={!canReveal}
                className="flex-1 py-3 bg-emerald-600 text-white rounded-xl shadow-sm hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                style={{ fontWeight: 600 }}>
                {canReveal ? <><Eye className="w-4 h-4" /> Reveal Model Answer</> : <><Lock className="w-4 h-4" /> Write {MIN_WORDS - wc} more words to unlock</>}
              </button>
            ) : (
              <button onClick={handleNext} disabled={!score}
                className="flex-1 py-3 bg-emerald-600 text-white rounded-xl shadow-sm hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                style={{ fontWeight: 600 }}>
                {activeQ < filtered.length - 1 ? "Next Question" : "See Results"} <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="mt-4 text-center text-slate-400 text-xs">
            {graded} graded · {filtered.length - graded} remaining
          </div>
        </div>
      </div>
    );
  }

  // ── RESULTS ──
  if (phase === "results") {
    return (
      <div className="min-h-screen py-10 px-4" ref={topRef}>
        <div className="max-w-3xl mx-auto">
          {/* Summary */}
          <div className="bg-white rounded-2xl p-8 text-center mb-6" style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)", border: "1px solid rgba(16,185,129,0.12)" }}>
            <div className="relative inline-flex mb-4">
              <div className={`absolute inset-0 rounded-2xl blur-xl opacity-50 ${pct >= 80 ? "bg-green-400" : pct >= 60 ? "bg-amber-400" : "bg-red-400"}`} />
              <div className={`relative w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${pct >= 80 ? "bg-green-500" : pct >= 60 ? "bg-amber-500" : "bg-red-500"}`}>
                <Trophy className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="font-display text-slate-900 mb-1" style={{ fontSize: "1.5rem", fontWeight: 900, letterSpacing: "-0.02em" }}>Essay Practice Complete!</h2>
            <p className="text-slate-500 text-sm mb-6">
              {pct >= 80 ? "Outstanding written analysis — exam ready!" : pct >= 60 ? "Solid understanding — review your weaker areas." : "Keep writing — practice makes perfect."}
            </p>
            <div className={`mb-1 ${pct >= 80 ? "text-green-600" : pct >= 60 ? "text-amber-600" : "text-red-500"}`} style={{ fontSize: "3rem", fontWeight: 700 }}>{pct}%</div>
            <div className="text-slate-500 mb-6">{totalScore.toFixed(1)} / {maxScore} score across {filtered.length} questions</div>
            <div className="w-full bg-slate-100 rounded-full h-3 mb-6">
              <div className={`h-3 rounded-full transition-all ${pct >= 80 ? "bg-green-500" : pct >= 60 ? "bg-amber-500" : "bg-red-500"}`} style={{ width: `${pct}%` }} />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {(Object.entries(selfScoreConfig) as [SelfScore, typeof selfScoreConfig[SelfScore]][]).map(([key, val]) => {
                const count = Object.values(scores).filter(s => s === key).length;
                return (
                  <div key={key} className="rounded-xl border p-3 bg-slate-50">
                    <div className="text-slate-800" style={{ fontSize: "1.4rem", fontWeight: 700 }}>{count}</div>
                    <div className="text-slate-500 text-xs">{val.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Per-question review */}
          <div className="flex flex-col gap-3 mb-6">
            {filtered.map((q, i) => {
              const s = scores[q.id];
              const userAns = answers[q.id] || "";
              const wc = wordCount(userAns);
              return (
                <div key={q.id} className={`bg-white rounded-2xl shadow-sm border-l-4 border border-slate-100 p-5 ${
                  s === "excellent" ? "border-l-green-500" : s === "good" ? "border-l-blue-500" :
                  s === "developing" ? "border-l-amber-400" : s === "incomplete" ? "border-l-red-400" : "border-l-slate-200"}`}>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-slate-400 text-sm">Q{i + 1}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${catColors[q.category]}`}>{q.category}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${diffColors[q.difficulty]}`}>{q.difficulty}</span>
                    </div>
                    {s ? (
                      <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${selfScoreConfig[s].colorTag}`} style={{ fontWeight: 600 }}>
                        {selfScoreConfig[s].label}
                      </span>
                    ) : <span className="text-xs text-slate-400">Not graded</span>}
                  </div>
                  <p className="text-slate-700 text-sm mb-1 line-clamp-2" style={{ fontWeight: 500 }}>{q.question}</p>
                  <div className="text-slate-400 text-xs">{wc} words written · Target: {q.wordTarget}</div>
                </div>
              );
            })}
          </div>

          <button onClick={reset}
            className="w-full py-3 bg-emerald-600 text-white rounded-xl shadow-sm hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
            style={{ fontWeight: 600 }}>
            <RotateCcw className="w-4 h-4" /> Start Again
          </button>
        </div>
      </div>
    );
  }

  return null;
}
