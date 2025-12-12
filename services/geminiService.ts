import { GoogleGenAI } from "@google/genai";

// Kept for future use if we want to generate lore for the swords
export const generateSwordLore = async (name: string): Promise<string> => {
    return "A legendary blade.";
};

export const generateDungeonBackground = async (dungeonName: string): Promise<string | null> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    { text: `Epic fantasy RPG environment concept art for a dungeon named "${dungeonName}". Dark, atmospheric, highly detailed, digital painting, 4k resolution, wide angle, cinematic lighting, ominous mood. No text, no ui.` }
                ]
            }
        });
        
        if (response.candidates?.[0]?.content?.parts) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                }
            }
        }
        return null;
    } catch (e) {
        console.error("AI Image generation failed", e);
        return null;
    }
};