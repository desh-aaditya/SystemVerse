import { useEffect } from 'react';

const APP_NAME = 'Designed to Scale';

/**
 * Keeps the browser tab title synchronized with the active route.
 */
export function useDocumentTitle(pageTitle?: string): void {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} — ${APP_NAME}`
      : `${APP_NAME} — Learn. Design. Simulate.`;
  }, [pageTitle]);
}
