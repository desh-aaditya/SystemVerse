import { useState } from 'react';
import { Bookmark, ChevronDown } from 'lucide-react';
import type { KeyConcept } from '../../data/lessons/types';
import { cn } from '../../utils/cn';

export interface KeyConceptCardProps {
  concept: KeyConcept;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  highlighted?: boolean;
}

export function KeyConceptCard({
  concept,
  isBookmarked,
  onToggleBookmark,
  highlighted = false,
}: KeyConceptCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={cn(
        'rounded-xl border bg-bp-surface p-3 transition-colors',
        highlighted
          ? 'border-bp-primary/50 bg-bp-primary-soft/35'
          : 'border-bp-border hover:border-bp-border-strong'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="flex flex-1 flex-col items-start text-left gap-1 cursor-pointer"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-bp-text">{concept.term}</span>
            {concept.category && (
              <span className="rounded bg-bp-surface-secondary px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-bp-muted">
                {concept.category}
              </span>
            )}
          </div>
          <p className="text-[11.5px] leading-relaxed text-bp-muted">
            {concept.shortDefinition}
          </p>
        </button>

        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={onToggleBookmark}
            aria-pressed={isBookmarked}
            aria-label={
              isBookmarked
                ? `Remove bookmark for ${concept.term}`
                : `Bookmark ${concept.term}`
            }
            title={isBookmarked ? 'Bookmarked' : 'Bookmark concept'}
            className={cn(
              'inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors cursor-pointer',
              isBookmarked
                ? 'bg-bp-highlight-soft text-bp-highlight'
                : 'text-bp-muted hover:bg-bp-surface-secondary hover:text-bp-text'
            )}
          >
            <Bookmark
              className="h-3.5 w-3.5"
              fill={isBookmarked ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={`${open ? 'Collapse' : 'Expand'} explanation for ${concept.term}`}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-bp-muted transition-colors hover:bg-bp-surface-secondary hover:text-bp-text cursor-pointer"
          >
            <ChevronDown
              className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-180')}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {open && (
        <p className="mt-2.5 border-t border-bp-border pt-2.5 text-[11.5px] leading-relaxed text-bp-text">
          {concept.explanation}
        </p>
      )}
    </div>
  );
}
