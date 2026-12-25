import type { Lesson } from '../types';

export const module01Chapter05: Lesson = {
  id: 'lesson-m1-c5',
  moduleId: 'foundations-of-system-design',
  chapterId: 'latency-vs-throughput',
  title: 'Latency vs Throughput',
  introduction:
    'Users feel latency; servers feel throughput. Understanding the difference—and why chasing raw throughput often spikes tail latency (p99)—is essential for building software that feels instant even under heavy load.',
  difficulty: 'Beginner',
  estimatedDurationMinutes: 20,
  learningObjectives: [
    { id: 'm1c5-o1', text: 'Define latency, response time, and throughput accurately with clear units.' },
    { id: 'm1c5-o2', text: 'Explain why percentile metrics (p50, p95, p99) beat averages in production systems.' },
    { id: 'm1c5-o3', text: 'Break down end-to-end request latency across DNS, TLS, compute, cache, and database hops.' },
    { id: 'm1c5-o4', text: 'Apply batching, parallelism, and caching while recognizing Little’s Law and saturation curves.' },
  ],
  sections: [
    {
      id: 'latency-throughput-defined',
      title: '1. Latency vs. Throughput',
      summary: 'Speed of a single trip versus volume completed per second.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Think of a highway. Latency is how long one car takes to drive from Point A to Point B (milliseconds). Throughput is how many cars cross the finish line per second (requests/sec, MB/sec, TPS). Widening a 2-lane highway to 8 lanes dramatically increases throughput—even though a single car’s travel time stays the same.',
        },
        {
          type: 'table',
          table: {
            caption: 'Comparing Latency and Throughput',
            headers: ['Metric', 'Latency', 'Throughput'],
            rows: [
              ['Measures', 'Time for a single request to finish', 'Requests or bytes completed per unit time'],
              ['Units', 'ms, µs, seconds', 'RPS, QPS, TPS, MB/s'],
              ['User Impact', 'Perceived snappiness of each click', 'System capacity during peak surges'],
              ['Primary Levers', 'Caching, CDN, indexing, parallel fan-out', 'Horizontal replicas, batching, async queues'],
              ['Goal', 'Minimize (especially p95 / p99)', 'Maximize safely without saturating queues'],
            ],
          },
        },
      ],
    },
    {
      id: 'why-averages-lie',
      title: '2. Why Averages Lie — Use Percentiles (p50, p95, p99)',
      summary: 'At scale, even a 1% slow tail harms almost every page load.',
      blocks: [
        {
          type: 'paragraph',
          text: 'If 99 requests finish in 10 ms and 1 request stalls for 5,000 ms, the average is ~60 ms—which looks deceptively healthy. Yet if a homepage triggers 20 parallel microservice calls, the odds that at least one call hits a 1% slow tail is: 1 − (0.99)²⁰ ≈ 18%. Nearly 1 in 5 page loads feels sluggish!',
        },
        {
          type: 'list',
          items: [
            'p50 (median): Half of all requests finish faster than this value. Represents the typical experience.',
            'p95: 95% of requests finish faster; highlights slower queries affecting heavy users.',
            'p99 (tail latency): Only 1% are slower. Usually caused by GC pauses, cache misses, lock contention, or noisy neighbors.',
          ],
        },
      ],
    },
    {
      id: 'latency-breakdown-diagram',
      title: '3. Request Latency Breakdown & Little’s Law',
      summary: 'See where milliseconds actually go inside a single web request.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Before optimizing random application code, trace the entire round-trip path. Often network handshakes (DNS + TCP + TLS) and serial database queries dwarf business logic execution by 50×.',
        },
        {
          type: 'formula',
          formula: 'L = λ × W',
          formulaNote: 'Little’s Law: average requests in-flight (L) = arrival rate (λ, RPS) × average latency (W, seconds). Example: 500 RPS × 0.2s latency = 100 concurrent in-flight requests.',
        },
      ],
      diagramIds: ['m1c5-latency-seq'],
      codeExampleIds: ['m1c5-parallel'],
    },
  ],
  keyConcepts: [
    {
      id: 'tail-latency',
      term: 'Tail Latency (p99)',
      shortDefinition: 'The slowest 1% of response times observed by real users.',
      explanation: 'Microservice fan-out amplifies tail latency because the overall page must wait for the slowest parallel sub-request.',
      category: 'Metric',
      sectionId: 'why-averages-lie',
    },
    {
      id: 'littles-law',
      term: 'Little’s Law',
      shortDefinition: 'L = λ × W linking concurrency, arrival rate, and latency.',
      explanation: 'If downstream latency suddenly doubles during a DB slowdown, concurrent in-flight requests immediately double—exhausting thread/connection pools.',
      category: 'Formula',
      sectionId: 'latency-breakdown-diagram',
    },
    {
      id: 'head-of-line-blocking',
      term: 'Saturation & Queuing',
      shortDefinition: 'Sharp exponential latency spike as utilization approaches 100%.',
      explanation: 'Running servers at 95% utilization leaves zero cushion for micro-bursts; target 60–75% headroom for latency-sensitive services.',
      category: 'Principle',
      sectionId: 'latency-throughput-defined',
    },
  ],
  practicalExamples: [
    {
      id: 'm1c5-ex-1',
      title: 'Batching Analytics Events',
      companyOrScenario: 'Mobile Telemetry Pipeline',
      context: 'Sending 1 HTTP event per user tap wastes battery and caps ingestion throughput.',
      solution: 'Buffer events client-side and flush batches of 50 every 5 seconds. Per-event latency rises slightly (acceptable for analytics), while server RPS drops 50×.',
      takeaway: 'Deliberately trading latency for throughput works great on non-blocking background pipelines.',
    },
  ],
  codeExamples: [
    {
      id: 'm1c5-parallel',
      title: 'Cutting Latency by Eliminating Serial I/O',
      language: 'typescript',
      filename: 'parallel-fetch.ts',
      description: 'Running independent downstream calls in parallel cuts latency from the SUM to the MAX.',
      code: `// ❌ Serial: total ≈ 40ms + 55ms + 30ms = 125ms
async function loadDashboardSerial(userId: string) {
  const profile = await fetchProfile(userId);   // 40ms
  const orders = await fetchOrders(userId);     // 55ms
  const badges = await fetchBadges(userId);     // 30ms
  return { profile, orders, badges };
}

// ✅ Parallel: total ≈ max(40, 55, 30) = 55ms
async function loadDashboardParallel(userId: string) {
  const [profile, orders, badges] = await Promise.all([
    fetchProfile(userId),
    fetchOrders(userId),
    fetchBadges(userId),
  ]);
  return { profile, orders, badges };
}`,
    },
  ],
  diagrams: [
    {
      id: 'm1c5-latency-seq',
      title: 'Typical Web Request Latency Breakdown',
      caption: 'Notice how sequential DB calls and network round trips dominate total user-perceived response time.',
      kind: 'sequence',
      mermaid: `sequenceDiagram
  autonumber
  participant C as Client
  participant E as CDN / LB
  participant A as App Server
  participant R as Redis Cache
  participant D as Primary DB
  C->>E: HTTPS Request (15 ms)
  E->>A: Forward (2 ms)
  A->>R: GET user:feed (1 ms)
  R-->>A: Cache Miss
  A->>D: SELECT feed rows (18 ms)
  D-->>A: Result Set
  A->>R: SETEX user:feed (1 ms)
  A-->>E: JSON Response (2 ms)
  E-->>C: Render Payload (15 ms)`,
    },
  ],
  advantages: [
    { point: 'Clear Performance Budgets', detail: 'Separate latency SLOs from throughput targets keep optimization honest.' },
    { point: 'Accurate Capacity Sizing', detail: 'Little’s Law predicts exact worker/thread pool demand during slowdowns.' },
  ],
  limitations: [
    { point: 'Latency vs. Throughput Tension', detail: 'Large batch sizes boost throughput while hurting individual request latency.' },
    { point: 'Tail Amplification', detail: 'Deep synchronous fan-out trees magnify even rare 1% hiccups.' },
  ],
  whenToUse: [
    'Use strict p95/p99 latency targets for interactive user flows (checkout, search autocomplete, chat).',
    'Optimize throughput with batching and queues for ETL pipelines, log ingestion, and bulk email sends.',
  ],
  interviewQuestions: [
    {
      id: 'm1c5-iq-1',
      question: 'A service runs comfortably at 500 RPS with 100 ms latency. If DB latency rises to 400 ms, what happens to in-flight requests?',
      difficulty: 'Intermediate',
      answer: 'By Little’s Law (L = λ × W), concurrent in-flight requests jump from 500 × 0.1 = 50 to 500 × 0.4 = 200—a 4× surge. Without timeouts and pool caps, threads exhaust rapidly and the whole service collapses.',
    },
    {
      id: 'm1c5-iq-2',
      question: 'Why does p99 latency matter more than mean latency?',
      difficulty: 'Beginner',
      answer: 'Mean latency masks rare but severe stalls. In high-fan-out systems where one page triggers dozens of internal RPCs, almost every real user hits at least one slow p99 dependency call.',
    },
  ],
  summary: [
    'Latency is duration per operation; throughput is operations completed per second.',
    'Always track p50, p95, and p99 instead of misleading averages.',
    'Use Little’s Law (L = λ × W) to connect traffic rate, latency, and concurrency pools.',
    'Parallelize independent I/O, cache hot paths, and batch non-critical background writes.',
  ],
  relatedChapters: [
    { moduleId: 'foundations-of-system-design', chapterId: 'capacity-estimation', label: 'Capacity Estimation' },
    { moduleId: 'caching-and-performance-optimization', chapterId: 'introduction-to-caching', label: 'Introduction to Caching' },
    { moduleId: 'system-reliability-and-observability', chapterId: 'logs-metrics-and-traces', label: 'Logs, Metrics, and Traces' },
  ],
  companionNotes: {
    architectureNotes: [
      'Target max 65–75% average CPU/memory utilization so micro-bursts do not push queues exponential.',
    ],
    practicalTips: [
      'Keep HTTP keep-alive and DB connection pools warm to eliminate repeated handshake latency.',
    ],
    interviewPoints: [
      'Explain *which* user action justifies low latency vs. *which* background job justifies high throughput.',
    ],
    formulas: [
      { label: 'Little’s Law', expression: 'L = λ × W', explanation: 'In-flight concurrency = arrival rate × average duration.' },
      { label: 'Fan-out Tail Risk', expression: '1 − (p)ⁿ', explanation: 'Probability at least 1 of n parallel calls hits the slow tail.' },
    ],
  },
};
