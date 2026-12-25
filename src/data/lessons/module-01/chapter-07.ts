import type { Lesson } from '../types';

export const module01Chapter07: Lesson = {
  id: 'lesson-m1-c7',
  moduleId: 'foundations-of-system-design',
  chapterId: 'back-of-the-envelope-calculations',
  title: 'Back-of-the-Envelope Calculations',
  introduction:
    'Back-of-the-envelope math is the art of checking architectural feasibility in 30 seconds using powers of two, physical latency constants, and clean rounding. Senior engineers rely on it instinctively to reject impossible ideas before writing a single line of code.',
  difficulty: 'Beginner',
  estimatedDurationMinutes: 22,
  learningObjectives: [
    { id: 'm1c7-o1', text: 'Memorize powers-of-two byte units (KB through PB) and key time constants.' },
    { id: 'm1c7-o2', text: 'Recall order-of-magnitude latencies for CPU, RAM, SSD, HDD, and global networks.' },
    { id: 'm1c7-o3', text: 'Apply rounding shortcuts to compute throughput and storage accurately without a calculator.' },
  ],
  sections: [
    {
      id: 'powers-of-two',
      title: '1. Essential Powers of Two & Data Sizes',
      summary: 'Your mental reference chart for storage and memory sizing.',
      blocks: [
        {
          type: 'table',
          table: {
            caption: 'Byte Scale Reference',
            headers: ['Power', 'Exact Value', 'Approximate', 'Unit'],
            rows: [
              ['2¹⁰', '1,024', '~1 Thousand', '1 KB'],
              ['2²⁰', '1,048,576', '~1 Million', '1 MB'],
              ['2³⁰', '1,073,741,824', '~1 Billion', '1 GB'],
              ['2⁴⁰', '1.09 × 10¹²', '~1 Trillion', '1 TB'],
              ['2⁵⁰', '1.12 × 10¹⁵', '~1 Quadrillion', '1 PB'],
            ],
          },
        },
        {
          type: 'list',
          items: [
            '1 ASCII character = 1 byte · 1 UUID = 16 bytes (36 chars as string).',
            '1 standard 64-bit integer / timestamp = 8 bytes.',
            '1 short tweet / JSON event ≈ 300–1,000 bytes (~1 KB).',
            '1 compressed photo ≈ 200 KB – 2 MB · 1 minute of 1080p video ≈ 50–100 MB.',
          ],
        },
      ],
    },
    {
      id: 'latency-numbers-every-engineer-knows',
      title: '2. Latency Numbers Every Engineer Should Know',
      summary: 'Orders of magnitude matter far more than exact decimals.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Comparing memory, disk, and cross-ocean networks on one scale explains *why* CDNs, caches, and batching exist in the first place. Reading a packet across the Atlantic takes over 1,000,000× longer than reading a byte from L1 cache!',
        },
        {
          type: 'table',
          table: {
            caption: 'Approximate Hardware & Network Latencies',
            headers: ['Operation', 'Typical Latency', 'Human-Scale Analogy (if 1 ns = 1 s)'],
            rows: [
              ['L1 cache reference', '~1 ns', '1 second'],
              ['Main memory (RAM) read', '~100 ns', '1.5 minutes'],
              ['Redis / Memcache round trip (same AZ)', '~0.5–1 ms', '~6–11 days'],
              ['SSD random read (4 KB)', '~100 µs', '~1 day'],
              ['HDD seek + read', '~10 ms', '~4 months'],
              ['Intra-region network RTT', '~0.5–2 ms', '~1–2 weeks'],
              ['Cross-continent RTT (US ↔ EU/Asia)', '~80–150 ms', '~3–5 years'],
            ],
          },
        },
      ],
      diagramIds: ['m1c7-latency-scale'],
    },
    {
      id: 'mental-math-shortcuts',
      title: '3. High-Speed Mental Math Shortcuts',
      summary: 'Clean ratios that keep whiteboard math effortless.',
      blocks: [
        {
          type: 'ordered-list',
          items: [
            '1M requests/day ≈ 12 requests/sec (10⁶ ÷ 86,400).',
            '100M requests/day ≈ 1,200 requests/sec.',
            '1B requests/day ≈ 12,000 requests/sec.',
            '1 month ≈ 2.5 million seconds (30 × 86,400 ≈ 2.59M).',
            '1 year ≈ 31.5 million seconds (round to 3 × 10⁷).',
            '1 byte/sec × 1 year ≈ 30 MB/year; 1 KB/sec × 1 year ≈ 30 GB/year.',
          ],
        },
      ],
      codeExampleIds: ['m1c7-cheatsheet'],
    },
  ],
  keyConcepts: [
    {
      id: 'order-of-magnitude',
      term: 'Order-of-Magnitude Thinking',
      shortDefinition: 'Being accurate within a factor of 2×–5× rather than chasing decimals.',
      explanation: 'Knowing a workload needs 10 TB instead of 10 GB changes your architecture; arguing 10.2 TB vs 10.7 TB does not.',
      category: 'Principle',
      sectionId: 'latency-numbers-every-engineer-knows',
    },
    {
      id: 'speed-of-light-floor',
      term: 'Network RTT Floor',
      shortDefinition: 'Physical distance sets a hard lower bound on cross-region latency.',
      explanation: 'Even fiber optics cannot beat ~200,000 km/s in glass; synchronous cross-continental writes always cost tens of milliseconds.',
      category: 'Metric',
      sectionId: 'latency-numbers-every-engineer-knows',
    },
  ],
  practicalExamples: [
    {
      id: 'm1c7-ex-1',
      title: 'Catching an Impossible Cross-Region Promise',
      companyOrScenario: 'Global Collaborative Doc Editor',
      context: 'A product manager asks for 10 ms global write consistency across New York, London, and Tokyo simultaneously.',
      solution: 'Using cross-continent RTT (~100–180 ms), a single synchronous consensus round trip physically cannot finish in 10 ms. Propose local region writes with async CRDT/OT convergence or regional leader pinning.',
      takeaway: 'Five seconds of latency math saves months of impossible engineering.',
    },
  ],
  codeExamples: [
    {
      id: 'm1c7-cheatsheet',
      title: 'Mental Shortcut Constants (Copyable Reference)',
      language: 'pseudocode',
      filename: 'envelope-constants.txt',
      description: 'Handy rounded rules to memorize before interviews.',
      code: `TIME
  1 day   = 86,400 s   ≈ 10^5 s
  1 month = 2.59M s    ≈ 2.5 × 10^6 s
  1 year  = 31.5M s    ≈ 3 × 10^7 s

TRAFFIC
  1M   / day ≈     12 RPS
  10M  / day ≈    120 RPS
  100M / day ≈  1,200 RPS
  1B   / day ≈ 12,000 RPS

BANDWIDTH (remember 1 byte = 8 bits!)
  1 Gbps link ≈ 125 MB/s raw payload ceiling`,
    },
  ],
  diagrams: [
    {
      id: 'm1c7-latency-scale',
      title: 'Log-Scale Cost of Moving Data',
      caption: 'Each step down the hierarchy widens latency by one to three orders of magnitude.',
      kind: 'comparison',
      mermaid: `flowchart LR
  L1["CPU L1 (~1 ns)"] --> RAM["RAM (~100 ns)"]
  RAM --> SSD["NVMe SSD (~100 µs)"]
  SSD --> AZ["Redis / Same-AZ (~1 ms)"]
  AZ --> HDD["HDD Seek (~10 ms)"]
  HDD --> WAN["Cross-Region RTT (~100 ms)"]`,
    },
  ],
  advantages: [
    { point: 'Instant Sanity Checks', detail: 'Spot unrealistic latency, bandwidth, or disk assumptions immediately.' },
    { point: 'Stronger Communication', detail: 'Backing trade-offs with quick numbers inspires confidence in RFCs and interviews.' },
  ],
  limitations: [
    { point: 'Bits vs Bytes Traps', detail: 'Confusing Mbps with MB/s causes an 8× error—always state units aloud.' },
    { point: 'Hidden Overheads', detail: 'JSON wrappers, TLS headers, indexes, and replicas can easily double or triple raw record size.' },
  ],
  whenToUse: [
    'Whenever evaluating multi-region sync, large binary transfers, or high-frequency ingestion.',
  ],
  interviewQuestions: [
    {
      id: 'm1c7-iq-1',
      question: 'Roughly how much storage does 10 million 1 KB records per day consume over 3 years?',
      difficulty: 'Beginner',
      answer: '10M × 1 KB = 10 GB/day. Over 1 year ≈ 3.65 TB. Over 3 years ≈ 11 TB raw (~33 TB with 3× replication).',
    },
    {
      id: 'm1c7-iq-2',
      question: 'Why does a 1 Gbps network interface cap out around ~125 MB/s instead of 1,000 MB/s?',
      difficulty: 'Beginner',
      answer: 'Network speeds are measured in bits per second (Gbps), while file and payload sizes are measured in bytes (8 bits = 1 byte). Factoring in TCP/TLS/HTTP framing overhead, practical throughput is usually closer to 100–115 MB/s.',
    },
  ],
  summary: [
    'Think in powers of two (KB → MB → GB → TB → PB) and orders of magnitude.',
    'Memorize 1M/day ≈ 12 RPS, 1 day ≈ 86,400 s, 1 byte = 8 bits.',
    'Compare RAM (~100 ns), SSD (~100 µs), same-AZ Redis (~1 ms), HDD (~10 ms), and cross-region RTT (~100 ms).',
  ],
  relatedChapters: [
    { moduleId: 'foundations-of-system-design', chapterId: 'capacity-estimation', label: 'Capacity Estimation' },
    { moduleId: 'networking-and-internet-fundamentals', chapterId: 'http-and-https', label: 'HTTP and HTTPS' },
  ],
  companionNotes: {
    architectureNotes: [
      'Always keep network bits-vs-bytes units explicit on every diagram arrow.',
    ],
    practicalTips: [
      'Write clean scientific notation (e.g., 10⁷ × 10³ = 10¹⁰ B = 10 GB) to avoid dropping zeros under pressure.',
    ],
    interviewPoints: [
      'Show your rounding aloud—interviewers care about your reasoning, never your mental arithmetic perfection.',
    ],
    formulas: [
      { label: 'RPS Shortcut', expression: '1M / day ≈ 12 RPS', explanation: 'Scales linearly for 10M, 100M, 1B.' },
      { label: 'Byte Ceiling', expression: '1 Gbps ≈ 125 MB/s', explanation: 'Divide Mbps/Gbps by 8.' },
    ],
  },
};
