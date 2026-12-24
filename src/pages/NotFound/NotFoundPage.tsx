import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { buttonClasses } from '../../components/common/Button';
import { PageContainer } from '../../components/layout/PageContainer';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <PageContainer size="narrow" className="py-20 sm:py-28">
      <div className="mx-auto flex max-w-md flex-col items-center text-center space-y-5">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-bp-border bg-bp-surface text-bp-primary shadow-bp-sm">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <Badge variant="error">HTTP 404</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-bp-text">
          Blueprint route not found
        </h1>
        <p className="text-sm leading-relaxed text-bp-muted">
          The page you tried to reach does not exist inside Designed to Scale. Check the URL
          or return to the home page.
        </p>
        <Link to="/" className={buttonClasses({ variant: 'primary', size: 'md' })}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </PageContainer>
  );
}
