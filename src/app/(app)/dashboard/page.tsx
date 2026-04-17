"use client";

import { useState, useEffect } from "react";
import { getFlashcards, getProgress } from "@/lib/storage";
import { getWeakCards, getDueCards } from "@/lib/spaced-repetition";
import type { Flashcard, CEFRLevel } from "@/types";
import Link from "next/link";

export default function DashboardPage() {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [stats, setStats] = useState({ total: 0, reviews: 0, correct: 0, streak: 0, today: 0, goal: 20 });
  const [weak, setWeak] = useState<Flashcard[]>([]);
  const [due, setDue] = useState<Flashcard[]>([]);

  useEffect(() => {
    const all = getFlashcards();
    const progress = getProgress();
    setCards(all);
    setStats({
      total: all.length,
      reviews: progress.totalReviews,
      correct: progress.totalCorrect,
      streak: progress.currentStreak,
      today: progress.todayReviews,
      goal: progress.dailyGoal,
    });
    setWeak(getWeakCards(all).slice(0, 5));
    setDue(getDueCards(all).slice(0, 5));
  }, []);

  const accuracy = stats.reviews > 0 ? Math.round((stats.correct / stats.reviews) * 100) : 0;

  // CEFR distribution
  const cefrCounts: Record<CEFRLevel, number> = { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0, C2: 0 };
  cards.forEach((c) => cefrCounts[c.cefrLevel]++);

  return (
    <div className="space-y-10 max-w-[960px]">
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-bold text-white tracking-[-1px]">Dashboard</h1>
        <p className="text-[15px] text-[#666] mt-1">Your learning progress at a glance</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Cards", value: stats.total, icon: "🗃️" },
          { label: "Reviews", value: stats.reviews, icon: "📖" },
          { label: "Accuracy", value: `${accuracy}%`, icon: "🎯" },
          { label: "Streak", value: `${stats.streak}d`, icon: "🔥" },
        ].map((s) => (
          <div key={s.label} className="expo-card p-5">
            <div className="text-xl mb-2">{s.icon}</div>
            <div className="text-2xl font-bold text-white tracking-[-0.5px]">{s.value}</div>
            <div className="text-[13px] text-[#666] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Daily progress */}
      <div className="expo-card p-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[15px] font-semibold text-white">Today&apos;s Progress</h2>
          <span className="text-[13px] text-[#666]">{stats.today} / {stats.goal}</span>
        </div>
        <div className="h-2 bg-[#222] rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all"
            style={{ width: `${Math.min((stats.today / stats.goal) * 100, 100)}%` }}
          />
        </div>
      </div>

      {/* CEFR Distribution */}
      <div className="expo-card p-6">
        <h2 className="text-[15px] font-semibold text-white mb-4">CEFR Distribution</h2>
        <div className="grid grid-cols-6 gap-2">
          {(Object.entries(cefrCounts) as [CEFRLevel, number][]).map(([level, count]) => (
            <div key={level} className="text-center">
              <div className={`cefr-${level.toLowerCase()} text-[13px] font-semibold py-1 px-2 rounded-lg border mx-auto mb-1.5`}>
                {level}
              </div>
              <div className="text-lg font-bold text-white">{count}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Due for Review + Weak Words */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="expo-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-semibold text-white">Due for Review</h2>
            {due.length > 0 && (
              <Link href="/study" className="text-[13px] text-[#0d74ce] hover:underline">Study →</Link>
            )}
          </div>
          {due.length === 0 ? (
            <p className="text-[14px] text-[#666]">Nothing due right now. Great job!</p>
          ) : (
            <div className="space-y-2">
              {due.map((c) => (
                <div key={c.id} className="flex items-center justify-between py-2 border-b border-[#222] last:border-0">
                  <span className="text-[14px] text-white font-medium">{c.word}</span>
                  <span className={`cefr-${c.cefrLevel.toLowerCase()} text-xs px-2 py-0.5 rounded-md border`}>{c.cefrLevel}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="expo-card p-6">
          <h2 className="text-[15px] font-semibold text-white mb-4">Weak Words</h2>
          {weak.length === 0 ? (
            <p className="text-[14px] text-[#666]">No weak words detected yet.</p>
          ) : (
            <div className="space-y-2">
              {weak.map((c) => (
                <div key={c.id} className="flex items-center justify-between py-2 border-b border-[#222] last:border-0">
                  <span className="text-[14px] text-white font-medium">{c.word}</span>
                  <span className="text-[13px] text-[#666]">
                    {c.timesReviewed > 0 ? `${Math.round((c.timesCorrect / c.timesReviewed) * 100)}%` : "—"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-3">
        <Link href="/input" className="px-5 py-2.5 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0] transition-colors">
          ✏️ Add Words
        </Link>
        <Link href="/study" className="px-5 py-2.5 text-[14px] font-medium text-[#999] border border-[#333] rounded-full hover:text-white hover:border-[#555] transition-colors">
          📖 Study Now
        </Link>
        <Link href="/quiz" className="px-5 py-2.5 text-[14px] font-medium text-[#999] border border-[#333] rounded-full hover:text-white hover:border-[#555] transition-colors">
          🧪 Take Quiz
        </Link>
      </div>
    </div>
  );
}
