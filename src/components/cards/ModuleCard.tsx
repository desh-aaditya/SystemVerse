import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import type { CurriculumModule } from '../../types';
import { Badge, getDifficultyBadgeVariant } from '../common/Badge';
import { Card } from '../common/Card';
import { buttonClasses } from '../common/Button';

export interface ModuleCardProps {
  module: CurriculumModule;
}

export function ModuleCard({ module }: ModuleCardProps) {
  return (
    <Card
      interactive
      padding="md"
      className="flex h-full flex-col justify-between gap-5"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-lg border border-bp-border bg-bp-surface-secondary px-2.5 py-1 font-mono text-xs font-semibold text-bp-primary">
            MOD {module.number}
          </span>
          <Badge variant={getDifficultyBadgeVariant(module.difficulty)}>
            {module.difficulty}
          </Badge>
        </div>

        <div className="space-y-2">
          <h3 className="text-[17px] font-semibold leading-snug tracking-tight text-bp-text">
            {module.title}
          </h3>
          <p className="text-sm leading-relaxed text-bp-muted">
            {module.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {module.topics.slice(0, 3).map((topic) => (
            <span
              key={topic}
              className="rounded-md bg-bp-surface-secondary px-2 py-0.5 font-mono text-[11px] text-bp-muted"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-4 border-t border-bp-border pt-4">
        <div className="flex items-center justify-between text-xs text-bp-muted">
          <span className="inline-flex items-center gap-1.5 font-mono">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            {module.chaptersCount} chapters
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {module.estimatedTime}
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="text-bp-muted">Progress</span>
            <span className="text-bp-text">{module.progress}%</span>
          </div>
          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-bp-surface-secondary"
            role="progressbar"
            aria-valuenow={module.progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${module.title} progress`}
          >
            <div
              className="h-full rounded-full bg-bp-primary transition-all duration-300"
              style={{ width: `${module.progress}%` }}
            />
          </div>
        </div>

        <Link
          to={`/learn/${module.slug}`}
          className={buttonClasses({
            variant: 'outline',
            size: 'sm',
            className: 'w-full justify-between',
          })}
        >
          <span>Explore Module</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
