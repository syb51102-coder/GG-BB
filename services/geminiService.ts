
import { GoogleGenAI, Type } from "@google/genai";
import { RecommendationResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCoffeeRecommendation = async (mood: string, tastePreference: string): Promise<RecommendationResponse> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Recommend a coffee type for someone who is feeling "${mood}" and prefers "${tastePreference}" flavors.`,
    config: {
      systemInstruction: "You are a world-class barista assistant for the coffee brand BODREN. Provide a recommendation in Russian.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          coffeeType: { type: Type.STRING, description: "Name of the coffee drink" },
          explanation: { type: Type.STRING, description: "Why this fits their mood and preference" },
          flavorProfile: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of 3 flavor notes"
          }
        },
        required: ["coffeeType", "explanation", "flavorProfile"]
      }
    }
  });

  return JSON.parse(response.text.trim());
};
