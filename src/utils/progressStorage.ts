import {
  makeChapterKey,
  makeConceptKey,
  type LessonProgressState,
} from '../data/lessons/types';
import { curriculumModules } from '../data/curriculum/modules';

const PROGRESS_STORAGE_KEY = 'systemverse-learning-progress-v1';

const DEFAULT_MODULE_ID = curriculumModules[0]?.id ?? 'foundations-of-system-design';
const DEFAULT_CHAPTER_ID =
  curriculumModules[0]?.chapters[0]?.id ?? 'introduction-to-system-design';

export function createDefaultProgress(): LessonProgressState {
  return {
    completedChapterKeys: [],
    bookmarkedConceptKeys: [],
    lastModuleId: DEFAULT_MODULE_ID,
    lastChapterId: DEFAULT_CHAPTER_ID,
    updatedAt: new Date().toISOString(),
  };
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

/**
 * Loads persisted learning progress from localStorage.
 * Isolated behind a storage module so Phase 5 can swap to Supabase cleanly.
 */
export function loadLearningProgress(): LessonProgressState {
  if (typeof window === 'undefined') {
    return createDefaultProgress();
  }

  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return createDefaultProgress();

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return createDefaultProgress();
    }

    const record = parsed as Partial<LessonProgressState>;
    return {
      completedChapterKeys: isStringArray(record.completedChapterKeys)
        ? Array.from(new Set(record.completedChapterKeys))
        : [],
      bookmarkedConceptKeys: isStringArray(record.bookmarkedConceptKeys)
        ? Array.from(new Set(record.bookmarkedConceptKeys))
        : [],
      lastModuleId:
        typeof record.lastModuleId === 'string' && record.lastModuleId
          ? record.lastModuleId
          : DEFAULT_MODULE_ID,
      lastChapterId:
        typeof record.lastChapterId === 'string' && record.lastChapterId
          ? record.lastChapterId
          : DEFAULT_CHAPTER_ID,
      updatedAt:
        typeof record.updatedAt === 'string'
          ? record.updatedAt
          : new Date().toISOString(),
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveLearningProgress(state: LessonProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode failures
  }
}

export function getModuleCompletion(
  moduleId: string,
  completedKeys: ReadonlySet<string>
): { completed: number; total: number; percentage: number } {
  const mod = curriculumModules.find((m) => m.id === moduleId);
  if (!mod || mod.chapters.length === 0) {
    return { completed: 0, total: 0, percentage: 0 };
  }

  let completed = 0;
  for (const ch of mod.chapters) {
    if (completedKeys.has(makeChapterKey(moduleId, ch.id))) {
      completed += 1;
    }
  }

  return {
    completed,
    total: mod.chapters.length,
    percentage: Math.round((completed / mod.chapters.length) * 100),
  };
}

export function getOverallCompletion(
  completedKeys: ReadonlySet<string>
): { completed: number; total: number; percentage: number } {
  let completed = 0;
  let total = 0;

  for (const mod of curriculumModules) {
    for (const ch of mod.chapters) {
      total += 1;
      if (completedKeys.has(makeChapterKey(mod.id, ch.id))) {
        completed += 1;
      }
    }
  }

  return {
    completed,
    total,
    percentage: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}

export { makeChapterKey, makeConceptKey };
