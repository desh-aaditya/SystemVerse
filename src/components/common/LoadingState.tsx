import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface LoadingStateProps {
  label?: string;
  description?: string;
  className?: string;
  fullPage?: boolean;
}

export function LoadingState({
  label = 'Loading blueprint…',
  description,
  className,
  fullPage = false,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex flex-col items-center justify-center gap-3 text-center',
        fullPage ? 'min-h-[55vh] px-6 py-16' : 'py-12 px-4',
        className
      )}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-bp-border bg-bp-surface text-bp-primary shadow-bp-sm">
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
      </div>
      <div className="space-y-1">
        <p className="font-mono text-sm font-medium text-bp-text">{label}</p>
        {description && <p className="text-sm text-bp-muted">{description}</p>}
      </div>
    </div>
  );
}
