import { GoogleGenAI, Type } from "@google/genai";
import { SchoolData } from "../types";

// Helper to convert file to Base64
const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeImage = async (file: File, apiKey: string): Promise<SchoolData[]> => {
  const ai = new GoogleGenAI({ apiKey });
  const base64Data = await fileToGenerativePart(file);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: file.type,
              data: base64Data,
            },
          },
          {
            text: "Extract data from this spreadsheet. Return a JSON array. For each row: 'name' (School), 'entry' (Entry), 'sim1', 'sim2', 'exit'. CALCULATE 'absDiff' (exit - entry). CALCULATE 'gainPercent' ((exit - entry)/entry)*100. CALCULATE 'internalOscillation' ((sim2-sim1)/sim1)*100. DETERMINE 'status' strictly: IF exit <= 5.9 THEN 'Alerta Crítico'. ELSE IF gainPercent > 45 THEN 'Intervenção de Excelência'. ELSE IF gainPercent >= 25 THEN 'Avanço Sólido'. ELSE 'Estabilidade'. Set 'isCritical' to true if exit <= 5.9 OR school is listed in 'QUEDA DESEMPENHO'.",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              entry: { type: Type.NUMBER },
              sim1: { type: Type.NUMBER },
              sim2: { type: Type.NUMBER },
              exit: { type: Type.NUMBER },
              absDiff: { type: Type.NUMBER },
              gainPercent: { type: Type.NUMBER },
              internalOscillation: { type: Type.NUMBER },
              status: { type: Type.STRING },
              isCritical: { type: Type.BOOLEAN },
            },
            required: ["name", "entry", "gainPercent", "status"],
          },
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as SchoolData[];
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};