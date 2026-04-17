"use client";

import { useState, useEffect } from "react";
import { getFlashcards, deleteFlashcard, updateFlashcard } from "@/lib/storage";
import type { Flashcard, CEFRLevel } from "@/types";

export default function FlashcardsPage() {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [search, setSearch] = useState("");
  const [filterLevel, setFilterLevel] = useState<CEFRLevel | "all">("all");
  const [sort, setSort] = useState<"newest" | "oldest" | "az">("newest");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editWord, setEditWord] = useState("");
  const [editDef, setEditDef] = useState("");

  useEffect(() => { setCards(getFlashcards()); }, []);

  const handleDelete = (id: string) => {
    deleteFlashcard(id);
    setCards(getFlashcards());
  };

  const handleEdit = (card: Flashcard) => {
    setEditingId(card.id);
    setEditWord(card.word);
    setEditDef(card.definition);
  };

  const handleSaveEdit = () => {
    if (editingId) {
      updateFlashcard(editingId, { word: editWord, definition: editDef });
      setEditingId(null);
      setCards(getFlashcards());
    }
  };

  let filtered = cards.filter((c) => {
    const matchSearch = c.word.toLowerCase().includes(search.toLowerCase()) ||
      c.definition.toLowerCase().includes(search.toLowerCase());
    const matchLevel = filterLevel === "all" || c.cefrLevel === filterLevel;
    return matchSearch && matchLevel;
  });

  if (sort === "newest") filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  else if (sort === "oldest") filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  else filtered.sort((a, b) => a.word.localeCompare(b.word));

  return (
    <div className="space-y-6 max-w-[800px]">
      <div>
        <h1 className="text-[32px] font-bold text-white tracking-[-1px]">My Cards</h1>
        <p className="text-[15px] text-[#666] mt-1">{cards.length} flashcards in your library</p>
      </div>

      {/* Search + filters */}
      <div className="flex flex-wrap gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search words..."
          className="flex-1 min-w-[200px] px-4 py-2.5 bg-[#111] border border-[#222] rounded-full text-[14px] text-white placeholder-[#444] focus:outline-none focus:border-[#444] transition-colors"
        />
        <select
          value={filterLevel}
          onChange={(e) => setFilterLevel(e.target.value as CEFRLevel | "all")}
          className="px-4 py-2.5 bg-[#111] border border-[#222] rounded-full text-[14px] text-[#999] focus:outline-none"
        >
          <option value="all">All Levels</option>
          {(["A1","A2","B1","B2","C1","C2"] as CEFRLevel[]).map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as "newest" | "oldest" | "az")}
          className="px-4 py-2.5 bg-[#111] border border-[#222] rounded-full text-[14px] text-[#999] focus:outline-none"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="az">A → Z</option>
        </select>
      </div>

      {/* Card list */}
      {filtered.length === 0 ? (
        <div className="expo-card p-12 text-center">
          <p className="text-[15px] text-[#666]">{cards.length === 0 ? "No flashcards yet. Add some words!" : "No matches found."}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((card) => (
            <div key={card.id} className="expo-card p-5">
              {editingId === card.id ? (
                <div className="space-y-3">
                  <input
                    value={editWord}
                    onChange={(e) => setEditWord(e.target.value)}
                    className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#333] rounded-xl text-[14px] text-white focus:outline-none focus:border-[#444]"
                  />
                  <input
                    value={editDef}
                    onChange={(e) => setEditDef(e.target.value)}
                    className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#333] rounded-xl text-[14px] text-white focus:outline-none focus:border-[#444]"
                  />
                  <div className="flex gap-2">
                    <button onClick={handleSaveEdit} className="px-4 py-1.5 text-[13px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0]">Save</button>
                    <button onClick={() => setEditingId(null)} className="px-4 py-1.5 text-[13px] text-[#999] border border-[#333] rounded-full hover:text-white">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[16px] font-semibold text-white">{card.word}</span>
                      <span className="text-[13px] text-[#666]">{card.ipa}</span>
                      <span className={`cefr-${card.cefrLevel.toLowerCase()} text-[11px] px-2 py-0.5 rounded-md border font-medium`}>{card.cefrLevel}</span>
                    </div>
                    <p className="text-[14px] text-[#0d74ce]">{card.vietnameseMeaning}</p>
                    <p className="text-[14px] text-[#999]">{card.definition}</p>
                  </div>
                  <div className="flex gap-1 ml-3 shrink-0">
                    <button onClick={() => handleEdit(card)} className="p-2 rounded-lg text-[#666] hover:text-white hover:bg-white/5 transition-colors">✎</button>
                    <button onClick={() => handleDelete(card.id)} className="p-2 rounded-lg text-[#666] hover:text-red-400 hover:bg-red-500/5 transition-colors">✕</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
