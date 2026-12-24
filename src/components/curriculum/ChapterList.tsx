import type { Module } from '../../data/curriculum/types';
import { ChapterCard } from './ChapterCard';

export interface ChapterListProps {
  module: Module;
}

export function ChapterList({ module }: ChapterListProps) {
  return (
    <section aria-labelledby="module-chapters-heading" className="space-y-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between border-b border-bp-border pb-4">
        <div>
          <h2
            id="module-chapters-heading"
            className="text-xl font-bold tracking-tight text-bp-text"
          >
            Chapters in This Module
          </h2>
          <p className="mt-1 text-sm text-bp-muted">
            Select any chapter below to inspect its learning objectives and planned scope.
          </p>
        </div>
        <span className="font-mono text-xs font-medium text-bp-muted">
          {module.chapterCount} {module.chapterCount === 1 ? 'chapter' : 'chapters'} ·{' '}
          {module.estimatedDuration.label}
        </span>
      </div>

      <div className="space-y-3.5">
        {module.chapters.map((chapter) => (
          <ChapterCard
            key={chapter.id}
            moduleId={module.id}
            moduleIconId={module.iconId}
            chapter={chapter}
          />
        ))}
      </div>
    </section>
  );
}
