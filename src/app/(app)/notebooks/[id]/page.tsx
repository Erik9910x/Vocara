"use client";

import { useState, useEffect, useCallback, use } from "react";
import { useRouter } from "next/navigation";
import { getNotebookById, getFlashcards, addFlashcard, addFlashcardToNotebook, deleteFlashcard, generateId, updateNotebook, deleteNotebook } from "@/lib/storage";
import { analyzeText, lookupWord, type ExtractedWord } from "@/lib/ai";
import { createNewCard } from "@/lib/spaced-repetition";
import type { Notebook, Flashcard } from "@/types";

export default function NotebookDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [notebook, setNotebook] = useState<Notebook | null>(null);
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [tab, setTab] = useState<"cards" | "add" | "settings">("cards");
  const [editName, setEditName] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [mode, setMode] = useState<"text" | "word">("text");
  const [textInput, setTextInput] = useState("");
  const [wordInput, setWordInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ExtractedWord[]>([]);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [saved, setSaved] = useState(0);

  const refresh = useCallback(() => {
    const nb = getNotebookById(id);
    if (!nb) { router.push("/notebooks"); return; }
    setNotebook(nb);
    setEditName(nb.name);
    setEditDesc(nb.description || "");
    const all = getFlashcards();
    setCards(all.filter((c) => nb.flashcardIds.includes(c.id)));
  }, [id, router]);

  useEffect(() => { refresh(); }, [refresh]);

  const handleAnalyze = async () => {
    if (!textInput.trim()) return;
    setLoading(true); setResults([]); setSaved(0);
    try { const w = await analyzeText(textInput); setResults(w); setSelected(new Set(w.map((_, i) => i))); }
    finally { setLoading(false); }
  };

  const handleLookup = async () => {
    if (!wordInput.trim()) return;
    setLoading(true); setResults([]); setSaved(0);
    try { const w = await lookupWord(wordInput.trim()); if (w) { setResults([w]); setSelected(new Set([0])); } }
    finally { setLoading(false); }
  };

  const handleSave = () => {
    let count = 0;
    results.forEach((w, i) => {
      if (!selected.has(i)) return;
      const cid = generateId();
      addFlashcard(createNewCard({ id: cid, word: w.word, definition: w.definition, vietnameseMeaning: w.vietnameseMeaning, ipa: w.ipa, exampleSentence: w.exampleSentence, cefrLevel: w.cefrLevel, tags: w.tags, notebookId: id }));
      addFlashcardToNotebook(id, cid);
      count++;
    });
    setSaved(count); refresh(); setResults([]); setSelected(new Set()); setTextInput(""); setWordInput("");
  };

  const toggle = (i: number) => { setSelected((p) => { const n = new Set(p); n.has(i) ? n.delete(i) : n.add(i); return n; }); };

  if (!notebook) return null;

  return (
    <div className="space-y-6 max-w-[720px]">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button onClick={() => router.push("/notebooks")} className="p-2 text-[#666] hover:text-white transition-colors">←</button>
        <div className="flex-1">
          <h1 className="text-[24px] font-bold text-white tracking-[-0.5px]">{notebook.name}</h1>
          {notebook.description && <p className="text-[13px] text-[#666]">{notebook.description}</p>}
        </div>
        <span className="text-[13px] text-[#666]">{cards.length} cards</span>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {(["cards", "add", "settings"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-[14px] font-medium rounded-full transition-colors ${
            tab === t ? "bg-white text-black" : "text-[#999] border border-[#333] hover:text-white"
          }`}>
            {t === "cards" ? `📚 Cards (${cards.length})` : t === "add" ? "✏️ Add Words" : "⚙️ Settings"}
          </button>
        ))}
      </div>

      {/* Cards tab */}
      {tab === "cards" && (
        <>
          {cards.length === 0 ? (
            <div className="expo-card p-12 text-center">
              <p className="text-[14px] text-[#666] mb-4">This notebook is empty.</p>
              <button onClick={() => setTab("add")} className="px-5 py-2.5 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0]">Add Words</button>
            </div>
          ) : (
            <div className="space-y-2">
              {cards.map((c) => (
                <div key={c.id} className="expo-card p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[16px] font-semibold text-white">{c.word}</span>
                        <span className="text-[13px] text-[#666]">{c.ipa}</span>
                        <span className={`cefr-${c.cefrLevel.toLowerCase()} text-[11px] px-2 py-0.5 rounded-md border font-medium`}>{c.cefrLevel}</span>
                      </div>
                      <p className="text-[14px] text-[#0d74ce]">{c.vietnameseMeaning}</p>
                      <p className="text-[14px] text-[#999]">{c.definition}</p>
                      <p className="text-[13px] text-[#666] mt-1 italic">&ldquo;{c.exampleSentence}&rdquo;</p>
                    </div>
                    <button onClick={() => { deleteFlashcard(c.id); refresh(); }} className="p-2 text-[#666] hover:text-red-400 transition-colors ml-3 shrink-0">✕</button>
                  </div>
                </div>
              ))}
            </div>
          )}
          {cards.length >= 4 && (
            <div className="flex gap-3">
              <button onClick={() => router.push(`/study?notebook=${id}`)} className="px-5 py-2.5 text-[14px] font-medium text-[#999] border border-[#333] rounded-full hover:text-white hover:border-[#555]">
                📖 Study
              </button>
              <button onClick={() => router.push(`/quiz?notebook=${id}`)} className="px-5 py-2.5 text-[14px] font-medium text-[#999] border border-[#333] rounded-full hover:text-white hover:border-[#555]">
                🧪 Quiz
              </button>
            </div>
          )}
        </>
      )}

      {/* Add tab */}
      {tab === "add" && (
        <div className="space-y-4">
          <div className="flex gap-2">
            {(["text", "word"] as const).map((m) => (
              <button key={m} onClick={() => setMode(m)} className={`px-4 py-2 text-[13px] font-medium rounded-full transition-colors ${
                mode === m ? "bg-white text-black" : "text-[#999] border border-[#333] hover:text-white"
              }`}>
                {m === "text" ? "📄 Text" : "✏️ Word"}
              </button>
            ))}
          </div>

          {mode === "text" ? (
            <div className="space-y-3">
              <textarea value={textInput} onChange={(e) => setTextInput(e.target.value)} placeholder="Paste English text..."
                className="w-full h-36 px-4 py-3 bg-[#111] border border-[#222] rounded-2xl text-[14px] text-white placeholder-[#444] resize-none focus:outline-none focus:border-[#444]" />
              <button onClick={handleAnalyze} disabled={loading || !textInput.trim()}
                className="px-6 py-2.5 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0] disabled:opacity-40">
                {loading ? "Analyzing..." : "🔍 Analyze"}
              </button>
            </div>
          ) : (
            <div className="flex gap-3">
              <input value={wordInput} onChange={(e) => setWordInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleLookup()} placeholder="Enter a word..."
                className="flex-1 px-4 py-3 bg-[#111] border border-[#222] rounded-2xl text-[14px] text-white placeholder-[#444] focus:outline-none focus:border-[#444]" />
              <button onClick={handleLookup} disabled={loading || !wordInput.trim()}
                className="px-6 py-2.5 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0] disabled:opacity-40">
                {loading ? "..." : "🔍"}
              </button>
            </div>
          )}

          {loading && (
            <div className="expo-card p-10 text-center">
              <div className="relative w-10 h-10 mx-auto mb-3">
                <div className="absolute inset-0 rounded-full border-2 border-[#333]" />
                <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-white animate-spin" />
              </div>
              <p className="text-[14px] text-[#999]">Analyzing...</p>
            </div>
          )}

          {saved > 0 && <div className="px-4 py-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-[14px] text-emerald-400">✅ {saved} cards saved!</div>}

          {!loading && results.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#666]">{results.length} words</span>
                <button onClick={handleSave} disabled={selected.size === 0} className="px-5 py-2 text-[13px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0] disabled:opacity-40">
                  💾 Save {selected.size}
                </button>
              </div>
              {results.map((w, i) => (
                <div key={i} onClick={() => toggle(i)} className={`expo-card p-5 cursor-pointer transition-all ${selected.has(i) ? "border-white/20" : "opacity-50"}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[15px] font-semibold text-white">{w.word}</span>
                    <span className="text-[13px] text-[#666]">{w.ipa}</span>
                    <span className={`cefr-${w.cefrLevel.toLowerCase()} text-[10px] px-1.5 py-0.5 rounded-md border font-medium`}>{w.cefrLevel}</span>
                  </div>
                  <p className="text-[14px] text-[#0d74ce]">{w.vietnameseMeaning}</p>
                  <p className="text-[14px] text-[#999]">{w.definition}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Settings tab */}
      {tab === "settings" && (
        <div className="space-y-6">
          <div className="expo-card p-6 space-y-5">
            <div>
              <h2 className="text-[16px] font-semibold text-white">Notebook Details</h2>
              <p className="text-[13px] text-[#666] mt-1">Change the name and description of this notebook.</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-[13px] font-medium text-[#999] block mb-1.5 ml-1">Notebook Name</label>
                <input value={editName} onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-2xl text-[14px] text-white focus:outline-none focus:border-[#444]" />
              </div>
              <div>
                <label className="text-[13px] font-medium text-[#999] block mb-1.5 ml-1">Description <span className="text-[#666]">(optional)</span></label>
                <input value={editDesc} onChange={(e) => setEditDesc(e.target.value)}
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-2xl text-[14px] text-white focus:outline-none focus:border-[#444]" />
              </div>
              <button 
                onClick={() => { updateNotebook(id, { name: editName, description: editDesc }); refresh(); }}
                disabled={!editName.trim()}
                className="px-6 py-2.5 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0] disabled:opacity-40"
              >
                Save Changes
              </button>
            </div>
          </div>

          <div className="expo-card border-red-500/20 p-6 space-y-4">
            <div>
              <h2 className="text-[15px] font-semibold text-red-500">Danger Zone</h2>
              <p className="text-[13px] text-[#666] mt-1">This action cannot be undone. This will permanently delete the <strong>{notebook.name}</strong> notebook and unlink all cards currently inside it.</p>
            </div>
            <button 
              onClick={() => {
                const yes = window.confirm(`Are you sure you want to delete ${notebook.name}?`);
                if (yes) {
                  deleteNotebook(notebook.id);
                  router.replace("/notebooks");
                  setTimeout(() => { window.location.href = "/notebooks"; }, 100);
                }
              }}
              className="px-5 py-2.5 text-[14px] font-medium text-red-500 bg-red-500/10 border border-red-500/20 rounded-full hover:bg-red-500/20 transition-colors"
            >
              Delete this notebook
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
