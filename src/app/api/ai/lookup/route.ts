import { NextRequest, NextResponse } from "next/server";
import { getNextKey, hasKeys } from "@/lib/groq-keys";

const SYSTEM_PROMPT = `You are a professional English dictionary and vocabulary tutor. Look up the given word and provide accurate, detailed information.

CEFR level classification MUST be accurate:
- A1: Most basic words (cat, dog, big, red)
- A2: Common daily (comfortable, recipe, suggest)
- B1: Work/school (significant, efficient, strategy)
- B2: Abstract/complex (resilient, consequence, sustainable)
- C1: Academic/nuanced (accommodate, meticulous, paradigm, ambiguous)
- C2: Rare/literary (ubiquitous, ephemeral, quintessential)

Be STRICT. Do NOT underrate CEFR levels.

Respond in this exact JSON format:
{
  "word": "example",
  "definition": "Accurate English definition",
  "vietnameseMeaning": "Nghĩa tiếng Việt chính xác",
  "ipa": "/ɪɡˈzɑːmpl/",
  "exampleSentence": "A natural example sentence using the word.",
  "cefrLevel": "B1",
  "tags": ["part-of-speech", "topic"]
}

Only return valid JSON. If the word doesn't exist, return: {"error": "Word not found"}`;

export async function POST(request: NextRequest) {
  try {
    const { word } = await request.json();

    if (!word || typeof word !== "string") {
      return NextResponse.json({ error: "Word is required" }, { status: 400 });
    }

    // Try Free Dictionary API first for IPA accuracy
    let freeDictData = null;
    try {
      const dictRes = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
      if (dictRes.ok) {
        const dictJson = await dictRes.json();
        freeDictData = dictJson[0];
      }
    } catch {
      // Free Dictionary is optional fallback
    }

    if (!hasKeys()) {
      // Fallback: use Free Dictionary only
      if (freeDictData) {
        const meaning = freeDictData.meanings?.[0];
        return NextResponse.json({
          word: freeDictData.word,
          definition: meaning?.definitions?.[0]?.definition || "Definition not available",
          vietnameseMeaning: `Nghĩa của "${word}"`,
          ipa: freeDictData.phonetic || freeDictData.phonetics?.[0]?.text || "",
          exampleSentence: meaning?.definitions?.[0]?.example || `This is an example with "${word}".`,
          cefrLevel: "B2",
          tags: [meaning?.partOfSpeech || "general"],
        });
      }
      return NextResponse.json({ error: "No API keys configured" }, { status: 503 });
    }

    // Use Groq for accurate CEFR + Vietnamese translation
    const apiKey = getNextKey();

    const extraContext = freeDictData
      ? `\n\nReference from dictionary: IPA: ${freeDictData.phonetic || ""}, Part of speech: ${freeDictData.meanings?.[0]?.partOfSpeech || ""}`
      : "";

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: `Look up this word: "${word}"${extraContext}` },
        ],
        temperature: 0.2,
        max_tokens: 1024,
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      // Retry with next key on rate limit
      if (response.status === 429) {
        const retryKey = getNextKey();
        const retryRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${retryKey}` },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
              { role: "system", content: SYSTEM_PROMPT },
              { role: "user", content: `Look up this word: "${word}"${extraContext}` },
            ],
            temperature: 0.2,
            max_tokens: 1024,
            response_format: { type: "json_object" },
          }),
        });
        if (retryRes.ok) {
          const retryData = await retryRes.json();
          const parsed = JSON.parse(retryData.choices[0].message.content);
          // Override IPA with dictionary data if available
          if (freeDictData?.phonetic) parsed.ipa = freeDictData.phonetic;
          return NextResponse.json(parsed);
        }
      }
      return NextResponse.json({ error: "AI service unavailable" }, { status: 502 });
    }

    const data = await response.json();
    const parsed = JSON.parse(data.choices[0].message.content);

    // Override IPA with Free Dictionary data (more accurate)
    if (freeDictData?.phonetic) {
      parsed.ipa = freeDictData.phonetic;
    } else if (freeDictData?.phonetics?.length > 0) {
      const withText = freeDictData.phonetics.find((p: { text?: string }) => p.text);
      if (withText) parsed.ipa = withText.text;
    }

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Lookup API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
