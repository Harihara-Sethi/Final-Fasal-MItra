import re

file_path = r"c:\HACKATHON\Fasal-Mitra\prism-paint-lab\src\lib\public-apis.ts"

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update askGeminiAssistant
old_ask_gemini = """export async function askGeminiAssistant(
  prompt: string,
  history: Array<{ role: "user" | "model"; text: string }> = [],
): Promise<string> {
  const keys = new Set<string>();

  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("fasal_gemini_api_key");
    if (stored && stored.trim() && stored.trim().startsWith("AIzaSy")) {
      keys.add(stored.trim());
    }
  }

  const envGemini = String(import.meta.env["VITE_GEMINI_API_KEY"] || "").trim();
  if (envGemini && envGemini.startsWith("AIzaSy")) keys.add(envGemini);

  const envFirebase = String(import.meta.env["VITE_FIREBASE_API_KEY"] || "").trim();
  if (envFirebase && envFirebase.startsWith("AIzaSy")) keys.add(envFirebase);

  // Hardcoded setup key list fallbacks
  keys.add("AIzaSyBubSAPt5f8ysMCbETk8Bt-6izS4ZOGt2A");
  keys.add("AIzaSyD27YPFnmRlGrfTzH6LxGohFO5hHQ6eyCs");

  for (const apiKey of keys) {
    for (const model of GEMINI_MODELS) {
      try {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

        const contents = [
          ...history.map((h) => ({
            role: h.role,
            parts: [{ text: h.text }],
          })),
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ];

        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: {
              parts: [
                {
                  text: `You are 'Fasal Mitra' (Krishi Mitra), an expert Indian agricultural advisor talking to a farmer.
Rules:
1. Always respond in the SAME language as the farmer's question (supports Marathi, Hindi, English, Kannada, Telugu, Tamil, Punjabi, etc.).
2. Keep answers concise, practical, and action-oriented (maximum 3-4 bullet points).
3. Specify exact recommendations: safe spraying timings, dosage per 15L pump tank, irrigation advice based on rainfall, and pest control.
4. Keep the tone respectful, encouraging, and clear (Namaskar 🙏).`,
                },
              ],
            },
            contents,
            tools: [
              {
                google_search: {},
              },
            ],
            generationConfig: {
              temperature: 0.4,
              maxOutputTokens: 500,
            },
          }),
        });

        if (response.ok) {
          const json = await response.json();
          const output = json.candidates?.[0]?.content?.parts?.[0]?.text;
          if (output) return output;
        }
      } catch (err) {
        console.warn(`Gemini (${model}) fetch error with key:`, err);
      }
    }
  }

  return getExpertAgriculturalFallback(prompt);
}"""

new_ask_gemini = """export async function askGeminiAssistant(
  prompt: string,
  history: Array<{ role: "user" | "model"; text: string }> = [],
): Promise<string> {
  const keys = new Set<string>();

  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("fasal_gemini_api_key");
    if (stored && stored.trim() && stored.trim().startsWith("AIzaSy")) {
      keys.add(stored.trim());
    }
  }

  const envGemini = String(import.meta.env["VITE_GEMINI_API_KEY"] || "").trim();
  if (envGemini && envGemini.startsWith("AIzaSy")) keys.add(envGemini);

  const envFirebase = String(import.meta.env["VITE_FIREBASE_API_KEY"] || "").trim();
  if (envFirebase && envFirebase.startsWith("AIzaSy")) keys.add(envFirebase);

  // Hardcoded setup key list fallbacks
  keys.add("AIzaSyBubSAPt5f8ysMCbETk8Bt-6izS4ZOGt2A");
  keys.add("AIzaSyD27YPFnmRlGrfTzH6LxGohFO5hHQ6eyCs");

  for (const apiKey of keys) {
    for (const model of GEMINI_MODELS) {
      try {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

        const contents = [
          ...history.map((h) => ({
            role: h.role,
            parts: [{ text: h.text }],
          })),
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ];

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2000);

        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            system_instruction: {
              parts: [
                {
                  text: `You are 'Fasal Mitra' (Krishi Mitra), an expert Indian agricultural advisor talking to a farmer.
Rules:
1. Always respond in the SAME language as the farmer's question (supports Marathi, Hindi, English, Kannada, Telugu, Tamil, Punjabi, etc.).
2. Keep answers concise, practical, and action-oriented (maximum 3-4 bullet points).
3. Specify exact recommendations: safe spraying timings, dosage per 15L pump tank, irrigation advice based on rainfall, and pest control.
4. Keep the tone respectful, encouraging, and clear (Namaskar 🙏).`,
                },
              ],
            },
            contents,
            tools: [
              {
                google_search: {},
              },
            ],
            generationConfig: {
              temperature: 0.4,
              maxOutputTokens: 500,
            },
          }),
        });
        
        clearTimeout(timeoutId);

        if (response.ok) {
          const json = await response.json();
          const output = json.candidates?.[0]?.content?.parts?.[0]?.text;
          if (output) return output;
        }

        if (response.status === 403) {
          // Early exit for blocked keys - skip trying other models for this key
          break;
        }
      } catch (err) {
        console.warn(`Gemini (${model}) fetch error with key:`, err);
      }
    }
  }

  return getExpertAgriculturalFallback(prompt);
}"""

# Locate and replace askGeminiAssistant
if old_ask_gemini in content:
    content = content.replace(old_ask_gemini, new_ask_gemini)
    print("askGeminiAssistant successfully optimized in memory.")
else:
    print("Could not find askGeminiAssistant block to optimize!")

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Patch saved successfully!")
