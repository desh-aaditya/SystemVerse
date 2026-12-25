import { Link } from 'react-router-dom';
import { PageContainer } from './PageContainer';

const platformLinks = [
  { label: 'Home', to: '/' },
  { label: 'Learn', to: '/learn' },
  { label: 'System Design Lab', to: '/lab' },
  { label: 'Challenges', to: '/challenges' },
  { label: 'Books', to: '/books' },
];

const trackLinks = [
  { label: 'Foundations & Networking', to: '/learn?module=foundations-of-system-design' },
  { label: 'Databases & Caching', to: '/learn?module=databases-and-data-storage' },
  { label: 'Distributed Systems', to: '/learn?module=distributed-systems' },
  { label: 'Cloud & Patterns', to: '/learn?module=advanced-system-design-patterns' },
];

const roadmapLinks = [
  { label: 'Interactive Lessons', status: 'Phase 3' },
  { label: 'Animation Engine', status: 'Phase 4' },
  { label: 'Architecture Lab', status: 'Phase 5' },
  { label: 'Auth & Simulation', status: 'Phase 6' },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-bp-border bg-bp-surface">
      <PageContainer className="py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <img
                src="/icons/logo.svg"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg shadow-bp-sm"
              />
              <span className="text-[15px] font-bold tracking-tight text-bp-text">
                SystemVerse
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-bp-muted">
              An interactive engineering platform to master distributed systems and scalable
              software architecture.
            </p>
            <p className="font-mono text-xs font-medium tracking-wider text-bp-primary">
              Learn. Design. Simulate.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-bp-text">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5">
              {platformLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-bp-muted transition-colors hover:text-bp-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-bp-text">
              Curriculum Tracks
            </h3>
            <ul className="mt-4 space-y-2.5">
              {trackLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-bp-muted transition-colors hover:text-bp-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-bp-text">
              Roadmap
            </h3>
            <ul className="mt-4 space-y-2.5">
              {roadmapLinks.map((item) => (
                <li key={item.label} className="flex items-center justify-between gap-2 text-sm">
                  <span className="text-bp-muted">{item.label}</span>
                  <span className="rounded-md border border-bp-border bg-bp-surface-secondary px-1.5 py-0.5 font-mono text-[10px] text-bp-muted">
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-bp-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-bp-muted">
            &copy; {new Date().getFullYear()} SystemVerse. Phase 3 — Interactive Learning
            Experience.
          </p>
          <div className="flex items-center gap-3 font-mono text-[11px] text-bp-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-bp-success" aria-hidden="true" />
              BLUEPRINT STUDIO
            </span>
            <span aria-hidden="true">·</span>
            <span>v0.3.0</span>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
