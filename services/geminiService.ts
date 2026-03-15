
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AspectRatio } from "../types";

// Helper to get fresh client with current key
const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const searchGroundedChat = async (prompt: string): Promise<{ text: string; links: any[] }> => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      systemInstruction: "You are a helpful Valentine's day assistant. Provide up-to-date information about romantic spots, gift ideas, and trends using Google Search. Always be romantic and encouraging."
    },
  });

  const text = response.text || "Sorry, I couldn't find an answer.";
  const links = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

  return { text, links };
};

export const generateRomanticImage = async (prompt: string, aspectRatio: AspectRatio): Promise<string> => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [{ text: `A highly detailed, beautiful romantic scene: ${prompt}` }],
    },
    config: {
      imageConfig: {
        aspectRatio: aspectRatio,
        imageSize: "1K"
      }
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image data found in response");
};

export const editCoupleImage = async (base64Image: string, mimeType: string, editPrompt: string): Promise<string> => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Image.split(',')[1] || base64Image,
            mimeType: mimeType,
          },
        },
        {
          text: editPrompt,
        },
      ],
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No edited image data found in response");
};
