import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

export type BadgeVariant =
  | 'neutral'
  | 'primary'
  | 'secondary'
  | 'highlight'
  | 'success'
  | 'error'
  | 'outline';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  mono?: boolean;
  children: ReactNode;
}

const badgeVariants: Record<BadgeVariant, string> = {
  neutral: 'bg-bp-surface-secondary text-bp-muted border-bp-border',
  primary: 'bg-bp-primary-soft text-bp-primary border-bp-primary/25',
  secondary: 'bg-bp-secondary-soft text-bp-secondary border-bp-secondary/30',
  highlight: 'bg-bp-highlight-soft text-bp-highlight border-bp-highlight/30',
  success: 'bg-bp-success-soft text-bp-success border-bp-success/30',
  error: 'bg-bp-error-soft text-bp-error border-bp-error/30',
  outline: 'bg-transparent text-bp-muted border-bp-border-strong',
};

export function Badge({
  variant = 'neutral',
  mono = true,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium leading-5 tracking-wide whitespace-nowrap',
        mono && 'font-mono',
        badgeVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export function getDifficultyBadgeVariant(difficulty: 'Beginner' | 'Intermediate' | 'Advanced'): BadgeVariant {
  switch (difficulty) {
    case 'Beginner':
      return 'success';
    case 'Intermediate':
      return 'primary';
    case 'Advanced':
      return 'highlight';
  }
}
