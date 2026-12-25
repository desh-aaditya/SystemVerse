import type { Lesson } from '../types';

export const module01Chapter08: Lesson = {
  id: 'lesson-m1-c8',
  moduleId: 'foundations-of-system-design',
  chapterId: 'system-design-interview-framework',
  title: 'System Design Interview Framework',
  introduction:
    'Even strong engineers freeze in open-ended design reviews when they lack a structured plan. A crisp 4-step framework keeps a 45-minute discussion calm, focused, collaborative, and grounded in engineering trade-offs from minute one through wrap-up.',
  difficulty: 'Beginner',
  estimatedDurationMinutes: 20,
  learningObjectives: [
    { id: 'm1c8-o1', text: 'Pace an open-ended 45-minute architecture session across four disciplined phases.' },
    { id: 'm1c8-o2', text: 'Present a clean API, data model, and end-to-end high-level blueprint before diving deep.' },
    { id: 'm1c8-o3', text: 'Proactively surface bottlenecks, failure modes, and observability safeguards.' },
    { id: 'm1c8-o4', text: 'Avoid common pitfalls such as jumping straight to databases or silent whiteboarding.' },
  ],
  sections: [
    {
      id: 'four-step-framework',
      title: '1. The 4-Step Framework (45-Minute Pacing)',
      summary: 'Treat the session as a collaborative architecture RFC, not an exam.',
      blocks: [
        {
          type: 'table',
          table: {
            caption: 'Recommended Time Budget for a 45-Minute Session',
            headers: ['Phase', 'Time', 'Primary Output'],
            rows: [
              ['1. Understand & Scope', '5–8 min', 'Core FRs, explicit out-of-scope, numeric NFRs & quick sizing'],
              ['2. High-Level Design', '12–15 min', 'Key APIs, core schema, clean end-to-end architecture diagram'],
              ['3. Deep Dives & Bottlenecks', '15–18 min', '2–3 hard technical areas (sharding, fan-out, locking, caching)'],
              ['4. Wrap-Up & Trade-Offs', '3–5 min', 'Failure handling, monitoring SLOs, future scale extensions'],
            ],
          },
        },
      ],
      diagramIds: ['m1c8-pacing'],
    },
    {
      id: 'what-strong-answers-do',
      title: '2. Habits That Separate Senior Designs from Generic Diagrams',
      summary: 'Small habits that immediately signal engineering maturity.',
      blocks: [
        {
          type: 'list',
          items: [
            'Drive the conversation proactively: Pause after major phases to confirm alignment with the interviewer.',
            'Trace one real request end-to-end on your diagram to catch missing arrows, auth checks, or stale-cache bugs.',
            'Always compare at least two options before choosing ("SQL vs NoSQL", "push vs pull fan-out") and state *why*.',
            'Talk through failure modes: What happens if Redis crashes? If a queue consumer lags? If Region A goes dark?',
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Common Traps to Avoid',
          text: 'Never start drawing Kafka and Kubernetes in minute 2. Avoid staying silent for 5 minutes while sketching. Don’t ignore read/write paths or skip core database keys and indexes.',
        },
      ],
      codeExampleIds: ['m1c8-checklist'],
    },
  ],
  keyConcepts: [
    {
      id: 'high-level-first',
      term: 'Breadth Before Depth',
      shortDefinition: 'Complete a working end-to-end sketch before optimizing one corner.',
      explanation: 'A finished, coherent blueprint plus 2 deep dives beats spending 35 minutes perfecting a single hashing algorithm with zero system diagram.',
      category: 'Principle',
      sectionId: 'four-step-framework',
    },
    {
      id: 'bottleneck-driven-deep-dive',
      term: 'Bottleneck-Driven Deep Dive',
      shortDefinition: 'Focus deep-dive time strictly on the hardest scaling or correctness risks.',
      explanation: 'Examples: double-booking in Ticket Booking, celebrity fan-out in Twitter/X, or hot GPS updates in Uber.',
      category: 'Pattern',
      sectionId: 'what-strong-answers-do',
    },
  ],
  practicalExamples: [
    {
      id: 'm1c8-ex-1',
      title: 'Turning "Design Instagram" into a Focused Session',
      companyOrScenario: '45-Minute Interview Walkthrough',
      context: 'Instagram has dozens of features (Reels, Stories, Ads, DMs, Explore, Shop).',
      solution: 'Scope down to 3 core flows (upload photo, follow user, view home feed), draw the working metadata + media CDN + feed architecture by minute 18, then deep dive into hybrid celebrity fan-out and media resizing queues.',
      takeaway: 'Focused depth beats shallow coverage of twenty features.',
    },
  ],
  codeExamples: [
    {
      id: 'm1c8-checklist',
      title: 'Pre-Wrap-Up Architecture Checklist',
      language: 'pseudocode',
      filename: 'design-checklist.md',
      description: 'Scan these 6 checkpoints in the last 3 minutes of any review or interview.',
      code: `[ ] Requirements: Did we solve the exact FRs & NFRs we agreed on?
[ ] SPOFs:        Is there any single node whose crash halts the app?
[ ] Bottlenecks:  What breaks first at 10x read or write load?
[ ] Consistency:  Are retries idempotent and race conditions safe?
[ ] Security:     AuthN/AuthZ, TLS, rate limits, input validation?
[ ] Observability: Which SLIs (p99, error %, queue lag) page on-call?`,
    },
  ],
  diagrams: [
    {
      id: 'm1c8-pacing',
      title: '45-Minute System Design Session Flow',
      caption: 'Move methodically from requirements to high-level architecture, targeted deep dives, and resilience wrap-up.',
      kind: 'flowchart',
      mermaid: `flowchart LR
  S1["1. Scope & NFRs (5-8m)"] --> S2["2. High-Level Design (12-15m)"]
  S2 --> S3["3. Deep Dives (15-18m)"]
  S3 --> S4["4. Failures & Wrap-Up (3-5m)"]`,
    },
  ],
  advantages: [
    { point: 'Reduces Ambiguity Panic', detail: 'A clear roadmap keeps you structured even on brand-new prompts.' },
    { point: 'Showcases Engineering Judgment', detail: 'Explicitly separates must-have scope, working baseline, and production hardening.' },
  ],
  limitations: [
    { point: 'Stay Flexible', detail: 'If the interviewer steers you directly into storage internals early, follow their lead gracefully.' },
  ],
  whenToUse: [
    'Use for every System Design interview—and adapt it directly for real-world team RFCs and design reviews.',
  ],
  interviewQuestions: [
    {
      id: 'm1c8-iq-1',
      question: 'What should you do if you run short on time before finishing your deep dives?',
      difficulty: 'Beginner',
      answer: 'Summarize remaining trade-offs crisply instead of leaving dangling thoughts: name the next bottleneck you would tackle, state your preferred solution and its alternative, and mention one metric you would monitor in production.',
    },
  ],
  summary: [
    'Pace sessions across 4 steps: Scope & NFRs → High-Level Design → Deep Dives → Failures & Wrap-Up.',
    'Build a working end-to-end blueprint before zooming into one tough component.',
    'Always articulate trade-offs, trace real requests, and close with SPOFs and observability.',
    'You have completed Module 1 — you now hold the core vocabulary to tackle every remaining module!',
  ],
  relatedChapters: [
    { moduleId: 'networking-and-internet-fundamentals', chapterId: 'how-the-internet-works', label: 'Next: How the Internet Works' },
    { moduleId: 'real-world-system-design-case-studies', chapterId: 'url-shortener', label: 'Capstone: URL Shortener' },
  ],
  companionNotes: {
    architectureNotes: [
      'A crisp diagram with 6 well-explained boxes beats a messy 20-box diagram every time.',
    ],
    practicalTips: [
      'Practice speaking your decisions aloud while sketching—treat the session as pairing with a teammate.',
    ],
    interviewPoints: [
      'Always end by naming the single weakest assumption in your design and how you’d evolve it at 10× scale.',
    ],
  },
};
