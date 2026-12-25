import { CheckCircle2, Circle, FileText } from 'lucide-react';
import { padNumber, type Chapter } from '../../data/curriculum/types';
import { hasAuthoredLesson } from '../../data/lessons';
import { cn } from '../../utils/cn';

export interface ChapterNavigationItemProps {
  moduleId: string;
  chapter: Chapter;
  isActive: boolean;
  isCompleted: boolean;
  onSelect: (moduleId: string, chapterId: string) => void;
}

export function ChapterNavigationItem({
  moduleId,
  chapter,
  isActive,
  isCompleted,
  onSelect,
}: ChapterNavigationItemProps) {
  const hasContent = hasAuthoredLesson(moduleId, chapter.id);

  return (
    <button
      type="button"
      onClick={() => onSelect(moduleId, chapter.id)}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'group flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer',
        isActive
          ? 'bg-bp-primary-soft text-bp-primary'
          : 'text-bp-muted hover:bg-bp-surface-secondary hover:text-bp-text'
      )}
    >
      <span className="mt-0.5 shrink-0">
        {isCompleted ? (
          <CheckCircle2
            className="h-3.5 w-3.5 text-bp-success"
            aria-label="Completed"
          />
        ) : (
          <Circle
            className={cn(
              'h-3.5 w-3.5',
              isActive ? 'text-bp-primary' : 'text-bp-border-strong'
            )}
            aria-hidden="true"
          />
        )}
      </span>

      <span className="min-w-0 flex-1 space-y-0.5">
        <span
          className={cn(
            'block text-xs leading-snug',
            isActive ? 'font-semibold text-bp-primary' : 'font-medium text-bp-text'
          )}
        >
          <span className="font-mono text-[10px] opacity-75 mr-1">
            {padNumber(chapter.number)}.
          </span>
          {chapter.title}
        </span>

        <span className="flex items-center gap-1.5 font-mono text-[10px] text-bp-muted">
          <span>{chapter.estimatedDuration.label}</span>
          {hasContent && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-0.5 text-bp-secondary">
                <FileText className="h-2.5 w-2.5" aria-hidden="true" />
                Lesson
              </span>
            </>
          )}
        </span>
      </span>
    </button>
  );
}
