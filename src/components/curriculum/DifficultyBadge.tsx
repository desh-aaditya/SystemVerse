import { Badge, getDifficultyBadgeVariant } from '../common/Badge';
import type { Difficulty } from '../../data/curriculum/types';

export interface DifficultyBadgeProps {
  difficulty: Difficulty;
  className?: string;
}

export function DifficultyBadge({ difficulty, className }: DifficultyBadgeProps) {
  return (
    <Badge
      variant={getDifficultyBadgeVariant(difficulty)}
      className={className}
    >
      {difficulty}
    </Badge>
  );
}
