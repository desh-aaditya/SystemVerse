import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock, Construction } from 'lucide-react';
import { Badge, getDifficultyBadgeVariant } from '../../components/common/Badge';
import { buttonClasses } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { EmptyState } from '../../components/common/EmptyState';
import { PageContainer } from '../../components/layout/PageContainer';
import { curriculumModules } from '../../data/curriculum/modules';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function ModuleOverviewPage() {
  const { slug } = useParams<{ slug: string }>();
  const moduleItem = curriculumModules.find((mod) => mod.slug === slug);

  useDocumentTitle(moduleItem ? `Module ${moduleItem.number}: ${moduleItem.title}` : 'Module Not Found');

  if (!moduleItem) {
    return (
      <PageContainer size="narrow" className="py-16">
        <EmptyState
          title="Module not found"
          description="The curriculum module you requested does not exist or may have moved."
          action={
            <Link to="/learn" className={buttonClasses({ variant: 'primary', size: 'sm' })}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Curriculum</span>
            </Link>
          }
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer size="narrow" className="py-12 sm:py-16 space-y-8">
      <Link
        to="/learn"
        className="inline-flex items-center gap-2 font-mono text-xs font-medium text-bp-muted transition-colors hover:text-bp-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to all 13 modules</span>
      </Link>

      <Card padding="lg" className="space-y-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="primary">MODULE {moduleItem.number}</Badge>
          <Badge variant={getDifficultyBadgeVariant(moduleItem.difficulty)}>
            {moduleItem.difficulty}
          </Badge>
          <Badge variant="outline">Coming in next phase</Badge>
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-bp-text">
            {moduleItem.title}
          </h1>
          <p className="text-[15px] leading-relaxed text-bp-muted">
            {moduleItem.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 border-y border-bp-border py-4 font-mono text-xs text-bp-muted">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-4 w-4 text-bp-primary" aria-hidden="true" />
            {moduleItem.chaptersCount} planned chapters
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-bp-secondary" aria-hidden="true" />
            Estimated {moduleItem.estimatedTime}
          </span>
        </div>

        <div className="space-y-3">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-bp-text">
            Core Concepts Covered
          </h2>
          <div className="flex flex-wrap gap-2">
            {moduleItem.topics.map((topic) => (
              <span
                key={topic}
                className="rounded-lg border border-bp-border bg-bp-surface-secondary px-3 py-1.5 font-mono text-xs text-bp-text"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </Card>

      <Card variant="dashed" padding="lg" className="text-center space-y-3">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-bp-border bg-bp-surface text-bp-primary">
          <Construction className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className="text-base font-semibold text-bp-text">
          Interactive lessons arrive in the next phase
        </h2>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-bp-muted">
          This route is wired into the curriculum configuration so full lessons, animated
          walkthroughs, quizzes, and Supabase progress sync can plug in cleanly.
        </p>
      </Card>
    </PageContainer>
  );
}
