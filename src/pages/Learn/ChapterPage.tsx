import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { buttonClasses } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { ChapterNavigation } from '../../components/curriculum/ChapterNavigation';
import { ChapterPlaceholder } from '../../components/curriculum/ChapterPlaceholder';
import { PageContainer } from '../../components/layout/PageContainer';
import {
  getAdjacentChapters,
  getChapterByIds,
  getModuleById,
} from '../../data/curriculum/modules';
import { padNumber } from '../../data/curriculum/types';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function ChapterPage() {
  const { moduleId, chapterId } = useParams<{
    moduleId: string;
    chapterId: string;
  }>();

  const resolved = getChapterByIds(moduleId, chapterId);
  const existingModule = getModuleById(moduleId);

  useDocumentTitle(
    resolved
      ? `${resolved.chapter.title} — Module ${padNumber(resolved.module.number)}`
      : 'Chapter Not Found'
  );

  if (!resolved) {
    return (
      <PageContainer size="narrow" className="py-16 sm:py-24">
        <EmptyState
          title="Chapter not found"
          description={
            existingModule
              ? `We could not find that chapter inside Module ${padNumber(existingModule.number)}: ${existingModule.title}.`
              : 'The module and chapter URL you requested does not exist in our curriculum.'
          }
          action={
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {existingModule && (
                <Link
                  to={`/learn/${existingModule.id}`}
                  className={buttonClasses({ variant: 'primary', size: 'sm' })}
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Module {padNumber(existingModule.number)}</span>
                </Link>
              )}
              <Link
                to="/learn"
                className={buttonClasses({
                  variant: existingModule ? 'outline' : 'primary',
                  size: 'sm',
                })}
              >
                <span>All Curriculum Modules</span>
              </Link>
            </div>
          }
        />
      </PageContainer>
    );
  }

  const { module, chapter } = resolved;
  const { previous, next } = getAdjacentChapters(module.id, chapter.id);
  const modLabel = padNumber(module.number);
  const chLabel = padNumber(chapter.number);

  return (
    <PageContainer className="py-10 sm:py-12 space-y-8">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-bp-muted"
      >
        <Link to="/" className="transition-colors hover:text-bp-primary">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-bp-border-strong" aria-hidden="true" />
        <Link to="/learn" className="transition-colors hover:text-bp-primary">
          Learn
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-bp-border-strong" aria-hidden="true" />
        <Link
          to={`/learn/${module.id}`}
          className="transition-colors hover:text-bp-primary"
        >
          Module {modLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-bp-border-strong" aria-hidden="true" />
        <span className="font-medium text-bp-text" aria-current="page">
          Chapter {chLabel}
        </span>
      </nav>

      <ChapterPlaceholder module={module} chapter={chapter} />

      <ChapterNavigation
        currentModuleId={module.id}
        previous={previous}
        next={next}
      />
    </PageContainer>
  );
}
