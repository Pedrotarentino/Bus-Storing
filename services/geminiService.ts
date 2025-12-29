
import { GoogleGenAI, Type } from "@google/genai";
import { FaultReport } from "../types";

export const analyzeFault = async (description: string): Promise<{ category: string, priority: FaultReport['priority'] }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyseer de volgende bus-storing en bepaal een categorie (bijv. Motor, Remmen, Interieur, Elektrisch, Deuren) en een prioriteit (Laag, Gemiddeld, Hoog, Kritiek).
      
      Storing: "${description}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: {
              type: Type.STRING,
              description: "Een passende categorie voor de storing.",
            },
            priority: {
              type: Type.STRING,
              description: "Prioriteitsniveau (Laag, Gemiddeld, Hoog, of Kritiek).",
            }
          },
          required: ["category", "priority"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    return {
      category: result.category || "Onbekend",
      priority: (result.priority as FaultReport['priority']) || "Gemiddeld"
    };
  } catch (error) {
    console.error("Gemini analysis error:", error);
    return { category: "Algemeen", priority: "Gemiddeld" };
  }
};
