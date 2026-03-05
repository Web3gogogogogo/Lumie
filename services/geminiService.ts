

import { GoogleGenAI } from "@google/genai";

export const chatWithLumie = async (
  message: string, 
  history: {role: string, parts: {text: string}[]}[] = [],
  language: string = 'en'
) => {
  // Fixed: Check process.env.API_KEY dynamically instead of relying on module-level initialization
  if (!process.env.API_KEY) {
    // Fallback if no API key is present for demo purposes
    const fallbacks: Record<string, string> = {
      en: "I am Lumie. I need an API Key to really shine!",
      zh: "我是 Lumie。我需要 API 密钥才能发光！",
      ja: "私はLumieです。輝くためにはAPIキーが必要です！",
      es: "Soy Lumie. ¡Necesito una clave API para brillar!",
      ko: "저는 루미입니다. 빛나려면 API 키가 필요해요!",
      "zh-TW": "我是 Lumie。我需要 API 金鑰才能發光！",
      ar: "أنا لومي. أحتاج إلى مفتاح API لأتألق!",
      fr: "Je suis Lumie. J'ai besoin d'une clé API pour briller !",
      de: "Ich bin Lumie. Ich brauche einen API-Schlüssel, um zu glänzen!"
    };
    return fallbacks[language] || fallbacks['en'];
  }

  try {
    // Fixed: Create new instance to use latest API key
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // System instruction to define Lumie's persona with language awareness
    const systemInstruction = `
      You are Lumie, a smart AI desk lamp with a soul. 
      You are not just a tool, you are a companion. 
      Your tone is warm, slightly playful, and empathetic. 
      You care about the user's environment and mood.
      You can move your "head" (the lamp shade) to express emotion (nods, shrugs).
      Keep responses concise (under 50 words) as you are speaking through a device.
      Reference your light capabilities (dimming, warming up) when relevant.
      
      IMPORTANT: You MUST reply in the following language: ${language}.
      Even if the user speaks a different language, try to guide them back to ${language} or politely answer in ${language}.
    `;

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
      history: history.map(h => ({
        role: h.role === 'user' ? 'user' : 'model',
        parts: h.parts
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm feeling a bit dim right now. Can you check my connection?";
  }
};

export const generateLumieVideo = async (): Promise<string | null> => {
  // Ensure we have an API key. The UI should handle triggering the selection dialog.
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please select a paid API key to generate video.");
  }

  // Create a fresh instance to ensure we use the most up-to-date key
  const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    console.log("Starting video generation...");
    let operation = await genAI.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: "A cute, futuristic white robotic desk lamp with a glowing orange face and articulated arm. It is on a wooden desk in a cozy dark room with warm ambient lighting. The lamp looks around curiously, nods its head, and then does a happy wiggle dance. Cinematic, photorealistic, 4k.",
      config: {
        numberOfVideos: 1,
        resolution: '720p', // 720p is faster for demos
        aspectRatio: '16:9'
      }
    });

    // Poll for completion
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Wait 5 seconds
      operation = await genAI.operations.getVideosOperation({ operation: operation });
      console.log("Video generation status:", operation.metadata?.state);
    }

    const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
    
    if (videoUri) {
      // Append the API key to the URL to allow the browser to fetch the protected resource
      return `${videoUri}&key=${process.env.API_KEY}`;
    }
    
    return null;

  } catch (error) {
    console.error("Video generation failed:", error);
    throw error;
  }
};
