import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Grid2X2 } from 'lucide-react';
import { padNumber, type Module } from '../../data/curriculum/types';
import { buttonClasses } from '../common/Button';

export interface ModuleNavigationProps {
  previous: Module | null;
  next: Module | null;
}

export function ModuleNavigation({ previous, next }: ModuleNavigationProps) {
  return (
    <nav
      aria-label="Module navigation"
      className="border-t border-bp-border pt-8 space-y-4"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {previous ? (
          <Link
            to={`/learn/${previous.id}`}
            className="group flex flex-col gap-1.5 rounded-2xl border border-bp-border bg-bp-surface p-5 transition-all hover:border-bp-primary/50 hover:shadow-bp-sm"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-bp-muted">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              Previous Module · {padNumber(previous.number)}
            </span>
            <span className="text-sm font-semibold text-bp-text group-hover:text-bp-primary">
              {previous.title}
            </span>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next ? (
          <Link
            to={`/learn/${next.id}`}
            className="group flex flex-col items-start gap-1.5 rounded-2xl border border-bp-border bg-bp-surface p-5 text-left transition-all hover:border-bp-primary/50 hover:shadow-bp-sm sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-bp-muted">
              Next Module · {padNumber(next.number)}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
            <span className="text-sm font-semibold text-bp-text group-hover:text-bp-primary">
              {next.title}
            </span>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}
      </div>

      <div className="flex justify-center pt-2">
        <Link
          to="/learn"
          className={buttonClasses({ variant: 'ghost', size: 'sm' })}
        >
          <Grid2X2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Curriculum Modules</span>
        </Link>
      </div>
    </nav>
  );
}
