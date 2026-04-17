import { Flashcard, QuizQuestion, QuizType } from "@/types";
import { generateId } from "./storage";

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// ─── Generate Multiple Choice ───
function generateMultipleChoice(card: Flashcard, allCards: Flashcard[]): QuizQuestion {
  const others = allCards.filter((c) => c.id !== card.id);
  const distractors = shuffleArray(others)
    .slice(0, 3)
    .map((c) => c.vietnameseMeaning);

  const options = shuffleArray([card.vietnameseMeaning, ...distractors]);

  return {
    id: generateId(),
    type: "multiple-choice",
    flashcardId: card.id,
    question: `What does "${card.word}" mean?`,
    correctAnswer: card.vietnameseMeaning,
    options,
    hint: card.ipa,
  };
}

// ─── Generate Fill in the Blank ───
function generateFillInBlank(card: Flashcard): QuizQuestion {
  const sentence = card.exampleSentence.replace(
    new RegExp(`\\b${card.word}\\b`, "gi"),
    "_____"
  );

  return {
    id: generateId(),
    type: "fill-in-blank",
    flashcardId: card.id,
    question: sentence || `Complete: _____ means "${card.vietnameseMeaning}"`,
    correctAnswer: card.word.toLowerCase(),
    hint: `${card.ipa} — ${card.cefrLevel}`,
  };
}

// ─── Generate Meaning Recall ───
function generateMeaningRecall(card: Flashcard, allCards: Flashcard[]): QuizQuestion {
  const others = allCards.filter((c) => c.id !== card.id);
  const distractors = shuffleArray(others)
    .slice(0, 3)
    .map((c) => c.definition);

  const options = shuffleArray([card.definition, ...distractors]);

  return {
    id: generateId(),
    type: "meaning-recall",
    flashcardId: card.id,
    question: `Select the correct English definition for "${card.word}":`,
    correctAnswer: card.definition,
    options,
  };
}

// ─── Generate Pronunciation Recall ───
function generatePronunciationRecall(card: Flashcard, allCards: Flashcard[]): QuizQuestion {
  const others = allCards.filter((c) => c.id !== card.id);
  const distractors = shuffleArray(others)
    .slice(0, 3)
    .map((c) => c.ipa);

  const options = shuffleArray([card.ipa, ...distractors]);

  return {
    id: generateId(),
    type: "pronunciation-recall",
    flashcardId: card.id,
    question: `Which is the correct IPA pronunciation for "${card.word}"?`,
    correctAnswer: card.ipa,
    options,
  };
}

// ─── Generate Matching Pairs ───
function generateMatching(cards: Flashcard[]): QuizQuestion[] {
  const selected = shuffleArray(cards).slice(0, Math.min(5, cards.length));

  return selected.map((card) => ({
    id: generateId(),
    type: "matching" as QuizType,
    flashcardId: card.id,
    question: card.word,
    correctAnswer: card.vietnameseMeaning,
    options: shuffleArray(selected.map((c) => c.vietnameseMeaning)),
  }));
}

// ─── Generate Quiz ───
export function generateQuiz(
  cards: Flashcard[],
  type: QuizType,
  count: number = 10
): QuizQuestion[] {
  if (cards.length === 0) return [];

  const selectedCards = shuffleArray(cards).slice(0, Math.min(count, cards.length));

  if (type === "matching") {
    return generateMatching(cards);
  }

  return selectedCards.map((card) => {
    switch (type) {
      case "multiple-choice":
        return generateMultipleChoice(card, cards);
      case "fill-in-blank":
        return generateFillInBlank(card);
      case "meaning-recall":
        return generateMeaningRecall(card, cards);
      case "pronunciation-recall":
        return generatePronunciationRecall(card, cards);
      default:
        return generateMultipleChoice(card, cards);
    }
  });
}

// ─── Check Answer ───
export function checkAnswer(question: QuizQuestion, answer: string): boolean {
  if (question.type === "fill-in-blank") {
    return answer.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim();
  }
  return answer === question.correctAnswer;
}

// ─── Calculate Score ───
export function calculateScore(questions: QuizQuestion[]): {
  score: number;
  total: number;
  percentage: number;
} {
  const total = questions.length;
  const score = questions.filter((q) => q.isCorrect).length;
  return {
    score,
    total,
    percentage: total > 0 ? Math.round((score / total) * 100) : 0,
  };
}
