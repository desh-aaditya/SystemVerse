import type { Lesson } from '../types';

export const module01Chapter04: Lesson = {
  id: 'lesson-m1-c4',
  moduleId: 'foundations-of-system-design',
  chapterId: 'availability-reliability-and-fault-tolerance',
  title: 'Availability, Reliability, and Fault Tolerance',
  introduction:
    'These three terms are often tossed around interchangeably, yet each measures a different aspect of keeping software trustworthy in production. Understanding the exact math of "nines," failure composition, and redundancy lets you engineer systems that stay upright when hardware inevitably fails.',
  difficulty: 'Beginner',
  estimatedDurationMinutes: 22,
  learningObjectives: [
    { id: 'm1c4-o1', text: 'Distinguish clearly between availability, reliability, and fault tolerance.' },
    { id: 'm1c4-o2', text: 'Translate uptime "nines" (99.9% vs 99.99% vs 99.999%) into real downtime budgets.' },
    { id: 'm1c4-o3', text: 'Calculate composite availability for serial and parallel system dependencies.' },
    { id: 'm1c4-o4', text: 'Apply active-active and active-passive redundancy to eliminate single points of failure.' },
  ],
  sections: [
    {
      id: 'three-terms-defined',
      title: '1. Availability vs. Reliability vs. Fault Tolerance',
      summary: 'Three distinct promises—all essential to production quality.',
      blocks: [
        {
          type: 'list',
          items: [
            'Availability: The fraction of time a system is operational and responsive to valid requests ("Is it answering right now?").',
            'Reliability: The probability that a system performs its intended function accurately without errors or data corruption over a period of time ("Does it keep doing the right thing?").',
            'Fault Tolerance: The ability to continue operating smoothly even when one or more internal components fail ("Does it survive a broken disk or crashed node?").',
          ],
        },
        {
          type: 'callout',
          tone: 'example',
          title: 'Classic Distinction',
          text: 'A server that responds HTTP 200 immediately—but occasionally returns another user’s stale profile or silently drops writes—is highly available yet unreliable. Conversely, a batch payroll system that runs cleanly once a month with zero bugs is reliable even if taken offline on weekends.',
        },
      ],
    },
    {
      id: 'the-nines-table',
      title: '2. Understanding "The Nines" of Availability',
      summary: 'Every extra nine multiplies architectural difficulty and cost.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Availability is calculated as uptime divided by total time. Notice how moving from 99.9% to 99.999% shrinks your allowed monthly outage from 43 minutes down to just 26 seconds—meaning humans can no longer manually intervene; failover must be fully automated.',
        },
        {
          type: 'table',
          table: {
            caption: 'Availability Nines & Allowed Downtime Budgets',
            headers: ['Availability', 'Nickname', 'Max Downtime / Month', 'Max Downtime / Year'],
            rows: [
              ['99%', 'Two nines', '7.3 hours', '3.65 days'],
              ['99.9%', 'Three nines', '43.8 minutes', '8.77 hours'],
              ['99.95%', 'Three-and-a-half nines', '21.9 minutes', '4.38 hours'],
              ['99.99%', 'Four nines', '4.38 minutes', '52.6 minutes'],
              ['99.999%', 'Five nines', '26.3 seconds', '5.26 minutes'],
            ],
          },
        },
        {
          type: 'formula',
          formula: 'Availability = MTBF / (MTBF + MTTR)',
          formulaNote: 'MTBF = Mean Time Between Failures · MTTR = Mean Time To Recovery. Cutting recovery time (MTTR) often boosts availability faster than making hardware never fail.',
        },
      ],
    },
    {
      id: 'serial-vs-parallel',
      title: '3. Composite Availability Math (Serial vs. Parallel)',
      summary: 'Chaining services multiplies outages; parallel redundancy multiplies uptime.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Suppose a request must sequentially pass through an API Gateway (99.9%), Auth Service (99.9%), and Database (99.9%)—with no fallbacks. Because any failure breaks the chain, overall availability drops below the weakest link:',
        },
        {
          type: 'formula',
          formula: 'Serial:   A_total = A₁ × A₂ × A₃  =  0.999 × 0.999 × 0.999  ≈  99.70%',
          formulaNote: 'Three 99.9% dependencies in series deliver almost 3× more downtime (~2.2 hours/month)!',
        },
        {
          type: 'formula',
          formula: 'Parallel: A_total = 1 − (1 − A₁) × (1 − A₂)  =  1 − (0.001 × 0.001)  =  99.9999%',
          formulaNote: 'Two independent 99.9% components running in parallel theoretically slash downtime dramatically—provided failover actually works.',
        },
      ],
      diagramIds: ['m1c4-redundancy'],
      codeExampleIds: ['m1c4-avail-calc'],
    },
  ],
  keyConcepts: [
    {
      id: 'mtbf',
      term: 'MTBF',
      shortDefinition: 'Mean Time Between Failures — average healthy runtime before an outage.',
      explanation: 'Measures how frequently a component breaks. Higher MTBF indicates more stable hardware or software.',
      category: 'Metric',
      sectionId: 'the-nines-table',
    },
    {
      id: 'mttr',
      term: 'MTTR',
      shortDefinition: 'Mean Time To Recovery — average duration to restore healthy service.',
      explanation: 'Automated health checks, rollbacks, and runbooks drive MTTR down from hours to seconds.',
      category: 'Metric',
      sectionId: 'the-nines-table',
    },
    {
      id: 'active-active',
      term: 'Active-Active Redundancy',
      shortDefinition: 'Multiple nodes serve live traffic simultaneously; if one dies, others carry on.',
      explanation: 'Eliminates idle standby waste and verifies failover continuously since all nodes actively handle real requests.',
      category: 'Pattern',
      sectionId: 'serial-vs-parallel',
    },
    {
      id: 'active-passive',
      term: 'Active-Passive Failover',
      shortDefinition: 'One primary handles traffic while a standby waits to take over on failure.',
      explanation: 'Common for primary relational databases where single-writer guarantees simplify consistency.',
      category: 'Pattern',
      sectionId: 'serial-vs-parallel',
    },
  ],
  practicalExamples: [
    {
      id: 'm1c4-ex-1',
      title: 'Multi-AZ Payment Gateway Failover',
      companyOrScenario: 'Fintech Processing Platform',
      context: 'Cloud availability zone outages happen several times per year across major providers.',
      solution: 'Deploy stateless API nodes active-active across 3 AZs and run PostgreSQL with a synchronous standby replica in a second AZ. Automated promotion completes failover in under 30 seconds.',
      takeaway: 'Never confuse running 3 containers inside 1 AZ with true fault tolerance.',
    },
  ],
  codeExamples: [
    {
      id: 'm1c4-avail-calc',
      title: 'Quick Composite Availability Helper',
      language: 'typescript',
      filename: 'availability-math.ts',
      description: 'Verify serial chains and parallel redundancy directly during architecture planning.',
      code: `export function serialAvailability(components: number[]): number {
  return components.reduce((acc, a) => acc * a, 1);
}

export function parallelAvailability(replicas: number[]): number {
  const allFailProb = replicas.reduce((acc, a) => acc * (1 - a), 1);
  return 1 - allFailProb;
}

// Three 99.9% services in series -> ~99.70%
console.log(serialAvailability([0.999, 0.999, 0.999]).toFixed(5));

// Two independent 99.9% AZs in parallel -> ~99.9999% (idealized)
console.log(parallelAvailability([0.999, 0.999]).toFixed(6));`,
    },
  ],
  diagrams: [
    {
      id: 'm1c4-redundancy',
      title: 'High-Availability Multi-AZ Redundancy',
      caption: 'Active-active load balancers and app servers span two availability zones while the database maintains an automated standby replica.',
      kind: 'architecture',
      mermaid: `flowchart LR
  U["Users"] --> DNS["Health-Checked DNS"]
  DNS --> LB1["LB (Zone A)"]
  DNS --> LB2["LB (Zone B)"]
  LB1 --> APP1["App Fleet (Zone A)"]
  LB2 --> APP2["App Fleet (Zone B)"]
  APP1 --> DB1[("Primary DB (Zone A)")]
  APP2 --> DB1
  DB1 -. "Sync Replication" .-> DB2[("Standby DB (Zone B)")]`,
    },
  ],
  advantages: [
    { point: 'No Sudden Total Outages', detail: 'Redundant zones and automated failover absorb routine hardware crashes invisibly.' },
    { point: 'Measurable Engineering Focus', detail: 'Downtime budgets tell teams whether to ship new features or invest in stability.' },
  ],
  limitations: [
    { point: 'Exponential Cost per Nine', detail: 'Achieving 99.999% typically requires active-active multi-region design, testing drills, and much higher cloud spend.' },
    { point: 'Correlated Failures', detail: 'Bad config pushes or schema bugs can take down ALL parallel replicas simultaneously—parallel math assumes independent failures.' },
  ],
  whenToUse: [
    'When negotiating SLAs with enterprise customers or setting internal SLO targets.',
    'Whenever designing mission-critical flows (auth, payments, checkout, emergency alerts).',
  ],
  interviewQuestions: [
    {
      id: 'm1c4-iq-1',
      question: 'Can a system achieve 99.99% availability if it depends synchronously on a 99.9% third-party API?',
      difficulty: 'Intermediate',
      answer: 'No—not if every request blocks strictly on that dependency! Serial availability is capped at or below the weakest synchronous link (≤ 99.9%). To reach 99.99%, you must break the hard serial dependency via caching, graceful fallbacks, asynchronous queues, or a backup provider.',
    },
    {
      id: 'm1c4-iq-2',
      question: 'Why does the parallel availability formula sometimes mislead engineers in production?',
      difficulty: 'Intermediate',
      answer: 'It assumes failures are statistically independent. In reality, bad deployments, expired TLS certificates, DNS typos, or poison-pill traffic often hit every replica simultaneously (correlated failures).',
    },
  ],
  summary: [
    'Availability = responsive uptime; Reliability = correct behavior over time; Fault tolerance = surviving component failures.',
    'Each extra "nine" dramatically cuts allowable downtime (99.9% = 43.8 min/mo; 99.99% = 4.38 min/mo).',
    'Serial dependencies multiply failure risk; independent parallel redundancy mitigates it.',
    'Always guard against correlated failures with canary rollouts and multi-AZ/multi-region isolation.',
  ],
  relatedChapters: [
    { moduleId: 'system-reliability-and-observability', chapterId: 'sla-slo-and-sli', label: 'SLA, SLO, and SLI' },
    { moduleId: 'system-reliability-and-observability', chapterId: 'redundancy-and-failover', label: 'Redundancy and Failover' },
    { moduleId: 'system-reliability-and-observability', chapterId: 'graceful-degradation', label: 'Graceful Degradation' },
  ],
  companionNotes: {
    architectureNotes: [
      'A system is only as available as the weakest *synchronous* link on its critical path.',
    ],
    practicalTips: [
      'Practice failover drills before outages happen—untested standbys often fail during real emergencies.',
    ],
    interviewPoints: [
      'Know the downtime numbers for 99.9% (~44m/mo), 99.99% (~4.4m/mo), and 99.999% (~26s/mo) by heart.',
    ],
    formulas: [
      { label: 'Availability', expression: 'MTBF / (MTBF + MTTR)', explanation: 'Fraction of total time the system stays healthy.' },
      { label: 'Serial Chain', expression: 'A₁ × A₂ × ... × Aₙ', explanation: 'Sequential hard dependencies reduce uptime.' },
      { label: 'Parallel Pair', expression: '1 − (1 − A₁)(1 − A₂)', explanation: 'Independent redundancy multiplies reliability.' },
    ],
  },
};
