import type { Book } from '../../types';
import { Badge, getDifficultyBadgeVariant } from '../common/Badge';
import { Card } from '../common/Card';
import { cn } from '../../utils/cn';

export interface BookCardProps {
  book: Book;
}

const accentStyles: Record<
  Book['accent'],
  { bar: string; badge: string; gridTint: string }
> = {
  primary: {
    bar: 'bg-bp-primary',
    badge: 'text-bp-primary border-bp-primary/25 bg-bp-primary-soft',
    gridTint: 'border-bp-primary/20',
  },
  secondary: {
    bar: 'bg-bp-secondary',
    badge: 'text-bp-secondary border-bp-secondary/30 bg-bp-secondary-soft',
    gridTint: 'border-bp-secondary/25',
  },
  highlight: {
    bar: 'bg-bp-highlight',
    badge: 'text-bp-highlight border-bp-highlight/30 bg-bp-highlight-soft',
    gridTint: 'border-bp-highlight/25',
  },
  success: {
    bar: 'bg-bp-success',
    badge: 'text-bp-success border-bp-success/30 bg-bp-success-soft',
    gridTint: 'border-bp-success/25',
  },
};

export function BookCard({ book }: BookCardProps) {
  const accent = accentStyles[book.accent];

  return (
    <Card
      interactive
      padding="none"
      className="flex h-full flex-col overflow-hidden"
    >
      {/* Architectural Book Cover Placeholder */}
      <div className="relative h-44 border-b border-bp-border bg-bp-surface-secondary bp-grid-bg p-5 flex flex-col justify-between overflow-hidden">
        <div
          className={cn('absolute inset-y-0 left-0 w-1.5', accent.bar)}
          aria-hidden="true"
        />

        {/* Subtle geometric blueprint ornament */}
        <svg
          className="pointer-events-none absolute right-2 top-8 h-24 w-24 opacity-[0.12] text-bp-text"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <rect x="18" y="18" width="84" height="84" rx="8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="42" cy="42" r="10" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="78" cy="78" r="10" stroke="currentColor" strokeWidth="1.5" />
          <path d="M52 42H78V68" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>

        <div className="relative flex items-center justify-between gap-2 pl-2">
          <span
            className={cn(
              'rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider',
              accent.badge
            )}
          >
            {book.code}
          </span>
          <span className="font-mono text-[11px] text-bp-muted">{book.year}</span>
        </div>

        <div className="relative pl-2 pr-4">
          {book.editionNote && (
            <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.12em] text-bp-muted">
              {book.editionNote}
            </p>
          )}
          <h3 className="text-[16px] font-bold leading-snug tracking-tight text-bp-text line-clamp-2">
            {book.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-bp-muted">{book.author}</p>
        </div>
      </div>

      {/* Metadata & Summary */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="neutral" mono={false}>
              {book.category}
            </Badge>
            <Badge variant={getDifficultyBadgeVariant(book.difficulty)}>
              {book.difficulty}
            </Badge>
          </div>
          <p className="text-sm leading-relaxed text-bp-muted">{book.description}</p>
        </div>

        <div className="flex items-center justify-between border-t border-bp-border pt-3.5 text-xs">
          <span className="font-mono text-bp-muted">Recommended Reading</span>
          <span className={cn('rounded-full border px-2 py-0.5 font-mono text-[10px]', accent.gridTint, 'text-bp-muted')}>
            Reference
          </span>
        </div>
      </div>
    </Card>
  );
}
