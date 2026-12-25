import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from '../navigation/Navbar';
import { Footer } from './Footer';

export function MainLayout() {
  const { pathname } = useLocation();
  const isWorkspaceRoute = pathname === '/learn';

  useEffect(() => {
    if (!isWorkspaceRoute) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, isWorkspaceRoute]);

  return (
    <div
      className={
        isWorkspaceRoute
          ? 'flex h-screen flex-col overflow-hidden bg-bp-bg text-bp-text'
          : 'flex min-h-screen flex-col bg-bp-bg text-bp-text'
      }
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-bp-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bp-on-primary focus:shadow-bp-md"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className={isWorkspaceRoute ? 'min-h-0 flex-1' : 'flex-1'}>
        {isWorkspaceRoute ? (
          <Outlet />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      {!isWorkspaceRoute && <Footer />}
    </div>
  );
}
