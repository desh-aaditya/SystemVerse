import { cn } from '../../utils/cn';

export interface LessonProgressProps {
  completed: number;
  total: number;
  label?: string;
  compact?: boolean;
  className?: string;
}

export function LessonProgress({
  completed,
  total,
  label = 'Progress',
  compact = false,
  className,
}: LessonProgressProps) {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
        <span className="text-bp-muted">{label}</span>
        <span className="text-bp-text font-medium">
          {completed}/{total} ({percentage}%)
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        className={cn(
          'w-full overflow-hidden rounded-full bg-bp-surface-secondary',
          compact ? 'h-1.5' : 'h-2'
        )}
      >
        <div
          className="h-full rounded-full bg-bp-primary transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
