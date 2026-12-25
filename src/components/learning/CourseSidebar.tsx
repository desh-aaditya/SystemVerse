import { useMemo, useState } from 'react';
import { PanelLeftClose, Search, X } from 'lucide-react';
import type { Module } from '../../data/curriculum/types';
import { LessonProgress } from './LessonProgress';
import { ModuleAccordion } from './ModuleAccordion';

export interface CourseSidebarProps {
  modules: Module[];
  activeModuleId: string;
  activeChapterId: string;
  expandedModuleIds: Set<string>;
  onToggleModule: (moduleId: string) => void;
  onSelectChapter: (moduleId: string, chapterId: string) => void;
  getModuleProgress: (moduleId: string) => {
    completed: number;
    total: number;
    percentage: number;
  };
  overallProgress: {
    completed: number;
    total: number;
    percentage: number;
  };
  isChapterCompleted: (moduleId: string, chapterId: string) => boolean;
  onCollapse: () => void;
}

export function CourseSidebar({
  modules,
  activeModuleId,
  activeChapterId,
  expandedModuleIds,
  onToggleModule,
  onSelectChapter,
  getModuleProgress,
  overallProgress,
  isChapterCompleted,
  onCollapse,
}: CourseSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return modules.map((mod) => ({ module: mod, chapters: mod.chapters }));
    }

    return modules
      .map((mod) => {
        const modMatches =
          mod.title.toLowerCase().includes(q) ||
          mod.shortDescription.toLowerCase().includes(q);
        if (modMatches) {
          return { module: mod, chapters: mod.chapters };
        }
        const matchedChapters = mod.chapters.filter(
          (ch) =>
            ch.title.toLowerCase().includes(q) ||
            ch.keywords.some((k) => k.toLowerCase().includes(q))
        );
        if (matchedChapters.length > 0) {
          return { module: mod, chapters: matchedChapters };
        }
        return null;
      })
      .filter((entry): entry is { module: Module; chapters: Module['chapters'] } =>
        Boolean(entry)
      );
  }, [modules, searchQuery]);

  const isSearching = searchQuery.trim() !== '';

  return (
    <aside
      aria-label="Course curriculum navigation"
      className="flex h-full flex-col border-r border-bp-border bg-bp-surface"
    >
      {/* Header */}
      <div className="shrink-0 space-y-3 border-b border-bp-border p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-bp-text">
              Curriculum
            </h2>
            <p className="text-[11px] text-bp-muted">
              {modules.length} modules · {overallProgress.total} chapters
            </p>
          </div>
          <button
            type="button"
            onClick={onCollapse}
            aria-label="Collapse course sidebar"
            title="Collapse sidebar"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-bp-border text-bp-muted transition-colors hover:bg-bp-surface-secondary hover:text-bp-text cursor-pointer"
          >
            <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <LessonProgress
          completed={overallProgress.completed}
          total={overallProgress.total}
          label="Overall Progress"
          compact
        />

        {/* Search Modules & Chapters */}
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-bp-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search modules or chapters…"
            aria-label="Search modules and chapters"
            className="h-9 w-full rounded-lg border border-bp-border bg-bp-bg pl-8 pr-8 text-xs text-bp-text placeholder:text-bp-muted/80 transition-colors focus:border-bp-primary focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear sidebar search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-bp-muted hover:text-bp-text cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Module Tree */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {filteredEntries.length === 0 ? (
          <div className="rounded-xl border border-dashed border-bp-border-strong p-5 text-center space-y-1">
            <p className="text-xs font-semibold text-bp-text">No matches found</p>
            <p className="text-[11px] text-bp-muted">
              Try searching a different concept or module title.
            </p>
          </div>
        ) : (
          filteredEntries.map(({ module, chapters }) => {
            const modProg = getModuleProgress(module.id);
            return (
              <ModuleAccordion
                key={module.id}
                module={module}
                isExpanded={isSearching || expandedModuleIds.has(module.id)}
                onToggleExpand={onToggleModule}
                activeModuleId={activeModuleId}
                activeChapterId={activeChapterId}
                completedCount={modProg.completed}
                isChapterCompleted={isChapterCompleted}
                onSelectChapter={onSelectChapter}
                filteredChapters={isSearching ? chapters : undefined}
              />
            );
          })
        )}
      </div>
    </aside>
  );
}
