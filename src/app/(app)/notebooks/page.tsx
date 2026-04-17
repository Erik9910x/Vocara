"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getNotebooks, addNotebook, generateId, getFlashcards } from "@/lib/storage";
import type { Notebook } from "@/types";

export default function NotebooksPage() {
  const router = useRouter();
  const [notebooks, setNotebooks] = useState<Notebook[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");

  useEffect(() => { setNotebooks(getNotebooks()); }, []);

  const allCards = getFlashcards();

  const handleCreate = () => {
    if (!newName.trim()) return;
    const now = new Date().toISOString();
    const nb: Notebook = { id: generateId(), name: newName.trim(), description: newDesc.trim() || undefined, createdAt: now, updatedAt: now, flashcardIds: [] };
    addNotebook(nb);
    setNotebooks(getNotebooks());
    setNewName(""); setNewDesc(""); setShowCreate(false);
    router.push(`/notebooks/${nb.id}`);
  };

  return (
    <div className="space-y-8 max-w-[800px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[32px] font-bold text-white tracking-[-1px]">Notebooks</h1>
          <p className="text-[15px] text-[#666] mt-1">Organize vocabulary by topic or lesson</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="px-5 py-2.5 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0] transition-colors">
          + Create
        </button>
      </div>

      {/* Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-[#111] border border-[#222] rounded-3xl p-6 space-y-4 shadow-2xl">
            <h2 className="text-[18px] font-semibold text-white tracking-[-0.25px]">New Notebook</h2>
            <input placeholder="Notebook name..." value={newName} onChange={(e) => setNewName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleCreate()} autoFocus
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-2xl text-[14px] text-white placeholder-[#444] focus:outline-none focus:border-[#444]" />
            <input placeholder="Description (optional)" value={newDesc} onChange={(e) => setNewDesc(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-2xl text-[14px] text-white placeholder-[#444] focus:outline-none focus:border-[#444]" />
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowCreate(false)} className="px-5 py-2.5 text-[14px] text-[#999] border border-[#333] rounded-full hover:text-white">Cancel</button>
              <button onClick={handleCreate} disabled={!newName.trim()} className="px-5 py-2.5 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0] disabled:opacity-40">Create & Open</button>
            </div>
          </div>
        </div>
      )}

      {/* Grid */}
      {notebooks.length === 0 ? (
        <div className="expo-card p-12 text-center">
          <div className="text-4xl mb-3">📓</div>
          <h2 className="text-[18px] font-semibold text-white mb-2">No notebooks yet</h2>
          <p className="text-[14px] text-[#666] mb-6">Create a notebook to organize your flashcards.</p>
          <button onClick={() => setShowCreate(true)} className="px-6 py-2.5 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0]">Create Your First Notebook</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {notebooks.map((nb) => {
            const cardCount = nb.flashcardIds.length;
            const linked = allCards.filter((c) => nb.flashcardIds.includes(c.id));
            const levels = [...new Set(linked.map((c) => c.cefrLevel))];

            return (
              <div key={nb.id} className="relative group">
                <div onClick={() => router.push(`/notebooks/${nb.id}`)} className="expo-card p-6 h-full cursor-pointer hover:-translate-y-[2px]">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#1a1a1a] flex items-center justify-center text-white text-[15px] font-bold">
                      {nb.name.charAt(0).toUpperCase()}
                    </div>
                  </div>
                  <h3 className="text-[15px] font-semibold text-white mb-1 pr-8">{nb.name}</h3>
                  {nb.description && <p className="text-[13px] text-[#666] mb-3 line-clamp-2">{nb.description}</p>}
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#222]">
                    <span className="text-[13px] text-[#666]">{cardCount} cards</span>
                    <div className="flex gap-1">
                      {levels.slice(0, 3).map((l) => (
                        <span key={l} className={`cefr-${l.toLowerCase()} text-[10px] px-1.5 py-0.5 rounded-md border`}>{l}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
