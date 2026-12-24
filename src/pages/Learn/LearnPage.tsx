import { useMemo, useState } from 'react';
import { ModuleCard } from '../../components/cards/ModuleCard';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import {
  CurriculumFilters,
  type SortOrder,
} from '../../components/curriculum/CurriculumFilters';
import { CurriculumOverview } from '../../components/curriculum/CurriculumOverview';
import { LearningPath } from '../../components/curriculum/LearningPath';
import { PageContainer } from '../../components/layout/PageContainer';
import {
  curriculumModules,
  getCurriculumStats,
} from '../../data/curriculum/modules';
import type { Difficulty } from '../../data/curriculum/types';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function LearnPage() {
  useDocumentTitle('Learn — System Design Curriculum');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All' | Difficulty>('All');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const stats = useMemo(() => getCurriculumStats(curriculumModules), []);

  const filteredModules = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = curriculumModules.filter((mod) => {
      const matchesDifficulty =
        selectedDifficulty === 'All' || mod.difficulty === selectedDifficulty;
      if (!matchesDifficulty) return false;

      if (!query) return true;

      return (
        mod.title.toLowerCase().includes(query) ||
        mod.shortDescription.toLowerCase().includes(query) ||
        mod.description.toLowerCase().includes(query)
      );
    });

    return [...matched].sort((a, b) =>
      sortOrder === 'asc' ? a.number - b.number : b.number - a.number
    );
  }, [searchQuery, selectedDifficulty, sortOrder]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedDifficulty !== 'All' ||
    sortOrder !== 'asc';

  const showGroupedLearningPath =
    searchQuery.trim() === '' &&
    selectedDifficulty === 'All' &&
    sortOrder === 'asc';

  const handleReset = () => {
    setSearchQuery('');
    setSelectedDifficulty('All');
    setSortOrder('asc');
  };

  return (
    <div>
      {/* Curriculum Header & Controls */}
      <section className="border-b border-bp-border bg-bp-surface bp-grid-bg">
        <PageContainer className="py-14 sm:py-16 space-y-8">
          <CurriculumOverview stats={stats} />

          <CurriculumFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedDifficulty={selectedDifficulty}
            onDifficultyChange={setSelectedDifficulty}
            sortOrder={sortOrder}
            onSortOrderChange={setSortOrder}
            hasActiveFilters={hasActiveFilters}
            onReset={handleReset}
          />
        </PageContainer>
      </section>

      {/* Curriculum Body */}
      <section className="py-12 sm:py-16">
        <PageContainer className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs text-bp-muted" aria-live="polite">
              Showing{' '}
              <span className="font-semibold text-bp-text">
                {filteredModules.length}
              </span>{' '}
              of {stats.totalModules} modules
              {selectedDifficulty !== 'All' && (
                <>
                  {' '}
                  in <span className="text-bp-primary">{selectedDifficulty}</span>
                </>
              )}
              {searchQuery.trim() !== '' && (
                <>
                  {' '}
                  matching &ldquo;<span className="text-bp-text">{searchQuery.trim()}</span>
                  &rdquo;
                </>
              )}
            </p>
            <p className="font-mono text-xs text-bp-muted">
              {showGroupedLearningPath
                ? 'Grouped by difficulty progression'
                : `Sorted by module number (${sortOrder === 'asc' ? 'ascending' : 'descending'})`}
            </p>
          </div>

          {filteredModules.length === 0 ? (
            <EmptyState
              title="No matching modules found"
              description="Try broadening your search terms, switching difficulty levels, or clearing all filters to browse the full 13-module curriculum."
              action={
                <Button variant="primary" size="sm" onClick={handleReset}>
                  Clear all filters
                </Button>
              }
            />
          ) : showGroupedLearningPath ? (
            <LearningPath modules={filteredModules} />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredModules.map((module) => (
                <ModuleCard key={module.id} module={module} />
              ))}
            </div>
          )}
        </PageContainer>
      </section>
    </div>
  );
}
