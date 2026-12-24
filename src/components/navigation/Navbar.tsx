import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, User, X } from 'lucide-react';
import { PageContainer } from '../layout/PageContainer';
import { ThemeToggle } from '../common/ThemeToggle';
import { buttonClasses } from '../common/Button';
import { cn } from '../../utils/cn';

const navItems = [
  { label: 'Home', to: '/', end: true },
  { label: 'Learn', to: '/learn', end: false },
  { label: 'System Design Lab', to: '/lab', end: false },
  { label: 'Challenges', to: '/challenges', end: false },
  { label: 'Books', to: '/books', end: false },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className="sticky top-0 z-50 border-b border-bp-border backdrop-blur-md"
      style={{ backgroundColor: 'var(--bp-nav-bg)' }}
    >
      <PageContainer>
        <nav
          aria-label="Primary navigation"
          className="flex h-16 items-center justify-between gap-4"
        >
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
          >
            <img
              src="/icons/logo.svg"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 rounded-lg shadow-bp-sm"
            />
            <div className="flex flex-col leading-none">
              <span className="text-[15px] font-bold tracking-tight text-bp-text">
                Designed to Scale
              </span>
              <span className="hidden sm:block mt-0.5 font-mono text-[10px] tracking-wider text-bp-muted">
                Learn. Design. Simulate.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150',
                    isActive
                      ? 'bg-bp-primary-soft text-bp-primary'
                      : 'text-bp-muted hover:bg-bp-surface-secondary hover:text-bp-text'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle />

            <Link
              to="/sign-in"
              className={buttonClasses({
                variant: 'outline',
                size: 'sm',
                className: 'hidden sm:inline-flex',
              })}
            >
              Sign In
            </Link>

            <Link
              to="/sign-in"
              title="Profile (authentication coming in a future phase)"
              aria-label="User profile placeholder — opens sign in placeholder page"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-bp-border bg-bp-surface-secondary text-bp-muted transition-colors hover:border-bp-primary hover:text-bp-primary"
            >
              <User className="h-4 w-4" aria-hidden="true" />
            </Link>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-bp-border bg-bp-surface text-bp-text transition-colors hover:bg-bp-surface-secondary lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Panel */}
        {mobileOpen && (
          <div
            id="mobile-nav-menu"
            className="border-t border-bp-border py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-bp-primary-soft text-bp-primary'
                        : 'text-bp-muted hover:bg-bp-surface-secondary hover:text-bp-text'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-bp-border pt-4">
              <Link
                to="/sign-in"
                className={buttonClasses({
                  variant: 'primary',
                  size: 'sm',
                  className: 'flex-1',
                })}
              >
                Sign In
              </Link>
              <Link
                to="/sign-in"
                aria-label="User profile placeholder"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-bp-border bg-bp-surface-secondary text-bp-muted"
              >
                <User className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </PageContainer>
    </header>
  );
}
