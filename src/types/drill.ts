export type DrillCategory =
  | 'addition'
  | 'subtraction'
  | 'mixed'
  | 'multiplication'
  | 'hissan';

export type DifficultyLevel = 'easy' | 'normal' | 'challenge';

export type MultiplicationScope =
  | 'all'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9';

export type MathOperator = '+' | '-' | '×';

export interface HissanPuzzle {
  /** Top addend digits from left to right (null = □ blank) */
  topRow: (number | null)[];
  /** Bottom addend digits from left to right (null = □ blank) */
  bottomRow: (number | null)[];
  operator: '+';
  /** Target sum displayed under the line */
  result: number;
  /** One valid sequence of blank digits (top-left to bottom-right) */
  solutionDigits: number[];
}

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
  /** Present when category === 'hissan' */
  hissan?: HissanPuzzle;
}

export interface AnsweredProblem {
  problem: Problem;
  userAnswer: number | null;
  hissanUserEquation?: string;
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
  mixed: 'たしひき混合',
  multiplication: 'かけ算',
  hissan: 'ひっ算',
};

export const CATEGORY_SYMBOLS: Record<DrillCategory, string> = {
  addition: '＋',
  subtraction: '−',
  mixed: '＋−',
  multiplication: '×',
  hissan: '筆',
};

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  easy: 'やさしい',
  normal: 'ふつう',
  challenge: 'チャレンジ',
};

export const MULTIPLICATION_SCOPE_LABELS: Record<MultiplicationScope, string> = {
  all: 'ぜんぶ',
  '2': '2のだん',
  '3': '3のだん',
  '4': '4のだん',
  '5': '5のだん',
  '6': '6のだん',
  '7': '7のだん',
  '8': '8のだん',
  '9': '9のだん',
};
