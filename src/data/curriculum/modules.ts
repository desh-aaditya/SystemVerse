import { module01 } from './module-01';
import { module02 } from './module-02';
import { module03 } from './module-03';
import { module04 } from './module-04';
import { module05 } from './module-05';
import { module06 } from './module-06';
import { module07 } from './module-07';
import { module08 } from './module-08';
import { module09 } from './module-09';
import { module10 } from './module-10';
import { module11 } from './module-11';
import { module12 } from './module-12';
import { module13 } from './module-13';
import {
  formatDuration,
  type Chapter,
  type ChapterReference,
  type CurriculumStats,
  type Difficulty,
  type Module,
} from './types';

export const curriculumModules: Module[] = [
  module01,
  module02,
  module03,
  module04,
  module05,
  module06,
  module07,
  module08,
  module09,
  module10,
  module11,
  module12,
  module13,
];

export const difficultyOrder: ReadonlyArray<Difficulty> = [
  'Beginner',
  'Intermediate',
  'Advanced',
];

export const difficultyTrackMeta: Record<
  Difficulty,
  {
    step: string;
    title: string;
    subtitle: string;
    description: string;
  }
> = {
  Beginner: {
    step: 'TRACK 01',
    title: 'Beginner',
    subtitle: 'Foundations & Core Infrastructure',
    description:
      'Build rock-solid intuition for estimation, networking, load balancing, databases, and caching before coordinating distributed state.',
  },
  Intermediate: {
    step: 'TRACK 02',
    title: 'Intermediate',
    subtitle: 'Distributed Systems & Production Operations',
    description:
      'Master asynchronous messaging, consensus, microservices, observability, security, and cloud infrastructure for resilient platforms.',
  },
  Advanced: {
    step: 'TRACK 03',
    title: 'Advanced',
    subtitle: 'Specialized Patterns & Real-World Capstones',
    description:
      'Synthesize hyper-scale design patterns and walk through 14 iconic production architectures end to end.',
  },
};

export function getCurriculumStats(modules: Module[] = curriculumModules): CurriculumStats {
  const totalChapters = modules.reduce((sum, mod) => sum + mod.chapterCount, 0);
  const totalMinutes = modules.reduce(
    (sum, mod) => sum + mod.estimatedDuration.minutes,
    0
  );
  const levels = new Set(modules.map((mod) => mod.difficulty));

  return {
    totalModules: modules.length,
    totalChapters,
    difficultyLevels: levels.size,
    totalMinutes,
    totalDurationLabel: formatDuration(totalMinutes),
  };
}

export function getModuleById(moduleId?: string): Module | undefined {
  if (!moduleId) return undefined;
  return curriculumModules.find((mod) => mod.id === moduleId);
}

export function getChapterByIds(
  moduleId?: string,
  chapterId?: string
): { module: Module; chapter: Chapter; chapterIndex: number } | undefined {
  const mod = getModuleById(moduleId);
  if (!mod || !chapterId) return undefined;

  const chapterIndex = mod.chapters.findIndex((ch) => ch.id === chapterId);
  if (chapterIndex === -1) return undefined;

  return {
    module: mod,
    chapter: mod.chapters[chapterIndex],
    chapterIndex,
  };
}

export function getAdjacentModules(moduleId: string): {
  previous: Module | null;
  next: Module | null;
} {
  const index = curriculumModules.findIndex((mod) => mod.id === moduleId);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? curriculumModules[index - 1] : null,
    next: index < curriculumModules.length - 1 ? curriculumModules[index + 1] : null,
  };
}

/**
 * Resolves previous and next chapters cleanly across module boundaries.
 */
export function getAdjacentChapters(
  moduleId: string,
  chapterId: string
): {
  previous: ChapterReference | null;
  next: ChapterReference | null;
} {
  const flatChapters: ChapterReference[] = curriculumModules.flatMap((mod) =>
    mod.chapters.map((chapter) => ({
      moduleId: mod.id,
      moduleNumber: mod.number,
      moduleTitle: mod.title,
      chapter,
    }))
  );

  const index = flatChapters.findIndex(
    (item) => item.moduleId === moduleId && item.chapter.id === chapterId
  );

  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: index > 0 ? flatChapters[index - 1] : null,
    next: index < flatChapters.length - 1 ? flatChapters[index + 1] : null,
  };
}

export * from './types';
