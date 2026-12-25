import type { Lesson } from '../types';

export const module01Chapter06: Lesson = {
  id: 'lesson-m1-c6',
  moduleId: 'foundations-of-system-design',
  chapterId: 'capacity-estimation',
  title: 'Capacity Estimation',
  introduction:
    'Capacity estimation translates product assumptions into realistic traffic (QPS), storage, cache RAM, and bandwidth budgets. It keeps your architecture grounded—showing immediately whether a single PostgreSQL instance suffices or whether you need distributed sharding and a CDN.',
  difficulty: 'Beginner',
  estimatedDurationMinutes: 25,
  learningObjectives: [
    { id: 'm1c6-o1', text: 'Convert DAU and usage patterns into average and peak queries per second (QPS).' },
    { id: 'm1c6-o2', text: 'Project multi-year database and object-storage footprints accurately.' },
    { id: 'm1c6-o3', text: 'Size cache memory using the Pareto 80/20 hot-data rule.' },
    { id: 'm1c6-o4', text: 'Compute ingress and egress network bandwidth requirements.' },
  ],
  sections: [
    {
      id: 'estimation-workflow',
      title: '1. The 5-Step Capacity Estimation Workflow',
      summary: 'A clean repeatable sequence that works for almost any system.',
      blocks: [
        {
          type: 'ordered-list',
          items: [
            'Traffic (QPS / TPS): Translate DAU × actions/day ÷ 86,400 into average QPS, then multiply by 2×–5× for peak surges.',
            'Read vs. Write Split: Separate write QPS from read QPS using the read-to-write ratio.',
            'Storage Growth: Multiply daily new items × average byte size × 365 × retention years (+ replication factor!).',
            'Cache Memory (80/20 Rule): Estimate RAM needed to hold the hottest 20% of daily reads.',
            'Network Bandwidth: Multiply QPS × average payload size (bytes/s → MB/s or Gbps).',
          ],
        },
      ],
      diagramIds: ['m1c6-workflow'],
    },
    {
      id: 'worked-example-url-shortener',
      title: '2. Worked Example: URL Shortener at Scale',
      summary: 'Step-by-step sizing you can reuse in real RFCs and interviews.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Assumptions: 100M new shortened URLs per month, 100:1 read-to-write ratio, 5-year retention, 500 bytes average per URL metadata record.',
        },
        {
          type: 'table',
          table: {
            caption: 'URL Shortener Capacity Summary (Rounded)',
            headers: ['Resource', 'Formula / Assumption', 'Result'],
            rows: [
              ['Write QPS (avg)', '100M / (30 × 86,400) ≈ 100M / 2.5M', '~40 writes/sec'],
              ['Write QPS (peak 3×)', '40 × 3', '~120 writes/sec'],
              ['Read QPS (avg)', '40 × 100 (100:1 ratio)', '~4,000 reads/sec'],
              ['Read QPS (peak 3×)', '4,000 × 3', '~12,000 reads/sec'],
              ['5-Year Storage', '100M × 60 months × 500 B', '~3 TB raw (9 TB w/ 3× replica)'],
              ['Daily Cache (20%)', '0.2 × (10B/30) reads × 500 B (unique subset)', '~15–35 GB RAM'],
            ],
          },
        },
        {
          type: 'callout',
          tone: 'tip',
          title: 'What Do These Numbers Tell Us?',
          text: '40 avg writes/sec and 3 TB over 5 years easily fit on a single modern PostgreSQL primary with replicas! Meanwhile, 12K peak reads/sec is effortlessly served by one small Redis cluster holding hot keys.',
        },
      ],
      codeExampleIds: ['m1c6-calc-script'],
    },
  ],
  keyConcepts: [
    {
      id: 'seconds-per-day',
      term: '86,400 ≈ 10⁵ Seconds/Day',
      shortDefinition: 'Standard rounding shortcut converting daily events into QPS.',
      explanation: 'Using 100,000 seconds/day makes mental division trivial and keeps estimates slightly conservative (~15% margin).',
      category: 'Formula',
      sectionId: 'estimation-workflow',
    },
    {
      id: 'pareto-80-20',
      term: '80/20 Cache Rule',
      shortDefinition: 'Roughly 20% of unique records typically generate 80% of read traffic.',
      explanation: 'You rarely need to cache the entire database in RAM—only the hot working set.',
      category: 'Principle',
      sectionId: 'estimation-workflow',
    },
    {
      id: 'peak-factor',
      term: 'Peak-to-Average Factor',
      shortDefinition: 'Multiplier (typically 2×–5×) converting average QPS to peak burst load.',
      explanation: 'Real user traffic clusters around daytime peaks, promotions, and product launches.',
      category: 'Metric',
      sectionId: 'estimation-workflow',
    },
  ],
  practicalExamples: [
    {
      id: 'm1c6-ex-1',
      title: 'Spotting When Object Storage Beats Databases',
      companyOrScenario: 'Photo-Sharing App (10M daily uploads × 2 MB)',
      context: '10M × 2 MB = 20 TB/day ≈ 7.3 PB/year of raw images.',
      solution: 'Storing raw images inside SQL would explode costs and kill backup times. Route binaries directly to S3/GCS object storage behind a CDN while keeping only ~1 KB metadata rows in the database (~3.6 TB/year).',
      takeaway: 'Quick math immediately exposes the right storage architecture.',
    },
  ],
  codeExamples: [
    {
      id: 'm1c6-calc-script',
      title: 'Repeatable Capacity Sizing Script',
      language: 'typescript',
      filename: 'capacity-estimator.ts',
      description: 'Sanity-check assumptions in seconds when drafting technical specs.',
      code: `interface EstimateInput {
  dailyActiveUsers: number;
  writesPerUserPerDay: number;
  readToWriteRatio: number;
  recordSizeBytes: number;
  retentionYears: number;
  peakMultiplier?: number;
}

export function estimateCapacity(input: EstimateInput) {
  const SECONDS_PER_DAY = 86_400;
  const peak = input.peakMultiplier ?? 3;

  const dailyWrites = input.dailyActiveUsers * input.writesPerUserPerDay;
  const avgWriteQps = dailyWrites / SECONDS_PER_DAY;
  const avgReadQps = avgWriteQps * input.readToWriteRatio;

  const totalBytes = dailyWrites * input.recordSizeBytes * 365 * input.retentionYears;
  const totalTB = totalBytes / 1e12;

  return {
    avgWriteQps: Math.round(avgWriteQps),
    peakWriteQps: Math.round(avgWriteQps * peak),
    avgReadQps: Math.round(avgReadQps),
    peakReadQps: Math.round(avgReadQps * peak),
    storageTB: Number(totalTB.toFixed(2)),
    cache20PercentGB: Number(((dailyWrites * input.recordSizeBytes * 0.2) / 1e9).toFixed(2)),
  };
}`,
    },
  ],
  diagrams: [
    {
      id: 'm1c6-workflow',
      title: 'Capacity Estimation Flow',
      caption: 'Convert product assumptions methodically into infrastructure sizing decisions.',
      kind: 'data-flow',
      mermaid: `flowchart LR
  A["DAU & Actions"] --> B["Avg & Peak QPS"]
  B --> C["Read / Write Split"]
  C --> D["Storage (Multi-Year)"]
  C --> E["Cache RAM (80/20)"]
  C --> F["Bandwidth (MB/s)"]
  D --> G["DB Choice & Sharding"]
  E --> G
  F --> G`,
    },
  ],
  advantages: [
    { point: 'Exposes Real Bottlenecks Early', detail: 'Instantly reveals whether storage, write IOPS, RAM, or egress dominates.' },
    { point: 'Prevents Ridiculous Over-Sizing', detail: 'Avoids designing 50 shards for a workload that fits comfortably on one replica pair.' },
  ],
  limitations: [
    { point: 'Estimates Are Approximate', detail: 'Treat results as order-of-magnitude guides (within 2×–5×), not billing forecasts.' },
    { point: 'Ignores Sudden Viral Skew', detail: 'Hot keys and celebrity accounts can overload one shard even when total QPS looks tame.' },
  ],
  whenToUse: [
    'Spend 2–4 crisp minutes estimating right after clarifying requirements—only compute numbers that inform your design!',
    'During cloud budget reviews and pre-launch load-test planning.',
  ],
  interviewQuestions: [
    {
      id: 'm1c6-iq-1',
      question: 'An interviewer asks you to design a service with 1M writes/day. Should you shard the database?',
      difficulty: 'Beginner',
      answer: '1M writes / 86,400 s ≈ 12 writes/sec average (~36–60 peak). A single well-indexed PostgreSQL or MySQL instance handles thousands of writes/sec effortlessly. Sharding would add huge complexity with zero benefit unless row size or multi-year retention exceeded single-node disk.',
    },
  ],
  summary: [
    'Always estimate traffic (avg & peak QPS), read/write split, multi-year storage, 20% cache RAM, and bandwidth.',
    'Factor in replication (typically 3×) and index/metadata overhead on storage numbers.',
    'Use the final numbers to justify architectural choices—never leave estimates unused on the board.',
  ],
  relatedChapters: [
    { moduleId: 'foundations-of-system-design', chapterId: 'back-of-the-envelope-calculations', label: 'Back-of-the-Envelope Calculations' },
    { moduleId: 'foundations-of-system-design', chapterId: 'functional-and-non-functional-requirements', label: 'Functional & Non-Functional Requirements' },
  ],
  companionNotes: {
    architectureNotes: [
      '100K seconds/day is the single fastest mental math shortcut in system design.',
    ],
    practicalTips: [
      'Always round aggressively to clean numbers (e.g., 2.5M seconds/month, 1M writes/day ≈ 12 WPS).',
    ],
    interviewPoints: [
      'Keep estimation tight (3–4 minutes max), then immediately tie the numbers to your database/cache decisions.',
    ],
    formulas: [
      { label: 'Avg QPS', expression: 'Daily Requests ÷ 86,400', explanation: 'Roughly Daily Requests ÷ 10⁵.' },
      { label: 'Peak QPS', expression: 'Avg QPS × 3 (typical)', explanation: 'Use 2×–5× depending on spikiness.' },
      { label: 'Replicated Storage', expression: 'Raw Size × 3', explanation: 'Accounts for primary + 2 replicas.' },
    ],
  },
};
