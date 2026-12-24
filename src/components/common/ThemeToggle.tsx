import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { cn } from '../../utils/cn';

export interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      className={cn(
        'relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-bp-border bg-bp-surface text-bp-muted transition-all duration-150 hover:border-bp-border-strong hover:text-bp-text hover:bg-bp-surface-secondary cursor-pointer',
        className
      )}
    >
      <Sun
        className={cn(
          'h-[17px] w-[17px] transition-all duration-200',
          isDark ? 'scale-0 rotate-90 opacity-0 absolute' : 'scale-100 rotate-0 opacity-100'
        )}
        aria-hidden="true"
      />
      <Moon
        className={cn(
          'h-[17px] w-[17px] transition-all duration-200',
          isDark ? 'scale-100 rotate-0 opacity-100' : 'scale-0 -rotate-90 opacity-0 absolute'
        )}
        aria-hidden="true"
      />
    </button>
  );
}
