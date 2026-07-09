export type LanguageCode = 'en' | 'hi' | 'gu' | 'ta';

export interface SkillParams {
  skillId: string;
  pL0: number; // Initial prior knowledge
  pT: number;  // Learning transition probability
  pG: number;  // Guess probability
  pS: number;  // Slip probability
}

export interface Skill {
  id: string;
  subject: 'physics' | 'math' | 'chemistry' | 'biology';
  grade: number;
  unit: string;
  name: Record<LanguageCode, string>;
  prerequisiteSkillIds: string[];
  bktParams: SkillParams;
}

export interface GlossaryTerm {
  term_en: string;
  term_vernacular: string;
  definition: string;
}

export interface PracticeItem {
  id: string;
  prompt: Record<LanguageCode, string>;
  latex?: string;
  type: 'mcq' | 'numeric';
  options?: Record<LanguageCode, string[]>;
  correctAnswerIndex?: number;
  correctAnswerNumeric?: number;
  hints: Record<LanguageCode, [string, string, string]>; // Nudge -> Partial -> Full Solution
}

export interface MicroModule {
  id: string;
  skillId: string;
  difficulty: 1 | 2 | 3;
  title: Record<LanguageCode, string>;
  explainer: Record<LanguageCode, { text: string; latex?: string }>;
  glossary: Record<LanguageCode, GlossaryTerm[]>;
  simulation?: 'newton-second-law' | 'ohms-law' | 'fraction-partition';
  items: PracticeItem[];
}

export interface StudentMasteryState {
  pMastery: number;
  attemptsCount: number;
  lastUpdated: string;
  status: 'progressing' | 'remedial' | 'mastered' | 'needs_intervention';
}
