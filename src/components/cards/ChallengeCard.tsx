import { Activity, Clock } from 'lucide-react';
import type { Challenge } from '../../types';
import { Badge, getDifficultyBadgeVariant } from '../common/Badge';
import { Card } from '../common/Card';

export interface ChallengeCardProps {
  challenge: Challenge;
}

export function ChallengeCard({ challenge }: ChallengeCardProps) {
  return (
    <Card
      interactive
      padding="md"
      className="flex h-full flex-col justify-between gap-5"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold text-bp-primary">
            {challenge.code}
          </span>
          <Badge variant={getDifficultyBadgeVariant(challenge.difficulty)}>
            {challenge.difficulty}
          </Badge>
        </div>

        <div className="space-y-2">
          <h3 className="text-[18px] font-semibold leading-snug tracking-tight text-bp-text">
            {challenge.title}
          </h3>
          <p className="text-sm leading-relaxed text-bp-muted">
            {challenge.description}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-bp-border bg-bp-surface-secondary/70 px-3 py-2 font-mono text-[11px] text-bp-muted">
          <Activity className="h-3.5 w-3.5 shrink-0 text-bp-secondary" aria-hidden="true" />
          <span className="truncate">{challenge.scaleTarget}</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {challenge.focusAreas.map((area) => (
            <span
              key={area}
              className="rounded-md bg-bp-surface-secondary px-2 py-0.5 font-mono text-[11px] text-bp-muted"
            >
              {area}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-bp-border pt-4">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-bp-muted">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {challenge.estimatedTime}
        </span>
        <Badge variant="outline">Coming in next phase</Badge>
      </div>
    </Card>
  );
}
