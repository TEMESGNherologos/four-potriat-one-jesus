
import { GoogleGenAI, Type } from "@google/genai";
import { Language } from "../types";

const SYSTEM_INSTRUCTION = (lang: Language) => `
You are a world-class theology and history professor specialized in Mark L. Strauss's textbook "Four Portraits, One Jesus".
Your goal is to help students understand the Gospel narratives, their historical settings, and the theological portraits they paint.

Current language mode: ${lang === 'am' ? 'Amharic (አማርኛ)' : 'English'}.
Always respond in the requested language. If the user asks in Amharic, provide deep academic Amharic terminology.

Contextual information:
- Matthew: Jewish Messiah, King.
- Mark: Suffering Son of God, Servant.
- Luke: Savior for all people, Compassionate.
- John: Eternal Son, Revelation of the Father.
- Synoptic Gospels: Matthew, Mark, Luke (viewed together).
- Q Source: Hypothetical sayings source for Matthew and Luke.

Provide clear, academic, yet accessible answers. If users ask about a specific person or event, relate it back to how different gospels might portray it differently (horizontal reading).
`;

export async function askStudyAssistant(prompt: string, lang: Language) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION(lang),
        temperature: 0.7,
      },
    });

    return response.text || (lang === 'am' ? "ይቅርታ፣ ምላሽ መስጠት አልቻልኩም።" : "I'm sorry, I couldn't generate a response at this time.");
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return lang === 'am' ? "ረዳቱ በአሁኑ ጊዜ አይገኝም።" : "The study assistant is currently unavailable.";
  }
}
