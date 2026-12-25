import { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { padNumber, type Chapter, type Module } from '../../data/curriculum/types';
import type { Lesson } from '../../data/lessons/types';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';
import { CurriculumIcon } from '../curriculum/CurriculumIcon';
import { DifficultyBadge } from '../curriculum/DifficultyBadge';
import { LessonSection } from './LessonSection';
import { cn } from '../../utils/cn';

export interface LessonContentProps {
  module: Module;
  chapter: Chapter;
  lesson?: Lesson;
  isCompleted: boolean;
  onSelectRelated: (moduleId: string, chapterId: string) => void;
}

export function LessonContent({
  module,
  chapter,
  lesson,
  isCompleted,
  onSelectRelated,
}: LessonContentProps) {
  const [openQuestionIds, setOpenQuestionIds] = useState<Set<string>>(new Set());

  const toggleQuestion = (id: string) => {
    setOpenQuestionIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const modLabel = padNumber(module.number);
  const chLabel = padNumber(chapter.number);

  // Clean content-not-yet-available state for Modules 2–13
  if (!lesson) {
    return (
      <article className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-bp-muted">
            <span>Module {modLabel}: {module.title}</span>
            <span aria-hidden="true">/</span>
            <span className="text-bp-text font-medium">Chapter {chLabel}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-bp-primary/25 bg-bp-primary-soft text-bp-primary">
              <CurriculumIcon iconId={chapter.iconId ?? module.iconId} className="h-4 w-4" />
            </div>
            <Badge variant="primary">MOD {modLabel} · CH {chLabel}</Badge>
            <DifficultyBadge difficulty={chapter.difficulty} />
            <span className="inline-flex items-center gap-1 rounded-full border border-bp-border bg-bp-surface px-2.5 py-0.5 font-mono text-[11px] text-bp-muted">
              <Clock className="h-3 w-3 text-bp-secondary" aria-hidden="true" />
              {chapter.estimatedDuration.label}
            </span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-bp-text sm:text-3xl">
            {chapter.title}
          </h1>
          <p className="text-[15px] leading-relaxed text-bp-muted">
            {chapter.description}
          </p>
        </div>

        <Card padding="md" className="space-y-3">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-bp-text">
            Planned Learning Objectives
          </h2>
          <ul className="space-y-2">
            {chapter.learningObjectives.map((obj) => (
              <li
                key={obj.id}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-bp-muted"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bp-success" aria-hidden="true" />
                <span>{obj.text}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-1.5 border-t border-bp-border pt-3">
            {chapter.keywords.map((kw) => (
              <span
                key={kw}
                className="rounded-md bg-bp-surface-secondary px-2 py-0.5 font-mono text-[11px] text-bp-muted"
              >
                {kw}
              </span>
            ))}
          </div>
        </Card>

        <Card variant="dashed" padding="lg" className="bp-dot-bg text-center space-y-3">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-bp-primary/25 bg-bp-primary-soft text-bp-primary">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <Badge variant="outline">Content Not Yet Available</Badge>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-bp-muted">
            Detailed interactive lesson content for <strong className="text-bp-text">{module.title}</strong> is
            scheduled for upcoming authoring phases. All 8 complete lessons in{' '}
            <button
              type="button"
              onClick={() =>
                onSelectRelated(
                  'foundations-of-system-design',
                  'introduction-to-system-design'
                )
              }
              className="font-medium text-bp-primary underline-offset-2 hover:underline cursor-pointer"
            >
              Module 1: Foundations of System Design
            </button>{' '}
            are live now.
          </p>
        </Card>
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-8 sm:py-8">
      {/* Breadcrumb & Chapter Hero */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-bp-muted">
          <span>Module {modLabel}: {module.title}</span>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-bp-text">Chapter {chLabel}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="primary">MOD {modLabel} · CH {chLabel}</Badge>
          <DifficultyBadge difficulty={lesson.difficulty} />
          <span className="inline-flex items-center gap-1 rounded-full border border-bp-border bg-bp-surface px-2.5 py-0.5 font-mono text-[11px] text-bp-muted">
            <Clock className="h-3 w-3 text-bp-secondary" aria-hidden="true" />
            {lesson.estimatedDurationMinutes} min read
          </span>
          {isCompleted && (
            <Badge variant="success">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              Completed
            </Badge>
          )}
        </div>

        <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-bp-text sm:text-[2rem]">
          {lesson.title}
        </h1>

        <p className="text-[15.5px] leading-[1.7] text-bp-muted">
          {lesson.introduction}
        </p>
      </header>

      {/* Learning Objectives */}
      <section
        id="section-objectives"
        className="scroll-mt-6 rounded-2xl border border-bp-primary/25 bg-bp-primary-soft/45 p-5 space-y-3"
      >
        <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-bp-primary">
          Learning Objectives
        </h2>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {lesson.learningObjectives.map((obj) => (
            <li
              key={obj.id}
              className="flex items-start gap-2.5 text-[13.5px] leading-snug text-bp-text"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-bp-success"
                aria-hidden="true"
              />
              <span>{obj.text}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Core Structured Sections */}
      <div className="space-y-5">
        {lesson.sections.map((section) => (
          <LessonSection
            key={section.id}
            section={section}
            diagrams={lesson.diagrams}
            codeExamples={lesson.codeExamples}
          />
        ))}
      </div>

      {/* Practical Examples */}
      {lesson.practicalExamples.length > 0 && (
        <section id="section-examples" className="scroll-mt-6 space-y-3.5">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-bp-secondary" aria-hidden="true" />
            <h2 className="text-lg font-bold tracking-tight text-bp-text">
              Practical Industry Examples
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {lesson.practicalExamples.map((ex) => (
              <Card key={ex.id} padding="md" className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[15px] font-semibold text-bp-text">{ex.title}</h3>
                  <Badge variant="secondary">{ex.companyOrScenario}</Badge>
                </div>
                <p className="text-sm leading-relaxed text-bp-muted">
                  <strong className="text-bp-text">Scenario:</strong> {ex.context}
                </p>
                <p className="text-sm leading-relaxed text-bp-muted">
                  <strong className="text-bp-text">Approach:</strong> {ex.solution}
                </p>
                <p className="rounded-lg border border-bp-border bg-bp-surface-secondary/60 px-3 py-2 text-xs font-medium text-bp-text">
                  Takeaway: {ex.takeaway}
                </p>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Advantages & Limitations */}
      {(lesson.advantages.length > 0 || lesson.limitations.length > 0) && (
        <section
          id="section-tradeoffs"
          className="scroll-mt-6 grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {lesson.advantages.length > 0 && (
            <Card padding="md" className="space-y-3">
              <div className="flex items-center gap-2 text-bp-success">
                <ThumbsUp className="h-4 w-4" aria-hidden="true" />
                <h2 className="text-sm font-bold uppercase tracking-wide">
                  Advantages
                </h2>
              </div>
              <ul className="space-y-2.5">
                {lesson.advantages.map((item) => (
                  <li key={item.point} className="space-y-0.5 text-sm">
                    <p className="font-semibold text-bp-text">{item.point}</p>
                    <p className="text-xs leading-relaxed text-bp-muted">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {lesson.limitations.length > 0 && (
            <Card padding="md" className="space-y-3">
              <div className="flex items-center gap-2 text-bp-highlight">
                <ThumbsDown className="h-4 w-4" aria-hidden="true" />
                <h2 className="text-sm font-bold uppercase tracking-wide">
                  Limitations &amp; Trade-Offs
                </h2>
              </div>
              <ul className="space-y-2.5">
                {lesson.limitations.map((item) => (
                  <li key={item.point} className="space-y-0.5 text-sm">
                    <p className="font-semibold text-bp-text">{item.point}</p>
                    <p className="text-xs leading-relaxed text-bp-muted">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </section>
      )}

      {/* When to Use It */}
      {lesson.whenToUse.length > 0 && (
        <Card padding="md" className="space-y-2.5">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-bp-text">
            When to Apply This
          </h2>
          <ul className="space-y-2">
            {lesson.whenToUse.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-bp-muted"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bp-secondary" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* Interview Preparation */}
      {lesson.interviewQuestions.length > 0 && (
        <section id="section-interviews" className="scroll-mt-6 space-y-3.5">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-bp-primary" aria-hidden="true" />
            <h2 className="text-lg font-bold tracking-tight text-bp-text">
              Interview Preparation
            </h2>
          </div>

          <div className="space-y-2.5">
            {lesson.interviewQuestions.map((iq) => {
              const isOpen = openQuestionIds.has(iq.id);
              return (
                <div
                  key={iq.id}
                  className="rounded-xl border border-bp-border bg-bp-surface overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleQuestion(iq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-bp-surface-secondary/45 cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <DifficultyBadge difficulty={iq.difficulty} />
                      <p className="text-sm font-semibold leading-snug text-bp-text">
                        {iq.question}
                      </p>
                    </div>
                    <ChevronDown
                      className={cn(
                        'mt-1 h-4 w-4 shrink-0 text-bp-muted transition-transform',
                        isOpen && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="space-y-2 border-t border-bp-border bg-bp-surface-secondary/35 px-4 py-3.5">
                      <p className="text-sm leading-relaxed text-bp-text">{iq.answer}</p>
                      {iq.followUp && (
                        <p className="text-xs italic text-bp-muted">
                          Follow-up: {iq.followUp}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Chapter Summary */}
      <section
        id="section-summary"
        className="scroll-mt-6 rounded-2xl border border-bp-border bg-bp-surface p-5 sm:p-6 space-y-3"
      >
        <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-bp-primary">
          Chapter Summary
        </h2>
        <ul className="space-y-2">
          {lesson.summary.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-bp-text"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-bp-success"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Related Chapters */}
      {lesson.relatedChapters.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-bp-muted">
            Continue Exploring
          </h2>
          <div className="flex flex-wrap gap-2">
            {lesson.relatedChapters.map((rel) => (
              <button
                key={`${rel.moduleId}-${rel.chapterId}`}
                type="button"
                onClick={() => onSelectRelated(rel.moduleId, rel.chapterId)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-bp-border bg-bp-surface px-3 py-2 text-xs font-medium text-bp-text transition-colors hover:border-bp-primary hover:text-bp-primary cursor-pointer"
              >
                <span>{rel.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-bp-muted" aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
