import type { Difficulty } from '../../types';

export type { Difficulty };

export interface EstimatedDuration {
  minutes: number;
  label: string;
}

export interface LearningObjective {
  id: string;
  text: string;
}

export type ModuleIconId =
  | 'compass'
  | 'globe'
  | 'network'
  | 'database'
  | 'zap'
  | 'message-square'
  | 'git-merge'
  | 'boxes'
  | 'activity'
  | 'shield'
  | 'cloud'
  | 'cpu'
  | 'layers';

export interface Chapter {
  id: string;
  number: number;
  title: string;
  description: string;
  estimatedDuration: EstimatedDuration;
  difficulty: Difficulty;
  learningObjectives: LearningObjective[];
  keywords: string[];
  iconId?: ModuleIconId;
}

export interface Module {
  id: string;
  number: number;
  title: string;
  shortDescription: string;
  description: string;
  difficulty: Difficulty;
  estimatedDuration: EstimatedDuration;
  chapterCount: number;
  learningObjectives: LearningObjective[];
  iconId: ModuleIconId;
  chapters: Chapter[];
}

export interface CurriculumStats {
  totalModules: number;
  totalChapters: number;
  difficultyLevels: number;
  totalMinutes: number;
  totalDurationLabel: string;
}

export interface ChapterReference {
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
  chapter: Chapter;
}

export function formatDuration(totalMinutes: number): string {
  if (totalMinutes < 60) {
    return `${totalMinutes} min`;
  }
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins === 0 ? `${hours}h` : `${hours}h ${mins}m`;
}

export function padNumber(num: number): string {
  return String(num).padStart(2, '0');
}

/**
 * Helper to create a properly typed duration object with a formatted label.
 */
export function makeDuration(minutes: number): EstimatedDuration {
  return {
    minutes,
    label: formatDuration(minutes),
  };
}

/**
 * Helper to create a module with dynamically computed chapterCount and total duration.
 */
export function defineModule(
  config: Omit<Module, 'chapterCount' | 'estimatedDuration'>
): Module {
  const totalMinutes = config.chapters.reduce(
    (sum, ch) => sum + ch.estimatedDuration.minutes,
    0
  );
  return {
    ...config,
    chapterCount: config.chapters.length,
    estimatedDuration: makeDuration(totalMinutes),
  };
}
