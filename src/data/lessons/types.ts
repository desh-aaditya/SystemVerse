import type { Difficulty } from '../curriculum/types';

export interface LessonObjective {
  id: string;
  text: string;
}

export interface ComparisonTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface LessonSectionBlock {
  type: 'paragraph' | 'list' | 'ordered-list' | 'callout' | 'table' | 'subheading' | 'formula';
  text?: string;
  items?: string[];
  tone?: 'info' | 'tip' | 'warning' | 'example';
  title?: string;
  table?: ComparisonTable;
  formula?: string;
  formulaNote?: string;
}

export interface LessonSection {
  id: string;
  title: string;
  summary?: string;
  blocks: LessonSectionBlock[];
  diagramIds?: string[];
  codeExampleIds?: string[];
  defaultExpanded?: boolean;
}

export interface KeyConcept {
  id: string;
  term: string;
  shortDefinition: string;
  explanation: string;
  category?: 'Core' | 'Metric' | 'Pattern' | 'Formula' | 'Principle';
  sectionId?: string;
}

export interface CodeExample {
  id: string;
  title: string;
  language: 'typescript' | 'sql' | 'http' | 'json' | 'bash' | 'yaml' | 'pseudocode';
  description?: string;
  code: string;
  filename?: string;
}

export interface Diagram {
  id: string;
  title: string;
  caption: string;
  kind: 'flowchart' | 'sequence' | 'architecture' | 'comparison' | 'data-flow';
  mermaid: string;
}

export interface PracticalExample {
  id: string;
  title: string;
  companyOrScenario: string;
  context: string;
  solution: string;
  takeaway: string;
}

export interface TradeOffItem {
  point: string;
  detail: string;
}

export interface InterviewQuestion {
  id: string;
  question: string;
  difficulty: Difficulty;
  answer: string;
  followUp?: string;
}

export interface RelatedChapterRef {
  moduleId: string;
  chapterId: string;
  label: string;
}

export interface FormulaNote {
  label: string;
  expression: string;
  explanation: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  chapterId: string;
  title: string;
  introduction: string;
  difficulty: Difficulty;
  estimatedDurationMinutes: number;
  learningObjectives: LessonObjective[];
  sections: LessonSection[];
  keyConcepts: KeyConcept[];
  practicalExamples: PracticalExample[];
  codeExamples: CodeExample[];
  diagrams: Diagram[];
  advantages: TradeOffItem[];
  limitations: TradeOffItem[];
  whenToUse: string[];
  interviewQuestions: InterviewQuestion[];
  summary: string[];
  relatedChapters: RelatedChapterRef[];
  companionNotes: {
    architectureNotes: string[];
    practicalTips: string[];
    interviewPoints: string[];
    formulas?: FormulaNote[];
  };
}

export interface LessonProgressState {
  completedChapterKeys: string[];
  bookmarkedConceptKeys: string[];
  lastModuleId: string;
  lastChapterId: string;
  updatedAt: string;
}

export function makeChapterKey(moduleId: string, chapterId: string): string {
  return `${moduleId}::${chapterId}`;
}

export function makeConceptKey(moduleId: string, chapterId: string, conceptId: string): string {
  return `${moduleId}::${chapterId}::${conceptId}`;
}
