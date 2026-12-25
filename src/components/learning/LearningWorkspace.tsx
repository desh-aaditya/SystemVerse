import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  BookOpen,
  PanelLeftOpen,
  PanelRightOpen,
  Sparkles,
  X,
} from 'lucide-react';
import {
  curriculumModules,
  getAdjacentChapters,
  getChapterByIds,
  getModuleById,
} from '../../data/curriculum/modules';
import { padNumber } from '../../data/curriculum/types';
import { getLessonByIds } from '../../data/lessons';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useLearningProgress } from '../../hooks/useLearningProgress';
import { Button } from '../common/Button';
import { EmptyState } from '../common/EmptyState';
import { CourseSidebar } from './CourseSidebar';
import { LearningCompanion } from './LearningCompanion';
import { LessonContent } from './LessonContent';
import { LessonNavigation } from './LessonNavigation';

const DEFAULT_MODULE_ID = curriculumModules[0].id;
const DEFAULT_CHAPTER_ID = curriculumModules[0].chapters[0].id;

export function LearningWorkspace() {
  const [searchParams, setSearchParams] = useSearchParams();
  const mainScrollRef = useRef<HTMLDivElement>(null);

  const {
    progress,
    isChapterCompleted,
    toggleChapterCompleted,
    markChapterCompleted,
    isConceptBookmarked,
    toggleConceptBookmark,
    setLastVisited,
    getModuleProgress,
    overallProgress,
  } = useLearningProgress();

  // Panel visibility state (desktop collapsible + mobile/tablet drawers)
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  const [mobileLeftOpen, setMobileLeftOpen] = useState(false);
  const [mobileRightOpen, setMobileRightOpen] = useState(false);

  const [activeSectionId, setActiveSectionId] = useState<string>('section-objectives');

  // Resolve requested module & chapter from query params (or fallback to last visited)
  const paramModule = searchParams.get('module');
  const paramChapter = searchParams.get('chapter');
  const hasExplicitParams = paramModule !== null || paramChapter !== null;

  const targetModuleId = hasExplicitParams
    ? paramModule ?? DEFAULT_MODULE_ID
    : getModuleById(progress.lastModuleId)
      ? progress.lastModuleId
      : DEFAULT_MODULE_ID;

  const targetChapterId = hasExplicitParams
    ? paramChapter ?? getModuleById(targetModuleId)?.chapters[0]?.id ?? DEFAULT_CHAPTER_ID
    : getChapterByIds(targetModuleId, progress.lastChapterId)
      ? progress.lastChapterId
      : getModuleById(targetModuleId)?.chapters[0]?.id ?? DEFAULT_CHAPTER_ID;

  const resolved = useMemo(
    () => getChapterByIds(targetModuleId, targetChapterId),
    [targetModuleId, targetChapterId]
  );

  const isInvalidSelection = hasExplicitParams && !resolved;

  const lesson = useMemo(
    () =>
      resolved
        ? getLessonByIds(resolved.module.id, resolved.chapter.id)
        : undefined,
    [resolved]
  );

  const [expandedModuleIds, setExpandedModuleIds] = useState<Set<string>>(
    () => new Set([resolved?.module.id ?? DEFAULT_MODULE_ID])
  );

  // Sync document title
  useDocumentTitle(
    resolved
      ? `${resolved.chapter.title} — Mod ${padNumber(resolved.module.number)}`
      : isInvalidSelection
        ? 'Lesson Not Found'
        : 'Learn'
  );

  // Keep active module expanded, persist last visited, reset scroll & active section on chapter change
  useEffect(() => {
    if (!resolved) return;

    setExpandedModuleIds((prev) => {
      if (prev.has(resolved.module.id)) return prev;
      const next = new Set(prev);
      next.add(resolved.module.id);
      return next;
    });

    setLastVisited(resolved.module.id, resolved.chapter.id);
    setActiveSectionId('section-objectives');

    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [resolved, setLastVisited]);

  // Track visible section in center scroll area for contextual companion highlight
  useEffect(() => {
    const container = mainScrollRef.current;
    if (!container || !lesson) return;

    const sectionElements = Array.from(
      container.querySelectorAll<HTMLElement>('section[id^="section-"]')
    );
    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        root: container,
        rootMargin: '-12% 0px -65% 0px',
        threshold: [0.05, 0.25],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lesson]);

  // Close mobile drawers on Escape
  useEffect(() => {
    if (!mobileLeftOpen && !mobileRightOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileLeftOpen(false);
        setMobileRightOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileLeftOpen, mobileRightOpen]);

  const handleSelectChapter = useCallback(
    (moduleId: string, chapterId: string) => {
      setSearchParams({ module: moduleId, chapter: chapterId });
      setMobileLeftOpen(false);
      setMobileRightOpen(false);
    },
    [setSearchParams]
  );

  const handleToggleModule = useCallback((moduleId: string) => {
    setExpandedModuleIds((prev) => {
      const next = new Set(prev);
      if (next.has(moduleId)) next.delete(moduleId);
      else next.add(moduleId);
      return next;
    });
  }, []);

  const handleJumpToSection = useCallback((sectionId: string) => {
    setActiveSectionId(sectionId);
    setMobileRightOpen(false);

    const container = mainScrollRef.current;
    const target = container?.querySelector<HTMLElement>(`#${sectionId}`);
    if (container && target) {
      const top =
        target.getBoundingClientRect().top -
        container.getBoundingClientRect().top +
        container.scrollTop -
        20;
      container.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  const adjacent = useMemo(
    () =>
      resolved
        ? getAdjacentChapters(resolved.module.id, resolved.chapter.id)
        : { previous: null, next: null },
    [resolved]
  );

  const activeModuleProgress = resolved
    ? getModuleProgress(resolved.module.id)
    : { completed: 0, total: 0, percentage: 0 };

  const currentCompleted = resolved
    ? isChapterCompleted(resolved.module.id, resolved.chapter.id)
    : false;

  const handleContinueNext = useCallback(() => {
    if (!resolved) return;
    markChapterCompleted(resolved.module.id, resolved.chapter.id);
    if (adjacent.next) {
      handleSelectChapter(adjacent.next.moduleId, adjacent.next.chapter.id);
    }
  }, [resolved, adjacent.next, markChapterCompleted, handleSelectChapter]);

  return (
    <div className="flex h-[calc(100vh-4rem)] w-full flex-col overflow-hidden bg-bp-bg">
      {/* Slim Workspace Toolbar */}
      <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-bp-border bg-bp-surface px-3 sm:px-4">
        <div className="flex items-center gap-2 min-w-0">
          {/* Desktop left sidebar toggle */}
          {!leftOpen && (
            <button
              type="button"
              onClick={() => setLeftOpen(true)}
              aria-label="Expand course sidebar"
              className="hidden xl:inline-flex h-7 items-center gap-1.5 rounded-md border border-bp-border bg-bp-surface-secondary px-2 font-mono text-[11px] text-bp-text transition-colors hover:border-bp-primary hover:text-bp-primary cursor-pointer"
            >
              <PanelLeftOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Modules</span>
            </button>
          )}

          {/* Mobile/Tablet left drawer trigger */}
          <button
            type="button"
            onClick={() => setMobileLeftOpen(true)}
            aria-label="Open course modules drawer"
            className="inline-flex xl:hidden h-7 items-center gap-1.5 rounded-md border border-bp-border bg-bp-surface-secondary px-2.5 font-mono text-[11px] text-bp-text transition-colors hover:border-bp-primary hover:text-bp-primary cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5 text-bp-primary" aria-hidden="true" />
            <span>Modules</span>
          </button>

          {resolved && (
            <p className="truncate font-mono text-[11px] text-bp-muted">
              <span className="hidden sm:inline text-bp-text font-medium">
                MOD {padNumber(resolved.module.number)}
              </span>
              <span className="hidden sm:inline mx-1.5">·</span>
              <span className="truncate">{resolved.chapter.title}</span>
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-bp-border bg-bp-surface-secondary px-2.5 py-0.5 font-mono text-[10px] text-bp-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-bp-success" aria-hidden="true" />
            {overallProgress.completed}/{overallProgress.total} completed ({overallProgress.percentage}%)
          </span>

          {/* Desktop right panel toggle */}
          {!rightOpen && (
            <button
              type="button"
              onClick={() => setRightOpen(true)}
              aria-label="Expand learning companion"
              className="hidden xl:inline-flex h-7 items-center gap-1.5 rounded-md border border-bp-border bg-bp-surface-secondary px-2 font-mono text-[11px] text-bp-text transition-colors hover:border-bp-primary hover:text-bp-primary cursor-pointer"
            >
              <PanelRightOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Companion</span>
            </button>
          )}

          {/* Mobile/Tablet right drawer trigger */}
          <button
            type="button"
            onClick={() => setMobileRightOpen(true)}
            aria-label="Open learning companion drawer"
            className="inline-flex xl:hidden h-7 items-center gap-1.5 rounded-md border border-bp-border bg-bp-surface-secondary px-2.5 font-mono text-[11px] text-bp-text transition-colors hover:border-bp-primary hover:text-bp-primary cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-bp-secondary" aria-hidden="true" />
            <span>Notes</span>
          </button>
        </div>
      </div>

      {/* Main Three-Column Workspace */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Desktop Left Sidebar */}
        {leftOpen && (
          <div className="hidden xl:block w-[290px] shrink-0 overflow-hidden">
            <CourseSidebar
              modules={curriculumModules}
              activeModuleId={resolved?.module.id ?? DEFAULT_MODULE_ID}
              activeChapterId={resolved?.chapter.id ?? DEFAULT_CHAPTER_ID}
              expandedModuleIds={expandedModuleIds}
              onToggleModule={handleToggleModule}
              onSelectChapter={handleSelectChapter}
              getModuleProgress={getModuleProgress}
              overallProgress={overallProgress}
              isChapterCompleted={isChapterCompleted}
              onCollapse={() => setLeftOpen(false)}
            />
          </div>
        )}

        {/* Center Main Learning Pane (Independently Scrollable) */}
        <div
          ref={mainScrollRef}
          className="min-w-0 flex-1 overflow-y-auto bg-bp-bg"
        >
          {isInvalidSelection || !resolved ? (
            <div className="mx-auto max-w-xl px-4 py-16">
              <EmptyState
                icon={<AlertCircle className="h-5 w-5 text-bp-error" aria-hidden="true" />}
                title="Lesson not found"
                description="The module or chapter identifier in this URL does not match our curriculum. Return to Module 1 to keep learning."
                action={
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() =>
                      handleSelectChapter(DEFAULT_MODULE_ID, DEFAULT_CHAPTER_ID)
                    }
                  >
                    Open Module 1, Chapter 1
                  </Button>
                }
              />
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${resolved.module.id}::${resolved.chapter.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
              >
                <LessonContent
                  module={resolved.module}
                  chapter={resolved.chapter}
                  lesson={lesson}
                  isCompleted={currentCompleted}
                  onSelectRelated={handleSelectChapter}
                />
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        {/* Desktop Right Learning Companion */}
        {rightOpen && resolved && (
          <div className="hidden xl:block w-[300px] shrink-0 overflow-hidden">
            <LearningCompanion
              module={resolved.module}
              chapter={resolved.chapter}
              lesson={lesson}
              activeSectionId={activeSectionId}
              onJumpToSection={handleJumpToSection}
              isConceptBookmarked={isConceptBookmarked}
              onToggleBookmark={toggleConceptBookmark}
              onSelectChapter={handleSelectChapter}
              onCollapse={() => setRightOpen(false)}
            />
          </div>
        )}
      </div>

      {/* Bottom Sticky Lesson Navigation */}
      {resolved && (
        <LessonNavigation
          currentChapterIndex={resolved.chapterIndex}
          moduleChapterCount={resolved.module.chapterCount}
          moduleCompleted={activeModuleProgress.completed}
          isCompleted={currentCompleted}
          previous={adjacent.previous}
          next={adjacent.next}
          onNavigate={handleSelectChapter}
          onToggleComplete={() =>
            toggleChapterCompleted(resolved.module.id, resolved.chapter.id)
          }
          onContinueNext={handleContinueNext}
        />
      )}

      {/* Mobile / Tablet Left Drawer (Course Modules) */}
      <AnimatePresence>
        {mobileLeftOpen && (
          <div
            className="fixed inset-0 z-[60] flex xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Course modules navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileLeftOpen(false)}
              className="fixed inset-0 bg-bp-bg/70 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative z-10 flex h-full w-[min(320px,88vw)] flex-col shadow-bp-lg"
            >
              <CourseSidebar
                modules={curriculumModules}
                activeModuleId={resolved?.module.id ?? DEFAULT_MODULE_ID}
                activeChapterId={resolved?.chapter.id ?? DEFAULT_CHAPTER_ID}
                expandedModuleIds={expandedModuleIds}
                onToggleModule={handleToggleModule}
                onSelectChapter={handleSelectChapter}
                getModuleProgress={getModuleProgress}
                overallProgress={overallProgress}
                isChapterCompleted={isChapterCompleted}
                onCollapse={() => setMobileLeftOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile / Tablet Right Drawer (Learning Companion) */}
      <AnimatePresence>
        {mobileRightOpen && resolved && (
          <div
            className="fixed inset-0 z-[60] flex justify-end xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Learning companion panel"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileRightOpen(false)}
              className="fixed inset-0 bg-bp-bg/70 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative z-10 flex h-full w-[min(330px,90vw)] flex-col shadow-bp-lg"
            >
              <button
                type="button"
                onClick={() => setMobileRightOpen(false)}
                aria-label="Close companion drawer"
                className="sr-only"
              >
                <X />
              </button>
              <LearningCompanion
                module={resolved.module}
                chapter={resolved.chapter}
                lesson={lesson}
                activeSectionId={activeSectionId}
                onJumpToSection={handleJumpToSection}
                isConceptBookmarked={isConceptBookmarked}
                onToggleBookmark={toggleConceptBookmark}
                onSelectChapter={handleSelectChapter}
                onCollapse={() => setMobileRightOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
