import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { buttonClasses } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { ChapterList } from '../../components/curriculum/ChapterList';
import { ModuleHeader } from '../../components/curriculum/ModuleHeader';
import { ModuleNavigation } from '../../components/curriculum/ModuleNavigation';
import { PageContainer } from '../../components/layout/PageContainer';
import {
  getAdjacentModules,
  getModuleById,
} from '../../data/curriculum/modules';
import { padNumber } from '../../data/curriculum/types';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function ModuleOverviewPage() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const moduleItem = getModuleById(moduleId);

  useDocumentTitle(
    moduleItem
      ? `Module ${padNumber(moduleItem.number)}: ${moduleItem.title}`
      : 'Module Not Found'
  );

  if (!moduleItem) {
    return (
      <PageContainer size="narrow" className="py-16 sm:py-24">
        <EmptyState
          title="Module not found"
          description="The curriculum module ID you requested does not match any of the 13 modules in our System Design curriculum."
          action={
            <Link
              to="/learn"
              className={buttonClasses({ variant: 'primary', size: 'sm' })}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Curriculum</span>
            </Link>
          }
        />
      </PageContainer>
    );
  }

  const { previous, next } = getAdjacentModules(moduleItem.id);

  return (
    <div>
      <section className="border-b border-bp-border bg-bp-surface bp-grid-bg">
        <PageContainer className="py-12 sm:py-14">
          <ModuleHeader module={moduleItem} />
        </PageContainer>
      </section>

      <section className="py-12 sm:py-14">
        <PageContainer className="space-y-12">
          <ChapterList module={moduleItem} />
          <ModuleNavigation previous={previous} next={next} />
        </PageContainer>
      </section>
    </div>
  );
}
