import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, ChevronRight, Clock } from 'lucide-react';
import { padNumber, type Module } from '../../data/curriculum/types';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';
import { CurriculumIcon } from './CurriculumIcon';
import { DifficultyBadge } from './DifficultyBadge';

export interface ModuleHeaderProps {
  module: Module;
}

export function ModuleHeader({ module }: ModuleHeaderProps) {
  const modLabel = padNumber(module.number);

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-bp-muted">
        <Link to="/" className="transition-colors hover:text-bp-primary">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-bp-border-strong" aria-hidden="true" />
        <Link to="/learn" className="transition-colors hover:text-bp-primary">
          Learn
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-bp-border-strong" aria-hidden="true" />
        <span className="font-medium text-bp-text" aria-current="page">
          Module {modLabel}
        </span>
      </nav>

      {/* Main Module Summary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-4 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-bp-primary/25 bg-bp-primary-soft text-bp-primary">
              <CurriculumIcon iconId={module.iconId} className="h-5 w-5" />
            </div>
            <Badge variant="primary">MODULE {modLabel}</Badge>
            <DifficultyBadge difficulty={module.difficulty} />
          </div>

          <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-bp-text sm:text-4xl">
            {module.title}
          </h1>

          <p className="max-w-3xl text-[15px] leading-relaxed text-bp-muted sm:text-base">
            {module.description}
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-2 font-mono text-xs text-bp-muted">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-bp-primary" aria-hidden="true" />
              {module.chapterCount} {module.chapterCount === 1 ? 'chapter' : 'chapters'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-bp-secondary" aria-hidden="true" />
              Estimated {module.estimatedDuration.label}
            </span>
          </div>
        </div>

        {/* Learning Objectives Card */}
        <Card padding="md" className="lg:col-span-4 space-y-3.5">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-bp-text">
            Learning Objectives
          </h2>
          <ul className="space-y-2.5">
            {module.learningObjectives.map((objective) => (
              <li
                key={objective.id}
                className="flex items-start gap-2.5 text-sm leading-snug text-bp-muted"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-bp-success"
                  aria-hidden="true"
                />
                <span>{objective.text}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
