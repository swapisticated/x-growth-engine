import { GoogleGenAI } from "@google/genai";
import envs from "../config/env";

const token = envs.GEMINI_API_KEY
const ai = new GoogleGenAI({ apiKey: token });
async function generateIdeas(topic: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview", 
    contents: `Generate 5 creative tweet ideas about ${topic}. Format them as a numbered list. Keep each tweet under 280 characters.`,
  });
  console.log(response.text);
  return response.text ?? "No response from AI";

}
export default generateIdeas;
