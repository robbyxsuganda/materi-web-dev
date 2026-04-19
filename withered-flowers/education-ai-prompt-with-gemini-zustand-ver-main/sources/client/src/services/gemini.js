// Import Google Generative AI
import { GoogleGenAI } from "@google/genai";

// Bikin dulu instance "ai"-nya
const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GOOGLE_API_KEY,
});

const tanyaGemini = async (pertanyaanUntukAi) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: pertanyaanUntukAi,

    // konfigurasi (untuk bermain sama budget)
    config: {
      thinkingConfig: {
        thinkingBudget: 0,
      },
    },
  });

  return response.text;
};

export { tanyaGemini };
