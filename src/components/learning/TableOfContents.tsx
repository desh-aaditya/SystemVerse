import { cn } from '../../utils/cn';

export interface TocItem {
  id: string;
  label: string;
}

export interface TableOfContentsProps {
  items: TocItem[];
  activeId?: string;
  onSelect: (id: string) => void;
}

export function TableOfContents({
  items,
  activeId,
  onSelect,
}: TableOfContentsProps) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Lesson table of contents" className="space-y-1">
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className={cn(
              'block w-full truncate rounded-lg border-l-2 px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer',
              isActive
                ? 'border-bp-primary bg-bp-primary-soft text-bp-primary font-medium'
                : 'border-transparent text-bp-muted hover:bg-bp-surface-secondary hover:text-bp-text'
            )}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
