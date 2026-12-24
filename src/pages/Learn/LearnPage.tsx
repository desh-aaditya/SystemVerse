import { useMemo, useState } from 'react';
import { BookOpen, Layers, Sparkles } from 'lucide-react';
import { ModuleCard } from '../../components/cards/ModuleCard';
import { Badge } from '../../components/common/Badge';
import { SectionHeading } from '../../components/common/SectionHeading';
import { PageContainer } from '../../components/layout/PageContainer';
import { curriculumModules } from '../../data/curriculum/modules';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { Difficulty } from '../../types';
import { cn } from '../../utils/cn';

const difficultyFilters: ReadonlyArray<'All' | Difficulty> = [
  'All',
  'Beginner',
  'Intermediate',
  'Advanced',
];

export function LearnPage() {
  useDocumentTitle('Learn');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All' | Difficulty>('All');

  const totalChapters = useMemo(
    () => curriculumModules.reduce((sum, mod) => sum + mod.chaptersCount, 0),
    []
  );

  const filteredModules = useMemo(() => {
    if (selectedDifficulty === 'All') return curriculumModules;
    return curriculumModules.filter((mod) => mod.difficulty === selectedDifficulty);
  }, [selectedDifficulty]);

  return (
    <div>
      {/* Header Banner */}
      <section className="border-b border-bp-border bg-bp-surface bp-grid-bg">
        <PageContainer className="py-14 sm:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              as="h1"
              eyebrow="Structured Curriculum"
              title="Master System Design from Fundamentals to Advanced Architecture."
              description="Work through 13 progressive modules engineered to take you from core networking and storage concepts to designing resilient, planet-scale distributed systems."
            />

            <div className="flex flex-wrap gap-3 shrink-0">
              <div className="rounded-xl border border-bp-border bg-bp-surface px-4 py-3 shadow-bp-sm">
                <div className="flex items-center gap-2 font-mono text-xs text-bp-muted">
                  <Layers className="h-3.5 w-3.5 text-bp-primary" aria-hidden="true" />
                  <span>Modules</span>
                </div>
                <p className="mt-1 font-mono text-2xl font-bold text-bp-text">
                  {curriculumModules.length}
                </p>
              </div>
              <div className="rounded-xl border border-bp-border bg-bp-surface px-4 py-3 shadow-bp-sm">
                <div className="flex items-center gap-2 font-mono text-xs text-bp-muted">
                  <BookOpen className="h-3.5 w-3.5 text-bp-secondary" aria-hidden="true" />
                  <span>Planned Chapters</span>
                </div>
                <p className="mt-1 font-mono text-2xl font-bold text-bp-text">
                  {totalChapters}
                </p>
              </div>
            </div>
          </div>

          {/* Filter Strip + Roadmap Notice */}
          <div className="mt-8 flex flex-col gap-4 border-t border-bp-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter modules by difficulty">
              {difficultyFilters.map((level) => {
                const isActive = selectedDifficulty === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setSelectedDifficulty(level)}
                    aria-pressed={isActive}
                    className={cn(
                      'rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer',
                      isActive
                        ? 'border-bp-primary bg-bp-primary text-bp-on-primary'
                        : 'border-bp-border bg-bp-surface text-bp-muted hover:border-bp-border-strong hover:text-bp-text'
                    )}
                  >
                    {level}
                  </button>
                );
              })}
            </div>

            <Badge variant="primary">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Lesson content &amp; progress sync arrive in Phase 2
            </Badge>
          </div>
        </PageContainer>
      </section>

      {/* Modules Grid */}
      <section className="py-12 sm:py-16">
        <PageContainer>
          <div className="mb-6 flex items-center justify-between">
            <p className="font-mono text-xs text-bp-muted">
              Showing <span className="font-semibold text-bp-text">{filteredModules.length}</span>{' '}
              of {curriculumModules.length} modules
            </p>
            <p className="hidden sm:block font-mono text-xs text-bp-muted">
              Progress indicators are placeholders for future tracking
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredModules.map((module) => (
              <ModuleCard key={module.id} module={module} />
            ))}
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
