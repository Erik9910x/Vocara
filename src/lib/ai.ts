import { CEFRLevel } from "@/types";

export interface ExtractedWord {
  word: string;
  definition: string;
  vietnameseMeaning: string;
  ipa: string;
  exampleSentence: string;
  cefrLevel: CEFRLevel;
  tags: string[];
}

// ─── Mock vocabulary (accurate CEFR levels) ───
const mockVocabulary: ExtractedWord[] = [
  // B1
  { word: "comprehend", definition: "To understand something fully", vietnameseMeaning: "Hiểu, thấu hiểu", ipa: "/ˌkɒmprɪˈhend/", exampleSentence: "It took me a while to comprehend the complexity of the problem.", cefrLevel: "B1", tags: ["verb", "cognition"] },
  { word: "significant", definition: "Sufficiently great or important to be worthy of attention", vietnameseMeaning: "Đáng kể, quan trọng", ipa: "/sɪɡˈnɪfɪkənt/", exampleSentence: "The results showed a significant improvement.", cefrLevel: "B1", tags: ["adjective", "importance"] },
  { word: "efficient", definition: "Achieving maximum productivity with minimum wasted effort", vietnameseMeaning: "Hiệu quả", ipa: "/ɪˈfɪʃnt/", exampleSentence: "The new system is much more efficient.", cefrLevel: "B1", tags: ["adjective", "work"] },
  { word: "demonstrate", definition: "To clearly show the existence or truth of something", vietnameseMeaning: "Chứng minh, biểu diễn", ipa: "/ˈdemənstreɪt/", exampleSentence: "The experiment demonstrated the effect.", cefrLevel: "B1", tags: ["verb", "communication"] },

  // B2
  { word: "resilient", definition: "Able to recover quickly from difficulties", vietnameseMeaning: "Kiên cường, bền bỉ", ipa: "/rɪˈzɪliənt/", exampleSentence: "She proved resilient in the face of adversity.", cefrLevel: "B2", tags: ["adjective", "personality"] },
  { word: "consequence", definition: "A result or effect of an action or condition", vietnameseMeaning: "Hậu quả, kết quả", ipa: "/ˈkɒnsɪkwəns/", exampleSentence: "You must accept the consequences of your actions.", cefrLevel: "B2", tags: ["noun", "cause-effect"] },
  { word: "inevitable", definition: "Certain to happen; unavoidable", vietnameseMeaning: "Không thể tránh khỏi", ipa: "/ɪnˈevɪtəbl/", exampleSentence: "Change is inevitable in any growing organization.", cefrLevel: "B2", tags: ["adjective", "certainty"] },
  { word: "sustainable", definition: "Able to be maintained at a certain rate or level", vietnameseMeaning: "Bền vững", ipa: "/səˈsteɪnəbl/", exampleSentence: "We need more sustainable sources of energy.", cefrLevel: "B2", tags: ["adjective", "environment"] },
  { word: "phenomenon", definition: "A fact or situation that is observed to exist or happen", vietnameseMeaning: "Hiện tượng", ipa: "/fɪˈnɒmɪnən/", exampleSentence: "Global warming is a well-documented phenomenon.", cefrLevel: "B2", tags: ["noun", "science"] },
  { word: "perspective", definition: "A particular attitude or way of regarding something", vietnameseMeaning: "Quan điểm, góc nhìn", ipa: "/pəˈspektɪv/", exampleSentence: "Try to see it from a different perspective.", cefrLevel: "B2", tags: ["noun", "thinking"] },

  // C1
  { word: "accommodate", definition: "To provide lodging or sufficient space for; to fit in with", vietnameseMeaning: "Đáp ứng, cung cấp chỗ ở", ipa: "/əˈkɒmədeɪt/", exampleSentence: "The hotel can accommodate up to 500 guests.", cefrLevel: "C1", tags: ["verb", "provision"] },
  { word: "ambiguous", definition: "Open to more than one interpretation", vietnameseMeaning: "Mơ hồ, không rõ ràng", ipa: "/æmˈbɪɡjuəs/", exampleSentence: "His reply was deliberately ambiguous.", cefrLevel: "C1", tags: ["adjective", "language"] },
  { word: "meticulous", definition: "Showing great attention to detail; very careful and precise", vietnameseMeaning: "Tỉ mỉ, cẩn thận", ipa: "/məˈtɪkjələs/", exampleSentence: "She is meticulous in her research.", cefrLevel: "C1", tags: ["adjective", "personality"] },
  { word: "sophisticated", definition: "Having refined understanding of complex systems", vietnameseMeaning: "Tinh vi, phức tạp", ipa: "/səˈfɪstɪkeɪtɪd/", exampleSentence: "The software uses sophisticated algorithms.", cefrLevel: "C1", tags: ["adjective", "complexity"] },
  { word: "pragmatic", definition: "Dealing with things sensibly and realistically", vietnameseMeaning: "Thực dụng, thực tế", ipa: "/præɡˈmætɪk/", exampleSentence: "We need a pragmatic approach to solve this.", cefrLevel: "C1", tags: ["adjective", "thinking"] },
  { word: "paradigm", definition: "A typical example or pattern of something; a model", vietnameseMeaning: "Mô hình, khuôn mẫu", ipa: "/ˈpærədaɪm/", exampleSentence: "The internet created a new paradigm for communication.", cefrLevel: "C1", tags: ["noun", "concept"] },
  { word: "contemplate", definition: "To look thoughtfully for a long time; to think deeply", vietnameseMeaning: "Suy ngẫm, chiêm nghiệm", ipa: "/ˈkɒntəmpleɪt/", exampleSentence: "She sat contemplating her next move.", cefrLevel: "C1", tags: ["verb", "thinking"] },

  // C2
  { word: "ubiquitous", definition: "Present, appearing, or found everywhere", vietnameseMeaning: "Phổ biến khắp nơi", ipa: "/juːˈbɪkwɪtəs/", exampleSentence: "Smartphones have become ubiquitous.", cefrLevel: "C2", tags: ["adjective", "frequency"] },
  { word: "ephemeral", definition: "Lasting for a very short time", vietnameseMeaning: "Phù du, chóng tàn", ipa: "/ɪˈfemərəl/", exampleSentence: "Fame in the modern world can be ephemeral.", cefrLevel: "C2", tags: ["adjective", "time"] },
  { word: "quintessential", definition: "Representing the most perfect or typical example", vietnameseMeaning: "Điển hình nhất, tinh túy nhất", ipa: "/ˌkwɪntɪˈsenʃəl/", exampleSentence: "He is the quintessential gentleman.", cefrLevel: "C2", tags: ["adjective", "quality"] },
];

// ─── CEFR level numeric ranking ───
const CEFR_RANK: Record<CEFRLevel, number> = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };

// ─── Text complexity scorer ───
function estimateTextLevel(text: string): CEFRLevel {
  const words = text.split(/\s+/).filter(Boolean);
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (words.length === 0) return "A1";

  const avgWordLen = words.reduce((s, w) => s + w.replace(/[^a-zA-Z]/g, "").length, 0) / words.length;
  const avgSentLen = sentences.length > 0 ? words.length / sentences.length : words.length;
  const longWordPct = words.filter((w) => w.replace(/[^a-zA-Z]/g, "").length > 7).length / words.length;
  const uniqueRatio = new Set(words.map((w) => w.toLowerCase())).size / words.length;

  let score = 0;
  score += Math.min(avgWordLen * 8, 30);
  score += Math.min(avgSentLen * 1.5, 25);
  score += longWordPct * 25;
  score += uniqueRatio * 20;

  if (score < 15) return "A1";
  if (score < 25) return "A2";
  if (score < 38) return "B1";
  if (score < 52) return "B2";
  if (score < 65) return "C1";
  return "C2";
}

function mockExtractFromText(text: string): ExtractedWord[] {
  const detectedLevel = estimateTextLevel(text);
  const detectedRank = CEFR_RANK[detectedLevel];
  const minRank = Math.max(1, detectedRank - 1);
  const eligible = mockVocabulary.filter((w) => CEFR_RANK[w.cefrLevel] >= minRank);

  const inputWords = text.toLowerCase().split(/\s+/);
  const directMatches = eligible.filter((mock) =>
    inputWords.some((w) => w.includes(mock.word.toLowerCase()))
  );
  if (directMatches.length >= 3) return directMatches;

  const prioritized = [...eligible].sort((a, b) => {
    return Math.abs(CEFR_RANK[a.cefrLevel] - detectedRank) - Math.abs(CEFR_RANK[b.cefrLevel] - detectedRank);
  });
  return prioritized.slice(0, Math.min(8, prioritized.length));
}

// ─── Public API — calls server routes, falls back to mock ───
export async function analyzeText(text: string): Promise<ExtractedWord[]> {
  try {
    const res = await fetch("/api/ai/extract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    if (res.ok) {
      const data = await res.json();
      return data.words || data;
    }

    // Server returned error (no keys, rate limited, etc.) — use mock
    console.warn("AI API unavailable, using mock data");
  } catch (error) {
    console.warn("AI API call failed:", error);
  }

  // Fallback to mock with delay
  await new Promise((r) => setTimeout(r, 1500));
  return mockExtractFromText(text);
}

export async function lookupWord(word: string): Promise<ExtractedWord | null> {
  try {
    const res = await fetch("/api/ai/lookup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ word }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.error) return null;
      return data;
    }
  } catch (error) {
    console.warn("Lookup API call failed:", error);
  }

  // Fallback to mock
  await new Promise((r) => setTimeout(r, 800));
  const found = mockVocabulary.find((m) => m.word.toLowerCase() === word.toLowerCase());
  return found || {
    word,
    definition: `Definition of "${word}"`,
    vietnameseMeaning: `Nghĩa của "${word}"`,
    ipa: `/ˈ${word}/`,
    exampleSentence: `This is an example sentence using "${word}".`,
    cefrLevel: "B1",
    tags: ["general"],
  };
}
