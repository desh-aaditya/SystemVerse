import { ChevronDown } from 'lucide-react';
import { padNumber, type Module } from '../../data/curriculum/types';
import { CurriculumIcon } from '../curriculum/CurriculumIcon';
import { ChapterNavigationItem } from './ChapterNavigation';
import { cn } from '../../utils/cn';

export interface ModuleAccordionProps {
  module: Module;
  isExpanded: boolean;
  onToggleExpand: (moduleId: string) => void;
  activeModuleId: string;
  activeChapterId: string;
  completedCount: number;
  isChapterCompleted: (moduleId: string, chapterId: string) => boolean;
  onSelectChapter: (moduleId: string, chapterId: string) => void;
  filteredChapters?: Module['chapters'];
}

export function ModuleAccordion({
  module,
  isExpanded,
  onToggleExpand,
  activeModuleId,
  activeChapterId,
  completedCount,
  isChapterCompleted,
  onSelectChapter,
  filteredChapters,
}: ModuleAccordionProps) {
  const isCurrentModule = module.id === activeModuleId;
  const chaptersToRender = filteredChapters ?? module.chapters;
  const pct =
    module.chapterCount === 0
      ? 0
      : Math.round((completedCount / module.chapterCount) * 100);

  return (
    <div
      className={cn(
        'rounded-xl border transition-colors',
        isCurrentModule
          ? 'border-bp-primary/35 bg-bp-surface'
          : 'border-bp-border bg-bp-surface/60'
      )}
    >
      <button
        type="button"
        onClick={() => onToggleExpand(module.id)}
        aria-expanded={isExpanded}
        className="flex w-full items-start gap-2.5 p-3 text-left transition-colors hover:bg-bp-surface-secondary/50 rounded-xl cursor-pointer"
      >
        <div
          className={cn(
            'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border',
            isCurrentModule
              ? 'border-bp-primary/30 bg-bp-primary-soft text-bp-primary'
              : 'border-bp-border bg-bp-surface-secondary text-bp-muted'
          )}
        >
          <CurriculumIcon iconId={module.iconId} className="h-3.5 w-3.5" />
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold text-bp-muted">
              MOD {padNumber(module.number)}
            </span>
            <span className="font-mono text-[10px] text-bp-muted">
              {completedCount}/{module.chapterCount}
            </span>
          </div>
          <p className="text-[12.5px] font-semibold leading-snug text-bp-text">
            {module.title}
          </p>
          <div className="h-1 w-full overflow-hidden rounded-full bg-bp-surface-secondary">
            <div
              className="h-full rounded-full bg-bp-success transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <ChevronDown
          className={cn(
            'mt-1 h-4 w-4 shrink-0 text-bp-muted transition-transform duration-150',
            isExpanded && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </button>

      {isExpanded && (
        <div className="space-y-0.5 border-t border-bp-border px-2 py-2">
          {chaptersToRender.map((chapter) => (
            <ChapterNavigationItem
              key={chapter.id}
              moduleId={module.id}
              chapter={chapter}
              isActive={
                module.id === activeModuleId && chapter.id === activeChapterId
              }
              isCompleted={isChapterCompleted(module.id, chapter.id)}
              onSelect={onSelectChapter}
            />
          ))}
        </div>
      )}
    </div>
  );
}
