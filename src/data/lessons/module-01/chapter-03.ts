import type { Lesson } from '../types';

export const module01Chapter03: Lesson = {
  id: 'lesson-m1-c3',
  moduleId: 'foundations-of-system-design',
  chapterId: 'scalability-vertical-vs-horizontal',
  title: 'Scalability: Vertical vs Horizontal',
  introduction:
    'Scalability is a system’s ability to handle growing traffic, data volume, or concurrent users smoothly by adding resources without redesigning core logic from scratch. Choosing between scaling up (vertical) and scaling out (horizontal) shapes your cost curve, fault tolerance, and engineering complexity.',
  difficulty: 'Beginner',
  estimatedDurationMinutes: 20,
  learningObjectives: [
    { id: 'm1c3-o1', text: 'Compare vertical (scale-up) and horizontal (scale-out) architectures across hardware limits, cost, and resilience.' },
    { id: 'm1c3-o2', text: 'Explain why stateless application layers scale horizontally far more easily than stateful databases.' },
    { id: 'm1c3-o3', text: 'Identify hidden horizontal bottlenecks such as sticky sessions, shared locks, and single primary databases.' },
    { id: 'm1c3-o4', text: 'Combine vertical and horizontal scaling pragmatically in real-world systems.' },
  ],
  sections: [
    {
      id: 'vertical-vs-horizontal-overview',
      title: '1. Scale Up vs. Scale Out',
      summary: 'One bigger machine versus a fleet of smaller cooperating machines.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Vertical scaling (scaling up) means upgrading an existing server with more CPU cores, RAM, faster NVMe SSDs, or higher-bandwidth network cards. It is remarkably simple—your application code stays unchanged, there is no inter-node network latency, and transactions stay local.',
        },
        {
          type: 'paragraph',
          text: 'Horizontal scaling (scaling out) means adding more commodity servers to a pool and distributing traffic across them with a load balancer or partitioning layer. It removes hard single-machine ceilings and eliminates single points of failure—at the cost of coordination overhead.',
        },
        {
          type: 'table',
          table: {
            caption: 'Vertical Scaling vs. Horizontal Scaling',
            headers: ['Factor', 'Vertical Scaling (Scale Up)', 'Horizontal Scaling (Scale Out)'],
            rows: [
              ['Core Idea', 'Bigger CPU, RAM, disk on one machine', 'More machines sharing the workload'],
              ['Hard Ceiling', 'Yes — largest available server hardware', 'Virtually unlimited (add more nodes)'],
              ['Fault Tolerance', 'Low — single machine is a SPOF', 'High — healthy nodes absorb failed nodes'],
              ['Code Complexity', 'Minimal — no distributed state', 'Higher — load balancing, statelessness, sharding'],
              ['Cost Curve', 'Non-linear (huge servers get very expensive)', 'Nearly linear with commodity instances'],
              ['Downtime to Scale', 'Often requires reboot / migration window', 'Zero downtime (rolling autoscaling)'],
              ['Best Fit', 'Early-stage DBs, single-node caches, analytics', 'Stateless APIs, web tiers, sharded storage'],
            ],
          },
        },
      ],
      diagramIds: ['m1c3-scale-compare'],
    },
    {
      id: 'stateless-prerequisite',
      title: '2. Why Statelessness Unlocks Horizontal Scale',
      summary: 'Any request should succeed on any server in the fleet.',
      blocks: [
        {
          type: 'paragraph',
          text: 'If Server A stores a user’s login session in local RAM and the load balancer sends their next request to Server B, the user appears logged out. That forces "sticky sessions," which break even load balancing and drop sessions whenever a server restarts or scales down.',
        },
        {
          type: 'ordered-list',
          items: [
            'Externalize sessions: Keep session tokens in a shared Redis cluster or encode verified claims inside short-lived signed JWTs.',
            'Externalize uploads: Never save user avatars to local disk; stream them directly to object storage (S3 / GCS).',
            'Externalize cron locks: Avoid running duplicate scheduled jobs on every instance; coordinate via a distributed job queue.',
          ],
        },
      ],
      codeExampleIds: ['m1c3-stateless-example'],
    },
    {
      id: 'hybrid-reality',
      title: '3. Real-World Hybrid Scaling',
      summary: 'Production teams combine both approaches at different tiers.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Scaling is rarely a religious choice between vertical and horizontal. Most mature engineering teams scale stateless API servers horizontally from day one while scaling their primary PostgreSQL database vertically until it reaches practical limits (for example, 64–96 vCPUs and hundreds of GBs of RAM).',
        },
        {
          type: 'callout',
          tone: 'tip',
          title: 'Stack Overflow & Shopify Lesson',
          text: 'Surprisingly few companies actually need sharded NoSQL early on. A well-indexed vertically scaled relational primary with Redis caching and read replicas comfortably serves tens of thousands of requests per second.',
        },
      ],
    },
  ],
  keyConcepts: [
    {
      id: 'vertical-scaling',
      term: 'Vertical Scaling (Scale Up)',
      shortDefinition: 'Increasing capacity by upgrading CPU, RAM, or disk on an existing node.',
      explanation: 'Zero code changes and strong local ACID transactions, but hits physical hardware ceilings and steep pricing curves.',
      category: 'Core',
      sectionId: 'vertical-vs-horizontal-overview',
    },
    {
      id: 'horizontal-scaling',
      term: 'Horizontal Scaling (Scale Out)',
      shortDefinition: 'Increasing capacity by adding more machines to share traffic or data.',
      explanation: 'Supports elasticity, rolling upgrades, and fault tolerance, but demands stateless services or partitioned storage.',
      category: 'Core',
      sectionId: 'vertical-vs-horizontal-overview',
    },
    {
      id: 'elasticity',
      term: 'Elasticity',
      shortDefinition: 'Automatically scaling instances up during spikes and back down when quiet.',
      explanation: 'Prevents paying for idle peak-hour servers at 3:00 AM while protecting p99 latency during midday surges.',
      category: 'Metric',
      sectionId: 'hybrid-reality',
    },
    {
      id: 'sticky-session',
      term: 'Sticky Sessions',
      shortDefinition: 'Pinning a specific user to one backend server for subsequent requests.',
      explanation: 'Causes uneven traffic skew and drops user state on server failure; avoid for standard HTTP APIs.',
      category: 'Pattern',
      sectionId: 'stateless-prerequisite',
    },
  ],
  practicalExamples: [
    {
      id: 'm1c3-ex-1',
      title: 'Autoscaling a Ride-Hailing API Fleet',
      companyOrScenario: 'Peak Evening Rush Hour',
      context: 'Traffic jumps 6× between 5:30 PM and 7:30 PM on weekdays, then collapses to 15% overnight.',
      solution: 'Run stateless API pods horizontally behind a load balancer with Kubernetes HPA scaling from 12 to 80 replicas based on request concurrency and CPU headroom.',
      takeaway: 'Horizontal elasticity directly matches variable real-world demand while minimizing cloud spend.',
    },
  ],
  codeExamples: [
    {
      id: 'm1c3-stateless-example',
      title: 'Stateful Anti-Pattern vs. Stateless Design',
      language: 'typescript',
      filename: 'session-handler.ts',
      description: 'Moving mutable session state out of process memory allows any replica to serve any request.',
      code: `// ❌ Anti-pattern: local RAM breaks horizontal scaling
const localSessions = new Map<string, string>();

export function loginStateful(token: string, userId: string) {
  localSessions.set(token, userId); // Lost on restart & invisible to other nodes
}

// ✅ Scalable: external shared store (Redis)
interface SessionStore {
  set(key: string, value: string, ttlSeconds: number): Promise<void>;
  get(key: string): Promise<string | null>;
}

export async function loginStateless(
  store: SessionStore,
  token: string,
  userId: string
) {
  await store.set(\`session:\${token}\`, userId, 60 * 60 * 24);
}`,
    },
  ],
  diagrams: [
    {
      id: 'm1c3-scale-compare',
      title: 'Vertical Scaling vs. Horizontal Scaling',
      caption: 'Scaling up upgrades one server until hardware ceilings hit; scaling out distributes requests across interchangeable instances.',
      kind: 'comparison',
      mermaid: `flowchart TB
  subgraph V["Vertical Scaling (Scale Up)"]
    VC["Clients"] --> VS["Single Larger Server (4 CPU -> 64 CPU)"]
    VS --> VDB[("Single DB")]
  end
  subgraph H["Horizontal Scaling (Scale Out)"]
    HC["Clients"] --> LB["Load Balancer"]
    LB --> A1["App Node 1"]
    LB --> A2["App Node 2"]
    LB --> A3["App Node 3"]
    A1 --> HS[("Shared Cache / DB")]
    A2 --> HS
    A3 --> HS
  end`,
    },
  ],
  advantages: [
    { point: 'No Practical Upper Bound', detail: 'Horizontal fleets scale smoothly from 2 instances to thousands across multiple zones.' },
    { point: 'Built-In Resilience', detail: 'Losing 1 of 10 servers leaves 90% capacity serving users without manual panic.' },
    { point: 'Cost-Efficient Cloud Usage', detail: 'Autoscaling shrinks capacity automatically during low-traffic nights and weekends.' },
  ],
  limitations: [
    { point: 'Coordination Complexity', detail: 'Horizontal data scaling introduces replication lag, shard keys, and cross-shard query pain.' },
    { point: 'Network Overhead', detail: 'Replacing local memory access with Redis or RPC calls adds milliseconds and partial failure states.' },
  ],
  whenToUse: [
    'Scale vertically first for primary relational databases when traffic is predictable and well below hardware ceilings.',
    'Scale horizontally for stateless web/API servers, background workers, and read-heavy replicas.',
    'Shard horizontally only after indexing, query tuning, caching, and vertical sizing are exhausted.',
  ],
  interviewQuestions: [
    {
      id: 'm1c3-iq-1',
      question: 'You scaled your app servers horizontally from 2 to 20, yet latency got worse. What likely happened?',
      difficulty: 'Intermediate',
      answer: 'You likely moved the bottleneck downstream to a shared resource—most commonly the primary database! Twenty app servers opening large connection pools saturate DB CPU, locks, or max_connections, causing queuing and slower response times across the whole system.',
    },
    {
      id: 'm1c3-iq-2',
      question: 'When is vertical scaling actually the smarter engineering decision?',
      difficulty: 'Beginner',
      answer: 'When your workload fits comfortably on a single modern instance (e.g., an internal admin tool or early-stage PostgreSQL database), avoiding distributed complexity accelerates feature shipping, keeps ACID transactions trivial, and often costs less in engineering time.',
    },
  ],
  summary: [
    'Vertical scaling upgrades one machine (simple, bounded, SPOF); horizontal scaling adds machines (elastic, resilient, distributed).',
    'Statelessness is the prerequisite for clean horizontal application scaling.',
    'Most successful production systems pair horizontal compute fleets with carefully sized vertical primaries until true write sharding is required.',
  ],
  relatedChapters: [
    { moduleId: 'load-balancing-and-traffic-management', chapterId: 'introduction-to-load-balancing', label: 'Introduction to Load Balancing' },
    { moduleId: 'databases-and-data-storage', chapterId: 'database-sharding', label: 'Database Sharding' },
    { moduleId: 'cloud-and-infrastructure', chapterId: 'autoscaling', label: 'Autoscaling' },
  ],
  companionNotes: {
    architectureNotes: [
      'Always check whether doubling app instances doubles connection pressure on your database.',
      'Use PgBouncer or RDS Proxy when horizontal stateless pods or serverless functions hit SQL.',
    ],
    practicalTips: [
      'Before sharding a database, try: indexing → query tuning → caching → read replicas → vertical upgrade.',
    ],
    interviewPoints: [
      'Mention statelessness explicitly whenever you draw multiple app servers behind a load balancer.',
    ],
  },
};
