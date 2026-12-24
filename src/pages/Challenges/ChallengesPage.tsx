import { useMemo, useState } from 'react';
import { Sparkles, Target } from 'lucide-react';
import { ChallengeCard } from '../../components/cards/ChallengeCard';
import { Badge } from '../../components/common/Badge';
import { SectionHeading } from '../../components/common/SectionHeading';
import { PageContainer } from '../../components/layout/PageContainer';
import { systemDesignChallenges } from '../../data/challenges/challenges';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { Difficulty } from '../../types';
import { cn } from '../../utils/cn';

const difficultyFilters: ReadonlyArray<'All' | Difficulty> = [
  'All',
  'Beginner',
  'Intermediate',
  'Advanced',
];

export function ChallengesPage() {
  useDocumentTitle('Challenges');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All' | Difficulty>('All');

  const filteredChallenges = useMemo(() => {
    if (selectedDifficulty === 'All') return systemDesignChallenges;
    return systemDesignChallenges.filter((item) => item.difficulty === selectedDifficulty);
  }, [selectedDifficulty]);

  return (
    <div>
      <section className="border-b border-bp-border bg-bp-surface bp-grid-bg">
        <PageContainer className="py-14 sm:py-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              as="h1"
              eyebrow="Applied Engineering Problems"
              title="Real-World System Design Challenges"
              description="Practice designing production-scale systems with clear traffic targets, architectural constraints, and guided trade-off reviews."
            />

            <div className="flex items-center gap-3 rounded-xl border border-bp-border bg-bp-surface px-4 py-3 shadow-bp-sm shrink-0">
              <Target className="h-5 w-5 text-bp-primary" aria-hidden="true" />
              <div>
                <p className="font-mono text-lg font-bold leading-none text-bp-text">
                  {systemDesignChallenges.length}
                </p>
                <p className="mt-1 font-mono text-[11px] text-bp-muted">
                  Sample Blueprints
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-bp-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter challenges by difficulty">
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

            <Badge variant="outline">
              <Sparkles className="h-3 w-3 text-bp-primary" aria-hidden="true" />
              Interactive challenge workspaces coming in next phase
            </Badge>
          </div>
        </PageContainer>
      </section>

      <section className="py-12 sm:py-16">
        <PageContainer>
          <p className="mb-6 font-mono text-xs text-bp-muted">
            Showing{' '}
            <span className="font-semibold text-bp-text">{filteredChallenges.length}</span> of{' '}
            {systemDesignChallenges.length} challenges
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredChallenges.map((challenge) => (
              <ChallengeCard key={challenge.id} challenge={challenge} />
            ))}
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
