import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Boxes,
  Layers,
  Play,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { buttonClasses } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { PageContainer } from '../../components/layout/PageContainer';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const paletteStubs = ['Client', 'DNS', 'CDN', 'Load Balancer', 'App Server', 'Cache', 'Queue', 'Database'];

export function LabWorkspacePage() {
  useDocumentTitle('Lab Workspace');

  return (
    <PageContainer size="wide" className="py-6 space-y-4">
      {/* Workspace Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-bp-border bg-bp-surface px-4 py-3 shadow-bp-sm">
        <div className="flex items-center gap-3">
          <Link
            to="/lab"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-bp-border text-bp-muted transition-colors hover:bg-bp-surface-secondary hover:text-bp-text"
            aria-label="Back to System Design Lab overview"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-semibold text-bp-text">
                Untitled Architecture Blueprint
              </h1>
              <Badge variant="outline">Phase 1 Shell</Badge>
            </div>
            <p className="font-mono text-[11px] text-bp-muted">
              workspace://react-flow-mount-point
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled
            className={buttonClasses({ variant: 'secondary', size: 'sm' })}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Validate</span>
          </button>
          <button
            type="button"
            disabled
            className={buttonClasses({ variant: 'primary', size: 'sm' })}
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Simulate</span>
          </button>
        </div>
      </div>

      {/* Workspace Body Shell */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 min-h-[62vh]">
        {/* Component Library Rail */}
        <aside className="rounded-xl border border-bp-border bg-bp-surface p-4 lg:col-span-3 xl:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-2 border-b border-bp-border pb-3">
            <Boxes className="h-4 w-4 text-bp-primary" aria-hidden="true" />
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-bp-text">
              Components
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
            {paletteStubs.map((item) => (
              <div
                key={item}
                className="flex items-center justify-between rounded-lg border border-dashed border-bp-border-strong bg-bp-surface-secondary/50 px-3 py-2 text-xs text-bp-muted"
              >
                <span>{item}</span>
                <span className="font-mono text-[10px]">soon</span>
              </div>
            ))}
          </div>
        </aside>

        {/* Future React Flow Canvas Region */}
        <div className="flex items-center justify-center rounded-xl border border-bp-border bg-bp-surface bp-dot-bg p-6 sm:p-10 lg:col-span-9 xl:col-span-10">
          <EmptyState
            icon={<Layers className="h-5 w-5 text-bp-primary" aria-hidden="true" />}
            title="Architecture Canvas Ready for Integration"
            description="This empty workspace boundary is prepared for React Flow nodes, typed connections, Zustand graph state, and live simulation telemetry in upcoming phases."
            className="max-w-lg bg-bp-surface/95 shadow-bp-md"
            action={
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Badge variant="primary">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  React Flow &amp; Simulation Pending
                </Badge>
                <Link
                  to="/learn"
                  className={buttonClasses({ variant: 'outline', size: 'sm' })}
                >
                  Browse Curriculum
                </Link>
              </div>
            }
          />
        </div>
      </div>
    </PageContainer>
  );
}
