import { BookOpen, Clock, Compass, Layers } from 'lucide-react';
import type { CurriculumStats } from '../../data/curriculum/types';
import { SectionHeading } from '../common/SectionHeading';

export interface CurriculumOverviewProps {
  stats: CurriculumStats;
}

export function CurriculumOverview({ stats }: CurriculumOverviewProps) {
  const metricCards = [
    {
      label: 'Learning Modules',
      value: String(stats.totalModules),
      sub: 'Sequenced units',
      icon: Layers,
      accent: 'text-bp-primary',
    },
    {
      label: 'Total Chapters',
      value: String(stats.totalChapters),
      sub: 'Dynamically counted',
      icon: BookOpen,
      accent: 'text-bp-secondary',
    },
    {
      label: 'Difficulty Levels',
      value: String(stats.difficultyLevels),
      sub: 'Beginner to Advanced',
      icon: Compass,
      accent: 'text-bp-success',
    },
    {
      label: 'Estimated Study',
      value: stats.totalDurationLabel,
      sub: 'Structured path',
      icon: Clock,
      accent: 'text-bp-highlight',
    },
  ];

  return (
    <div className="space-y-8">
      <SectionHeading
        as="h1"
        eyebrow="Structured Curriculum"
        title="Master System Design"
        description="Explore the principles, technologies, and architectural patterns behind scalable modern systems. Follow a structured learning path from fundamentals to advanced real-world architectures."
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {metricCards.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-xl border border-bp-border bg-bp-surface p-4 shadow-bp-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-bp-muted">
                  {item.label}
                </span>
                <Icon className={`h-4 w-4 shrink-0 ${item.accent}`} aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-bp-text">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-bp-muted">{item.sub}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
