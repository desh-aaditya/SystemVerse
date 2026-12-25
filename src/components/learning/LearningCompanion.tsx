import {
  ArrowUpRight,
  Bookmark,
  Lightbulb,
  MessageSquareText,
  NotebookPen,
  PanelRightClose,
  Sigma,
} from 'lucide-react';
import type { Chapter, Module } from '../../data/curriculum/types';
import type { Lesson } from '../../data/lessons/types';
import { KeyConceptCard } from './KeyConceptCard';
import { TableOfContents, type TocItem } from './TableOfContents';

export interface LearningCompanionProps {
  module: Module;
  chapter: Chapter;
  lesson?: Lesson;
  activeSectionId?: string;
  onJumpToSection: (sectionId: string) => void;
  isConceptBookmarked: (moduleId: string, chapterId: string, conceptId: string) => boolean;
  onToggleBookmark: (moduleId: string, chapterId: string, conceptId: string) => void;
  onSelectChapter: (moduleId: string, chapterId: string) => void;
  onCollapse: () => void;
}

export function LearningCompanion({
  module,
  chapter,
  lesson,
  activeSectionId,
  onJumpToSection,
  isConceptBookmarked,
  onToggleBookmark,
  onSelectChapter,
  onCollapse,
}: LearningCompanionProps) {
  const tocItems: TocItem[] = lesson
    ? [
        { id: 'section-objectives', label: 'Learning Objectives' },
        ...lesson.sections.map((sec) => ({
          id: `section-${sec.id}`,
          label: sec.title,
        })),
        ...(lesson.practicalExamples.length > 0
          ? [{ id: 'section-examples', label: 'Practical Examples' }]
          : []),
        ...(lesson.interviewQuestions.length > 0
          ? [{ id: 'section-interviews', label: 'Interview Prep' }]
          : []),
        { id: 'section-summary', label: 'Summary' },
      ]
    : [];

  const bookmarkedCount = lesson
    ? lesson.keyConcepts.filter((c) =>
        isConceptBookmarked(module.id, chapter.id, c.id)
      ).length
    : 0;

  return (
    <aside
      aria-label="Learning companion panel"
      className="flex h-full flex-col border-l border-bp-border bg-bp-surface"
    >
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-bp-border p-4">
        <div>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-bp-text">
            Companion
          </h2>
          <p className="text-[11px] text-bp-muted">
            {lesson
              ? `${lesson.keyConcepts.length} concepts · ${bookmarkedCount} saved`
              : 'Chapter overview'}
          </p>
        </div>
        <button
          type="button"
          onClick={onCollapse}
          aria-label="Collapse learning companion"
          title="Collapse panel"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-bp-border text-bp-muted transition-colors hover:bg-bp-surface-secondary hover:text-bp-text cursor-pointer"
        >
          <PanelRightClose className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Independently Scrollable Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {!lesson ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-bp-muted">
                Chapter Keywords
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {chapter.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-md border border-bp-border bg-bp-surface-secondary px-2 py-1 font-mono text-[11px] text-bp-text"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
            <p className="rounded-xl border border-dashed border-bp-border-strong p-3.5 text-xs leading-relaxed text-bp-muted">
              Contextual key concepts, formulas, architecture notes, and interview points
              appear here automatically once this chapter’s lesson is authored.
            </p>
          </div>
        ) : (
          <>
            {/* Table of Contents */}
            <div className="space-y-2">
              <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-bp-muted">
                On This Lesson
              </h3>
              <TableOfContents
                items={tocItems}
                activeId={activeSectionId}
                onSelect={onJumpToSection}
              />
            </div>

            {/* Key Concepts (with Bookmarking) */}
            <div className="space-y-2.5 border-t border-bp-border pt-4">
              <div className="flex items-center justify-between">
                <h3 className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-bp-muted">
                  <Bookmark className="h-3 w-3 text-bp-highlight" aria-hidden="true" />
                  Key Concepts
                </h3>
                <span className="font-mono text-[10px] text-bp-muted">
                  {bookmarkedCount} saved
                </span>
              </div>

              <div className="space-y-2">
                {lesson.keyConcepts.map((concept) => (
                  <KeyConceptCard
                    key={concept.id}
                    concept={concept}
                    highlighted={
                      activeSectionId === `section-${concept.sectionId ?? ''}`
                    }
                    isBookmarked={isConceptBookmarked(
                      module.id,
                      chapter.id,
                      concept.id
                    )}
                    onToggleBookmark={() =>
                      onToggleBookmark(module.id, chapter.id, concept.id)
                    }
                  />
                ))}
              </div>
            </div>

            {/* Formulas */}
            {lesson.companionNotes.formulas &&
              lesson.companionNotes.formulas.length > 0 && (
                <div className="space-y-2.5 border-t border-bp-border pt-4">
                  <h3 className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-bp-muted">
                    <Sigma className="h-3 w-3 text-bp-primary" aria-hidden="true" />
                    Quick Formulas
                  </h3>
                  <div className="space-y-2">
                    {lesson.companionNotes.formulas.map((f) => (
                      <div
                        key={f.label}
                        className="rounded-xl border border-bp-border bg-bp-surface-secondary/55 p-3 space-y-1"
                      >
                        <p className="text-[11px] font-semibold text-bp-text">{f.label}</p>
                        <code className="block font-mono text-[11.5px] font-semibold text-bp-primary">
                          {f.expression}
                        </code>
                        <p className="text-[11px] leading-relaxed text-bp-muted">
                          {f.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {/* Architecture Notes */}
            {lesson.companionNotes.architectureNotes.length > 0 && (
              <div className="space-y-2 border-t border-bp-border pt-4">
                <h3 className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-bp-muted">
                  <NotebookPen className="h-3 w-3 text-bp-secondary" aria-hidden="true" />
                  Architecture Notes
                </h3>
                <ul className="space-y-1.5">
                  {lesson.companionNotes.architectureNotes.map((note) => (
                    <li
                      key={note}
                      className="rounded-lg bg-bp-surface-secondary/50 px-3 py-2 text-[11.5px] leading-relaxed text-bp-text"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Practical Tips */}
            {lesson.companionNotes.practicalTips.length > 0 && (
              <div className="space-y-2 border-t border-bp-border pt-4">
                <h3 className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-bp-muted">
                  <Lightbulb className="h-3 w-3 text-bp-success" aria-hidden="true" />
                  Practical Tips
                </h3>
                <ul className="space-y-1.5">
                  {lesson.companionNotes.practicalTips.map((tip) => (
                    <li
                      key={tip}
                      className="text-[11.5px] leading-relaxed text-bp-muted pl-2 border-l-2 border-bp-success/50"
                    >
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Interview Points */}
            {lesson.companionNotes.interviewPoints.length > 0 && (
              <div className="space-y-2 border-t border-bp-border pt-4">
                <h3 className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-bp-muted">
                  <MessageSquareText
                    className="h-3 w-3 text-bp-primary"
                    aria-hidden="true"
                  />
                  Interview Points
                </h3>
                <ul className="space-y-1.5">
                  {lesson.companionNotes.interviewPoints.map((pt) => (
                    <li
                      key={pt}
                      className="text-[11.5px] leading-relaxed text-bp-muted pl-2 border-l-2 border-bp-primary/50"
                    >
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Related Chapters */}
            {lesson.relatedChapters.length > 0 && (
              <div className="space-y-2 border-t border-bp-border pt-4">
                <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-bp-muted">
                  Related Chapters
                </h3>
                <div className="space-y-1.5">
                  {lesson.relatedChapters.map((rel) => (
                    <button
                      key={`${rel.moduleId}-${rel.chapterId}`}
                      type="button"
                      onClick={() => onSelectChapter(rel.moduleId, rel.chapterId)}
                      className="flex w-full items-center justify-between gap-2 rounded-lg border border-bp-border bg-bp-surface px-2.5 py-2 text-left text-[11.5px] font-medium text-bp-text transition-colors hover:border-bp-primary hover:text-bp-primary cursor-pointer"
                    >
                      <span className="truncate">{rel.label}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0 text-bp-muted" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </aside>
  );
}
