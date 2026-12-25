import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { padNumber, type Module } from '../../data/curriculum/types';
import { CurriculumIcon } from '../curriculum/CurriculumIcon';
import { DifficultyBadge } from '../curriculum/DifficultyBadge';
import { Card } from '../common/Card';
import { buttonClasses } from '../common/Button';

export interface ModuleCardProps {
  module: Module;
}

export function ModuleCard({ module }: ModuleCardProps) {
  const modLabel = padNumber(module.number);

  return (
    <Card
      interactive
      padding="md"
      className="flex h-full flex-col justify-between gap-5"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-bp-primary/25 bg-bp-primary-soft text-bp-primary">
              <CurriculumIcon iconId={module.iconId} className="h-[18px] w-[18px]" />
            </div>
            <span className="inline-flex items-center rounded-lg border border-bp-border bg-bp-surface-secondary px-2 py-0.5 font-mono text-[11px] font-semibold text-bp-muted">
              MOD {modLabel}
            </span>
          </div>
          <DifficultyBadge difficulty={module.difficulty} />
        </div>

        <div className="space-y-2">
          <h3 className="text-[17px] font-semibold leading-snug tracking-tight text-bp-text">
            {module.title}
          </h3>
          <p className="text-sm leading-relaxed text-bp-muted">
            {module.shortDescription}
          </p>
        </div>
      </div>

      <div className="space-y-4 border-t border-bp-border pt-4">
        <div className="flex items-center justify-between text-xs text-bp-muted">
          <span className="inline-flex items-center gap-1.5 font-mono">
            <BookOpen className="h-3.5 w-3.5 text-bp-primary" aria-hidden="true" />
            {module.chapterCount} {module.chapterCount === 1 ? 'chapter' : 'chapters'}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono">
            <Clock className="h-3.5 w-3.5 text-bp-secondary" aria-hidden="true" />
            {module.estimatedDuration.label}
          </span>
        </div>

        <Link
          to={`/learn?module=${module.id}`}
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
