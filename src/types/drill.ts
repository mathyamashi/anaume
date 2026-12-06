export type DrillCategory = 'addition' | 'subtraction' | 'mixed' | 'multiplication';

export type DifficultyLevel = 'easy' | 'normal' | 'challenge';

export type MultiplicationScope =
  | 'all'
  | '1to5'
  | '6to9'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9';

export type MathOperator = '+' | '-' | '×';

export interface Problem {
  id: string;
  category: Exclude<DrillCategory, 'mixed'>;
  /** Number tokens in equation order: [a, b, result] for 2-term, or [a, b, c, result] for 3-term */
  numbers: number[];
  /** Operator tokens between numbers on the left side of '=' */
  operators: MathOperator[];
  /** Index inside `numbers` that is replaced by the single blank box */
  blankIndex: number;
  /** Exact correct integer that belongs in the blank */
  answer: number;
}

export interface AnsweredProblem {
  problem: Problem;
  userAnswer: number | null;
  isCorrect: boolean;
  attempts: number;
}

export interface DrillConfig {
  category: DrillCategory;
  difficulty: DifficultyLevel;
  multiplicationScope: MultiplicationScope;
  questionCount: 10;
}

export interface SessionRecord {
  id: string;
  timestamp: number;
  category: DrillCategory;
  difficulty: DifficultyLevel;
  totalCount: number;
  correctCount: number;
  elapsedSeconds: number;
}

export const CATEGORY_LABELS: Record<DrillCategory, string> = {
  addition: 'たし算',
  subtraction: 'ひき算',
  mixed: 'たし引き混合',
  multiplication: 'かけ算',
};

export const CATEGORY_SYMBOLS: Record<DrillCategory, string> = {
  addition: '＋',
  subtraction: '−',
  mixed: '＋−',
  multiplication: '×',
};

export const CATEGORY_SHORT_DESC: Record<DrillCategory, string> = {
  addition: '20までの たし算',
  subtraction: '20までの ひき算',
  mixed: 'たし算と ひき算',
  multiplication: '九九（1〜9のだん）',
};

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  easy: 'やさしい',
  normal: 'ふつう',
  challenge: 'チャレンジ',
};

export const MULTIPLICATION_SCOPE_LABELS: Record<MultiplicationScope, string> = {
  all: 'ぜんぶ',
  '1to5': '1〜5のだん',
  '6to9': '6〜9のだん',
  '2': '2のだん',
  '3': '3のだん',
  '4': '4のだん',
  '5': '5のだん',
  '6': '6のだん',
  '7': '7のだん',
  '8': '8のだん',
  '9': '9のだん',
};
