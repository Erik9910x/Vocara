import { NextRequest, NextResponse } from "next/server";
import { getNextKey, hasKeys } from "@/lib/groq-keys";

const SYSTEM_PROMPT = `You are a professional English vocabulary tutor and linguist. Your task is to extract important vocabulary words from the given text.

For each word, you MUST provide ACCURATE CEFR level classification based on these strict guidelines:
- A1 (Beginner): Only the most basic, everyday words (hello, cat, big, eat, house)
- A2 (Elementary): Common daily vocabulary (appointment, comfortable, recipe, suggest)
- B1 (Intermediate): Words used in work/school contexts (significant, efficient, strategy, demonstrate)
- B2 (Upper Intermediate): Abstract/complex topic vocabulary (resilient, elaborate, consequence, perspective, sustainable)
- C1 (Advanced): Nuanced/academic vocabulary (ambiguous, meticulous, pragmatic, accommodate, paradigm, contemplate)
- C2 (Mastery): Rare/literary/highly specialized words (ubiquitous, ephemeral, quintessential, juxtapose, sycophantic)

IMPORTANT RULES:
1. Do NOT extract basic words (the, is, a, and, to, it, etc.)
2. Focus on words that are genuinely useful for vocabulary learning
3. Be STRICT with CEFR levels — do NOT underrate words. "Accommodate" is C1, NOT B1.
4. Provide accurate Vietnamese translations (not just Google Translate quality)
5. IPA must be correct British English pronunciation

Respond in this exact JSON format:
{
  "words": [
    {
      "word": "example",
      "definition": "English definition here",
      "vietnameseMeaning": "Nghĩa tiếng Việt",
      "ipa": "/ɪɡˈzɑːmpl/",
      "exampleSentence": "A natural example sentence.",
      "cefrLevel": "B1",
      "tags": ["noun", "topic"]
    }
  ]
}

Extract 5-10 of the most valuable vocabulary words. Only return valid JSON.`;

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    if (!hasKeys()) {
      return NextResponse.json({ error: "No API keys configured" }, { status: 503 });
    }

    const apiKey = getNextKey();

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
          { role: "user", content: `Extract vocabulary from this text:\n\n${text}` },
        ],
        temperature: 0.3,
        max_tokens: 4096,
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("Groq API error:", response.status, err);

      // If rate limited on this key, try next key once
      if (response.status === 429) {
        const retryKey = getNextKey();
        const retryRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${retryKey}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
              { role: "system", content: SYSTEM_PROMPT },
              { role: "user", content: `Extract vocabulary from this text:\n\n${text}` },
            ],
            temperature: 0.3,
            max_tokens: 4096,
            response_format: { type: "json_object" },
          }),
        });

        if (retryRes.ok) {
          const retryData = await retryRes.json();
          const parsed = JSON.parse(retryData.choices[0].message.content);
          return NextResponse.json(parsed);
        }
      }

      return NextResponse.json({ error: "AI service unavailable" }, { status: 502 });
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    const parsed = JSON.parse(content);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Extract API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
