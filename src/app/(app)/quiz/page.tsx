"use client";

import { useState, useEffect } from "react";
import { getFlashcards } from "@/lib/storage";
import { generateQuiz } from "@/lib/quiz-engine";
import type { Flashcard, QuizQuestion, QuizType } from "@/types";

export default function QuizPage() {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [quizType, setQuizType] = useState<QuizType>("multiple-choice");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [done, setDone] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => { setCards(getFlashcards()); }, []);

  const startQuiz = () => {
    const quiz = generateQuiz(cards, quizType, Math.min(10, cards.length));
    setQuestions(quiz);
    setCurrent(0);
    setAnswer("");
    setShowResult(false);
    setDone(false);
    setScore(0);
  };

  const handleAnswer = (ans: string) => {
    setAnswer(ans);
    setShowResult(true);
    const q = questions[current];
    if (ans.toLowerCase().trim() === q.correctAnswer.toLowerCase().trim()) {
      setScore((s) => s + 1);
      questions[current].isCorrect = true;
    } else {
      questions[current].isCorrect = false;
    }
    questions[current].userAnswer = ans;
  };

  const next = () => {
    if (current + 1 >= questions.length) {
      setDone(true);
    } else {
      setCurrent(current + 1);
      setAnswer("");
      setShowResult(false);
    }
  };

  // Not started
  if (questions.length === 0 && !done) {
    return (
      <div className="space-y-8 max-w-[600px]">
        <div>
          <h1 className="text-[32px] font-bold text-white tracking-[-1px]">Quiz</h1>
          <p className="text-[15px] text-[#666] mt-1">Test your vocabulary knowledge</p>
        </div>

        {cards.length < 4 ? (
          <div className="expo-card p-12 text-center">
            <p className="text-[15px] text-[#666]">You need at least 4 flashcards to take a quiz.</p>
          </div>
        ) : (
          <>
            <div className="expo-card p-6 space-y-4">
              <h2 className="text-[15px] font-semibold text-white">Quiz Type</h2>
              <div className="grid grid-cols-1 gap-2">
                {([
                  { value: "multiple-choice", label: "Multiple Choice", desc: "Pick the correct answer from 4 options" },
                  { value: "fill-in-blank", label: "Fill in the Blank", desc: "Type the missing word" },
                  { value: "meaning-recall", label: "Meaning Recall", desc: "Match the word to its meaning" },
                ] as const).map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setQuizType(t.value)}
                    className={`text-left p-4 rounded-2xl transition-colors ${
                      quizType === t.value
                        ? "bg-white text-black"
                        : "bg-[#1a1a1a] text-[#999] border border-[#222] hover:text-white hover:border-[#444]"
                    }`}
                  >
                    <div className={`text-[14px] font-semibold ${quizType === t.value ? "text-black" : ""}`}>{t.label}</div>
                    <div className={`text-[13px] mt-0.5 ${quizType === t.value ? "text-black/60" : "text-[#666]"}`}>{t.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={startQuiz}
              className="w-full py-3.5 text-[15px] font-semibold text-black bg-white rounded-full hover:bg-[#e0e0e0] transition-colors"
            >
              Start Quiz →
            </button>
          </>
        )}
      </div>
    );
  }

  // Done
  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="max-w-[600px] mx-auto space-y-8 py-8">
        <div className="text-center">
          <div className="text-5xl mb-4">{pct >= 80 ? "🏆" : pct >= 50 ? "👏" : "💪"}</div>
          <h2 className="text-[28px] font-bold text-white tracking-[-1px]">Quiz Complete</h2>
          <p className="text-[18px] text-[#999] mt-2">{score} / {questions.length} correct ({pct}%)</p>
        </div>

        <div className="space-y-2">
          {questions.map((q, i) => (
            <div key={i} className="expo-card p-4 flex items-center gap-3">
              <span className="text-lg">{q.isCorrect ? "✅" : "❌"}</span>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] text-white font-medium">{q.question}</p>
                {!q.isCorrect && (
                  <p className="text-[13px] text-[#0d74ce] mt-0.5">Answer: {q.correctAnswer}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 justify-center">
          <button onClick={startQuiz} className="px-6 py-2.5 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0]">
            Try Again
          </button>
          <button
            onClick={() => { setQuestions([]); setDone(false); }}
            className="px-6 py-2.5 text-[14px] font-medium text-[#999] border border-[#333] rounded-full hover:text-white"
          >
            New Quiz
          </button>
        </div>
      </div>
    );
  }

  // Active quiz
  const q = questions[current];
  return (
    <div className="max-w-[500px] mx-auto space-y-6">
      <div className="flex items-center justify-between text-[13px] text-[#666]">
        <span>Question {current + 1} / {questions.length}</span>
        <span>{score} correct</span>
      </div>
      <div className="h-1 bg-[#222] rounded-full overflow-hidden">
        <div className="h-full bg-white rounded-full transition-all" style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
      </div>

      <div className="expo-card p-8 text-center">
        <p className="text-[20px] font-semibold text-white tracking-[-0.25px]">{q.question}</p>
        {q.hint && <p className="text-[14px] text-[#666] mt-2">Hint: {q.hint}</p>}
      </div>

      {/* Options */}
      {q.options ? (
        <div className="grid grid-cols-1 gap-2">
          {q.options.map((opt) => {
            let style = "bg-[#111] border border-[#222] text-[#999] hover:text-white hover:border-[#444]";
            if (showResult) {
              if (opt.toLowerCase() === q.correctAnswer.toLowerCase()) {
                style = "bg-emerald-500/10 border-emerald-500/30 text-emerald-400";
              } else if (opt === answer && !q.isCorrect) {
                style = "bg-red-500/10 border-red-500/30 text-red-400";
              } else {
                style = "bg-[#111] border border-[#222] text-[#444]";
              }
            }
            return (
              <button
                key={opt}
                onClick={() => !showResult && handleAnswer(opt)}
                disabled={showResult}
                className={`py-3.5 px-5 rounded-2xl text-left text-[14px] font-medium transition-colors ${style}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex gap-3">
          <input
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !showResult && answer.trim() && handleAnswer(answer)}
            placeholder="Type your answer..."
            disabled={showResult}
            className="flex-1 px-4 py-3 bg-[#111] border border-[#222] rounded-2xl text-[14px] text-white placeholder-[#444] focus:outline-none focus:border-[#444]"
          />
          {!showResult && (
            <button
              onClick={() => answer.trim() && handleAnswer(answer)}
              className="px-5 py-3 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0]"
            >
              Submit
            </button>
          )}
        </div>
      )}

      {showResult && (
        <button
          onClick={next}
          className="w-full py-3 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0] transition-colors"
        >
          {current + 1 >= questions.length ? "See Results" : "Next →"}
        </button>
      )}
    </div>
  );
}
