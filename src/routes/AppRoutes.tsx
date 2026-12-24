import { Route, Routes } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { SignInPage } from '../pages/Auth/SignInPage';
import { BooksPage } from '../pages/Books/BooksPage';
import { ChallengesPage } from '../pages/Challenges/ChallengesPage';
import { HomePage } from '../pages/Home/HomePage';
import { ChapterPage } from '../pages/Learn/ChapterPage';
import { LearnPage } from '../pages/Learn/LearnPage';
import { ModuleOverviewPage } from '../pages/Learn/ModuleOverviewPage';
import { NotFoundPage } from '../pages/NotFound/NotFoundPage';
import { LabWorkspacePage } from '../pages/SystemDesignLab/LabWorkspacePage';
import { SystemDesignLabPage } from '../pages/SystemDesignLab/SystemDesignLabPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/learn" element={<LearnPage />} />
        <Route path="/learn/:moduleId" element={<ModuleOverviewPage />} />
        <Route path="/learn/:moduleId/:chapterId" element={<ChapterPage />} />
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
