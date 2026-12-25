import { ArrowLeft, ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { padNumber, type ChapterReference } from '../../data/curriculum/types';
import { buttonClasses } from '../common/Button';
import { cn } from '../../utils/cn';

export interface LessonNavigationProps {
  currentChapterIndex: number;
  moduleChapterCount: number;
  moduleCompleted: number;
  isCompleted: boolean;
  previous: ChapterReference | null;
  next: ChapterReference | null;
  onNavigate: (moduleId: string, chapterId: string) => void;
  onToggleComplete: () => void;
  onContinueNext: () => void;
}

export function LessonNavigation({
  currentChapterIndex,
  moduleChapterCount,
  moduleCompleted,
  isCompleted,
  previous,
  next,
  onNavigate,
  onToggleComplete,
  onContinueNext,
}: LessonNavigationProps) {
  const pct =
    moduleChapterCount === 0
      ? 0
      : Math.round((moduleCompleted / moduleChapterCount) * 100);

  return (
    <div className="shrink-0 border-t border-bp-border bg-bp-surface px-3 py-2.5 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        {/* Previous */}
        <div className="flex items-center">
          <button
            type="button"
            disabled={!previous}
            onClick={() =>
              previous && onNavigate(previous.moduleId, previous.chapter.id)
            }
            aria-label={
              previous
                ? `Previous chapter: ${previous.chapter.title}`
                : 'No previous chapter'
            }
            className={buttonClasses({
              variant: 'outline',
              size: 'sm',
              className: 'h-9 px-3 text-xs sm:text-[13px]',
            })}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Previous</span>
          </button>
        </div>

        {/* Center Progress & Complete Toggle */}
        <div className="flex flex-1 items-center justify-center gap-3 min-w-0">
          <div className="hidden md:flex items-center gap-2.5 min-w-[160px] max-w-[240px] flex-1">
            <span className="font-mono text-[11px] text-bp-muted whitespace-nowrap">
              Ch {padNumber(currentChapterIndex + 1)}/{padNumber(moduleChapterCount)}
            </span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-bp-surface-secondary">
              <div
                className="h-full rounded-full bg-bp-success transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="font-mono text-[11px] font-medium text-bp-text whitespace-nowrap">
              {pct}%
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleComplete}
            aria-pressed={isCompleted}
            className={cn(
              'inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer',
              isCompleted
                ? 'border-bp-success/40 bg-bp-success-soft text-bp-success hover:bg-bp-success/20'
                : 'border-bp-border bg-bp-surface-secondary text-bp-text hover:border-bp-primary hover:text-bp-primary'
            )}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Completed</span>
              </>
            ) : (
              <>
                <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mark Completed</span>
              </>
            )}
          </button>
        </div>

        {/* Next / Continue */}
        <div className="flex items-center">
          <button
            type="button"
            disabled={!next}
            onClick={onContinueNext}
            aria-label={
              next ? `Next chapter: ${next.chapter.title}` : 'Reached final chapter'
            }
            className={buttonClasses({
              variant: 'primary',
              size: 'sm',
              className: 'h-9 px-3 text-xs sm:text-[13px]',
            })}
          >
            <span className="hidden sm:inline">
              {isCompleted ? 'Next Lesson' : 'Continue Learning'}
            </span>
            <span className="sm:hidden">Next</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
