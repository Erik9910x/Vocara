// ─── CEFR Levels ───
export type CEFRLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

// ─── Flashcard ───
// ─── Notebook ───
export interface Notebook {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  flashcardIds: string[];
}

// ─── Flashcard ───
export interface Flashcard {
  id: string;
  notebookId?: string;        // Links to a Notebook
  word: string;
  definition: string;         // English definition
  vietnameseMeaning: string;  // Vietnamese meaning
  ipa: string;                // IPA pronunciation
  exampleSentence: string;
  cefrLevel: CEFRLevel;
  tags: string[];
  createdAt: string;          // ISO date
  updatedAt: string;

  // Spaced repetition fields (SM-2)
  easeFactor: number;         // ≥ 1.3
  interval: number;           // days
  repetitions: number;
  nextReviewDate: string;     // ISO date
  lastReviewDate?: string;

  // Stats
  timesReviewed: number;
  timesCorrect: number;
}

// ─── Flashcard Mode ───
export type FlashcardMode =
  | "en-vi"           // English → Vietnamese
  | "en-en"           // English → English definition
  | "en-vi-def"       // English → Vietnamese definition
  | "mixed";          // Mixed mode

// ─── Quiz Types ───
export type QuizType =
  | "multiple-choice"
  | "fill-in-blank"
  | "meaning-recall"
  | "pronunciation-recall"
  | "matching";

export interface QuizQuestion {
  id: string;
  type: QuizType;
  flashcardId: string;
  question: string;
  correctAnswer: string;
  options?: string[];         // For multiple choice / matching
  hint?: string;
  userAnswer?: string;
  isCorrect?: boolean;
}

export interface QuizSession {
  id: string;
  type: QuizType;
  questions: QuizQuestion[];
  score: number;
  totalQuestions: number;
  startedAt: string;
  completedAt?: string;
}

// ─── Study Session ───
export interface StudySession {
  id: string;
  mode: FlashcardMode;
  flashcardIds: string[];
  cardsStudied: number;
  startedAt: string;
  completedAt?: string;
}

// ─── User Progress ───
export interface UserProgress {
  totalCardsLearned: number;
  totalReviews: number;
  totalCorrect: number;
  currentStreak: number;
  longestStreak: number;
  lastStudyDate?: string;
  dailyGoal: number;
  todayReviews: number;
  studySessions: StudySession[];
  quizSessions: QuizSession[];
}

// ─── Settings ───
export interface AppSettings {
  defaultMode: FlashcardMode;
  dailyGoal: number;
  showIPA: boolean;
  showExample: boolean;
  autoPlayAudio: boolean;
  defaultQuizSize: number;
}

// ─── AI Analysis Result ───
export interface AIAnalysisResult {
  words: Omit<Flashcard, "id" | "easeFactor" | "interval" | "repetitions" | "nextReviewDate" | "timesReviewed" | "timesCorrect" | "createdAt" | "updatedAt">[];
}

// ─── Export/Import ───
export interface ExportData {
  version: string;
  exportedAt: string;
  flashcards: Flashcard[];
  notebooks: Notebook[];
  progress: UserProgress;
  settings: AppSettings;
}
