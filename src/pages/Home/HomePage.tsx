import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Blocks,
  BookOpen,
  Cpu,
  FlaskConical,
  Gauge,
  GitBranch,
  Layers,
  PlayCircle,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { ArchitecturePreview } from '../../components/architecture/ArchitecturePreview';
import { BookCard } from '../../components/cards/BookCard';
import { ChallengeCard } from '../../components/cards/ChallengeCard';
import { ModuleCard } from '../../components/cards/ModuleCard';
import { Badge } from '../../components/common/Badge';
import { buttonClasses } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { SectionHeading } from '../../components/common/SectionHeading';
import { PageContainer } from '../../components/layout/PageContainer';
import { recommendedBooks } from '../../data/books/books';
import { systemDesignChallenges } from '../../data/challenges/challenges';
import { curriculumModules } from '../../data/curriculum/modules';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const platformPillars = [
  {
    code: '01',
    title: 'LEARN',
    subtitle: 'Structured Theory & Visuals',
    description:
      'Build rock-solid intuition across 13 progressive modules covering networking, storage, caching, distributed consensus, and real-world case studies.',
    icon: BookOpen,
    accent: 'text-bp-primary bg-bp-primary-soft border-bp-primary/25',
  },
  {
    code: '02',
    title: 'DESIGN',
    subtitle: 'Interactive System Design Lab',
    description:
      'Snap together load balancers, caches, queues, and databases on a structured blueprint canvas to model architectures that mirror production systems.',
    icon: Blocks,
    accent: 'text-bp-secondary bg-bp-secondary-soft border-bp-secondary/30',
  },
  {
    code: '03',
    title: 'SIMULATE',
    subtitle: 'Traffic, Bottlenecks & Failures',
    description:
      'Stress-test your designs under realistic load patterns, observe queuing delays, inject node failures, and compare trade-offs before scaling.',
    icon: Activity,
    accent: 'text-bp-highlight bg-bp-highlight-soft border-bp-highlight/30',
  },
];

const animationPreviews = [
  {
    title: 'Consistent Hashing Rings',
    description:
      'Watch keys redistribute across shard nodes as servers join or leave the hash ring without triggering massive cache invalidation.',
    tag: 'Visual Lesson',
    icon: GitBranch,
  },
  {
    title: 'Cache-Aside vs Write-Through',
    description:
      'Compare read latency, cache stampedes, and stale-data windows step by step with animated request timelines.',
    tag: 'Interactive Flow',
    icon: Gauge,
  },
  {
    title: 'Rate Limiter Token Buckets',
    description:
      'Adjust burst traffic and refill rates to see how token bucket and sliding window algorithms protect downstream APIs.',
    tag: 'Sandbox Concept',
    icon: PlayCircle,
  },
];

const simulationPreviews = [
  {
    title: 'Latency & Throughput Profiling',
    description:
      'Track p50, p95, and p99 response curves as request rates climb toward saturation.',
    icon: Gauge,
  },
  {
    title: 'Bottleneck Detection',
    description:
      'Highlight overloaded databases, hot partitions, and undersized connection pools automatically.',
    icon: Cpu,
  },
  {
    title: 'Failure Injection',
    description:
      'Simulate zone outages, cache crashes, and network partitions to inspect failover behavior.',
    icon: ShieldAlert,
  },
  {
    title: 'What-If Experiments',
    description:
      'Compare adding read replicas versus introducing Redis caching under the exact same traffic profile.',
    icon: FlaskConical,
  },
];

const labHighlights = [
  'Drag-and-drop distributed system primitives',
  'Typed edge connections and protocol metadata',
  'Automated single-point-of-failure review',
  'Exportable architecture blueprints',
];

export function HomePage() {
  useDocumentTitle();

  const featuredModules = curriculumModules.slice(0, 3);
  const featuredChallenges = systemDesignChallenges.slice(0, 3);
  const featuredBooks = recommendedBooks.slice(0, 3);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-bp-border bp-grid-hero">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bp-bg/40 via-transparent to-bp-bg"
        />

        <PageContainer className="relative py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="lg:col-span-5 space-y-6"
            >
              <Badge variant="primary">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                LEARN. DESIGN. SIMULATE.
              </Badge>

              <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-bp-text sm:text-5xl">
                Understand System Design.{' '}
                <span className="text-bp-primary">One Concept at a Time.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-bp-muted sm:text-[17px]">
                Master the architecture behind scalable applications through interactive
                learning, practical examples, and hands-on system design experiments.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/learn"
                  className={buttonClasses({ variant: 'primary', size: 'lg' })}
                >
                  <span>Start Learning</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/lab"
                  className={buttonClasses({ variant: 'secondary', size: 'lg' })}
                >
                  <span>Explore System Design Lab</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-bp-border pt-6">
                <div>
                  <p className="font-mono text-xl font-bold text-bp-text">13</p>
                  <p className="text-xs text-bp-muted">Core Modules</p>
                </div>
                <div>
                  <p className="font-mono text-xl font-bold text-bp-text">05</p>
                  <p className="text-xs text-bp-muted">Sample Challenges</p>
                </div>
                <div>
                  <p className="font-mono text-xl font-bold text-bp-text">09</p>
                  <p className="text-xs text-bp-muted">Curated Books</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
              <ArchitecturePreview />
            </motion.div>
          </div>
        </PageContainer>
      </section>

      {/* 1. WHAT IS DESIGNED TO SCALE? */}
      <section className="py-16 sm:py-20">
        <PageContainer className="space-y-10">
          <SectionHeading
            eyebrow="01 / Platform Vision"
            title="What is Designed to Scale?"
            description="An engineering workspace built to move beyond memorizing interview diagrams—combining deep fundamentals, visual system modeling, and controlled experiments."
            align="center"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {platformPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Card key={pillar.code} interactive padding="lg" className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${pillar.accent}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-bp-muted">
                      {pillar.code}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-bp-primary">
                      {pillar.title}
                    </p>
                    <h3 className="text-lg font-bold tracking-tight text-bp-text">
                      {pillar.subtitle}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-bp-muted">
                    {pillar.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* 2. LEARN THROUGH INTERACTIVE ANIMATIONS */}
      <section className="border-y border-bp-border bg-bp-surface py-16 sm:py-20">
        <PageContainer className="space-y-10">
          <SectionHeading
            eyebrow="02 / Visual Intuition"
            title="Learn Through Interactive Animations"
            description="Complex distributed mechanisms become obvious when you can step through requests, inspect state transitions, and tweak parameters directly."
            action={<Badge variant="outline">Coming in next phase</Badge>}
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {animationPreviews.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.title}
                  variant="subtle"
                  padding="md"
                  className="flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-bp-border bg-bp-surface text-bp-secondary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <Badge variant="secondary">{item.tag}</Badge>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-[17px] font-semibold text-bp-text">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-bp-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-bp-border pt-3.5 font-mono text-[11px] text-bp-muted">
                    <span>Animation engine</span>
                    <span>Coming in next phase</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* 3. EXPLORE THE SYSTEM DESIGN CURRICULUM */}
      <section className="py-16 sm:py-20">
        <PageContainer className="space-y-10">
          <SectionHeading
            eyebrow="03 / Structured Path"
            title="Explore the System Design Curriculum"
            description="Progress logically across 13 carefully sequenced modules—from foundational networking through distributed consensus and real-world case studies."
            action={
              <Link
                to="/learn"
                className={buttonClasses({ variant: 'outline', size: 'sm' })}
              >
                <span>View All 13 Modules</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredModules.map((module) => (
              <ModuleCard key={module.id} module={module} />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* 4. BUILD SYSTEMS IN THE LAB */}
      <section className="border-y border-bp-border bg-bp-surface py-16 sm:py-20">
        <PageContainer>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <SectionHeading
                eyebrow="04 / System Design Lab"
                title="Build Systems in the Lab"
                description="Turn abstract theory into concrete diagrams. Assemble real infrastructure topologies on a dedicated blueprint canvas designed for future React Flow editing."
              />

              <ul className="space-y-3">
                {labHighlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-bp-text">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bp-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/lab"
                  className={buttonClasses({ variant: 'primary', size: 'md' })}
                >
                  <Wrench className="h-4 w-4" aria-hidden="true" />
                  <span>Preview the Lab</span>
                </Link>
                <Badge variant="outline">Editor coming in next phase</Badge>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-bp-border bg-bp-surface-secondary/50 bp-grid-bg p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-bp-border pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-bp-muted">
                    <Layers className="h-4 w-4 text-bp-primary" aria-hidden="true" />
                    <span>LAB WORKSPACE PREVIEW</span>
                  </div>
                  <Badge variant="secondary">React Flow Ready</Badge>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {[
                    { code: 'LB', label: 'Load Balancer', accent: 'border-bp-primary/40' },
                    { code: 'API', label: 'Service Node', accent: 'border-bp-highlight/40' },
                    { code: 'MEM', label: 'Redis Cache', accent: 'border-bp-success/40' },
                    { code: 'MQ', label: 'Event Queue', accent: 'border-bp-secondary/40' },
                  ].map((comp) => (
                    <div
                      key={comp.code}
                      className={`rounded-xl border ${comp.accent} bg-bp-surface p-3.5 text-center shadow-bp-sm`}
                    >
                      <p className="font-mono text-xs font-bold text-bp-text">{comp.code}</p>
                      <p className="mt-1 text-[11px] text-bp-muted">{comp.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-xl border border-dashed border-bp-border-strong bg-bp-surface/70 px-4 py-5 text-center">
                  <p className="font-mono text-xs text-bp-muted">
                    Interactive node graph, component library, and live edges arrive in Phase 3.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 5. TEST YOUR ARCHITECTURE */}
      <section className="py-16 sm:py-20">
        <PageContainer className="space-y-10">
          <SectionHeading
            eyebrow="05 / Simulation Engine"
            title="Test Your Architecture"
            description="Validate assumptions with measurable workloads instead of guesswork. Understand how components behave under growth, spikes, and partial failure."
            action={<Badge variant="outline">Coming in next phase</Badge>}
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {simulationPreviews.map((sim) => {
              const Icon = sim.icon;
              return (
                <Card key={sim.title} padding="md" className="space-y-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-bp-border bg-bp-surface-secondary text-bp-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-[16px] font-semibold text-bp-text">{sim.title}</h3>
                  <p className="text-sm leading-relaxed text-bp-muted">{sim.description}</p>
                </Card>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* 6. REAL-WORLD SYSTEM DESIGN CHALLENGES */}
      <section className="border-y border-bp-border bg-bp-surface py-16 sm:py-20">
        <PageContainer className="space-y-10">
          <SectionHeading
            eyebrow="06 / Applied Practice"
            title="Real-World System Design Challenges"
            description="Put principles to work on realistic product problems with concrete scale targets, architectural constraints, and trade-off discussions."
            action={
              <Link
                to="/challenges"
                className={buttonClasses({ variant: 'outline', size: 'sm' })}
              >
                <span>All Challenges</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredChallenges.map((challenge) => (
              <ChallengeCard key={challenge.id} challenge={challenge} />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* 7. RECOMMENDED BOOKS */}
      <section className="py-16 sm:py-20">
        <PageContainer className="space-y-10">
          <SectionHeading
            eyebrow="07 / Engineering Library"
            title="Recommended Books"
            description="A curated reading list spanning distributed systems theory, database internals, software architecture, and site reliability engineering."
            action={
              <Link
                to="/books"
                className={buttonClasses({ variant: 'outline', size: 'sm' })}
              >
                <span>Browse All 9 Books</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
