import type { Lesson } from '../types';

export const module01Chapter02: Lesson = {
  id: 'lesson-m1-c2',
  moduleId: 'foundations-of-system-design',
  chapterId: 'functional-and-non-functional-requirements',
  title: 'Functional and Non-Functional Requirements',
  introduction:
    'Before selecting a database or drawing a single box, senior engineers pin down two distinct contracts: what the system must do (functional requirements) and how well it must behave under real-world pressure (non-functional requirements). Getting this distinction right prevents over-engineering the wrong problem.',
  difficulty: 'Beginner',
  estimatedDurationMinutes: 18,
  learningObjectives: [
    { id: 'm1c2-o1', text: 'Separate core user-facing behaviors from measurable system quality attributes.' },
    { id: 'm1c2-o2', text: 'Convert vague adjectives like "fast" or "reliable" into testable numeric SLOs.' },
    { id: 'm1c2-o3', text: 'Prioritize MVP scope vs out-of-scope features during design discussions.' },
    { id: 'm1c2-o4', text: 'Connect non-functional constraints directly to architectural decisions.' },
  ],
  sections: [
    {
      id: 'functional-vs-nfr',
      title: '1. Functional vs. Non-Functional Requirements',
      summary: 'Features describe behavior; quality attributes drive architecture.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Functional requirements capture the observable actions a user or external system can perform—such as creating a post, shortening a URL, transferring money, or searching products. They map naturally to API endpoints and database entities.',
        },
        {
          type: 'paragraph',
          text: 'Non-functional requirements (NFRs) specify the operational constraints wrapping those features: scale, latency, availability, consistency, durability, security, cost, and compliance. Two apps with identical features (a 50-user internal wiki vs. Wikipedia) require radically different architectures solely because of their NFRs.',
        },
        {
          type: 'table',
          table: {
            caption: 'Side-by-Side Comparison Using a URL Shortener',
            headers: ['Dimension', 'Functional Requirement', 'Non-Functional Requirement'],
            rows: [
              ['Question Answered', 'What should the system do?', 'How well must the system perform?'],
              ['URL Shortener Example', 'Given a long URL, generate a unique short alias', 'Generate alias in < 100ms p99'],
              ['Redirect Example', 'Redirect short URL to the original destination', 'Support 100K redirects/sec at 99.99% availability'],
              ['Expiration Example', 'Allow optional link expiration timestamps', 'Expired links return 404 within 1 minute of expiry'],
              ['Architectural Impact', 'Defines APIs, schemas, and domain workflows', 'Drives caching, sharding, replication, and CDNs'],
            ],
          },
        },
      ],
      diagramIds: ['m1c2-req-flow'],
    },
    {
      id: 'vague-to-measurable',
      title: '2. Turning Vague Goals into Measurable Targets',
      summary: 'Words like "fast", "scalable", and "secure" are useless until quantified.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Stakeholders frequently ask for systems that are "super fast, never go down, and handle millions of users." As an architect, your job is to translate adjectives into concrete, testable numbers you can actually design against:',
        },
        {
          type: 'list',
          items: [
            '"Fast" → Redirect p99 latency under 50 ms; feed load p95 under 200 ms.',
            '"Highly available" → 99.95% uptime (~22 minutes max downtime/month).',
            '"Scalable" → 10M DAU, 100:1 read-to-write ratio, peak traffic 3× daily average.',
            '"Durable" → Zero acknowledged payment writes lost (RPO = 0).',
            '"Eventually consistent" → Newly posted comments appear to other followers within 2 seconds.',
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Never Assume 100% Everything',
          text: 'Strong consistency + 99.999% availability + global < 20ms latency conflicts with the speed of light and CAP theorem. Explicit targets clarify which constraint you can relax.',
        },
      ],
    },
    {
      id: 'requirements-to-architecture',
      title: '3. Mapping NFRs Directly to Architecture Choices',
      summary: 'Every NFR points straight to a specific family of solutions.',
      blocks: [
        {
          type: 'ordered-list',
          items: [
            'High read-to-write ratio (100:1) → Add CDN edge caching, Redis cache-aside, and DB read replicas.',
            'Strong consistency (balances, seat booking) → Single-leader ACID SQL transactions or conditional atomic updates.',
            'Heavy asynchronous tasks (video encoding, emails) → Accept request quickly (HTTP 202), offload to a message queue.',
            'Strict durability & auditability → Write-ahead logs, synchronous multi-AZ replication, and immutable event ledgers.',
            'Global low latency → Multi-region read replicas and Anycast CDN Points of Presence.',
          ],
        },
      ],
      codeExampleIds: ['m1c2-api-contract'],
    },
  ],
  keyConcepts: [
    {
      id: 'functional-req',
      term: 'Functional Requirement (FR)',
      shortDefinition: 'A concrete feature, workflow, or API capability the product must provide.',
      explanation: 'Defines inputs, outputs, and business rules—e.g., "Users can follow accounts and view their chronological home timeline."',
      category: 'Core',
      sectionId: 'functional-vs-nfr',
    },
    {
      id: 'non-functional-req',
      term: 'Non-Functional Requirement (NFR)',
      shortDefinition: 'A measurable constraint governing speed, scale, reliability, or security.',
      explanation: 'Also known as quality attributes or "-ilities" (scalability, availability, durability, observability, maintainability).',
      category: 'Core',
      sectionId: 'functional-vs-nfr',
    },
    {
      id: 'read-write-ratio',
      term: 'Read-to-Write Ratio',
      shortDefinition: 'Comparison of incoming read operations versus mutating write operations.',
      explanation: 'A 100:1 ratio favors caching and read replicas; a write-heavy 1:5 ratio (IoT telemetry, chat ingestion) prioritizes sharding and LSM-tree/log stores.',
      category: 'Metric',
      sectionId: 'requirements-to-architecture',
    },
    {
      id: 'out-of-scope',
      term: 'Explicit Out-of-Scope',
      shortDefinition: 'Features consciously excluded from the initial architecture.',
      explanation: 'Stating what you are NOT building (e.g., billing, spam ML, admin dashboards) protects focus and stops scope creep.',
      category: 'Principle',
      sectionId: 'vague-to-measurable',
    },
  ],
  practicalExamples: [
    {
      id: 'm1c2-ex-1',
      title: 'Chat App vs. Banking Ledger',
      companyOrScenario: 'Consistency Trade-Off Comparison',
      context: 'Both systems store user-to-user transfers (messages vs. money).',
      solution: 'A chat app prioritizes low latency and availability (if a message arrives 300ms late or re-orders momentarily, UX survives). A banking ledger demands strict atomicity, idempotency, and zero data loss even if requests queue briefly during failover.',
      takeaway: 'Identical-looking features can demand opposite NFR priorities.',
    },
  ],
  codeExamples: [
    {
      id: 'm1c2-api-contract',
      title: 'Documenting Functional APIs + Non-Functional SLOs',
      language: 'yaml',
      filename: 'service-requirements.yaml',
      description: 'Keeping requirements concise and numeric turns an ambiguous prompt into an actionable spec.',
      code: `service: url-shortener
functional_requirements:
  - POST /v1/urls        # Create short alias (optional custom slug + expiry)
  - GET  /{shortCode}    # Redirect (302) to original URL
  - GET  /v1/urls/{id}   # Basic click count stats

out_of_scope:
  - User billing & subscription tiers
  - Real-time malware scanning pipeline

non_functional_requirements:
  scale: 100M new URLs/month, 10B redirects/month (100:1 read:write)
  latency_p99:
    redirect: 50ms
    create_url: 150ms
  availability: 99.99%   # ~4.3 minutes downtime/month
  durability: 99.999999% # persisted before 201 Created`,
    },
  ],
  diagrams: [
    {
      id: 'm1c2-req-flow',
      title: 'From Product Idea to Architectural Drivers',
      caption: 'Functional requirements define your APIs and domain model; non-functional requirements determine your distributed topology.',
      kind: 'comparison',
      mermaid: `flowchart TD
  IDEA["Product Prompt"] --> FR["Functional Requirements"]
  IDEA --> NFR["Non-Functional Requirements"]
  FR --> API["APIs & Data Model"]
  NFR --> SCALE["Scale & Latency Targets"]
  NFR --> REL["Availability & Consistency"]
  SCALE --> ARCH["Caching, Queues, Sharding"]
  REL --> ARCH2["Replication, Quorums, Failover"]`,
    },
  ],
  advantages: [
    { point: 'Prevents Over-Engineering', detail: 'Knowing you only serve 500 QPS saves months of unnecessary sharding complexity.' },
    { point: 'Aligns Stakeholders Early', detail: 'Agreeing on explicit SLOs avoids surprise expectations right before launch.' },
    { point: 'Clarifies Trade-Offs', detail: 'When latency clashes with consistency, prioritized NFRs decide cleanly.' },
  ],
  limitations: [
    { point: 'Requirements Evolve', detail: 'Initial traffic estimates can be off by 10× once a product goes viral—revisit NFRs regularly.' },
    { point: 'Over-Specification Risk', detail: 'Listing 40 minor features wastes design time; focus on the 3–5 flows that dominate load or risk.' },
  ],
  whenToUse: [
    'At the very start of every System Design interview (first 3–5 minutes).',
    'When drafting engineering RFCs, ADRs, or technical design docs before sprint work begins.',
    'Before migrating or scaling an existing service to verify which guarantees must not regress.',
  ],
  interviewQuestions: [
    {
      id: 'm1c2-iq-1',
      question: 'Which five clarifying questions give you the biggest leverage in the first 3 minutes of an interview?',
      difficulty: 'Beginner',
      answer: '(1) Who are the users and what are the top 3 core flows? (2) What is out of scope? (3) Expected DAU and read-to-write ratio? (4) Consistency vs availability priority (e.g., can users briefly see stale data)? (5) Latency, retention, and regulatory constraints (e.g., GDPR, encryption)?',
    },
    {
      id: 'm1c2-iq-2',
      question: 'Why does read-to-write ratio matter so much during database and caching decisions?',
      difficulty: 'Beginner',
      answer: 'Read-heavy systems (like social feeds or URL shorteners) can offload 90–99% of traffic onto CDNs, Redis, and read replicas. Write-heavy systems (like telemetry ingestion or payment ledgers) quickly bottleneck on disk writes, indexes, and primary locks, favoring append-only logs, batching, or sharded storage.',
    },
  ],
  summary: [
    'Functional requirements define what the system does (APIs and workflows).',
    'Non-functional requirements define how well it runs (latency, scale, availability, consistency, durability, security).',
    'Always convert vague adjectives into measurable numeric targets.',
    'Every major box in your architecture diagram should trace directly back to an explicit NFR.',
  ],
  relatedChapters: [
    { moduleId: 'foundations-of-system-design', chapterId: 'capacity-estimation', label: 'Capacity Estimation' },
    { moduleId: 'foundations-of-system-design', chapterId: 'system-design-interview-framework', label: 'System Design Interview Framework' },
    { moduleId: 'system-reliability-and-observability', chapterId: 'sla-slo-and-sli', label: 'SLA, SLO, and SLI' },
  ],
  companionNotes: {
    architectureNotes: [
      'A classic mistake is spending 15 minutes modeling user-profile editing while ignoring the hot-path redirect or feed read.',
      'Consistency requirements often differ per feature inside the same product.',
    ],
    practicalTips: [
      'Write down 3–4 functional bullets and 4–5 numeric NFR bullets before drawing anything.',
      'Confirm "out of scope" explicitly with your interviewer or stakeholders.',
    ],
    interviewPoints: [
      'Strong candidates explicitly state: "Because reads outnumber writes 100:1 and brief staleness is fine, I’ll prioritize Redis caching."',
    ],
  },
};
