import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className,
  as = 'h2',
}: SectionHeadingProps) {
  const HeadingTag = as;
  const isCentered = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        isCentered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
        className
      )}
    >
      <div className={cn('space-y-3', isCentered ? 'max-w-2xl' : 'max-w-2xl')}>
        {eyebrow && (
          <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-bp-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-bp-secondary" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <HeadingTag
          className={cn(
            'font-bold tracking-tight text-bp-text',
            as === 'h1' && 'text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12]',
            as === 'h2' && 'text-2xl sm:text-3xl leading-[1.2]',
            as === 'h3' && 'text-xl sm:text-2xl leading-[1.25]'
          )}
        >
          {title}
        </HeadingTag>
        {description && (
          <p className="text-[15px] sm:text-base leading-relaxed text-bp-muted">
            {description}
          </p>
        )}
      </div>
      {action && !isCentered && <div className="shrink-0">{action}</div>}
    </div>
  );
}
