import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { SignInPage } from '../pages/Auth/SignInPage';
import { BooksPage } from '../pages/Books/BooksPage';
import { ChallengesPage } from '../pages/Challenges/ChallengesPage';
import { HomePage } from '../pages/Home/HomePage';
import { LearnPage } from '../pages/Learn/LearnPage';
import { NotFoundPage } from '../pages/NotFound/NotFoundPage';
import { LabWorkspacePage } from '../pages/SystemDesignLab/LabWorkspacePage';
import { SystemDesignLabPage } from '../pages/SystemDesignLab/SystemDesignLabPage';

/**
 * Redirects legacy Phase 2 deep links (/learn/:moduleId and /learn/:moduleId/:chapterId)
 * directly into the unified single-page learning workspace (/learn?module=...&chapter=...).
 */
function LegacyModuleRedirect() {
  const { moduleId, chapterId } = useParams<{
    moduleId: string;
    chapterId?: string;
  }>();
  const params = new URLSearchParams();
  if (moduleId) params.set('module', moduleId);
  if (chapterId) params.set('chapter', chapterId);
  return <Navigate to={`/learn?${params.toString()}`} replace />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/learn" element={<LearnPage />} />
        <Route path="/learn/:moduleId" element={<LegacyModuleRedirect />} />
        <Route
          path="/learn/:moduleId/:chapterId"
          element={<LegacyModuleRedirect />}
        />
        <Route path="/lab" element={<SystemDesignLabPage />} />
        <Route path="/lab/workspace" element={<LabWorkspacePage />} />
        <Route path="/challenges" element={<ChallengesPage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
