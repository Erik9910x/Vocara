import { Flashcard } from "@/types";

/**
 * SM-2 Spaced Repetition Algorithm
 * Based on the SuperMemo 2 algorithm by Piotr Woźniak
 */

interface ReviewResult {
  quality: number; // 0-5 rating (0-2 = fail, 3-5 = pass)
}

interface SM2Update {
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReviewDate: string;
}

export function calculateSM2(card: Flashcard, result: ReviewResult): SM2Update {
  const { quality } = result;
  let { easeFactor, interval, repetitions } = card;

  if (quality >= 3) {
    // Correct response
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions++;
  } else {
    // Incorrect response — reset
    repetitions = 0;
    interval = 1;
  }

  // Update ease factor
  easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  easeFactor = Math.max(1.3, easeFactor);

  // Calculate next review date
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + interval);

  return {
    easeFactor,
    interval,
    repetitions,
    nextReviewDate: nextDate.toISOString(),
  };
}

export function isDueForReview(card: Flashcard): boolean {
  if (!card.nextReviewDate) return true;
  return new Date(card.nextReviewDate) <= new Date();
}

export function getDueCards(cards: Flashcard[]): Flashcard[] {
  return cards
    .filter(isDueForReview)
    .sort((a, b) => {
      // Prioritize: lower ease factor (harder cards) first
      if (a.easeFactor !== b.easeFactor) return a.easeFactor - b.easeFactor;
      // Then by review date
      return new Date(a.nextReviewDate).getTime() - new Date(b.nextReviewDate).getTime();
    });
}

export function getWeakCards(cards: Flashcard[], limit = 10): Flashcard[] {
  return [...cards]
    .filter((c) => c.timesReviewed > 0)
    .sort((a, b) => {
      const aAcc = a.timesReviewed ? a.timesCorrect / a.timesReviewed : 0;
      const bAcc = b.timesReviewed ? b.timesCorrect / b.timesReviewed : 0;
      return aAcc - bAcc;
    })
    .slice(0, limit);
}

export function qualityFromCorrect(correct: boolean, timeTaken?: number): number {
  if (!correct) return 1;
  if (timeTaken && timeTaken < 3000) return 5; // Quick correct
  if (timeTaken && timeTaken < 8000) return 4;  // Medium correct
  return 3; // Slow but correct
}

export function createNewCard(partial: Omit<Flashcard, "id" | "easeFactor" | "interval" | "repetitions" | "nextReviewDate" | "timesReviewed" | "timesCorrect" | "createdAt" | "updatedAt"> & { id: string }): Flashcard {
  const now = new Date().toISOString();
  return {
    ...partial,
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0,
    nextReviewDate: now, // Due immediately
    timesReviewed: 0,
    timesCorrect: 0,
    createdAt: now,
    updatedAt: now,
  };
}
