import { Flashcard, Notebook, UserProgress, AppSettings, ExportData } from "@/types";

const KEYS = {
  flashcards: "vocara_flashcards",
  notebooks: "vocara_notebooks",
  progress: "vocara_progress",
  settings: "vocara_settings",
} as const;

const defaultProgress: UserProgress = {
  totalCardsLearned: 0,
  totalReviews: 0,
  totalCorrect: 0,
  currentStreak: 0,
  longestStreak: 0,
  dailyGoal: 20,
  todayReviews: 0,
  studySessions: [],
  quizSessions: [],
};

const defaultSettings: AppSettings = {
  defaultMode: "en-vi",
  dailyGoal: 20,
  showIPA: true,
  showExample: true,
  autoPlayAudio: false,
  defaultQuizSize: 10,
};

// ─── Helpers ───
function getItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

// ─── Flashcards ───
export function getFlashcards(): Flashcard[] {
  return getItem<Flashcard[]>(KEYS.flashcards, []);
}

export function saveFlashcards(cards: Flashcard[]): void {
  setItem(KEYS.flashcards, cards);
}

export function addFlashcard(card: Flashcard): void {
  const cards = getFlashcards();
  cards.push(card);
  saveFlashcards(cards);
}

export function updateFlashcard(id: string, updates: Partial<Flashcard>): void {
  const cards = getFlashcards();
  const idx = cards.findIndex((c) => c.id === id);
  if (idx !== -1) {
    cards[idx] = { ...cards[idx], ...updates, updatedAt: new Date().toISOString() };
    saveFlashcards(cards);
  }
}

export function deleteFlashcard(id: string): void {
  const cards = getFlashcards().filter((c) => c.id !== id);
  saveFlashcards(cards);
}

export function getFlashcardById(id: string): Flashcard | undefined {
  return getFlashcards().find((c) => c.id === id);
}

// ─── Notebooks ───
export function getNotebooks(): Notebook[] {
  return getItem<Notebook[]>(KEYS.notebooks, []);
}

export function saveNotebooks(notebooks: Notebook[]): void {
  setItem(KEYS.notebooks, notebooks);
}

export function addNotebook(notebook: Notebook): void {
  const notebooks = getNotebooks();
  notebooks.push(notebook);
  saveNotebooks(notebooks);
}

export function updateNotebook(id: string, updates: Partial<Notebook>): void {
  const notebooks = getNotebooks();
  const idx = notebooks.findIndex((n) => n.id === id);
  if (idx !== -1) {
    notebooks[idx] = { ...notebooks[idx], ...updates, updatedAt: new Date().toISOString() };
    saveNotebooks(notebooks);
  }
}

export function deleteNotebook(id: string): void {
  const notebooks = getNotebooks().filter((n) => n.id !== id);
  saveNotebooks(notebooks);
  // Also unlink flashcards from this notebook
  const cards = getFlashcards().map((c) =>
    c.notebookId === id ? { ...c, notebookId: undefined } : c
  );
  saveFlashcards(cards);
}

export function getNotebookById(id: string): Notebook | undefined {
  return getNotebooks().find((n) => n.id === id);
}

export function addFlashcardToNotebook(notebookId: string, flashcardId: string): void {
  const notebooks = getNotebooks();
  const idx = notebooks.findIndex((n) => n.id === notebookId);
  if (idx !== -1 && !notebooks[idx].flashcardIds.includes(flashcardId)) {
    notebooks[idx].flashcardIds.push(flashcardId);
    notebooks[idx].updatedAt = new Date().toISOString();
    saveNotebooks(notebooks);
  }
}

// ─── Progress ───
export function getProgress(): UserProgress {
  return getItem<UserProgress>(KEYS.progress, defaultProgress);
}

export function saveProgress(progress: UserProgress): void {
  setItem(KEYS.progress, progress);
}

export function updateProgress(updates: Partial<UserProgress>): void {
  const progress = getProgress();
  saveProgress({ ...progress, ...updates });
}

export function recordReview(correct: boolean): void {
  const progress = getProgress();
  progress.totalReviews++;
  progress.todayReviews++;
  if (correct) progress.totalCorrect++;

  const today = new Date().toDateString();
  const lastDate = progress.lastStudyDate ? new Date(progress.lastStudyDate).toDateString() : null;

  if (lastDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (lastDate === yesterday) {
      progress.currentStreak++;
    } else if (lastDate !== today) {
      progress.currentStreak = 1;
    }
    progress.todayReviews = 1;
  }

  progress.lastStudyDate = new Date().toISOString();
  progress.longestStreak = Math.max(progress.longestStreak, progress.currentStreak);
  saveProgress(progress);
}

// ─── Settings ───
export function getSettings(): AppSettings {
  return getItem<AppSettings>(KEYS.settings, defaultSettings);
}

export function saveSettings(settings: AppSettings): void {
  setItem(KEYS.settings, settings);
}

// ─── Export / Import ───
export function exportData(): ExportData {
  return {
    version: "1.0.0",
    exportedAt: new Date().toISOString(),
    flashcards: getFlashcards(),
    notebooks: getNotebooks(),
    progress: getProgress(),
    settings: getSettings(),
  };
}

export function importData(data: ExportData): { success: boolean; message: string } {
  try {
    if (!data.version || !data.flashcards) {
      return { success: false, message: "Invalid data format" };
    }
    saveFlashcards(data.flashcards);
    if (data.notebooks) saveNotebooks(data.notebooks);
    if (data.progress) saveProgress(data.progress);
    if (data.settings) saveSettings(data.settings);
    return { success: true, message: `Imported ${data.flashcards.length} flashcards and ${data.notebooks?.length || 0} notebooks` };
  } catch {
    return { success: false, message: "Failed to import data" };
  }
}

export function downloadJSON(filename: string, data: unknown): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// ─── Generate unique ID ───
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
