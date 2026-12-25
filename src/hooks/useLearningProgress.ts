import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  getModuleCompletion,
  getOverallCompletion,
  loadLearningProgress,
  makeChapterKey,
  makeConceptKey,
  saveLearningProgress,
} from '../utils/progressStorage';
import type { LessonProgressState } from '../data/lessons/types';

export interface UseLearningProgressReturn {
  progress: LessonProgressState;
  completedSet: Set<string>;
  bookmarkedSet: Set<string>;
  isChapterCompleted: (moduleId: string, chapterId: string) => boolean;
  toggleChapterCompleted: (moduleId: string, chapterId: string) => void;
  markChapterCompleted: (moduleId: string, chapterId: string) => void;
  isConceptBookmarked: (moduleId: string, chapterId: string, conceptId: string) => boolean;
  toggleConceptBookmark: (moduleId: string, chapterId: string, conceptId: string) => void;
  setLastVisited: (moduleId: string, chapterId: string) => void;
  getModuleProgress: (moduleId: string) => {
    completed: number;
    total: number;
    percentage: number;
  };
  overallProgress: {
    completed: number;
    total: number;
    percentage: number;
  };
}

export function useLearningProgress(): UseLearningProgressReturn {
  const [progress, setProgress] = useState<LessonProgressState>(() =>
    loadLearningProgress()
  );

  useEffect(() => {
    saveLearningProgress(progress);
  }, [progress]);

  const completedSet = useMemo(
    () => new Set(progress.completedChapterKeys),
    [progress.completedChapterKeys]
  );

  const bookmarkedSet = useMemo(
    () => new Set(progress.bookmarkedConceptKeys),
    [progress.bookmarkedConceptKeys]
  );

  const isChapterCompleted = useCallback(
    (moduleId: string, chapterId: string) =>
      completedSet.has(makeChapterKey(moduleId, chapterId)),
    [completedSet]
  );

  const toggleChapterCompleted = useCallback((moduleId: string, chapterId: string) => {
    const key = makeChapterKey(moduleId, chapterId);
    setProgress((prev) => {
      const exists = prev.completedChapterKeys.includes(key);
      const nextKeys = exists
        ? prev.completedChapterKeys.filter((item) => item !== key)
        : [...prev.completedChapterKeys, key];
      return {
        ...prev,
        completedChapterKeys: nextKeys,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const markChapterCompleted = useCallback((moduleId: string, chapterId: string) => {
    const key = makeChapterKey(moduleId, chapterId);
    setProgress((prev) => {
      if (prev.completedChapterKeys.includes(key)) return prev;
      return {
        ...prev,
        completedChapterKeys: [...prev.completedChapterKeys, key],
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const isConceptBookmarked = useCallback(
    (moduleId: string, chapterId: string, conceptId: string) =>
      bookmarkedSet.has(makeConceptKey(moduleId, chapterId, conceptId)),
    [bookmarkedSet]
  );

  const toggleConceptBookmark = useCallback(
    (moduleId: string, chapterId: string, conceptId: string) => {
      const key = makeConceptKey(moduleId, chapterId, conceptId);
      setProgress((prev) => {
        const exists = prev.bookmarkedConceptKeys.includes(key);
        const nextKeys = exists
          ? prev.bookmarkedConceptKeys.filter((item) => item !== key)
          : [...prev.bookmarkedConceptKeys, key];
        return {
          ...prev,
          bookmarkedConceptKeys: nextKeys,
          updatedAt: new Date().toISOString(),
        };
      });
    },
    []
  );

  const setLastVisited = useCallback((moduleId: string, chapterId: string) => {
    setProgress((prev) => {
      if (prev.lastModuleId === moduleId && prev.lastChapterId === chapterId) {
        return prev;
      }
      return {
        ...prev,
        lastModuleId: moduleId,
        lastChapterId: chapterId,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const getModuleProgress = useCallback(
    (moduleId: string) => getModuleCompletion(moduleId, completedSet),
    [completedSet]
  );

  const overallProgress = useMemo(
    () => getOverallCompletion(completedSet),
    [completedSet]
  );

  return {
    progress,
    completedSet,
    bookmarkedSet,
    isChapterCompleted,
    toggleChapterCompleted,
    markChapterCompleted,
    isConceptBookmarked,
    toggleConceptBookmark,
    setLastVisited,
    getModuleProgress,
    overallProgress,
  };
}
