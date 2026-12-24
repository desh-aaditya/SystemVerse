import { Link } from 'react-router-dom';
import { ArrowLeft, Database, Lock, ShieldCheck } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { buttonClasses } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { PageContainer } from '../../components/layout/PageContainer';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function SignInPage() {
  useDocumentTitle('Sign In');

  return (
    <PageContainer size="narrow" className="py-16 sm:py-24">
      <div className="mx-auto max-w-lg space-y-6">
        <Card padding="lg" className="space-y-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-bp-primary/25 bg-bp-primary-soft text-bp-primary">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <Badge variant="primary">Authentication Placeholder</Badge>
            <h1 className="text-2xl font-bold tracking-tight text-bp-text">
              Accounts &amp; Cloud Sync Coming Soon
            </h1>
            <p className="text-sm leading-relaxed text-bp-muted">
              Sign in is intentionally disabled during Phase 1. No credentials are collected
              or simulated. Full authentication and saved blueprints will be integrated with
              Supabase in a subsequent phase.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
            <div className="rounded-xl border border-bp-border bg-bp-surface-secondary/60 p-3.5">
              <ShieldCheck className="h-4 w-4 text-bp-success" aria-hidden="true" />
              <p className="mt-2 text-xs font-semibold text-bp-text">Planned OAuth</p>
              <p className="mt-0.5 text-[11px] text-bp-muted">
                Google &amp; email authentication via Supabase Auth
              </p>
            </div>
            <div className="rounded-xl border border-bp-border bg-bp-surface-secondary/60 p-3.5">
              <Database className="h-4 w-4 text-bp-secondary" aria-hidden="true" />
              <p className="mt-2 text-xs font-semibold text-bp-text">Synced Progress</p>
              <p className="mt-0.5 text-[11px] text-bp-muted">
                Save course progress, lab graphs, and experiments
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to="/" className={buttonClasses({ variant: 'primary', size: 'md' })}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
            <Link to="/learn" className={buttonClasses({ variant: 'outline', size: 'md' })}>
              Explore Curriculum
            </Link>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}
