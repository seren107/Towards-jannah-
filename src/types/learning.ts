import type { QuranVerificationStatus } from './quran';

export interface WorshipSectionItem {
  id: string;
  title: string;
  description: string;
  status: QuranVerificationStatus;
}

export interface CourseLesson {
  id: string;
  title: string;
  durationNote: string;
  status: QuranVerificationStatus;
}

export interface BeginnerCourse {
  id: string;
  index: string;
  title: string;
  summary: string;
  level: string;
  lessons: CourseLesson[];
}

export interface LearningPathway {
  id: string;
  index: string;
  title: string;
  audience: string;
  steps: string[];
}

export interface TerminologyEntry {
  term: string;
  category: string;
  note: string;
  status: QuranVerificationStatus;
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizTopic {
  id: string;
  title: string;
  description: string;
}
