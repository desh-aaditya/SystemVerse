import { ArrowDownWideNarrow, ArrowUpNarrowWide, RotateCcw, Search, X } from 'lucide-react';
import type { Difficulty } from '../../data/curriculum/types';
import { Button } from '../common/Button';
import { cn } from '../../utils/cn';

export type SortOrder = 'asc' | 'desc';

export interface CurriculumFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedDifficulty: 'All' | Difficulty;
  onDifficultyChange: (level: 'All' | Difficulty) => void;
  sortOrder: SortOrder;
  onSortOrderChange: (order: SortOrder) => void;
  hasActiveFilters: boolean;
  onReset: () => void;
}

const difficultyOptions: ReadonlyArray<'All' | Difficulty> = [
  'All',
  'Beginner',
  'Intermediate',
  'Advanced',
];

export function CurriculumFilters({
  searchQuery,
  onSearchChange,
  selectedDifficulty,
  onDifficultyChange,
  sortOrder,
  onSortOrderChange,
  hasActiveFilters,
  onReset,
}: CurriculumFiltersProps) {
  return (
    <div className="space-y-4 border-t border-bp-border pt-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        {/* Search Input */}
        <div className="relative w-full md:max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bp-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search modules by title or description…"
            aria-label="Search curriculum modules"
            className="h-10 w-full rounded-lg border border-bp-border bg-bp-surface pl-10 pr-9 text-sm text-bp-text placeholder:text-bp-muted/80 transition-colors hover:border-bp-border-strong focus:border-bp-primary focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-bp-muted transition-colors hover:bg-bp-surface-secondary hover:text-bp-text cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Sort & Reset Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSortOrderChange(sortOrder === 'asc' ? 'desc' : 'asc')}
            aria-label={`Sort by module number (${sortOrder === 'asc' ? 'ascending, click for descending' : 'descending, click for ascending'})`}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-bp-border bg-bp-surface px-3.5 font-mono text-xs font-medium text-bp-text transition-colors hover:border-bp-border-strong hover:bg-bp-surface-secondary cursor-pointer"
          >
            {sortOrder === 'asc' ? (
              <ArrowUpNarrowWide className="h-3.5 w-3.5 text-bp-primary" aria-hidden="true" />
            ) : (
              <ArrowDownWideNarrow className="h-3.5 w-3.5 text-bp-primary" aria-hidden="true" />
            )}
            <span>Module {sortOrder === 'asc' ? '01 → 13' : '13 → 01'}</span>
          </button>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onReset}
              leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
              className="h-10"
            >
              Clear filters
            </Button>
          )}
        </div>
      </div>

      {/* Difficulty Filter Pills */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter modules by difficulty"
      >
        {difficultyOptions.map((level) => {
          const isActive = selectedDifficulty === level;
          return (
            <button
              key={level}
              type="button"
              onClick={() => onDifficultyChange(level)}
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
    </div>
  );
}
