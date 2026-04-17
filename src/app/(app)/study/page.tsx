"use client";

import { useState, useEffect } from "react";
import { getFlashcards, updateFlashcard } from "@/lib/storage";
import { getDueCards, calculateSM2 } from "@/lib/spaced-repetition";
import type { Flashcard, FlashcardMode } from "@/types";

export default function StudyPage() {
  const [mode, setMode] = useState<FlashcardMode>("en-vi");
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [sessionStats, setSessionStats] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    const due = getDueCards(getFlashcards());
    if (due.length === 0) {
      const all = getFlashcards();
      setCards(all.sort(() => Math.random() - 0.5).slice(0, 10));
    } else {
      setCards(due.slice(0, 20));
    }
  }, []);

  const current = cards[index];

  const getFront = (card: Flashcard) => {
    return { primary: card.word, secondary: card.ipa };
  };

  const getBack = (card: Flashcard) => {
    switch (mode) {
      case "en-vi": return { primary: card.vietnameseMeaning, secondary: card.definition };
      case "en-en": return { primary: card.definition, secondary: card.exampleSentence };
      case "en-vi-def": return { primary: card.vietnameseMeaning, secondary: card.exampleSentence };
      case "mixed": {
        const r = Math.random();
        if (r < 0.33) return { primary: card.vietnameseMeaning, secondary: card.definition };
        if (r < 0.66) return { primary: card.definition, secondary: card.exampleSentence };
        return { primary: card.vietnameseMeaning, secondary: card.exampleSentence };
      }
    }
  };

  const handleRate = (quality: number) => {
    const correct = quality >= 3;
    const updated = calculateSM2(current, { quality });
    updateFlashcard(current.id, updated);

    setSessionStats((p) => ({ correct: p.correct + (correct ? 1 : 0), total: p.total + 1 }));

    if (index + 1 >= cards.length) {
      setDone(true);
    } else {
      setIndex(index + 1);
      setFlipped(false);
    }
  };

  if (!started) {
    return (
      <div className="space-y-8 max-w-[600px]">
        <div>
          <h1 className="text-[32px] font-bold text-white tracking-[-1px]">Study</h1>
          <p className="text-[15px] text-[#666] mt-1">{cards.length} cards ready to review</p>
        </div>

        <div className="expo-card p-6 space-y-4">
          <h2 className="text-[15px] font-semibold text-white">Study Mode</h2>
          <div className="grid grid-cols-2 gap-2">
            {([
              { value: "en-vi", label: "EN → VN" },
              { value: "en-en", label: "EN → EN" },
              { value: "en-vi-def", label: "EN → VN Def" },
              { value: "mixed", label: "Mixed" },
            ] as const).map((m) => (
              <button
                key={m.value}
                onClick={() => setMode(m.value)}
                className={`py-3 rounded-2xl text-[14px] font-medium transition-colors ${
                  mode === m.value
                    ? "bg-white text-black"
                    : "bg-[#1a1a1a] text-[#999] border border-[#222] hover:text-white hover:border-[#444]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => setStarted(true)}
          disabled={cards.length === 0}
          className="w-full py-3.5 text-[15px] font-semibold text-black bg-white rounded-full hover:bg-[#e0e0e0] transition-colors disabled:opacity-40"
        >
          Start Studying →
        </button>
      </div>
    );
  }

  if (done) {
    const accuracy = sessionStats.total > 0 ? Math.round((sessionStats.correct / sessionStats.total) * 100) : 0;
    return (
      <div className="max-w-[500px] mx-auto text-center space-y-8 py-12">
        <div>
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-[28px] font-bold text-white tracking-[-1px]">Session Complete</h2>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="expo-card p-5 text-center">
            <div className="text-2xl font-bold text-white">{sessionStats.total}</div>
            <div className="text-[13px] text-[#666] mt-1">Reviewed</div>
          </div>
          <div className="expo-card p-5 text-center">
            <div className="text-2xl font-bold text-white">{sessionStats.correct}</div>
            <div className="text-[13px] text-[#666] mt-1">Correct</div>
          </div>
          <div className="expo-card p-5 text-center">
            <div className="text-2xl font-bold text-white">{accuracy}%</div>
            <div className="text-[13px] text-[#666] mt-1">Accuracy</div>
          </div>
        </div>
        <button
          onClick={() => { setStarted(false); setDone(false); setIndex(0); setFlipped(false); setSessionStats({ correct: 0, total: 0 }); }}
          className="px-8 py-3 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0] transition-colors"
        >
          Study Again
        </button>
      </div>
    );
  }

  if (!current) return null;
  const front = getFront(current);
  const back = getBack(current);

  return (
    <div className="max-w-[500px] mx-auto space-y-6">
      {/* Progress */}
      <div className="flex items-center justify-between text-[13px] text-[#666]">
        <span>{index + 1} / {cards.length}</span>
        <span className={`cefr-${current.cefrLevel.toLowerCase()} px-2 py-0.5 rounded-md text-[11px] border font-medium`}>{current.cefrLevel}</span>
      </div>
      <div className="h-1 bg-[#222] rounded-full overflow-hidden">
        <div className="h-full bg-white rounded-full transition-all" style={{ width: `${((index + 1) / cards.length) * 100}%` }} />
      </div>

      {/* Card */}
      <div className="perspective-1000">
        <div
          onClick={() => setFlipped(!flipped)}
          className={`relative preserve-3d transition-transform duration-500 cursor-pointer ${flipped ? "rotate-y-180" : ""}`}
          style={{ minHeight: "280px" }}
        >
          {/* Front */}
          <div className="absolute inset-0 backface-hidden expo-card p-8 flex flex-col items-center justify-center text-center">
            <p className="text-[28px] font-bold text-white tracking-[-0.5px] mb-2">{front.primary}</p>
            <p className="text-[15px] text-[#666]">{front.secondary}</p>
            <p className="text-[13px] text-[#444] mt-6">Tap to flip</p>
          </div>

          {/* Back */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 expo-card p-8 flex flex-col items-center justify-center text-center">
            <p className="text-[24px] font-bold text-white tracking-[-0.5px] mb-2">{back.primary}</p>
            <p className="text-[15px] text-[#999] leading-relaxed">{back.secondary}</p>
          </div>
        </div>
      </div>

      {/* Rating */}
      {flipped && (
        <div className="grid grid-cols-4 gap-2 animate-fade-in">
          {[
            { q: 1, label: "Again", color: "border-red-500/30 text-red-400 hover:bg-red-500/10" },
            { q: 2, label: "Hard", color: "border-amber-500/30 text-amber-400 hover:bg-amber-500/10" },
            { q: 4, label: "Good", color: "border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10" },
            { q: 5, label: "Easy", color: "border-[#333] text-white hover:bg-white/5" },
          ].map((r) => (
            <button
              key={r.q}
              onClick={() => handleRate(r.q)}
              className={`py-3 rounded-2xl text-[14px] font-medium border transition-colors ${r.color}`}
            >
              {r.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
