import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import {
  padNumber,
  type Chapter,
  type ModuleIconId,
} from '../../data/curriculum/types';
import { CurriculumIcon } from './CurriculumIcon';
import { DifficultyBadge } from './DifficultyBadge';

export interface ChapterCardProps {
  moduleId: string;
  moduleIconId: ModuleIconId;
  chapter: Chapter;
}

export function ChapterCard({
  moduleId,
  moduleIconId,
  chapter,
}: ChapterCardProps) {
  const chNum = padNumber(chapter.number);

  return (
    <Link
      to={`/learn/${moduleId}/${chapter.id}`}
      className="group block rounded-2xl border border-bp-border bg-bp-surface p-5 shadow-bp-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-bp-primary/50 hover:shadow-bp-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bp-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bp-bg"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4 min-w-0">
          <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl border border-bp-border bg-bp-surface-secondary font-mono text-xs font-bold text-bp-primary transition-colors group-hover:border-bp-primary/40 group-hover:bg-bp-primary-soft">
            {chNum}
          </div>

          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[16px] font-semibold leading-snug tracking-tight text-bp-text transition-colors group-hover:text-bp-primary">
                {chapter.title}
              </h3>
              <DifficultyBadge difficulty={chapter.difficulty} />
            </div>

            <p className="text-sm leading-relaxed text-bp-muted">
              {chapter.description}
            </p>

            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-bp-surface-secondary text-bp-muted">
                <CurriculumIcon
                  iconId={chapter.iconId ?? moduleIconId}
                  className="h-3.5 w-3.5"
                />
              </span>
              {chapter.keywords.slice(0, 4).map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-md bg-bp-surface-secondary px-2 py-0.5 font-mono text-[11px] text-bp-muted"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-row items-center justify-between gap-3 border-t border-bp-border pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-bp-muted whitespace-nowrap">
            <Clock className="h-3.5 w-3.5 text-bp-secondary" aria-hidden="true" />
            {chapter.estimatedDuration.label}
          </span>

          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-bp-primary transition-transform group-hover:translate-x-0.5 whitespace-nowrap">
            <span>Start Learning</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
