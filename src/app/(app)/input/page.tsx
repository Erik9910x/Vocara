"use client";

import { useState } from "react";
import { analyzeText, lookupWord, type ExtractedWord } from "@/lib/ai";
import { addFlashcard, generateId } from "@/lib/storage";
import { createNewCard } from "@/lib/spaced-repetition";

export default function InputPage() {
  const [mode, setMode] = useState<"text" | "word">("text");
  const [textInput, setTextInput] = useState("");
  const [wordInput, setWordInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ExtractedWord[]>([]);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [saved, setSaved] = useState(0);

  const handleAnalyze = async () => {
    if (!textInput.trim()) return;
    setLoading(true); setResults([]); setSaved(0);
    try {
      const words = await analyzeText(textInput);
      setResults(words);
      setSelected(new Set(words.map((_, i) => i)));
    } finally { setLoading(false); }
  };

  const handleLookup = async () => {
    if (!wordInput.trim()) return;
    setLoading(true); setResults([]); setSaved(0);
    try {
      const word = await lookupWord(wordInput.trim());
      if (word) { setResults([word]); setSelected(new Set([0])); }
    } finally { setLoading(false); }
  };

  const handleSave = () => {
    let count = 0;
    results.forEach((w, idx) => {
      if (!selected.has(idx)) return;
      addFlashcard(createNewCard({
        id: generateId(), word: w.word, definition: w.definition,
        vietnameseMeaning: w.vietnameseMeaning, ipa: w.ipa,
        exampleSentence: w.exampleSentence, cefrLevel: w.cefrLevel, tags: w.tags,
      }));
      count++;
    });
    setSaved(count);
    setResults([]); setSelected(new Set());
    setTextInput(""); setWordInput("");
  };

  const toggle = (i: number) => {
    setSelected((p) => { const n = new Set(p); n.has(i) ? n.delete(i) : n.add(i); return n; });
  };

  return (
    <div className="space-y-8 max-w-[720px]">
      <div>
        <h1 className="text-[32px] font-bold text-white tracking-[-1px]">Add Words</h1>
        <p className="text-[15px] text-[#666] mt-1">Paste text or look up individual words</p>
      </div>

      {/* Mode toggle */}
      <div className="flex gap-2">
        {(["text", "word"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-4 py-2 text-[14px] font-medium rounded-full transition-colors ${
              mode === m ? "bg-white text-black" : "text-[#999] border border-[#333] hover:text-white hover:border-[#555]"
            }`}
          >
            {m === "text" ? "📄 Paste Text" : "✏️ Single Word"}
          </button>
        ))}
      </div>

      {/* Input */}
      {mode === "text" ? (
        <div className="space-y-3">
          <textarea
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="Paste any English text here — articles, essays, stories..."
            className="w-full h-40 px-4 py-3 bg-[#111] border border-[#222] rounded-2xl text-[15px] text-white placeholder-[#444] resize-none focus:outline-none focus:border-[#444] transition-colors"
          />
          <button
            onClick={handleAnalyze}
            disabled={loading || !textInput.trim()}
            className="px-6 py-2.5 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? "Analyzing..." : "🔍 Analyze Text"}
          </button>
        </div>
      ) : (
        <div className="flex gap-3">
          <input
            value={wordInput}
            onChange={(e) => setWordInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLookup()}
            placeholder="Enter an English word..."
            className="flex-1 px-4 py-3 bg-[#111] border border-[#222] rounded-2xl text-[15px] text-white placeholder-[#444] focus:outline-none focus:border-[#444] transition-colors"
          />
          <button
            onClick={handleLookup}
            disabled={loading || !wordInput.trim()}
            className="px-6 py-2.5 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0] transition-colors disabled:opacity-40"
          >
            {loading ? "..." : "🔍 Look Up"}
          </button>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="expo-card p-12 flex items-center justify-center">
          <div className="text-center">
            <div className="relative w-10 h-10 mx-auto mb-3">
              <div className="absolute inset-0 rounded-full border-2 border-[#333]" />
              <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-white animate-spin" />
            </div>
            <p className="text-[14px] text-[#999]">Analyzing your text...</p>
          </div>
        </div>
      )}

      {/* Success */}
      {saved > 0 && (
        <div className="px-4 py-3 rounded-2xl bg-[#111] border border-[#222] text-[14px] text-white">
          ✅ {saved} flashcards saved!
        </div>
      )}

      {/* Results */}
      {!loading && results.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[14px] text-[#666]">{results.length} words found</span>
            <button
              onClick={handleSave}
              disabled={selected.size === 0}
              className="px-5 py-2 text-[13px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0] transition-colors disabled:opacity-40"
            >
              💾 Save {selected.size} Cards
            </button>
          </div>

          <div className="space-y-2">
            {results.map((w, i) => (
              <div
                key={i}
                onClick={() => toggle(i)}
                className={`expo-card p-5 cursor-pointer transition-all ${
                  selected.has(i) ? "border-white/20" : "opacity-50"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[16px] font-semibold text-white">{w.word}</span>
                      <span className="text-[13px] text-[#666]">{w.ipa}</span>
                      <span className={`cefr-${w.cefrLevel.toLowerCase()} text-[11px] px-2 py-0.5 rounded-md border font-medium`}>{w.cefrLevel}</span>
                    </div>
                    <p className="text-[14px] text-[#0d74ce] mb-0.5">{w.vietnameseMeaning}</p>
                    <p className="text-[14px] text-[#999]">{w.definition}</p>
                    <p className="text-[13px] text-[#666] mt-1 italic">&ldquo;{w.exampleSentence}&rdquo;</p>
                  </div>
                  <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 ml-3 mt-1 ${
                    selected.has(i) ? "bg-white border-white" : "border-[#444]"
                  }`}>
                    {selected.has(i) && (
                      <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
