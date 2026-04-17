/**
 * Groq API Key Manager — Server-side only
 * Rotates through multiple keys to distribute load and avoid rate limits.
 * Keys are stored in GROQ_API_KEYS env var as comma-separated values.
 *
 * Format in .env.local:
 *   GROQ_API_KEYS=gsk_key1,gsk_key2,gsk_key3,...
 */

let currentIndex = 0;

function getKeys(): string[] {
  const raw = process.env.GROQ_API_KEYS || "";
  return raw
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);
}

/**
 * Get the next available API key using round-robin rotation.
 * Throws if no keys are configured.
 */
export function getNextKey(): string {
  const keys = getKeys();
  if (keys.length === 0) {
    throw new Error("No Groq API keys configured. Set GROQ_API_KEYS in .env.local");
  }
  const key = keys[currentIndex % keys.length];
  currentIndex = (currentIndex + 1) % keys.length;
  return key;
}

/**
 * Check if any Groq keys are configured.
 */
export function hasKeys(): boolean {
  return getKeys().length > 0;
}

/**
 * Get the total number of configured keys.
 */
export function keyCount(): number {
  return getKeys().length;
}
