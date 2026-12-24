export type Theme = 'light' | 'dark';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type {
  Chapter,
  ChapterReference,
  CurriculumStats,
  EstimatedDuration,
  LearningObjective,
  Module,
  ModuleIconId,
} from '../data/curriculum/types';

export type BookCategory =
  | 'Distributed Systems'
  | 'Interview Prep'
  | 'Software Architecture'
  | 'Databases'
  | 'Microservices'
  | 'Reliability & SRE';

export interface Book {
  id: string;
  title: string;
  author: string;
  category: BookCategory;
  description: string;
  difficulty: Difficulty;
  year: number;
  accent: 'primary' | 'secondary' | 'highlight' | 'success';
  code: string;
  editionNote?: string;
}

export interface Challenge {
  id: string;
  slug: string;
  code: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  scaleTarget: string;
  focusAreas: string[];
  estimatedTime: string;
}

export interface ArchitectureNodeSpec {
  id: string;
  label: string;
  shortLabel: string;
  role: string;
  protocol: string;
  latency: string;
  summary: string;
  keyMetrics: string[];
  x: number;
  y: number;
  accent: 'primary' | 'secondary' | 'highlight' | 'success';
}
