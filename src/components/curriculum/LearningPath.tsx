import { ArrowRight } from 'lucide-react';
import {
  difficultyOrder,
  difficultyTrackMeta,
} from '../../data/curriculum/modules';
import type { Difficulty, Module } from '../../data/curriculum/types';
import { ModuleCard } from '../cards/ModuleCard';
import { DifficultyBadge } from './DifficultyBadge';
import { cn } from '../../utils/cn';

export interface LearningPathProps {
  modules: Module[];
}

const trackAccentBorder: Record<Difficulty, string> = {
  Beginner: 'border-bp-success/35 bg-bp-success',
  Intermediate: 'border-bp-primary/35 bg-bp-primary',
  Advanced: 'border-bp-highlight/40 bg-bp-highlight',
};

const trackStepTone: Record<Difficulty, string> = {
  Beginner: 'text-bp-success',
  Intermediate: 'text-bp-primary',
  Advanced: 'text-bp-highlight',
};

export function LearningPath({ modules }: LearningPathProps) {
  const grouped = difficultyOrder
    .map((level) => ({
      level,
      meta: difficultyTrackMeta[level],
      items: modules.filter((mod) => mod.difficulty === level),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <div className="space-y-14">
      {/* Visual Progression Bar */}
      <div
        aria-label="Difficulty-based learning path progression"
        className="grid grid-cols-1 gap-3 rounded-2xl border border-bp-border bg-bp-surface p-4 shadow-bp-sm md:grid-cols-3 md:gap-4"
      >
        {grouped.map((group, idx) => {
          const totalChapters = group.items.reduce((sum, m) => sum + m.chapterCount, 0);
          return (
            <a
              key={group.level}
              href={`#track-${group.level.toLowerCase()}`}
              className="group relative flex items-center justify-between rounded-xl border border-bp-border bg-bp-surface-secondary/60 px-4 py-3 transition-colors hover:border-bp-border-strong hover:bg-bp-surface"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      'font-mono text-[10px] font-semibold tracking-wider',
                      trackStepTone[group.level]
                    )}
                  >
                    {group.meta.step}
                  </span>
                  <span className="font-mono text-[10px] text-bp-muted">
                    · {group.items.length} mods
                  </span>
                </div>
                <p className="truncate text-sm font-semibold text-bp-text">
                  {group.meta.title}
                </p>
                <p className="font-mono text-[11px] text-bp-muted">
                  {totalChapters} chapters
                </p>
              </div>
              {idx < grouped.length - 1 ? (
                <ArrowRight
                  className="hidden h-4 w-4 shrink-0 text-bp-muted transition-transform group-hover:translate-x-0.5 md:block"
                  aria-hidden="true"
                />
              ) : (
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-bp-highlight"
                  aria-hidden="true"
                />
              )}
            </a>
          );
        })}
      </div>

      {/* Grouped Tracks */}
      <div className="space-y-14">
        {grouped.map((group) => {
          const firstNum = group.items[0]?.number;
          const lastNum = group.items[group.items.length - 1]?.number;
          const trackChapters = group.items.reduce((sum, m) => sum + m.chapterCount, 0);

          return (
            <section
              key={group.level}
              id={`track-${group.level.toLowerCase()}`}
              aria-labelledby={`track-heading-${group.level.toLowerCase()}`}
              className="scroll-mt-24 space-y-6"
            >
              <div className="flex flex-col gap-3 border-b border-bp-border pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-start gap-3.5 max-w-2xl">
                  <span
                    className={cn(
                      'mt-1 h-10 w-1 shrink-0 rounded-full border',
                      trackAccentBorder[group.level]
                    )}
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          'font-mono text-xs font-semibold uppercase tracking-[0.12em]',
                          trackStepTone[group.level]
                        )}
                      >
                        {group.meta.step}
                      </span>
                      <DifficultyBadge difficulty={group.level} />
                      <span className="font-mono text-[11px] text-bp-muted">
                        Modules {String(firstNum).padStart(2, '0')}–
                        {String(lastNum).padStart(2, '0')}
                      </span>
                    </div>
                    <h2
                      id={`track-heading-${group.level.toLowerCase()}`}
                      className="text-xl font-bold tracking-tight text-bp-text sm:text-2xl"
                    >
                      {group.meta.subtitle}
                    </h2>
                    <p className="text-sm leading-relaxed text-bp-muted">
                      {group.meta.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs text-bp-muted shrink-0">
                  <span>{group.items.length} modules</span>
                  <span aria-hidden="true">·</span>
                  <span>{trackChapters} chapters</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {group.items.map((module) => (
                  <ModuleCard key={module.id} module={module} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
