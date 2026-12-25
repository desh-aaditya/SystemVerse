import type { Lesson } from '../types';

export const module01Chapter01: Lesson = {
  id: 'lesson-m1-c1',
  moduleId: 'foundations-of-system-design',
  chapterId: 'introduction-to-system-design',
  title: 'Introduction to System Design',
  introduction:
    'System design is the discipline of defining the architecture, components, interfaces, data models, and operational guarantees of software so it can reliably serve real users at scale. Unlike algorithm problems with one optimal Big-O answer, system design is an exercise in disciplined engineering trade-offs.',
  difficulty: 'Beginner',
  estimatedDurationMinutes: 15,
  learningObjectives: [
    { id: 'm1c1-o1', text: 'Define what system design solves beyond writing clean single-process code.' },
    { id: 'm1c1-o2', text: 'Trace how a real application evolves from one machine into a multi-tier distributed architecture.' },
    { id: 'm1c1-o3', text: 'Identify the core building blocks: clients, APIs, load balancers, caches, queues, and databases.' },
    { id: 'm1c1-o4', text: 'Frame architectural decisions as explicit trade-offs rather than absolute right/wrong choices.' },
  ],
  sections: [
    {
      id: 'why-system-design-matters',
      title: '1. Why System Design Matters',
      summary: 'Why working code on a laptop breaks down once thousands or millions of concurrent users arrive.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Imagine building a college event-registration web app. On localhost with 5 test users, a single Node.js server talking to one SQLite file responds in 4 milliseconds. On registration day, 20,000 students click "Register" at 10:00 AM sharp. Suddenly the database locks up, requests time out, duplicate seats get booked, and the server runs out of memory.',
        },
        {
          type: 'paragraph',
          text: 'System design bridges the gap between "it works on my machine" and "it stays fast, correct, and affordable when traffic spikes 1,000x or a machine dies at 3:00 AM." It forces you to reason about data flow, failure boundaries, storage growth, and team maintainability simultaneously.',
        },
        {
          type: 'callout',
          tone: 'info',
          title: 'The Golden Rule of System Design',
          text: 'There is no universally "best" architecture—only architectures whose trade-offs match your current product requirements, team size, budget, and expected growth.',
        },
      ],
    },
    {
      id: 'core-building-blocks',
      title: '2. Core Building Blocks of Modern Systems',
      summary: 'The recurring infrastructure primitives you will combine across all 13 modules.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Almost every large-scale platform—from Instagram to Uber to Stripe—is assembled from the same compact vocabulary of primitives. Learning what each block optimizes (and what complexity it introduces) lets you design unfamiliar systems from first principles.',
        },
        {
          type: 'table',
          table: {
            caption: 'Foundational Architecture Components',
            headers: ['Component', 'Primary Job', 'Typical Bottleneck / Risk'],
            rows: [
              ['Client (Web / Mobile)', 'Captures user intent, renders UI, caches local state', 'Unreliable networks & stale offline state'],
              ['DNS & CDN', 'Resolves domain names and caches assets at the edge', 'TTL propagation lag & cache invalidation'],
              ['Load Balancer', 'Distributes traffic across healthy backend instances', 'Misconfigured health checks or TLS limits'],
              ['Application Server', 'Runs business logic, auth, and orchestration', 'CPU/memory saturation or stateful sessions'],
              ['Cache (e.g., Redis)', 'Serves hot reads from RAM in sub-millisecond time', 'Stale reads, eviction, or cache stampedes'],
              ['Message Queue', 'Decouples slow or bursty work asynchronously', 'Consumer lag & duplicate message delivery'],
              ['Database', 'Stores durable, queryable authoritative state', 'Disk I/O, locking, and write throughput ceilings'],
            ],
          },
        },
      ],
    },
    {
      id: 'evolution-of-an-architecture',
      title: '3. How an Architecture Evolves Over Time',
      summary: 'Tracing a web app from a single server to a resilient distributed topology.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Senior engineers rarely jump straight to microservices and multi-region clusters on day one. Good architectures grow in stages triggered by concrete bottlenecks:',
        },
        {
          type: 'ordered-list',
          items: [
            'Stage 1 — Single Server: Web app, database, and static assets share one VM. Simple to debug and cheap, but a single point of failure.',
            'Stage 2 — Separate Data Tier: Move the database to its own managed instance so compute and storage can scale and back up independently.',
            'Stage 3 — Load Balancer + Stateless App Fleet: Run multiple identical application servers behind a load balancer for horizontal scale and zero-downtime deploys.',
            'Stage 4 — Read Replicas & Caching: Offload read-heavy queries to a Redis cache and database read replicas while routing static files through a CDN.',
            'Stage 5 — Asynchronous Queues & Sharding: Push email/media/analytics jobs into queues and partition data across shards once a single write primary saturates.',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          title: 'Premature Complexity Hurts',
          text: 'Every extra network hop adds latency, failure modes, and observability cost. Add a new box to your diagram only when you can name the specific bottleneck it relieves.',
        },
      ],
      diagramIds: ['m1c1-evolution'],
    },
    {
      id: 'thinking-in-tradeoffs',
      title: '4. Thinking in Trade-Offs',
      summary: 'Every design gain comes paired with an engineering cost.',
      blocks: [
        {
          type: 'paragraph',
          text: 'In algorithms, you might optimize time from O(n²) to O(n log n) almost for free. In distributed systems, every gain shifts pressure elsewhere:',
        },
        {
          type: 'list',
          items: [
            'Adding a cache improves read latency, but introduces stale-data windows and invalidation bugs.',
            'Adding replication improves availability and read scale, but introduces replication lag and failover complexity.',
            'Moving to async queues smooths spikes, but turns immediate errors into eventual-consistency retry workflows.',
            'Splitting into microservices isolates deployments, but replaces fast function calls with partial-failure network RPCs.',
          ],
        },
      ],
      codeExampleIds: ['m1c1-arch-spec'],
    },
  ],
  keyConcepts: [
    {
      id: 'system-design',
      term: 'System Design',
      shortDefinition: 'Planning components, data flows, and trade-offs to meet scale and reliability goals.',
      explanation: 'Combines high-level architecture (services, databases, queues) with low-level operational constraints (SLOs, cost, failure recovery, security).',
      category: 'Core',
      sectionId: 'why-system-design-matters',
    },
    {
      id: 'single-point-of-failure',
      term: 'Single Point of Failure (SPOF)',
      shortDefinition: 'Any single component whose outage brings down the entire system.',
      explanation: 'If one database instance, load balancer, or DNS server has no standby or replica, its failure causes 100% downtime regardless of how many app servers you run.',
      category: 'Principle',
      sectionId: 'evolution-of-an-architecture',
    },
    {
      id: 'stateless-service',
      term: 'Stateless Service',
      shortDefinition: 'A server that stores no user session state in local memory or disk.',
      explanation: 'Because any instance can process any request by reading shared state from a database or Redis, you can add or kill servers dynamically with zero session loss.',
      category: 'Pattern',
      sectionId: 'evolution-of-an-architecture',
    },
    {
      id: 'trade-off-analysis',
      term: 'Trade-Off Analysis',
      shortDefinition: 'Explicitly naming what you gain and what you sacrifice with each choice.',
      explanation: 'Interviews and real RFCs reward engineers who explain why they rejected an alternative—not just the diagram they drew.',
      category: 'Principle',
      sectionId: 'thinking-in-tradeoffs',
    },
  ],
  practicalExamples: [
    {
      id: 'm1c1-ex-1',
      title: 'College Event Registration Surge',
      companyOrScenario: 'Campus Ticketing App (100 → 20,000 concurrent users)',
      context: 'During annual fest launches, everyone refreshes the booking page simultaneously for 500 front-row seats.',
      solution: 'Separate static pages onto a CDN, cache seat availability in Redis with short TTLs, serialize final bookings with an atomic DB transaction or queue, and run 4 stateless API replicas behind a load balancer.',
      takeaway: 'Design for peak burst ratios—not calm daily averages.',
    },
    {
      id: 'm1c1-ex-2',
      title: 'E-Commerce Checkout vs. Product Browsing',
      companyOrScenario: 'Online Marketplace',
      context: 'Product browsing accounts for 95% of traffic and tolerates seconds-old prices; checkout accounts for 5% and cannot double-charge a card.',
      solution: 'Serve catalog pages aggressively from CDN/Redis while keeping checkout strictly transactional against the primary SQL database with idempotent payment keys.',
      takeaway: 'Different endpoints inside the same app often need completely different architectural guarantees.',
    },
  ],
  codeExamples: [
    {
      id: 'm1c1-arch-spec',
      title: 'Expressing Requirements as a Typed System Profile',
      language: 'typescript',
      filename: 'architecture-profile.ts',
      description: 'Engineers turn fuzzy goals into explicit invariants before drawing boxes and arrows.',
      code: `interface ServiceProfile {
  name: string;
  readToWriteRatio: string;
  targetAvailability: number; // e.g. 99.95%
  p99LatencyMs: number;
  consistency: 'strong' | 'eventual';
  stateless: boolean;
}

const catalogService: ServiceProfile = {
  name: 'product-catalog',
  readToWriteRatio: '100:1',
  targetAvailability: 99.99,
  p99LatencyMs: 80,
  consistency: 'eventual', // brief cache lag is acceptable
  stateless: true,
};

const checkoutService: ServiceProfile = {
  name: 'order-checkout',
  readToWriteRatio: '2:1',
  targetAvailability: 99.95,
  p99LatencyMs: 350,
  consistency: 'strong', // never oversell or double-charge
  stateless: true,
};`,
    },
  ],
  diagrams: [
    {
      id: 'm1c1-evolution',
      title: 'Multi-Tier Scalable Web Architecture',
      caption: 'A typical Stage 4/5 topology separating edge delivery, stateless compute, caching, async workers, and durable storage.',
      kind: 'architecture',
      mermaid: `flowchart LR
  U["Users (Web / Mobile)"] --> CDN["CDN Edge Cache"]
  U --> LB["Load Balancer"]
  LB --> API1["App Server 1"]
  LB --> API2["App Server 2"]
  API1 --> R[("Redis Cache")]
  API2 --> R
  API1 --> DB[("Primary DB")]
  API2 --> DB
  DB --> REP[("Read Replica")]
  API1 --> Q[["Message Queue"]]
  Q --> W["Async Workers"]`,
    },
  ],
  advantages: [
    { point: 'Predictable Scalability', detail: 'Separating tiers lets you scale compute, cache, and storage independently where pressure actually occurs.' },
    { point: 'Clear Failure Boundaries', detail: 'Stateless fleets and isolated queues stop one slow dependency from knocking down unrelated endpoints.' },
    { point: 'Shared Engineering Vocabulary', detail: 'Teams debate diagrams and metrics objectively instead of arguing vaguely about "best practices."' },
  ],
  limitations: [
    { point: 'Added Operational Overhead', detail: 'More moving parts mean more deployments, monitoring dashboards, alerts, and network debugging.' },
    { point: 'No Universal Blueprint', detail: 'Copying a hyperscale company’s architecture for a 5,000-user app wastes time and money.' },
  ],
  whenToUse: [
    'Before starting a new service that expects steady user growth or strict uptime targets.',
    'When diagnosing recurring latency spikes, database deadlocks, or outage cascades in an existing monolith.',
    'During technical RFC reviews and System Design interviews to align on scope and trade-offs.',
  ],
  interviewQuestions: [
    {
      id: 'm1c1-iq-1',
      question: 'Why shouldn’t you immediately design every new product as 20 microservices with sharded NoSQL?',
      difficulty: 'Beginner',
      answer: 'Distributed systems add network latency, partial failure modes, distributed transaction complexity, and higher cloud/DevOps costs. Start with the simplest architecture that satisfies your current requirements and clear scale horizon, keeping clean module boundaries so you can split components only when real bottlenecks justify it.',
      followUp: 'How would you structure a monolith so it is easy to split later?',
    },
    {
      id: 'm1c1-iq-2',
      question: 'What is the difference between a stateful and stateless application server?',
      difficulty: 'Beginner',
      answer: 'A stateful server keeps client session data (like login sessions or active cart state) in local memory or disk, forcing future requests from that user to hit the same machine. A stateless server stores session data externally (e.g., Redis or signed tokens), allowing any server behind a load balancer to handle any request and enabling effortless autoscaling.',
    },
    {
      id: 'm1c1-iq-3',
      question: 'Name three single points of failure you often see in a beginner architecture diagram.',
      difficulty: 'Beginner',
      answer: 'Common SPOFs include: (1) a single load balancer instance with no active/passive pair, (2) one primary database with no standby replica or failover automation, and (3) a single application server or availability zone holding all running instances.',
    },
  ],
  summary: [
    'System design turns product goals into concrete components, data flows, and operational guarantees.',
    'Most scalable systems combine a small set of primitives: CDN, load balancer, stateless servers, cache, queue, and database.',
    'Architectures should evolve incrementally in response to real bottlenecks—not speculative hype.',
    'Every engineering win carries a trade-off; strong designers explain both the benefit and the cost.',
  ],
  relatedChapters: [
    { moduleId: 'foundations-of-system-design', chapterId: 'functional-and-non-functional-requirements', label: 'Functional & Non-Functional Requirements' },
    { moduleId: 'foundations-of-system-design', chapterId: 'scalability-vertical-vs-horizontal', label: 'Scalability: Vertical vs Horizontal' },
    { moduleId: 'networking-and-internet-fundamentals', chapterId: 'client-server-architecture', label: 'Client-Server Architecture' },
  ],
  companionNotes: {
    architectureNotes: [
      'Always identify which tier holds state (databases, caches, queues) versus which tier is stateless (API servers).',
      'Draw read paths and write paths separately when they scale differently.',
    ],
    practicalTips: [
      'Ask "What breaks first if traffic grows 10x tomorrow?" to pinpoint hidden bottlenecks fast.',
      'Separate static media serving (CDN/Object Storage) from dynamic API traffic early.',
    ],
    interviewPoints: [
      'Open every interview by clarifying scope before naming specific databases or cloud services.',
      'Whenever you add a cache, queue, or replica, immediately state one new failure mode it introduces.',
    ],
  },
};
