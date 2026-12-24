import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, List } from 'lucide-react';
import { padNumber, type ChapterReference } from '../../data/curriculum/types';
import { buttonClasses } from '../common/Button';

export interface ChapterNavigationProps {
  currentModuleId: string;
  previous: ChapterReference | null;
  next: ChapterReference | null;
}

export function ChapterNavigation({
  currentModuleId,
  previous,
  next,
}: ChapterNavigationProps) {
  return (
    <nav
      aria-label="Chapter navigation"
      className="border-t border-bp-border pt-8 space-y-4"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {previous ? (
          <Link
            to={`/learn/${previous.moduleId}/${previous.chapter.id}`}
            className="group flex flex-col gap-1.5 rounded-2xl border border-bp-border bg-bp-surface p-5 transition-all hover:border-bp-primary/50 hover:shadow-bp-sm"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-bp-muted">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              Previous Chapter
              {previous.moduleId !== currentModuleId && (
                <span>· Mod {padNumber(previous.moduleNumber)}</span>
              )}
            </span>
            <span className="text-sm font-semibold text-bp-text group-hover:text-bp-primary">
              {padNumber(previous.chapter.number)}. {previous.chapter.title}
            </span>
            {previous.moduleId !== currentModuleId && (
              <span className="text-xs text-bp-muted">{previous.moduleTitle}</span>
            )}
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next ? (
          <Link
            to={`/learn/${next.moduleId}/${next.chapter.id}`}
            className="group flex flex-col items-start gap-1.5 rounded-2xl border border-bp-border bg-bp-surface p-5 text-left transition-all hover:border-bp-primary/50 hover:shadow-bp-sm sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-bp-muted">
              Next Chapter
              {next.moduleId !== currentModuleId && (
                <span>· Mod {padNumber(next.moduleNumber)}</span>
              )}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
            <span className="text-sm font-semibold text-bp-text group-hover:text-bp-primary">
              {padNumber(next.chapter.number)}. {next.chapter.title}
            </span>
            {next.moduleId !== currentModuleId && (
              <span className="text-xs text-bp-muted">{next.moduleTitle}</span>
            )}
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}
      </div>

      <div className="flex justify-center pt-2">
        <Link
          to={`/learn/${currentModuleId}`}
          className={buttonClasses({ variant: 'ghost', size: 'sm' })}
        >
          <List className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Module Chapters</span>
        </Link>
      </div>
    </nav>
  );
}
