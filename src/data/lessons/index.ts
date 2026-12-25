import { module01Chapter01 } from './module-01/chapter-01';
import { module01Chapter02 } from './module-01/chapter-02';
import { module01Chapter03 } from './module-01/chapter-03';
import { module01Chapter04 } from './module-01/chapter-04';
import { module01Chapter05 } from './module-01/chapter-05';
import { module01Chapter06 } from './module-01/chapter-06';
import { module01Chapter07 } from './module-01/chapter-07';
import { module01Chapter08 } from './module-01/chapter-08';
import { makeChapterKey, type Lesson } from './types';

/**
 * Authored lessons indexed by `${moduleId}::${chapterId}`.
 * Modules 2–13 remain selectable in the unified workspace and display
 * a clear "content not yet available" state until authored.
 */
const authoredLessons: Lesson[] = [
  module01Chapter01,
  module01Chapter02,
  module01Chapter03,
  module01Chapter04,
  module01Chapter05,
  module01Chapter06,
  module01Chapter07,
  module01Chapter08,
];

const lessonMap = new Map<string, Lesson>(
  authoredLessons.map((lesson) => [
    makeChapterKey(lesson.moduleId, lesson.chapterId),
    lesson,
  ])
);

export function getLessonByIds(moduleId: string, chapterId: string): Lesson | undefined {
  return lessonMap.get(makeChapterKey(moduleId, chapterId));
}

export function hasAuthoredLesson(moduleId: string, chapterId: string): boolean {
  return lessonMap.has(makeChapterKey(moduleId, chapterId));
}

export function getAuthoredLessonCount(): number {
  return authoredLessons.length;
}

export * from './types';
