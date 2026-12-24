import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Blocks,
  Boxes,
  CheckCircle2,
  FlaskConical,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { buttonClasses } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { SectionHeading } from '../../components/common/SectionHeading';
import { PageContainer } from '../../components/layout/PageContainer';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const labCapabilities = [
  {
    code: 'LAB-01',
    title: 'Architecture Builder',
    description:
      'Construct distributed topologies on a zoomable, snap-to-grid canvas using typed nodes and directed protocol edges.',
    icon: Blocks,
    accent: 'text-bp-primary bg-bp-primary-soft border-bp-primary/25',
  },
  {
    code: 'LAB-02',
    title: 'Component Library',
    description:
      'Browse configurable clients, DNS, CDNs, load balancers, services, queues, caches, SQL/NoSQL stores, and object buckets.',
    icon: Boxes,
    accent: 'text-bp-secondary bg-bp-secondary-soft border-bp-secondary/30',
  },
  {
    code: 'LAB-03',
    title: 'Traffic Simulator',
    description:
      'Inject steady, bursty, or diurnal traffic profiles to watch throughput, queues, and tail latency evolve in real time.',
    icon: Activity,
    accent: 'text-bp-highlight bg-bp-highlight-soft border-bp-highlight/30',
  },
  {
    code: 'LAB-04',
    title: 'Architecture Validator',
    description:
      'Run automated blueprint checks to spot single points of failure, missing caches, unbounded queues, and unencrypted hops.',
    icon: CheckCircle2,
    accent: 'text-bp-success bg-bp-success-soft border-bp-success/30',
  },
  {
    code: 'LAB-05',
    title: 'Failure Testing',
    description:
      'Kill instances, sever regions, or degrade database replicas to verify circuit breakers, retries, and graceful fallback paths.',
    icon: ShieldAlert,
    accent: 'text-bp-error bg-bp-error-soft border-bp-error/30',
  },
  {
    code: 'LAB-06',
    title: 'What-If Experiments',
    description:
      'Fork your blueprint to compare trade-offs side by side—scaling vertically, adding shards, or moving workloads asynchronous.',
    icon: FlaskConical,
    accent: 'text-bp-primary bg-bp-primary-soft border-bp-primary/25',
  },
];

export function SystemDesignLabPage() {
  useDocumentTitle('System Design Lab');

  return (
    <div>
      {/* Hero Banner */}
      <section className="border-b border-bp-border bg-bp-surface bp-grid-hero">
        <PageContainer className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <Badge variant="secondary">
              <Wrench className="h-3 w-3" aria-hidden="true" />
              INTERACTIVE LAB PREVIEW
            </Badge>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight text-bp-text">
              Your Architecture. Your Rules.{' '}
              <span className="text-bp-primary">Your Experiment.</span>
            </h1>

            <p className="mx-auto max-w-2xl text-base sm:text-[17px] leading-relaxed text-bp-muted">
              Build distributed systems, connect infrastructure components, simulate workloads,
              and discover architectural bottlenecks.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                to="/lab/workspace"
                className={buttonClasses({ variant: 'primary', size: 'lg' })}
              >
                <span>Start Building</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/learn"
                className={buttonClasses({ variant: 'secondary', size: 'lg' })}
              >
                <span>Review Fundamentals</span>
              </Link>
            </div>

            <p className="font-mono text-xs text-bp-muted">
              Phase 1 delivers the lab architecture &amp; empty workspace shell — React Flow
              editing and simulation arrive in upcoming phases.
            </p>
          </div>
        </PageContainer>
      </section>

      {/* Capabilities Grid */}
      <section className="py-14 sm:py-16">
        <PageContainer className="space-y-10">
          <SectionHeading
            eyebrow="Planned Capabilities"
            title="Six tools unified inside one Blueprint workspace"
            description="Every capability below is scoped as a clean module so the graph editor, telemetry charts, and simulation engine plug in without refactoring the shell."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {labCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.code}
                  interactive
                  padding="md"
                  className="flex h-full flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${item.accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-medium text-bp-muted">
                        {item.code}
                      </span>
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
                  <div className="border-t border-bp-border pt-3.5">
                    <Badge variant="outline">Coming in next phase</Badge>
                  </div>
                </Card>
              );
            })}
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
