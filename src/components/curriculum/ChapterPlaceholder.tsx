import { CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { padNumber, type Chapter, type Module } from '../../data/curriculum/types';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';
import { CurriculumIcon } from './CurriculumIcon';
import { DifficultyBadge } from './DifficultyBadge';

export interface ChapterPlaceholderProps {
  module: Module;
  chapter: Chapter;
}

export function ChapterPlaceholder({ module, chapter }: ChapterPlaceholderProps) {
  const modLabel = padNumber(module.number);
  const chLabel = padNumber(chapter.number);

  return (
    <div className="space-y-6">
      <Card padding="lg" className="space-y-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-bp-primary/25 bg-bp-primary-soft text-bp-primary">
            <CurriculumIcon
              iconId={chapter.iconId ?? module.iconId}
              className="h-5 w-5"
            />
          </div>
          <Badge variant="primary">
            MOD {modLabel} · CH {chLabel}
          </Badge>
          <DifficultyBadge difficulty={chapter.difficulty} />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-bp-border bg-bp-surface-secondary px-2.5 py-0.5 font-mono text-[11px] text-bp-muted">
            <Clock className="h-3 w-3 text-bp-secondary" aria-hidden="true" />
            {chapter.estimatedDuration.label}
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-bp-text sm:text-3xl">
            {chapter.title}
          </h1>
          <p className="max-w-3xl text-[15px] leading-relaxed text-bp-muted sm:text-base">
            {chapter.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 border-t border-bp-border pt-6 md:grid-cols-12">
          <div className="space-y-3 md:col-span-8">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-bp-text">
              Learning Objectives
            </h2>
            <ul className="space-y-2.5">
              {chapter.learningObjectives.map((objective) => (
                <li
                  key={objective.id}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-bp-muted"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-bp-success"
                    aria-hidden="true"
                  />
                  <span>{objective.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-bp-text">
              Key Concepts
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {chapter.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-lg border border-bp-border bg-bp-surface-secondary px-2.5 py-1 font-mono text-xs text-bp-text"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Required Phase 2 Coming Soon Message */}
      <Card
        variant="dashed"
        padding="lg"
        className="bp-dot-bg text-center space-y-4"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-bp-primary/25 bg-bp-primary-soft text-bp-primary shadow-bp-sm">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="mx-auto max-w-xl space-y-2">
          <Badge variant="secondary">Interactive Chapter Preview</Badge>
          <p className="text-[15px] leading-relaxed font-medium text-bp-text">
            Your interactive learning experience is coming soon. This chapter will
            include detailed explanations, architecture diagrams, practical examples,
            and interactive simulations.
          </p>
        </div>
      </Card>
    </div>
  );
}
